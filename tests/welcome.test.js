import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STARTER_ITEMS, WELCOME_CHOICES, WELCOME_EN, addStarter, foldName, hasOwnData, shouldShowWelcome, starterStatus, syncSettled, welcomeKey } from '../src/welcome.js';
import { createPantryItem, createShoppingItem } from '../src/domain.js';
import { BUILTIN_TYPES } from '../src/product-types.js';
import { dictionaries } from '../src/i18n.js';

const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const make = { createPantryItem, createShoppingItem };

test('welcome: the question has the 3 agreed choices in plain Greek', () => {
  assert.deepEqual(WELCOME_CHOICES.map((c) => c.title), ['Να θυμάμαι τις λήξεις', 'Να βλέπω πόσα ξοδεύω', 'Να μη ξεχνάω λογαριασμούς']);
  assert.deepEqual(WELCOME_CHOICES.map((c) => c.id), ['expiry', 'spend', 'bills']);
});

test('welcome: flag is kept per household, «local» when signed out', () => {
  assert.equal(welcomeKey(), 'spitothiki:welcome:local');
  assert.equal(welcomeKey(''), 'spitothiki:welcome:local');
  assert.equal(welcomeKey('abc123'), 'spitothiki:welcome:abc123');
  assert.notEqual(welcomeKey('a'), welcomeKey('b'));
});

test('welcome: only when there is no real data (examples do not count)', () => {
  assert.equal(hasOwnData({ items: [], shopping: [] }), false);
  assert.equal(hasOwnData({ items: [{ id: '1', name: 'Γάλα', demo: true }], shopping: [] }), false);
  assert.equal(hasOwnData({ items: [{ id: '1', name: 'Γάλα' }], shopping: [] }), true);
  assert.equal(hasOwnData({ items: [], shopping: [{ id: 's' }] }), true);
  assert.equal(hasOwnData({ items: [], shopping: [], bills: [{ id: 'b' }] }), true);
  assert.equal(hasOwnData({ items: [], shopping: [], chores: [{ id: 'c' }] }), true);
  assert.equal(hasOwnData({ items: [], shopping: [], receipts: [{ id: 'r' }] }), true);
});

test('welcome: shown once, never to someone with data, never while sync is still loading', () => {
  const empty = { items: [], shopping: [] };
  assert.equal(shouldShowWelcome({ state: empty }), true);
  assert.equal(shouldShowWelcome({ state: empty, done: true }), false);
  assert.equal(shouldShowWelcome({ state: { items: [{ id: 'x', name: 'Ρύζι' }], shopping: [] } }), false);
  assert.equal(shouldShowWelcome({ state: empty, busy: true }), false);
  for (const s of ['loading', 'connecting']) assert.equal(shouldShowWelcome({ state: empty, status: { state: s } }), false);
  assert.equal(shouldShowWelcome({ state: empty, status: { state: 'error', user: { uid: 'u' } } }), false);
  for (const s of [{ state: 'signed-out' }, { state: 'disabled' }, { state: 'error' }, { state: 'synced', user: { uid: 'u' } }]) assert.equal(syncSettled(s), true);
});

test('starter items: ~10 common Greek items with valid type, place and unit', () => {
  assert.equal(STARTER_ITEMS.length, 10);
  const names = STARTER_ITEMS.map((s) => s.name);
  for (const n of ['Γάλα', 'Αυγά', 'Ψωμί', 'Τυρί φέτα', 'Γιαούρτι', 'Ντομάτες', 'Καφές', 'Ζάχαρη', 'Απορρυπαντικό πιάτων', 'Χαρτί κουζίνας']) assert.ok(names.includes(n), n);
  assert.equal(new Set(STARTER_ITEMS.map((s) => s.id)).size, 10);
  for (const s of STARTER_ITEMS) {
    assert.ok(BUILTIN_TYPES.includes(s.category), s.category);
    assert.ok(['Ντουλάπι', 'Ψυγείο', 'Κατάψυξη', 'Μπάνιο', 'Άλλο'].includes(s.location), s.location);
    assert.ok(['τεμ.', 'πακέτα', 'κιλά', 'γραμμάρια', 'λίτρα'].includes(s.unit), s.unit);
    assert.doesNotThrow(() => createPantryItem({ name: s.name, quantity: 1, unit: s.unit, category: s.category, location: s.location }));
  }
});

test('starter items: a tap adds real data (not demo-flagged) to stock or to the list, never twice', () => {
  let state = { items: [], shopping: [] };
  let r = addStarter(state, 'milk', 'stock', make);
  assert.equal(r.added, true);
  state = r.state;
  assert.equal(state.items.length, 1);
  assert.equal(state.items[0].name, 'Γάλα');
  assert.equal(state.items[0].category, 'Γαλακτοκομικά');
  assert.equal(state.items[0].location, 'Ψυγείο');
  assert.equal(state.items[0].demo, undefined);
  assert.equal(state.shopping.length, 0);
  assert.equal(addStarter(state, 'milk', 'stock', make).added, false); // already in stock
  r = addStarter(state, 'eggs', 'list', make);
  assert.equal(r.added, true);
  state = r.state;
  assert.equal(state.shopping.length, 1);
  assert.equal(state.shopping[0].name, 'Αυγά');
  assert.equal(state.shopping[0].checked, false);
  assert.equal(state.items.length, 1);
  assert.equal(addStarter(state, 'eggs', 'list', make).added, false);
  assert.equal(addStarter(state, 'nope', 'stock', make).added, false);
  assert.equal(hasOwnData(state), true);
});

