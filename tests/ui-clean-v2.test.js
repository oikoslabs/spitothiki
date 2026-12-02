import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BAR_OPTIONS, barActive } from '../src/bar.js';
import { ICON_FOR, iconSvg } from '../src/icons.js';

test('every bottom-bar shortcut has a line icon; svg is decorative and uses currentColor', () => {
  for (const o of BAR_OPTIONS) assert.ok(ICON_FOR[o.icon], `no icon for ${o.id} ${o.icon}`);
  const svg = iconSvg('☕');
  assert.match(svg, /^<svg /); assert.match(svg, /aria-hidden="true"/); assert.match(svg, /stroke="currentColor"/); assert.match(svg, /fill="none"/);
  assert.equal(iconSvg('🦄'), '🦄'); // unknown glyph falls back to the emoji
});

test('bottom bar pill follows the open screen, the menu and the «Κινήσεις» sheet', () => {
  const ids = ['scan', 'list', 'extra', 'transport', 'all'];
  assert.deepEqual(barActive(ids, 'extras'), ['extra']);
  assert.deepEqual(barActive(ids, 'shopping'), ['list']);
  assert.deepEqual(barActive(ids, 'transport'), ['transport']);
  assert.deepEqual(barActive(ids, 'receipts'), ['scan']);
  assert.deepEqual(barActive(ids, 'overview'), ['all']);
  assert.deepEqual(barActive(ids, 'bills'), ['menu']);
  assert.deepEqual(barActive(ids, 'extras', 'menu'), ['menu']);
  assert.deepEqual(barActive(ids, 'extras', 'quick'), ['all']);
  assert.deepEqual(barActive(['view:pantry', 'view:calendar'], 'pantry'), ['view:pantry']);
  assert.deepEqual(barActive(['scan'], 'overview'), []);
});

test('true black (AMOLED): persisted in localStorage, exposed as data-true-black, styled only with dark', async () => {
  const store = {}; const root = { dataset: {} };
  globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; } };
  globalThis.document = { documentElement: root, querySelector: () => null };
  globalThis.window = { matchMedia: () => ({ matches: false }) };
  const { TRUE_BLACK_KEY, trueBlack, setTrueBlack, applyTheme } = await import('../src/theme.js');
  assert.equal(trueBlack(), false);
  setTrueBlack(true); assert.equal(store[TRUE_BLACK_KEY], '1'); assert.equal(root.dataset.trueBlack, '1'); assert.equal(trueBlack(), true);
  applyTheme('dark'); assert.equal(root.dataset.trueBlack, '1'); assert.equal(root.dataset.dark, '1');
  setTrueBlack(false); assert.equal(store[TRUE_BLACK_KEY], undefined); assert.equal(root.dataset.trueBlack, undefined);
  delete globalThis.localStorage; delete globalThis.document; delete globalThis.window;
  const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /\[data-dark="1"\]\[data-true-black="1"\][^{]*\{[^}]*--paper: #000;/);
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /spitothiki:true-black/);
});

test('settings has the labelled switch next to the theme chips', () => {
  const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.match(app, /id="true-black"[^>]*role="switch"|role="switch"[^>]*id="true-black"/);
  assert.match(app, /Καθαρό μαύρο \(AMOLED\)/);
  assert.ok(app.indexOf('data-action="set-theme"') < app.indexOf('id="true-black"') && app.indexOf('id="true-black"') < app.indexOf('id="text-size-label"'));
});
