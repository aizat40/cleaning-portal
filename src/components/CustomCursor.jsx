import { useEffect, useRef } from 'react';
import { FINE_POINTER, MOTION, PREFERS_REDUCED_MOTION } from '../utils/animationConfig';
import { pointerOffset } from '../utils/motion';
import { createCursorSmoke } from './CursorSmoke';

const interactive = 'a[href], button:not(:disabled), summary, [role="button"], [role="link"], select:not(:disabled)';
const native = 'input, textarea, [contenteditable]:not([contenteditable="false"])';
const { dotSize, ringSize, ringHoverSize, ringBorder, followLerp } = MOTION.cursor;
const cursorStyle = {
  '--cursor-dot': `${dotSize}px`,
  '--cursor-ring': `${ringSize}px`,
  '--cursor-hover-scale': ringHoverSize / ringSize,
  '--cursor-border': `${ringBorder}px`,
};

export default function CustomCursor() {
  const layerRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const fine = matchMedia(FINE_POINTER);
    const reduced = matchMedia(PREFERS_REDUCED_MOTION);
    const layer = layerRef.current;
    let stop = () => {};

    function sync() {
      stop();
      if (reduced.matches || !fine.matches) return;

      const smoke = createCursorSmoke(canvasRef.current);
      smoke.resize();
      let frame = 0;
      let visible = false;
      let x = 0;
      let y = 0;
      let ringX = 0;
      let ringY = 0;
      let lastFrame = 0;
      let magnetic;

      const clearMagnet = () => {
        magnetic?.classList.remove('motion-active');
        magnetic?.style.removeProperty('--motion-x');
        magnetic?.style.removeProperty('--motion-y');
        magnetic = null;
      };
      const clear = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        visible = false;
        lastFrame = 0;
        layer.removeAttribute('data-visible');
        layer.removeAttribute('data-pressed');
        smoke.reset();
        clearMagnet();
      };

      function paint(now) {
        frame = 0;
        const mistActive = smoke.paint(now);
        if (!visible) {
          if (mistActive) frame = requestAnimationFrame(paint);
          return;
        }

        const remaining = Math.hypot(x - ringX, y - ringY);
        const fraction = 1 - (1 - followLerp) ** (lastFrame ? (now - lastFrame) / (1000 / 60) : 1);
        lastFrame = now;
        ringX += (x - ringX) * fraction;
        ringY += (y - ringY) * fraction;
        if (remaining < 0.15) {
          ringX = x;
          ringY = y;
        }
        dotRef.current.style.transform = `translate3d(${x}px,${y}px,0)`;
        ringRef.current.style.transform = `translate3d(${ringX}px,${ringY}px,0)`;
        layer.setAttribute('data-visible', '');

        if (magnetic) {
          const bounds = magnetic.getBoundingClientRect();
          const { x: offsetX, y: offsetY } = pointerOffset(x, y, bounds);
          magnetic.style.setProperty('--motion-x', offsetX.toFixed(3));
          magnetic.style.setProperty('--motion-y', offsetY.toFixed(3));
          magnetic.classList.add('motion-active');
        }
        if (mistActive || remaining >= 0.15) frame = requestAnimationFrame(paint);
        else lastFrame = 0;
      }

      const move = event => {
        if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
        const target = event.target;
        x = event.clientX;
        y = event.clientY;
        if (target.closest(native) || (event.buttons && !target.closest(interactive))) {
          visible = false;
          layer.removeAttribute('data-visible');
          clearMagnet();
          return;
        }
        if (!visible) {
          ringX = x;
          ringY = y;
        }
        visible = true;
        layer.toggleAttribute('data-interactive', Boolean(target.closest(interactive)));
        const button = target.closest('.hero-actions .button');
        if (button !== magnetic) {
          clearMagnet();
          magnetic = button;
        }
        if (!target.closest('.project-card, .detail-card, .timeline-card, .info-panel')) {
          smoke.move(x, y, performance.now());
        }
        if (!frame) frame = requestAnimationFrame(paint);
      };

      const press = event => {
        if (event.pointerType !== 'mouse' || event.button !== 0 || !visible) return;
        layer.setAttribute('data-pressed', '');
        const dot = dotRef.current.firstElementChild;
        dot.animate([{ transform: 'scale(0.5)' }, { transform: 'scale(1)' }], {
          duration: MOTION.cursor.clickDurationMs,
          easing: 'ease-out',
        });
      };
      const release = () => layer.removeAttribute('data-pressed');
      const leave = event => {
        if (!event.relatedTarget) clear();
        else if (magnetic && !magnetic.contains(event.relatedTarget)) clearMagnet();
      };
      const visibility = () => { if (document.hidden) clear(); };
      const resize = () => smoke.resize();
      const listeners = [
        [window, 'pointermove', move],
        [window, 'pointerdown', press],
        [window, 'pointerup', release],
        [window, 'pointercancel', clear],
        [document, 'pointerout', leave],
        [document, 'visibilitychange', visibility],
        [window, 'blur', clear],
        [window, 'resize', resize],
      ];
      for (const [target, event, callback] of listeners) target.addEventListener(event, callback, { passive: true });
      stop = () => {
        clear();
        for (const [target, event, callback] of listeners) target.removeEventListener(event, callback);
      };
    }

    sync();
    fine.addEventListener('change', sync);
    reduced.addEventListener('change', sync);
    return () => {
      stop();
      fine.removeEventListener('change', sync);
      reduced.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div className="cursor-layer" aria-hidden="true" ref={layerRef} style={cursorStyle}>
      <canvas ref={canvasRef} />
      <span className="cursor-dot-position" ref={dotRef}><i /></span>
      <span className="cursor-ring-position" ref={ringRef}><i /></span>
    </div>
  );
}
