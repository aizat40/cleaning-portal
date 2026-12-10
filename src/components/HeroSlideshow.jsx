import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router';
import { company } from '../data/content';
import { heroSlides } from '../data/heroSlides';
import { MOTION, PREFERS_REDUCED_MOTION } from '../utils/animationConfig';
import { useCarousel } from '../utils/carousel';
import CarouselArrows from './CarouselArrows';
import Photo from './Photo';
import TypewriterText from './TypewriterText';

const count = heroSlides.length;
const duration = MOTION.hero.durationMs;
const number = index => String(index + 1).padStart(2, '0');

export default function HeroSlideshow() {
  const ref = useRef(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [resumeWhileHovered, setResumeWhileHovered] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia(PREFERS_REDUCED_MOTION).matches);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);
  const [loadedSlides, setLoadedSlides] = useState(() => new Set([0]));
  const { index, select, step, input } = useCarousel(count, () => setPaused(true));

  useEffect(() => {
    const media = matchMedia(PREFERS_REDUCED_MOTION);
    const syncMotion = () => setReduced(media.matches);
    const syncVisibility = () => setTabVisible(!document.hidden);
    media.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    const observer = globalThis.IntersectionObserver && new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    }, { threshold: 0.12 });
    observer?.observe(ref.current);
    return () => {
      observer?.disconnect();
      media.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  useEffect(() => {
    const preload = () => setLoadedSlides(current => new Set([...current, index, (index + 1) % count]));
    // Give the visible image and its text priority over the next frame.
    const idle = window.requestIdleCallback;
    if (idle) {
      const request = idle(preload, { timeout: 1200 });
      return () => window.cancelIdleCallback(request);
    }
    const frame = requestAnimationFrame(preload);
    return () => cancelAnimationFrame(frame);
  }, [index]);

  const playing = !paused && (!hovered || resumeWhileHovered) && !reduced && visible && tabVisible;
  function togglePlayback() {
    setResumeWhileHovered(paused);
    setPaused(!paused);
  }

  return (
    <section
      {...input}
      className="hero-slideshow carousel"
      ref={ref}
      aria-label="AIMR services and company overview"
      aria-roledescription="carousel"
      data-playing={playing || undefined}
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={() => {
        setHovered(false);
        setResumeWhileHovered(false);
      }}
      onFocus={event => {
        if (!event.currentTarget.contains(event.relatedTarget) && !event.target.closest('.hero-playback')) setPaused(true);
      }}
    >
      <div className="hero-frames" aria-hidden="true">
        {heroSlides.map((slide, position) => (
          <div className={`hero-frame ${position === index ? 'is-active' : ''}`} key={slide.title}>
            {(position === index || loadedSlides.has(position)) && (
              <Photo src={slide.image} alt="" width={slide.width} height={slide.height}
                className="hero-frame-image" loading="eager" priority={position === 0 ? 'high' : 'low'}
                style={{ '--image-position': slide.position }} />
            )}
          </div>
        ))}
      </div>
      <div className="shell hero-slideshow-inner">
        <p className="eyebrow">{company.name}</p>
        <div className="hero-slides" aria-live={playing ? 'off' : 'polite'}>
          {heroSlides.map((slide, position) => {
            const active = position === index;
            return (
              <div className={`hero-slide ${active ? 'is-active' : ''}`} key={slide.title}
                role="group" aria-roledescription="slide" aria-label={`${position + 1} of ${count}`}
                aria-hidden={!active || undefined} inert={!active || undefined}>
                {active ? <TypewriterText as="h1" key={slide.title}>{slide.title}</TypewriterText>
                  : <h1>{slide.title}</h1>}
                <p className="hero-copy">{slide.description}</p>
                <div className="hero-actions">
                  <Link className="button" to={position === 2 ? '/services#ict-services' : '/services'}>
                    {slide.cta} <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                  <Link className="hero-link" to="/projects">View our projects</Link>
                </div>
              </div>
            );
          })}
        </div>
        <div className="hero-controls">
          <div className="hero-pagination">
            <div className="carousel-count" aria-hidden="true"><strong>{number(index)}</strong><span>/ {number(count - 1)}</span></div>
            <div className="hero-indicators" data-carousel-navigation="" role="group" aria-label="Choose a hero slide">
              {heroSlides.map((slide, position) => (
                <button type="button" key={slide.title} aria-label={`Slide ${position + 1}: ${slide.title}`}
                  aria-current={position === index ? 'true' : undefined} onClick={() => select(position)} />
              ))}
            </div>
          </div>
          <div className="hero-tools">
            {!reduced && (
              <button className="carousel-arrow hero-playback" type="button"
                aria-label={paused ? 'Resume hero slideshow' : 'Pause hero slideshow'} onClick={togglePlayback}>
                {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
              </button>
            )}
            <CarouselArrows label="hero slide" step={step} />
          </div>
        </div>
        <div className="hero-progress" aria-hidden="true">
          {!reduced && <span key={index} style={{ '--slide-time': `${duration}ms`, animationPlayState: playing ? 'running' : 'paused' }}
            onAnimationEnd={() => { if (playing) step(1, false); }} />}
        </div>
        <div className="hero-slideshow-meta">
          <span>Established {company.established} · Kuala Lumpur, Malaysia</span>
          <span>{heroSlides[index].caption}</span>
        </div>
      </div>
    </section>
  );
}
