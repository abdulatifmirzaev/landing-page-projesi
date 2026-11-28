import { useRef, type CSSProperties, type MouseEvent } from 'react';
import { useGSAP } from '@gsap/react';
import { CONTACT } from '../config/contact';
import { useI18n } from '../i18n/context';
import { gsap, motionEnabled, scrollToId } from '../lib/scroll';

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const { t, lang } = useI18n();
  const f = t.footer;

  useGSAP(
    () => {
      if (!motionEnabled()) return;
      gsap.from('[data-word]', {
        yPercent: 45,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'bottom bottom', scrub: 0.4 },
      });
    },
    { scope: root },
  );

  const link = 'transition-colors duration-300 hover:text-ink';
  const toTop = (e: MouseEvent) => {
    e.preventDefault();
    scrollToId('top');
  };

  return (
    <footer ref={root} data-poses="10" className="relative overflow-hidden pt-20">
      <div className="shell flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-lg font-semibold">{f.tagline}</p>
          <a
            href={CONTACT.agencyUrl[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-2 inline-block text-sm text-soft ${link}`}
          >
            {f.product}
          </a>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-soft">
          <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className={link}>
            WhatsApp
          </a>
          <a href={`mailto:${CONTACT.email}`} className={link}>
            {CONTACT.email}
          </a>
          <a href={CONTACT.upworkUrl} target="_blank" rel="noopener noreferrer" className={link}>
            Upwork
          </a>
          <a href="#top" onClick={toTop} className={link}>
            {f.top}
          </a>
        </div>
      </div>

      <svg data-word aria-hidden="true" viewBox="0 0 1000 232" className="mt-10 block w-full select-none">
        <defs>
          <linearGradient id="wordmark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'rgb(var(--accent))' } as CSSProperties} />
            <stop offset="1" style={{ stopColor: 'rgb(var(--accent))', stopOpacity: 0.1 } as CSSProperties} />
          </linearGradient>
        </defs>
        <text
          x="500"
          y="214"
          textAnchor="middle"
          textLength="976"
          lengthAdjust="spacingAndGlyphs"
          fontSize="290"
          fontWeight="700"
          fill="url(#wordmark)"
        >
          DOCAI
        </text>
      </svg>

      <div className="border-t border-line">
        <div className="shell flex justify-between py-5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-soft">
          <span>{f.rights}</span>
          <span>{f.city}</span>
        </div>
      </div>
    </footer>
  );
}
