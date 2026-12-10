import {
	Building2,
	HandHeart,
	Recycle,
	Route,
	Sprout,
	Trash2,
	Trophy,
	Users
} from '@lucide/svelte';

export const features = [
	{
		href: '/map',
		title: 'Точки мусора',
		text: 'Свалки и замусоренные места',
		icon: Trash2,
		color: '#9a6236'
	},
	{
		href: '/map',
		title: 'Маршруты уборки',
		text: 'Маршруты с фотоотчётами',
		icon: Route,
		color: '#2f7d84'
	},
	{
		href: '/friends',
		title: 'Пункты приёма',
		text: 'Где сдать вторсырьё',
		icon: Recycle,
		color: 'var(--color-green)'
	},
	{
		href: '/map',
		title: 'Озеленение',
		text: 'Посадки деревьев и зелёные инициативы',
		icon: Sprout,
		color: '#5a9a3a'
	},
	{
		href: '/events',
		title: 'Субботники и акции',
		text: 'Календарь экологических акций',
		icon: Users,
		color: '#c66f24'
	},
	{
		href: '/register',
		title: 'Волонтёрам',
		text: 'Инструкции, отчёты и личный кабинет',
		icon: HandHeart,
		color: '#8456a8'
	},
	{
		href: '/login',
		title: 'Рейтинг',
		text: 'Лучшие по баллам уборки за месяц',
		icon: Trophy,
		color: '#b38a12'
	},
	{
		href: '/login?redirect=%2Frental-blacklist%2Freport',
		title: 'Жалоба на арендодателя',
		text: 'Чёрный список недобросовестных арендодателей',
		icon: Building2,
		color: '#c23b34'
	}
];
