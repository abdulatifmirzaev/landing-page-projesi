import { useRef, type CSSProperties, type ReactNode } from 'react';
import { useI18n } from '../i18n/context';
import { useEnter } from '../lib/useSteps';

// One colour per department: warehouse, purchasing, production, accounting.
const COLORS = ['240 106 18', '47 107 255', '109 77 255', '12 156 121'];

const i = (n: number) => ({ '--i': n }) as CSSProperties;

/** Racks filling up. */
function Shelves() {
  return (
    <div className="grid grid-cols-6 gap-1.5">
      {Array.from({ length: 18 }, (_, n) => (
        <span key={n} className="ill-box" style={i((n * 7) % 18)} />
      ))}
    </div>
  );
}

/** Order, delivery note and invoice linking up into one match. */
function Match({ labels }: { labels: string[] }) {
  return (
    <div className="flex items-center">
      {labels.map((label, n) => (
        <div key={label} className="flex items-center">
          {n > 0 ? <span className="ill-link" style={i(n)} /> : null}
          <span className="ill-pill">{label}</span>
        </div>
      ))}
      <span className="ill-check ml-2" style={i(3)}>
        ✓
      </span>
    </div>
  );
}

/** Work orders moving through the shift. */
function Bars() {
  return (
    <div className="w-3/5 space-y-3">
      {['92%', '64%', '78%'].map((w, n) => (
        <div key={w} className="ill-bar" style={{ '--w': w, '--i': n } as CSSProperties} />
      ))}
    </div>
  );
}

/** Ledger lines ticking themselves off. */
function Ledger() {
  return (
    <div className="w-3/5 space-y-2.5">
      {[0, 1, 2].map((n) => (
        <div key={n} className="flex items-center gap-3 rounded-lg bg-white px-3 py-2 shadow-sm">
          <span className="h-1.5 flex-1 rounded-full bg-ink/10" />
          <span className="h-1.5 w-8 rounded-full bg-ink/20" />
          <span className="ill-check" style={i(n)}>
            ✓
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Teams() {
  const root = useRef<HTMLElement>(null);
  const { t } = useI18n();
  const d = t.teams;
  useEnter(root);

  const art: ReactNode[] = [
    <Shelves key="a" />,
    <Match key="b" labels={d.items[1].chips} />,
    <Bars key="c" />,
    <Ledger key="d" />,
  ];

  return (
    <section ref={root} id="teams" data-poses="6" className="relative py-28 lg:py-40">
      <div className="shell">
        <div className="max-w-2xl" data-enter>
          <p className="kicker">{d.kicker}</p>
          <h2 className="display mt-6">{d.title}</h2>
          <p className="lede mt-6">{d.sub}</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {d.items.map((item, n) => (
            <article
              key={item.title}
              data-enter
              className="card group rounded-[1.75rem] p-5 transition-transform duration-500 hover:-translate-y-1.5 sm:p-6"
              style={{ '--c': COLORS[n] } as CSSProperties}
            >
              <div className="ill" aria-hidden="true">
                {art[n]}
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-soft">{item.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {item.chips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{ color: `rgb(${COLORS[n]})`, background: `rgb(${COLORS[n]} / 0.1)` }}
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
