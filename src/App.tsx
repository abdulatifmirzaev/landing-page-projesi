import { lazy, Suspense, useEffect } from 'react';
import LangProvider from './i18n/LangProvider';
import { useI18n } from './i18n/context';
import { collectSections, initScroll, ScrollTrigger } from './lib/scroll';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Process from './components/Process';
import Capabilities from './components/Capabilities';
import Demo from './components/Demo';
import Agency from './components/Agency';
import Contact from './components/Contact';
import Footer from './components/Footer';

// three.js is only needed for the backdrop, so it stays out of the first paint.
const StageCanvas = lazy(() => import('./stage/StageCanvas'));

function Page() {
  const { lang, t } = useI18n();

  useEffect(() => initScroll(), []);

  // Text length changes with the language and once web fonts arrive, so re-measure.
  useEffect(() => {
    let alive = true;
    const measure = () => {
      if (!alive) return;
      collectSections();
      ScrollTrigger.refresh();
    };
    measure();
    document.fonts?.ready.then(measure);
    return () => {
      alive = false;
    };
  }, [lang]);

  return (
    <>
      <a href="#main" className="skip-link">
        {t.nav.skip}
      </a>
      <Suspense fallback={null}>
        <StageCanvas />
      </Suspense>
      <div className="grain" aria-hidden="true" />
      <Nav />
      {/* Keyed by language so every scroll timeline is rebuilt against the new text. */}
      <div key={lang} className="relative z-10">
        <main id="main">
          <Hero />
          <Problem />
          <Process />
          <Capabilities />
          <Demo />
          <Agency />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
