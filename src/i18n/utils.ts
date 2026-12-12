import { ui, defaultLang, type Lang } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang === 'en' || lang === 'id') return lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function getLocalizedPath(pathname: string, targetLang: Lang): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'en' || parts[0] === 'id') {
    parts[0] = targetLang;
    return '/' + parts.join('/') + (pathname.endsWith('/') && parts.length > 0 ? '/' : '');
  }
  return `/${targetLang}${pathname.startsWith('/') ? pathname : '/' + pathname}`;
}
