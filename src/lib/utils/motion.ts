import { quartOut } from 'svelte/easing';

export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const glide = (): ScrollBehavior => (still() ? 'instant' : 'smooth');

export function unfold(node: HTMLElement) {
	const upward = node.classList.contains('upward');
	return {
		duration: still() ? 0 : 350,
		easing: quartOut,
		css: (t: number) => {
			const hidden = `calc(-3rem + ${1 - t} * (100% - 0.5rem))`;
			const inset = upward ? `${hidden} -3rem -3rem -3rem` : `-3rem -3rem ${hidden} -3rem`;
			return `clip-path: inset(${inset}); opacity: ${Math.min(1, t * 2)}`;
		}
	};
}
