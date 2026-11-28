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
      <div className="scene-pin scrim-left">
        <div className="shell relative flex h-full flex-col justify-start pt-24 lg:justify-center lg:pt-0">
          <div data-enter>
            <p className="kicker">{t.problem.kicker}</p>
          </div>
          <div className="stack mt-7 max-w-2xl">
            {items.map((item, k) => (
              <div key={item.title} data-step={k}>
                <h2 className="display max-w-[14ch]">{item.title}</h2>
                <p className="lede mt-6">{item.note}</p>
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="motion-only mt-10 flex gap-6">
            {items.map((item, k) => (
              <span key={item.title} data-mark={k} className="cap-mark font-mono text-xs font-medium">
                0{k + 1}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
