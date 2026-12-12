<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import cyrillic from '#lib/assets/fonts/geologica-cyrillic.woff2?url';
	import latin from '#lib/assets/fonts/geologica-latin.woff2?url';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Footer from '#lib/components/layout/Footer.svelte';
	import MobileHeader from '#lib/components/layout/MobileHeader.svelte';
	import Sidebar from '#lib/components/layout/Sidebar.svelte';
	import { pageTransition } from '#lib/utils/pageTransition.js';
	import { wobbleIcons } from '#lib/utils/wobble.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	let menuOpen = $state(false);

	const description =
		'Карта пунктов приёма вторсырья и проблемных зон, а также полезные ресурсы для жителей Сербии';

	onNavigate(pageTransition);
	$effect(wobbleIcons);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preload" href={cyrillic} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={latin} as="font" type="font/woff2" crossorigin="anonymous" />
	<title>ekomapa (test)</title>
	<meta name="apple-mobile-web-app-capable" content="yes" />
	<meta name="apple-mobile-web-app-title" content="ekomapa (test)" />
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="ekomapa" />
	<meta property="og:locale" content="ru_RU" />
	<meta property="og:title" content="ekomapa" />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={page.url.origin + page.url.pathname} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content="ekomapa" />
	<meta name="twitter:description" content={description} />
</svelte:head>

<Sidebar bind:open={menuOpen} />
<div class="grain" aria-hidden="true"></div>
<MobileHeader {menuOpen} onmenu={() => (menuOpen = true)} />

<div
	class="flex min-h-[calc(100svh-4rem-env(safe-area-inset-top))] flex-col pb-[env(safe-area-inset-bottom)] lg:min-h-svh lg:pl-64"
>
	<main class="flex flex-1 flex-col lg:pt-3">
		{@render children()}
	</main>
	<Footer />
</div>
