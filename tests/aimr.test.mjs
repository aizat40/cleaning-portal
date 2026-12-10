import { test } from 'node:test';
import assert from 'node:assert/strict';
import { company } from '../src/data/content.js';

test('company identity uses the official registered name', () => {
  assert.equal(company.name, 'AIMR DEVELOPMENT SDN BHD');
});

test('only supplied company facts are published', () => {
  assert.equal(company.established, '30 January 2019');
  assert.equal(company.address, 'No. 7-2, Jalan 1/46A, Taman Niaga Waris, 51200 Kuala Lumpur.');
  // No invented registration numbers, certifications, awards or contacts.
  assert.doesNotMatch(JSON.stringify(company), /registration no|ROC|SSM no|ISO|certified|award/i);
  assert.doesNotMatch(JSON.stringify(company), /@|\+60\s?\d/);
});
