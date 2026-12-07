import { test } from 'node:test';
import assert from 'node:assert/strict';
import { company, services, projects, clients } from '../src/data/content.js';
test('identity and illustrative content', () => {
 assert.equal(company.name, 'AIMR Cleaning Services');
 assert.ok(services.every(item => /sample/i.test(item.description) && /unconfirmed/i.test(item.description)));
 assert.ok(projects.every(item => /sample/i.test(item.title) && item.image && item.alt));
 assert.ok(clients.every(item => /sample/i.test(item.name)));
});

