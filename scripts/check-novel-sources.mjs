#!/usr/bin/env node
/**
 * 书源静态兼容性检查（对齐 Reader v1.6.0 解析规则）与端到端实测脚本。
 *
 * 用法：
 *   node scripts/check-novel-sources.mjs
 *   HTTP_PROXY=http://127.0.0.1:7897 node scripts/check-novel-sources.mjs
 */

import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const SOURCES_PATH = path.join(ROOT, "src/data/novels/sources.json");
const META_PATH = path.join(ROOT, "src/data/novels/sources-meta.json");

const PROXY =
	process.env.HTTPS_PROXY ||
	process.env.https_proxy ||
	process.env.HTTP_PROXY ||
	process.env.http_proxy ||
	"";

const INCOMPATIBLE_PATTERNS = [
	{ name: "@webjs", re: /@webjs\s*:/ },
	{ name: "data:;base64", re: /data:;base64,/ },
	{ name: "Packages.android.*", re: /Packages\.android\./ },
	{ name: "java.base64DecodeToString", re: /java\.base64DecodeToString/ },
	{ name: "java.qread", re: /java\.qread\b/ },
];

function curlGet(url, headers = {}) {
	const args = [
		"-sL",
		"--compressed",
		"--max-time",
		"15",
		"-w",
		"\n__HTTP_CODE__:%{http_code}__FINAL_URL__:%{url_effective}",
	];
	if (PROXY) {
		args.push("-x", PROXY);
	}
	args.push(
		"-H",
		`User-Agent: ${headers.User_Agent || "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"}`,
	);
	if (headers.Referer) {
		args.push("-H", `Referer: ${headers.Referer}`);
	}
	if (headers.Accept) {
		args.push("-H", `Accept: ${headers.Accept}`);
	}
	args.push(url);
	const raw = execFileSync("curl", args, {
		encoding: "utf8",
		maxBuffer: 25 * 1024 * 1024,
	});
	const m = raw.match(/\n__HTTP_CODE__:(\d+)__FINAL_URL__:(.*)$/);
	const body = m ? raw.slice(0, m.index) : raw;
	const code = m ? Number(m[1]) : 0;
	const finalUrl = m ? m[2].trim() : url;
	return { code, finalUrl, body };
}

function stripTags(html) {
	return html
		.replace(/<br\s*\/?>|<\/p>/gi, "\n")
		.replace(/<[^>]+>/g, "")
		.replace(/&nbsp;|&emsp;/g, " ")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&amp;/g, "&")
		.replace(/[ \t]+/g, " ")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}

