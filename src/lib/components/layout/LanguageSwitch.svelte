<script lang="ts">
	const languages = ['RU', 'SR', 'EN'];
	let language = $state('RU');
</script>

<div class="grid flex-1 grid-cols-3 rounded-lg bg-surface p-1" role="radiogroup" aria-label="Язык">
	{#each languages as code}
		<label
			class="relative grid h-9 place-items-center rounded-lg text-small text-muted transition-colors hover:text-ink has-checked:bg-raised has-checked:text-ink"
		>
			<input type="radio" name="language" value={code} bind:group={language} class="sr-only" />
			{code}
		</label>
	{/each}
</div>
