import { siteConfig } from "@/config";
import mine from "@/data/azurlane/mine.json";
import { allSkins } from "@/utils/azurlane-skins";

export function GET(): Response {
	if (!siteConfig.pages.azurlane) {
		return new Response("Not Found", { status: 404 });
	}
	// 墙上只放缩略图，原图留在 full 供灯箱打开
	const skins = allSkins.map(({ s, n, k, th, y, d, p, i, t, w, h }) => ({
		s,
		n,
		k,
		th,
		y,
		d,
		p,
		i: t || i,
		full: i,
		w,
		h,
	}));
	return new Response(
		JSON.stringify({
			skins,
			owned: mine.skins,
		}),
		{
			headers: { "Content-Type": "application/json; charset=utf-8" },
		},
	);
}
