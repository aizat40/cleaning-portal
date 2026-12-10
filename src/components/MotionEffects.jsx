import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollPage } from '../utils/scroll';

export default function MotionEffects() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const header = document.querySelector('header.sticky');
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      header?.classList.toggle('is-scrolled', y > 24);
      setScrolled(y > 400);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button type="button" className="back-to-top" hidden={!scrolled} aria-label="Back to top"
      onClick={() => scrollPage(0)}>
      <ArrowUp size={24} aria-hidden="true" />
    </button>
  );
}
