import { defineCollection } from "astro:content";
import type { CollectionConfig } from "astro/content/config";
import { glob } from "astro/loaders";
import { type ZodType, z } from "astro/zod";

type PostData = {
	title: string;
	published: Date;
	updated?: Date;
	draft: boolean;
	description: string;
	image: string;
	tags: string[];
	category: string | null;
	lang: string;
	pinned: boolean;
	author: string;
	sourceLink: string;
	licenseName: string;
	licenseUrl: string;
	comment: boolean;
	password: string;
	passwordHint: string;
	series: string;
	seriesOrder?: number;
	// 不进首页/归档/RSS，只活在自己的专题里
	unlisted?: boolean;
	// 专题内的分组：记录 / 笔记 / 错题本
	track?: string;
	// 专题内的科目名，目录页直接用它
	subject?: string;
	prevTitle: string;
	prevSlug: string;
	nextTitle: string;
	nextSlug: string;
};

type DynamicData = {
	published: Date;
	pinned: boolean;
	location: string;
};

type ProjectLink = {
	label: string;
	icon: string;
	value: string;
};

type ProjectData = {
	title: string;
	published: Date;
	draft: boolean;
	order?: number;
	description: string;
	image: string;
	tags: string[];
	link: ProjectLink[];
	status: string;
	lang: string;
};

type MangaData = {
	bgm: number;
	status: string;
	score: number | null;
	read: string;
	started: string;
	finished: string;
	updated: string;
	note: string;
	draft: boolean;
};

type GameData = {
	title: string;
	kind: string;
	platform: string;
	released: string;
	difficulty: number;
	status: string;
	score: number | null;
	updated: string;
	cover: string;
	draft: boolean;
};

type GalgameData = {
	title: string;
	cn: string;
	alt: string;
	developer: string;
	released: string;
	cover: string;
	vndb: string;
	vndbRating: number | null;
	status: string;
	score: number | null;
	hours: number | null;
	started: string;
	finished: string;
	draft: boolean;
};

type NovelData = {
	title: string;
	author: string;
	platform: "fanqie" | "qidian" | "light";
	// 封面，留空则卡片用主色渐变 + 标题兜底
	cover: string;
	category: string;
	tags: string[];
	status: string;
	score: number | null;
	length: string;
	started: string;
	finished: string;
	updated: string;
	note: string;
	draft: boolean;
};

type AnimeData = {
	bgm: number;
	status: string;
	score: number | null;
	ep: number;
	started: string;
	finished: string;
	updated: string;
	note: string;
	draft: boolean;
};

type OtherData = {
	title: string;
	kind: string;
	done: boolean;
	updated: string;
	score: number | null;
	cover: string;
	draft: boolean;
};

type ContentCollection<T> = CollectionConfig<
	ZodType<T>,
	ReturnType<typeof glob>
>;

const postsCollection: ContentCollection<PostData> = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
	schema: z.object({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().nullable().default(""),
		lang: z.string().optional().default(""),
		pinned: z.boolean().optional().default(false),
		author: z.string().optional().default(""),
		sourceLink: z.string().optional().default(""),
		licenseName: z.string().optional().default(""),
		licenseUrl: z.string().optional().default(""),
		comment: z.boolean().optional().default(true),
		password: z.string().optional().default(""),
		passwordHint: z.string().optional().default(""),
		series: z.string().optional().default(""),
		seriesOrder: z.number().optional(),
		// 只在系列/专题里出现，不进首页、归档、标签、分类、RSS
		unlisted: z.boolean().optional(),
		// 专题内的分组（记录 / 笔记 / 错题本）与科目名，目录页直接读，不从路径猜
		track: z.string().optional(),
		subject: z.string().optional(),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});

const specCollection: ContentCollection<Record<string, never>> =
	defineCollection({
		loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/spec" }),
		schema: z.object({}),
	});

const dynamicCollection: ContentCollection<DynamicData> = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/dynamic" }),
	schema: z.object({
		published: z.date(),
		pinned: z.boolean().optional().default(false),
		location: z.string().optional().default(""),
	}),
});

const projectsCollection: ContentCollection<ProjectData> = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
	schema: z.object({
		title: z.string(),
		published: z.date(),
		draft: z.boolean().optional().default(false),
		order: z.number().optional(),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		link: z
			.array(
				z.object({
					label: z.string(),
					icon: z.string().optional().default(""),
					value: z.string(),
				}),
			)
			.optional()
			.default([]),
		status: z.string().optional().default(""),
		lang: z.string().optional().default(""),
	}),
});

const galgameCollection: ContentCollection<GalgameData> = defineCollection({
	loader: glob({
		pattern: ["**/*.{md,mdx}", "!**/_*.{md,mdx}"],
		base: "./src/content/galgame",
	}),
	schema: z.object({
		title: z.string(),
		cn: z.string().optional().default(""),
		alt: z.string().optional().default(""),
		developer: z.string().optional().default(""),
		released: z.string().optional().default(""),
		cover: z.string().optional().default(""),
		vndb: z.string().optional().default(""),
		vndbRating: z.number().nullable().optional().default(null),
		// 已通关 / 在玩 / 想玩 / 弃坑，空表示还没记
		status: z.string().optional().default(""),
		score: z.number().nullable().optional().default(null),
		hours: z.number().nullable().optional().default(null),
		// 开坑日期，空表示还没记
		started: z.string().optional().default(""),
		// 通关日期，空表示还没记
		finished: z.string().optional().default(""),
		draft: z.boolean().optional().default(false),
	}),
});

