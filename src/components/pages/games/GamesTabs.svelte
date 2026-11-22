<script lang="ts">
import { onMount } from "svelte";
import TabNav from "@/components/common/TabNav.svelte";
import { gameSorts, gameStatuses } from "@/config/media";
import MediaList, {
	type MediaFilterDef,
	type MediaListItem,
} from "../media/MediaList.svelte";

interface GameTabGroup {
	id: string;
	name: string;
	items: MediaListItem[];
}

interface Props {
	groups: GameTabGroup[];
}

const { groups }: Props = $props();

let activeTab = $state(groups[0]?.id ?? "");

const tabs = $derived(
	groups.map((g) => ({
		id: g.id,
		name: g.name,
		count: g.items.length,
	})),
);

const currentGroup = $derived(
	groups.find((g) => g.id === activeTab) ?? groups[0],
);

const filters: MediaFilterDef[] = [
	{ key: "kind", label: "版本" },
	{ key: "st", label: "状态", order: gameStatuses },
];

onMount(() => {
	const hash = window.location.hash.replace(/^#/, "");
	if (hash) {
		try {
			const decoded = decodeURIComponent(hash);
			if (groups.some((g) => g.id === decoded)) {
				activeTab = decoded;
			}
		} catch {}
	}
});
</script>

<TabNav
	{tabs}
	{activeTab}
	onTabChange={(id) => (activeTab = id)}
	useHash={true}
/>

{#if currentGroup}
	{#key currentGroup.id}
		<MediaList
			items={currentGroup.items}
			{filters}
			sorts={gameSorts}
			emptyText={`这个游戏还没有记录。在 src/content/games/${currentGroup.id}/ 里加一条就会出现在这里。`}
		/>
	{/key}
{/if}
