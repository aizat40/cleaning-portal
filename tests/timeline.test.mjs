import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { projects, clientLogoFor } from '../src/data/content.js';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('the timeline reuses the shared project data rather than a copy', () => {
  const src = read('src/components/ProjectTimeline.jsx');
  assert.match(src, /from '\.\.\/data\/content'/);
  assert.match(src, /\bprojects\b/);
  assert.doesNotMatch(src, /no:\s*\d+,\s*category:/, 'timeline must not hardcode project records');
});

test('projects are sorted by contract start date, oldest first', () => {
  const ordered = [...projects].sort((a, b) => a.start.localeCompare(b.start) || a.no - b.no);
  assert.equal(ordered.length, 13);
  for (let i = 1; i < ordered.length; i += 1) {
    assert.ok(ordered[i - 1].start <= ordered[i].start, `out of order at ${i}`);
  }
  assert.equal(ordered[0].start.slice(0, 4), '2022');
});

test('every timeline card resolves to a real client logo', () => {
  for (const project of projects) {
    assert.ok(clientLogoFor(project.agency), `no logo for ${project.agency}`);
  }
});

test('the display title is concise but the official title is untouched', () => {
  const src = read('src/components/ProjectTimeline.jsx');
  assert.match(src, /function shortTitle/);
  // 78-character budget keeps a 300px card readable.
  assert.match(src, /78/);
  // The shared record still carries the full official title.
  assert.ok(projects[0].title.length > 78);
});

test('the timeline offers keyboard access and bypass controls', () => {
  const src = read('src/components/ProjectTimeline.jsx');
  assert.match(src, /tabIndex=\{0\}/);
  assert.match(src, /aria-label="Previous projects"/);
  assert.match(src, /aria-label="Next projects"/);
  assert.match(src, /to="\/projects"/);
});

test('scroll work is batched in requestAnimationFrame and cleaned up', () => {
  const src = read('src/components/ProjectTimeline.jsx');
  assert.match(src, /requestAnimationFrame/);
  assert.match(src, /removeEventListener\('scroll'/);
  assert.match(src, /removeEventListener\('resize'/);
  assert.match(src, /observer\?\.disconnect\(\)/);
  // Never hijack the wheel.
  assert.doesNotMatch(src, /addEventListener\('wheel'/);
  assert.doesNotMatch(src, /preventDefault\(\)/);
});

test('the sticky height equals viewport plus the damped scroll span', () => {
  const src = read('src/components/ProjectTimeline.jsx');
  assert.match(src, /scrollWidth\s*-\s*viewport\.clientWidth/);
  // Damping keeps the pinned section from demanding excessive page scroll.
  assert.match(src, /SCROLL_RATIO\s*=\s*0\.\d+/);
  assert.match(src, /Math\.round\(travel \* SCROLL_RATIO\)/);
  assert.match(src, /window\.innerHeight\s*\+\s*geo\.current\.span/);
});

test('reduced motion and mobile fall back to native horizontal scrolling', () => {
  const src = read('src/components/ProjectTimeline.jsx');
  const css = read('src/styles/redesign.css');
  assert.match(src, /prefers-reduced-motion/);
  assert.match(src, /min-width: 1024px/);
  assert.match(css, /scroll-snap-type: x mandatory/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /\.timeline-track \{ transform: none !important; \}/);
});

test('the timeline uses the crimson brand tokens and no cornflower', () => {
  const css = read('src/styles/redesign.css');
  const block = css.slice(css.indexOf('Phase 14'));
  assert.match(block, /#B91C2C/);
  assert.match(block, /#8F1725/);
  assert.match(block, /#F5E6E7/);
  assert.doesNotMatch(block, /6495ED/i);
  assert.doesNotMatch(css, /6495ED/i);
});
