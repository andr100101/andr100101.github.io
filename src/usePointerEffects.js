import { useEffect, useRef } from 'react';

const pointerEffectsQuery = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export function useProximityPulse(buttonRef) {
  useEffect(() => {
    const button = buttonRef.current;
    const media = window.matchMedia(pointerEffectsQuery);
    let frame = 0;
    let pointer = null;

    function reset() {
      pointer = null;
      button.style.removeProperty('--pulse-duration');
      button.style.removeProperty('--pulse-opacity');
      button.style.removeProperty('--pulse-spread');
    }

    function update() {
      frame = 0;
      if (!media.matches || !pointer) return;
      const bounds = button.getBoundingClientRect();
      const dx = Math.max(bounds.left - pointer.x, 0, pointer.x - bounds.right);
      const dy = Math.max(bounds.top - pointer.y, 0, pointer.y - bounds.bottom);
      const proximity = Math.pow(Math.max(0, 1 - Math.hypot(dx, dy) / 300), 1.2);
      button.style.setProperty('--pulse-duration', `${1.6 - proximity * 1.18}s`);
      button.style.setProperty('--pulse-opacity', String(0.35 + proximity * 0.5));
      button.style.setProperty('--pulse-spread', `${8 + proximity * 18}px`);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function move(event) {
      if (!media.matches || event.pointerType !== 'mouse') return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    }

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('blur', reset);
    document.documentElement.addEventListener('pointerleave', reset);
    media.addEventListener('change', reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('blur', reset);
      document.documentElement.removeEventListener('pointerleave', reset);
      media.removeEventListener('change', reset);
    };
  }, [buttonRef]);
}

export function useProjectTilt() {
  const surfaceRef = useRef(null);
  const frame = useRef(0);

  useEffect(() => {
    const media = window.matchMedia(pointerEffectsQuery);
    function reset() {
      cancelAnimationFrame(frame.current);
      surfaceRef.current?.style.removeProperty('--tilt-x');
      surfaceRef.current?.style.removeProperty('--tilt-y');
    }
    media.addEventListener('change', reset);
    window.addEventListener('blur', reset);
    return () => {
      reset();
      media.removeEventListener('change', reset);
      window.removeEventListener('blur', reset);
    };
  }, []);

  function onPointerMove(event) {
    if (event.pointerType !== 'mouse' || !window.matchMedia(pointerEffectsQuery).matches) return;
    // Measure the stationary article, so the tilted surface cannot move its own hit area.
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1));
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      surfaceRef.current?.style.setProperty('--tilt-x', `${-y * 5}deg`);
      surfaceRef.current?.style.setProperty('--tilt-y', `${x * 7}deg`);
    });
  }

  function onPointerLeave() {
    cancelAnimationFrame(frame.current);
    surfaceRef.current?.style.removeProperty('--tilt-x');
    surfaceRef.current?.style.removeProperty('--tilt-y');
  }

  return { surfaceRef, onPointerMove, onPointerLeave };
}
