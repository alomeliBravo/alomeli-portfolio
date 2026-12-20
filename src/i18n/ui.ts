export const defaultLang = 'en' as const;

export const ui = {
	en: {
		'meta.title': 'Angel Lomelí | Java Backend Developer',
		'meta.description':
			'Java backend developer working with Spring Boot. Experience, projects and contact.',

		'nav.label': 'Main',
		'nav.switchLang': 'Español',
		'nav.toggleTheme': 'Switch between light and dark theme',

		'intro.role': 'Java backend developer at',
		'copy.label': 'Copy email',
		'copy.done': 'Copied',
		'copy.error': 'Select it to copy',

		'about.title': 'About',
		'about.p1':
			'Backend developer with around 1.5 years of experience building web systems. Today I work with Java and Spring Boot, and I have a full stack background with NestJS and Angular. I focus on building systems that fit what the client needs, putting code quality first.',
		'about.p2':
			"I was the main backend developer of a loan management system, a freelance project built from scratch, from architecture design to technology decisions. I'm now learning microservices and CI/CD, and I want to keep growing into roles with greater responsibility.",

		'experience.title': 'Experience',
		'experience.at': 'at',
		'projects.title': 'Projects',

		'stack.title': 'Stack',
		'stack.data': 'Data',
		'stack.tools': 'Tools',

		'education.title': 'Education',
		'education.degree': 'Information Technology Engineering',
		'education.courses': 'Courses',
		'education.languages': 'Languages',
		'education.languages.value': 'Native Spanish, B2 English',
		'education.course.solid': 'SOLID and Clean Code',

		'footer.invite': 'Want to talk about backend, architecture or a project? Write to me.',

		'notFound.title': 'Page not found',
		'notFound.message': "This page doesn't exist.",
		'notFound.back': 'Back to home',
	},
	es: {
		'meta.title': 'Angel Lomelí | Desarrollador Backend Java',
		'meta.description':
			'Desarrollador backend Java con Spring Boot. Experiencia, proyectos y contacto.',

		'nav.label': 'Principal',
		'nav.switchLang': 'English',
		'nav.toggleTheme': 'Cambiar entre tema claro y oscuro',

		'intro.role': 'Desarrollador backend Java en',
		'copy.label': 'Copiar correo',
		'copy.done': 'Copiado',
		'copy.error': 'Selecciónalo para copiar',

		'about.title': 'Sobre mí',
		'about.p1':
			'Desarrollador backend con alrededor de 1.5 años de experiencia construyendo sistemas web. Hoy trabajo con Java y Spring Boot, y tengo trayectoria full stack con NestJS y Angular. Me enfoco en construir sistemas ajustados a lo que el cliente necesita, priorizando la calidad del código.',
		'about.p2':
			'Fui el desarrollador backend principal de un sistema de gestión de préstamos, un proyecto freelance hecho desde cero, desde el diseño de la arquitectura hasta la elección de tecnologías. Ahora estoy aprendiendo microservicios y CI/CD, y quiero seguir creciendo hacia roles de mayor responsabilidad.',

		'experience.title': 'Experiencia',
		'experience.at': 'en',
		'projects.title': 'Proyectos',

		'stack.title': 'Stack',
		'stack.data': 'Datos',
		'stack.tools': 'Herramientas',

		'education.title': 'Formación',
		'education.degree': 'Ingeniería en Tecnologías de la Información',
		'education.courses': 'Cursos',
		'education.languages': 'Idiomas',
		'education.languages.value': 'Español nativo, inglés B2',
		'education.course.solid': 'SOLID y Clean Code',

		'footer.invite': '¿Quieres hablar de backend, arquitectura o un proyecto? Escríbeme.',

		'notFound.title': 'Página no encontrada',
		'notFound.message': 'Esta página no existe.',
		'notFound.back': 'Volver al inicio',
	},
} as const;

export type Lang = keyof typeof ui;
export type UiKey = keyof typeof ui.en;
