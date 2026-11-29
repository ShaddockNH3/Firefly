import type { SiteConfig } from "./siteConfig";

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
