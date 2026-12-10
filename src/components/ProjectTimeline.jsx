import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

import Photo from './Photo';
import TypewriterText from './TypewriterText';
import StaggerReveal from './StaggerReveal';
import { scrollPage } from '../utils/scroll';
import { clientLogoFor, projects } from '../data/content';

// Vertical scroll per pixel of horizontal travel. Below 1 the page needs
// less scrolling than the track is wide, which keeps the section compact.
const SCROLL_RATIO = 0.62;

// Chronological order by supplied contract start date, oldest first.
const ordered = [...projects].sort((a, b) => a.start.localeCompare(b.start) || a.no - b.no);

const asDate = value => new Date(`${value}T00:00:00`);

// A concise display title derived from the official one. The full official
// title stays in the shared data and on the Projects page.
function shortTitle(title) {
  const firstClause = title.split(/\s+di\s+|\s+bagi\s+|\s+untuk\s+|\s+ke\s+dalam\s+/i)[0].replace(/[.;:,]+$/, '');
  const source = firstClause.length >= 28 ? firstClause : title;
  if (source.length <= 78) return source;
  const cut = source.slice(0, 78);
  const space = cut.lastIndexOf(' ');
  return `${cut.slice(0, space > 40 ? space : 78).replace(/[.,;:\s]+$/, '')}\u2026`;
}

const dateLabel = value => asDate(value).toLocaleDateString('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric',
});

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const sync = () => setMatches(mql.matches);
    sync();
    mql.addEventListener('change', sync);
    return () => mql.removeEventListener('change', sync);
  }, [query]);
  return matches;
}

