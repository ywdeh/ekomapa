<script lang="ts">
	import { ArrowLeft, ArrowRight } from '@lucide/svelte';
	import { dragScroll } from '#lib/actions/dragScroll.js';
	import { courses, inTopic, type TopicFilter } from '#lib/data/courses.js';
	import { glide } from '#lib/utils/motion.js';
	import Button from '#lib/components/ui/Button.svelte';
	import SectionTitle from '#lib/components/ui/SectionTitle.svelte';
	import CourseCard from './CourseCard.svelte';
	import TopicChips from './TopicChips.svelte';

	let { topic = $bindable() }: { topic: TopicFilter } = $props();

	const ALL_COURSES = '/login?redirect=%2Facademy';

	let row = $state<HTMLElement>();
	let atStart = $state(true);
	let atEnd = $state(false);

	function measure() {
		if (!row) return;
		atStart = row.scrollLeft < 8;
		atEnd = row.scrollLeft + row.clientWidth > row.scrollWidth - 8;
	}

	function step(direction: 1 | -1) {
		const card = row?.querySelector('li:not([hidden])');
		if (!row || !card) return;
		const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
		row.scrollBy({ left: direction * (card.clientWidth + gap), behavior: glide() });
	}

	$effect(() => {
		topic;
		row?.scrollTo({ left: 0 });
		requestAnimationFrame(measure);
	});
</script>

<svelte:window onresize={measure} />

<section class="pt-section">
	<div class="container-page">
		<SectionTitle id="courses" title="Курсы Академии" />
	</div>

	<div class="container-bleed mt-6 flex items-center justify-between gap-6 md:mt-8">
		<TopicChips bind:value={topic} name="topic" label="Направления" class="-my-1.5 min-w-0 gap-2 px-(--gutter) py-1.5 md:-ml-1.5 md:px-1.5" />
		<div class="hidden shrink-0 items-center gap-2 md:flex">
			<a href={ALL_COURSES} class="link mr-3">Все курсы</a>
			<Button variant="secondary" size="icon" aria-label="Назад" disabled={atStart} onclick={() => step(-1)}>
				<ArrowLeft size={20} />
			</Button>
			<Button variant="secondary" size="icon" aria-label="Дальше" disabled={atEnd} onclick={() => step(1)}>
				<ArrowRight size={20} />
			</Button>
		</div>
	</div>

	<ul
		bind:this={row}
		onscroll={measure}
		use:dragScroll
		class="row mt-2.5 -mb-1.5 flex cursor-grab snap-x snap-mandatory scroll-px-(--gutter) gap-2 overflow-x-auto px-(--gutter) py-1.5 select-none [scrollbar-width:none] md:mt-3.5 md:gap-3"
	>
		{#each courses as course (course.href)}
			<li
				hidden={!inTopic(course, topic)}
				class="w-[82%] shrink-0 snap-start sm:w-[46%] md:w-[calc((100%-1.5rem)/3)] xl:w-[calc((100%-2.25rem)/4)]"
			>
				<CourseCard {course} />
			</li>
		{/each}
	</ul>

	<div class="mt-6 text-center md:hidden">
		<a href={ALL_COURSES} class="link">Все курсы</a>
	</div>
</section>

<style>
	@media (width >= 48rem) {
		.row {
			margin-inline: auto;
			width: calc(min(90rem, 100% - 2 * var(--gutter)) + 0.75rem);
			padding-inline: 0.375rem;
			scroll-padding-inline: 0.375rem;
		}
	}
</style>
