import { useEffect, useRef } from 'react';

export default function useScrollHighlight() {
  const markerRef = useRef(null);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function update() {
      frame = 0;
      // Fill from left to right as the word travels from the bottom toward the middle.
      const height = window.innerHeight;
      const top = marker.getBoundingClientRect().top;
      const progress = media.matches ? 1 : Math.max(0, Math.min(1, (height * 0.9 - top) / (height * 0.4)));
      marker.style.setProperty('--highlight-progress', String(progress));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    media.addEventListener('change', schedule);
    document.fonts.ready.then(schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      media.removeEventListener('change', schedule);
    };
  }, []);

  return markerRef;
}
