<script lang="ts">
	import { Moon, Sun } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import Button from '#lib/components/ui/Button.svelte';

	let dark = $state(false);
	const label = $derived(dark ? 'Светлая тема' : 'Тёмная тема');

	onMount(() => {
		dark = document.documentElement.dataset.theme === 'dark';

		const system = matchMedia('(prefers-color-scheme: dark)');
		const follow = () => apply(system.matches);
		system.addEventListener('change', follow);
		return () => system.removeEventListener('change', follow);
	});

	function apply(next: boolean) {
		dark = next;
		const root = document.documentElement;
		root.classList.add('theme-changing');
		root.dataset.theme = dark ? 'dark' : 'light';
		setTimeout(() => root.classList.remove('theme-changing'), 50);
	}
</script>

<svelte:head>
	<meta name="theme-color" content={dark ? '#0a0b0c' : '#ffffff'} />
</svelte:head>

<Button variant="secondary" size="icon" aria-label={label} title={label} onclick={() => apply(!dark)}>
	{#if dark}<Sun size={19} aria-hidden="true" />{:else}<Moon size={19} aria-hidden="true" />{/if}
</Button>
