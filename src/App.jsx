import { useEffect, useRef, useState } from 'react';
import { benefits, profile, projects, technologyColors } from './content.js';
import { useProjectTilt, useProximityPulse } from './usePointerEffects.js';
import Terminal from './Terminal.jsx';
import JavaLoveButton from './JavaLoveButton.jsx';
import TypedSurname from './TypedSurname.jsx';
import SocialLinks from './SocialLinks.jsx';
import useScrollHighlight, { useEndOfPageScale } from './useScrollHighlight.js';

function RoleIcon({ type }) {
  if (type === 'unespar') {
    return <img src="/assets/unespar.svg" alt="" width="25" height="25" aria-hidden="true" />;
  }
  if (type === 'computer') {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="2" y="3" width="20" height="14" /><path d="M12 17v4M7 21h10" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => <rect key={angle} x="10.5" y="1" width="3" height="4" fill="currentColor" transform={`rotate(${angle} 12 12)`} />)}
    <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>;
}

function Hero() {
  const buttonRef = useRef(null);
  const nameRef = useRef(null);
  const nameClicks = useRef(0);
  const [terminalOpen, setTerminalOpen] = useState(false);
  useProximityPulse(buttonRef);

  function handleNameClick() {
    nameClicks.current += 1;
    if (nameClicks.current === 5) {
      nameClicks.current = 0;
      setTerminalOpen(true);
    }
  }

  function closeTerminal() {
    setTerminalOpen(false);
    requestAnimationFrame(() => nameRef.current?.focus({ preventScroll: true }));
  }
  return (
    <section className="hero page-width" id="inicio" aria-labelledby="name">
      <div className="hero-layout">
        <div className="hero-content">
          <h1 id="name" aria-label={profile.name}><span><button type="button" className="name-trigger" ref={nameRef} onClick={handleNameClick} aria-haspopup="dialog" aria-label="André — cinco cliques abrem o terminal">ANDRÉ</button></span><TypedSurname /></h1>
          <div className="about">
            <ul className="role-list" aria-label="Atuações profissionais e formação">
              {profile.roles.map((role) => <li className="role-item" key={role.title}>
                <span className="role-icon"><RoleIcon type={role.icon} /></span>
                <div>
                  <strong>{role.title}</strong><p>{role.detail}</p>
                </div>
              </li>)}
            </ul>
            {profile.description.split('\n\n').map((paragraph) => <p className="about-detail" key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="hero-actions">
          <a className="project-button" href="#projetos" ref={buttonRef}>
            <span className="button-pulse" aria-hidden="true" />
            Conheça meus projetos
          </a>
          <SocialLinks />
          </div>
        </div>
      </div>
      <div className="technologies" aria-label="Tecnologias">
        <div className="technology-list">
          {profile.technologies.length > 0
            ? profile.technologies.map((technology) => {
              const style = { '--tech-color': technologyColors[technology]?.background || 'var(--accent)', '--tech-ink': technologyColors[technology]?.foreground || 'var(--paper)' };
              return technology === 'Java'
                ? <JavaLoveButton key={technology} style={style} />
                : <span className="technology-chip" key={technology} style={style}>{technology}</span>;
            })
            : <span className="technology-placeholder">[Adicionar suas tecnologias]</span>}
        </div>
      </div>
      {terminalOpen && <Terminal onClose={closeTerminal} />}
    </section>
  );
}

function ProjectCard({ project }) {
  const { surfaceRef, onPointerMove, onPointerLeave } = useProjectTilt();
  const scrollFrameRef = useRef(null);
  const scrollImageRef = useRef(null);
  const [scrollStyle, setScrollStyle] = useState(null);

  // Measure the full-page image and the card frame, so the image scrolls from header to footer.
  function startScroll() {
    const frame = scrollFrameRef.current;
    const image = scrollImageRef.current;
    if (!frame || !image) return;
    function apply() {
      if (!image.naturalWidth) return;
      const frameHeight = frame.clientHeight;
      const imageHeight = image.clientWidth * (image.naturalHeight / image.naturalWidth);
      const shift = Math.min(0, Math.round(frameHeight - imageHeight));
      if (!shift) return;
      setScrollStyle({
        '--scroll-shift': `${shift}px`,
        '--scroll-duration': `${Math.max(3, Math.abs(shift) / 280).toFixed(1)}s`,
      });
    }
    if (image.complete && image.naturalWidth) apply();
    else image.addEventListener('load', apply, { once: true });
  }

  function stopScroll() {
    setScrollStyle(null);
  }

  return (
    <article className="project" id={project.id} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <a
        className="project-preview"
        ref={surfaceRef}
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir ${project.title} em nova aba`}
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') startScroll(); }}
        onPointerLeave={(event) => { stopScroll(); onPointerLeave(event); }}
      >
        <div className="project-image">
          <div className={`project-scroll${scrollStyle ? ' is-scrolling' : ''}`} ref={scrollFrameRef} style={scrollStyle || undefined}>
            <img ref={scrollImageRef} src={project.image} alt={project.imageAlt} loading="lazy" />
          </div>
        </div>
        <div className="project-domain">{project.domain}</div>
      </a>
      <div className="project-description">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <a className="visit-link" href={project.url} target="_blank" rel="noopener noreferrer">Visitar site<span className="sr-only"> — abre em nova aba</span></a>
      </div>
    </article>
  );
}

function Projects() {
  const markerRef = useScrollHighlight();
  return (
    <section className="projects page-width" id="projetos" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title"><span className="scroll-marker" ref={markerRef}>DESTAQUE<span className="marker-ink" aria-hidden="true">DESTAQUE</span></span> SEU<br /> COMÉRCIO <span>NA INTERNET.</span></h2>
        <p>Sites para conectar negócios às pessoas.</p>
      </div>
      <div className="project-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
    </section>
  );
}

function Possibilities() {
  const inflateRef = useScrollHighlight();
  return (
    <section className="possibilities" id="possibilidades" aria-labelledby="possibilities-title">
      <div className="page-width">
        <div className="section-heading">
          <h2 id="possibilities-title">O QUE UM SITE<br /> PODE <span className="inflate-word" ref={inflateRef}>FAZER?</span></h2>
          <p>Informação fácil de encontrar.<br /> Menos obstáculos até o contato.</p>
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <article className="benefit" key={benefit.title.join(' ')}>
              <h3>{benefit.title[0]}<br /> {benefit.title[1]}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const titleRef = useRef(null);
  const questionRef = useEndOfPageScale();
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    if (!('IntersectionObserver' in window)) {
      setTitleVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTitleVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(title);
    return () => observer.disconnect();
  }, []);
  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappMessage)}`;
  return (
    <section className="contact page-width" aria-labelledby="contact-title">
      <div className="contact-layout">
        <h2 id="contact-title" ref={titleRef} className={`contact-title-reveal${titleVisible ? ' is-visible' : ''}`}>VAMOS<br /> <span>COMEÇAR<span className="contact-question" ref={questionRef}>?</span></span></h2>
        <div>
          <p>Tem um projeto em mente?</p>
          <div className="contact-actions">
            <a className="contact-action whatsapp" id="whatsapp-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="contact-action email" id="email-link" href={`mailto:${profile.email}`}>E-mail</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#inicio">Pular para o conteúdo</a>
      <main><Hero /><Projects /><Possibilities /><Contact /></main>
      <footer className="page-width"><span>{profile.name.toLocaleUpperCase('pt-BR')}</span><a href="#inicio">Voltar ao início</a></footer>
    </>
  );
}
