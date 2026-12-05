// Help the user pay a bill without the app handling money.
// The RF (ISO 11649) lives on bill.reference; the provider is bill.name.
// This module only copies the RF locally and, when the provider is in the
// verified list below, returns an official payment-page URL to open.
// Never append the RF (or any bill data) to the URL, and never send it
// to logs, stats, or any server.

import { validRf } from './bills.js';

// Official public payment pages, verified HTTP 200 on the provider's own domain
// (curl, 2026-12-04). Add a row only after you have re-checked the URL yourself.
// If unsure, omit the provider: the app will just copy the RF.
export const BILL_PAY_PAGES = [
  { id: 'eydap', url: 'https://www.eydap.gr/MyAccount/PayUnregisteredBill/', match: /Ε\.?Υ\.?Δ\.?Α\.?Π|EYDAP/ },
  { id: 'eyath', url: 'https://portal.eyath.gr/', match: /ΕΥΑΘ|EYATH/ },
  { id: 'protergia', url: 'https://www.protergia.gr/eksuphrethsh-pelatwn/online-plirwmi-logariasmou/', match: /PROTERGIA|ΠΡΟΤΕΡΓΙΑ/ },
  { id: 'heron', url: 'https://mypayment.heron.gr/', match: /ΗΡΩΝ|HERON/ }
];

export const BILL_PAY_EN = {
  'Ο κωδικός πληρωμής αντιγράφηκε. Άνοιξε την εφαρμογή της τράπεζάς σου ή τη σελίδα του παρόχου και κάνε επικόλληση.':
    'The payment code was copied. Open your bank app or the provider’s page and paste it.',
  '✓ Πληρώθηκε. Ο επόμενος ({date}) μπήκε στα προς πληρωμή':
    '✓ Paid. The next one ({date}) was added to the bills to pay',
  '✓ Πληρώθηκε · στο Ιστορικό πληρωμένων':
    '✓ Paid · in Paid history'
};

export const BILL_PAY_TOAST = 'Ο κωδικός πληρωμής αντιγράφηκε. Άνοιξε την εφαρμογή της τράπεζάς σου ή τη σελίδα του παρόχου και κάνε επικόλληση.';

const plain = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleUpperCase('el-GR');

export function compactRf(code) {
  return String(code || '').replace(/\s+/g, '').toUpperCase();
}

export function billRfCode(bill) {
  const compact = compactRf(bill?.reference);
  return validRf(compact) ? compact : '';
}

export function canOfferBillPay(bill) {
  return Boolean(bill && !bill.paid && billRfCode(bill));
}

export function officialPayPage(name) {
  const text = plain(name);
  const hit = BILL_PAY_PAGES.find((row) => row.match.test(text));
  return hit ? hit.url : '';
}

export function isOfficialPayPage(url) {
  return BILL_PAY_PAGES.some((row) => row.url === url);
}

export function openOfficialPayPage(url, openWin) {
  if (!isOfficialPayPage(url)) return false;
  const open = openWin || (typeof window !== 'undefined' ? window.open.bind(window) : null);
  if (!open) return false;
  open(url, '_blank', 'noopener,noreferrer');
  return true;
}

function selectAndCopy(doc, input, text) {
  input.focus();
  input.select();
  try { input.setSelectionRange(0, text.length); } catch {}
  try { return doc.execCommand?.('copy') === true; } catch { return false; }
}

// Visible select-text box so the user can copy the RF when the Clipboard API is missing or blocked.
export function showRfFallback(doc, text, mount) {
  if (!doc?.createElement || !text) return null;
  (doc.querySelectorAll?.('.bill-rf-fallback') || []).forEach((el) => el.remove());
  const host = mount || doc.body;
  if (!host?.appendChild) return null;
  const wrap = doc.createElement('label');
  wrap.className = 'bill-rf-fallback';
  const caption = doc.createElement('span');
  caption.textContent = 'Κωδικός πληρωμής';
  const input = doc.createElement('input');
  input.type = 'text';
  input.value = text;
  input.readOnly = true;
  input.setAttribute('readonly', '');
  input.setAttribute('aria-label', 'Κωδικός πληρωμής');
  input.autocomplete = 'off';
  wrap.append(caption, input);
  host.appendChild(wrap);
  return input;
}

export async function copyBillRf(bill, opts = {}) {
  const rf = billRfCode(bill);
  const payUrl = officialPayPage(bill?.name);
  if (!rf) return { ok: false, rf: '', copied: false, fallback: false, payUrl: '' };
  const clipboard = opts.clipboard ?? (typeof navigator !== 'undefined' ? navigator.clipboard : null);
  const doc = opts.document ?? (typeof document !== 'undefined' ? document : null);
  let copied = false;
  if (clipboard?.writeText) {
    try {
      await clipboard.writeText(rf);
      copied = true;
    } catch { /* fall through to the select-text box */ }
  }
  let fallback = false;
  if (!copied) {
    fallback = true;
    const input = showRfFallback(doc, rf, opts.mount);
    if (input) copied = selectAndCopy(doc, input, rf);
  }
  return { ok: true, rf, copied, fallback, payUrl };
}
