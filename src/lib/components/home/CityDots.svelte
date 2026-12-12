<script lang="ts">
	import { cityCoords, majorCities, otherCities, type City } from '#lib/data/cities.js';

	let {
		class: className = '',
		picked,
		onpick
	}: { class?: string; picked?: string; onpick: (city: City) => void } = $props();

	const named = new Set(['beograd', 'novi-sad', 'nis', 'kragujevac', 'subotica']);
	const LONGITUDE_SCALE = 0.72;
	const bounds = { west: 18.9, east: 22.7, north: 46.25, south: 42.45 };
	const ratio =
		((bounds.east - bounds.west) * LONGITUDE_SCALE) / (bounds.north - bounds.south);

	const dots = $derived(
		[...majorCities, ...otherCities.filter((city) => city.slug === picked)]
			.filter((city) => cityCoords[city.slug])
			.map((city) => {
				const [lat, lon] = cityCoords[city.slug];
				return {
					...city,
					lat,
					x: ((lon - bounds.west) / (bounds.east - bounds.west)) * 100,
					y: ((bounds.north - lat) / (bounds.north - bounds.south)) * 100
				};
			})
			.sort((a, b) => b.lat - a.lat)
	);
</script>

<div class="frame {className}">
	<div class="map" class:picking={picked} style:--ratio={ratio} role="group" aria-label="Города на карте">
		{#each dots as dot, i (dot.slug)}
			<button
				type="button"
				class="city"
				class:capital={dot.slug === 'beograd'}
				class:east={dot.x > 70 && !named.has(dot.slug)}
				class:on={dot.slug === picked}
				style:--x="{dot.x}%"
				style:--y="{dot.y}%"
				style:--delay="{dot.slug === picked ? 0 : i * 70}ms"
				aria-label={dot.ru}
				aria-pressed={dot.slug === picked}
				onclick={() => onpick(dot)}
			>
				<span class="dot"></span>
				<span class="name" class:always={named.has(dot.slug)} aria-hidden="true">{dot.ru}</span>
			</button>
		{/each}
	</div>
</div>

<style>
	.frame {
		container-type: size;
		display: flex;
		align-items: center;
		width: 100%;
		height: 100%;
	}

	.map {
		position: relative;
		width: min(100cqw - 1rem, 100cqh * var(--ratio));
		height: min(100cqh, (100cqw - 1rem) / var(--ratio) * 1.45);
	}

	@container (max-width: calc(18rem * 0.72 + 1rem)) {
		.map {
			display: none;
		}
	}

	@container (max-height: 18rem) {
		.map {
			display: block;
			width: min(100cqw - 4.5rem, 100cqh / var(--ratio));
			height: auto;
			aspect-ratio: 1 / var(--ratio);
		}

		.city {
			top: calc(100% - var(--x));
			left: var(--y);
		}
	}

	@container (max-height: 18rem) and ((max-width: calc(20rem + 4.5rem)) or (max-height: calc(20rem * 0.72))) {
		.map {
			display: none;
		}
	}

	.city {
		position: absolute;
		top: var(--y);
		left: var(--x);
		display: grid;
		place-items: center;
		width: 1.75rem;
		height: 1.75rem;
		translate: -50% -50%;
	}

	.city:focus-visible {
		outline: none;
	}

	.city:focus-visible .dot {
		outline: 2px solid var(--color-white);
		outline-offset: 3px;
	}

	.dot {
		--size: 0.4375rem;
		width: var(--size);
		height: var(--size);
		border-radius: 9999px;
		background: var(--color-white);
		animation: appear 0.4s var(--ease-out) var(--delay) backwards;
		transition:
			opacity 0.2s var(--ease-out),
			width 0.5s var(--ease-bounce),
			height 0.5s var(--ease-bounce);
	}

	.capital .dot {
		--size: 0.6875rem;
	}

	@media (width >= 48rem) {
		.dot {
			--size: 0.5625rem;
		}

		.capital .dot {
			--size: 0.875rem;
		}
	}

	.name {
		position: absolute;
		top: 50%;
		left: calc(50% + 0.6rem);
		translate: 0 -50%;
		color: var(--color-white);
		font-size: var(--text-body);
		white-space: nowrap;
		text-shadow:
			0 0 0.5rem color-mix(in srgb, var(--color-shade) 60%, transparent),
			0 1px 2px color-mix(in srgb, var(--color-shade) 50%, transparent);
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.2s;
	}

	.east .name {
		right: calc(50% + 0.6rem);
		left: auto;
	}

	.capital .name {
		top: calc(50% + 0.5rem);
		right: calc(50% + 0.25rem);
		left: auto;
		translate: none;
	}

	.name.always {
		opacity: 1;
		animation: appear 0.4s var(--ease-out) calc(var(--delay) + 0.3s) backwards;
	}

	.city:is(:hover, :focus-visible) .name {
		opacity: 1;
	}

	.map:has(.city:is(:hover, :focus-visible)) .city:not(:hover, :focus-visible) .name,
	.picking .city:not(.on, :hover, :focus-visible) .name {
		opacity: 0;
	}

	.picking .city:not(.on) .dot {
		opacity: 0.3;
	}

	.picking .on .dot {
		--size: 1rem;
	}

	.picking .on .name {
		opacity: 1;
		font-weight: 500;
	}

	@keyframes appear {
		from {
			opacity: 0;
		}
	}
</style>
