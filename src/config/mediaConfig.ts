// 媒体列表（galgame / 小说 / 番剧 / 漫画 / 单机游戏）的状态词表与排序项
// 加一个状态或改一句文案，只改这里；筛选组件从配置读，不再写死在页面里

import type { MediaSort } from "../types/mediaConfig";

/** galgame：通关状态 */
export const galgameStatuses: readonly string[] = [
	"已通关",
	"在玩",
	"想玩",
	"弃坑",
];

/** 小说：阅读状态 */
export const novelStatuses: readonly string[] = [
	"在读",
	"读过",
	"想读",
	"弃坑",
];

/** 番剧：追番状态（搁置 / 抛弃 沿用番组计划的说法） */
export const animeStatuses: readonly string[] = [
	"在看",
	"看过",
	"想看",
	"搁置",
	"抛弃",
];

/** 漫画：阅读状态（和番剧同一套词，界面上统一） */
export const mangaStatuses: readonly string[] = [
	"在看",
	"看过",
	"想看",
	"搁置",
	"抛弃",
];

/** 单机游戏：游玩状态 */
export const gameStatuses: readonly string[] = ["通关", "在玩", "想玩", "弃坑"];

/** 小说排序项 */
export const novelSorts: MediaSort[] = [
	{ key: "act", label: "最近" },
	{ key: "score", label: "评分" },
	{ key: "title", label: "书名" },
];

/** 番剧排序项 */
export const animeSorts: MediaSort[] = [
	{ key: "recent", label: "最近" },
	{ key: "score", label: "我的评分" },
	{ key: "external", label: "Bangumi 评分" },
	{ key: "date", label: "放送" },
];

/** 漫画排序项（external 对应 Bangumi 外部评分） */
export const mangaSorts: MediaSort[] = [
	{ key: "recent", label: "最近" },
	{ key: "score", label: "我的评分" },
	{ key: "external", label: "Bangumi 评分" },
	{ key: "date", label: "连载" },
];

/** 单机游戏排序项 */
export const gameSorts: MediaSort[] = [
	{ key: "recent", label: "最近" },
	{ key: "score", label: "我的评分" },
	{ key: "year", label: "年份" },
	{ key: "difficulty", label: "难度" },
];
