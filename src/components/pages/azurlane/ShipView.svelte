<script lang="ts">
import { onMount } from "svelte";

interface Skin {
	s: string;
	n: string;
	k: string;
	th: string;
	y: string;
	d: string;
	p: string;
	i: string;
	owned?: boolean;
	w?: number;
	h?: number;
}

interface Props {
	ship: {
		n: string;
		f: string;
		t: string;
		r: string;
		i: string;
		av: string;
		g?: string;
	};
	info: {
		art?: string;
		refit?: string;
		oath?: string;
		tch?: { u: number; m: number; l: number; ub?: string; lb?: string } | null;
		cp?: number;
		rt?: boolean;
	};
	skins: Skin[];
	owned?: boolean;
	have?: number;
	hasRecord?: boolean;
	maxed?: boolean;
}

const {
	ship,
	info,
	skins,
	owned = false,
	have = 0,
	hasRecord = false,
	maxed = false,
}: Props = $props();

type Entry = {
	n: string;
	i: string;
	k: string;
	sub: string;
	owned: boolean;
};

// 通常 → 各套换装 → 改造 → 誓约
const entries = $derived<Entry[]>([
	{ n: "通常", i: info.art || ship.av, k: "", sub: "", owned: true },
	...skins.map((k) => ({
		n: k.n,
		i: k.i,
		k: k.k,
		sub: [k.th, k.y].filter(Boolean).join(" · "),
		owned: !!k.owned,
	})),
	...(info.refit
		? [{ n: "改造", i: info.refit, k: "改造", sub: "", owned: true }]
		: []),
	...(info.oath
		? [{ n: "誓约", i: info.oath, k: "誓约", sub: "", owned: false }]
		: []),
]);

const defIdx = $derived(entries.findIndex((e) => e.k === "改造"));

let picked = $state<number | null>(null);
const idx = $derived(picked ?? Math.max(defIdx, 0));

const skinCount = $derived(entries.length - 1);
const ownedCount = $derived(
	entries.filter((e) => e.k !== "" && e.owned).length,
);

// 联动船不参与战力复制
const isLink = $derived(ship.g === "联动");
const need = $derived(isLink ? 0 : info.cp && info.cp > 0 ? info.cp : 1);
const tiers = ["0 破", "1 破", "2 破", "未改造", "满破"];
const slots = $derived(info.rt ? [3, 0, 1, 2, 4] : [0, 1, 2, 4]);

const spread = $derived.by(() => {
	const build = (n: number) => {
		const a = [0, 0, 0, 0, 0];
		let r = n;
		for (let k = slots.length - 1; k >= 0 && r > 0; k--) {
			a[slots[k]] = 1;
			r -= 1;
		}
		if (r > 0) a[4] += r;
		return a;
	};
	return { needA: build(need), haveA: build(Math.min(have, need)) };
});

const RAR_CLASS: Record<string, string> = {
	普通: "text-neutral-500 dark:text-neutral-300",
	稀有: "text-sky-600 dark:text-sky-300",
	精锐: "text-purple-600 dark:text-purple-300",
	超稀有: "text-amber-600 dark:text-amber-300",
	最高方案: "text-amber-600 dark:text-amber-300",
	海上传奇: "text-pink-600 dark:text-pink-300",
	决战方案: "text-pink-600 dark:text-pink-300",
};

let track = $state<HTMLDivElement | null>(null);

function scrollSkins(dir: number) {
	track?.scrollBy({ left: dir * 340, behavior: "smooth" });
}

onMount(() => {
	document.dispatchEvent(new CustomEvent("dynamic-gallery:ready"));
});
</script>

