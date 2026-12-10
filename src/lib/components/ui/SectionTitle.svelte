<script lang="ts">
	let { title, text, id }: { title: string; text?: string; id?: string } = $props();
</script>

<div {id} class="scroll-mt-6">
	<h2 class="h-title">{title}</h2>
	{#if text}<p class="lead mt-2">{text}</p>{/if}
</div>
