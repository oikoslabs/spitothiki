// Receipt photo import: OCR (Tesseract.js, loaded lazily from a CDN and cached by the SW) + a text parser for Greek till receipts.
import { makeLine } from './receipt.js';

// v1.9.4: self-hosted Tesseract.js 7.0.0 + core + ell/eng data (vendor/), loaded only when OCR is used.
const TESS = new URL('../vendor/tesseract-7.0.0/', import.meta.url).href;
export const TESSERACT_URL = `${TESS}tesseract.esm.min.js`;
export const TESSERACT_PATHS = { workerPath: `${TESS}worker.min.js`, corePath: `${TESS}core`, langPath: `${TESS}lang`, workerBlobURL: false };
const VAT_RATES = new Set([4, 6, 9, 13, 17, 24]);
const NOT_ITEM = /ΣΥΝΟΛ|ΦΠΑ|Φ\.Π\.Α|ΑΞΙΑ|ΜΕΤΡΗΤ|ΕΚΠΤΩΣ|ΠΛΗΘΟΣ|ΠΟΣΟΤ|ΑΦΜ|Α\.Φ\.Μ|ΤΗΛ|ΡΕΣΤΑ|ΚΑΡΤΑ|ΠΛΗΡΩΤ|ΤΙΜΗ|ΕΙΔΗ|TOTAL|CASH|VISA|ΑΡ\.|ΗΜΕΡΟΜ|ΩΡΑ/;
const NOT_STORE = /ΑΠΟΔΕΙΞ|ΑΦΜ|Α\.Φ\.Μ|ΔΟΥ|Δ\.Ο\.Υ|Φ\.?Α\.?Ε|ΤΗΛ|ΑΡ\.|ΗΜΕΡΟΜ|ΠΑΡΑΣΤΑΤ|ΤΙΜΟΛΟΓ|ΕΙΔΗ|^EST|NUTS/;

const LOOKALIKE = { A: 'Α', B: 'Β', E: 'Ε', H: 'Η', I: 'Ι', K: 'Κ', M: 'Μ', N: 'Ν', O: 'Ο', P: 'Ρ', T: 'Τ', X: 'Χ', Y: 'Υ', Z: 'Ζ' };
const plain = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleUpperCase('el-GR');
const amount = (s) => Number(String(s).replace(/[OΟoο]/g, '0').replace(',', '.'));
const NUM = '[0-9OΟ]+[.,][0-9OΟ]{2,3}|[0-9]+';
const MONEY = '[0-9OΟ]+[.,][0-9OΟ]{2}';

