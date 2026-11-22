<script lang="ts">
// 通用媒体卡片：对齐官方 Bangumi / VNDB 卡片视觉（封面 + 左上状态 + 右上评分 + 底部渐变文字）
interface Props {
	href: string;
	title: string;
	sub?: string;
	cover?: string;
	score?: number | null;
	status?: string;
	tags?: string[];
	/** 有进度条时传当前进度/总数，例如在看番剧 */
	progress?: { cur: number; total: number } | null;
	onclick?: (e: MouseEvent) => void;
}

const {
	href,
	title,
	sub = "",
	cover = "",
	score = null,
	status = "",
	tags = [],
	progress = null,
	onclick,
}: Props = $props();

const STATUS_COLORS: Record<string, string> = {
	看过: "bg-green-500",
	已通关: "bg-green-500",
	通关: "bg-green-500",
	已读完: "bg-green-500",
	读过: "bg-green-500",
	在看: "bg-yellow-500",
	在玩: "bg-yellow-500",
	在读: "bg-yellow-500",
	想看: "bg-blue-500",
	想玩: "bg-blue-500",
	想读: "bg-blue-500",
	搁置: "bg-orange-500",
	抛弃: "bg-red-500",
	弃坑: "bg-red-500",
	未评: "bg-gray-500",
};

const statusColor = $derived(STATUS_COLORS[status] ?? "bg-gray-500");
const visibleTags = $derived(tags.slice(0, 2));
const hiddenTagCount = $derived(Math.max(tags.length - visibleTags.length, 0));
const progressPct = $derived(
	progress && progress.total > 0
		? Math.min(100, Math.round((progress.cur / progress.total) * 100))
		: 0,
);
</script>

<a
	{href}
	{title}
	{onclick}
	class="group relative block overflow-hidden rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg no-underline"
>
	<div class="relative aspect-2/3 overflow-hidden bg-(--btn-regular-bg)">
		{#if cover}
			<img
				src={cover}
				alt={title}
				loading="lazy"
				decoding="async"
				referrerpolicy="no-referrer"
				class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
			/>
		{:else}
			<div
				class="flex h-full w-full items-center justify-center bg-linear-to-br from-(--primary)/15 to-(--primary)/35 p-4 text-center"
			>
				<span class="line-clamp-4 text-sm font-bold leading-relaxed text-75">
					{title}
				</span>
			</div>
		{/if}

		{#if status}
			<div
				class="absolute top-2 left-2 rounded-full px-2 py-0.5 text-xs font-medium text-white {statusColor}"
			>
				{status}
			</div>
		{/if}

		{#if score !== null && score !== undefined}
			<div
				class="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm tabular-nums"
			>
				<span class="text-yellow-400">★</span>
				{score.toFixed(1)}
			</div>
		{/if}

		<div
			class="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent"
		></div>

		<div class="absolute right-0 bottom-0 left-0 p-3">
			<h3 class="m-0 line-clamp-2 text-sm font-bold leading-snug text-white drop-shadow">
				{title}
			</h3>
			{#if sub}
				<p class="mt-0.5 truncate text-xs text-white/75 m-0">{sub}</p>
			{/if}

			{#if progress && progress.total > 0}
				<div class="mt-1.5 flex items-center gap-2">
					<div class="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
						<div
							class="h-full rounded-full bg-(--primary)"
							style={`width:${progressPct}%`}
						></div>
					</div>
					<span class="shrink-0 text-[0.65rem] text-white/80 tabular-nums">
						{progress.cur}/{progress.total}
					</span>
				</div>
			{:else if visibleTags.length > 0}
				<div class="mt-1.5 flex flex-wrap gap-1">
					{#each visibleTags as tag}
						<span
							class="rounded bg-white/20 px-1.5 py-0.5 text-[0.6rem] text-white/90 backdrop-blur-sm"
						>
							{tag}
						</span>
					{/each}
					{#if hiddenTagCount > 0}
						<span
							class="rounded bg-white/20 px-1.5 py-0.5 text-[0.6rem] text-white/70 backdrop-blur-sm"
						>
							+{hiddenTagCount}
						</span>
					{/if}
				</div>
			{/if}
		</div>
	</div>
</a>
