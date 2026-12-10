import type { Forms } from '#lib/data/stats.js';

export function plural(n: number, [one, few, many]: Forms) {
	const last = n % 10;
	const lastTwo = n % 100;
	if (last === 1 && lastTwo !== 11) return one;
	if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return few;
	return many;
}
