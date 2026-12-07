import { test } from 'node:test';
import assert from 'node:assert/strict';
import { company } from '../src/data/content.js';

test('company identity is AIMR Cleaning Services', () => {
  assert.equal(company.name, 'AIMR Cleaning Services');
});
