import test from 'node:test';
import assert from 'node:assert/strict';
import { createBill, validRf } from '../src/bills.js';
import {
  BILL_PAY_PAGES, BILL_PAY_TOAST, billRfCode, canOfferBillPay, compactRf,
  copyBillRf, isOfficialPayPage, officialPayPage, openOfficialPayPage, showRfFallback
} from '../src/bill-pay.js';

const now = '2026-12-04T10:00:00.000Z';
const RF = 'RF18539007547034';
const RF_SPACED = 'RF18 5390 0754 7034';

const bill = (over = {}) => createBill({
  name: 'Δοκιμαστικός λογαριασμός', amount: 12.3, due: '2026-12-20', reference: RF, ...over
}, now);

test('bill-pay: compactRf and billRfCode accept a valid fictional RF', () => {
  assert.equal(validRf(RF_SPACED), true);
  assert.equal(compactRf(RF_SPACED), RF);
  assert.equal(billRfCode({ reference: RF_SPACED }), RF);
  assert.equal(billRfCode({ reference: RF }), RF);
  assert.equal(billRfCode({ reference: 'RF19539007547034' }), '');
  assert.equal(billRfCode({ reference: '2027031510472836' }), '');
  assert.equal(billRfCode({ reference: '' }), '');
  assert.equal(billRfCode(null), '');
});

test('bill-pay: canOfferBillPay only for unpaid bills with a valid RF', () => {
  assert.equal(canOfferBillPay(bill()), true);
  assert.equal(canOfferBillPay(bill({ autoPay: true })), true);
  assert.equal(canOfferBillPay(bill({ paid: true })), false);
  assert.equal(canOfferBillPay(bill({ reference: '' })), false);
  assert.equal(canOfferBillPay(bill({ reference: '1234567890123456' })), false);
});

test('bill-pay: officialPayPage maps only verified Greek providers', () => {
  assert.equal(officialPayPage('ΕΥΔΑΠ σπίτι'), 'https://www.eydap.gr/MyAccount/PayUnregisteredBill/');
  assert.equal(officialPayPage('eydap'), 'https://www.eydap.gr/MyAccount/PayUnregisteredBill/');
  assert.equal(officialPayPage('Ε.Υ.Δ.Α.Π.'), 'https://www.eydap.gr/MyAccount/PayUnregisteredBill/');
  assert.equal(officialPayPage('ΕΥΑΘ Θεσσαλονίκη'), 'https://portal.eyath.gr/');
  assert.equal(officialPayPage('EYATH'), 'https://portal.eyath.gr/');
  assert.equal(officialPayPage('Protergia ρεύμα'), 'https://www.protergia.gr/eksuphrethsh-pelatwn/online-plirwmi-logariasmou/');
  assert.equal(officialPayPage('Προτέργια'), 'https://www.protergia.gr/eksuphrethsh-pelatwn/online-plirwmi-logariasmou/');
  assert.equal(officialPayPage('ΗΡΩΝ'), 'https://mypayment.heron.gr/');
  assert.equal(officialPayPage('Heron energy'), 'https://mypayment.heron.gr/');
});

test('bill-pay: unverified or unknown providers have no page (copy only)', () => {
  for (const name of ['ΔΕΗ', 'DEI', 'COSMOTE', 'OTE', 'Telekom', 'Vodafone', 'Nova', 'Elpedison', 'ΑΑΔΕ', 'Netflix', 'Ενοίκιο', '']) {
    assert.equal(officialPayPage(name), '', name);
  }
  assert.equal(officialPayPage(), '');
});

