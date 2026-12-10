import { still } from '#lib/utils/motion.js';

const SPEED = 0.035;
const PAUSE = 1500;
const TOUCH_HOLD = 2500;

export function drift(row: HTMLElement, running: boolean) {
	let on = running;
	let visible = false;
	let frame = 0;
	let dir = 1;
	let pos = row.scrollLeft;
	let wait = 0;
	let last = 0;
	let touchedUntil = 0;

	const held = (now: number) =>
		now < touchedUntil ||
		row.classList.contains('dragging') ||
		row.matches(':hover, :focus-within');

	function tick(now: number) {
		const dt = last ? Math.min(now - last, 50) : 0;
		last = now;
		const max = row.scrollWidth - row.clientWidth;

		if (max < 1 || held(now)) {
			pos = row.scrollLeft;
		} else if (wait > 0) {
			wait -= dt;
		} else {
			pos = Math.min(Math.max(pos + dir * dt * SPEED, 0), max);
			if (pos === 0 || pos === max) {
				dir = pos === max ? -1 : 1;
				wait = PAUSE;
			}
			row.scrollLeft = pos;
		}
		frame = requestAnimationFrame(tick);
	}

	function sync() {
		cancelAnimationFrame(frame);
		last = 0;
		pos = row.scrollLeft;
		if (on && visible && !still()) frame = requestAnimationFrame(tick);
	}

	const observer = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		sync();
	});
	const touchStart = () => (touchedUntil = Infinity);
	const touchEnd = () => (touchedUntil = performance.now() + TOUCH_HOLD);

	observer.observe(row);
	row.addEventListener('touchstart', touchStart, { passive: true });
	row.addEventListener('touchend', touchEnd);

	return {
		update(next: boolean) {
			on = next;
			sync();
		},
		destroy() {
			cancelAnimationFrame(frame);
			observer.disconnect();
			row.removeEventListener('touchstart', touchStart);
			row.removeEventListener('touchend', touchEnd);
		}
	};
}
