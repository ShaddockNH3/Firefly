import {
	type NavBarConfig,
	type NavBarLink,
	type NavBarSearchConfig,
	NavBarSearchMethod,
} from "../types/navBarConfig";

// ============================================================================
// 导航栏配置 - 根据顺序动态生成导航栏链接
// NavBar Configuration - Dynamically generate navigation bar links based on order
// ============================================================================
const getDynamicNavBarConfig = (): NavBarConfig => {
	// 基础导航栏链接
	const links: NavBarLink[] = [];

	// 主页
	links.push(LinkPresets.Home);

	// 文章及其子菜单
	links.push({
		name: "文章",
		url: "#",
		icon: "material-symbols:article",
		children: [
			// 系列（策划的成组文章，信息量最高）
			LinkPresets.Series,

			// 标签（多对多）
			LinkPresets.Tags,

			// 归档（纯时间轴，与首页重合）
			LinkPresets.Archive,

			// 分类（与系列一一对应，信息重复，放最后兜底）
			LinkPresets.Categories,
		],
	});

	// 长线及其子菜单（长期更新的事，一件一个专题）
	links.push({
		name: "长线",
		url: "#",
		icon: "material-symbols:timeline",
		children: [
			LinkPresets.Algorithm,
			LinkPresets.Npee,
			LinkPresets.Cs,
			LinkPresets.Health,
		],
	});

	// ACG 及其子菜单
	links.push({
		name: "ACG",
		url: "#",
		icon: "material-symbols:interests",
		children: [
			// 战舰世界
			LinkPresets.Wows,

			// 碧蓝航线
			LinkPresets.Azurlane,

			// 单机游戏（一个游戏一个 tab）
			LinkPresets.Games,

			// galgame 作品
			LinkPresets.Galgame,

			// 追番记录
			LinkPresets.Anime,

			// 漫画
			LinkPresets.Manga,

			// 书单与书源
			LinkPresets.Novels,

			// 其他（系列视频等）
			LinkPresets.Others,
		],
	});

	//社交及其子菜单
	links.push({
		name: "社交",
		url: "#",
		icon: "material-symbols:group",
		children: [
			// 友链
			LinkPresets.Friends,

			// 留言
			LinkPresets.Guestbook,
		],
	});

	// 我的及其子菜单
	links.push({
		name: "我的",
		url: "#",
		icon: "material-symbols:person",
		children: [
			// 动态
			LinkPresets.Dynamic,

			// 项目
			LinkPresets.Projects,

			// 相册
			LinkPresets.Gallery,

			// 书签导航
			LinkPresets.Booknav,
		],
	});

	// 关于及其子菜单
	links.push({
		name: "关于",
		url: "#",
		icon: "material-symbols:info",
		children: [
			// 打赏
			LinkPresets.Sponsor,

			// 关于页面
			LinkPresets.About,
		],
	});

	// 文档链接
	// links.push({
	// 	name: "文档",
	// 	url: "https://docs-firefly.cuteleaf.cn",
	// 	external: true,
	// 	icon: "material-symbols:docs",
	// });

	return { links } as NavBarConfig;
};

// 导航搜索配置
export const navBarSearchConfig: NavBarSearchConfig = {
	method: NavBarSearchMethod.PageFind,
};

// ============================================================================
// 链接预设 - 可自由自定义导航栏链接的名称、图标和URL
// Link Presets - Allows free customization of the name, icon, and URL of navigation bar links
// ============================================================================
export const LinkPresets: Record<string, NavBarLink> = {
	Home: {
		name: "主页",
		url: "/",
		icon: "material-symbols:home",
	},
	Archive: {
		name: "归档",
		url: "/archive/",
		icon: "material-symbols:archive",
	},
	Categories: {
		name: "分类",
		url: "/categories/",
		icon: "material-symbols:folder-open-rounded",
	},
	Tags: {
		name: "标签",
		url: "/tags/",
		icon: "material-symbols:tag-rounded",
	},
	Series: {
		name: "系列",
		url: "/series/",
		icon: "material-symbols:layers",
	},
	Friends: {
		name: "友链",
		url: "/friends/",
		icon: "material-symbols:link-2-rounded",
		pageKey: "friends",
	},
	Guestbook: {
		name: "留言",
		url: "/guestbook/",
		icon: "material-symbols:chat",
		pageKey: "guestbook",
	},
	Dynamic: {
		name: "动态",
		url: "/dynamic/",
		icon: "material-symbols:forum-rounded",
		pageKey: "dynamic",
	},
	Projects: {
		name: "项目",
		url: "/projects/",
		icon: "material-symbols:rocket-launch",
		pageKey: "projects",
	},
	Gallery: {
		name: "相册",
		url: "/gallery/",
		icon: "material-symbols:photo-library",
		pageKey: "gallery",
	},
	Booknav: {
		name: "书签导航",
		url: "/booknav/",
		icon: "material-symbols:bookmarks",
		pageKey: "booknav",
	},
	Azurlane: {
		name: "碧蓝航线",
		url: "/azurlane/",
		icon: "material-symbols:sailing",
		pageKey: "azurlane",
	},
	Manga: {
		name: "漫画",
		url: "/manga/",
		icon: "material-symbols:comic-bubble",
		pageKey: "manga",
	},
	Wows: {
		name: "战舰世界",
		url: "/wows/",
		icon: "material-symbols:anchor",
		pageKey: "wows",
	},
	Algorithm: {
		name: "算法",
		url: "/al/",
		icon: "material-symbols:code-blocks",
		pageKey: "algo",
	},
	Cs: {
		name: "CS",
		url: "/cs/",
		icon: "material-symbols:terminal",
		pageKey: "cs",
	},
	Npee: {
		name: "考研",
		url: "/npee/",
		icon: "material-symbols:school",
		pageKey: "npee",
	},
	Health: {
		name: "养生",
		url: "/health/",
		icon: "material-symbols:spa",
		pageKey: "health",
	},
	Games: {
		name: "单机游戏",
		url: "/games/",
		icon: "material-symbols:sports-esports",
		pageKey: "games",
	},
	Galgame: {
		name: "Galgame",
		url: "/galgame/",
		icon: "material-symbols:menu-book",
		pageKey: "galgame",
	},
	Novels: {
		name: "书单",
		url: "/novels/",
		icon: "material-symbols:auto-stories",
		pageKey: "novels",
	},
	Others: {
		name: "其他",
		url: "/others/",
		icon: "material-symbols:video-library",
		pageKey: "others",
	},
	Anime: {
		name: "追番记录",
		url: "/anime/",
		icon: "material-symbols:live-tv",
		pageKey: "anime",
	},
	Bilibili: {
		name: "哔哩哔哩",
		url: "/bilibili/",
		icon: "fa7-brands:bilibili",
		pageKey: "bilibili",
	},
	Bangumi: {
		name: "番组计划",
		url: "/bangumi/",
		icon: "material-symbols:movie",
		pageKey: "bangumi",
	},
	VNDB: {
		name: "VNDB",
		url: "/vndb/",
		icon: "material-symbols:chrome-reader-mode-rounded",
		pageKey: "vndb",
	},
	MAL: {
		name: "AnimeList",
		url: "/myanimelist/",
		icon: "material-symbols:menu-book",
		pageKey: "mal",
	},
	Sponsor: {
		name: "打赏",
		url: "/sponsor/",
		icon: "material-symbols:favorite",
		pageKey: "sponsor",
	},
	About: {
		name: "关于我",
		url: "/about/",
		icon: "material-symbols:person",
	},
};

export const navBarConfig: NavBarConfig = getDynamicNavBarConfig();
