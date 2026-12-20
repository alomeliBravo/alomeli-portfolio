# CLAUDE.md

## Proyecto
Portfolio personal one page de Angel Lomelí, desarrollador backend Java.
Stack: Astro + CSS con variables (Tailwind no está instalado).

## Comandos
- `npm run dev` — servidor en localhost:4321
- `npm run build` — build de producción
- `npm run preview` — preview del build

## Secciones del sitio (una sola página)
1. Intro — nombre, puesto actual, email con botón de copiar, GitHub y LinkedIn
2. Sobre mí
3. Experiencia — línea de tiempo, el primer ítem es el trabajo actual
4. Proyectos
5. Stack
6. Formación

## Dónde se edita cada cosa
- Experiencia, proyectos y contacto: `src/data/profile.ts`
- Resto de los textos (EN y ES): `src/i18n/ui.ts`
- Colores y tipografía: `src/styles/global.css`

## Proyectos (en orden de importancia)
1. Sistema de gestión de préstamos (NestJS, PostgreSQL, Redis, Docker, AWS S3, arquitectura hexagonal) — proyecto freelance, repositorio privado, sin capturas ni diagramas
2. API de órdenes (Java, Spring Boot, JUnit, MockMVC, SOLID)
3. API de subastas (Java, Spark, WebSockets, Mustache)
4. API de restaurantes (Node.js, Express, MongoDB)

## Convenciones
- El sitio es bilingüe: inglés por defecto (`/`), español en `/es/`
- Español de México, con tuteo: sin voseo ni modismos argentinos en los textos del sitio
- Estilos: bloques `<style>` por componente con las variables de `global.css` (`--bg`, `--ink`, `--soft`, `--line`, `--accent`, `--highlight`, `--text-*`)
- Diseño de una columna de texto, sin imágenes, tarjetas, degradados ni logos
- Excepción justificada: `Icon.astro` usa `style` inline para pasar `--size` como CSS custom property, ya que el tamaño llega como prop.
- Componentes Astro (.astro), no React
- Mobile-first

## Skills (cargar ANTES de escribir código)

| Contexto | Skill |
|----------|-------|
| Cualquier componente .astro, página o estilo | `.claude/skills/astro-portfolio/SKILL.md` |
| Diseño visual, layouts, componentes UI | `.claude/skills/portfolio-design/SKILL.md` |
