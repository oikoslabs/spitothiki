import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('v1.9.56 release: version, cache v176, Settings wraps on narrow phones', () => {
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
  const app = read('src/app.js');
  assert.match(app, /function typeGlyph\(emoji, size = 20\)/);
  assert.match(app, /function typeIcon\(value, size = 20\) \{ return typeGlyph\(typeEmoji\(value\), size\); \}/);
  assert.match(app, /ptype-chip/);
  const css = read('styles.css');
  assert.match(css, /Settings \(mobile\): nothing in the tab should overflow horizontally/);
  assert.match(css, /\.ptype-builtins \{ display: flex; flex-wrap: wrap/);
  assert.match(css, /\.ptype-emojis \{/);
  const mobile = read('tests/settings-mobile.test.js');
  assert.match(mobile, /scrollWidth/);
});
