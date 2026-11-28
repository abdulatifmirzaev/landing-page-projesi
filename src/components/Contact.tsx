import { useRef, useState } from 'react';
import { CONTACT } from '../config/contact';
import { useI18n } from '../i18n/context';
import { useEnter } from '../lib/useSteps';
import Arrow from './Arrow';

const CARD = 'card group flex min-h-[13rem] flex-col justify-between rounded-3xl p-6 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1.5 hover:border-accent/60';
const LABEL = 'font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-soft';

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const { t } = useI18n();
  const c = t.contact;
  const [copied, setCopied] = useState(false);
  useEnter(root);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the mailto link next to the button still works.
    }
  };

  return (
    <section ref={root} id="contact" data-poses="9" className="relative py-28 lg:py-44">
      <div className="shell">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="kicker" data-enter>
            {c.kicker}
          </p>
          <h2 className="display mt-6" data-enter>
            {c.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="lede mt-7" data-enter>
            {c.sub}
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3" data-enter>
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${CARD} !border-transparent !bg-accent text-white !shadow-[0_30px_60px_-24px_rgb(var(--accent)/0.85)]`}
          >
            <span className={`${LABEL} !text-white/80`}>{c.whatsapp.label}</span>
            <span>
              <span className="block break-all text-xl font-semibold sm:text-2xl">@{CONTACT.whatsappUser}</span>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white">
                {c.whatsapp.action}
                <Arrow up />
              </span>
            </span>
          </a>

          <div className={CARD}>
            <span className={LABEL}>{c.email.label}</span>
            <span>
              <a href={`mailto:${CONTACT.email}`} className="block break-all text-xl font-semibold hover:text-accent sm:text-2xl">
                {CONTACT.email}
              </a>
              <span className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 text-accent">
                  {c.email.action}
                  <Arrow up />
                </a>
                <button type="button" onClick={copy} className="text-soft underline-offset-4 hover:text-ink hover:underline">
                  <span aria-live="polite">{copied ? c.email.copied : c.email.copy}</span>
                </button>
              </span>
            </span>
          </div>

          <a href={CONTACT.upworkUrl} target="_blank" rel="noopener noreferrer" className={CARD}>
            <span className={LABEL}>{c.upwork.label}</span>
            <span>
              <span className="block text-xl font-semibold sm:text-2xl">{c.upwork.value}</span>
              <span className="mt-3 inline-flex items-center gap-2 text-sm text-accent">
                {c.upwork.action}
                <Arrow up />
              </span>
            </span>
          </a>
        </div>

        <div className="mx-auto mt-28 max-w-3xl">
          <h3 className="display-sm">{t.faq.title}</h3>
          <div className="mt-8 border-t border-line">
            {t.faq.items.map((item) => (
              <details key={item.q} className="group/faq border-b border-line">
                <summary className="flex items-center justify-between gap-6 py-5 text-[1.08rem] font-medium">
                  {item.q}
                  <span aria-hidden="true" className="plus text-2xl font-light text-accent">
                    +
                  </span>
                </summary>
                <p className="lede pb-6 !max-w-none">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
