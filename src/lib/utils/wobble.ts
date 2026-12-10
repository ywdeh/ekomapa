type Point = [number, number];
type Warp = (x: number, y: number) => Point;

const SHAPES = 'path, line, circle, rect, polyline, polygon, ellipse';
const bent = new Map<string, string>();

function random(seed: number, n: number) {
	const x = Math.sin(seed * 12.9898 + n * 78.233) * 43758.5453;
	return x - Math.floor(x);
}

function hash(text: string) {
	let h = 2166136261;
	for (const char of text) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
	return (h >>> 0) / 1e6;
}

function warp(seed: number, amp = 0.9, wave = 6): Warp {
	const k = [1, 2, 3, 4].map((n) => (0.7 + random(seed, n) * 0.6) / wave);
	const p = [5, 6, 7, 8].map((n) => random(seed, n) * Math.PI * 2);
	return (x, y) => [
		x + amp * (0.65 * Math.sin(x * k[0] + y * k[1] * 0.5 + p[0]) + 0.35 * Math.sin(y * k[2] + p[1])),
		y + amp * (0.65 * Math.sin(y * k[1] + x * k[3] * 0.5 + p[2]) + 0.35 * Math.sin(x * k[0] + p[3]))
	];
}

function bend(shape: SVGGeometryElement, w: Warp, step = 0.35) {
	const length = shape.getTotalLength();
	if (!length) return '';

	const n = Math.max(6, Math.ceil(length / step));
	const runs: Point[][] = [];
	let run: Point[] = [];
	let last: DOMPoint | null = null;

	for (let i = 0; i <= n; i++) {
		const p = shape.getPointAtLength((i / n) * length);
		if (last && Math.hypot(p.x - last.x, p.y - last.y) > step * 3) {
			runs.push(run);
			run = [];
		}
		run.push(w(p.x, p.y));
		last = p;
	}
	runs.push(run);

	return runs
		.filter((r) => r.length > 1)
		.map((r) => {
			const closed = Math.hypot(r[0][0] - r.at(-1)![0], r[0][1] - r.at(-1)![1]) < step;
			const d = r.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join('');
			return closed ? d + 'Z' : d;
		})
		.join('');
}

function wobbleIcon(svg: SVGSVGElement) {
	svg.dataset.wobbled = '';
	const name = [...svg.classList].find((c) => c.startsWith('lucide-')) ?? 'icon';
	const w = warp(hash(name));

	for (const shape of svg.querySelectorAll<SVGGeometryElement>(SHAPES)) {
		if (shape.dataset.bent !== undefined) continue;
		const key = name + shape.outerHTML;
		const d = bent.get(key) ?? bend(shape, w);
		bent.set(key, d);
		if (!d) continue;
		const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
		path.setAttribute('d', d);
		path.dataset.bent = '';
		shape.after(path);
		shape.style.display = 'none';
		shape.dataset.bent = '';
	}
}

export function wobbleIcons() {
	const run = () =>
		document.querySelectorAll<SVGSVGElement>('svg.lucide:not([data-wobbled])').forEach(wobbleIcon);
	run();
	const observer = new MutationObserver(run);
	observer.observe(document.body, { childList: true, subtree: true });
	return () => observer.disconnect();
}
