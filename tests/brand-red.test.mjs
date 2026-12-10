import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { projects } from '../src/data/content.js';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('no Cornflower Blue reference survives in the brand styles or components', () => {
  const files = ['src/styles/redesign.css', 'src/styles/global.css', 'index.html'];
  for (const file of files) {
    const text = read(file);
    assert.doesNotMatch(text, /6495ED|6495ed/i, `${file} still references Cornflower Blue`);
    assert.doesNotMatch(text, /cornflower/i, `${file} still mentions cornflower`);
  }
});

test('the red palette tokens are applied', () => {
  const css = read('src/styles/redesign.css');
  assert.match(css, /--accent:#B91C2C/);
  assert.match(css, /\.button[^{]*\{[^}]*background:#B91C2C[^}]*color:#fff/s);
  assert.match(css, /header\.sticky nav a\.bg-blue-800\s*\{\s*background:#B91C2C; color:#fff; \}/);
  assert.match(css, /\.button:hover[^{]*\{[^}]*background:#8F1725/s);
  assert.match(css, /\.filter-chip\.is-active\s*\{[\s\S]*?background:\s*#B91C2C/);
});

test('all 13 project records remain and none were dropped', () => {
  assert.equal(projects.length, 13);
  assert.equal(new Set(projects.map(p => p.no)).size, 13);
});

test('projects page renders the full card hierarchy without truncation', () => {
  const page = read('src/pages/Projects.jsx');
  for (const label of ['Start', 'End', 'Duration']) {
    assert.ok(page.includes(label), `missing ${label}`);
  }
  assert.match(page, /record-category/);
  assert.match(page, /record-title/);
  assert.match(page, /client-name/);
  assert.match(page, /client-logo/);
  // No truncation or uppercase forcing on the official titles.
  assert.doesNotMatch(page, /text-overflow|line-clamp|truncate/);
  assert.match(read('src/styles/redesign.css'), /\.record-title[^}]*text-transform:\s*none|\.record-title[^{]*\{[^}]*font-weight:\s*500/s);
});

test('contract duration is derived from the supplied dates', () => {
  const page = read('src/pages/Projects.jsx');
  assert.match(page, /durationInMonths\(project\.start, project\.end\)/);
  assert.doesNotMatch(page, /Completed|status:\s*['"]complete/i);
});


test('no legacy icon blue survives anywhere in the styles', () => {
  const css = read('src/styles/redesign.css') + read('src/styles/global.css');
  for (const blue of ['#3665af', '#1d4ed8', '#eaf0f9', 'rgb(100, 149, 237)', 'rgba(100, 149, 237']) {
    assert.ok(!css.toLowerCase().includes(blue.toLowerCase()), `found legacy blue ${blue}`);
  }
});

test('icon colour tokens are declared and used with currentColor inheritance', () => {
  const css = read('src/styles/redesign.css');
  assert.match(css, /--icon-primary:#B91C2C/);
  assert.match(css, /--icon-hover:#8F1725/);
  assert.match(css, /--icon-soft-bg:#F5E6E7/);
  assert.match(css, /--icon-on-dark:#fff/);
  assert.match(css, /\.service-card svg[\s\S]{0,120}color: var\(--icon-primary/);
  assert.match(css, /\.service-card:hover svg[\s\S]{0,400}?--icon-hover/);
  // icons on filled crimson surfaces stay white
  assert.match(css, /\.button svg[\s\S]{0,400}?--icon-on-dark/);
});

test('active navigation is crimson, not ink', () => {
  const css = read('src/styles/redesign.css');
  assert.match(css, /nav a\.text-blue-600 \{ color:#B91C2C/);
});
