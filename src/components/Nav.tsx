import type { MouseEvent } from 'react';
import { CONTACT } from '../config/contact';
import { useI18n } from '../i18n/context';
import { pathForLang } from '../i18n/context';
import { scrollToId } from '../lib/scroll';

export default function Nav() {
  const { t, lang, setLang } = useI18n();
  const other = lang === 'tr' ? 'en' : 'tr';
  const links: [string, string][] = [
    ['process', t.nav.process],
    ['teams', t.nav.teams],
    ['demo', t.nav.demo],
    ['agency', t.nav.agency],
    ['contact', t.nav.contact],
  ];
  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <header className="nav-bar fixed inset-x-0 top-0 z-50">
      <div id="progress" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent" />
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" onClick={go('top')} aria-label={t.nav.home} className="flex items-baseline gap-3">
          <span className="text-xl font-bold tracking-tight">
            Doc<span className="text-accent">AI</span>
          </span>
          <span className="hidden whitespace-nowrap font-mono text-[0.64rem] uppercase tracking-[0.14em] text-soft sm:inline lg:hidden xl:inline">
            {t.nav.by}
          </span>
        </a>
        <nav aria-label="DocAI" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={go(id)}
              className="whitespace-nowrap text-sm font-medium text-soft transition-colors duration-300 hover:text-ink"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={pathForLang(other)}
            hrefLang={other}
            aria-label={t.nav.switchTo}
            onClick={(e) => {
              e.preventDefault();
              setLang(other);
            }}
            className="rounded-full bg-white px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-ink shadow-[0_0_0_1px_rgb(15_35_71/0.1)] transition-shadow duration-300 hover:shadow-[0_0_0_1.5px_rgb(var(--accent))]"
          >
            {other}
          </a>
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary !px-4 !py-2 !text-sm"
          >
            {t.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
