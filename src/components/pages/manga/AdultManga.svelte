<script lang="ts">
import { onMount, tick } from "svelte";
import ClientPagination from "@/components/common/ClientPagination.svelte";
import Icon from "@/components/common/Icon.svelte";
import { ALL, countStatuses } from "@/utils/media-utils";
import MediaCard from "../media/MediaCard.svelte";
import MediaFilters from "../media/MediaFilters.svelte";

type Item = {
	k: string;
	t: string;
	s: string;
	f: string;
	y: string;
	c: string;
	sc?: number;
	nt?: string;
};

interface Props {
	payload: string;
}

const { payload }: Props = $props();

const CACHE_KEY = "pw:manga-adult";
const ITERATIONS = 100000;
const SALT_LEN = 16;
const IV_LEN = 12;
const TAG_LEN = 16;
const ITEMS_PER_PAGE = 24;

let items = $state<Item[]>([]);
let pwd = $state("");
let busy = $state(false);
let wrong = $state(false);
let unlocked = $state(false);
let copied = $state(false);

// crypto.subtle 只在安全上下文（https / localhost）里存在，没有它连解密的门都进不去，
// 不能跟「密码不对」混成一个提示
const canDecrypt = typeof globalThis.crypto?.subtle !== "undefined";
let insecure = $state(false);
let secureHref = $state("");

// 筛选：状态 / 标签（Venera 收藏夹）/ 排序，和一般向同一套
let st = $state(ALL);
let tag = $state(ALL);
let sort = $state("recent");
let currentPage = $state(1);

let hashId = $state("");

const isScored = (x: Item) => Number.isFinite(x.sc) || !!x.nt;

const rows = $derived([
	{
		key: "st",
		label: "状态",
		items: countStatuses(items, ["已评", "未评"] as const, (x) =>
			isScored(x) ? "已评" : "未评",
		),
	},
	{
		key: "tag",
		label: "标签",
		items: [
			[ALL, items.length],
			...[
				...items.reduce(
					(m, x) => m.set(x.f || "其他", (m.get(x.f || "其他") ?? 0) + 1),
					new Map<string, number>(),
				),
			].sort((a, b) => b[1] - a[1]),
		] as [string, number][],
	},
	{
		key: "sort",
		label: "排序",
		items: [
			["最近", undefined],
			["评分", undefined],
			["书名", undefined],
		] as [string, number | undefined][],
	},
]);

const values = $derived({
	st,
	tag,
	sort: sort === "score" ? "评分" : sort === "title" ? "书名" : "最近",
});

function pick(key: string, value: string) {
	if (key === "st") st = value;
	else if (key === "tag") tag = value;
	else if (key === "sort")
		sort = value === "评分" ? "score" : value === "书名" ? "title" : "recent";
	currentPage = 1;
}

const list = $derived.by(() => {
	const arr = items.filter(
		(x) =>
			(st === ALL || (isScored(x) ? "已评" : "未评") === st) &&
			(tag === ALL || (x.f || "其他") === tag),
	);
	if (sort === "score") {
		arr.sort((a, b) => (b.sc ?? -1) - (a.sc ?? -1));
	} else if (sort === "title") {
		arr.sort((a, b) => a.t.localeCompare(b.t, "zh"));
	} else {
		arr.sort(
			(a, b) =>
				(b.y || "").localeCompare(a.y || "") || a.t.localeCompare(b.t, "zh"),
		);
	}
	return arr;
});

const pagedList = $derived(
	list.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE),
);

const detail = $derived(items.find((x) => String(x.k) === hashId) ?? null);

function b64ToBytes(b64: string) {
	const bin = atob(b64);
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
	return out;
}

