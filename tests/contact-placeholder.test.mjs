import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

test('contact form is explicitly inactive and disabled', () => {
  const source = readFileSync(new URL('../src/pages/Contact.jsx', import.meta.url), 'utf8');
  assert.match(source, /<fieldset disabled/);
  assert.match(source, /form is not active/i);
});
