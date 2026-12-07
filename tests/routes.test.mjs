import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const app = readFileSync('src/App.jsx', 'utf8');
for (const route of ['/', '/about', '/services', '/projects', '/who-we-serve', '*']) assert.ok(app.includes(`path="${route}"`), `Missing route ${route}`);
for (const route of ['/clients', '/contact']) assert.ok(!app.includes(`path="${route}"`), `Obsolete route ${route}`);
for (const page of ['Home', 'About', 'Services', 'Projects', 'WhoWeServe', 'NotFound']) assert.ok(existsSync(`src/pages/${page}.jsx`), `Missing ${page} page`);
console.log('Route coverage passed');
