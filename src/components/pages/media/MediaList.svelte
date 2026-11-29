<script lang="ts">
// 通用媒体列表：复用官方 FilterControls、.card-grid 与 ClientPagination
import type { Snippet } from "svelte";
import ClientPagination from "@/components/common/ClientPagination.svelte";
import type { MediaSort } from "@/config/media";
import { ALL, countStatuses } from "@/utils/media-utils";
import MediaCard from "./MediaCard.svelte";
import MediaFilters from "./MediaFilters.svelte";

export interface MediaListItem {
	id: string;
	href: string;
	title: string;
	sub?: string;
	cover?: string;
	status?: string;
	score?: number | null;
	tags?: string[];
	progress?: { cur: number; total: number } | null;
	facets?: Record<string, string | string[]>;
	sort?: Record<string, string | number | null | undefined>;
}

export interface MediaFilterDef {
	key: string;
	label: string;
	/** 固定顺序词表（如状态）；不传则按条目自动统计 */
	order?: readonly string[];
	/** 自动统计时的最少出现次数 */
	minCount?: number;
	/** 自动统计项按数量倒序排列 */
	sortByCount?: boolean;
}

interface Props {
	items: MediaListItem[];
	filters?: MediaFilterDef[];
	sorts?: MediaSort[];
	emptyText?: string;
	itemsPerPage?: number;
	gridMinWidth?: string;
	onItemClick?: (item: MediaListItem, e: MouseEvent) => void;
	card?: Snippet<[MediaListItem]>;
}

const {
	items,
	filters = [],
	sorts = [],
	emptyText = "没有符合条件的作品。",
	itemsPerPage = 24,
	gridMinWidth = "155px",
	onItemClick,
	card,
}: Props = $props();

let selected = $state<Record<string, string>>({});
let sortKey = $state(sorts[0]?.key ?? "");
let currentPage = $state(1);

const facetValues = (item: MediaListItem, key: string): string[] => {
	const raw = item.facets?.[key];
	if (Array.isArray(raw)) return raw.filter(Boolean);
	return raw ? [raw] : [];
};

const filterRows = $derived.by(() => {
	const out: { key: string; label: string; items: [string, number?][] }[] = [];
	for (const def of filters) {
		if (def.order) {
			const counts = countStatuses(
				items,
				def.order,
				(it) => facetValues(it, def.key)[0] ?? "",
			);
			out.push({ key: def.key, label: def.label, items: counts });
		} else {
			const map = new Map<string, number>();
			for (const it of items) {
				for (const val of facetValues(it, def.key)) {
					map.set(val, (map.get(val) ?? 0) + 1);
				}
			}
			const min = def.minCount ?? 1;
			let entries = [...map.entries()].filter(([, n]) => n >= min);
			if (def.sortByCount) {
				entries = entries.sort((a, b) => b[1] - a[1]);
			}
			if (entries.length > 1) {
				out.push({
					key: def.key,
					label: def.label,
					items: [[ALL, items.length], ...entries],
				});
			}
		}
	}
	if (sorts.length > 1) {
		out.push({
			key: "__sort",
			label: "排序",
			items: sorts.map((s) => [s.label] as [string]),
		});
	}
	return out;
});

const activeValues = $derived.by(() => {
	const vals: Record<string, string> = {};
	for (const def of filters) {
		vals[def.key] = selected[def.key] ?? ALL;
	}
	if (sorts.length > 1) {
		vals.__sort =
			sorts.find((s) => s.key === sortKey)?.label ?? sorts[0]?.label ?? "";
	}
	return vals;
});

function handlePick(key: string, value: string) {
	if (key === "__sort") {
		sortKey = sorts.find((s) => s.label === value)?.key ?? sortKey;
	} else {
		selected = { ...selected, [key]: value };
	}
	currentPage = 1;
}

const filteredItems = $derived.by(() => {
	const arr = items.filter((item) =>
		filters.every((def) => {
			const cur = selected[def.key] ?? ALL;
			if (cur === ALL) return true;
			return facetValues(item, def.key).includes(cur);
		}),
	);
	if (!sortKey) return arr;
	return [...arr].sort((a, b) => {
		const va = a.sort?.[sortKey];
		const vb = b.sort?.[sortKey];
		if (sortKey === "title") {
			return String(va ?? "").localeCompare(String(vb ?? ""), "zh");
		}
		if (typeof va === "number" || typeof vb === "number") {
			return (
				(typeof vb === "number" ? vb : -1) - (typeof va === "number" ? va : -1)
			);
		}
		return (
			String(vb ?? "").localeCompare(String(va ?? "")) ||
			a.title.localeCompare(b.title, "zh")
		);
	});
});

const pagedItems = $derived(
	itemsPerPage > 0
		? filteredItems.slice(
				(currentPage - 1) * itemsPerPage,
				currentPage * itemsPerPage,
			)
		: filteredItems,
);
</script>

{#if items.length > 1 && filterRows.length > 0}
	<MediaFilters rows={filterRows} values={activeValues} onpick={handlePick} />
{/if}

{#if pagedItems.length > 0}
	<div class="card-grid" style={`--card-grid-min-width: ${gridMinWidth}`}>
		{#each pagedItems as item (item.id)}
			{#if card}
				{@render card(item)}
			{:else}
				<MediaCard
					href={item.href}
					title={item.title}
					sub={item.sub}
					cover={item.cover}
					score={item.score}
					status={item.status}
					tags={item.tags}
					progress={item.progress}
					onclick={onItemClick ? (e) => onItemClick(item, e) : undefined}
				/>
			{/if}
		{/each}
	</div>

	{#if itemsPerPage > 0}
		<ClientPagination
			totalItems={filteredItems.length}
			{itemsPerPage}
			{currentPage}
			onPageChange={(p) => (currentPage = p)}
		/>
	{/if}
{:else}
	<p class="py-10 text-center text-sm text-50">{emptyText}</p>
{/if}