function applyLegadoReplace(text, replaceRegex) {
	if (!replaceRegex?.trim()) return text;
	const raw = replaceRegex.replace(/^##/, "");
	const parts = raw.split("##");
	const pattern = parts[0] || "";
	const replacement = parts[1] ?? "";
	if (!pattern) return text;
	return text.replace(new RegExp(pattern, "g"), replacement);
}

function checkReaderV160Compat(source) {
	const name = source.bookSourceName;
	const errors = [];
	const serialized = JSON.stringify(source);
	for (const pat of INCOMPATIBLE_PATTERNS) {
		if (pat.re.test(serialized)) {
			errors.push(`含有不兼容 API ${pat.name}`);
		}
	}
	const contentRule = source.ruleContent?.content || "";
	const isJsOrCombo =
		/^(@js:|js:|<js>)/.test(contentRule.trim()) ||
		/&&|\|\||%%/.test(contentRule.split("##")[0] || "");
	const strippedJs = contentRule.replace(/<js>[\s\S]*?<\/js>/g, "");
	if (!isJsOrCombo && strippedJs.includes("##")) {
		errors.push(
			"ruleContent.content 为单条选择器且内联了 ## 替换（Reader v1.6.0 会把 ## 当成选择器导致正文为空），请拆入 replaceRegex",
		);
	}
	if (typeof source.lastUpdateTime !== "number") {
		errors.push(
			`lastUpdateTime 应为 number，当前为 ${typeof source.lastUpdateTime}`,
		);
	}
	if (errors.length > 0) {
		return errors.map((e) => `[Reader 兼容性] ${name}: ${e}`);
	}
	return [];
}

function verifyJiuxiao(source) {
	const search = curlGet(
		"https://jiuxiaozw.com/api/books?q=%E8%AF%A1%E7%A7%98%E4%B9%8B%E4%B8%BB&limit=5&page=1",
	);
	const list = JSON.parse(search.body);
	if (!Array.isArray(list) || list.length === 0) {
		throw new Error("搜索结果为空");
	}
	const book = list[0];
	const detail = JSON.parse(
		curlGet(`https://jiuxiaozw.com/api/books/${book.id}/detail`).body,
	);
	const toc = JSON.parse(
		curlGet(
			`https://jiuxiaozw.com/api/books/${detail.book.id}/catalog?offset=0&limit=2048`,
		).body,
	);
	if (!toc.rows?.length) {
		throw new Error("目录为空");
	}
	const ch = JSON.parse(
		curlGet(`https://jiuxiaozw.com/api/chapters/${toc.rows[0].id}`).body,
	);
	const cleaned = applyLegadoReplace(
		ch.content || "",
		source.ruleContent?.replaceRegex,
	);
	if (cleaned.length < 100) {
		throw new Error(`首章正文过短 (${cleaned.length})`);
	}
	return {
		book: detail.book.title,
		chapters: toc.rows.length,
		firstChapter: toc.rows[0].title,
		contentLen: cleaned.length,
	};
}

function evalRuleContentJs(contentRule, rawHtml, baseUrl = "") {
	const m = String(contentRule || "").match(/<js>([\s\S]*?)<\/js>/i);
	if (!m) return rawHtml;
	const fn = new Function("result", "baseUrl", `return (${m[1]});`);
	return String(fn(rawHtml, baseUrl) || "");
}

function verifyQuduwx(source) {
	const search = curlGet(
		"http://www.quduwx.net/modules/article/search.php?q=%E5%8D%81%E6%97%A5%E7%BB%88%E7%84%89",
	);
	const bookMatch = search.body.match(
		/<span class="c_subject"><a[^>]+href="([^"]+)"[^>]*>([^<]+)<\/a>/,
	);
	if (!bookMatch) {
		throw new Error("搜索未命中书籍链接");
	}
	const infoPage = curlGet(new URL(bookMatch[1], "http://www.quduwx.net").href);
	const tocMatch = infoPage.body.match(
		/<a[^>]+class="btnlink b_hot mbs"[^>]+href="([^"]+)"/,
	);
	const tocUrl = tocMatch ? new URL(tocMatch[1], infoPage.finalUrl).href : "";
	if (!tocUrl) {
		throw new Error("未提取到目录地址");
	}
	const tocPage = curlGet(tocUrl);
	const chapters = [
		...tocPage.body.matchAll(/<ul[^>]*class="chapters"[^>]*>([\s\S]*?)<\/ul>/g),
	]
		.flatMap((blk) => [
			...blk[1].matchAll(
				/<li[^>]*>\s*<a[^>]+href="([^"]+)"[^>]*>([^<]+)<\/a>\s*<\/li>/g,
			),
		])
		.map((m) => ({ url: m[1], name: m[2] }));
	if (chapters.length < 20) {
		throw new Error(`目录过短 (${chapters.length})`);
	}
	// 验证跨第 10 章无试读限制（测第 1、11、12、15 章）
	let firstCleaned = "";
	for (const idx of [0, 10, 11, 14]) {
		const chUrl = new URL(chapters[idx].url, tocPage.finalUrl).href;
		const ch = curlGet(chUrl);
		const acMatch = ch.body.match(/<div id="acontent"[^>]*>/i);
		let inner = "";
		if (acMatch) {
			const pos = acMatch.index + acMatch[0].length;
			let depth = 1;
			let i = pos;
			while (i < ch.body.length && depth > 0) {
				const o = ch.body.indexOf("<div", i);
				const c = ch.body.indexOf("</div", i);
				if (c === -1) break;
				if (o !== -1 && o < c) {
					depth++;
					i = o + 4;
				} else {
					depth--;
					if (depth === 0) {
						inner = ch.body.slice(pos, c);
						break;
					}
					i = c + 5;
				}
			}
		}
		const cleaned = evalRuleContentJs(
			source.ruleContent?.content,
			inner,
			ch.finalUrl,
		);
		if (cleaned.length < 200) {
			throw new Error(`第 ${idx + 1} 章正文过短 (${cleaned.length})`);
		}
		if (/<div|<br|<\/p>|&nbsp;|quduwx\.net/i.test(cleaned)) {
			throw new Error(`第 ${idx + 1} 章存在未清理的 HTML 或广告`);
		}
		if (idx === 0) firstCleaned = cleaned;
	}
	return {
		book: stripTags(bookMatch[2]),
		chapters: chapters.length,
		firstChapter: chapters[0].name,
		contentLen: firstCleaned.length,
	};
}

