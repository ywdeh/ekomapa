<script lang="ts">
	import { Trash2 } from '@lucide/svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import BagSparkles from '#lib/components/ui/BagSparkles.svelte';
</script>

<div class="mt-2 flex flex-wrap items-end gap-x-12 gap-y-6 rounded-xl bg-surface p-7 md:mt-3 md:p-10">
	<div class="flex-[1_1_32rem]">
		<h3 class="h-title">Нашли свалку или убрали её?</h3>
		<p class="lead mt-3">
			Отметьте место на карте и добавьте фото до и после. После проверки отметку увидят все, а отчёт
			можно скопировать для «Чистого города»
		</p>
	</div>
	<div class="grid w-full shrink-0 gap-2 sm:flex sm:w-auto">
		<Button href="/map" size="sm"><Trash2 size={17} />Отметить мусор</Button>
		<Button href="/map" variant="quiet" size="sm"><BagSparkles size={18} />Сообщить об уборке</Button>
	</div>
</div>
