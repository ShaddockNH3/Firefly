<script lang="ts">
import { onMount } from "svelte";
import ClientPagination from "@/components/common/ClientPagination.svelte";
import TabNav from "@/components/common/TabNav.svelte";
import { novelSorts, novelStatuses } from "@/config/media";
import { ALL, countAll, countStatuses, sortMedia } from "@/utils/media-utils";
import MediaFilters from "../media/MediaFilters.svelte";

interface Book {
	slug: string;
	title: string;
	author: string;
	platform: string;
	category: string;
	tags: string[];
	status: string;
	score: number | null;
	length: string;
	note: string;
	act: string;
}

interface SourceMeta {
	name: string;
	platform: string;
	note: string;
}

interface Props {
	books: Book[];
	sourceJson: string;
	sourceMeta: SourceMeta[];
	sourceUpdated: string;
}

const { books, sourceJson, sourceMeta, sourceUpdated }: Props = $props();

const PLATS: [string, string][] = [
	["fanqie", "番茄"],
	["qidian", "起点"],
	["light", "轻小说"],
];

const PLAT_COVER_CLASS: Record<string, string> = {
	fanqie:
		"bg-linear-to-br from-[#fff3ec] to-[#ffdcc9] text-[#a33f16] dark:from-[#3a2419] dark:to-[#2a1a12] dark:text-[#f0b394]",
	qidian:
		"bg-linear-to-br from-[#fff0f0] to-[#ffd5d5] text-[#9c2020] dark:from-[#3a1d1d] dark:to-[#281414] dark:text-[#f0a0a0]",
	light:
		"bg-linear-to-br from-[#f2f1ff] to-[#ddd9ff] text-[#4b3f9e] dark:from-[#241f45] dark:to-[#1a1633] dark:text-[#b3a9f0]",
};

const ITEMS_PER_PAGE = 24;

let tab = $state(PLATS[0][0]);
let st = $state(ALL);
let cat = $state(ALL);
let sort = $state(novelSorts[0].key);
let currentPage = $state(1);
let codeOpen = $state(false);
let copied = $state(false);

// 从详情页返回时靠 hash 停在原来的平台
onMount(() => {
	const h = location.hash.slice(1);
	if (h && PLATS.some(([k]) => k === h)) tab = h;
});

const platBooks = $derived(books.filter((b) => b.platform === tab));

const rows = $derived([
	{
		key: "st",
		label: "状态",
		items: countStatuses(platBooks, novelStatuses, (b) => b.status),
	},
	{ key: "cat", label: "分类", items: countAll(platBooks, (b) => b.category) },
	{
		key: "sort",
		label: "排序",
		items: novelSorts.map((s) => [s.label] as [string]),
	},
]);

const sortLabel = $derived(
	novelSorts.find((s) => s.key === sort)?.label ?? novelSorts[0].label,
);
const values = $derived({ st, cat, sort: sortLabel });

function pick(key: string, value: string) {
	if (key === "st") st = value;
	else if (key === "cat") cat = value;
	else if (key === "sort")
		sort = novelSorts.find((s) => s.label === value)?.key ?? sort;
	currentPage = 1;
}

const list = $derived(
	sortMedia(
		platBooks.filter(
			(b) =>
				(st === ALL || b.status === st) && (cat === ALL || b.category === cat),
		),
		sort,
		{ recent: (b) => b.act, score: (b) => b.score, title: (b) => b.title },
	),
);

const pagedList = $derived(
	list.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE),
);

function pickTab(key: string) {
	tab = key;
	st = ALL;
	cat = ALL;
	currentPage = 1;
	history.replaceState(null, "", key === "src" ? location.pathname : `#${key}`);
	window.scrollTo({ top: 0 });
}

async function copyJson() {
	try {
		await navigator.clipboard.writeText(sourceJson);
		copied = true;
		setTimeout(() => (copied = false), 1600);
	} catch {
		copied = false;
	}
}
</script>

<TabNav
	tabs={[
		...PLATS.map(([k, label]) => ({
			id: k,
			name: label,
			count: books.filter((b) => b.platform === k).length,
		})),
		{ id: "src", name: "书源分享" },
	]}
	activeTab={tab}
	onTabChange={pickTab}
	useHash={false}
/>

