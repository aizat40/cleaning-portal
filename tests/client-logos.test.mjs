import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { projects, clients, clientLogoFor } from '../src/data/content.js';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('every project agency resolves to a supplied logo file', () => {
  for (const project of projects) {
    const logo = clientLogoFor(project.agency);
    assert.ok(logo, `no logo for agency ${project.agency}`);
    const file = logo.src.split('/images/')[1];
    assert.ok(
      existsSync(new URL(`../public/images/${file}`, import.meta.url)),
      `missing file ${file} for ${project.agency}`,
    );
  }
});

test('KPM zonal and plain KPM records share the KPM logo', () => {
  assert.equal(clientLogoFor('KPM (Zon Timur)').key, 'KPM');
  assert.equal(clientLogoFor('KPM').key, 'KPM');
  assert.equal(clientLogoFor('Kastam').key, 'KASTAM');
});

test('the client list holds nine unique organisations', () => {
  assert.equal(clients.length, 9);
  assert.equal(new Set(clients.map(c => c.key)).size, 9);
  for (const client of clients) assert.ok(client.src && client.alt, `${client.key} incomplete`);
});

test('the projects grid is two columns from tablet up and never wider', () => {
  const css = read('src/styles/redesign.css');
  assert.match(css, /\.project-grid \{[^}]*grid-template-columns: 1fr;/s);
  assert.match(css, /@media \(min-width: 768px\) \{\s*\.project-grid \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); \}/);
  // The grid itself never exceeds two columns (the 3-up meta row inside a
  // card is a different element and is allowed).
  const gridBlocks = [...css.matchAll(/\.project-grid \{[^}]*\}/g)].map(m => m[0]);
  for (const block of gridBlocks) {
    if (!/grid-template-columns/.test(block)) continue;
    assert.doesNotMatch(block, /repeat\s*\(\s*[34]\s*,/);
  }
});

test('the marquee duplicates its track and hides the copy from assistive tech', () => {
  const marquee = read('src/components/ClientLogoMarquee.jsx');
  assert.match(marquee, /aria-hidden="true"/);
  assert.match(marquee, /prefers-reduced-motion/);
  assert.match(marquee, /aria-pressed/);
  assert.match(marquee, /is-paused/);
  assert.doesNotMatch(marquee, /<marquee/i);
});

test('marquee animates with a duplicated-track keyframe, not a library', () => {
  const css = read('src/styles/redesign.css');
  assert.match(css, /@keyframes marquee-scroll/);
  assert.match(css, /translate3d\(-50%, 0, 0\)/);
  assert.match(css, /animation-play-state: paused/);
  const pkg = read('package.json');
  assert.doesNotMatch(pkg, /framer-motion|react-spring|gsap|swiper|slick/);
});

test('client logos are never recoloured in CSS', () => {
  const css = read('src/styles/redesign.css');
  // Grayscale on hover is a filter on the element, never a colour swap on the file.
  // Only the image rule matters; the text fallback legitimately has a tint.
  const logoRule = css.match(/\.client-logo \{[^}]*\}/);
  assert.ok(logoRule, '.client-logo rule missing');
  assert.doesNotMatch(logoRule[0], /(background|color):\s*#[0-9a-f]{6}/i);
});
