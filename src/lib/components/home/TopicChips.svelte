<script lang="ts">
	import type { Snippet } from 'svelte';
	import { dragScroll } from '#lib/actions/dragScroll.js';
	import { topics, type TopicFilter } from '#lib/data/courses.js';

	type Props = {
		value: TopicFilter;
		name: string;
		label: string;
		class?: string;
		children?: Snippet;
	};

	let {
		value = $bindable(),
		name,
		label,
		class: className = '',
		children
	}: Props = $props();
</script>

<div
	class="flex cursor-grab items-center overflow-x-auto select-none [scrollbar-width:none] {className}"
	role="radiogroup"
	aria-label={label}
	use:dragScroll
>
	{@render children?.()}
	{#each topics as topic}
		<label class="chip relative">
			<input type="radio" {name} value={topic} bind:group={value} class="sr-only" />
			{topic}
		</label>
	{/each}
</div>

<style>
	.chip:has(:checked) {
		background: var(--color-action);
		color: var(--color-on-action);
	}
</style>
