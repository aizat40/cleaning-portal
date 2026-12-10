import { test } from 'node:test';
import assert from 'node:assert/strict';
import { company, services, projects, sectors } from '../src/data/content.js';

test('all six official service categories are present', () => {
  const expected = [
    'Facility Management',
    'Cleaning & Maintenance',
    'ICT Services',
    'Waste Management',
    'Landscaping Services',
    'Food Catering',
  ];
  assert.deepEqual(services.map(s => s.title), expected);
  assert.ok(services.every(s => s.description.length > 20));
});

test('all 13 official project records are present with required fields', () => {
  assert.equal(projects.length, 13);
  assert.deepEqual(projects.map(p => p.no), [1,2,3,4,5,6,7,8,9,10,11,12,13]);
  for (const project of projects) {
    assert.ok(project.title && project.category && project.agency, `project ${project.no} missing fields`);
    assert.ok(project.start && project.end && project.period, `project ${project.no} missing dates`);
  }
});

test('project titles are kept in the original Malay wording', () => {
  assert.match(projects[0].title, /^Perolehan Tender Perkhidmatan Langganan Perisian/);
  assert.match(projects[12].title, /^Tender Untuk Perkhidmatan Membekal Makanan Bermasak/);
  assert.match(projects[3].title, /Ibu Pejabat MARDI Serdang, Selangor\.$/);
});

test('six sectors are described without claiming named clients', () => {
  assert.equal(sectors.length, 6);
  assert.ok(sectors.every(s => s.description));
  assert.doesNotMatch(JSON.stringify(sectors), /our client|trusted by/i);
});

test('company summary avoids unsupported achievement claims', () => {
  const text = JSON.stringify(company);
  assert.doesNotMatch(text, /years of experience|award|certified|ISO|revenue|employee/i);
});
