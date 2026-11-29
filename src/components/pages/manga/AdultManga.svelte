<script lang="ts">
import { onMount, type Snippet, tick } from "svelte";
import type { MediaSort } from "@/config/media";
import MediaList, {
	type MediaFilterDef,
	type MediaListItem,
} from "../media/MediaList.svelte";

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
	children?: Snippet;
}

const { payload, children }: Props = $props();

const CACHE_KEY = "pw:manga-adult";
const ITERATIONS = 100000;
const SALT_LEN = 16;
const IV_LEN = 12;
const TAG_LEN = 16;

let items = $state<Item[]>([]);
let pwd = $state("");
let busy = $state(false);
let wrong = $state(false);
let unlocked = $state(false);
let copied = $state(false);

// crypto.subtle 只在安全上下文（https / localhost）里存在
const canDecrypt = typeof globalThis.crypto?.subtle !== "undefined";
let insecure = $state(false);
let secureHref = $state("");

let detailId = $state("");
let savedScroll = 0;

const isScored = (x: Item) => Number.isFinite(x.sc) || !!x.nt;

const filters: MediaFilterDef[] = [
	{ key: "st", label: "状态", order: ["已评", "未评"] as const },
	{ key: "tag", label: "标签", sortByCount: true },
];

const sorts: MediaSort[] = [
	{ key: "recent", label: "最近" },
	{ key: "score", label: "评分" },
	{ key: "title", label: "书名" },
];

const listItems = $derived<MediaListItem[]>(
	items.map((x) => ({
		id: String(x.k),
		href: `#adult/${x.k}`,
		title: x.t,
		sub: [x.s, x.y].filter(Boolean).join(" · "),
		cover: x.c,
		score: x.sc ?? null,
		status: isScored(x) ? "" : "未评",
		tags: x.f ? [x.f] : [],
		facets: {
			st: isScored(x) ? "已评" : "未评",
			tag: x.f || "其他",
		},
		sort: {
			recent: x.y || "",
			score: x.sc ?? null,
			title: x.t,
		},
	})),
);

const scoredCount = $derived(items.filter(isScored).length);
const detail = $derived(items.find((x) => String(x.k) === detailId) ?? null);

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

function jumpTo(y: number) {
	const root = document.documentElement;
	const prev = root.style.scrollBehavior;
	root.style.scrollBehavior = "auto";
	window.scrollTo(0, y);
	root.style.scrollBehavior = prev;
}

function parseDetailHash(hash: string): string {
	const raw = hash.replace(/^#/, "");
	if (raw.startsWith("adult/")) return decodeURIComponent(raw.slice(6));
	return "";
}

function lock() {
	unlocked = false;
	items = [];
	pwd = "";
	detailId = "";
	history.replaceState(null, "", "#adult");
	sessionStorage.removeItem(CACHE_KEY);
	jumpTo(0);
}

function syncHash() {
	const next = parseDetailHash(location.hash);
	if (detailId && !next) {
		detailId = "";
		const y = savedScroll;
		tick().then(() => jumpTo(y));
		return;
	}
	if (next && next !== detailId) {
		detailId = next;
		tick().then(() => jumpTo(0));
		return;
	}
	detailId = next;
}

async function openDetail(k: string) {
	savedScroll = window.scrollY;
	copied = false;
	detailId = k;
	location.hash = `adult/${encodeURIComponent(k)}`;
	await tick();
	jumpTo(0);
}

async function closeDetail() {
	const y = savedScroll;
	detailId = "";
	location.hash = "adult";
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
		secureHref = `https://${location.host}${location.pathname}#adult`;
	}
	const cached = sessionStorage.getItem(CACHE_KEY);
	if (cached) unlock(cached);
	return () => window.removeEventListener("hashchange", syncHash);
});
</script>

{#if !unlocked}
	<!-- 对齐官方 EncryptedContent.astro 的锁屏结构，图标由外层 Astro slot 注入 -->
	<div class="flex justify-center px-4 py-12">
		<div class="flex w-full max-w-100 flex-col items-center gap-3 text-center">
			{@render children?.()}
			<h3 class="m-0 text-lg font-bold text-black/80 dark:text-white/80">本栏受密码保护</h3>
			<p class="m-0 text-sm leading-relaxed text-black/40 dark:text-white/40">
				清单在构建时已加密，没有密码时页面里只有一段密文。<br />未满 18 岁请勿继续。
			</p>
			<form class="mt-2 w-full space-y-2" onsubmit={onSubmit}>
				<input
					type="password"
					autocomplete="off"
					placeholder="输入密码"
					bind:value={pwd}
					disabled={busy}
					class="w-full rounded-lg border border-black/8 bg-black/5 px-3 py-2 text-sm text-black/80 placeholder-black/25 outline-hidden transition focus:border-(--primary) dark:border-white/8 dark:bg-white/10 dark:text-white/80 dark:placeholder-white/25"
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
				<p class="m-0 text-xs text-red-500 dark:text-red-400">
					当前不是 https，浏览器不提供解密接口。
					{#if secureHref}<a class="underline" href={secureHref}>换成 https 再试</a>{/if}
				</p>
			{:else if wrong}
				<p class="m-0 text-xs text-red-500 dark:text-red-400">密码不对</p>
			{/if}
			<p class="m-0 mt-1 text-xs text-30">
				密码仅保存在当前标签页 sessionStorage，关闭即清除
			</p>
		</div>
	</div>
{:else if detail}
	<button
		type="button"
		onclick={closeDetail}
		class="mb-4 inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-sm text-(--primary) hover:underline"
	>
		<span aria-hidden="true">←</span>
		返回列表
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
	<div class="mb-4 flex flex-wrap items-center gap-2.5 text-xs text-50 tabular-nums">
		<span>共 {items.length} 部 · 已评 {scoredCount} 部</span>
		<button
			type="button"
			class="ml-auto cursor-pointer rounded-lg border border-(--line-divider) bg-transparent px-3 py-1 text-xs text-50 transition hover:border-(--primary) hover:text-(--primary)"
			onclick={lock}
		>
			上锁
		</button>
	</div>

	<MediaList
		items={listItems}
		{filters}
		{sorts}
		onItemClick={(it, e) => {
			e.preventDefault();
			openDetail(it.id);
		}}
	/>
{/if}
