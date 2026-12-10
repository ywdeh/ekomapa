export type Forms = [one: string, few: string, many: string];

export type Stat = { href: string; value: number; forms: Forms };

export const stats: Stat[] = [
	{
		href: '/map',
		value: 405,
		forms: ['объект на карте', 'объекта на карте', 'объектов на карте']
	},
	{
		href: '/map',
		value: 448,
		forms: ['маршрут уборки', 'маршрута уборки', 'маршрутов уборки']
	},
	{
		href: '/events',
		value: 4,
		forms: ['мероприятие', 'мероприятия', 'мероприятий']
	}
];
