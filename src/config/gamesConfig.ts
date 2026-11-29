// 单机游戏：一个游戏一个 tab，tab 里的条目是这个游戏的各种版本。
// 条目本身写在 src/content/games/<key>/<slug>.md，key 必须出现在这里，
// 否则构建时会直接报错，避免目录名打错导致条目静悄悄不显示。

import type { GameMeta } from "../types/gamesConfig";

export const gamesConfig: GameMeta[] = [
	{ key: "pvz", name: "植物大战僵尸", order: 10 },
	{ key: "mc", name: "我的世界", order: 20 },
	{ key: "kr", name: "王国保卫战", order: 30 },
	{ key: "plague", name: "瘟疫公司", order: 40 },
];

export const gameKeys: string[] = gamesConfig.map((g) => g.key);

export function isGameKey(key: string): boolean {
	return gameKeys.includes(key);
}

export function gameMeta(key: string): GameMeta | undefined {
	return gamesConfig.find((g) => g.key === key);
}

/** 某个游戏的列表页地址（单页 TabNav 走 hash 定位） */
export function gameListHref(key: string): string {
	return `/games/#${key}`;
}