// Greek Χ/χ, Latin x/X, × or * between numbers all mean "times".
// v1.9.60: OCR often splits a price around the separator («1 ,89», «2, 15», «10 . 00»): glue it back.
export function joinSpacedMoney(line) {
  return String(line).replace(/(\d)\s*([.,])\s+([0-9OΟ]{2,3})(?![0-9])/g, '$1$2$3').replace(/(\d)\s+([.,])([0-9OΟ]{2,3})(?![0-9])/g, '$1$2$3');
}
export function normalizeLine(line) {
  return joinSpacedMoney(String(line).replace(/[|«»“”"']/g, ' ')).replace(/(\d)\s*[xXΧχ×*]\s*(?=\d)/g, '$1 x ').replace(/\s*€\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

// v1.9.60: keyword matching on OCR text: no accents, upper case, Latin look-alikes mapped to Greek (KABAPH → ΚΑΒΑΡΗ).
const LATIN_TO_GREEK = { A: 'Α', B: 'Β', E: 'Ε', H: 'Η', I: 'Ι', K: 'Κ', M: 'Μ', N: 'Ν', O: 'Ο', P: 'Ρ', T: 'Τ', X: 'Χ', Y: 'Υ', Z: 'Ζ' };
export const keyText = (s) => plain(s).replace(/[ABEHIKMNOPTXYZ]/g, (c) => LATIN_TO_GREEK[c]);
// ΣΥΝΟΛΟ with typical OCR damage (2ΥΝΟΑD, ΣΥΝ0Λ0, ΥΝΟΛΟ with the Σ cut off), ΠΛΗΡΩΤΕΟ, TOTAL.
const TOTAL_KEY = /(?:^|[^\p{L}])[Σ2ΕΖ$]?ΥΝ[Ο0]?[ΛΑΔD][Ο0DΩ]?(?!\p{L}{2})|ΠΛΗΡΩΤ[ΕΟ]|ΤΟΤΑL|ΤΟΤΑΛ/u;
const NOT_TOTAL = /ΦΠΑ|Φ\.Π\.Α|ΠΟΣΟΤ|ΑΞΙΑ|ΚΑΘ|ΓΡΑΜΜ|ΤΕΜΑΧ|ΕΙΔΩΝ|ΕΚΠΤ/;
const NET_KEY = /ΚΑ[ΘΒΟ0]\.?\s*ΑΞ|ΚΑ[ΘΒΟ0]ΑΡΗ|ΚΑΘΑΡ|ΑΞΙΑ\s*ΧΩΡΙΣ/;
const VAT_KEY = /ΦΠΑ|Φ\.Π\.Α|Φ\s*Π\s*Α|(?:^|\D)(?:4|6|9|13|17|24)\s*%|Γ'|Β'|Α'/;
const CARD_KEY = /ΚΑΡΤΑ|ΠΙΣΤΩΤ|ΧΡΕΩΣΤ|ΕFΤ|ΡΟS|VISA|ΜΑSΤΕRCΑRD/;
const CASH_KEY = /ΜΕΤΡΗΤ/;
const CHANGE_KEY = /ΡΕΣΤΑ/;
const MONEY_END = /([0-9OΟ]+[.,][0-9OΟ]{2})\s*(?:€|EUR|ΕΥΡΩ|ΕΥΡ)?[^0-9]{0,8}$/u;
const MONEY_START = /^\s*€?\s*([0-9OΟ]+[.,][0-9OΟ]{2})(?![0-9])/u;
const moneyAtEnd = (row) => { const m = joinSpacedMoney(row || '').match(MONEY_END); return m ? amount(m[1]) : 0; };
const moneyAtStart = (row) => { const m = joinSpacedMoney(row || '').match(MONEY_START); return m ? amount(m[1]) : 0; };
const r2 = (n) => Math.round(n * 100) / 100;
const isTotalKey = (k) => TOTAL_KEY.test(k) && !NOT_TOTAL.test(k);

// Total of a receipt photo's text, most reliable source first:
// ΣΥΝΟΛΟ/ΠΛΗΡΩΤΕΟ line (or the line under it) → net value + ΦΠΑ → card payment → ΜΕΤΡΗΤΑ − ΡΕΣΤΑ → 0.
export function findReceiptTotal(rows) {
  const keys = rows.map(keyText);
  let total = 0;
  keys.forEach((k, i) => {
    if (total || !isTotalKey(k)) return;
    total = moneyAtEnd(rows[i]) || moneyAtStart(rows[i + 1]);
  });
  const netIndex = keys.findIndex((k, i) => NET_KEY.test(k) && moneyAtEnd(rows[i]));
  if (netIndex >= 0) {
    const net = moneyAtEnd(rows[netIndex]);
    let vat = 0;
    for (let i = netIndex + 1; i < Math.min(rows.length, netIndex + 4); i += 1) {
      if (isTotalKey(keys[i])) break;
      const v = moneyAtEnd(rows[i]);
      if (!v) break;
      if (VAT_KEY.test(keys[i]) || i === netIndex + 1) vat += v;
    }
    // The ΣΥΝΟΛΟ line lost a digit (50,00 → 0,00) or is missing: net + ΦΠΑ is the real total.
    if (vat > 0 && vat <= net * 0.3 && (!total || total < net)) total = r2(net + vat);
  }
  if (!total) { const i = keys.findIndex((k, j) => CARD_KEY.test(k) && moneyAtEnd(rows[j])); if (i >= 0) total = moneyAtEnd(rows[i]); }
  if (!total) {
    const cash = keys.findIndex((k) => CASH_KEY.test(k));
    const change = keys.findIndex((k) => CHANGE_KEY.test(k));
    const given = cash >= 0 ? moneyAtEnd(rows[cash]) : 0;
    const back = change >= 0 ? moneyAtEnd(rows[change]) : 0;
    if (given > 0 && back < given) total = r2(given - back);
  }
  return r2(total);
}

// Date: dd/mm/yyyy (also with . - or a space OCR put in), then dd/mm/yy on a line that says ΗΜΕΡ / ΗΜ-ΩΡΑ.
export function findReceiptDate(rows) {
  const valid = (y, m, d) => y >= 2000 && y <= 2099 && m >= 1 && m <= 12 && d >= 1 && new Date(Date.UTC(y, m - 1, d)).getUTCDate() === d;
  const iso = (y, m, d) => y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
  for (const row of rows) {
    const m = String(row).match(/(?:^|\D)(\d{1,2})\s?[/.-]\s?(\d{1,2})\s?[/.-]\s?(20\d{2})(?!\d)/);
    if (m && valid(Number(m[3]), Number(m[2]), Number(m[1]))) return iso(m[3], m[2], m[1]);
  }
  for (const row of rows) {
    if (!/ΗΜ/.test(keyText(row))) continue;
    const m = String(row).match(/(?:^|\D)(\d{1,2})[/.-](\d{1,2})[/.-](\d{2})(?!\d)/);
    if (m && valid(2000 + Number(m[3]), Number(m[2]), Number(m[1]))) return iso('20' + m[3], m[2], m[1]);
  }
  return '';
}

const ITEM_QTY = new RegExp(`^(.*?[\\p{L}].*?)\\s+(${NUM})\\s+x\\s+(${MONEY})\\s+(${MONEY})(?:\\s+(\\d{1,2})\\s*%?)?\\s*\\S{0,2}$`, 'u');
const ITEM_ONE = new RegExp(`^(.*?[\\p{L}].*?)\\s+(${MONEY})\\s+(\\d{1,2})(?:[.,]0{1,2})?\\s*%?\\s*$`, 'u');
// v1.9.60: supermarket/retail lines ending with a VAT category letter instead of the rate («ΓΑΛΑ 1,89 Β», «ΨΩΜΙ 2,15 *Α»).
const ITEM_LETTER = new RegExp('^(.*?\\p{L}{2}.*?)\\s+(' + MONEY + ')\\s*\\*?\\s*([ΑΒΓΔΕABE])\\s*$', 'u');
const LETTER_VAT = { Α: 6, A: 6, Β: 13, B: 13, Γ: 24, Δ: 4, Ε: 0, E: 0 };

export function parseItemLine(raw) {
  const line = normalizeLine(raw);
  if (!line || NOT_ITEM.test(plain(line)) || NOT_ITEM.test(keyText(line))) return null;
  let m = line.match(ITEM_QTY);
  if (m) {
    const quantity = amount(m[2]); const unitPrice = amount(m[3]); const total = amount(m[4]);
    const doubtful = Math.abs(quantity * unitPrice - total) > Math.max(0.02, total * 0.01);
    const weighed = !Number.isInteger(quantity);
    return { ...makeLine({ name: cleanName(m[1]), quantity, unit: weighed ? 'κιλά' : 'τεμ.', price: total }), unitPrice, vat: m[5] ? Number(m[5]) : null, doubtful };
  }
  m = line.match(ITEM_ONE);
  if (m && VAT_RATES.has(Number(m[3]))) {
    return { ...makeLine({ name: cleanName(m[1]), quantity: 1, unit: 'τεμ.', price: amount(m[2]) }), unitPrice: amount(m[2]), vat: Number(m[3]), doubtful: false };
  }
  m = line.match(ITEM_LETTER);
  if (m && amount(m[2]) > 0) {
    return { ...makeLine({ name: cleanName(m[1]), quantity: 1, unit: 'τεμ.', price: amount(m[2]) }), unitPrice: amount(m[2]), vat: LETTER_VAT[m[3]] ?? null, doubtful: false };
  }
  return null;
}

// Drops OCR crumbs at the end of the name ("ΒΑΣΙΛ. Ιορδ" keeps, "ΕΛΛΗΝΙΚΗ κ" -> "ΕΛΛΗΝΙΚΗ").
function cleanName(name) {
  const letters = (String(name).match(/\p{L}/gu) || []).join('');
  const upper = (letters.match(/\p{Lu}/gu) || []).length;
  const base = upper >= letters.length * 0.7 ? String(name).toLocaleUpperCase('el-GR') : String(name);
  // OCR often mixes Latin look-alikes into Greek words (ANAΛATO): map them back when the line is Greek.
  const greek = (letters.match(/\p{Script=Greek}/gu) || []).length;
  const fixed = greek >= letters.length * 0.4 ? base.replace(/[ABEHIKMNOPTXYZ]/g, (c) => LOOKALIKE[c]) : base;
  // v1.9.60: «5θθγρ» / «1Ο0ml»: OCR read zeros as θ/Ο right after a digit.
  return fixed.replace(/(\d)([θΘOΟoο]+)(?=[\d\s]|\p{L}{1,3}(?!\p{L})|$)/gu, (_, d, z) => d + '0'.repeat(z.length)).replace(/\s+\S$/u, '').replace(/[\s.,:;-]+$/u, '').trim();
}

export function parseReceiptText(text) {
  const rows = String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const lines = [];
  for (const row of rows) { const item = parseItemLine(row); if (item && item.rawName.length >= 3) lines.push(item); }
  const date = findReceiptDate(rows);
  let total = findReceiptTotal(rows);
  const sum = Math.round(lines.reduce((s, l) => s + l.price, 0) * 100) / 100;
  if (!total) total = sum;
  let issuerName = '';
  for (const row of rows.slice(0, 8)) {
    const letters = (row.match(/\p{L}/gu) || []).join('');
    if (letters.length >= 4 && letters === letters.toLocaleUpperCase('el-GR') && !NOT_STORE.test(plain(row)) && !NOT_STORE.test(keyText(row)) && !isTotalKey(keyText(row)) && !/\d{4,}/.test(row)) { issuerName = row.replace(/[^\p{L}\p{N}&.\s-]/gu, '').replace(/\s+/g, ' ').trim(); break; }
  }
  return { format: 'photo', issuerName, issuerVat: '', date, series: '', number: '', uid: '', total: Math.round(total * 100) / 100, linesTotal: sum, totalMismatch: lines.length > 0 && Math.abs(sum - total) > 0.05, lines };
}

// v1.9.60: coarse, anonymous reason codes for a failed photo scan (sent with the scan count; never any receipt text).
export const PHOTO_FAIL_REASONS = ['no_items_no_total', 'image_load', 'ocr_load', 'ocr_error'];
export function photoError(message, code) { const error = new Error(message); error.code = code; return error; }
export const photoFailReason = (error) => (PHOTO_FAIL_REASONS.includes(error?.code) ? error.code : 'ocr_error');

// ---------- Browser side: preprocessing + OCR ----------
function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file); const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(photoError('Δεν ήταν δυνατό να ανοίξει η φωτογραφία.', 'image_load')); };
    img.src = url;
  });
}

