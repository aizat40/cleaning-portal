import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('route changes focus the main content', () => {
  assert.match(read('src/layouts/MainLayout.jsx'), /\.focus\(/);
});

test('navigation supports Escape and identifies both landmarks', () => {
  const nav = read('src/components/Navbar.jsx');
  assert.match(nav, /Escape/);
  assert.match(nav, /aria-label="Primary navigation"/);
  assert.match(nav, /aria-label="Mobile navigation"/);
  assert.match(nav, /\.focus\(/);
});

test('footer includes who we serve and text links are underlined', () => {
  assert.match(read('src/components/Footer.jsx'), /to="\/who-we-serve"/);
  assert.match(read('src/styles/global.css'), /\.text-link\s*\{[^}]*text-decoration:\s*underline/s);
});
