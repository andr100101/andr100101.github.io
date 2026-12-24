import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export default function JavaLoveButton({ style }) {
  const [hearts, setHearts] = useState([]);
  const nextId = useRef(0);
  const timers = useRef(new Set());

  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    timers.current.clear();
  }, []);

  function celebrate(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const originX = bounds.left + bounds.width / 2;
    const originY = bounds.top + bounds.height / 2;
    const colors = ['#ED8B00', '#ff516b', '#00FF16'];
    const burst = Array.from({ length: reducedMotion ? 3 : 14 }, (_, index) => ({
      id: nextId.current++,
      x: Math.max(14, Math.min(window.innerWidth - 14, originX + (Math.random() - 0.5) * 50)),
      y: originY - Math.random() * 16,
      drift: (Math.random() - 0.5) * 230,
      rise: -(originY + 100),
      rotation: (Math.random() - 0.5) * 65,
      size: 17 + Math.random() * 17,
      duration: 2.2 + Math.random() * 1.2,
      delay: reducedMotion ? 0 : index * 0.025,
      color: colors[index % colors.length],
    }));
    setHearts((previous) => [...previous.slice(-56), ...burst]);
    const ids = new Set(burst.map((heart) => heart.id));
    const timer = setTimeout(() => {
      setHearts((previous) => previous.filter((heart) => !ids.has(heart.id)));
      timers.current.delete(timer);
    }, reducedMotion ? 900 : 4500);
    timers.current.add(timer);
  }

  return (
    <>
      <button type="button" className="technology-chip java-love-button" style={style} onClick={celebrate}>Java</button>
      {hearts.length > 0 && createPortal(
        <div className="java-hearts" aria-hidden="true">
          {hearts.map((heart) => <span className="java-heart" key={heart.id} style={{
            left: heart.x,
            top: heart.y,
            color: heart.color,
            fontSize: heart.size,
            '--heart-drift': `${heart.drift}px`,
            '--heart-rise': `${heart.rise}px`,
            '--heart-rotation': `${heart.rotation}deg`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }} onAnimationEnd={() => setHearts((previous) => previous.filter((item) => item.id !== heart.id))}>♥</span>)}
        </div>, document.body,
      )}
    </>
  );
}
