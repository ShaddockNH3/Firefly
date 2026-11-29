import { siteConfig } from "@/config";
import mine from "@/data/azurlane/mine.json";
import shipsData from "@/data/azurlane/ships.json";

export function GET(): Response {
	if (!siteConfig.pages.azurlane) {
		return new Response("Not Found", { status: 404 });
	}
	return new Response(
		JSON.stringify({
			ships: shipsData,
			owned: mine.owned,
		}),
		{
			headers: { "Content-Type": "application/json; charset=utf-8" },
		},
	);
}
