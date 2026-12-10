<script lang="ts">
	import { ArrowRight, Check, Search } from '@lucide/svelte';
	import { flushSync, untrack } from 'svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { cityMatches, majorCities, otherCities, type City } from '#lib/data/cities.js';

	let { selected = $bindable(null) }: { selected?: City | null } = $props();

	const LIST_ID = 'city-list';
	const PILL_HEIGHT = 64;
	const LIST_HEIGHT = 320;

	let form: HTMLFormElement;
	let input: HTMLInputElement;
	let query = $state('');
	let open = $state(false);
	let active = $state(-1);
	let upward = $state(false);
	let room = $state(LIST_HEIGHT);
	let previous: City | null = null;

	$effect(() => {
		if (selected) query = selected.ru;
		else if (previous && untrack(() => query) === previous.ru) query = '';
		previous = selected;
	});

	const groups = $derived.by(() => {
		const typed = selected?.ru === query ? '' : query;
		const matches = (city: City) => cityMatches(city, typed);
		return [
			{ label: 'Крупные города', cities: majorCities.filter(matches) },
			{ label: 'Другие города', cities: otherCities.filter(matches) }
		].filter((group) => group.cities.length);
	});
	const options = $derived(groups.flatMap((group) => group.cities));

	function choose(city: City) {
		selected = city;
		query = city.ru;
		open = false;
		active = -1;
	}

	function onkeydown(e: KeyboardEvent) {
		if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && options.length) {
			e.preventDefault();
			open = true;
			const step = e.key === 'ArrowDown' ? 1 : -1;
			active = (active + step + options.length) % options.length;
			document.getElementById(`${LIST_ID}-${active}`)?.scrollIntoView({ block: 'nearest' });
		} else if (e.key === 'Enter' && open && active >= 0) {
			e.preventDefault();
			choose(options[active]);
		} else if (e.key === 'Escape') {
			open = false;
			active = -1;
		}
	}

	function place() {
		const rect = form.getBoundingClientRect();
		const header = Math.max(document.querySelector('header')?.getBoundingClientRect().bottom ?? 0, 0);
		const below = innerHeight - rect.top - PILL_HEIGHT - 16;
		const above = rect.top - header - 16;
		upward = below < LIST_HEIGHT && above > below;
		room = Math.max(160, Math.min(LIST_HEIGHT, upward ? above : below));
	}

	$effect(() => {
		if (!open) return;
		place();
		addEventListener('scroll', place, { passive: true });
		addEventListener('resize', place);
		return () => {
			removeEventListener('scroll', place);
			removeEventListener('resize', place);
		};
	});

	function onsubmit() {
		if (query.trim() && selected?.ru !== query && options.length) choose(options[0]);
		open = false;
		flushSync();
	}
</script>

<form bind:this={form} action="/map" method="get" class="relative max-w-2xl" {onsubmit}>
	<input type="hidden" name="city" value={selected?.slug ?? ''} disabled={!selected} />
	<label for="city" class="sr-only">Город или община</label>

	<div class="relative z-30 flex h-14 items-center rounded-lg bg-surface pr-1.5 pl-6">
		<Search size={20} class="shrink-0 text-muted" />
		<input
			bind:this={input}
			bind:value={query}
			id="city"
			role="combobox"
			aria-expanded={open}
			aria-controls={LIST_ID}
			aria-autocomplete="list"
			aria-activedescendant={active >= 0 ? `${LIST_ID}-${active}` : undefined}
			autocomplete="off"
			spellcheck="false"
			placeholder="Город или община"
			class="h-full min-w-0 flex-1 bg-transparent px-4 outline-none max-md:text-base"
			onfocus={() => (open = true)}
			onclick={() => (open = true)}
			oninput={() => {
				open = true;
				selected = null;
				active = options.length ? 0 : -1;
			}}
			onblur={() => (open = false)}
			{onkeydown}
		/>
		<Button type="submit" size="sm" aria-label="Открыть карту">
			<span class="hidden sm:inline md:hidden lg:inline">Открыть карту</span>
			<ArrowRight size={20} class="sm:hidden md:block lg:hidden" />
		</Button>
	</div>

	{#if open}
		<div
			class="sheet absolute inset-x-0 z-20 flex rounded-xl bg-surface shadow-float"
			class:upward
			onmousedown={(e) => e.preventDefault()}
			role="presentation"
		>
			<div
				id={LIST_ID}
				role="listbox"
				aria-label="Города"
				tabindex="-1"
				style:max-height="{room}px"
				class="list overflow-y-auto overscroll-contain py-2 [scrollbar-gutter:stable_both-edges]"
			>
				{#each groups as group}
					<p class="px-4 pt-3 pb-1 text-small text-muted">{group.label}</p>
					{#each group.cities as city (city.slug)}
						{@const i = options.indexOf(city)}
						<button
							type="button"
							id="{LIST_ID}-{i}"
							role="option"
							aria-selected={selected?.slug === city.slug}
							class="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left hover:bg-raised"
							class:bg-raised={i === active}
							onmouseenter={() => (active = i)}
							onclick={() => {
								choose(city);
								input.blur();
							}}
						>
							{city.ru}
							{#if selected?.slug === city.slug}<Check size={20} class="text-green" />{/if}
						</button>
					{/each}
				{:else}
					<p class="px-4 py-3 text-muted">Такого города пока нет в списке</p>
				{/each}
			</div>
		</div>
	{/if}
</form>

<style>
	.sheet {
		top: 0;
		flex-direction: column;
		padding-top: 3.5rem;
		transform-origin: top;
		animation: unfold 0.2s var(--ease-out);
	}

	.sheet.upward {
		--from: 6px;
		top: auto;
		bottom: 0;
		flex-direction: column-reverse;
		padding-top: 0;
		padding-bottom: 3.5rem;
		transform-origin: bottom;
	}

	.list::-webkit-scrollbar-track {
		margin-block: 1.5rem;
	}

	@keyframes unfold {
		from {
			opacity: 0;
			transform: translateY(var(--from, -6px));
		}
	}
</style>
