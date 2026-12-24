import { useEffect, useRef } from 'react';

// Grows an element up to 1.3x as the page scrolls from the contact section to the bottom.
export function useEndOfPageScale() {
  const scaleRef = useRef(null);

  useEffect(() => {
    const element = scaleRef.current;
    if (!element) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function update() {
      frame = 0;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const anchor = element.closest('section') || element;
      const top = anchor.getBoundingClientRect().top + window.scrollY;
      const start = Math.max(0, top - window.innerHeight * 0.9);
      const distance = maxScroll - start;
      const progress = media.matches ? 1 : Math.max(0, Math.min(1, distance > 0 ? (window.scrollY - start) / distance : 1));
      element.style.setProperty('--question-scale', String(1 + progress * 0.3));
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

  return scaleRef;
}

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
