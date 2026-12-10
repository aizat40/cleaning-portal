import { useRef, useState } from 'react';

export function useCarousel(count, onManualChange) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const gesture = useRef(null);
  const suppressClick = useRef(false);

  function step(direction, manual = true) {
    if (manual) onManualChange?.();
    setDirection(direction);
    setIndex(current => (current + direction + count) % count);
  }

  function select(next) {
    onManualChange?.();
    if (next === index) return;
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  }

  const input = {
    onKeyDown(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (event.target.closest('a[href]')) return;
      event.preventDefault();
      const move = event.key === 'ArrowRight' ? 1 : -1;
      step(move);
      const navigation = event.target.closest('[data-carousel-navigation]');
      navigation?.querySelectorAll('button')[(index + move + count) % count]?.focus();
    },
    onPointerDown(event) {
      suppressClick.current = false;
      if (event.pointerType === 'touch' && event.isPrimary) {
        gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      }
    },
    onPointerCancel() { gesture.current = null; },
    onPointerUp(event) {
      const start = gesture.current;
      gesture.current = null;
      if (start?.id !== event.pointerId) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
      suppressClick.current = true;
      step(dx < 0 ? 1 : -1);
    },
    onClickCapture(event) {
      if (!suppressClick.current || !event.detail) return;
      suppressClick.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
  };

  return { index, direction, step, select, input };
}
