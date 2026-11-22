import type { SiteConfig } from "@/types/siteConfig";

export type TopicPageKey = keyof SiteConfig["pages"];

export interface TopicConfig {
	/** URL 段，对应 /<slug>/ */
	slug: string;
	/** 对应 siteConfig.pages 的开关名 */
	pageKey: TopicPageKey;
	/** 页面 <title> */
	title: string;
	/** 页面大标题 */
	heading: string;
	/** 页面副标题 / description */
	description: string;
	/** 主题图标名 */
	icon: string;
	/** 系列名，对应 frontmatter 的 series；为空表示占位专题 */
	series: string;
	/** 分组固定顺序；数据里多出来的分组接在后面 */
	order: string[];
	/** 没填 track 的归到这里，排在最后 */
	ungrouped: string;
	/** 尚未开放时的状态文案（如「筹备中」） */
	placeholder?: string;
}

export const topics: TopicConfig[] = [
	{
		slug: "al",
		pageKey: "algo",
		title: "算法 · 长线",
		heading: "算法",
		description: "算法与数据结构的刷题记录",
		icon: "material-symbols:code-blocks",
		series: "算法",
		order: ["记录", "算法学习"],
		ungrouped: "未分组",
	},
	{
		slug: "npee",
		pageKey: "npee",
		title: "考研 · 长线",
		heading: "考研",
		description: "408 与数学二的备考全过程",
		icon: "material-symbols:school",
		series: "NPEE",
		order: ["记录", "笔记", "错题本"],
		ungrouped: "未分组",
	},
	{
		slug: "cs",
		pageKey: "cs",
		title: "CS · 长线",
		heading: "CS",
		description: "计算机基础的学习记录",
		icon: "material-symbols:terminal",
		series: "CS",
		order: ["记录", "CS 学习"],
		ungrouped: "未分组",
	},
	{
		slug: "health",
		pageKey: "health",
		title: "养生 · 长线",
		heading: "养生",
		description: "长期更新的养生记录",
		icon: "material-symbols:spa",
		series: "",
		order: [],
		ungrouped: "未分组",
		placeholder: "筹备中",
	},
];
