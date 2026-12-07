import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { pointerOffset } from '../utils/motion';

export default function MotionEffects({ pathname, mainRef }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      document.querySelector('header.sticky')?.classList.toggle('is-scrolled', y > 24);
      setScrolled(y > 400);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const cleanups = [];
    let observer;
    const reveals = [...main.querySelectorAll('.reveal')];
    const showAll = () => reveals.forEach(el => { el.classList.remove('reveal-ready'); el.classList.add('is-visible'); });
    if (!reduced.matches && 'IntersectionObserver' in window) {
      try {
        observer = new IntersectionObserver(entries => entries.forEach(entry => {
          if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
        }), { threshold: 0.08 });
        reveals.forEach(el => { observer.observe(el); el.classList.add('reveal-ready'); });
        // Never leave content hidden if an observer silently stops delivering.
        const fallback = window.setTimeout(() => { observer.disconnect(); showAll(); }, 5000);
        cleanups.push(() => window.clearTimeout(fallback));
      } catch { observer?.disconnect(); showAll(); }
    }
    const onPreferenceChange = () => { if (reduced.matches) { observer?.disconnect(); showAll(); } };
    reduced.addEventListener('change', onPreferenceChange);
    cleanups.push(() => reduced.removeEventListener('change', onPreferenceChange));

    const targets = main.querySelectorAll('.home-hero, .hero-actions .button, .service-card, .project-preview, .project-card');
    targets.forEach(el => {
      let frame = 0;
      let point;
      const reset = () => {
        cancelAnimationFrame(frame); frame = 0;
        el.style.removeProperty('--motion-x'); el.style.removeProperty('--motion-y');
        el.classList.remove('motion-active');
      };
      const move = event => {
        if (!fine.matches || reduced.matches || event.pointerType !== 'mouse') return;
        point = { x: event.clientX, y: event.clientY };
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const { x, y } = pointerOffset(point.x, point.y, el.getBoundingClientRect());
          el.style.setProperty('--motion-x', x.toFixed(3));
          el.style.setProperty('--motion-y', y.toFixed(3));
          el.classList.add('motion-active');
        });
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', reset);
      fine.addEventListener('change', reset);
      reduced.addEventListener('change', reset);
      cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset); fine.removeEventListener('change', reset); reduced.removeEventListener('change', reset); reset(); });
    });
    return () => { observer?.disconnect(); cleanups.forEach(cleanup => cleanup()); };
  }, [pathname, mainRef]);

  return <button type="button" className="back-to-top" hidden={!scrolled} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><ArrowUp size={20} aria-hidden="true" /></button>;
}
