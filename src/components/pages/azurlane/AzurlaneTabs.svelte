<script lang="ts">
import { onMount, type Snippet } from "svelte";
import GridSkeleton from "@/components/common/GridSkeleton.svelte";
import TabNav from "@/components/common/TabNav.svelte";
import DexGrid from "./DexGrid.svelte";
import SkinWall from "./SkinWall.svelte";

interface Props {
	shipsTotal: number;
	skinsTotal: number;
	dexUrl: string;
	skinsUrl: string;
	children?: Snippet;
}

const { shipsTotal, skinsTotal, dexUrl, skinsUrl, children }: Props = $props();

type DexPayload = {
	ships: {
		i: string;
		n: string;
		f: string;
		t: string;
		r: string;
		g: string;
		av: string;
	}[];
	owned: string[];
};

type SkinsPayload = {
	skins: {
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
	}[];
	owned: string[];
};

let activeTab = $state("profile");
let dexData = $state<DexPayload | null>(null);
let dexLoading = $state(false);
let skinsData = $state<SkinsPayload | null>(null);
let skinsLoading = $state(false);

const tabs = $derived([
	{ id: "profile", name: "档案" },
	{ id: "dex", name: "图鉴", count: shipsTotal },
	{ id: "skins", name: "换装", count: skinsTotal },
]);

async function ensureDex() {
	if (dexData || dexLoading) return;
	dexLoading = true;
	try {
		const res = await fetch(dexUrl);
		if (res.ok) dexData = (await res.json()) as DexPayload;
	} finally {
		dexLoading = false;
	}
}

async function ensureSkins() {
	if (skinsData || skinsLoading) return;
	skinsLoading = true;
	try {
		const res = await fetch(skinsUrl);
		if (res.ok) skinsData = (await res.json()) as SkinsPayload;
	} finally {
		skinsLoading = false;
	}
}

function selectTab(id: string) {
	activeTab = id;
	if (id === "dex") ensureDex();
	else if (id === "skins") ensureSkins();
}

onMount(() => {
	const hash = window.location.hash.replace(/^#/, "");
	if (hash === "dex" || hash === "skins" || hash === "profile") {
		selectTab(hash);
	}
});
</script>

<TabNav
	{tabs}
	{activeTab}
	onTabChange={selectTab}
	useHash={true}
/>

{#if activeTab === "dex"}
	{#if dexData}
		<DexGrid ships={dexData.ships} owned={dexData.owned} />
	{:else}
		<GridSkeleton />
	{/if}
{:else if activeTab === "skins"}
	{#if skinsData}
		<SkinWall skins={skinsData.skins} owned={skinsData.owned} />
	{:else}
		<GridSkeleton />
	{/if}
{:else}
	{@render children?.()}
{/if}
