import { test } from 'node:test';
import assert from 'node:assert/strict';
import { company, services, projects, sectors } from '../src/data/content.js';
test('content describes cleaning and six sectors without invented clients', () => {
 assert.equal(company.name, 'AIMR Cleaning Services');
 assert.equal(sectors.length, 6);
 assert.equal(new Set(sectors.map(item => item.title)).size, 6);
 assert.ok(sectors.every(item => item.description));
 assert.ok(services.every(item => item.description));
 assert.ok(projects.every(item => /illustrative/i.test(item.description) && item.image && item.alt));
});

