import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
test('home presents illustrative projects without the removed Industries and Floor care sections', async () => {
 const home = await readFile(new URL('../src/pages/Home.jsx', import.meta.url), 'utf8');
 assert.match(home, /Illustrative projects/);
 assert.doesNotMatch(home, /Industries/);
 assert.doesNotMatch(home, /Floor care/);
 assert.doesNotMatch(home, /Sample statistics|Sample clients|\/contact/);
});

