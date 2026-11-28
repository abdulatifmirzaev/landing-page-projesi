import type { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, motionEnabled } from './scroll';

/**
 * Scrubs a sticky scene through `count` steps. Elements marked `data-step="k"` are shown
 * only during step k (swapped with a blur transition); elements marked `data-mark="k"`
 * get the `is-active` class while step k is current.
 *
 * Step k changes to k+1 at progress (k + 1.5) / (count + 1), which lines up with a
 * section declaring `data-poses` as [first, first, ..., last, last].
 */
export function useSteps(root: RefObject<HTMLElement | null>, count: number) {
  useGSAP(
    () => {
      const el = root.current;
      if (!el || !motionEnabled()) return;
      const q = gsap.utils.selector(el);
      const marks = q('[data-mark]') as HTMLElement[];
      const swapAt = (k: number) => (k + 1.5) / (count + 1);
      let active = -1;
      const setActive = (progress: number) => {
        let step = 0;
        for (let k = 0; k < count - 1; k++) if (progress >= swapAt(k)) step = k + 1;
        if (step === active) return;
        active = step;
        marks.forEach((m) => m.classList.toggle('is-active', Number(m.dataset.mark) === step));
      };

      for (let k = 1; k < count; k++) gsap.set(q(`[data-step="${k}"]`), { autoAlpha: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
          onUpdate: (self) => setActive(self.progress),
          // A page opened part-way down never gets an update, so sync on refresh too.
          onRefresh: (self) => setActive(self.progress),
        },
      });
      const d = 0.045;
      for (let k = 0; k < count - 1; k++) {
        const at = swapAt(k);
        tl.to(
          q(`[data-step="${k}"]`),
          { autoAlpha: 0, y: -32, filter: 'blur(14px)', duration: d, ease: 'power2.in' },
          at - d,
        ).fromTo(
          q(`[data-step="${k + 1}"]`),
          { autoAlpha: 0, y: 32, filter: 'blur(14px)' },
          { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: d, ease: 'power2.out' },
          at - d * 0.25,
        );
      }
      tl.set({}, {}, 1); // pad the timeline so scroll progress maps 1:1 onto it
      setActive(tl.scrollTrigger?.progress ?? 0);
    },
    { scope: root, dependencies: [count] },
  );
}

/** Fades a scene's fixed parts in as it scrolls into view. */
export function useEnter(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current;
      if (!el || !motionEnabled()) return;
      const items = gsap.utils.selector(el)('[data-enter]');
      if (!items.length) return;
      gsap.from(items, {
        autoAlpha: 0,
        y: 48,
        filter: 'blur(10px)',
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 75%', end: 'top 15%', scrub: 0.4 },
      });
    },
    { scope: root },
  );
}
