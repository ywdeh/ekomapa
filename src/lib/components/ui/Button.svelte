<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	type Variant = 'primary' | 'accent' | 'secondary' | 'quiet' | 'light' | 'ghost' | 'plain';
	type Size = 'md' | 'sm' | 'icon';

	type Props = {
		variant?: Variant;
		size?: Size;
		href?: string;
		class?: string;
		children: Snippet;
	} & Omit<HTMLButtonAttributes & HTMLAnchorAttributes, 'class' | 'children'>;

	let {
		variant = 'primary',
		size = 'md',
		href,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const variants: Record<Variant, string> = {
		primary: 'bg-action text-on-action hover:bg-action-hover',
		accent: 'bg-green-fill text-white hover:bg-green-fill-hover',
		secondary: 'bg-surface text-ink hover:bg-ink hover:text-surface',
		quiet: 'bg-raised text-ink hover:bg-ink hover:text-surface',
		light: 'bg-white text-black hover:bg-black hover:text-white',
		ghost: 'text-ink hover:bg-surface',
		plain: 'text-ink hover:text-green'
	};

	const sizes: Record<Size, string> = {
		md: 'h-13 gap-2 rounded-lg px-6 font-medium',
		sm: 'h-11 gap-1.5 rounded-lg px-5 font-medium',
		icon: 'size-11 shrink-0 rounded-lg'
	};

	const classes = $derived(
		`press inline-flex items-center justify-center whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-40 ${sizes[size]} ${variants[variant]} ${className}`
	);
</script>

{#if href}
	<a {href} class={classes} {...rest as HTMLAnchorAttributes}>{@render children()}</a>
{:else}
	<button type="button" class={classes} {...rest as HTMLButtonAttributes}>{@render children()}</button>
{/if}