test('bill-pay: mapping is a small https list on official domains, no RF in the URL', () => {
  assert.ok(BILL_PAY_PAGES.length >= 1 && BILL_PAY_PAGES.length <= 12);
  const ids = new Set();
  for (const row of BILL_PAY_PAGES) {
    assert.match(row.url, /^https:\/\//);
    assert.equal(new URL(row.url).username, '');
    assert.doesNotMatch(row.url, /RF|reference|afm|iban/i);
    assert.ok(isOfficialPayPage(row.url));
    assert.ok(!ids.has(row.id), row.id);
    ids.add(row.id);
  }
  assert.equal(isOfficialPayPage('https://epos.dias.com.gr/emerchant/dei-paybill/input.html'), false);
  assert.equal(isOfficialPayPage('https://evil.example/'), false);
  assert.equal(isOfficialPayPage(''), false);
});

test('bill-pay: copyBillRf writes the compact RF and never puts it in the pay URL', async () => {
  let written = '';
  const clipboard = { writeText: async (text) => { written = text; } };
  const result = await copyBillRf(bill({ name: 'ΕΥΔΑΠ' }), { clipboard, document: null });
  assert.equal(result.ok, true);
  assert.equal(result.copied, true);
  assert.equal(result.fallback, false);
  assert.equal(result.rf, RF);
  assert.equal(written, RF);
  assert.equal(result.payUrl, 'https://www.eydap.gr/MyAccount/PayUnregisteredBill/');
  assert.doesNotMatch(result.payUrl, /RF18|5390|0754|7034/i);
});

test('bill-pay: copyBillRf falls back to a select-text box when clipboard is missing', async () => {
  const created = [];
  const input = {
    focus() { this.focused = true; },
    select() { this.selected = true; },
    setSelectionRange(a, b) { this.range = [a, b]; },
    setAttribute(name, value) { this.attrs = { ...this.attrs, [name]: value }; },
    attrs: {}
  };
  const wrap = { className: '', append(...nodes) { this.children = nodes; } };
  const doc = {
    execCommand: (cmd) => cmd === 'copy',
    querySelectorAll: () => [],
    createElement(tag) {
      if (tag === 'input') { created.push(input); return input; }
      if (tag === 'label') return wrap;
      if (tag === 'span') return { textContent: '' };
      return {};
    }
  };
  const mount = { appendChild(el) { this.child = el; return el; } };
  const result = await copyBillRf(bill({ name: 'ΔΕΗ' }), { clipboard: null, document: doc, mount });
  assert.equal(result.ok, true);
  assert.equal(result.copied, true);
  assert.equal(result.fallback, true);
  assert.equal(result.payUrl, '');
  assert.equal(input.value, RF);
  assert.equal(input.focused, true);
  assert.equal(input.selected, true);
  assert.deepEqual(input.range, [0, RF.length]);
  assert.equal(mount.child, wrap);
});

test('bill-pay: clipboard rejection also uses the fallback box', async () => {
  const clipboard = { writeText: async () => { throw new Error('denied'); } };
  const doc = {
    execCommand: () => false,
    querySelectorAll: () => [],
    createElement(tag) {
      if (tag === 'input') return { focus() {}, select() {}, setSelectionRange() {}, setAttribute() {}, value: '', type: '' };
      if (tag === 'label') return { className: '', append() {} };
      return { textContent: '' };
    }
  };
  const mount = { appendChild(el) { this.child = el; return el; } };
  const result = await copyBillRf(bill(), { clipboard, document: doc, mount });
  assert.equal(result.ok, true);
  assert.equal(result.fallback, true);
  assert.equal(result.copied, false);
  assert.ok(mount.child);
});

test('bill-pay: copyBillRf is a no-op without a valid RF and does not open a page', async () => {
  const clipboard = { writeText: async () => { throw new Error('should not run'); } };
  const result = await copyBillRf(bill({ reference: 'not-an-rf' }), { clipboard });
  assert.deepEqual(result, { ok: false, rf: '', copied: false, fallback: false, payUrl: '' });
});

test('bill-pay: openOfficialPayPage only opens allow-listed official URLs, without the RF', () => {
  const opened = [];
  const open = (...args) => opened.push(args);
  assert.equal(openOfficialPayPage('https://portal.eyath.gr/', open), true);
  assert.deepEqual(opened[0], ['https://portal.eyath.gr/', '_blank', 'noopener,noreferrer']);
  assert.equal(openOfficialPayPage('https://evil.example/?rf=' + RF, open), false);
  assert.equal(openOfficialPayPage('', open), false);
  assert.equal(opened.length, 1);
});

test('bill-pay: showRfFallback writes the code only as an input value (no HTML interpolation)', () => {
  const nodes = [];
  const input = { setAttribute() {}, value: '', type: '' };
  const cap = { textContent: '' };
  const wrap = { className: '', append(...n) { this.kids = n; } };
  const doc = {
    querySelectorAll: () => [],
    createElement(tag) {
      if (tag === 'input') return input;
      if (tag === 'span') return cap;
      if (tag === 'label') return wrap;
      return {};
    }
  };
  const mount = { appendChild(el) { nodes.push(el); return el; } };
  const el = showRfFallback(doc, RF, mount);
  assert.equal(el, input);
  assert.equal(input.value, RF);
  assert.equal(cap.textContent, 'Κωδικός πληρωμής');
  assert.equal(nodes[0], wrap);
  assert.ok(!Object.values(input).some((v) => typeof v === 'string' && v.includes('<')));
});

test('bill-pay: toast string does not mention RF jargon in the i18n key', () => {
  assert.match(BILL_PAY_TOAST, /κωδικός πληρωμής/i);
  assert.doesNotMatch(BILL_PAY_TOAST, /\bRF\b/);
});

test('bill-pay: «Πληρώθηκε» (bill-pay) and «Πλήρωσε» (bill-rf-pay) stay separate actions', async () => {
  const { readFileSync } = await import('node:fs');
  const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.match(app, /data-action="bill-pay" data-id="\$\{escapeHtml\(bill\.id\)\}">✓ Πληρώθηκε<\/button>/);
  assert.match(app, /action === 'bill-pay'\) \{\s*const \{ bills, next \} = payBill\(/);
  assert.match(app, /action === 'bill-rf-pay'\)/);
  assert.doesNotMatch(app, /stopPropagation\(\)[^\n]*bill/);
});

test('bill-pay: auto theme only darkens the «Πλήρωσε» pill when the phone is in dark mode', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const lines = css.split('\n').filter((l) => l.includes(':root:not([data-theme="light"]) .bill-actions .bill-rf-pay'));
  assert.ok(lines.length >= 1);
  for (const line of lines) assert.match(line, /@media \(prefers-color-scheme: dark\)/);
});

test('bill-pay: mark-paid toast and next-card highlight are wired', async () => {
  const { readFileSync } = await import('node:fs');
  const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(app, /billPaidToast\(next, formatDate\)/);
  assert.match(app, /showToast\(t\(msg\.key, msg\.vars\), \{ ms: 6500 \}\)/);
  assert.match(app, /highlightNewBill\(next\?\.id\)/);
  assert.match(app, /prefers-reduced-motion: reduce/);
  assert.match(css, /\.bill-row\.is-new/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /bill-new-glow/);
});
