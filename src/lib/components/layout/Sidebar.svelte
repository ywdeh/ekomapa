<script lang="ts">
	import { X } from '@lucide/svelte';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { flushSync } from 'svelte';
	import { fade } from 'svelte/transition';
	import { sections } from '#lib/data/navigation.js';
	import Button from '#lib/components/ui/Button.svelte';
	import LanguageSwitch from './LanguageSwitch.svelte';
	import Logo from './Logo.svelte';
	import ThemeToggle from './ThemeToggle.svelte';

	let { open = $bindable(false) }: { open?: boolean } = $props();

	afterNavigate(() => (open = false));

	function current(href: string) {
		const [path, hash] = href.split('#');
		if (hash) return page.url.pathname === path && page.url.hash === `#${hash}`;
		if (href === '/') return page.url.pathname === '/' && !page.url.hash;
		return page.url.pathname.startsWith(href);
	}
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<aside
	class="sidebar fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col overflow-y-auto bg-paper px-3 pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-[calc(env(safe-area-inset-bottom)+0.75rem)] transition-[translate,visibility] duration-500 ease-spring lg:w-64"
	class:open
	aria-label="Разделы"
>
	<div class="flex items-center justify-between">
		<Logo class="h-12 px-3" />
		<Button variant="secondary" size="icon" class="lg:hidden" aria-label="Закрыть меню" onclick={() => (open = false)}>
			<X size={20} />
		</Button>
	</div>

	<nav class="mt-6 grid gap-0.5">
		{#each sections as section}
			{@const Icon = section.icon}
			<a
				href={section.href}
				class="press flex h-11 items-center gap-3 rounded-lg px-3 text-muted hover:bg-surface/60 hover:text-ink aria-[current=page]:bg-surface aria-[current=page]:text-ink"
				aria-current={current(section.href) ? 'page' : undefined}
				onclick={() => flushSync(() => (open = false))}
			>
				<Icon size={19} class="shrink-0" aria-hidden="true" />
				{section.label}
			</a>
		{/each}
	</nav>

	<div class="mt-auto grid gap-2">
		<div class="flex gap-2">
			<LanguageSwitch />
			<ThemeToggle />
		</div>
		<Button href="/login" size="sm" class="w-full">Войти</Button>
	</div>
</aside>

{#if open}
	<button
		class="fixed inset-0 z-40 cursor-default bg-black/50 backdrop-blur-md lg:hidden"
		aria-label="Закрыть меню"
		tabindex="-1"
		onclick={() => (open = false)}
		transition:fade={{ duration: 200 }}
	></button>
{/if}

<style>
	@media (width < 64rem) {
		.sidebar:not(.open) {
			visibility: hidden;
			translate: -100% 0;
		}

		.sidebar.open {
			box-shadow:
				-1rem 0 var(--color-paper),
				var(--shadow-float);
		}
	}
</style>
