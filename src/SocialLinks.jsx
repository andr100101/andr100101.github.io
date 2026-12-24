import { useEffect, useRef, useState } from 'react';
import { profile } from './content.js';

function SocialIcon({ name }) {
  const common = { viewBox: '0 0 24 24', width: 20, height: 20, 'aria-hidden': true };
  if (name === 'Instagram') return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>;
  if (name === 'Strava') return <svg {...common} fill="currentColor"><path d="m9 2 7 12h-4l-3-5-3 5H2zm7 20-5-8h3l2 3 2-3h4z" /></svg>;
  if (name === 'LinkedIn') return <svg {...common} fill="currentColor"><circle cx="5" cy="5" r="2" /><path d="M3 9h4v12H3zm6 0h4v1.6c1-1.5 2.1-2 3.7-2 3 0 4.3 1.8 4.3 5V21h-4v-6.3c0-1.8-.4-2.8-1.9-2.8S13 13 13 14.7V21H9z" /></svg>;
  return <svg {...common} fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.83c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" /></svg>;
}

export default function SocialLinks() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    function outside(event) { if (!rootRef.current?.contains(event.target)) setOpen(false); }
    function escape(event) {
      if (event.key === 'Escape') { setOpen(false); buttonRef.current?.focus(); }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  return <div className="social-dropdown" ref={rootRef} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <button className="social-toggle" ref={buttonRef} type="button" aria-expanded={open} aria-controls="social-links" onClick={() => setOpen(!open)}>
      Veja minhas redes <span aria-hidden="true">{open ? '−' : '+'}</span>
    </button>
    {open && <nav className="social-links" id="social-links" aria-label="Minhas redes sociais">
      {profile.socials.map(social => <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer"><SocialIcon name={social.name} /><span>{social.name}</span><span className="social-arrow" aria-hidden="true">↗</span></a>)}
    </nav>}
  </div>;
}
