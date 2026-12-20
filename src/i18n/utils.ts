import { defaultLang, ui, type Lang, type UiKey } from './ui';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function getLangFromUrl(url: URL): Lang {
	const [, lang] = url.pathname.slice(base.length).split('/');
	return lang && lang in ui ? (lang as Lang) : defaultLang;
}

export function useTranslations(lang: Lang) {
	return (key: UiKey): string => ui[lang][key];
}

/** Home URL for a language, including the GitHub Pages base path. */
export function getHomeUrl(lang: Lang): string {
	return lang === defaultLang ? `${base}/` : `${base}/${lang}/`;
}
