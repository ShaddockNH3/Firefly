export type GameMeta = {
	/** 目录名，也是 URL 段和 hash key */
	key: string;
	/** tab 上显示的名字 */
	name: string;
	/** 排序，小的在前 */
	order: number;
};
