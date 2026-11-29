<script lang="ts">
import { onMount } from "svelte";
import Icon from "@/components/common/Icon.svelte";
import MediaFilters from "../media/MediaFilters.svelte";

interface Skin {
	s: string;
	n: string;
	k: string;
	th: string;
	y: string;
	d: string;
	p: string;
	i: string;
	t?: string;
	full?: string;
	w?: number;
	h?: number;
}

interface Props {
	skins: Skin[];
	owned?: string[];
	perGroup?: number;
}

const { skins, owned = [], perGroup = 10 }: Props = $props();

const ownSet = $derived(new Set(owned));
const hasRecord = $derived(owned.length > 0);

let own = $state("全部");
let type = $state("全部");
let q = $state("");
let open = $state<string[]>([]);

const LIMIT = perGroup;

const matchOwn = (k: Skin) => {
	if (own === "已拥有") return ownSet.has(k.n);
	if (own === "未拥有") return !ownSet.has(k.n);
	return true;
};

const matchType = (k: Skin) => {
	if (type === "L2D") return k.k === "L2D";
	if (type === "改造") return k.k === "改造";
	if (type === "婚纱") return k.th === "誓约";
	return true;
};

const matchQ = (k: Skin) => {
	if (!q) return true;
	const s = q.toLowerCase();
	return k.n.toLowerCase().includes(s) || k.s.toLowerCase().includes(s);
};

const base = $derived(skins.filter((k) => matchType(k) && matchQ(k)));
const list = $derived(base.filter(matchOwn));

// 改造和婚纱固定排最后，其余按组内数量倒序
const LAST: Record<string, number> = { 改造: 100, 誓约: 101 };

const groups = $derived.by(() => {
	const m = new Map<string, Skin[]>();
	for (const k of list) {
		const g = k.th || "其他";
		const bucket = m.get(g);
		if (bucket) bucket.push(k);
		else m.set(g, [k]);
	}
	for (const arr of m.values()) {
		arr.sort((a, b) => {
			const da = a.d || "";
			const db = b.d || "";
			if (da !== db) return db.localeCompare(da);
			return a.n.localeCompare(b.n, "zh");
		});
	}
	return [...m.entries()].sort((a, b) => {
		const ra = LAST[a[0]] ?? 0;
		const rb = LAST[b[0]] ?? 0;
		if (ra !== rb) return ra - rb;
		return b[1].length - a[1].length;
	});
});

const countOwn = $derived({
	all: base.length,
	yes: base.filter((k) => ownSet.has(k.n)).length,
});

const countType = $derived({
	l2d: skins.filter((k) => k.k === "L2D" && matchQ(k)).length,
	refit: skins.filter((k) => k.k === "改造" && matchQ(k)).length,
	oath: skins.filter((k) => k.th === "誓约" && matchQ(k)).length,
});

const frows = $derived([
	{
		key: "own",
		label: "拥有",
		items: [
			["全部", countOwn.all],
			["已拥有", countOwn.yes],
			["未拥有", countOwn.all - countOwn.yes],
		] as [string, number][],
	},
	{
		key: "type",
		label: "类型",
		items: [
			["全部", skins.filter(matchQ).length],
			["L2D", countType.l2d],
			["改造", countType.refit],
			["婚纱", countType.oath],
		] as [string, number][],
	},
]);
const fvalues = $derived({ own, type });
function pickFilter(key: string, v: string) {
	if (key === "own") own = v;
	else type = v;
	open = [];
}

function toggle(th: string) {
	open = open.includes(th) ? open.filter((x) => x !== th) : [...open, th];
}

// 通知官方全局 FancyboxManager 绑定 [data-fancybox] 灯箱
onMount(() => {
	document.dispatchEvent(new CustomEvent("dynamic-gallery:ready"));
});
</script>

<div class="mb-3 flex flex-col gap-3">
	<div class="relative max-w-72">
		<Icon
			icon="material-symbols:search"
			class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-lg text-neutral-400 dark:text-neutral-500"
		/>
		<input
			type="search"
			class="w-full rounded-xl border border-(--line-divider) bg-transparent py-2 pr-4 pl-10 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-all duration-200 focus:border-(--primary) focus:ring-1 focus:ring-(--primary) dark:text-neutral-100 dark:placeholder-neutral-500"
			placeholder="搜船名 / 皮肤名"
			bind:value={q}
		/>
	</div>
	<MediaFilters rows={frows} values={fvalues} onpick={pickFilter} />
