import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export const contact = {
	email: 'alomelibravo@gmail.com',
	github: 'https://github.com/alomeliBravo',
	linkedin: 'https://www.linkedin.com/in/angel-daniel-lomelí-bravo-3a5648327/',
};

export interface Job {
	company: string;
	role: Localized;
	period: Localized;
	summary: Localized;
}

/** Most recent first: the first entry is shown as the current job. */
export const jobs: Job[] = [
	{
		company: 'Capgemini Engineering',
		role: { en: 'Java Backend Developer', es: 'Desarrollador Backend Java' },
		period: { en: 'May 2026 – Present', es: 'May 2026 – Actualidad' },
		summary: {
			en: 'Backend development with Java and Spring Boot.',
			es: 'Desarrollo backend con Java y Spring Boot.',
		},
	},
	{
		company: 'Locmex',
		role: { en: 'Full Stack Developer', es: 'Desarrollador Full Stack' },
		period: { en: 'Jan – Mar 2026', es: 'Ene – Mar 2026' },
		summary: {
			en: 'Web applications, from backend to frontend, and improvement of legacy systems.',
			es: 'Aplicaciones web, del backend al frontend, y mejora de sistemas legacy.',
		},
	},
	{
		company: 'TechnoReady Foundation',
		role: { en: 'Backend Intern', es: 'Becario Backend' },
		period: { en: 'Sep – Dec 2025', es: 'Sep – Dic 2025' },
		summary: {
			en: 'REST APIs with Java and Node.js. Automated tests with JUnit, MockMvc and Cucumber.',
			es: 'APIs REST con Java y Node.js. Pruebas automatizadas con JUnit, MockMvc y Cucumber.',
		},
	},
	{
		company: 'Grupo STI',
		role: { en: 'IT Intern', es: 'Becario de TI' },
		period: { en: 'Nov 2024 – Jan 2025', es: 'Nov 2024 – Ene 2025' },
		summary: {
			en: 'Databases with PostgreSQL and Supabase, and a legacy JavaScript system.',
			es: 'Bases de datos con PostgreSQL y Supabase, y un sistema legacy en JavaScript.',
		},
	},
];

export interface Project {
	name: Localized;
	summary: Localized;
	tech: string;
	repo?: string;
	context?: Localized;
	note?: Localized;
}

export const projects: Project[] = [
	{
		name: { en: 'Loan management system', es: 'Sistema de gestión de préstamos' },
		context: { en: 'Freelance, Jan – Apr 2026', es: 'Freelance, ene – abr 2026' },
		summary: {
			en: 'It replaced the paper and Excel a client used to run all their loans. I was the main backend developer. Hexagonal architecture let us swap the ORM mid-development without breaking business logic.',
			es: 'Reemplazó el papel y Excel con los que un cliente llevaba todos sus préstamos. Fui el desarrollador backend principal. La arquitectura hexagonal nos permitió cambiar el ORM en pleno desarrollo sin romper la lógica de negocio.',
		},
		tech: 'NestJS, PostgreSQL, Redis, Docker, AWS S3',
		note: { en: 'Private repository.', es: 'Repositorio privado.' },
	},
	{
		name: { en: 'Orders API', es: 'API de órdenes' },
		repo: 'https://github.com/alomeliBravo/orders-api',
		summary: {
			en: 'Customers, items and orders, with integration tests and a global exception handler that returns consistent errors.',
			es: 'Clientes, artículos y órdenes, con pruebas de integración y un manejador global de excepciones que devuelve errores consistentes.',
		},
		tech: 'Java 17, Spring Boot, PostgreSQL, JUnit, MockMvc',
	},
	{
		name: { en: 'Auctions API', es: 'API de subastas' },
		repo: 'https://github.com/alomeliBravo/auctions-api',
		summary: {
			en: 'Clients subscribe to an item and receive price updates in real time.',
			es: 'Los clientes se suscriben a un artículo y reciben los cambios de precio en tiempo real.',
		},
		tech: 'Java 17, Spark Java, WebSockets, JDBI',
	},
	{
		name: { en: 'Restaurant API', es: 'API de restaurantes' },
		repo: 'https://github.com/alomeliBravo/restaurant-api',
		summary: {
			en: 'CRUD with pagination and validation, plus indexes for filters, text search and geospatial data.',
			es: 'CRUD con paginación y validación, e índices para filtros, búsqueda de texto y datos geoespaciales.',
		},
		tech: 'Node.js, Express, MongoDB',
	},
];
