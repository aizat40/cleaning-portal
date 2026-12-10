import { useEffect, useId, useRef } from 'react';
import { Building2, Check, Compass, Flag, Handshake, Layers3 } from 'lucide-react';
import { company } from '../data/content';
import { useCarousel } from '../utils/carousel';
import CompanyLogo from './CompanyLogo';
import CarouselArrows from './CarouselArrows';
import TypewriterText from './TypewriterText';
import '../styles/orbital.css';

const statements = [
  { label: 'Vision', title: 'Our vision', copy: company.vision, Icon: Compass },
  { label: 'Mission', title: 'Our mission', copy: company.mission, Icon: Flag },
  { label: 'Core values', title: 'Our core values', copy: company.values, Icon: Handshake },
  { label: 'Expertise', title: 'Our expertise', copy: company.whyChooseUs, Icon: Layers3 },
  { label: 'Background', title: 'Company background', copy: company.overview, Icon: Building2 },
];

const positions = statements.map((_, index) => {
  const angle = index * 2 * Math.PI / statements.length - Math.PI / 2;
  return { x: 50 + 31 * Math.cos(angle), y: 50 + 31 * Math.sin(angle) };
});

const number = index => String(index + 1).padStart(2, '0');

function Orbit({ selected, select, panelId }) {
  const line = positions[selected];
  return (
    <div className="orbital-navigation">
      <div className="orbital-plane">
        <div className="orbital-decoration" aria-hidden="true">
          <div className="orbital-ring orbital-ring-inner" />
          <div className="orbital-ring orbital-ring-main" />
          <div className="orbital-ring orbital-ring-outer" />
          <div className="orbital-ring orbital-particle-track"><i /><i /></div>
          <svg className="orbital-spokes" viewBox="0 0 100 100">
            {positions.map(({ x, y }, index) => (
              <line key={statements[index].label} x1="50" y1="50" x2={x} y2={y} />
            ))}
            <line key={selected} className="orbital-connector" x1="50" y1="50"
              x2={line.x} y2={line.y} pathLength="1" />
          </svg>
        </div>
        <div className="orbital-brand">
          <CompanyLogo />
        </div>
        <div className="orbital-node-group" role="group" aria-label="Company categories" data-carousel-navigation="">
          {statements.map(({ label, title, Icon }, index) => (
            <button type="button" className="orbital-node" key={label} aria-label={title}
              aria-pressed={selected === index} aria-controls={panelId} onClick={() => select(index)}
              style={{ '--node-x': `${positions[index].x}%`, '--node-y': `${positions[index].y}%` }}>
              <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
              <span>{label}</span>
              {selected === index && <Check className="orbital-node-check" size={12} aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AboutOrbitalSection() {
  const { index, select, step, input } = useCarousel(statements.length);
  const section = useRef(null);
  const headingId = useId();
  const panelId = useId();

  useEffect(() => {
    const element = section.current;
    if (!globalThis.IntersectionObserver) return;
    let visible = false;
    const sync = () => element.toggleAttribute('data-orbit-running', visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.1 });
    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <section className="about-orbital" aria-labelledby={headingId} ref={section} onKeyDown={input.onKeyDown}>
      <Orbit selected={index} select={select} panelId={panelId} />
      <div className="orbital-content">
        <p className="eyebrow">What guides AIMR</p>
        <h2 id={headingId} className="orbital-heading">Driven by purpose.<br />Guided by values.</h2>
        <div className="orbital-panel" id={panelId}>
          <div className="orbital-statements">
            {statements.map(({ label, title, copy, Icon }, position) => {
              const selected = position === index;
              return (
                <div key={label} className="orbital-statement" data-selected={selected || undefined}
                  aria-hidden={!selected || undefined} inert={!selected || undefined}>
                  <div className="orbital-statement-top">
                    <span className="orbital-statement-icon"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
                    <span className="orbital-count" aria-hidden="true"><strong>{number(position)}</strong> / {number(statements.length - 1)}</span>
                  </div>
                  <p className="orbital-category-label">{label}</p>
                  {selected ? <TypewriterText as="h3">{title}</TypewriterText> : <h3>{title}</h3>}
                  <p className="orbital-description">{copy}</p>
                </div>
              );
            })}
          </div>
          <div className="orbital-controls">
            <div className="orbital-pagination" role="group" aria-label="Choose a company category" data-carousel-navigation="">
              {statements.map(({ label, title }, position) => (
                <button type="button" key={label} aria-label={`Show ${title.toLowerCase()}`}
                  aria-pressed={position === index} aria-controls={panelId} onClick={() => select(position)} />
              ))}
            </div>
            <CarouselArrows label="company category" step={step} />
          </div>
        </div>
        <p className="sr-only" role="status" aria-atomic="true">
          {statements[index].title}, {index + 1} of {statements.length}
        </p>
      </div>
    </section>
  );
}