export default function ProjectTimeline() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const scrollDriven = isDesktop && !reducedMotion;

  const wrapRef = useRef(null);
  const stickyRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  // Timeline geometry, kept in a ref so scroll handling never triggers a render.
  const geo = useRef({ top: 0, travel: 0, span: 0, pitch: 0 });

  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!wrap || !track || !viewport) return;

    if (!scrollDriven) {
      wrap.style.removeProperty('height');
      track.style.removeProperty('transform');
      if (progressRef.current) progressRef.current.style.removeProperty('--tl-progress');
      geo.current = { top: 0, travel: 0, span: 0, pitch: 0 };
      return;
    }

    const travel = Math.max(0, Math.round(track.scrollWidth - viewport.clientWidth));
    geo.current.travel = travel;
    // Vertical distance the pin lasts; damped so the page stays compact.
    geo.current.span = Math.round(travel * SCROLL_RATIO);
    geo.current.top = wrap.getBoundingClientRect().top + window.scrollY;
    // One card pitch in pixels of vertical scroll (translate is 1:1 here).
    const first = track.querySelector('.timeline-item');
    geo.current.pitch = first ? Math.round(first.getBoundingClientRect().width + 20) : 320;

    // The sticky window is one viewport plus the damped scroll span, so the
    // page resumes normal scrolling the moment the track reaches its end.
    const nextHeight = `${Math.round(window.innerHeight + geo.current.span)}px`;
    if (wrap.style.height !== nextHeight) wrap.style.height = nextHeight;
  }, [scrollDriven]);

  const paint = useCallback(() => {
    if (!scrollDriven) return;
    const { top, travel, span } = geo.current;
    if (!travel || !span) return;
    const progress = Math.min(1, Math.max(0, (window.scrollY - top) / span));
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-(progress * travel).toFixed(2)}px,0,0)`;
    }
    if (progressRef.current) {
      progressRef.current.style.setProperty('--tl-progress', progress.toFixed(4));
    }
  }, [scrollDriven]);

  useLayoutEffect(() => {
    measure();
    paint();
  }, [measure, paint]);

  useEffect(() => {
    if (!scrollDriven) {
      measure();
      return undefined;
    }
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; paint(); });
    };
    const onResize = () => { measure(); paint(); };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    // Deliberately observe the viewport, not the track: the track's own size
    // changes when we set the wrap height, which would loop resize -> measure
    // -> resize indefinitely and starve the main thread.
    let lastWidth = window.innerWidth;
    const observer = 'ResizeObserver' in window ? new ResizeObserver(entries => {
      const width = entries[0]?.contentRect?.width ?? 0;
      if (Math.abs(width - lastWidth) < 2) return;
      lastWidth = width;
      onResize();
    }) : null;
    if (observer && viewportRef.current) observer.observe(viewportRef.current);

    measure();
    paint();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [scrollDriven, measure, paint]);

  const step = useCallback(direction => {
    const { pitch } = geo.current;
    if (!scrollDriven) {
      viewportRef.current?.scrollBy({ left: direction * (pitch || 300), behavior: reducedMotion ? 'instant' : 'smooth' });
      return;
    }
    const verticalStep = (pitch || 300) * SCROLL_RATIO;
    scrollPage(window.scrollY + direction * verticalStep);
  }, [reducedMotion, scrollDriven]);

  // Year markers appear where the start year changes.
  const items = useMemo(() => ordered.map((project, index) => {
    const year = project.start.slice(0, 4);
    const previousYear = index > 0 ? ordered[index - 1].start.slice(0, 4) : null;
    return { project, year, showYear: year !== previousYear };
  }), []);

  return (
    <section className="timeline-section" aria-labelledby="timeline-heading">
      <div className="section shell timeline-head">
        <div>
          <p className="eyebrow">Our project journey</p>
          <TypewriterText id="timeline-heading">Recent projects</TypewriterText>
          <StaggerReveal as="p" className="timeline-intro" fade>
            A timeline of our experience and project milestones.
          </StaggerReveal>
        </div>
        <div className="timeline-controls">
          <Link className="button" to="/projects">
            View all projects <ArrowUpRight size={17} />
          </Link>
          <div className="timeline-arrows">
            <button
              type="button"
              className="timeline-arrow"
              onClick={() => step(-1)}
              aria-label="Previous projects"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="timeline-arrow"
              onClick={() => step(1)}
              aria-label="Next projects"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        className={scrollDriven ? 'timeline-scroll' : 'timeline-scroll is-native'}
        ref={wrapRef}
      >
        <div className="timeline-sticky" ref={stickyRef}>
          <div
            className="timeline-viewport"
            ref={viewportRef}
            tabIndex={0}
            role="group"
            aria-label="Project timeline, 13 records from 2022 to 2025"
          >
            <div className="timeline-track" ref={trackRef}>
              <StaggerReveal as="ol" className="timeline-list">
                {items.map(({ project, year, showYear }) => {
                  const logo = clientLogoFor(project.agency);
                  return (
                    <li className="timeline-item" key={project.no}>
                      <span
                        className={showYear ? 'timeline-year' : 'timeline-year is-repeat'}
                        aria-hidden={showYear ? undefined : 'true'}
                      >
                        {showYear ? year : '\u00b7'}
                      </span>
                      <span className="timeline-dot" aria-hidden="true" />
                      <span className="timeline-stem" aria-hidden="true" />
                      <article className="timeline-card">
                        <div className="timeline-card-top">
                          {logo
                            ? <Photo className="timeline-logo" src={logo.src} alt={logo.alt} width={96} height={44}
                                fallback={project.agency.slice(0, 2)} />
                            : <span className="timeline-logo-fallback" aria-hidden="true">{project.agency.slice(0, 2)}</span>}
                          <span className="timeline-agency">{project.agency}</span>
                        </div>
                        <span className="timeline-category">{project.category}</span>
                        <h3 className="timeline-title">{shortTitle(project.title)}</h3>
                        <dl className="timeline-dates">
                          <div><dt>Start</dt><dd>{dateLabel(project.start)}</dd></div>
                          <div><dt>End</dt><dd>{dateLabel(project.end)}</dd></div>
                        </dl>
                      </article>
                    </li>
                  );
                })}
              </StaggerReveal>
            </div>
          </div>

          <div className="timeline-progress" ref={progressRef} aria-hidden="true">
            <span className="timeline-progress-bar" />
          </div>
        </div>
      </div>
    </section>
  );
}
