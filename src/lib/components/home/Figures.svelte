<script module lang="ts">
	export type Figure = { href: string; value: number; label: string };
</script>

<script lang="ts">
	let { items, class: className = '' }: { items: Figure[]; class?: string } = $props();
</script>

<ul class="grid w-fit grid-flow-col gap-x-4 sm:gap-x-6 md:gap-x-10 md:whitespace-nowrap {className}">
	{#each items as item}
		<li>
			<a href={item.href} class="press group flex w-fit flex-col-reverse">
				<span class="mt-1.5 opacity-80 max-sm:text-small">{item.label}</span>
				<span class="t-figure transition-opacity group-hover:opacity-70">{item.value}</span>
			</a>
		</li>
	{/each}
</ul>
