import { useRef, type CSSProperties } from 'react';
import { useI18n } from '../i18n/context';
import { useEnter, useSteps } from '../lib/useSteps';

export default function Problem() {
  const root = useRef<HTMLElement>(null);
  const { t } = useI18n();
  const items = t.problem.items;
  useEnter(root);
  useSteps(root, items.length);

  return (
    <section ref={root} data-poses="1" className="scene" style={{ '--scene-h': '300vh' } as CSSProperties}>
      <div className="scene-pin scrim-center">
        <div className="shell relative flex h-full flex-col items-center justify-center text-center">
          <p className="kicker" data-enter>
            {t.problem.kicker}
          </p>
          <div className="stack mt-8 w-full">
            {items.map((item, k) => (
              <div key={item.title} data-step={k} className="flex flex-col items-center">
                <h2 className="display max-w-[17ch]">{item.title}</h2>
                <p className="lede mt-6">{item.note}</p>
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="motion-only mt-12 flex gap-6">
            {items.map((item, k) => (
              <span key={item.title} data-mark={k} className="cap-mark font-mono text-xs">
                0{k + 1}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
