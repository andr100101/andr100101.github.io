import { useEffect, useState } from 'react';

export default function TypedSurname() {
  const [typing, setTyping] = useState({ text: '', done: false });

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animationTimer;
    let idleTimer;
    let text = '';
    let idle = false;
    let lastActivity = Date.now();
    const show = (done = false) => setTyping({ text, done });
    const schedule = (callback, delay) => { animationTimer = setTimeout(callback, delay); };

    function type(target, complete) {
      if (text.length < target.length) {
        text = target.slice(0, text.length + 1);
        show();
        schedule(() => type(target, complete), 150);
      } else complete();
    }
    function erase(complete) {
      if (text.length) {
        text = text.slice(0, -1);
        show();
        schedule(() => erase(complete), 75);
      } else complete();
    }
    function cycle() {
      type('LUIS', () => schedule(() => {
        text = 'LUI';
        show();
        schedule(() => type('LUIZ REIS', () => {
          show(true);
          schedule(() => erase(cycle), 15000);
        }), 220);
      }, 450));
    }
    function start() {
      clearTimeout(animationTimer);
      if (media.matches) {
        text = idle ? 'Lindo' : 'LUIZ REIS';
        show(true);
      } else if (idle) {
        erase(() => type('Lindo', () => show(true)));
      } else erase(cycle);
    }
    function checkIdle() {
      const remaining = 300000 - (Date.now() - lastActivity);
      if (remaining > 0) idleTimer = setTimeout(checkIdle, remaining);
      else { idle = true; start(); }
    }
    function activity() {
      lastActivity = Date.now();
      if (idle) {
        idle = false;
        start();
        clearTimeout(idleTimer);
        idleTimer = setTimeout(checkIdle, 300000);
      }
    }
    const events = ['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart'];
    events.forEach(event => window.addEventListener(event, activity, { passive: true }));
    media.addEventListener('change', start);
    start();
    idleTimer = setTimeout(checkIdle, 300000);
    return () => {
      clearTimeout(animationTimer);
      clearTimeout(idleTimer);
      events.forEach(event => window.removeEventListener(event, activity));
      media.removeEventListener('change', start);
    };
  }, []);

  return (
    <span className="typed-surname" aria-hidden="true">
      <span className="typed-surname-reserve">LUIZ REIS<span className="name-period">.</span></span>
      <span className="typed-surname-live">{typing.text}{typing.done && <span className="name-period">.</span>}<span className="typing-caret" /></span>
    </span>
  );
}
