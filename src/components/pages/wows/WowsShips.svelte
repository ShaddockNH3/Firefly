<script lang="ts">
import ClientPagination from "@/components/common/ClientPagination.svelte";
import MediaFilters from "../media/MediaFilters.svelte";

interface Ship {
	shipId: number;
	name: string;
	tier: number;
	type: string;
	typeLabel: string;
	nationLabel: string;
	premium: boolean;
	image: string | null;
	battles: number;
	winrate: number;
	avgDamage: number;
	pr: number | null;
	prLabel: string;
}

interface Props {
	ships: Ship[];
	perPage?: number;
}

const { ships, perPage = 12 }: Props = $props();

const SORTS = [
	{ key: "battles", label: "场次" },
	{ key: "winrate", label: "胜率" },
	{ key: "avgDamage", label: "场均伤害" },
	{ key: "pr", label: "PR" },
] as const;

type SortKey = (typeof SORTS)[number]["key"];

/** 按某个字段归组，多的排前面 */
const groupBy = (pick: (s: Ship) => string) => {
	const map = new Map<string, number>();
	for (const s of ships) {
		const k = pick(s);
		map.set(k, (map.get(k) ?? 0) + 1);
	}
	return [...map.entries()].sort(
		(a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
	);
};

const types = $derived(groupBy((s) => s.typeLabel));
const nations = $derived(groupBy((s) => s.nationLabel));
const tiers = $derived(
	[...new Set(ships.map((s) => s.tier))].sort((a, b) => a - b),
);

let type = $state("全部");
let nation = $state("全部");
let tier = $state<number | "全部">("全部");
let sort = $state<SortKey>("battles");
let page = $state(1);

const list = $derived(
	ships
		.filter(
			(s) =>
				(type === "全部" || s.typeLabel === type) &&
				(nation === "全部" || s.nationLabel === nation) &&
				(tier === "全部" || s.tier === tier),
		)
		.slice()
		.sort((a, b) => Number(b[sort] ?? 0) - Number(a[sort] ?? 0)),
);

const totalPages = $derived(Math.max(1, Math.ceil(list.length / perPage)));
const view = $derived(list.slice((page - 1) * perPage, page * perPage));

const frows = $derived([
	{
		key: "type",
		label: "舰种",
		items: [["全部", ships.length] as [string, number], ...types],
	},
	{ key: "nation", label: "国家", items: [["全部"] as [string], ...nations] },
	{
		key: "tier",
		label: "等级",
		items: [["全部"] as [string], ...tiers.map((t) => [`T${t}`] as [string])],
	},
	{
		key: "sort",
		label: "排序",
		items: SORTS.map((s) => [s.label] as [string]),
	},
]);
const fvalues = $derived({
	type,
	nation,
	tier: tier === "全部" ? "全部" : `T${tier}`,
	sort: SORTS.find((s) => s.key === sort)?.label ?? SORTS[0].label,
});
function pickFilter(key: string, v: string) {
	if (key === "type") type = v;
	else if (key === "nation") nation = v;
	else if (key === "tier") tier = v === "全部" ? "全部" : Number(v.slice(1));
	else sort = (SORTS.find((s) => s.label === v)?.key ?? "battles") as SortKey;
	page = 1;
}

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
const num = (v: number) => v.toLocaleString("en-US");
</script>

<div class="my-4">
	<MediaFilters rows={frows} values={fvalues} onpick={pickFilter} />
	<p class="m-0 text-xs text-50 tabular-nums">共 {list.length} 艘</p>
</div>

{#if view.length > 0}
	<div class="card-grid" style="--card-grid-min-width: 172px">
		{#each view as s (s.shipId)}
			<div class="overflow-hidden rounded-(--radius-large) border border-(--line-divider) bg-(--card-bg) transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
				<div class="relative flex aspect-video items-center justify-center px-2 pt-2 pb-1">
					{#if s.image}
						<img
							src={s.image}
							alt={s.name}
							loading="lazy"
							decoding="async"
							referrerpolicy="no-referrer"
							class="max-h-full max-w-full object-contain"
						/>
					{:else}
						<span class="text-xs text-50">{s.name}</span>
					{/if}
					<span class="absolute top-1.5 left-1.5 rounded-md border border-(--line-divider) bg-(--card-bg)/85 px-1.5 py-0.5 text-[0.64rem] font-bold text-(--primary) backdrop-blur-xs">
						T{s.tier}
					</span>
					<span class="absolute top-1.5 right-1.5 rounded-md border border-(--line-divider) bg-(--card-bg)/85 px-1.5 py-0.5 text-[0.64rem] font-bold text-50 backdrop-blur-xs">
						{s.typeLabel}
					</span>
				</div>
				<div class="px-3 pt-2 pb-3">
					<div class="flex items-center gap-1.5">
						<span class="truncate text-sm font-semibold text-90">{s.name}</span>
						{#if s.pr !== null}
							<span
								title={`PR ${s.pr} · ${s.prLabel}`}
								class="ml-auto shrink-0 rounded-md bg-(--primary)/12 px-1.5 py-0.5 text-[0.66rem] font-bold text-(--primary) tabular-nums"
							>
								{s.pr}
							</span>
						{/if}
					</div>
					<div class="mt-0.5 text-[0.68rem] text-50">
						{s.nationLabel}{s.premium ? " · 金币" : ""}
					</div>
					<div class="mt-2 flex justify-between gap-1 border-t border-(--line-divider) pt-2 text-[0.64rem] text-50">
						<span class="flex min-w-0 flex-col">
							<b class="text-xs font-semibold text-90 tabular-nums">{num(s.battles)}</b>
							场次
						</span>
						<span class="flex min-w-0 flex-col">
							<b class="text-xs font-semibold text-90 tabular-nums">{pct(s.winrate)}</b>
							胜率
						</span>
						<span class="flex min-w-0 flex-col">
							<b class="text-xs font-semibold text-90 tabular-nums">{num(s.avgDamage)}</b>
							场均
						</span>
					</div>
				</div>
			</div>
		{/each}
	</div>

	{#if totalPages > 1}
		<ClientPagination
			totalItems={list.length}
			itemsPerPage={perPage}
			currentPage={page}
			onPageChange={(p) => (page = p)}
		/>
	{/if}
{:else}
	<p class="py-10 text-center text-sm text-50">没有符合条件的舰船。</p>
{/if}
