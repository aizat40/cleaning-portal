import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('home includes clearly labelled illustrative industries and statistics', async () => {
  const home = await readFile(new URL('../src/pages/Home.jsx', import.meta.url), 'utf8');
  assert.match(home, /Sample statistics/);
  assert.match(home, /Industries/);
  assert.match(home, /Sample projects/);
});
