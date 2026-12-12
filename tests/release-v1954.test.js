import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('v1.9.54 release: version, cache v174, Settings uses the same line icons as the bar', () => {
  assert.match(read('package.json'), /"version": "1\.9\.58"/);
  const html = read('index.html');
  assert.equal((html.match(/data-no-i18n>1\.9\.58</g) || []).length, 2);
  assert.match(html, /styles\.css\?v=178/);
  assert.match(html, /src\/app\.js\?v=178/);
  assert.doesNotMatch(html, /v=178-preview/);
  assert.doesNotMatch(html, /Σκολαρ|Skolarikis|Giannis |Γιάννης /);
  const sw = read('sw.js');
  assert.match(sw, /CACHE_VERSION = 'v178';/);
  assert.match(sw, /styles\.css\?v=178'/);
  assert.match(sw, /src\/app\.js\?v=178'/);
  assert.match(sw, /src\/icons\.js/);
  const app = read('src/app.js');
  assert.match(app, /iconSvg\(o\.icon, 20\)/);
  assert.match(app, /paintMappedIcons\(document\)/);
  assert.match(app, /function renderBarCard\(\)[\s\S]*iconSvg\(o\.icon/);
  assert.match(app, /function renderHomeCard\(\)[\s\S]*iconSvg\(a\.icon/);
  assert.doesNotMatch(app.slice(app.indexOf('function renderBarCard()'), app.indexOf('function runQuickAction')), /aria-hidden="true">\$\{o\.icon\}/);
});
