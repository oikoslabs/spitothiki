import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  RECEIPT_STOCK_KEY,
  shouldPromptReceiptStock,
  readReceiptStockPrompt,
  setReceiptStockPrompt,
  isReceiptNoise,
  normalizeStockName,
  extractStockCandidates,
  matchPantryItem,
  applyReceiptToPantry,
} from '../src/receipt-stock.js';
import { parseReceiptText } from '../src/receipt-photo.js';
import { parseMyData } from '../src/receipt.js';

const fixture = (name) => readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');

test('isReceiptNoise: skips bags, deposits, discounts, fees, totals, keeps real food/household items', () => {
  for (const noise of [
    'ΣΑΚΟΥΛΑ ΜΕΤΑΦΟΡΑΣ',
    'Περιβαλλοντικό τέλος σακούλας',
    'ΤΣΑΝΤΑ ΠΛΑΣΤΙΚΗ',
    'Εγγύηση φιάλης',
    'ΚΕΝΑ ΦΙΑΛΩΝ',
    'Έκπτωση προσφοράς',
    'Κουπόνι -1€',
    'Στρογγυλοποίηση',
    'Carrier bag',
    '12345',
    '€',
  ]) {
    assert.equal(isReceiptNoise(noise), true, `expected noise: ${noise}`);
  }
  for (const real of [
    'Γάλα φρέσκο 1L',
    'Φέτα ΠΟΠ 400γρ',
    'Χαρτί κουζίνας',
    'Απορρυπαντικό πιάτων',
    'Ψωμί ολικής',
    'Μακαρόνια Νο 6',
  ]) {
    assert.equal(isReceiptNoise(real), false, `expected real item: ${real}`);
  }
});

test('extractStockCandidates: filters noise and merges duplicate lines in same receipt', () => {
  const res = extractStockCandidates([
    { name: 'Γάλα 1L', quantity: 1, unit: 'τεμ.', category: 'Γαλακτοκομικά' },
    { name: 'ΣΑΚΟΥΛΑ ΜΕΤΑΦΟΡΑΣ', quantity: 2, unit: 'τεμ.', category: 'Άλλο' },
    { name: 'γάλα 1l', quantity: 2, unit: 'τεμ.', category: 'Γαλακτοκομικά' },
    { name: 'Εγγύηση φιάλης', quantity: 1, unit: 'τεμ.', category: 'Άλλο' },
    { name: 'Ψωμί', quantity: 1, unit: 'τεμ.', category: 'Αρτοσκευάσματα' },
  ]);
  assert.equal(res.skippedCount, 2);
  assert.equal(res.items.length, 2);
  assert.equal(res.items[0].name, 'Γάλα 1L');
  assert.equal(res.items[0].quantity, 3);
  assert.equal(res.items[1].name, 'Ψωμί');
});

test('matchPantryItem & applyReceiptToPantry: matches normalized Greek names, increments existing, creates new', () => {
  const pantry = [
    { id: 'p1', name: 'Φέτα ΠΟΠ', quantity: 1, unit: 'τεμ.', minimum: 0, category: 'Γαλακτοκομικά' },
    { id: 'p2', name: 'Καφές ελληνικός', quantity: 2, unit: 'τεμ.', minimum: 1, category: 'Άλλο' },
  ];
  assert.equal(normalizeStockName('Καφές Ελληνικός!'), 'καφεσ ελληνικοσ');
  assert.equal(matchPantryItem(pantry, { name: 'ΦΕΤΑ ΠΟΠ', unit: 'τεμ.' })?.id, 'p1');
  assert.equal(matchPantryItem(pantry, { name: 'καφες ελληνικος', unit: 'τεμ.' })?.id, 'p2');

  const out = applyReceiptToPantry(pantry, [
    { name: 'ΦΕΤΑ ΠΟΠ', quantity: 2, unit: 'τεμ.', category: 'Γαλακτοκομικά' },
    { name: 'Μακαρόνια', quantity: 3, unit: 'τεμ.', category: 'Ζυμαρικά' },
  ], '2027-01-10T10:00:00Z');

  assert.equal(out.merged, 1);
  assert.equal(out.added, 1);
  assert.equal(out.items.length, 3);
  assert.equal(out.items.find((i) => i.id === 'p1').quantity, 3);
  assert.equal(out.items.find((i) => i.name === 'Μακαρόνια').quantity, 3);
  // Original array untouched (safe for Undo)
  assert.equal(pantry[0].quantity, 1);
});

test('receipt-stock preference: defaults to ask, remembers never, toggleable back on', () => {
  const store = new Map();
  const mockStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
  assert.equal(shouldPromptReceiptStock(null), true);
  assert.equal(readReceiptStockPrompt(mockStorage), true);
  setReceiptStockPrompt(false, mockStorage);
  assert.equal(store.get(RECEIPT_STOCK_KEY), 'never');
  assert.equal(readReceiptStockPrompt(mockStorage), false);
  setReceiptStockPrompt(true, mockStorage);
  assert.equal(readReceiptStockPrompt(mockStorage), true);
});

test('repo receipt fixtures: photo OCR and XML receipts parse cleanly into stock candidates without regression', () => {
  const photo = parseReceiptText(fixture('receipt-photo-ocr.txt'));
  assert.ok(photo.lines.length > 0, 'photo fixture should still parse lines');
  const photoStock = extractStockCandidates(photo.lines);
  assert.ok(photoStock.items.length > 0);
  assert.ok(photoStock.items.every((i) => !isReceiptNoise(i.name)));

  const xml = parseMyData(fixture('receipt-mydata.xml'));
  assert.ok(xml.lines.length > 0, 'xml fixture should still parse lines');
  const xmlStock = extractStockCandidates(xml.lines);
  assert.ok(xmlStock.items.length > 0);
});
