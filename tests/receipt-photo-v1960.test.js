// v1.9.60: tolerant parsing of OCR text from ordinary Greek receipt photos (sanitized, invented fixtures only).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseReceiptText, parseItemLine, normalizeLine, joinSpacedMoney, keyText, findReceiptTotal, findReceiptDate, photoError, photoFailReason, PHOTO_FAIL_REASONS, ocrReceipt } from '../src/receipt-photo.js';
import { SCAN_REASONS, scanFailReason, sendScanEvent, reportScan } from '../src/source.js';
import { photoFailPrefill } from '../src/manual-expense.js';

const fx = (f) => readFileSync(new URL('./fixtures/' + f, import.meta.url), 'utf8');
const rows = (s) => s.split('\n');

test('photo v1.9.60: noisy fuel OCR (ΣΥΝΟΛΟ read as 0,00, Latin look-alikes) -> total from net + ΦΠΑ', () => {
  const r = parseReceiptText(fx('receipt-photo-ocr-noisy-fuel.txt'));
  assert.equal(r.total, 50);
  assert.equal(r.date, '2026-11-14');
  assert.equal(r.issuerName, 'GU GAS DOKIMH');
});

test('photo v1.9.60: clean fuel text still gives 50,00', () => {
  assert.equal(parseReceiptText(fx('receipt-fuel-photo-ocr.txt')).total, 50);
});

test('photo v1.9.60: ΣΥΝΟΛΟ with the Σ cut off, amount on the next line; no total word as shop name', () => {
  const r = parseReceiptText(fx('receipt-photo-ocr-noisy-supermarket.txt'));
  assert.equal(r.total, 10.88);
  assert.equal(r.issuerName, '');
});

test('photo v1.9.60: VAT category letters, spaced prices, € signs, dd.mm.yy date, ΜΕΤΡΗΤΑ − ΡΕΣΤΑ', () => {
  const r = parseReceiptText(fx('receipt-photo-ocr-letter-vat.txt'));
  assert.deepEqual(r.lines.map((l) => [l.price, l.vat]), [[1.89, 13], [2.15, 13], [3.4, 24], [4.9, 24]]);
  assert.equal(r.date, '2026-12-02');
  assert.equal(r.total, 12.34);
  assert.equal(r.totalMismatch, false);
  assert.equal(r.issuerName, 'ΜΙΝΙ ΜΑΡΚΕΤ ΔΟΚΙΜΗΣ');
});

test('photo v1.9.60: total keywords and fallbacks', () => {
  assert.equal(findReceiptTotal(['ΠΛΗΡΩΤΕΟ 12,30']), 12.3);
  assert.equal(findReceiptTotal(['ΣΥΝ0Λ0: 7,10 ΕΥΡΩ']), 7.1);
  assert.equal(findReceiptTotal(['Σύνολο ΦΠΑ: 1,84', 'ΣΥΝΟΛΟ', '16,00']), 16);
  assert.equal(findReceiptTotal(['ΚΑΘΑΡΗ ΑΞΙΑ 10,00', 'ΦΠΑ 24% 2,40']), 12.4);
  assert.equal(findReceiptTotal(['ΧΡΕΩΣΤΙΚΗ ΚΑΡΤΑ 33,15']), 33.15);
  assert.equal(findReceiptTotal(['ΜΕΤΡΗΤΑ 50,00']), 50);
  assert.equal(findReceiptTotal(['ΣΥΝ. ΠΟΣΟΤΗΤΑΣ 3,00', 'Πλήθος γραμμών 2']), 0);
  assert.equal(findReceiptTotal(['ΣΥΝΟΛΟ 1 ,5O']), 1.5);
});

test('photo v1.9.60: helpers for OCR noise', () => {
  assert.equal(joinSpacedMoney('ΓΑΛΑ 1 ,89 13'), 'ΓΑΛΑ 1,89 13');
  assert.equal(joinSpacedMoney('ΨΩΜΙ 2, 15'), 'ΨΩΜΙ 2,15');
  assert.equal(normalizeLine('ΝΕΡΟ 0 ,60 €  13'), 'ΝΕΡΟ 0,60 13');
  assert.equal(keyText('KABAPH αξία'), 'ΚΑΒΑΡΗ ΑΞΙΑ');
  assert.equal(findReceiptDate(['ΗΜ-ΩΡΑ: 14 / 11 / 2026']), '2026-11-14');
  assert.equal(findReceiptDate(['ΗΜΕΡ 31/02/26', '32/13/2026']), '');
  assert.match(parseItemLine('ΖΥΜΑΡΙΚΑ 5θθγρ 1 x 0,99 0,99 13').name, / 500γρ$/);
  assert.equal(parseItemLine('ΣΥΝΟΛΟ 8,48 Β'), null);
  assert.equal(parseItemLine('ΚΑΡΤΑ 8,48 Α'), null);
  assert.equal(parseItemLine('ΝΕΡΟ 0,60 13,00%').price, 0.6);
});

