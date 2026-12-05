import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BAR_OPTIONS } from '../src/bar.js';
import { ICON_FOR, iconSvg, paintMappedIcons } from '../src/icons.js';

const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const slice = (start, end) => app.slice(app.indexOf(start), app.indexOf(end));

test('settings bar editor and home choices use the same iconSvg source as the bottom bar', () => {
  const bar = slice('function renderQuickBar()', 'function renderBarCard()');
  assert.match(bar, /iconSvg\(o\.icon\)/);
  const editor = slice('function renderBarCard()', 'function runQuickAction');
  assert.match(editor, /iconSvg\(o\.icon, 20\)/);
  assert.match(editor, /iconSvg\(o\.icon, 18\)/);
  assert.doesNotMatch(editor, /aria-hidden="true">\$\{o\.icon\}/);
  const more = slice('function renderHomeMore()', 'function renderHomeCard()');
  assert.match(more, /iconSvg\(a\.icon, 18\)/);
  const home = slice('function renderHomeCard()', 'function renderHomeChanged');
  assert.match(home, /iconSvg\(a\.icon, 18\)/);
  assert.doesNotMatch(home, /aria-hidden="true">\$\{a\.icon\}/);
  for (const g of ['📖', '∑', '🎯', '📅']) {
    assert.match(home, new RegExp(`iconSvg\\('${g}', 18\\)`));
  }
  assert.match(app, /paintMappedIcons\(document\)/);
});

test('every settings / menu section glyph has a line icon, including budget and Telegram', () => {
  for (const o of BAR_OPTIONS) assert.ok(ICON_FOR[o.icon], `no icon for ${o.id} ${o.icon}`);
  for (const g of ['📖', '∑', '🎯', '📅', '📢', '☰', '⌂', '🏠']) {
    assert.ok(ICON_FOR[g], `no icon for ${g}`);
    assert.match(iconSvg(g), /^<svg /);
    assert.match(iconSvg(g), /stroke="currentColor"/);
  }
});

test('paintMappedIcons replaces a known glyph once with the same svg as iconSvg', () => {
  const el = { querySelector: () => null, textContent: '📷', innerHTML: '📷' };
  const root = { querySelectorAll: () => [el] };
  paintMappedIcons(root, 20);
  assert.equal(el.innerHTML, iconSvg('📷', 20));
  const again = el.innerHTML;
  el.querySelector = () => ({}); // already has svg.ui-icon
  paintMappedIcons(root, 20);
  assert.equal(el.innerHTML, again);
  const unknown = { querySelector: () => null, textContent: '🦄', innerHTML: '🦄' };
  paintMappedIcons({ querySelectorAll: () => [unknown] }, 20);
  assert.equal(unknown.innerHTML, '🦄');
});
