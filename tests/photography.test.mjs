import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
test('illustrative photography is local, described and has a fallback', () => {
  const component = read('src/components/Photo.jsx');
  assert.match(component, /alt=\{alt\}/);
  assert.match(component, /onError/);
  assert.match(component, /width=\{width\}/);
  assert.match(component, /height=\{height\}/);
  assert.match(component, /loading=\{loading\}/);
  assert.ok(existsSync(new URL('../public/images/cleaning1.jpg', import.meta.url)));
  assert.ok(existsSync(new URL('../public/images/cleaning2.jpg', import.meta.url)));
  assert.match(read('src/pages/Home.jsx'), /Illustrative photography/);
  assert.match(read('src/pages/Projects.jsx'), /Illustrative photography/);
});
