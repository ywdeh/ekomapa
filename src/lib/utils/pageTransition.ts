import type { OnNavigate } from '$app/navigation';

export function pageTransition(nav: OnNavigate) {
	if (!document.startViewTransition || nav.from?.url.pathname === nav.to?.url.pathname) return;

	const root = document.documentElement;
	root.classList.add('page-changing');

	return new Promise<void>((resolve) => {
		const transition = document.startViewTransition(async () => {
			resolve();
			await nav.complete;
		});
		transition.ready.catch(() => {});
		transition.finished.finally(() => root.classList.remove('page-changing'));
	});
}
