import { useLayoutEffect, useRef } from 'react';
import { MOTION, PREFERS_REDUCED_MOTION } from '../utils/animationConfig';

const highlightName = 'typing-unrevealed';
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

export default function TypewriterText({ as: Heading = 'h2', children, className = '', ...props }) {
  const headingRef = useRef(null);
  const caretRef = useRef(null);

  useLayoutEffect(() => {
    const heading = headingRef.current;
    const caret = caretRef.current;
    const reduced = matchMedia(PREFERS_REDUCED_MOTION);
    const registry = globalThis.CSS?.highlights;
    if (reduced.matches || !registry || !globalThis.Highlight || !globalThis.IntersectionObserver) return;

    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const characters = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      for (const { segment, index } of segmenter.segment(node.data)) {
        characters.push({ node, start: index, end: index + segment.length });
      }
    }
    if (!characters.length) return;

    // A highlight hides only the untyped glyphs. The original text still
    // participates in layout, kerning, selection and the accessibility tree.
    const remainder = document.createRange();
    remainder.selectNodeContents(heading);
    const tip = document.createRange();
    const hiddenText = registry.get(highlightName) ?? new Highlight();
    registry.set(highlightName, hiddenText);
    hiddenText.add(remainder);

    const { charDelayMs, startDelayMs, caretFadeMs } = MOTION.typewriter;
    let frame = 0;
    let previousCount = 0;
    let startedAt;
    let timeout;
    const finish = () => {
      hiddenText.delete(remainder);
      cancelAnimationFrame(frame);
      caret.classList.remove('is-typing');
      observer.disconnect();
      clearTimeout(timeout);
    };

    const tick = now => {
      startedAt ??= now;
      const count = Math.min(characters.length, Math.max(1, 1 + Math.floor((now - startedAt) / charDelayMs)));
      if (count !== previousCount) {
        const { node, start, end } = characters[count - 1];
        remainder.setStart(node, end);
        tip.setStart(node, start);
        tip.setEnd(node, end);
        const glyph = tip.getBoundingClientRect();
        const bounds = heading.getBoundingClientRect();
        caret.style.setProperty('--caret-x', `${glyph.right - bounds.left}px`);
        caret.style.setProperty('--caret-y', `${glyph.top - bounds.top + glyph.height * 0.14}px`);
        caret.classList.add('is-typing');
        previousCount = count;
      }
      if (count < characters.length) frame = requestAnimationFrame(tick);
      else finish();
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      timeout = setTimeout(() => { frame = requestAnimationFrame(tick); }, startDelayMs);
    }, { threshold: 0.1 });
    caret.style.transitionDuration = `${caretFadeMs}ms`;
    observer.observe(heading);
    const onPreference = () => { if (reduced.matches) finish(); };
    reduced.addEventListener('change', onPreference);
    return () => {
      finish();
      reduced.removeEventListener('change', onPreference);
    };
  }, [children]);

  return (
    <Heading {...props} className={`typewriter ${className}`.trim()} ref={headingRef}>
      {children}<span ref={caretRef} className="typewriter-caret" aria-hidden="true" />
    </Heading>
  );
}