// Grayscale + contrast stretch (1st-99th percentile), resized so the long side is ~2200px, rotated by `angle`.
export function preprocess(img, angle = 0) {
  const scale = Math.min(3, 2200 / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
  const w = Math.round((img.naturalWidth || img.width) * scale); const h = Math.round((img.naturalHeight || img.height) * scale);
  const swap = angle % 180 !== 0;
  const canvas = document.createElement('canvas'); canvas.width = swap ? h : w; canvas.height = swap ? w : h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.translate(canvas.width / 2, canvas.height / 2); ctx.rotate((angle * Math.PI) / 180); ctx.drawImage(img, -w / 2, -h / 2, w, h);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height); const px = data.data;
  const hist = new Uint32Array(256); const gray = new Uint8ClampedArray(px.length / 4);
  for (let i = 0, j = 0; i < px.length; i += 4, j += 1) { const g = (px[i] * 299 + px[i + 1] * 587 + px[i + 2] * 114) / 1000; gray[j] = g; hist[gray[j]] += 1; }
  const pct = (p) => { let acc = 0; const target = gray.length * p; for (let v = 0; v < 256; v += 1) { acc += hist[v]; if (acc >= target) return v; } return 255; };
  const lo = pct(0.01); const hi = Math.max(lo + 1, pct(0.99));
  for (let i = 0, j = 0; i < px.length; i += 4, j += 1) { const v = Math.max(0, Math.min(255, ((gray[j] - lo) * 255) / (hi - lo))); px[i] = px[i + 1] = px[i + 2] = v; }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.putImageData(data, 0, 0);
  return canvas;
}

