<script lang="ts">
	import { GraduationCap } from '@lucide/svelte';
	import { drift } from '#lib/actions/drift.js';
	import { dragScroll } from '#lib/actions/dragScroll.js';
	import { courses, inTopic, topics, type TopicFilter } from '#lib/data/courses.js';
	import { plural } from '#lib/utils/plural.js';
	import AcademyPreview from './AcademyPreview.svelte';
	import CourseTile from './CourseTile.svelte';
	import Figures from './Figures.svelte';
	import HeroPanel from './HeroPanel.svelte';
	import TopicChips from './TopicChips.svelte';

	let {
		open,
		onopen,
		topic = $bindable()
	}: { open: boolean; onopen: () => void; topic: TopicFilter } = $props();

	const figures = [
		{
			href: '#courses',
			value: courses.length,
			label: plural(courses.length, ['курс', 'курса', 'курсов'])
		},
		{
			href: '#courses',
			value: topics.length - 1,
			label: plural(topics.length - 1, ['направление', 'направления', 'направлений'])
		}
	];
</script>

<HeroPanel side="end" name="Академия" tone="light" class="bg-surface" {open} {onopen}>
	{#snippet picture()}
		<AcademyPreview />
		<div class="absolute inset-0 bg-linear-to-t from-surface from-15% to-transparent to-55%"></div>
	{/snippet}

	{#snippet content()}
		<div class="flex h-full flex-col justify-end">
			<div
				class="-my-1.5 cursor-grab overflow-x-auto py-1.5 select-none [scrollbar-width:none]"
				use:dragScroll
				use:drift={open}
			>
				<ul class="flex w-max min-w-full gap-2 px-4 md:px-6" aria-label="Курсы">
					{#each courses as course (course.href)}
						<li hidden={!inTopic(course, topic)}><CourseTile {course} /></li>
					{/each}
				</ul>
			</div>
			<Figures items={figures} class="p-4 md:p-6" />
		</div>
	{/snippet}

	{#snippet controls()}
		<div class="flex justify-center md:justify-start">
			<div class="max-w-full rounded-xl bg-raised">
				<TopicChips bind:value={topic} name="hero-topic" label="Направления курсов" class="gap-1.5 rounded-xl p-1.5">
					<span class="flex h-11 shrink-0 items-center gap-2 px-3 font-medium whitespace-nowrap">
						<GraduationCap class="size-5 text-blue" />Академия
					</span>
				</TopicChips>
			</div>
		</div>
	{/snippet}
</HeroPanel>
