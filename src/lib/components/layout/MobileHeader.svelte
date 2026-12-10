<script lang="ts">
	import { Menu } from '@lucide/svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Logo from './Logo.svelte';

	let { menuOpen, onmenu }: { menuOpen: boolean; onmenu: () => void } = $props();

	let scrollY = $state(0);
	const frosted = $derived(scrollY > 8 && !menuOpen);
</script>

<svelte:window bind:scrollY />

<header class="sticky top-0 isolate z-30 pt-[env(safe-area-inset-top)] lg:hidden">
	<div
		class="absolute inset-0 -z-10 bg-paper/90 transition-opacity"
		class:opacity-0={!frosted}
		class:backdrop-blur-sm={frosted}
	></div>
	<div class="container-page flex h-16 items-center gap-2">
		<Button variant="ghost" size="icon" class="-ml-1" aria-label="Открыть меню" aria-expanded={menuOpen} onclick={onmenu}>
			<Menu size={21} />
		</Button>
		<Logo class="h-11" />
		<Button href="/login" size="sm" class="ml-auto">Войти</Button>
	</div>
</header>
