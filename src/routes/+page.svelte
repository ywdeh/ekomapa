<script lang="ts">
	import Courses from '#lib/components/home/Courses.svelte';
	import FeatureGrid from '#lib/components/home/FeatureGrid.svelte';
	import Hero from '#lib/components/home/Hero.svelte';
	import Partners from '#lib/components/home/Partners.svelte';
	import ReportCard from '#lib/components/home/ReportCard.svelte';
	import SectionTitle from '#lib/components/ui/SectionTitle.svelte';
	import type { TopicFilter } from '#lib/data/courses.js';

	let topic = $state<TopicFilter>('Все');
</script>

<Hero bind:topic />

<section class="container-page pt-section">
	<SectionTitle title="Что можно найти" />
	<FeatureGrid />
	<ReportCard />
</section>

<Courses bind:topic />
<Partners />
