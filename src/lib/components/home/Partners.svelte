<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import SectionTitle from '#lib/components/ui/SectionTitle.svelte';
	import { partners } from '#lib/data/partners.js';
</script>

<section class="container-page pt-section pb-section">
	<SectionTitle title="Наши партнёры" />

	<div class="mt-6 grid grid-cols-2 gap-2 md:mt-8 md:grid-cols-4 md:gap-3">
		<ul class="contents" aria-label="Партнёры">
			{#each partners as partner}
				<li class="grid h-24 place-items-center rounded-xl bg-surface text-muted select-none md:h-36">
					<span class="whitespace-nowrap xl:text-item {partner.type}">{partner.name}</span>
				</li>
			{/each}
		</ul>
		<div class="grid place-items-center">
			<Button href="/feedback" variant="plain" class="text-center max-sm:whitespace-normal">Стать партнёром</Button>
		</div>
	</div>
</section>
