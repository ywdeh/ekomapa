<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { tick, type Snippet } from 'svelte';
	import { fade } from 'svelte/transition';
	import { still } from '#lib/utils/motion.js';

	type Props = {
		side: 'start' | 'end';
		name: string;
		open: boolean;
		onopen: () => void;
		tone: 'light' | 'dark';
		class?: string;
		backdrop?: Snippet;
		picture?: Snippet;
		content: Snippet;
		controls: Snippet;
	};

	let {
		side,
		name,
		open,
		onopen,
		tone,
		class: className = '',
		backdrop,
		picture,
		content,
		controls
	}: Props = $props();

	const corners = $derived({
		start: 'rounded-t-xl md:rounded-tr-none md:rounded-bl-xl',
		end: 'rounded-b-xl md:rounded-bl-none md:rounded-tr-xl'
	}[side]);
	const arrow = $derived({ start: '-rotate-90 md:rotate-180', end: 'rotate-90 md:rotate-0' }[side]);
	const tones = $derived({
		light: { text: 'text-ink', badge: 'bg-action text-on-action' },
		dark: { text: 'text-white', badge: 'bg-white text-black' }
	}[tone]);

	let controlsEl = $state<HTMLElement>();

	async function activate(event: MouseEvent) {
		onopen();
		if (event.detail !== 0) return;
		await tick();
		const target =
			controlsEl?.querySelector<HTMLElement>('input[type="radio"]:checked') ??
			controlsEl?.querySelector<HTMLElement>('input, a[href], button');
		target?.focus();
	}
</script>

<div class="panel {tones.text}" class:open style:flex-grow={open ? 6 : 1}>
	<div bind:this={controlsEl} class="reveal absolute inset-x-4 top-4 z-10 md:inset-x-6 md:top-6" inert={!open}>
		{@render controls()}
	</div>

	<div class="absolute inset-0 overflow-hidden {corners} {className}">
		{@render backdrop?.()}
		{#if picture}<div class="pinned">{@render picture()}</div>{/if}
		<div class="pinned reveal" inert={!open}>{@render content()}</div>
	</div>

	{#if !open}
		<button
			class="group absolute inset-0 z-10 flex items-center justify-center gap-6 px-6 md:flex-col md:px-0 {corners}"
			aria-label="Открыть: {name}"
			onclick={activate}
			in:fade={{ duration: still() ? 0 : 300, delay: still() ? 0 : 200 }}
		>
			<span class="h-title leading-none whitespace-nowrap md:rotate-180 md:[writing-mode:vertical-rl]">
				{name}
			</span>
			<span
				class="grid size-10 shrink-0 place-items-center rounded-lg transition-[scale] duration-500 ease-bounce group-hover:scale-110 group-active:scale-95 md:size-12 {tones.badge}"
			>
				<ArrowRight class="size-5 {arrow}" />
			</span>
		</button>
	{/if}
</div>

<style>
	.panel {
		position: relative;
		flex-basis: 0;
		min-width: 0;
		min-height: 0;
		transition: flex-grow 0.6s var(--ease-out);
	}

	.pinned {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: calc(100cqh * 6 / 7);
	}

	.reveal {
		transition: opacity 0.2s var(--ease-out) 0.2s;
		will-change: opacity;
	}

	.panel:not(.open) .reveal {
		opacity: 0.001;
		pointer-events: none;
		transition-delay: 0s;
	}

	@media (width >= 48rem) {
		.pinned {
			width: calc(100cqw * 6 / 7);
			height: 100%;
		}
	}
</style>
