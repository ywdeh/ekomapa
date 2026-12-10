export function dragScroll(row: HTMLElement) {
	let start: { x: number; left: number } | null = null;
	let dragged = false;

	function down(e: PointerEvent) {
		if (e.pointerType !== 'mouse' || e.button !== 0) return;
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
		start = null;
		row.classList.remove('dragging');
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
			row.removeEventListener('pointerdown', down);
			row.removeEventListener('click', click, true);
			row.removeEventListener('dragstart', noNativeDrag);
			removeEventListener('pointermove', move);
			removeEventListener('pointerup', up);
		}
	};
}
