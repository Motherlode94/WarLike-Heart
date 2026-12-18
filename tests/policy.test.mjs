// The security policy of the site, and what the pages must respect for it to hold.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = file => readFileSync(path.join(root, file), 'utf8');
const pages = ["index.html", "novelas.html", "loveland/index.html"];
const policy = read('_headers').match(/Content-Security-Policy: (.+)/)[1];
const directive = name => policy.match(new RegExp(`(?:^|; )${name} ([^;]+)`))?.[1] ?? null;

test('the policy only runs scripts served by this site', () => {
  assert.equal(directive('default-src'), "'self'");
  assert.doesNotMatch(directive('script-src'), /unsafe|https?:|\*/);
  assert.equal(directive('object-src'), "'none'");
});

test('no page writes a handler in its HTML, and a script written in a page is allowed by its hash only', () => {
  for (const page of pages) {
    const html = read(page);
    assert.doesNotMatch(html, /\son[a-z]+\s*=\s*["']/, page);
    for (const [, body] of html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([^]*?)<\/script>/g)) {
      const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`;
      assert.ok(directive('script-src').includes(hash), `${page}: a script written in the page is not allowed by the policy. Move it to a file, or add ${hash} to _headers.`);
    }
  }
});

test('no page loads a script or a stylesheet from another site', () => {
  for (const page of pages) assert.doesNotMatch(read(page), /<(script|link)[^>]+(src|href)=["']https?:/, page);
});

test('three.js is served by this site', () => {
  for (const page of ['index.html', 'loveland/index.html']) {
    const map = JSON.parse(read(page).match(/<script type="importmap">([^]*?)<\/script>/)[1]);
    for (const target of Object.values(map.imports)) assert.match(target, /^\.\.?\/vendor\/three\//, page);
  }
  assert.doesNotMatch(read('loveland/extras.js'), /from\s*["']https?:/);
  assert.match(read('vendor/three/LICENSE'), /MIT License/);
});

test('only the two optional local-AI workers are left out of the policy, and they are the only files loading a runtime from a CDN', () => {
  const headers = read('_headers');
  const detached = [...headers.matchAll(/^(\/\S+)\n  ! Content-Security-Policy/gm)].map(match => match[1]).sort();
  assert.deepEqual(detached, ['/lib/local-model-worker.mjs', '/lib/semantic-worker.mjs']);
  assert.ok(headers.indexOf('/*\n  Content-Security-Policy') < headers.indexOf('! Content-Security-Policy'), 'the detach rules come after the general rule');
  const browserFiles = [...readdirSync(root), ...readdirSync(path.join(root, 'lib')).map(file => 'lib/' + file), 'loveland/extras.js'].filter(file => /\.(js|mjs)$/.test(file));
  const loaders = browserFiles.filter(file => /import\(\s*['"]https?:|from\s*['"]https?:|RUNTIME_URL\s*=\s*['"]https?:/.test(read(file))).sort();
  assert.deepEqual(loaders, ['lib/local-model-worker.mjs', 'lib/semantic-worker.mjs']);
});

test('the version is declared and matches version.json', () => {
  const version = JSON.parse(read('package.json')).version;
  assert.match(version, /^\d+\.\d+\.\d+(-[0-9A-Za-z.]+)?$/);
  assert.equal(version, JSON.parse(read('version.json')).version);
});
