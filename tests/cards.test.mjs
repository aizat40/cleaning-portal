import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = async (path) => (await readFile(new URL(`../${path}`, import.meta.url), 'utf8')).replace(/\r\n/g, '\n');

// Phase 9.6: one shared hover/focus treatment for every card-like surface.
const CARD_SELECTORS = ['.detail-card', '.service-card', '.project-preview', '.project-card', '.info-panel'];

test('one shared rule covers every card-like element with a cornflower border', async () => {
  const css = await read('src/styles/redesign.css');
  const block = css.match(/\.detail-card,\n\.service-card,\n\.project-preview,\n\.project-card,\n\.info-panel,[\s\S]*?\n\}/);
  assert.ok(block, 'shared card rule missing');
  for (const selector of CARD_SELECTORS) assert.ok(block[0].includes(selector), `shared rule missing ${selector}`);
  assert.match(block[0], /border:\s*1px solid var\(--line\)/);
  assert.match(block[0], /border-radius:\s*0/);
  assert.match(block[0], /transition:[^;]*border-color 300ms ease/);
  assert.match(block[0], /transition:[^;]*translate 300ms ease/);
  assert.match(block[0], /transition:[^;]*box-shadow 300ms ease/);
});

test('hover border is cornflower, subtle, and limited to fine pointers', async () => {
  const css = await read('src/styles/redesign.css');
  const hover = css.match(/@media \(hover: hover\) and \(pointer: fine\) \{[\s\S]*?\n\}\n/);
  assert.ok(hover, 'fine-pointer hover block missing');
  assert.match(hover[0], /\.detail-card:hover/);
  assert.match(hover[0], /\.project-card:hover/);
  assert.match(hover[0], /border-color:\s*#6495ED/);
  assert.match(hover[0], /translate:\s*0 -2px/);
  assert.match(hover[0], /box-shadow:\s*0 6px 18px rgba\(100, 149, 237, 0\.18\)/);
  const noHover = css.split('@media (hover: hover) and (pointer: fine)')[0];
  const cardHover = /\.(detail-card|service-card|project-preview|project-card|info-panel|logo-placeholder|empty-state):hover\s*\{[^}]*border-color:\s*#6495ED/;
  assert.doesNotMatch(noHover, cardHover, 'card cornflower hover outside the fine-pointer guard');
});

test('keyboard focus gets the same treatment', async () => {
  const css = await read('src/styles/redesign.css');
  assert.match(css, /\.detail-card:focus-visible/);
  assert.match(css, /\.project-card:focus-within/);
  assert.match(css, /\.info-panel:focus-visible,[\s\S]*?border-color:\s*#6495ED/);
});

test('reduced motion keeps the border but drops transform, shadow and zoom', async () => {
  const css = await read('src/styles/redesign.css');
  const reduced = css.match(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?\.project-card:focus-within \.photo \{ transform: none; \}[\s\S]*?\n\}/);
  assert.ok(reduced, 'reduced-motion card block missing');
  assert.match(reduced[0], /border-color:\s*#6495ED/);
  assert.match(reduced[0], /translate:\s*0 0/);
  assert.match(reduced[0], /box-shadow:\s*none/);
  assert.match(reduced[0], /\.photo \{ transform: none; \}/);
});

test('image zoom is contained and only applies on fine pointers', async () => {
  const css = await read('src/styles/redesign.css');
  assert.match(css, /\.project-preview,\n\.project-card \{ overflow: hidden; \}/);
  const zoom = css.match(/@media \(hover:hover\) and \(pointer:fine\) and \(prefers-reduced-motion:no-preference\) \{[\s\S]*?\n\}/);
  assert.ok(zoom, 'zoom block missing');
  assert.match(zoom[0], /scale\(1\.025\)/);
  assert.doesNotMatch(zoom[0], /scale\((?!1\.025)[0-9.]+\)/, 'unexpected zoom magnitude');
});

test('card surfaces and layout are unchanged apart from the shared border rule', async () => {
  const css = await read('src/styles/redesign.css');
  assert.match(css, /\.detail-card, \.info-panel, \.empty-state, \.project-preview, \.logo-placeholder \{ background:#fff/);
  const shared = css.match(/\.detail-card,\n\.service-card,[\s\S]*?\n\}/)[0];
  for (const forbidden of [/\bpadding:/, /\bmargin:/, /\bwidth:/, /\bheight:/, /background:/, /(?<![-\w])color:/]) {
    assert.doesNotMatch(shared, forbidden, `shared card rule must not change ${forbidden}`);
  }
});
