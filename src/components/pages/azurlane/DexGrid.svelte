<script lang="ts">
import ClientPagination from "@/components/common/ClientPagination.svelte";
import Icon from "@/components/common/Icon.svelte";
import MediaFilters from "../media/MediaFilters.svelte";

interface Ship {
	i: string;
	n: string;
	f: string;
	t: string;
	r: string;
	g: string;
	av: string;
}

interface Props {
	ships: Ship[];
	owned?: string[];
	perPage?: number;
}

const { ships, owned = [], perPage = 96 }: Props = $props();

const RARITY_COLOR: Record<string, string> = {
	普通: "#b9bec6",
	稀有: "#7fb3e8",
	精锐: "#b394e8",
	超稀有: "#e8c37f",
	海上传奇: "#f08fb8",
	最高方案: "#e8c37f",
	决战方案: "#f08fb8",
};

const ownSet = $derived(new Set(owned));
const hasRecord = $derived(owned.length > 0);

const groups = $derived(
	["全部", "常规", "改造", "方案", "META", "联动", "特殊"].map((k) => ({
		k,
		n: k === "全部" ? ships.length : ships.filter((s) => s.g === k).length,
	})),
);
const rarities = [
	"全部",
	"海上传奇",
	"决战方案",
	"最高方案",
	"超稀有",
	"精锐",
	"稀有",
	"普通",
];
const factions = $derived([
	"全部",
	...Array.from(new Set(ships.map((s) => s.f))),
]);

let q = $state("");
let st = $state("全部");
let grp = $state("全部");
let rar = $state("全部");
let fac = $state("全部");
let page = $state(1);

// 图鉴顺序：特殊（布里三姐妹，001-003）置顶 → 常规+改造按图鉴号升序（两者共用一套编号）
// → 方案 → META → 联动。后三组在 wiki 里各自从 001 重新编号，只能整组排到后面
const GROUP_ORDER: Record<string, number> = {
	特殊: 0,
	常规: 1,
	改造: 1,
	方案: 2,
	META: 3,
	联动: 4,
};

const filtered = $derived(
	ships
		.filter((s) => {
			if (q && !s.n.includes(q.trim())) return false;
			if (st === "已拥有" && !ownSet.has(s.n)) return false;
			if (st === "未拥有" && ownSet.has(s.n)) return false;
			if (grp !== "全部" && s.g !== grp) return false;
			if (rar !== "全部" && s.r !== rar) return false;
			if (fac !== "全部" && s.f !== fac) return false;
			return true;
		})
		.sort((a, b) => {
			const ga = GROUP_ORDER[a.g] ?? 9;
			const gb = GROUP_ORDER[b.g] ?? 9;
			if (ga !== gb) return ga - gb;
			return (a.i || "").localeCompare(b.i || "");
		}),
);

const view = $derived(filtered.slice((page - 1) * perPage, page * perPage));

const frows = $derived([
	...(hasRecord
		? [
				{
					key: "st",
					label: "状态",
					items: [["全部"], ["已拥有"], ["未拥有"]] as [string][],
				},
			]
		: []),
	{
		key: "grp",
		label: "分组",
		items: groups.map((g) => [g.k, g.n] as [string, number]),
	},
	{ key: "rar", label: "稀有度", items: rarities.map((r) => [r] as [string]) },
	{ key: "fac", label: "阵营", items: factions.map((f) => [f] as [string]) },
]);
const fvalues = $derived({ st, grp, rar, fac });
function pickFilter(key: string, v: string) {
	if (key === "st") st = v;
	else if (key === "grp") grp = v;
	else if (key === "rar") rar = v;
	else fac = v;
	page = 1;
}
</script>

<div class="mb-3.5 flex flex-col gap-2.5">
	<div class="relative max-w-72">
		<Icon
			icon="material-symbols:search"
			class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-lg text-neutral-400 dark:text-neutral-500"
		/>
		<input
			type="search"
			class="w-full rounded-xl border border-(--line-divider) bg-transparent py-2 pr-4 pl-10 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-all duration-200 focus:border-(--primary) focus:ring-1 focus:ring-(--primary) dark:text-neutral-100 dark:placeholder-neutral-500"
			placeholder="搜舰船名"
			bind:value={q}
			oninput={() => (page = 1)}
		/>
	</div>

	<MediaFilters rows={frows} values={fvalues} onpick={pickFilter} />
</div>

{#if view.length > 0}
	<div class="grid grid-cols-4 gap-2.5 sm:grid-cols-6 md:grid-cols-8">
		{#each view as s (s.n + s.i + s.r)}
			<a
				href={`/azurlane/ship/${encodeURIComponent(s.n)}/`}
				title={s.n}
				class="group block min-w-0 text-center no-underline"
			>
				<div
					class="relative aspect-square overflow-hidden rounded-xl border-2 bg-(--card-bg) shadow-xs transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md"
					style={`border-color:${RARITY_COLOR[s.r] ?? "transparent"}`}
				>
					<img
						src={s.av}
						alt={s.n}
						loading="lazy"
						decoding="async"
						referrerpolicy="no-referrer"
						class="absolute inset-0 h-full w-full object-cover {hasRecord && !ownSet.has(s.n)
							? 'opacity-40 grayscale'
							: ''}"
					/>
				</div>
				<div class="mt-1 truncate text-xs text-90 transition group-hover:text-(--primary)">
					{s.n}
				</div>
			</a>
		{/each}
	</div>

	<ClientPagination
		totalItems={filtered.length}
		itemsPerPage={perPage}
		currentPage={page}
		onPageChange={(p) => (page = p)}
	/>
{:else}
	<p class="py-10 text-center text-sm text-50">没有符合条件的舰船。</p>
{/if}
