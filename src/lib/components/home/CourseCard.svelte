<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { cover, type Course } from '#lib/data/courses.js';

	let { course }: { course: Course } = $props();

	const image = $derived(cover(course.image));
</script>

<a href={course.href} class="press group flex h-full flex-col overflow-hidden rounded-xl bg-surface">
	<div class="aspect-[16/10] bg-line">
		{#if image}
			<enhanced:img
				src={image}
				alt=""
				sizes="(min-width: 1280px) 20rem, (min-width: 768px) 32vw, 82vw"
				class="size-full object-cover"
			/>
		{/if}
	</div>
	<div class="flex flex-1 flex-col p-5 md:p-6">
		<h3 class="flex items-start justify-between gap-3 h-item">
			<span class="line-clamp-2">{course.title}</span>
			<ArrowRight
				class="mt-1 size-5 shrink-0 -translate-x-1 text-green opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 max-md:hidden"
			/>
		</h3>
		<p class="mt-1.5 line-clamp-2 text-muted">{course.text}</p>
	</div>
</a>