const gamesCollection: ContentCollection<GameData> = defineCollection({
	// 一条 = 一个版本。目录名（pvz / mc / kr / plague）就是 tab 的 key，
	// 必须在 src/config/gamesConfig.ts 里登记，否则构建时报错
	loader: glob({
		pattern: ["**/*.md", "!**/_*.md"],
		base: "./src/content/games",
	}),
	schema: z.object({
		title: z.string(),
		// 原版 / 改版 / 整合包，自由写，页面按出现过的值汇总成筛选项
		kind: z.string().optional().default("原版"),
		platform: z.string().optional().default("PC"),
		released: z.string().optional().default(""),
		// 1-5，卡片副标题和详情都会用
		difficulty: z.number().optional().default(0),
		// 通关 / 在玩 / 想玩 / 弃坑
		status: z.string().optional().default(""),
		score: z.number().nullable().optional().default(null),
		// 最近一次动过的时间，默认排序用
		updated: z.string().optional().default(""),
		// 留空则卡片上不显示封面，把标题排进卡面
		cover: z.string().optional().default(""),
		draft: z.boolean().optional().default(false),
	}),
});

const mangaCollection: ContentCollection<MangaData> = defineCollection({
	// 和番剧分工一样：我的记录手写在这里，条目信息（封面/简介/卷数/评分）由
	// scripts/fetch-bangumi.mjs --collection manga 抓
	loader: glob({
		pattern: ["**/*.md", "!**/_*.md"],
		base: "./src/content/manga",
	}),
	schema: z.object({
		// 番组计划条目 ID，空则用文件名
		bgm: z.number().optional().default(0),
		// 在看 / 看过 / 想看 / 搁置 / 抛弃，空表示还没记
		status: z.string().optional().default(""),
		score: z.number().nullable().optional().default(null),
		// 读到哪了，自由文本，写「第 42 话」或「第 3 卷」
		read: z.string().optional().default(""),
		started: z.string().optional().default(""),
		finished: z.string().optional().default(""),
		// 最近一次动过的时间，默认排序用
		updated: z.string().optional().default(""),
		// 列表里的一句话短评
		note: z.string().optional().default(""),
		draft: z.boolean().optional().default(false),
	}),
});

const novelsCollection: ContentCollection<NovelData> = defineCollection({
	loader: glob({
		pattern: ["**/*.{md,mdx}", "!**/_*.{md,mdx}"],
		base: "./src/content/novels",
	}),
	schema: z.object({
		title: z.string(),
		author: z.string().optional().default(""),
		// 番茄 / 起点 / 轻小说
		platform: z.enum(["fanqie", "qidian", "light"]),
		// 封面，留空则卡片用主色渐变 + 标题兜底
		cover: z.string().optional().default(""),
		// 分类自由填写，页面按出现过的值汇总成筛选项
		category: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		// 在读 / 读过 / 想读 / 弃坑，空表示还没记
		status: z.string().optional().default(""),
		score: z.number().nullable().optional().default(null),
		// 篇幅，网文写「470 万字」，轻小说写「18 卷」
		length: z.string().optional().default(""),
		started: z.string().optional().default(""),
		finished: z.string().optional().default(""),
		// 最近一次动过的时间，默认排序用
		updated: z.string().optional().default(""),
		// 列表里的一句话短评
		note: z.string().optional().default(""),
		draft: z.boolean().optional().default(false),
	}),
});

const animeCollection: ContentCollection<AnimeData> = defineCollection({
	// 我的记录手写在这里，条目信息（封面/简介/集数/评分）由 scripts/fetch-bangumi.mjs 抓
	loader: glob({
		pattern: ["**/*.md", "!**/_*.md"],
		base: "./src/content/anime",
	}),
	schema: z.object({
		// 番组计划条目 ID，空则用文件名
		bgm: z.number().optional().default(0),
		// 在看 / 看过 / 想看 / 搁置 / 抛弃，空表示还没记
		status: z.string().optional().default(""),
		score: z.number().nullable().optional().default(null),
		// 看到第几集
		ep: z.number().optional().default(0),
		started: z.string().optional().default(""),
		finished: z.string().optional().default(""),
		// 最近一次动过的时间，默认排序用
		updated: z.string().optional().default(""),
		// 列表里的一句话短评
		note: z.string().optional().default(""),
		draft: z.boolean().optional().default(false),
	}),
});

const othersCollection: ContentCollection<OtherData> = defineCollection({
	// 番剧 / 漫画 / 书单都不收的放这里，比如系列视频。只记看没看完，评价随缘
	loader: glob({
		pattern: ["**/*.md", "!**/_*.md"],
		base: "./src/content/others",
	}),
	schema: z.object({
		title: z.string(),
		// 类型或作者，卡片副标题用
		kind: z.string().optional().default(""),
		// 唯一必填的状态：看没看完
		done: z.boolean().optional().default(false),
		// 最近一次动过的时间，默认排序用
		updated: z.string().optional().default(""),
		score: z.number().nullable().optional().default(null),
		// 留空则卡片用主色渐变 + 标题兜底
		cover: z.string().optional().default(""),
		draft: z.boolean().optional().default(false),
	}),
});

export const collections: {
	dynamic: typeof dynamicCollection;
	posts: typeof postsCollection;
	spec: typeof specCollection;
	projects: typeof projectsCollection;
	manga: typeof mangaCollection;
	games: typeof gamesCollection;
	galgame: typeof galgameCollection;
	novels: typeof novelsCollection;
	anime: typeof animeCollection;
	others: typeof othersCollection;
} = {
	dynamic: dynamicCollection,
	posts: postsCollection,
	spec: specCollection,
	projects: projectsCollection,
	manga: mangaCollection,
	games: gamesCollection,
	galgame: galgameCollection,
	novels: novelsCollection,
	anime: animeCollection,
	others: othersCollection,
};