let workerPromise = null;
export async function getWorker(onProgress) {
  if (!workerPromise) {
    workerPromise = (async () => {
      const Tesseract = await import(TESSERACT_URL);
      const createWorker = Tesseract.createWorker || Tesseract.default?.createWorker;
      return createWorker(['ell', 'eng'], 1, { ...TESSERACT_PATHS, logger: (m) => onProgress?.(m) });
    })().catch((error) => { workerPromise = null; throw photoError(error?.message || 'Η αναγνώριση κειμένου δεν φόρτωσε.', 'ocr_load'); });
  }
  return workerPromise;
}

const score = (result) => result.parsed.lines.length * 25 + (result.parsed.date ? 10 : 0) + (result.parsed.total ? 5 : 0) + result.confidence / 4;

// OCRs the photo, trying the other orientations when the upright read finds nothing useful.
// `angles` lets a quick background read (live camera frame) stay on the upright pass only.
export async function ocrReceipt(file, { onProgress, recognizeImpl, angles = [0, 90, 270, 180], budgetMs = PHOTO_BUDGET_MS, now } = {}) {
  const img = await loadImage(file);
  const recognize = recognizeImpl || (async (canvas) => {
    const worker = await getWorker(onProgress);
    const { data } = await worker.recognize(canvas, { rotateAuto: true });
    return { text: data.text, confidence: data.confidence };
  });
  // v1.9.61: hard time budget — an unreadable photo used to try all 4 angles (up to ~2 min on slow phones,
  // seen as 120000ms fails). After the budget we stop and return the best read so far (manual entry opens prefilled).
  return ocrAngles((angle) => recognize(preprocess(img, angle)), angles, { onProgress, budgetMs, now });
}

