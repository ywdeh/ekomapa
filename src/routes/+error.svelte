<script lang="ts">
	import { page } from '$app/state';

	const missing = $derived(page.status === 404);
</script>

<section class="container-page flex flex-1 flex-col items-center justify-center py-16 text-center">
	<h1 class="h-display max-w-[16ch]">
		{missing ? 'Такой страницы нет' : 'Что-то пошло не так'}
	</h1>
	<p class="lead mt-5 max-w-[42ch]">
		{missing
			? 'Возможно, адрес изменился или в нём опечатка. Выберите нужный раздел в меню'
			: 'Страница не загрузилась. Обновите её через минуту'}
	</p>
	<p class="mt-8 text-small text-muted">Ошибка {page.status}</p>
</section>
