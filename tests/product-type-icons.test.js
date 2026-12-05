import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BUILTIN_ICONS, BUILTIN_TYPES, PRODUCT_TYPE_EMOJIS, PRODUCT_TYPE_DEFAULT_EMOJI, typeEmoji, typeLabel, typeName } from '../src/product-types.js';
import { ICON_FOR, iconSvg } from '../src/icons.js';

const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

test('product type data and meanings are unchanged (emoji map, labels)', () => {
  assert.deepEqual(BUILTIN_ICONS, {
    'Γαλακτοκομικά': '🥛', 'Φρούτα & λαχανικά': '🥬', 'Κρέας & ψάρι': '🍗',
    'Ξηρά τρόφιμα': '🌾', 'Κατεψυγμένα': '🧊', 'Ροφήματα': '☕',
    'Καθαριότητα': '🧽', 'Άλλο': '🧺'
  });
  assert.equal(typeEmoji('Γαλακτοκομικά', []), '🥛');
  assert.equal(typeEmoji('Άλλο', []), '🧺');
  assert.equal(typeLabel('Γαλακτοκομικά', (s) => s, []), '🥛 Γαλακτοκομικά');
  assert.equal(typeName('Φρούτα & λαχανικά', (s) => s, []), 'Φρούτα & λαχανικά');
  assert.equal(PRODUCT_TYPE_DEFAULT_EMOJI, '📦');
  assert.deepEqual(BUILTIN_TYPES, ['Φρούτα & λαχανικά', 'Κρέας & ψάρι', 'Γαλακτοκομικά', 'Ξηρά τρόφιμα', 'Κατεψυγμένα', 'Ροφήματα', 'Καθαριότητα', 'Άλλο']);
});

test('every built-in and palette product-type emoji has a v2 line icon (currentColor)', () => {
  for (const [name, glyph] of Object.entries(BUILTIN_ICONS)) {
    assert.ok(ICON_FOR[glyph], `no icon for ${name} ${glyph}`);
    const svg = iconSvg(glyph);
    assert.match(svg, /^<svg /);
    assert.match(svg, /stroke="currentColor"/);
    assert.match(svg, /class="ui-icon"/);
  }
  for (const glyph of PRODUCT_TYPE_EMOJIS) {
    assert.ok(ICON_FOR[glyph], `no icon for palette ${glyph}`);
    assert.match(iconSvg(glyph), /^<svg /);
  }
});

test('inventory, filters, aisles and product-type settings use typeIcon/typeMark, not raw typeEmoji', () => {
  assert.match(app, /function typeGlyph\(emoji, size = 20\)/);
  assert.match(app, /function typeIcon\(value, size = 20\) \{ return typeGlyph\(typeEmoji\(value\), size\); \}/);
  assert.match(app, /function typeMark\(value, size = 18\)/);
  const mini = app.slice(app.indexOf('function renderMiniProduct'), app.indexOf('function renderInventoryCard'));
  const inv = app.slice(app.indexOf('function renderInventoryCard'), app.indexOf('function renderExpiryPill') > app.indexOf('function renderInventoryCard') ? app.indexOf('function renderExpiryPill') : app.indexOf('function renderMiniProduct') + 2000);
  assert.match(mini, /typeIcon\(item\.category/);
  assert.doesNotMatch(mini, /typeEmoji\(item\.category\)/);
  assert.match(app, /function renderInventoryCard[\s\S]*?typeIcon\(item\.category/);
  assert.match(app, /filter-category[\s\S]*?typeMark\(category, 16\)/);
  assert.doesNotMatch(app, /aria-hidden="true">\$\{typeEmoji\(category\)\}/);
  const aisle = app.slice(app.indexOf('function renderStoreBar'), app.indexOf('function renderShopping()'));
  assert.match(aisle, /typeMark\(category, 16\)/);
  assert.match(aisle, /typeMark\(group\.category, 16\)/);
  assert.match(app, /function renderBars[\s\S]*?row\.mark \|\| escapeHtml\(row\.label\)/);
  assert.match(app, /mark: typeMark\(row\.category, 16\)/);
  const card = app.slice(app.indexOf('const ptypeEmojiPicks'), app.indexOf('// ---------- v1.6.8'));
  assert.match(card, /typeMark\(c, 16\)/);
  assert.match(card, /typeGlyph\(e, 20\)/);
  assert.match(card, /typeGlyph\(c\.emoji \|\| PRODUCT_TYPE_DEFAULT_EMOJI, 18\)/);
  assert.match(css, /\.type-icon \.ui-icon/);
  assert.match(css, /\.filter-row \.filter-chip \{ display: inline-flex/);
  // native <select> stays text (emoji + name); SVG cannot render in options
  assert.match(app, /const typeOptions[\s\S]*?escapeHtml\(categoryLabel\(c\)\)/);
});