</div>

{#if hasRecord}
	<div class="mb-5 flex items-center gap-2.5 text-xs text-50 tabular-nums">
		<span>已拥有 {owned.length} / {skins.length} 套</span>
		<span class="h-1 flex-1 max-w-44 overflow-hidden rounded-full bg-(--line-divider)">
			<i
				class="block h-full rounded-full bg-(--primary)"
				style={`width:${((owned.length / skins.length) * 100).toFixed(1)}%`}
			></i>
		</span>
	</div>
{/if}

{#if groups.length === 0}
	<p class="py-12 text-center text-sm text-50">这个条件下没有皮肤。</p>
{/if}

{#each groups as [th, arr] (th)}
	<section class="mb-7 last:mb-0">
		<div class="mb-3 flex items-baseline gap-2 border-b border-(--line-divider) pb-2">
			<b class="text-sm font-bold text-90">{th}</b>
			<span class="text-xs text-50 tabular-nums">{arr.length} 套</span>
			{#if hasRecord}
				<span class="text-xs text-50 tabular-nums">
					已有 {arr.filter((k) => ownSet.has(k.n)).length}
				</span>
			{/if}
			{#if open.includes(th)}
				<button
					type="button"
					class="ml-auto cursor-pointer border-0 bg-transparent p-0 text-xs text-50 transition hover:text-(--primary)"
					onclick={() => toggle(th)}
				>
					收起 ↑
				</button>
			{/if}
		</div>

		<div class="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-[repeat(auto-fill,minmax(138px,1fr))]">
			{#each (open.includes(th) ? arr : arr.slice(0, LIMIT)) as k (k.i)}
				{@const unowned = hasRecord && !ownSet.has(k.n)}
				<a
					href={k.full || k.i}
					data-fancybox={`azurlane-skins-${th}`}
					data-src={k.full || k.i}
					title={k.n}
					class="group block min-w-0 cursor-zoom-in no-underline"
				>
					<div
						class="relative aspect-3/4 overflow-hidden rounded-xl bg-(--btn-regular-bg) shadow-xs transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md {unowned
							? 'border border-dashed border-black/25 dark:border-white/30'
							: ''}"
					>
						<img
							src={k.t || k.i}
							alt={k.n}
							loading="lazy"
							decoding="async"
							referrerpolicy="no-referrer"
							class="absolute inset-0 h-full w-full object-cover {unowned
								? 'opacity-90 saturate-50'
								: ''}"
						/>
						{#if k.k === "L2D"}
							<span class="absolute top-1.5 left-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[0.6rem] font-bold text-amber-700 dark:bg-black/60 dark:text-amber-300">
								L2D
							</span>
						{:else if k.k === "改造"}
							<span class="absolute top-1.5 left-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[0.6rem] font-bold text-sky-700 dark:bg-black/60 dark:text-sky-300">
								改造
							</span>
						{/if}
						{#if unowned}
							<span class="absolute top-1.5 right-1.5 rounded bg-white/95 px-1.5 py-0.5 text-[0.6rem] font-bold text-neutral-600 shadow-xs dark:bg-black/60 dark:text-white/80">
								未拥有
							</span>
						{/if}
					</div>
					<div class="mt-1.5 truncate text-xs font-semibold text-90 transition group-hover:text-(--primary)">
						{k.n}
					</div>
					<div class="truncate text-[0.68rem] text-50">
						{[k.s, k.y].filter(Boolean).join(" · ")}
					</div>
				</a>
			{/each}
		</div>

		{#if arr.length > LIMIT}
			<button
				type="button"
				onclick={() => toggle(th)}
				class="mt-3 block w-full cursor-pointer rounded-xl border border-dashed border-(--line-divider) bg-transparent py-2 text-xs text-50 transition hover:border-(--primary) hover:text-(--primary)"
			>
				{open.includes(th) ? "收起" : `展开全部 ${arr.length} 套`}
			</button>
		{/if}
	</section>
{/each}
