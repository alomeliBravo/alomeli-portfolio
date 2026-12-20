// @ts-check
import { defineConfig } from 'astro/config';

const base = '/alomeli-portfolio';

// https://astro.build/config
export default defineConfig({
	site: 'https://alomeliBravo.github.io',
	base,
	i18n: {
		defaultLocale: 'en',
		locales: ['en', 'es'],
		routing: {
			prefixDefaultLocale: false,
		},
	},
	// Pages of the previous multi-page site, kept so old links still work.
	redirects: {
		'/about': `${base}/`,
		'/work': `${base}/#projects`,
		'/es/about': `${base}/es/`,
		'/es/work': `${base}/es/#projects`,
	},
});
