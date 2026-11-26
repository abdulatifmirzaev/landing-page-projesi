import { createContext, useContext } from 'react';
import type { Dict } from './tr';

export type Lang = 'tr' | 'en';

export type I18n = { lang: Lang; t: Dict; setLang: (lang: Lang) => void };

export const I18nContext = createContext<I18n | null>(null);

export function useI18n(): I18n {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n must be used inside LangProvider');
  return value;
}

/** Turkish lives at `/`, English at `/en`. */
export const langFromPath = (): Lang => (/\/en\/?$/.test(window.location.pathname) ? 'en' : 'tr');
export const pathForLang = (lang: Lang) => (lang === 'en' ? '/en' : '/');
