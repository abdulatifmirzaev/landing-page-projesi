import { useRef, type CSSProperties } from 'react';
import { useI18n } from '../i18n/context';
import { useEnter, useSteps } from '../lib/useSteps';

export default function Capabilities() {
  const root = useRef<HTMLElement>(null);
  const { t } = useI18n();
  const items = t.caps.items;
  useEnter(root);
  useSteps(root, items.length);

  return (
    <section
      ref={root}
      id="capabilities"
      data-poses="6,6,7,8,9,9"
      className="scene"
      style={{ '--scene-h': '460vh' } as CSSProperties}
    >
      <div className="scene-pin scrim-left">
        <div className="shell relative flex h-full flex-col justify-start pt-24 lg:justify-center lg:pt-0">
          <div data-enter>
            <p className="kicker">{t.caps.kicker}</p>
            <h2 className="display-sm mt-4">{t.caps.heading}</h2>
          </div>
          <div className="stack mt-8 max-w-xl lg:mt-12">
            {items.map((item, k) => (
              <div key={item.title} data-step={k}>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                  0{k + 1} / 0{items.length}
                </p>
                <h3 className="display mt-3">{item.title}</h3>
                <p className="lede mt-5">{item.text}</p>
              </div>
            ))}
          </div>
          <ul aria-hidden="true" className="motion-only mt-12 hidden space-y-2.5 lg:block" data-enter>
            {items.map((item, k) => (
              <li key={item.title} data-mark={k} className="cap-mark text-sm">
                {item.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
