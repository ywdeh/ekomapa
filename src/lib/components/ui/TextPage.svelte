<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, note, children }: { title: string; note?: string; children: Snippet } = $props();
</script>

<article class="container-page pt-6 pb-section md:pt-10">
	<div class="prose max-w-[68ch]">
		<h1 class="h-title">{title}</h1>
		{#if note}<p class="mt-2! text-small text-muted">{note}</p>{/if}
		{@render children()}
	</div>
</article>