function verifyDeqitxt() {
	const search = curlGet(
		"https://www.deqitxt.com/so/so.aspx?key=%E5%8D%81%E6%97%A5%E7%BB%88%E7%84%89",
	);
	const bookMatch = search.body.match(/<h3><a href="([^"]+)">([^<]+)<\/a>/);
	if (!bookMatch) {
		throw new Error("搜索未命中书籍链接");
	}
	const detail = curlGet(new URL(bookMatch[1], "https://www.deqitxt.com").href);
	const listBlock = detail.body.match(/<div id="list"[^>]*>([\s\S]*?)<\/div>/);
	const chapters = listBlock
		? [
				...listBlock[1].matchAll(
					/<li><a[^>]+href="([^"]+)"[^>]*>([^<]+)<\/a><\/li>/g,
				),
			].map((m) => ({ url: m[1], name: m[2] }))
		: [];
	if (chapters.length === 0) {
		throw new Error("目录为空");
	}
	let nextUrl = new URL(chapters[0].url, detail.finalUrl).href;
	let fullText = "";
	for (let p = 0; p < 5 && nextUrl; p++) {
		const page = curlGet(nextUrl);
		const conMatch = page.body.match(/<div class="con"[^>]*>([\s\S]*?)<\/div>/);
		const paras = conMatch
			? [...conMatch[1].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
					.map((m) => stripTags(m[1]))
					.filter(Boolean)
			: [];
		fullText += (fullText ? "\n" : "") + paras.join("\n");
		const nextMatch = page.body.match(
			/<div class="prenext"[\s\S]*?<a[^>]+href="([^"]+)"[^>]*>[^<]*下一页[^<]*<\/a>/,
		);
		nextUrl = nextMatch ? new URL(nextMatch[1], page.finalUrl).href : "";
	}
	if (fullText.length < 100) {
		throw new Error(`首章正文过短 (${fullText.length})`);
	}
	return {
		book: stripTags(bookMatch[2]),
		chapters: chapters.length,
		firstChapter: chapters[0].name,
		contentLen: fullText.length,
	};
}

function verifyRulianshi(source) {
	const search = curlGet(
		"http://www.rulianshi.cc/s.php?ie=utf-8&q=%E8%AF%A1%E7%A7%98%E4%B9%8B%E4%B8%BB",
	);
	const bookMatch = search.body.match(
		/<h4[^>]*><a href="([^"]+)">([^<]+)<\/a>/,
	);
	if (!bookMatch) {
		throw new Error("搜索未命中书籍链接");
	}
	const detail = curlGet(
		new URL(bookMatch[1], "http://www.rulianshi.cc/").href,
	);
	const listSection = detail.body.split("</dt>").slice(2).join("</dt>");
	const chapters = [
		...listSection.matchAll(
			/<dd><a[^>]+href\s*=\s*"([^"]+)"[^>]*>([^<]+)<\/a><\/dd>/g,
		),
	].map((m) => ({ url: m[1], name: m[2] }));
	if (chapters.length === 0) {
		throw new Error("正文卷目录为空");
	}
	const ch = curlGet(new URL(chapters[0].url, detail.finalUrl).href);
	const conMatch = ch.body.match(/<div id="content"[^>]*>([\s\S]*?)<\/div>/);
	const rawHtml = conMatch ? conMatch[0] : "";
	const cleaned = applyLegadoReplace(
		evalRuleContentJs(source.ruleContent?.content, rawHtml, ch.finalUrl),
		source.ruleContent?.replaceRegex,
	);
	if (cleaned.length < 100) {
		throw new Error(`首章正文过短 (${cleaned.length})`);
	}
	if (/<div|<br|<\/p>|&nbsp;|rulianshi\.cc/i.test(cleaned)) {
		throw new Error("入殓师灵异录正文仍残留未清理的 HTML 标签或站点广告");
	}
	return {
		book: stripTags(bookMatch[2]),
		chapters: chapters.length,
		firstChapter: chapters[0].name,
		contentLen: cleaned.length,
	};
}

