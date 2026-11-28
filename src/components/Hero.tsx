import { useRef, type CSSProperties } from 'react';
import { useGSAP } from '@gsap/react';
import { CONTACT } from '../config/contact';
import { useI18n } from '../i18n/context';
import { gsap, motionEnabled, scrollToId } from '../lib/scroll';
import Arrow from './Arrow';
import Words from './Words';

// blue, orange, green: one per status toast
const TOAST_COLORS = ['47 107 255', '240 106 18', '12 156 121'];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { t } = useI18n();

  useGSAP(
    () => {
      if (!motionEnabled()) return;
      gsap.from('.w', {
        autoAlpha: 0,
        yPercent: 70,
        rotate: 4,
        filter: 'blur(10px)',
        duration: 1,
        ease: 'back.out(1.5)',
        stagger: 0.07,
        delay: 0.1,
      });
      gsap.from('[data-rise]', { autoAlpha: 0, y: 24, duration: 0.9, ease: 'power2.out', stagger: 0.1, delay: 0.55 });
      gsap.to('[data-out]', {
        autoAlpha: 0,
        y: -90,
        filter: 'blur(10px)',
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 0.6}`,
          scrub: 0.3,
        },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      data-poses="0"
      className="scene"
      style={{ '--scene-h': '150vh' } as CSSProperties}
    >
      <div className="scene-pin scrim-left">
        <div data-out className="shell relative flex h-full flex-col justify-start pt-28 lg:justify-center lg:pt-0">
          <div data-rise>
            <p className="kicker">{t.hero.kicker}</p>
          </div>
          <h1 className="display mt-6 lg:max-w-[52vw]">
            {t.hero.title.map((line, i) => (
              <span key={line} className={`block ${i === 1 ? 'text-accent' : ''}`}>
                <Words text={line} />
              </span>
            ))}
          </h1>
          <p className="lede mt-6" data-rise>
            {t.hero.sub}
          </p>
          <div className="mt-8 flex flex-wrap gap-3" data-rise>
            <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary group">
              {t.hero.primary}
              <Arrow up />
            </a>
            <a
              href="#process"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('process');
              }}
              className="btn btn-ghost group"
            >
              {t.hero.secondary}
              <Arrow />
            </a>
          </div>
        </div>

        {/* What the line is doing right now, as it would show up for the team. */}
        <div
          aria-hidden="true"
          data-out
          className="motion-only pointer-events-none absolute bottom-[9vh] right-[4vw] hidden flex-col items-end gap-3 lg:flex"
        >
          {t.hero.toasts.map((label, i) => (
            <div key={label} className="toast" style={{ '--i': i, '--c': TOAST_COLORS[i] } as CSSProperties}>
              <i>✓</i>
              {label}
            </div>
          ))}
        </div>

        <div className="motion-only pointer-events-none absolute inset-x-0 bottom-7 hidden lg:block" data-out>
          <div className="shell flex items-center gap-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-soft">
            <span className="inline-block h-8 w-0.5 rounded bg-gradient-to-b from-transparent to-accent" />
            {t.hero.scroll}
          </div>
        </div>
      </div>
    </section>
  );
}