{#if tab === "src"}
	<section>
		<h3 class="m-0 mb-1 text-base font-bold text-90">书源分享</h3>
		<p class="m-0 mb-4 text-xs text-50">
			自用书源，番茄 / 起点 / 轻小说共 {sourceMeta.length} 个源 · 更新于 {sourceUpdated}
		</p>

		<div
			class="relative overflow-hidden rounded-xl border border-(--line-divider) bg-black/3 dark:bg-white/5 {codeOpen
				? 'max-h-[60vh] overflow-auto'
				: 'max-h-40'}"
		>
			<pre class="m-0 p-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words text-75"><code>{sourceJson}</code></pre>
			{#if !codeOpen}
				<div class="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-(--card-bg) to-transparent"></div>
			{/if}
		</div>

		<div class="mt-3 flex gap-2">
			<button
				type="button"
				onclick={copyJson}
				class="cursor-pointer rounded-full bg-(--primary) px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 dark:text-black/70"
			>
				{copied ? "已复制" : "复制 JSON"}
			</button>
			<button
				type="button"
				onclick={() => (codeOpen = !codeOpen)}
				class="cursor-pointer rounded-full border border-(--line-divider) bg-(--card-bg) px-3.5 py-1.5 text-xs font-medium text-50 transition hover:border-(--primary) hover:text-(--primary)"
			>
				{codeOpen ? "收起" : "展开全部"}
			</button>
		</div>

		<div class="mt-5 divide-y divide-(--line-divider) border-t border-(--line-divider) pt-1">
			{#each sourceMeta as s (s.name)}
				<div class="flex items-center gap-2.5 py-2.5 text-xs">
					<span class="font-semibold text-90">{s.name}</span>
					<span class="shrink-0 rounded-md bg-(--btn-regular-bg) px-2 py-0.5 text-[0.68rem] text-(--btn-content)">
						{s.platform}
					</span>
					<span class="ml-auto text-right text-50">{s.note}</span>
				</div>
			{/each}
		</div>
		<p class="mt-3 mb-0 text-xs text-50">番茄同名书很多，搜索建议直接搜作者名。</p>
	</section>
{:else}
	<MediaFilters {rows} {values} onpick={pick} />

	{#if pagedList.length > 0}
		<div class="card-grid" style="--card-grid-min-width: 280px">
			{#each pagedList as b (b.slug)}
				<a
					href={`/novels/${b.slug}/`}
					class="group flex gap-3.5 rounded-xl border border-(--line-divider) bg-(--card-bg) p-3.5 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-(--primary)/50 hover:shadow-md"
				>
					<div
						class="relative flex h-29 w-21.5 shrink-0 items-center justify-center overflow-hidden rounded-lg p-2 ring-1 ring-inset ring-black/8 dark:ring-white/8 {PLAT_COVER_CLASS[b.platform] ?? 'bg-(--btn-regular-bg) text-75'}"
					>
						<span class="line-clamp-5 text-center text-[0.68rem] font-semibold leading-snug break-all">
							{b.title}
						</span>
						{#if b.status}
							<span class="absolute top-1 right-1 rounded bg-white/85 px-1 py-0.5 text-[0.58rem] font-bold dark:bg-black/50">
								{b.status}
							</span>
						{/if}
					</div>
					<div class="flex min-w-0 flex-1 flex-col gap-1">
						<div class="flex items-baseline gap-2">
							<span class="line-clamp-2 text-sm font-bold leading-snug text-90 transition group-hover:text-(--primary)">
								{b.title}
							</span>
							{#if b.score !== null}
								<span class="ml-auto shrink-0 text-sm font-bold text-(--primary) tabular-nums">
									{b.score.toFixed(1)}
								</span>
							{/if}
						</div>
						<div class="text-xs text-50">{[b.author, b.length].filter(Boolean).join(" · ")}</div>
						{#if b.note}
							<div class="line-clamp-2 text-xs leading-relaxed text-50 opacity-90">{b.note}</div>
						{/if}
						<div class="mt-auto flex flex-wrap gap-1 pt-1">
							{#if b.category}
								<span class="rounded bg-(--primary)/12 px-1.5 py-0.5 text-[0.68rem] font-medium text-(--primary)">
									{b.category}
								</span>
							{/if}
							{#each b.tags as t (t)}
								<span class="rounded bg-(--btn-regular-bg) px-1.5 py-0.5 text-[0.68rem] text-(--btn-content)">
									{t}
								</span>
							{/each}
						</div>
					</div>
				</a>
			{/each}
		</div>

		<ClientPagination
			totalItems={list.length}
			itemsPerPage={ITEMS_PER_PAGE}
			{currentPage}
			onPageChange={(p) => (currentPage = p)}
		/>
	{:else}
		<p class="py-10 text-center text-sm text-50">这个条件下没有书。</p>
	{/if}
{/if}