function verifySuduguu() {
	const search = curlGet(
		"https://www.suduguu.com/i/sor.aspx?key=%E8%AF%A1%E7%A7%98%E4%B9%8B%E4%B8%BB&p=1",
	);
	const bookMatch = search.body.match(/<h3><a href="([^"]+)">([^<]+)<\/a>/);
	if (!bookMatch) {
		throw new Error("搜索未命中书籍链接");
	}
	const detail = curlGet(new URL(bookMatch[1], "https://www.suduguu.com").href);
	const listBlock = detail.body.match(/<div id="list"[^>]*>([\s\S]*?)<\/div>/);
	const chapters = listBlock
		? [
				...listBlock[1].matchAll(
					/<li><a[^>]+href="([^"]+)"[^>]*>([^<]+)<\/a><\/li>/g,
				),
			].map((m) => ({ url: m[1], name: m[2] }))
		: [];
	if (chapters.length === 0) {
		throw new Error("目录为空");
	}
	let nextUrl = new URL(chapters[0].url, detail.finalUrl).href;
	let fullText = "";
	for (let p = 0; p < 5 && nextUrl; p++) {
		const page = curlGet(nextUrl);
		const conMatch = page.body.match(/<div class="con"[^>]*>([\s\S]*?)<\/div>/);
		const paras = conMatch
			? [...conMatch[1].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
					.map((m) => stripTags(m[1]))
					.filter(Boolean)
			: [];
		fullText += (fullText ? "\n" : "") + paras.join("\n");
		const nextMatch = page.body.match(
			/<div class="prenext"[\s\S]*?<a[^>]+href="([^"]+)"[^>]*>[^<]*下一页[^<]*<\/a>/,
		);
		nextUrl = nextMatch ? new URL(nextMatch[1], page.finalUrl).href : "";
	}
	if (fullText.length < 100) {
		throw new Error(`首章正文过短 (${fullText.length})`);
	}
	return {
		book: bookMatch[2],
		chapters: chapters.length,
		firstChapter: chapters[0].name,
		contentLen: fullText.length,
	};
}

function verifyHuanmeng() {
	const res = curlGet(
		"https://www.huanmengacg.com/index.php/bookapi/search?password=chiyu666&key=OVERLORD&page=1&size=3",
	);
	const isCf =
		res.code === 403 &&
		(res.body.includes("Just a moment") || res.body.includes("cf_chl"));
	if (isCf) {
		return { cfBlocked: true };
	}
	const data = JSON.parse(res.body);
	const list = data.data?.list || [];
	if (list.length === 0) {
		throw new Error("搜索结果为空");
	}
	return {
		book: list[0].name,
		chapters: 0,
		firstChapter: "(API 可直接访问)",
		contentLen: 0,
	};
}