<div class="flex flex-col gap-6 md:flex-row md:items-start">
	<div class="w-full max-w-85 shrink-0 md:sticky md:top-22 md:w-[36%]">
		<a
			href={entries[idx].i}
			data-fancybox="azurlane-ship-art"
			data-src={entries[idx].i}
			class="block cursor-zoom-in overflow-hidden rounded-2xl bg-(--card-bg) shadow-md"
		>
			<img
				src={entries[idx].i}
				alt={ship.n}
				referrerpolicy="no-referrer"
				class="block aspect-2/3 w-full object-cover"
			/>
		</a>
		<div class="mt-2 text-center text-xs text-50">{entries[idx].n}</div>
	</div>

	<div class="min-w-0 flex-1">
		<div class="flex flex-wrap items-center gap-2.5 text-2xl font-bold text-90">
			<span>{ship.n}</span>
			<span
				class="rounded-md bg-(--btn-regular-bg) px-2 py-0.5 text-xs font-extrabold {RAR_CLASS[ship.r] ?? 'text-50'}"
			>
				{ship.r}
			</span>
		</div>

		<div class="mt-2 flex flex-wrap items-center gap-2.5 text-xs text-50">
			<span>{ship.f}</span>
			<span>·</span>
			<span>{ship.t}</span>
			{#if ship.i}
				<span>·</span>
				<span>图鉴 {ship.i}</span>
			{/if}
			{#if ship.g && ship.g !== "常规"}
				<span>·</span>
				<span>{ship.g}</span>
			{/if}
			<a
				href={`https://wiki.biligame.com/blhx/${encodeURIComponent(ship.n)}`}
				target="_blank"
				rel="noopener noreferrer"
				class="text-(--primary) no-underline hover:underline"
			>
				wiki ↗
			</a>
			{#if hasRecord}
				<span class="inline-flex flex-wrap items-center gap-3 border-l border-(--line-divider) pl-3">
					{#each [["已获得", owned], ["满星", maxed], ["120 级", maxed]] as [label, active]}
						<span class="inline-flex items-center gap-1.5 whitespace-nowrap {active ? 'text-90' : 'text-50'}">
							<i class="inline-block h-1.5 w-1.5 rounded-full {active ? 'bg-emerald-500' : 'bg-current opacity-30'}"></i>
							{label}
						</span>
					{/each}
				</span>
			{/if}
		</div>

		<div class="mt-4 border-t border-(--line-divider) pt-4">
			<div class="mb-2.5 text-xs font-bold tracking-wider text-50">战力复制人</div>
			<div class="grid grid-cols-[2.2rem_repeat(5,minmax(0,1fr))] items-center gap-1.5">
				<span></span>
				{#each tiers as t, k (t)}
					<span class="pb-0.5 text-center text-[0.65rem] whitespace-nowrap text-50 {slots.length === 4 && k === 3 ? 'opacity-40' : ''}">
						{t}
					</span>
				{/each}

				<span class="text-xs text-50">需要</span>
				{#each spread.needA as n, k (k)}
					<span
						class="flex h-7.5 items-center justify-center rounded-lg text-sm font-bold tabular-nums {n === 0
							? 'text-30 opacity-40'
							: 'bg-black/5 text-90 dark:bg-white/8'}"
					>
						{n === 0 ? "—" : n}
					</span>
				{/each}

				<span class="text-xs text-50">已有</span>
				{#each spread.haveA as n, k (k)}
					{#if !hasRecord || spread.needA[k] === 0}
						<span class="flex h-7.5 items-center justify-center rounded-lg text-sm font-bold text-30 opacity-40">—</span>
					{:else if n >= spread.needA[k]}
						<span class="flex h-7.5 items-center justify-center rounded-lg bg-emerald-500/12 text-sm font-bold text-emerald-600 tabular-nums dark:text-emerald-400">
							{n}
						</span>
					{:else}
						<span class="flex h-7.5 items-center justify-center rounded-lg bg-(--primary)/12 text-sm font-bold text-(--primary) tabular-nums">
							{n}
						</span>
					{/if}
				{/each}
			</div>
			<div class="mt-2 text-xs text-50">
				{#if isLink}
					联动船 · 不计战力复制
				{:else}
					需要 {need} 只
					{#if hasRecord}
						· 已有 {have} 只
						{#if !maxed}
							· {#if have >= need}<span class="text-emerald-600 dark:text-emerald-400">已练齐</span>{:else}还差 {need - have} 只{/if}
						{/if}
					{:else}
						· <span class="opacity-80">未记录</span>
					{/if}
				{/if}
			</div>
		</div>

		<div class="mt-6">
			<div class="mb-3 flex items-center gap-2 text-sm text-90">
				<b class="font-bold">换装</b>
				<span class="text-xs text-50 tabular-nums">
					共 {skinCount} 套{hasRecord ? ` · 已拥有 ${ownedCount}` : ""}
				</span>
				<div class="ml-auto flex gap-1.5">
					<button
						type="button"
						onclick={() => scrollSkins(-1)}
						aria-label="上一组"
						class="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-(--line-divider) bg-(--card-bg) text-sm text-50 transition hover:border-(--primary) hover:text-(--primary)"
					>
						‹
					</button>
					<button
						type="button"
						onclick={() => scrollSkins(1)}
						aria-label="下一组"
						class="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-(--line-divider) bg-(--card-bg) text-sm text-50 transition hover:border-(--primary) hover:text-(--primary)"
					>
						›
					</button>
				</div>
			</div>

			<div
				bind:this={track}
				class="flex gap-3 overflow-x-auto p-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
			>
				{#each entries as e, i (e.n + i)}
					{@const unowned = hasRecord && !e.owned}
					{@const active = idx === i}
					<button
						type="button"
						onclick={() => (picked = i)}
						class="w-36 shrink-0 cursor-pointer border-0 bg-transparent p-0 text-left"
					>
						<div
							class="relative aspect-3/4 overflow-hidden rounded-xl bg-(--card-bg) shadow-xs outline-2 outline-offset-2 transition {active
								? 'outline-(--primary)'
								: 'outline-transparent'} {unowned
								? 'border border-dashed border-black/25 dark:border-white/30'
								: ''}"
						>
							<img
								src={e.i}
								alt={e.n}
								loading="lazy"
								decoding="async"
								referrerpolicy="no-referrer"
								class="absolute inset-0 h-full w-full object-cover {unowned
									? 'opacity-90 saturate-50'
									: ''}"
							/>
							{#if e.k === "L2D"}
								<span class="absolute top-1.5 left-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[0.58rem] font-extrabold text-amber-700 dark:bg-black/60 dark:text-amber-300">
									L2D
								</span>
							{:else if e.k === "改造" || e.k === "誓约"}
								<span class="absolute top-1.5 left-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[0.58rem] font-extrabold text-(--primary) dark:bg-black/60 dark:text-white">
									{e.k}
								</span>
							{/if}
							{#if unowned}
								<span class="absolute top-1.5 right-1.5 rounded bg-white/95 px-1.5 py-0.5 text-[0.58rem] font-bold text-neutral-600 shadow-xs dark:bg-black/60 dark:text-white/80">
									未拥有
								</span>
							{/if}
						</div>
						<div class="mt-1.5 truncate text-xs font-semibold {active ? 'text-(--primary)' : 'text-90'}">
							{e.n}
						</div>
						<div class="truncate text-[0.66rem] text-50">{e.sub || "—"}</div>
					</button>
				{/each}
			</div>
		</div>
	</div>
</div>
