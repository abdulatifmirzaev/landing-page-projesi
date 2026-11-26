import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { I18nContext, langFromPath, pathForLang, type Lang } from './context';
import { tr } from './tr';
import { en } from './en';

const DICTS = { tr, en };

export default function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(langFromPath);

  const setLang = useCallback((next: Lang) => {
    window.history.pushState(null, '', pathForLang(next) + window.location.hash);
    setLangState(next);
  }, []);

  useEffect(() => {
    const onPop = () => setLangState(langFromPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const t = DICTS[lang];
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang]);

  const value = useMemo(() => ({ lang, t: DICTS[lang], setLang }), [lang, setLang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
