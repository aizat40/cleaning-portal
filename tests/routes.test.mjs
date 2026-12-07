import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const app = readFileSync('src/App.jsx', 'utf8');
for (const route of ['/', '/about', '/services', '/projects', '/clients', '/contact', '*']) assert.ok(app.includes(`path="${route}"`), `Missing route ${route}`);
for (const page of ['Home', 'About', 'Services', 'Projects', 'Clients', 'Contact', 'NotFound']) assert.ok(existsSync(`src/pages/${page}.jsx`), `Missing ${page} page`);
console.log('Route coverage passed');
