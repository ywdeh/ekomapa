<script lang="ts">
	import type { TopicFilter } from '#lib/data/courses.js';
	import AcademyPanel from './AcademyPanel.svelte';
	import EcoPanel from './EcoPanel.svelte';

	let { topic = $bindable() }: { topic: TopicFilter } = $props();

	let active = $state<'eco' | 'academy'>('eco');

	$effect(() => {
		const root = document.documentElement;
		if (active === 'academy') root.dataset.accent = 'blue';
		else delete root.dataset.accent;
		return () => delete root.dataset.accent;
	});
</script>

<section class="hero container-page flex flex-col">
	<div class="panels flex w-full">
		<EcoPanel open={active === 'eco'} onopen={() => (active = 'eco')} />
		<AcademyPanel bind:topic open={active === 'academy'} onopen={() => (active = 'academy')} />
	</div>
	<p class="mt-5 text-small md:mt-6 md:whitespace-nowrap">
		Карта пунктов приёма вторсырья и проблемных зон, а также полезные ресурсы для жителей Сербии
	</p>
</section>

<style>
	.panels {
		container-type: size;
		flex-direction: column;
		height: max(32rem, 100svh - 19rem);
	}

	@media (width >= 48rem) {
		.hero {
			height: calc(100svh - 19rem - env(safe-area-inset-top));
			min-height: 32rem;
		}

		.panels {
			flex: 1;
			flex-direction: row;
			height: auto;
			min-height: 0;
		}
	}

	@media (width >= 64rem) {
		.hero {
			height: calc(100svh - 12.75rem - env(safe-area-inset-top));
		}
	}
</style>
