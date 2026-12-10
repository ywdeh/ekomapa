import { glide } from '#lib/utils/motion.js';

export function dragScroll(row: HTMLElement) {
	let start: { x: number; left: number } | null = null;
	let dragged = false;
	let timeout: ReturnType<typeof setTimeout>;

	function release() {
		clearTimeout(timeout);
		row.removeEventListener('scrollend', release);
		row.classList.remove('dragging');
	}

	function settle(from: number) {
		const children = row.children as HTMLCollectionOf<HTMLElement>;
		const items = [...children].filter((item) => !item.hidden);
		const max = row.scrollWidth - row.clientWidth;
		const stops = items.map((item) => Math.min(item.offsetLeft - items[0].offsetLeft, max));
		const forward = row.scrollLeft > from;
		const target = forward
			? stops.find((stop) => stop >= row.scrollLeft)
			: stops.findLast((stop) => stop <= row.scrollLeft);

		if (target === undefined || Math.abs(target - row.scrollLeft) < 1) return release();

		row.addEventListener('scrollend', release);
		timeout = setTimeout(release, 800);
		row.scrollTo({ left: target, behavior: glide() });
	}

	function down(e: PointerEvent) {
		if (e.pointerType !== 'mouse' || e.button !== 0) return;
		clearTimeout(timeout);
		row.removeEventListener('scrollend', release);
		start = { x: e.clientX, left: row.scrollLeft };
		dragged = false;
		addEventListener('pointermove', move);
		addEventListener('pointerup', up, { once: true });
	}

	function move(e: PointerEvent) {
		if (!start) return;
		const dx = e.clientX - start.x;
		if (!dragged && Math.abs(dx) < 5) return;
		dragged = true;
		row.classList.add('dragging');
		row.scrollLeft = start.left - dx;
	}

	function up() {
		removeEventListener('pointermove', move);
		if (dragged && row.classList.contains('snap-x')) settle(start!.left);
		else release();
		start = null;
		setTimeout(() => (dragged = false));
	}

	function click(e: MouseEvent) {
		if (!dragged) return;
		e.preventDefault();
		e.stopPropagation();
	}

	const noNativeDrag = (e: DragEvent) => e.preventDefault();

	row.addEventListener('pointerdown', down);
	row.addEventListener('click', click, true);
	row.addEventListener('dragstart', noNativeDrag);

	return {
		destroy() {
			release();
			row.removeEventListener('pointerdown', down);
			row.removeEventListener('click', click, true);
			row.removeEventListener('dragstart', noNativeDrag);
			removeEventListener('pointermove', move);
			removeEventListener('pointerup', up);
		}
	};
}
