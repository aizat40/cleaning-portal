import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { sectors } from '../src/data/content.js';


const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('photo component keeps alt text, dimensions, lazy loading and a fallback', () => {
  const component = read('src/components/Photo.jsx');
  assert.match(component, /alt=\{alt\}/);
  assert.match(component, /onError/);
  assert.match(component, /width=\{width\}/);
  assert.match(component, /height=\{height\}/);
  assert.match(component, /loading=\{loading\}/);
});

test('the supplied brand and service images all exist', () => {
  for (const name of ['logo.png','cleaning1.jpg','cleaning2.jpg','cleaning3.jpg','cleaning4.jpg','cleaning5.jpg']) {
    assert.ok(existsSync(new URL(`../public/images/${name}`, import.meta.url)), `missing ${name}`);
  }
});

test('the supplied transparent company logo is shared by the brand surfaces', () => {
  assert.match(read('src/components/CompanyLogo.jsx'), /images\/logo\.png/);
  for (const file of ['Navbar.jsx', 'Footer.jsx', 'AboutOrbitalSection.jsx']) {
    assert.match(read(`src/components/${file}`), /<CompanyLogo\b/);
  }
  const index = read('index.html');
  assert.match(index, /images\/logo\.png/);
  assert.match(index, /favicon\.ico/);
  assert.match(index, /favicon-192\.png/);
  const png = readFileSync(new URL('../public/images/logo.png', import.meta.url));
  assert.ok(png.includes(Buffer.from('tRNS')), 'supplied indexed PNG must retain its alpha palette');
});

test('each Who We Serve sector references a distinct supplied image with dimensions and alt text', () => {
  assert.equal(new Set(sectors.map(sector => sector.image.src)).size, sectors.length);
  for (const { image } of sectors) {
    assert.ok(existsSync(new URL(`../public/${image.src}`, import.meta.url)), `missing ${image.src}`);
    assert.ok(image.width > 0 && image.height > 0 && image.alt);
  }
  assert.match(read('src/pages/WhoWeServe.jsx'), /<Photo\b/);
});
