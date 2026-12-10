import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BUILTIN_ICONS } from '../src/product-types.js';
import { ICON_FOR, iconSvg } from '../src/icons.js';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('v1.9.55 release: version, cache v175, product types use v2 line icons', () => {
  assert.match(read('package.json'), /"version": "1\.9\.57"/);
  const html = read('index.html');
  assert.equal((html.match(/data-no-i18n>1\.9\.57</g) || []).length, 2);
  assert.match(html, /styles\.css\?v=177/);
  assert.match(html, /src\/app\.js\?v=177/);
  assert.doesNotMatch(html, /v=177-preview/);
  assert.doesNotMatch(html, /Σκολαρ|Skolarikis|Giannis |Γιάννης /);
  const sw = read('sw.js');
  assert.match(sw, /CACHE_VERSION = 'v177';/);
  assert.match(sw, /styles\.css\?v=177'/);
  assert.match(sw, /src\/app\.js\?v=177'/);
  const app = read('src/app.js');
  assert.match(app, /function typeIcon\(value, size = 20\)/);
  assert.match(app, /function typeMark\(value, size = 18\)/);
  assert.match(app, /typeIcon\(item\.category/);
  assert.match(app, /typeMark\(category, 16\)/);
  for (const glyph of Object.values(BUILTIN_ICONS)) {
    assert.ok(ICON_FOR[glyph], glyph);
    assert.match(iconSvg(glyph), /^<svg /);
  }
});
