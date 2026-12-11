<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { features } from '#lib/data/features.js';

	const placement = [
		'col-span-2 md:row-span-2',
		'',
		'',
		'',
		'',
		'',
		'md:col-span-2',
		'max-md:col-span-2'
	];
</script>

<ul
	class="mt-6 grid auto-rows-[11rem] grid-cols-2 gap-2 md:mt-8 md:auto-rows-[clamp(13rem,17vw,17rem)] md:grid-cols-4 md:gap-3"
>
	{#each features as feature, i}
		{@const Icon = feature.icon}
		{@const large = i === 0}
		<li class={placement[i]} style:--tint={feature.color}>
			<a
				href={feature.href}
				class="tile press group relative flex h-full flex-col justify-between rounded-xl bg-surface p-5 md:p-6"
			>
				<span class="tinted font-light text-muted transition-colors {large ? 'text-5xl md:text-7xl' : 'text-3xl md:text-4xl'}">
					<Icon class="size-[1em]" aria-hidden="true" />
				</span>
				<ArrowRight
					class="tinted absolute top-5 right-5 size-5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:top-6 md:right-6"
					aria-hidden="true"
				/>
				<span>
					<span class="tinted block transition-colors {large ? 'h-title' : 'h-item'}">{feature.title}</span>
					<span class="tinted mt-1 block max-w-[30ch] text-muted transition-colors">{feature.text}</span>
				</span>
			</a>
		</li>
	{/each}
</ul>

<style>
	.tile:is(:hover, :focus-visible) {
		background: color-mix(in srgb, var(--tint) 20%, var(--color-surface));
	}

	.tile:is(:hover, :focus-visible) :global(.tinted) {
		color: color-mix(in srgb, var(--tint) 55%, var(--color-ink));
	}
</style>
