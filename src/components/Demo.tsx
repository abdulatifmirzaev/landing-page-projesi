import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { useI18n } from '../i18n/context';
import { motionEnabled } from '../lib/scroll';
import { useEnter } from '../lib/useSteps';
import Arrow from './Arrow';

// One colour per extracted field, shared by the highlight in the document and the row
// in the record so the eye can follow where each value came from.
const HITS = ['47 107 255', '109 77 255', '12 156 121', '240 106 18', '226 61 120'];

type Part = string | { f: number; text: string };

function parseLine(line: string): Part[] {
  const parts: Part[] = [];
  const re = /\[\[(\d)\|([^\]]+)\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push(line.slice(last, m.index));
    parts.push({ f: Number(m[1]), text: m[2] });
    last = re.lastIndex;
  }
  if (last < line.length) parts.push(line.slice(last));
  return parts;
}

export default function Demo() {
  const root = useRef<HTMLElement>(null);
  const { t } = useI18n();
  const d = t.demo;
  const [doc, setDoc] = useState(0);
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef(0);
  const played = useRef(false);
  const current = d.docs[doc];
  const total = current.fields.length;
  useEnter(root);

  const run = useCallback(() => {
    window.clearInterval(timer.current);
    if (!motionEnabled()) {
      setShown(total);
      setRunning(false);
      return;
    }
    let n = 0;
    setShown(0);
    setRunning(true);
    timer.current = window.setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= total) {
        window.clearInterval(timer.current);
        setRunning(false);
      }
    }, 520);
  }, [total]);

  useEffect(() => () => window.clearInterval(timer.current), []);

  // Play once, the first time the panel is actually on screen.
  useEffect(() => {
    const el = root.current;
    if (!el || played.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        played.current = true;
        io.disconnect();
        run();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [run]);

  const done = shown >= total && !running;
  const status = running ? d.status.running : done ? d.status.done : d.status.idle;

  return (
    <section ref={root} id="demo" data-poses="7" className="relative py-28 lg:py-40">
      <div className="shell">
        <div className="max-w-2xl" data-enter>
          <p className="kicker">{d.kicker}</p>
          <h2 className="display mt-6">{d.title}</h2>
          <p className="lede mt-6">{d.sub}</p>
        </div>

        <div className="card mt-12 rounded-[1.75rem] p-4 sm:p-6 lg:p-8" data-enter>
          <div role="tablist" aria-label={d.tabsLabel} className="flex flex-wrap gap-2">
            {d.docs.map((item, i) => (
              <button
                key={item.tab}
                type="button"
                role="tab"
                aria-selected={i === doc}
                onClick={() => {
                  setDoc(i);
                  run();
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  i === doc ? 'bg-accent text-white' : 'bg-ink/5 text-soft hover:text-ink'
                }`}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_auto_1fr] lg:items-stretch">
            <div className="panel relative overflow-hidden rounded-2xl p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-soft">{d.docLabel}</span>
                <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[0.68rem] text-soft shadow-[0_0_0_1px_rgb(15_35_71/0.1)]">
                  {current.kind}
                </span>
              </div>
              <div className="mt-5 space-y-2 font-mono text-[0.8rem] leading-relaxed text-soft sm:text-[0.86rem]">
                {current.lines.map((line, i) =>
                  line === '' ? (
                    <div key={i} className="h-2" />
                  ) : (
                    <p key={i} className="break-words">
                      {parseLine(line).map((part, j) =>
                        typeof part === 'string' ? (
                          part
                        ) : (
                          <span
                            key={j}
                            className={`doc-hit ${shown > part.f ? 'is-on' : ''}`}
                            style={{ '--hit': HITS[part.f % HITS.length] } as CSSProperties}
                          >
                            {part.text}
                          </span>
                        ),
                      )}
                    </p>
                  ),
                )}
              </div>
              {running ? <div aria-hidden="true" className="scanline top-0" /> : null}
            </div>

            <div className="flex items-center justify-center">
              <button type="button" onClick={run} disabled={running} className="btn btn-primary group disabled:opacity-60">
                {done ? d.again : d.run}
                <Arrow />
              </button>
            </div>

            <div className="min-h-[24rem] rounded-2xl border border-line bg-white p-5 shadow-[0_24px_50px_-30px_rgb(15_35_71/0.45)] sm:p-7" aria-live="polite">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-ink">{current.record}</span>
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[0.68rem] transition-colors duration-500 ${
                    done ? 'border-transparent bg-accent/10 text-accent' : 'border-line text-soft'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${done || running ? 'bg-accent' : 'bg-soft'}`} />
                  {status}
                </span>
              </div>
              {shown === 0 ? (
                <p className="mt-10 text-sm text-soft">{d.recordEmpty}</p>
              ) : (
                <dl className="mt-4">
                  {current.fields.slice(0, shown).map((field, i) => {
                    const last = i === total - 1;
                    return (
                      <div
                        key={field.label}
                        className="field-row flex items-baseline gap-3 border-b border-line py-3 last:border-b-0"
                      >
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 translate-y-[-1px] rounded-full"
                          style={{ background: last ? 'rgb(var(--accent))' : `rgb(${HITS[i % HITS.length]})` }}
                        />
                        <dt className="w-24 shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-soft sm:w-28">
                          {field.label}
                        </dt>
                        <dd className={`min-w-0 text-[0.95rem] font-medium ${last ? 'text-accent' : 'text-ink'}`}>
                          {field.value}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              )}
            </div>
          </div>
          <p className="mt-5 text-xs text-soft">{d.sample}</p>
        </div>
      </div>
    </section>
  );
}
