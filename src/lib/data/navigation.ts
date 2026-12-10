import {
	CalendarDays,
	GraduationCap,
	Handshake,
	House,
	Info,
	Map,
	MessageCircle,
	Trophy
} from '@lucide/svelte';

export const sections = [
	{ href: '/', label: 'Главная', icon: House },
	{ href: '/map', label: 'Карта', icon: Map },
	{ href: '/#courses', label: 'Академия', icon: GraduationCap },
	{ href: '/month-results', label: 'Итоги месяца', icon: Trophy },
	{ href: '/events', label: 'Мероприятия', icon: CalendarDays },
	{ href: '/friends', label: 'Партнёры', icon: Handshake },
	{ href: '/about', label: 'О проекте', icon: Info },
	{ href: '/feedback', label: 'Связаться', icon: MessageCircle }
];

export const footerMenu = [
	{ href: '/map', label: 'Карта' },
	{ href: '/#courses', label: 'Академия' },
	{ href: '/about', label: 'О проекте' },
	{ href: '/events', label: 'Мероприятия' },
	{ href: '/friends', label: 'Партнёры' },
	{ href: '/feedback', label: 'Связаться' },
	{ href: '/month-results', label: 'Итоги месяца' }
];

export const recyclables = [
	'ПЭТ-бутылки',
	'Батарейки и аккумуляторы',
	'Биоотходы',
	'Пластик',
	'Бумага и картон',
	'Стекло',
	'Паллеты и тара'
];
