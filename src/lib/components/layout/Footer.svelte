<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import { footerMenu, recyclables } from '#lib/data/navigation.js';
</script>

<footer class="container-page mb-3 rounded-xl bg-surface px-6 pt-12 md:px-10 md:pt-14">
	<div class="grid gap-12 md:grid-cols-[2fr_1fr_1fr] md:gap-x-[6vw]">
		<div class="max-w-sm">
			<p class="h-title">Находите пункты приёма и отмечайте места, которым нужна уборка</p>
			<div class="mt-8 flex flex-wrap gap-2">
				<Button href="/map">Открыть карту</Button>
				<Button href="/feedback" variant="quiet">Связаться</Button>
			</div>
		</div>

		<div class="grid grid-cols-2 gap-12 md:contents">
			<nav aria-label="Меню">
				<p class="text-muted">Меню</p>
				<ul class="mt-4 w-fit space-y-2.5">
					{#each footerMenu as item}
						<li><a href={item.href} class="block transition-colors hover:text-green">{item.label}</a></li>
					{/each}
				</ul>
			</nav>
			<div>
				<p class="text-muted">Виды вторсырья</p>
				<ul class="mt-4 space-y-2.5 text-muted">
					{#each recyclables as item}<li>{item}</li>{/each}
				</ul>
			</div>
		</div>
	</div>

	<div class="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 pb-8 text-muted md:mt-16 md:pb-10">
		<span>2026 ekomapa</span>
		<a href="/legal/terms" class="transition-colors hover:text-ink">Пользовательское соглашение</a>
		<a href="/legal/privacy" class="transition-colors hover:text-ink">Политика конфиденциальности</a>
	</div>
</footer>
