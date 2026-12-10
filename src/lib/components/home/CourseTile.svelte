<script lang="ts">
	import { cover, type Course } from '#lib/data/courses.js';

	let { course }: { course: Course } = $props();

	const image = $derived(cover(course.image));
</script>

<a
	href={course.href}
	draggable="false"
	class="press flex h-18 w-62 items-center gap-3 rounded-xl bg-raised p-2 pr-4 transition-opacity hover:opacity-70 md:w-68"
>
	<div class="size-14 shrink-0 overflow-hidden rounded-lg bg-line">
		{#if image}
			<enhanced:img src={image} alt="" sizes="56px" class="size-full object-cover" />
		{/if}
	</div>
	<h3 class="line-clamp-2 font-medium">{course.title}</h3>
</a>