test('photo v1.9.60: fail reasons are a fixed list, shared by the app and the count', () => {
  assert.deepEqual(PHOTO_FAIL_REASONS, SCAN_REASONS);
  assert.equal(photoFailReason(photoError('x', 'image_load')), 'image_load');
  assert.equal(photoFailReason(new Error('?')), 'ocr_error');
  assert.equal(scanFailReason('no_items_no_total'), 'no_items_no_total');
  assert.equal(scanFailReason('ΑΠΟΔΕΙΞΗ 12,30'), 'ocr_error');
});

test('photo v1.9.60: OCR errors carry a reason code', async () => {
  const OrigImage = globalThis.Image; const OrigURL = globalThis.URL;
  globalThis.URL = Object.assign(function () {}, { createObjectURL: () => 'blob:x', revokeObjectURL: () => {} });
  globalThis.Image = class { set src(_) { queueMicrotask(() => this.onerror()); } };
  try { await assert.rejects(ocrReceipt({}, { recognizeImpl: async () => ({ text: '', confidence: 0 }) }), (e) => e.code === 'image_load'); }
  finally { globalThis.Image = OrigImage; globalThis.URL = OrigURL; }
});

test('photo v1.9.60: the anonymous count sends a reason only for a failed scan', async () => {
  const bodies = [];
  const fetchImpl = async (_u, o) => { bodies.push(JSON.parse(o.body)); return { ok: true }; };
  const opts = { fetchImpl, online: true, origin: 'https://spitothiki.web.app' };
  await sendScanEvent({ type: 'other', success: false, via: 'photo', ms: 4321, reason: 'no_items_no_total' }, opts);
  await sendScanEvent({ type: 'other', success: true, via: 'photo', ms: 10, reason: 'ocr_error' }, opts);
  await sendScanEvent({ type: 'other', success: false, via: 'photo', reason: 'ΣΥΝΟΛΟ 12,00' }, opts);
  assert.deepEqual(bodies[0], { type: 'other', store: '', success: false, via: 'photo', ms: 4321, reason: 'no_items_no_total' });
  assert.equal('reason' in bodies[1], false);
  assert.equal('reason' in bodies[2], false);
  assert.ok(JSON.stringify(bodies[0]).length < 200);
  const sent = [];
  await reportScan({ receipt: {}, success: false, via: 'photo', ms: 900, reason: 'ocr_load' }, { storage: { getItem: () => '[]', setItem() {} }, sendScan: async (e) => { sent.push(e); return true; } });
  assert.equal(sent[0].reason, 'ocr_load');
  assert.equal(sent[0].ms, 900);
});

test('photo v1.9.60: manual-entry prefill after a failed photo', () => {
  assert.deepEqual(photoFailPrefill(null, '2026-12-15'), { reason: 'photo' });
  assert.deepEqual(photoFailPrefill({ total: 0, date: '2026-12-14', issuerName: 'ΦΟΥΡΝΟΣ ΔΟΚΙΜΗΣ' }, '2026-12-15'), { reason: 'photo', date: '2026-12-14', store: 'ΦΟΥΡΝΟΣ ΔΟΚΙΜΗΣ' });
  assert.deepEqual(photoFailPrefill({ total: 12.5, date: '2027-01-01', issuerName: 'Ab' }, '2026-12-15'), { reason: 'photo', amount: '12.50' });
});

test('v1.9.60 release: version, cache v180 and the photo-fail wiring', () => {
  const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  assert.match(read('package.json'), /"version": "1\.9\.60"/);
  const html = read('index.html');
  assert.equal((html.match(/data-no-i18n>1\.9\.60</g) || []).length, 2);
  assert.match(html, /src\/app\.js\?v=180/);
  assert.match(read('sw.js'), /CACHE_VERSION = 'v180';/);
  const app = read('src/app.js');
  assert.match(app, /reason: scanFailReason\(error\?\.code\)/);
  assert.match(app, /openManualExpense\(photoFailPrefill\(photoRead, localDateKey\(\)\)\)/);
  assert.match(app, /if \(m\.reason === 'photo'\) note = photoFailNote\(m\);/);
  assert.match(app, /'no_items_no_total'\)/);
});
