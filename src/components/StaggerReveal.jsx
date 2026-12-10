import { useLayoutEffect, useRef } from 'react';
import { MOTION, PREFERS_REDUCED_MOTION } from '../utils/animationConfig';

const fadeFrames = [{ opacity: 0 }, { opacity: 1 }];
const cardFrames = [
  { opacity: 0, translate: `0 ${MOTION.stagger.distancePx}px` },
  { opacity: 1, translate: '0 0' },
];

export default function StaggerReveal({ as: Element = 'div', fade = false, children, ...props }) {
  const ref = useRef(null);
  const revealed = useRef(new WeakSet());

  useLayoutEffect(() => {
    const reduced = matchMedia(PREFERS_REDUCED_MOTION);
    if (reduced.matches || !globalThis.IntersectionObserver || !ElementSupportsAnimation()) return;
    const container = ref.current;
    const pending = new Set();
    const animations = new Map();
    const { durationMs, staggerMs } = MOTION.stagger;

    const show = (element, delay = 0) => {
      pending.delete(element);
      revealed.current.add(element);
      observer.unobserve(element);
      const animation = animations.get(element);
      animation.effect.updateTiming({ delay });
      animation.play();
    };

    const observer = new IntersectionObserver(entries => {
      const visible = new Set(entries.filter(entry => entry.isIntersecting).map(entry => entry.target));
      if (!visible.size) return;

      // Group by the actual layout row so delays restart at each breakpoint.
      let rowTop;
      let column = 0;
      for (const element of pending) {
        const top = element.offsetTop;
        if (top !== rowTop) {
          rowTop = top;
          column = 0;
        }
        if (visible.has(element)) show(element, fade ? 0 : column++ * staggerMs);
      }
    }, { threshold: 0.06 });

    for (const element of fade ? [container] : container.children) {
      if (revealed.current.has(element)) continue;
      const animation = element.animate(fade ? fadeFrames : cardFrames, {
        duration: fade ? MOTION.fade.durationMs : durationMs,
        easing: MOTION.stagger.easing,
        fill: 'backwards',
      });
      animation.pause();
      animation.currentTime = 0;
      animations.set(element, animation);
      pending.add(element);
      observer.observe(element);
    }

    const onFocus = event => {
      for (const [element, animation] of animations) {
        if (!element.contains(event.target)) continue;
        if (pending.has(element)) show(element);
        animation.finish();
      }
    };
    const onPreference = () => {
      if (!reduced.matches) return;
      observer.disconnect();
      for (const [element, animation] of animations) {
        revealed.current.add(element);
        animation.cancel();
      }
      pending.clear();
    };
    container.addEventListener('focusin', onFocus);
    reduced.addEventListener('change', onPreference);
    return () => {
      observer.disconnect();
      for (const animation of animations.values()) animation.cancel();
      container.removeEventListener('focusin', onFocus);
      reduced.removeEventListener('change', onPreference);
    };
  }, [children, fade]);

  return <Element {...props} ref={ref}>{children}</Element>;
}

function ElementSupportsAnimation() {
  return typeof HTMLElement.prototype.animate === 'function';
}
