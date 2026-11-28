import { useRef, type CSSProperties } from 'react';
import { useI18n } from '../i18n/context';
import { useEnter, useSteps } from '../lib/useSteps';

export default function Process() {
  const root = useRef<HTMLElement>(null);
  const { t } = useI18n();
  const steps = t.process.steps;
  useEnter(root);
  useSteps(root, steps.length);

  return (
    <section
      ref={root}
      id="process"
      data-poses="2,2,3,4,5,5"
      className="scene"
      style={{ '--scene-h': '460vh' } as CSSProperties}
    >
      <div className="scene-pin scrim-left">
        <div className="shell relative flex h-full flex-col justify-start pt-24 lg:justify-center lg:pb-[20vh] lg:pt-0">
          <div data-enter>
            <p className="kicker">{t.process.kicker}</p>
            <h2 className="display-sm mt-5 max-w-[22ch]">{t.process.heading}</h2>
          </div>
          <ol className="stack mt-8 max-w-xl lg:mt-12">
            {steps.map((step, k) => (
              <li key={step.title} data-step={k}>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
                  {t.process.step} {k + 1} / {steps.length}
                </p>
                <h3 className="display mt-3">{step.title}</h3>
                <p className="lede mt-5">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div aria-hidden="true" className="motion-only pointer-events-none absolute inset-x-0 bottom-6 lg:bottom-9">
          <div className="shell flex gap-[2.2vw]">
            {steps.map((step, k) => (
              <span key={step.title} data-mark={k} className="numeral">
                {k + 1}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
