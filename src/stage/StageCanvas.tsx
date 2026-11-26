import { useEffect, useRef } from 'react';
import { Stage } from './Stage';

/** The persistent WebGL layer behind the page. Loaded lazily; the page works without it. */
export default function StageCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    let stage: Stage | undefined;
    try {
      stage = new Stage(ref.current);
    } catch {
      // No WebGL: the CSS gradient on <body> stays as the backdrop.
      ref.current.style.display = 'none';
    }
    return () => stage?.dispose();
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="stage-canvas fixed inset-0 z-0 h-full w-full" />;
}
