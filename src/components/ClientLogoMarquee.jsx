import { useEffect, useId, useState } from 'react';

import Photo from './Photo';
import TypewriterText from './TypewriterText';
import StaggerReveal from './StaggerReveal';
import { clients } from '../data/content';

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  return reduced;
}

export default function ClientLogoMarquee() {
  const reducedMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const headingId = useId();

  // animation-play-state pauses the transform in place, so resuming never jumps.
  const item = (client, duplicate) => (
    <li className="marquee-item" key={`${client.key}-${duplicate ? 'dup' : 'src'}`}>
      <Photo
        className="marquee-logo"
        src={client.src}
        alt={duplicate ? '' : client.alt}
        width={96}
        height={56}
        fallback={client.key.slice(0, 2)}
      />
    </li>
  );

  return (
    <section className="clients-marquee" aria-labelledby={headingId}>
      <p className="eyebrow">Our clients</p>
      <TypewriterText id={headingId}>Organisations We Serve</TypewriterText>
      <StaggerReveal as="p" className="marquee-intro" fade>Serving organisations across multiple sectors.</StaggerReveal>

      <div className={reducedMotion ? 'marquee-viewport is-static' : 'marquee-viewport'}>
        <div className={paused ? 'marquee-track is-paused' : 'marquee-track'}>
          <StaggerReveal as="ul" className="marquee-list">
            {clients.map(client => item(client, false))}
          </StaggerReveal>
          {!reducedMotion && (
            <StaggerReveal as="ul" className="marquee-list" aria-hidden="true">
              {clients.map(client => item(client, true))}
            </StaggerReveal>
          )}
        </div>
      </div>

      {!reducedMotion && (
        <button
          type="button"
          className="marquee-toggle"
          aria-pressed={paused}
          onClick={() => setPaused(value => !value)}
        >
          {paused ? 'Resume client logo animation' : 'Pause client logo animation'}
        </button>
      )}
    </section>
  );
}
