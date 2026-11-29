// 媒体列表共用的状态计数工具

export const ALL = "全部";

/** 状态计数：只保留有条目的状态，顺序按传入的词表 */
export function countStatuses<T>(
	items: T[],
	statuses: readonly string[],
	pick: (item: T) => string,
): [string, number][] {
	const counted = statuses
		.map(
			(s) =>
				[s, items.filter((item) => pick(item) === s).length] as [
					string,
					number,
				],
		)
		.filter(([, n]) => n > 0);
	return [[ALL, items.length], ...counted];
}
