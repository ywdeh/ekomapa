<script lang="ts">
	import { Trash2 } from '@lucide/svelte';
	import { cubicOut } from 'svelte/easing';
	import { Tween } from 'svelte/motion';
	import { cityCounts, type City } from '#lib/data/cities.js';
	import { stats } from '#lib/data/stats.js';
	import { still } from '#lib/utils/motion.js';
	import { plural } from '#lib/utils/plural.js';
	import Button from '#lib/components/ui/Button.svelte';
	import BagSparkles from '#lib/components/ui/BagSparkles.svelte';
	import CityDots from './CityDots.svelte';
	import CityPicker from './CityPicker.svelte';
	import Figures from './Figures.svelte';
	import HeroPanel from './HeroPanel.svelte';

	let { open, onopen }: { open: boolean; onopen: () => void } = $props();

	const PHOTO = 'https://images.unsplash.com/photo-1537547352727-f2105e2ff382';
	const photo = (width: number) => `url(${PHOTO}?auto=format&fit=crop&q=75&w=${width})`;

	let city = $state<City | null>(null);

	const values = $derived(
		stats.map((stat, i) => (city ? (cityCounts[city.slug]?.[i] ?? 0) : stat.value))
	);
	const shown = new Tween(
		stats.map((stat) => stat.value),
		{ easing: cubicOut }
	);
	$effect(() => {
		shown.set(values, { duration: still() ? 0 : 600 });
	});

	const figures = $derived(
		stats.map((stat, i) => ({
			href: stat.href,
			value: Math.round(shown.current[i]),
			label: plural(values[i], stat.forms)
		}))
	);

	const pick = (next: City) => (city = city?.slug === next.slug ? null : next);
</script>

<HeroPanel side="start" name="Экомапа" tone="dark" class="bg-shade" {open} {onopen}>
	{#snippet backdrop()}
		<div class="window absolute inset-0">
			<div
				class="photo"
				style:--photo-small={photo(1000)}
				style:--photo-large={photo(2000)}
				role="img"
				aria-label="Хутора и луга на склонах лесистой долины в Заовине на Таре"
			></div>
		</div>
		<div class="absolute inset-0 bg-shade/70"></div>
	{/snippet}

	{#snippet content()}
		<div class="@container relative flex h-full flex-col justify-end p-4 md:p-6">
			<div
				class="absolute top-6 right-8 bottom-6 hidden w-[34%] lg:landscape:@min-[48rem]:block @min-[60rem]:bottom-32"
			>
				<CityDots class="justify-end" picked={city?.slug} onpick={pick} />
			</div>

			<div class="grid gap-y-5 md:gap-y-6 @min-[60rem]:grid-cols-[1fr_auto] @min-[60rem]:gap-x-10">
				<h1 class="h-display max-w-[11ch]">Сделаем Сербию чище</h1>
				<Figures
					items={figures}
					class="@min-[60rem]:col-start-2 @min-[60rem]:row-span-2 @min-[60rem]:row-start-1 @min-[60rem]:self-end @min-[60rem]:text-right @min-[60rem]:[&_a]:ml-auto"
				/>
				<div class="grid gap-2 sm:flex sm:flex-wrap">
					<Button href="/map" variant="accent" size="sm"><Trash2 size={17} />Отметить мусор</Button>
					<Button href="/map" variant="light" size="sm"><BagSparkles size={18} />Сообщить об уборке</Button>
				</div>
			</div>
		</div>
	{/snippet}

	{#snippet controls()}
		<div class="text-ink md:w-[min(36rem,52%)]">
			<CityPicker bind:selected={city} />
		</div>
	{/snippet}
</HeroPanel>

<style>
	.photo {
		position: absolute;
		inset: 0;
		background: var(--photo-small) center / cover no-repeat;
	}

	@media (width >= 48rem) {
		.window {
			clip-path: inset(0 round var(--radius-xl) 0 0 var(--radius-xl));
		}

		.photo {
			position: fixed;
			background-image: var(--photo-large);
		}
	}
</style>
