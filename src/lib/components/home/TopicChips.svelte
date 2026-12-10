<script lang="ts">
	import type { Snippet } from 'svelte';
	import { dragScroll } from '#lib/actions/dragScroll.js';
	import { topics, type TopicFilter } from '#lib/data/courses.js';

	type Props = {
		value: TopicFilter;
		name: string;
		label: string;
		accent?: boolean;
		class?: string;
		children?: Snippet;
	};

	let {
		value = $bindable(),
		name,
		label,
		accent = false,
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
		<label class="chip relative" class:accent>
			<input type="radio" {name} value={topic} bind:group={value} class="sr-only" />
			{topic}
		</label>
	{/each}
</div>

<style>
	.chip:has(:checked) {
		background: var(--color-ink);
		color: var(--color-surface);
	}

	.accent:has(:checked) {
		background: var(--color-blue);
	}

	.accent:has(:checked):hover {
		background: var(--color-blue-dark);
	}
</style>
