import Lenis from 'lenis';
import { MOTION, PREFERS_REDUCED_MOTION } from './animationConfig';

let lenis;
const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);

function cancelInertia() {
  if (lenis?.isScrolling !== 'smooth') return;
  lenis.stop();
  lenis.start();
}

export function startSmoothScroll() {
  const reduced = matchMedia(PREFERS_REDUCED_MOTION);
  const configure = () => {
    lenis?.destroy();
    lenis = reduced.matches ? null : new Lenis({
      ...MOTION.scroll,
      autoRaf: true,
      smoothWheel: true,
      syncTouch: false,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });
  };
  configure();
  const onKey = event => {
    if (!event.defaultPrevented && scrollKeys.has(event.key)) cancelInertia();
  };
  reduced.addEventListener('change', configure);
  window.addEventListener('keydown', onKey, { passive: true });
  window.addEventListener('touchstart', cancelInertia, { passive: true });
  return () => {
    reduced.removeEventListener('change', configure);
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('touchstart', cancelInertia);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollPage(target, { immediate = false } = {}) {
  if (lenis && !immediate) {
    lenis.scrollTo(target);
    return;
  }

  // Clear any pending wheel momentum before restoring a history entry.
  cancelInertia();
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'instant' });
  else target.scrollIntoView({ behavior: 'instant' });
  lenis?.resize();
}

export function findAnchor(hash) {
  if (!hash) return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}