function verifyWanben(source) {
	const search = curlGet(
		"https://www.wanbenshuwu.com/search/%E8%AF%A1%E7%A7%98%E4%B9%8B%E4%B8%BB/",
	);
	const section = search.body.match(
		/class="SHsectionThree-middle"[\s\S]*?<a\s+href="(\/book\/\d+\/)"(?:\s+title="(?:[^"]*)")?[^>]*>([\s\S]*?)<\/a>/,
	);
	if (!section) {
		throw new Error("搜索未命中书目");
	}
	const bookUrl = new URL(section[1], "https://www.wanbenshuwu.com").href;
	const bidMatch = bookUrl.match(/\/book\/(\d+)/);
	if (!bidMatch) {
		throw new Error(`无法提取 bookId: ${bookUrl}`);
	}
	const cat = curlGet(
		`https://www.wanbenshuwu.com/book/${bidMatch[1]}/catalog/1.html`,
	);
	const items = [
		...cat.body.matchAll(
			/<li[^>]*BCsectionTwo-top-chapter[^>]*>([\s\S]*?)<\/li>/g,
		),
	]
		.map((m) => {
			const block = m[0];
			const posM = block.match(/data-cof127c2="(\d+)"/);
			const tM = block.match(/data-coad6bbb="([^"]+)"/);
			const uM = block.match(/data-co84e3c3="([^"]+)"/);
			if (!tM || !uM) return null;
			return {
				pos: posM ? Number(posM[1]) : 999999,
				title: tM[1],
				b64: uM[1],
			};
		})
		.filter(Boolean)
		.sort((a, b) => a.pos - b.pos);
	if (items.length === 0) {
		throw new Error("目录第 1 页未匹配章节");
	}
	const firstItem = items[0];
	const chUrl = new URL(
		Buffer.from(firstItem.b64, "base64").toString("utf8"),
		cat.finalUrl,
	).href;
	const ch = curlGet(chUrl);
	const ctx = vm.createContext({
		java: {
			base64Decode: (s) => Buffer.from(String(s), "base64").toString("utf8"),
			md5Encode: (s) =>
				crypto.createHash("md5").update(String(s)).digest("hex"),
			ajax: () => "",
		},
		baseUrl: chUrl,
	});
	vm.runInContext(
		`${source.jsLib}; var __res = wbContent(${JSON.stringify(ch.body)}, ${JSON.stringify(chUrl)});`,
		ctx,
	);
	const plain = stripTags(String(ctx.__res || ""));
	if (plain.length < 100 || plain.startsWith("【")) {
		throw new Error(`正文解密失败: ${plain.slice(0, 80)}`);
	}
	return {
		book: stripTags(section[2]).replace(/\s+/g, ""),
		chapters: items.length,
		firstChapter: firstItem.title,
		contentLen: plain.length,
	};
}

const VERIFIERS = {
	"九霄中文网 v2": verifyJiuxiao,
	去读书: verifyQuduwx,
	得奇小说网: verifyDeqitxt,
	入殓师灵异录: verifyRulianshi,
	速读谷: verifySuduguu,
	幻梦轻小说: verifyHuanmeng,
	完本小说网: verifyWanben,
};

function main() {
	const sources = JSON.parse(fs.readFileSync(SOURCES_PATH, "utf8"));
	const meta = JSON.parse(fs.readFileSync(META_PATH, "utf8"));

	let hasError = false;

	if (sources.length !== meta.length) {
		console.error(`数量不一致: sources=${sources.length}, meta=${meta.length}`);
		hasError = true;
	}

	const metaNames = new Set(meta.map((m) => m.name));
	for (const s of sources) {
		const name = s.bookSourceName;
		if (!metaNames.has(name)) {
			console.error(`[元数据缺失] ${name} 未在 sources-meta.json 中登记`);
			hasError = true;
		}
		const compatErrors = checkReaderV160Compat(s);
		for (const err of compatErrors) {
			console.error(err);
			hasError = true;
		}
	}

	console.log(
		`静态兼容检查完成（共 ${sources.length} 个书源），开始全链路实测（搜索→详情→目录→正文）...\n`,
	);

	for (const s of sources) {
		const name = s.bookSourceName;
		const verify = VERIFIERS[name];
		if (!verify) {
			console.log(`- ${name}: 无实测脚本，跳过`);
			continue;
		}
		try {
			const res = verify(s);
			if (res.cfBlocked) {
				console.log(
					`~ ${name}: HTTP 403 (Cloudflare 盾，需在本地 Reader 中过盾取 Cookie 后使用)`,
				);
			} else {
				console.log(
					`✓ ${name}: 《${res.book}》| 目录=${res.chapters}条 | 首章="${res.firstChapter}" | 正文=${res.contentLen}字`,
				);
			}
		} catch (err) {
			console.error(`✗ ${name}: 全链路测试失败 - ${err.message}`);
			hasError = true;
		}
	}

	if (hasError) {
		process.exitCode = 1;
	}
}

main();
