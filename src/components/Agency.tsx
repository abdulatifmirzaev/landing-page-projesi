import { useRef, type CSSProperties } from 'react';
import { useGSAP } from '@gsap/react';
import { CONTACT } from '../config/contact';
import { useI18n } from '../i18n/context';
import { gsap, motionEnabled } from '../lib/scroll';
import { useEnter } from '../lib/useSteps';
import Arrow from './Arrow';

export default function Agency() {
  const root = useRef<HTMLElement>(null);
  const { t, lang } = useI18n();
  const a = t.agency;
  useEnter(root);

  useGSAP(
    () => {
      if (!motionEnabled()) return;
      gsap.from('[data-row]', {
        autoAlpha: 0,
        x: -36,
        filter: 'blur(8px)',
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 20%', end: 'center center', scrub: 0.4 },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="agency"
      data-poses="8,8"
      className="scene"
      style={{ '--scene-h': '220vh' } as CSSProperties}
    >
      <div className="scene-pin scrim-left">
        <div className="shell relative flex h-full flex-col justify-start pt-24 lg:justify-center lg:pt-0">
          <p className="kicker" data-enter>
            {a.kicker}
          </p>
          <h2 className="display-sm mt-5 lg:max-w-[52vw]" data-enter>
            {a.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="lede mt-6" data-enter>
            {a.text}
          </p>
          <div className="mt-6 max-w-xl sm:mt-8">
            <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-soft" data-row>
              {a.servicesLabel}
            </p>
            <ul className="mt-3 border-t border-line">
              {a.services.map((service, k) => (
                <li
                  key={service}
                  data-row
                  className="flex items-center justify-between gap-4 border-b border-line py-3 text-[0.98rem] font-medium sm:py-3.5 sm:text-[1.02rem]"
                >
                  <span>{service}</span>
                  <span aria-hidden="true" className="font-mono text-xs text-accent">
                    0{k + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 sm:mt-7 sm:gap-3" data-row>
            <a href={CONTACT.agencyUrl[lang]} target="_blank" rel="noopener noreferrer" className="btn btn-ghost group max-sm:!px-4 max-sm:!py-2.5 max-sm:!text-sm">
              {a.site}
              <Arrow up />
              <span className="sr-only">{a.newTab}</span>
            </a>
            <a href={CONTACT.upworkUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost group max-sm:!px-4 max-sm:!py-2.5 max-sm:!text-sm">
              {a.upwork}
              <Arrow up />
              <span className="sr-only">{a.newTab}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