async function decrypt(p: string) {
	const raw = b64ToBytes(payload);
	const salt = raw.slice(0, SALT_LEN);
	const iv = raw.slice(SALT_LEN, SALT_LEN + IV_LEN);
	const tagBytes = raw.slice(SALT_LEN + IV_LEN, SALT_LEN + IV_LEN + TAG_LEN);
	const ct = raw.slice(SALT_LEN + IV_LEN + TAG_LEN);
	const combined = new Uint8Array(ct.length + TAG_LEN);
	combined.set(ct);
	combined.set(tagBytes, ct.length);

	const enc = new TextEncoder();
	const km = await crypto.subtle.importKey(
		"raw",
		enc.encode(p),
		"PBKDF2",
		false,
		["deriveKey"],
	);
	const key = await crypto.subtle.deriveKey(
		{ name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" },
		km,
		{ name: "AES-GCM", length: 256 },
		false,
		["decrypt"],
	);
	const plain = await crypto.subtle.decrypt(
		{ name: "AES-GCM", iv },
		key,
		combined,
	);
	const data = JSON.parse(new TextDecoder().decode(plain)) as { items: Item[] };
	return data.items;
}

async function unlock(p: string) {
	if (!canDecrypt) {
		insecure = true;
		return;
	}
	busy = true;
	wrong = false;
	try {
		items = await decrypt(p);
		sessionStorage.setItem(CACHE_KEY, p);
		unlocked = true;
	} catch {
		wrong = true;
	} finally {
		busy = false;
	}
}

function onSubmit(e: SubmitEvent) {
	e.preventDefault();
	const p = pwd.trim();
	if (!p) return;
	unlock(p);
}

// 列表和详情是同一个页面的两个分支，不经过 swup，浏览器不会自动回顶，
// 所以这里自己记位置：进详情回到顶部，退回列表还原到原来那一屏
let savedScroll = 0;

function jumpTo(y: number) {
	const root = document.documentElement;
	const prev = root.style.scrollBehavior;
	root.style.scrollBehavior = "auto";
	window.scrollTo(0, y);
	root.style.scrollBehavior = prev;
}

function lock() {
	unlocked = false;
	items = [];
	pwd = "";
	st = ALL;
	tag = ALL;
	currentPage = 1;
	hashId = "";
	location.hash = "";
	sessionStorage.removeItem(CACHE_KEY);
	jumpTo(0);
}

function syncHash() {
	const next = location.hash.replace(/^#/, "");
	if (hashId && !next) {
		hashId = "";
		const y = savedScroll;
		tick().then(() => jumpTo(y));
		return;
	}
	if (next && next !== hashId) {
		hashId = next;
		tick().then(() => jumpTo(0));
		return;
	}
	hashId = next;
}

async function openDetail(k: string) {
	savedScroll = window.scrollY;
	copied = false;
	hashId = k;
	location.hash = k;
	await tick();
	jumpTo(0);
}

async function closeDetail() {
	const y = savedScroll;
	hashId = "";
	location.hash = "";
	await tick();
	jumpTo(y);
}

async function copyId(k: string) {
	try {
		await navigator.clipboard.writeText(`#${k}`);
		copied = true;
		setTimeout(() => (copied = false), 1600);
	} catch {
		copied = false;
	}
}

onMount(() => {
	syncHash();
	window.addEventListener("hashchange", syncHash);
	if (!canDecrypt && location.protocol === "http:") {
		secureHref = `https://${location.host}${location.pathname}`;
	}
	const cached = sessionStorage.getItem(CACHE_KEY);
	if (cached) unlock(cached);
	return () => window.removeEventListener("hashchange", syncHash);
});
</script>

{#if !unlocked}
	<div class="mb-6">
		<div class="page-heading">
			<div class="page-icon" aria-hidden="true">
				<Icon icon="material-symbols:lock-outline" />
			</div>
			<div>
				<h2>成人向</h2>
				<p>整页加密 · 密码解锁后显示</p>
			</div>
		</div>
	</div>

	<div class="mx-auto max-w-100 py-8 text-center">
		<div class="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-(--primary)/12 text-(--primary)">
			<Icon icon="material-symbols:shield-lock" class="text-4xl" />
		</div>
		<h3 class="m-0 mb-2 text-lg font-bold text-90">本页受密码保护</h3>
		<p class="m-0 mb-5 text-sm leading-relaxed text-50">
			清单在构建时已加密，没有密码时页面里只有一段密文。<br />未满 18 岁请勿继续。
		</p>
		<form class="flex flex-col gap-2" onsubmit={onSubmit}>
			<input
				type="password"
				autocomplete="off"
				placeholder="输入密码"
				bind:value={pwd}
				disabled={busy}
				class="w-full rounded-lg border border-black/8 bg-black/5 px-3 py-2 text-sm text-90 placeholder-black/30 outline-hidden transition focus:border-(--primary) dark:border-white/8 dark:bg-white/10 dark:placeholder-white/30"
			/>
			<button
				type="submit"
				disabled={busy}
				class="w-full rounded-lg bg-(--primary) py-2 text-sm font-medium text-white transition-all hover:opacity-85 active:scale-[0.98] disabled:opacity-60 dark:text-black/70"
			>
				{busy ? "解密中…" : "解锁"}
			</button>
		</form>
		{#if insecure}
			<p class="m-0 mt-3 text-xs text-red-500 dark:text-red-400">
				当前不是 https，浏览器不提供解密接口。
				{#if secureHref}<a class="underline" href={secureHref}>换成 https 再试</a>{/if}
			</p>
		{:else if wrong}
			<p class="m-0 mt-3 text-xs text-red-500 dark:text-red-400">密码不对</p>
		{/if}
		<p class="m-0 mt-4 text-xs text-30">
			密码只存在本地 sessionStorage，关掉标签页就没了
		</p>
	</div>
{:else if detail}
	<button
		type="button"
		onclick={closeDetail}
		class="mb-4 inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-sm text-(--primary) hover:underline"
	>
		<Icon icon="material-symbols:arrow-back" class="text-base" />
		漫画
	</button>

	<div class="flex flex-col gap-6 sm:flex-row sm:items-start">
		<div class="w-40 shrink-0 sm:w-52">
			{#if detail.c}
				<img
					src={detail.c}
					alt={detail.t}
					referrerpolicy="no-referrer"
					class="block aspect-2/3 w-full rounded-(--radius-large) bg-(--btn-regular-bg) object-cover shadow-md"
				/>
			{/if}
		</div>
		<div class="min-w-0 flex-1">
			<h1 class="m-0 text-2xl font-bold leading-snug text-90 wrap-break-word">{detail.t}</h1>
			{#if detail.f}
				<div class="mt-3 flex flex-wrap gap-1.5">
					<span class="rounded-md bg-(--btn-regular-bg) px-2 py-0.5 text-xs text-(--btn-content)">
						{detail.f}
					</span>
				</div>
			{/if}
			<div class="mt-4 flex flex-col divide-y divide-(--line-divider)">
				{#if detail.s}
					<div class="flex items-baseline gap-4 py-2 text-sm">
						<span class="w-20 shrink-0 text-50">社团</span>
						<span class="font-medium text-90">{detail.s}</span>
					</div>
				{/if}
				{#if detail.y}
					<div class="flex items-baseline gap-4 py-2 text-sm">
						<span class="w-20 shrink-0 text-50">收录</span>
						<span class="font-medium text-90 tabular-nums">{detail.y}</span>
					</div>
				{/if}
				<div class="flex items-baseline gap-4 py-2 text-sm">
					<span class="w-20 shrink-0 text-50">分类</span>
					<span class="font-medium text-90">{detail.f || "其他"}</span>
				</div>
				{#if Number.isFinite(detail.sc)}
					<div class="flex items-baseline gap-4 py-2 text-sm">
						<span class="w-20 shrink-0 text-50">我的评分</span>
						<span class="font-medium text-90 tabular-nums">{detail.sc?.toFixed(1)} / 10</span>
					</div>
				{/if}
			</div>
			<button
				type="button"
				title="点一下复制"
				onclick={() => copyId(detail.k)}
				class="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-(--primary)/35 bg-transparent px-3 py-1 text-xs font-semibold text-(--primary) transition hover:bg-(--primary)/10 tabular-nums"
			>
				{copied ? "已复制" : `#${detail.k}`}
			</button>
		</div>
	</div>

	<div class="mt-6 border-t border-(--line-divider) pt-5">
		<div class="mb-2.5 flex items-center gap-2 text-base font-bold text-90">
			<span>评价</span>
			{#if Number.isFinite(detail.sc)}
				<span class="rounded-full bg-(--primary)/12 px-2.5 py-0.5 text-xs font-semibold text-(--primary) tabular-nums">
					{detail.sc?.toFixed(1)}
				</span>
			{/if}
		</div>
		{#if detail.nt}
			<p class="m-0 whitespace-pre-line text-sm leading-7 text-75">{detail.nt}</p>
		{:else}
			<p class="m-0 py-2 text-sm text-50">还没写评价。</p>
		{/if}
	</div>
{:else}
	<div class="mb-6">
		<div class="page-heading">
			<div class="page-icon" aria-hidden="true">
				<Icon icon="material-symbols:auto-stories" />
			</div>
			<div>
				<div class="flex flex-wrap items-center gap-2.5">
					<h2>成人向</h2>
					<span class="inline-flex items-center rounded-full bg-(--primary)/12 px-2.5 py-0.5 text-xs font-semibold text-(--primary) tabular-nums">
						{items.length} 部
					</span>
				</div>
				<p>已评 {items.filter(isScored).length} 部</p>
			</div>
			<button
				type="button"
				class="ml-auto cursor-pointer rounded-lg border border-(--line-divider) bg-transparent px-3 py-1 text-xs text-50 transition hover:border-(--primary) hover:text-(--primary)"
				onclick={lock}
			>
				上锁
			</button>
		</div>
	</div>

	<MediaFilters {rows} {values} onpick={pick} />

	{#if pagedList.length > 0}
		<div class="card-grid" style="--card-grid-min-width: 155px">
			{#each pagedList as x (x.k)}
				<MediaCard
					href={`#${x.k}`}
					title={x.t}
					sub={[x.s, x.y].filter(Boolean).join(" · ")}
					cover={x.c}
					score={x.sc ?? null}
					status={isScored(x) ? "" : "未评"}
					tags={x.f ? [x.f] : []}
					onclick={(e) => {
						e.preventDefault();
						openDetail(String(x.k));
					}}
				/>
			{/each}
		</div>

		<ClientPagination
			totalItems={list.length}
			itemsPerPage={ITEMS_PER_PAGE}
			{currentPage}
			onPageChange={(p) => (currentPage = p)}
		/>
	{:else}
		<p class="py-10 text-center text-sm text-50">没有符合条件的作品。</p>
	{/if}
{/if}