export const PHOTO_BUDGET_MS = 35000;
export async function ocrAngles(recognizeAt, angles = [0, 90, 270, 180], { onProgress, budgetMs = PHOTO_BUDGET_MS, now = () => Date.now() } = {}) {
  const start = now();
  let best = null;
  for (const angle of angles) {
    onProgress?.({ status: 'orientation', angle });
    let read;
    try { read = await recognizeAt(angle); } catch (error) { throw error?.code ? error : photoError(error?.message || 'Η αναγνώριση απέτυχε.', 'ocr_error'); }
    const { text, confidence } = read;
    const result = { angle, text, confidence, parsed: parseReceiptText(text) };
    if (!best || score(result) > score(best)) best = result;
    if (result.parsed.lines.length && confidence >= 60) break;
    // v1.9.60: an upright read that already found a total and a date (fuel, card slips) needs no other angles.
    if (result.parsed.total > 0 && result.parsed.date && confidence >= 40) break;
    if (now() - start >= budgetMs) break;
  }
  return best;
}

// Shelf label: one upright read (then 90°/270° if no price-like text), returns the raw text.
export async function ocrShelfLabel(file, { onProgress, recognizeImpl } = {}) {
  const img = await loadImage(file);
  const recognize = recognizeImpl || (async (canvas) => {
    const worker = await getWorker(onProgress);
    const { data } = await worker.recognize(canvas, { rotateAuto: true });
    return { text: data.text, confidence: data.confidence };
  });
  let text = '';
  for (const angle of [0, 90, 270]) {
    const result = await recognize(preprocess(img, angle));
    text = result.text || '';
    if (/\d\s?[.,]\s?\d{2}/.test(text)) break;
  }
  return text;
}
