# AGENTS.md — Reglas de revisión de código

Portfolio personal one page. Stack: Astro + CSS con variables.

## Stack

- Framework: Astro (componentes `.astro` únicamente — sin React, Vue ni Svelte)
- Estilos: bloques `<style>` por componente con las variables de `src/styles/global.css` (`--bg`, `--ink`, `--soft`, `--line`, `--accent`, `--highlight`, `--text-*`). Tailwind no está instalado
- Sin TypeScript complejo: el proyecto es estático, mantener simplicidad
- Diseño mobile-first

## Reglas generales

- El sitio es bilingüe: todo texto visible va en inglés y español (`src/i18n/ui.ts` o `src/data/profile.ts`). El español es de México, con tuteo y sin voseo
- No usar componentes de frameworks JS (React, Vue, etc.) salvo que sea estrictamente necesario y esté justificado
- No agregar dependencias innecesarias
- No CSS inline
- Los estilos globales van solo en `src/styles/global.css`

## Estructura de componentes

- Un componente por archivo `.astro`
- Props tipadas con TypeScript en el frontmatter cuando corresponda
- Componentes pequeños y enfocados — una responsabilidad por componente

## Accesibilidad

- Imágenes deben tener `alt` descriptivo
- Links deben tener texto significativo (no "click aquí")
- Estructura semántica correcta: `<header>`, `<main>`, `<section>`, `<footer>`

## Excepciones documentadas

- `Icon.astro` pasa `--size` con `style` inline, porque el tamaño llega como prop.
- `.wrapper`, `.section`, `.soft`, `.links` y `.facts` son clases compartidas definidas en `global.css`.
- `MainHead.astro` usa un script inline para aplicar el tema antes del primer render.

## Lo que NO debe existir

- Código comentado sin razón
- Lógica de negocio en componentes de presentación
- `console.log` en producción
- Colores escritos a mano en componentes: usar las variables de `global.css`
