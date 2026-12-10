import type { Picture } from 'vite-imagetools';

export type Topic = 'Программирование' | 'Языки' | 'Творчество';
export type TopicFilter = Topic | 'Все';

export const topics: TopicFilter[] = ['Все', 'Программирование', 'Языки', 'Творчество'];

export type Course = {
	title: string;
	text: string;
	href: string;
	image: string;
	topic?: Topic;
};

export const courses: Course[] = [
	{
		topic: 'Программирование',
		title: 'Курс Python для начинающих',
		href: '/c/kurs-python-dlia-nacinaiushhix-kray',
		image: 'python',
		text: 'Данный курс подходит для тех, кто хочет первый раз познакомиться с программированием на языке Python, просто для развлечения или для будущего применения в работе. Практика является основой любого обучения, особенно в программировании, поэтому данный курс будет содержать большое количество задач для отработки полученных знаний. Данный курс не требует никаких специальных знаний, максимум базовое понимание математики и умение обращаться с компьютером. Для всего остального и был создан данный курс'
	},
	{
		topic: 'Языки',
		title: 'Курс сербского языка с нуля',
		href: '/c/kurs-serbskogo-iazyka-s-nulia-9hnb',
		image: 'serbian-zero',
		text: 'Этот курс создан для тех, кто хочет начать говорить по-сербски уверенно, спокойно и без перегруза сложной грамматикой с первых уроков. Мы будем двигаться шаг за шагом: от алфавита и базовых фраз к повседневному общению, пониманию речи и самостоятельному использованию языка в реальных ситуациях. Вас ждёт практический подход: только нужные темы, живые выражения, полезная лексика и понятные объяснения. Каждая тема поможет вам ориентироваться в жизни, путешествиях, работе и общении в сербоязычной среде'
	},
	{
		topic: 'Языки',
		title: 'Курс. Английский язык для подростков (по мультисериалу Over the Garden)',
		href: '/c/kurs-angliiskii-iazyk-dlia-podrostkov-po-multiserialu-over-the-garden-ny5c',
		image: 'english-teens',
		text: 'Данный курс рассчитан на детей, подростков и взрослых с уровнем языка от А1+/А2. В курсе вы найдете задания для развития навыков аудирования, пополнения словарного запаса (различной сложности) и повторения грамматики на A1-A2. В качестве основы для курса взят авторский анимационный мини-сериал Патрика МакХейла, создателя "Время приключений" [Advanture Time] и Гравити Фолз [Gravity Falls]'
	},
	{
		title: 'Профессиональное самоопределение и поиск работы в эмиграции',
		href: '/c/professionalnoe-samoopredelenie-i-poisk-raboty-v-emigracii-pfzq',
		image: 'career',
		text: 'Курс ориентирован на взрослых людей: эмигрантов, уехавших из России за последние несколько лет и сейчас проживающих в Сербии. Многие из этих людей в эмиграции не могут устроиться работать по профессии, которой они владели в России и им нужно придумать себе новый род занятий. Другие ищут работу по профессии, не могут найти, не понимают, в чем проблема, как правильно составить резюме для поиска работы на международном рынке, почему это занимает столько времени'
	},
	{
		topic: 'Языки',
		title: 'Сербский А1',
		href: '/c/serbskii-a1',
		image: 'serbian-a1',
		text: 'Живёте в Сербии? Начните говорить по-сербски! В магазине, кафе или на встрече с соседями хочется понимать больше и отвечать увереннее? Курс «Сербский язык А1» для тех, кто начинает с нуля. Учимся знакомиться, рассказывать о себе, задавать вопросы и понимать простые фразы в повседневном общении. Начните с небольших диалогов, чтобы сербский постепенно стал частью вашей жизни'
	},
	{
		topic: 'Творчество',
		title: 'Основы создания музыки',
		href: '/c/osnovy-sozdaniia-muzyki-fs9c',
		image: 'music',
		text: 'Научитесь создавать музыку: от первой идеи до готового трека. Разберём основы композиции: ритм, мелодию, гармонию и структуру песни. Освоим запись, аранжировку и обработку звука в REAPER, а также создание музыкальных идей в Suno. На практике соберём собственную композицию и подготовим её к публикации. Курс для начинающих, знание нот не требуется'
	},
	{
		title: 'Как общаться с ИИ эффективно',
		href: '/c/kak-obshhatsia-s-ii-effektivno-ordf',
		image: 'ai-ru',
		text: 'Курс для тех, кто хочет получать от ИИ результаты, а не шаблонные ответы. Вы научитесь формулировать запросы по структуре «роль, задача, контекст, формат», создавать личный мастер-промпт и вести с ИИ диалог, а не задавать одиночные вопросы. Примеры и шаблоны взяты из реальной жизни: поиск работы, переквалификация и обучение, сложные письма и тексты, личные решения. Отдельный модуль посвящён безопасности: галлюцинации, конфиденциальность данных и критическое мышление. В конце вы собираете личную библиотеку промптов, а продвинутый модуль показывает, как настроить ИИ-инструменты под себя. Для курса не нужна техническая подготовка. Каждый модуль включает методологию, шпаргалку и рабочую тетрадь'
	},
	{
		title: 'Kako efikasno komunicirati sa VI',
		href: '/c/kako-efikasno-komunicirati-sa-vi-isxo',
		image: 'ai-sr',
		text: 'Kurs za sve koji žele da od VI dobijaju rezultate, a ne šablonske odgovore. Naučićete da formulišete upite po strukturi „uloga, zadatak, kontekst, format“, da napravite lični master-prompt i da vodite dijalog sa VI umesto da postavljate pojedinačna pitanja. Primeri i šabloni su iz stvarnog života: traženje posla, prekvalifikacija i učenje, složena pisma i tekstovi, lične odluke. Poseban modul posvećen je bezbednosti: halucinacije, poverljivost podataka i kritičko razmišljanje. Na kraju sastavljate ličnu biblioteku promptova, a napredni modul pokazuje kako da VI-alate podesite po sebi. Za kurs nije potrebno tehničko predznanje. Svaki modul sadrži metodologiju, brzi vodič i radnu svesku'
	}
];

const covers = import.meta.glob<Picture>('/src/lib/assets/courses/*.{png,jpg}', {
	eager: true,
	query: { enhanced: true, w: '1200;800;560;112' },
	import: 'default'
});

export const cover = (name: string) =>
	Object.entries(covers).find(([path]) => path.includes(`/${name}.`))?.[1];

export const inTopic = (course: Course, topic: TopicFilter) =>
	topic === 'Все' || course.topic === topic;
