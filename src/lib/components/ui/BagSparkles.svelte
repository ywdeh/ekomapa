<script lang="ts">
	let { size = 24, class: className = '' }: { size?: number; class?: string } = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	class="lucide lucide-bag-sparkles {className}"
	aria-hidden="true"
>
	<path d="M8.5 8.5 6.5 4h7l-2 4.5" />
	<path d="M8 8.5h4" />
	<path d="M8.5 8.5C5.5 10 4 12.8 4 16c0 3.2 1.8 5 6 5s6-1.8 6-5c0-3.2-1.5-6-4.5-7.5" />
	<path
		d="M19 4c.3 1.7 1 2.4 2.5 2.7-1.5.3-2.2 1-2.5 2.7-.3-1.7-1-2.4-2.5-2.7 1.5-.3 2.2-1 2.5-2.7Z"
	/>
</svg>
