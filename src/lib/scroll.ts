import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { accentAt } from './poseMeta';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

/**
 * Scroll state lives outside React: the WebGL stage and the GSAP timelines read it every
 * frame, and putting it in component state would re-render the page at 60 fps.
 */
export const scrollState = { pose: 0, velocity: 0, progress: 0 };

export const motionEnabled = () => document.documentElement.classList.contains('motion');

type Section = { el: HTMLElement; poses: number[] };
let sections: Section[] = [];
let lenis: Lenis | null = null;

/** Sections declare which 3D poses they play through with `data-poses="2,3,4"`. */
export function collectSections() {
  sections = Array.from(document.querySelectorAll<HTMLElement>('[data-poses]')).map((el) => ({
    el,
    poses: (el.dataset.poses || '0').split(',').map(Number),
  }));
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
// Hold each pose for a moment, then travel to the next one.
const plateau = (t: number) => smooth(clamp01((t - 0.2) / 0.6));

function computePose() {
  const vh = window.innerHeight;
  let pose = sections.length ? sections[0].poses[0] : 0;
  for (let i = 0; i < sections.length; i++) {
    const { el, poses } = sections[i];
    const rect = el.getBoundingClientRect();
    if (rect.top > vh) break;
    if (rect.top > 0) {
      // Section is scrolling in: blend from the previous section's last pose.
      const from = i > 0 ? sections[i - 1].poses[sections[i - 1].poses.length - 1] : poses[0];
      pose = from + (poses[0] - from) * smooth(1 - rect.top / vh);
    } else {
      const segments = poses.length - 1;
      if (segments === 0) {
        pose = poses[0];
      } else {
        const p = clamp01(-rect.top / Math.max(1, rect.height - vh)) * segments;
        const k = Math.min(segments - 1, Math.floor(p));
        pose = poses[k] + (poses[k + 1] - poses[k]) * plateau(p - k);
      }
    }
  }
  return pose;
}

const accent = [0, 0, 0];
let lastAccent = '';
let lastScrolled = false;

function tick() {
  const root = document.documentElement;
  const y = window.scrollY;
  const max = Math.max(1, root.scrollHeight - window.innerHeight);
  scrollState.progress = clamp01(y / max);
  scrollState.velocity = lenis ? lenis.velocity : 0;
  if (motionEnabled()) scrollState.pose = computePose();

  accentAt(scrollState.pose, accent);
  const css = `${Math.round(accent[0] * 255)} ${Math.round(accent[1] * 255)} ${Math.round(accent[2] * 255)}`;
  if (css !== lastAccent) {
    lastAccent = css;
    root.style.setProperty('--accent', css);
  }
  const scrolled = y > 24;
  if (scrolled !== lastScrolled) {
    lastScrolled = scrolled;
    root.classList.toggle('scrolled', scrolled);
  }
  const bar = document.getElementById('progress');
  if (bar) bar.style.transform = `scaleX(${scrollState.progress})`;
}

/** Starts smooth scrolling and the per-frame scroll bookkeeping. Returns a cleanup. */
export function initScroll() {
  if (motionEnabled()) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
  }
  const onTick = (time: number) => {
    lenis?.raf(time * 1000);
    tick();
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(onTick);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToId(id: string) {
  const el = id === 'top' ? document.body : document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(id === 'top' ? 0 : el, { duration: 1.4 });
  else if (id === 'top') window.scrollTo({ top: 0 });
  else el.scrollIntoView();
}