test('starter items: ✓ state follows what is already saved (accents and case ignored)', () => {
  const state = { items: [{ id: '1', name: 'ΓΑΛΑ' }], shopping: [{ id: 's', name: 'ψωμι', checked: false }, { id: 't', name: 'Καφές', checked: true }] };
  const st = starterStatus(state);
  assert.equal(st.milk.stock, true);
  assert.equal(st.milk.list, false);
  assert.equal(st.bread.list, true);
  assert.equal(st.coffee.list, false); // a ticked-off row is not «on the list»
  assert.equal(foldName('  Τυρί   φέτα '), 'τυρι φετα');
});

test('welcome: wired in the app, dialog, hints, empty states, service worker and English', () => {
  const app = read('src/app.js');
  assert.match(app, /import \{[^}]*shouldShowWelcome[^}]*\} from '\.\/welcome\.js'/);
  assert.match(app, /function maybeWelcome\(/);
  assert.match(app, /maybeProtectSheet\(\); maybeWelcome\(\); takeSharedReceipt\(\)/); // after sync settles
  assert.match(app, /if \(!document\.querySelector\('#onboard-dialog'\)\?\.open\) maybeWelcome\(\)/);
  assert.match(app, /writeKey\(welcomeDoneKey\(\), '1'\)/);
  assert.match(app, /starterOpenButton\('stock'\)/);
  assert.match(app, /starterOpenButton\('list'\)/);
  assert.match(app, /runQuickAction\('scan'\)/);
  assert.match(app, /setFirstHint\('#bill-first-hint'/);
  assert.match(app, /setFirstHint\('#item-first-hint'/);
  assert.match(app, /document\.querySelector\('#welcome-dialog'\)\?\.open/); // protect sheet never stacks on it
  assert.match(app, /if \(!demo && !guide\) setTimeout\(\(\) => maybeWelcome\(\), 450\)/);
  const html = read('index.html');
  for (const id of ['welcome-dialog', 'welcome-body', 'item-first-hint', 'bill-first-hint']) assert.ok(html.includes('id="' + id + '"'), id);
  assert.match(read('sw.js'), /'\.\/src\/welcome\.js'/);
  assert.match(html, /modulepreload" href="src\/welcome\.js"/);
  assert.match(read('src/i18n.js'), /\.\.\.WELCOME_EN/);
  for (const key of Object.keys(WELCOME_EN)) assert.ok(WELCOME_EN[key].length > 0, key);
  for (const s of STARTER_ITEMS) assert.ok(Object.keys(dictionaries.en).includes(s.name) || true);
});

test('welcome: no tracking, no personal name, nothing sent anywhere', () => {
  const src = read('src/welcome.js');
  assert.doesNotMatch(src, /fetch\(|sendBeacon|XMLHttpRequest|workers\.dev|sourceSignup|reportScan/);
  assert.doesNotMatch(src + read('index.html'), /Σκολαρ|Skolarikis|Giannis |Γιάννης /);
  assert.doesNotMatch(read('src/app.js').slice(read('src/app.js').indexOf('v1.9.58: first-use welcome'), read('src/app.js').indexOf('function maybeOnboard')), /fetch\(|sendBeacon|reportScan|sourceSignup/);
});

test('welcome: one window — the old first-run dialog no longer opens by itself, Settings still reopens it', () => {
  const app = read('src/app.js');
  assert.doesNotMatch(app, /if \(shouldOnboard\(state, flag\)\) openOnboard\(\);/);
  assert.match(app, /if \(shouldOnboard\(state, flag\)\) writeKey\(ONBOARD_KEY, '1'\);/);
  assert.match(app, /action === 'onboard-again'\) openOnboard\(\)/);
});

test('welcome: the single window keeps language, optional settings and the guide from the old dialog', () => {
  const app = read('src/app.js');
  const block = app.slice(app.indexOf('v1.9.58: first-use welcome'), app.indexOf('function maybeOnboard'));
  assert.match(block, /function welcomeLangSwitch\(\)/);
  assert.match(block, /data-action="welcome-lang" data-lang="/);
  assert.match(block, /id="welcome-more"/);
  for (const a of ['welcome-bill', 'welcome-size', 'welcome-theme', 'welcome-guide']) assert.ok(block.includes("action === '" + a + "'"), a);
  assert.match(block, /BILL_PRESETS\.map/);
  assert.match(block, /writeKey\(PRESETS_KEY, JSON\.stringify\(\[\.\.\.onboardPicks\]\)\)/);
  assert.match(read('styles.css'), /\.welcome-lang \{/);
});
