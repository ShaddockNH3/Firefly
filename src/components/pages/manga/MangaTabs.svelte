<script lang="ts">
import { onMount, type Snippet } from "svelte";
import TabNav from "@/components/common/TabNav.svelte";
import { mangaSorts, mangaStatuses } from "@/config/media";
import MediaList, {
	type MediaFilterDef,
	type MediaListItem,
} from "../media/MediaList.svelte";
import AdultManga from "./AdultManga.svelte";

interface Props {
	items: MediaListItem[];
	adultPayload: string;
	children?: Snippet;
}

const { items, adultPayload, children }: Props = $props();

let activeTab = $state("general");

const tabs = $derived([
	{ id: "general", name: "一般向", count: items.length },
	{ id: "adult", name: "成人向 (18+)" },
]);

const filters: MediaFilterDef[] = [
	{ key: "st", label: "状态", order: mangaStatuses },
	{ key: "tag", label: "标签", minCount: 2 },
];

function syncFromHash() {
	const raw = window.location.hash.replace(/^#/, "");
	if (raw === "adult" || raw.startsWith("adult/")) {
		activeTab = "adult";
	} else if (raw === "general") {
		activeTab = "general";
	}
}

onMount(() => {
	syncFromHash();
	window.addEventListener("hashchange", syncFromHash);
	return () => window.removeEventListener("hashchange", syncFromHash);
});
</script>

<TabNav
	{tabs}
	{activeTab}
	onTabChange={(id) => (activeTab = id)}
	useHash={true}
/>

{#if activeTab === "adult"}
	<AdultManga payload={adultPayload}>
		{@render children?.()}
	</AdultManga>
{:else}
	<MediaList
		{items}
		{filters}
		sorts={mangaSorts}
		emptyText="还没有收藏的漫画。在 src/content/manga/ 里加一条就会出现在这里。"
	/>
{/if}
