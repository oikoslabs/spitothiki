// Receipt → pantry stock: noise filtering, normalized Greek matching, batch stock update, and preference.
import { MAX_QUANTITY, createPantryItem, normalizeSearch, normalizeUnit } from './domain.js';

export const RECEIPT_STOCK_KEY = 'spitothiki:receipt-stock-prompt';

export function shouldPromptReceiptStock(raw) {
  return raw !== 'never' && raw !== '0' && raw !== 'false';
}

export function readReceiptStockPrompt(storage) {
  try {
    const s = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    return shouldPromptReceiptStock(s?.getItem(RECEIPT_STOCK_KEY));
  } catch {
    return true;
  }
}

export function setReceiptStockPrompt(enabled, storage) {
  try {
    const s = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!s) return Boolean(enabled);
    if (enabled) s.removeItem(RECEIPT_STOCK_KEY);
    else s.setItem(RECEIPT_STOCK_KEY, 'never');
  } catch {}
  return Boolean(enabled);
}

// Normalize Greek/Latin names for comparison: strip accents, lowercase, final sigma → σ, collapse punctuation & spaces.
export function normalizeStockName(name) {
  return normalizeSearch(String(name || ''))
    .replace(/[^a-zα-ω0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

// Non-food/household receipt noise: carrier bags, environmental bag fee, bottle deposits, discounts, coupons, delivery, totals.
const NOISE_PATTERNS = [
  /(?:^|\s)σακουλ/,
  /(?:^|\s)τσαντ/,
  /(?:^|\s)περιβαλλοντικ/,
  /(?:^|\s)τελοσ\s+σακουλ/,
  /(?:^|\s)πλαστικ[ηο]\s+σακουλ/,
  /(?:^|\s)carrier\s*bag(?:\s|$)/,
  /(?:^|\s)plastic\s*bag(?:\s|$)/,
  /^bag(?:\s|$)/,
  /(?:^|\s)εγγυησ/,
  /(?:^|\s)επιστροφ/,
  /(?:^|\s)κενα(?:\s|$)/,
  /(?:^|\s)κενεσ(?:\s|$)/,
  /(?:^|\s)deposit(?:\s|$)/,
  /(?:^|\s)εκπτωσ/,
  /(?:^|\s)κουπον/,
  /(?:^|\s)δωροεπιταγ/,
  /(?:^|\s)voucher(?:\s|$)/,
  /(?:^|\s)discount(?:\s|$)/,
  /(?:^|\s)στρογγυλοποιησ/,
  /(?:^|\s)μεταφορικ/,
  /(?:^|\s)εξοδα\s+αποστολ/,
  /(?:^|\s)παραδοσ/,
  /(?:^|\s)delivery(?:\s|$)/,
  /(?:^|\s)φιλοδωρημ/,
  /^tip(?:\s|$)/,
  /(?:^|\s)χρεωσ/,
  /(?:^|\s)υπηρεσι/,
  /^φ\s*π\s*α(?:\s|$)/,
  /^φοροσ(?:\s|$)/,
  /^τελοσ(?:\s|$)/,
  /^συνολ/,
  /^μετρητ/,
  /^καρτ/,
  /^ρεστ/,
  /^πληρωτ/,
  /^αλλαγ/
];

export function isReceiptNoise(name) {
  const raw = String(name || '').trim();
  if (raw.length < 2) return true;
  if (/^[\d\s.,€$%+\-/*:=#]+$/.test(raw)) return true;
  const norm = normalizeStockName(raw);
  if (norm.length < 2) return true;
  if (/^\d+$/.test(norm)) return true;
  return NOISE_PATTERNS.some((re) => re.test(norm));
}

const roundQty = (n) => Math.round((Number(n) || 0) * 1000) / 1000;

// Extract clean, deduplicated pantry stock candidates from receipt lines.
export function extractStockCandidates(lines = []) {
  const byKey = new Map();
  const items = [];
  let skippedCount = 0;

  for (const line of lines || []) {
    const name = String(line?.name || '').trim();
    if (!name || isReceiptNoise(name)) {
      if (name) skippedCount += 1;
      continue;
    }
    const rawQty = Number(line?.quantity);
    const quantity = Number.isFinite(rawQty) && rawQty > 0 ? roundQty(rawQty) : 1;
    const unit = normalizeUnit(line?.unit);
    const category = String(line?.category || 'Άλλο').trim() || 'Άλλο';
    const key = normalizeStockName(name);
    const existing = byKey.get(key);
    if (existing && existing.unit === unit) {
      existing.quantity = Math.min(MAX_QUANTITY, roundQty(existing.quantity + quantity));
    } else {
      const entry = { name, quantity, unit, category };
      byKey.set(key, entry);
      items.push(entry);
    }
  }

  return { items, skippedCount };
}

// Match an existing pantry item by normalized Greek name (preferring same unit).
export function matchPantryItem(pantryItems = [], candidate) {
  const key = normalizeStockName(candidate?.name);
  if (!key) return null;
  const unit = normalizeUnit(candidate?.unit);
  let fallback = null;
  for (const item of pantryItems || []) {
    if (normalizeStockName(item.name) !== key) continue;
    if (normalizeUnit(item.unit) === unit) return item;
    if (!fallback) fallback = item;
  }
  return fallback;
}

// Pure batch update: adds new pantry items or increments existing matches.
export function applyReceiptToPantry(pantryItems = [], selectedLines = [], now = new Date().toISOString()) {
  let nextItems = [...(pantryItems || [])];
  let added = 0;
  let merged = 0;

  for (const line of selectedLines || []) {
    const name = String(line?.name || '').trim();
    const quantity = roundQty(Number(line?.quantity) || 0);
    if (!name || quantity <= 0) continue;
    const unit = normalizeUnit(line?.unit);
    const category = String(line?.category || 'Άλλο').trim() || 'Άλλο';
    const existing = matchPantryItem(nextItems, { name, unit });
    if (existing) {
      const nextQty = Math.min(MAX_QUANTITY, roundQty((Number(existing.quantity) || 0) + quantity));
      nextItems = nextItems.map((item) =>
        item.id === existing.id ? { ...item, quantity: nextQty, updatedAt: now } : item
      );
      merged += 1;
    } else {
      nextItems = [createPantryItem({ name, quantity: Math.min(MAX_QUANTITY, quantity), unit, category }, now), ...nextItems];
      added += 1;
    }
  }

  return { items: nextItems, added, merged };
}
