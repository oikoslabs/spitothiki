// v1.9.60: a receipt photo that can't be read opens «Έξοδο με το χέρι» right away, prefilled with what was read;
// the anonymous scan count carries a coarse reason + duration (stats requests are captured and blocked here).
// Signed out, invented demo data only, 390×844. Usage: node tests/smoke/v1960-photo-fail-smoke.mjs <url> [shotDir] [readablePhoto]
import puppeteer from 'puppeteer-core';
const [url = 'http://127.0.0.1:8080/', shotDir = '', readable = ''] = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'], headless: true });
const wait = (ms = 400) => new Promise((r) => setTimeout(r, ms));
let failed = 0; const check = (n, ok, i) => { console.log((ok ? 'ok   ' : 'FAIL ') + n); if (!ok) { failed++; if (i !== undefined) console.log('  ', JSON.stringify(i).slice(0, 800)); } };
const ctx = await browser.createBrowserContext(); const pg = await ctx.newPage();
const stats = []; const errors = [];
pg.on('pageerror', (e) => errors.push(e.message));
await pg.setRequestInterception(true);
pg.on('request', (r) => { const u = r.url(); if (/spitothiki-stats|workers\.dev\/e/.test(u)) { if (r.method() === 'POST') { try { stats.push(JSON.parse(r.postData() || '{}')); } catch {} } return r.abort(); } if (/cloudflareinsights/.test(u)) return r.abort(); r.continue(); });
await pg.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await pg.evaluateOnNewDocument(() => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1');
  localStorage.clear(); localStorage.setItem('spitothiki:onboarded', '1'); localStorage.setItem('spitothiki:protect-sheet-seen', '1'); localStorage.setItem('spitothiki:lang', 'el'); localStorage.setItem('spitothiki:v1', JSON.stringify({ items: [], shopping: [] })); });
await pg.goto(url, { waitUntil: 'networkidle0' }); await wait(600);
const openReceipt = async () => {
  await pg.evaluate(() => { const d = document.querySelector('#receipt-dialog'); if (d.open) d.close(); location.hash = '#receipts'; }); await wait(500);
  await pg.click('#view-content [data-action="menu-receipt"]'); await wait(400);
};
// 1) An unreadable photo: a shop name and a date, but no items and no total (drawn in the page, invented).
await openReceipt();
await pg.evaluate(async () => {
  const c = document.createElement('canvas'); c.width = 900; c.height = 1200; const g = c.getContext('2d');
  g.fillStyle = '#f4f2ee'; g.fillRect(0, 0, 900, 1200); g.fillStyle = '#222'; g.font = 'bold 56px sans-serif';
  g.fillText('ΚΑΦΕΝΕΙΟ ΔΟΚΙΜΗΣ', 80, 200); g.font = '44px monospace'; g.fillText('03/12/2026  10:15', 80, 320); g.fillText('ΕΥΧΑΡΙΣΤΟΥΜΕ', 80, 440);
  const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
  const dt = new DataTransfer(); dt.items.add(new File([blob], 'unreadable.png', { type: 'image/png' }));
  const input = document.querySelector('#receipt-photo-file'); input.files = dt.files; input.dispatchEvent(new Event('change', { bubbles: true }));
});
await pg.waitForSelector('#receipt-manual-form', { timeout: 90000 }); await wait(500);
const m = await pg.evaluate(() => ({ note: document.querySelector('#manual-photo-note')?.textContent || '', retry: Boolean(document.querySelector('#manual-photo-retry')) && document.querySelectorAll('#receipt-body [data-receipt-photo]').length,
  amount: document.querySelector('#manual-amount')?.value, store: document.querySelector('#manual-store')?.value, date: document.querySelector('#manual-date')?.value, focus: document.activeElement?.id, error: document.querySelector('#receipt-error')?.textContent || '' }));
check('failed photo → manual entry with the friendly Greek note', /Δεν μπόρεσα να διαβάσω την απόδειξη/.test(m.note) && /Αποθήκευση/.test(m.note), m);
check('date and shop read from the photo are prefilled, amount left for the user', m.date === '2026-12-03' && /ΚΑΦΕΝΕΙΟ/.test(m.store || '') && !m.amount, m);
check('retry photo buttons under the form, amount field focused', m.retry === 2 && m.focus === 'manual-amount', m);
if (shotDir) await pg.screenshot({ path: shotDir + '/photo-fail-manual.png' });
const fail = stats.find((s) => s.via === 'photo' && s.success === false);
check('scan count: reason no_items_no_total + duration, no text', fail && fail.reason === 'no_items_no_total' && fail.ms > 0 && Object.keys(fail).every((k) => ['type', 'store', 'success', 'via', 'ms', 'reason', 't'].includes(k)), stats);
await pg.type('#manual-amount', '12.40'); await wait(100);
await pg.$eval('#receipt-manual-form', (f) => f.requestSubmit()); await wait(800);
const saved = await pg.evaluate(() => { const s = JSON.parse(localStorage.getItem('spitothiki:v1') || '{}'); const r = (s.receipts || []).find((x) => x.total === 12.4); return { r: r && { store: r.store, date: r.date, format: r.format }, open: document.querySelector('#receipt-dialog').open, toast: document.querySelector('#toast')?.textContent || '' }; });
check('saving stores the expense (12,40 €, read date, shop) and closes', saved.r && saved.r.date === '2026-12-03' && saved.r.format === 'manual' && !saved.open, saved);
if (shotDir) await pg.screenshot({ path: shotDir + '/photo-fail-saved.png' });
// 2) A readable photo (if given) still goes to the review with a total.
if (readable) {
  await openReceipt();
  const input = await pg.$('#receipt-photo-file'); await input.uploadFile(readable);
  await pg.waitForFunction(() => document.querySelector('#receipt-manual-form') || document.querySelector('#receipt-review-form, [data-line], #receipt-body form:not(#receipt-link-form)'), { timeout: 120000 }); await wait(600);
  const rv = await pg.evaluate(() => ({ manual: Boolean(document.querySelector('#receipt-manual-form')), text: (document.querySelector('#receipt-body')?.innerText || '').slice(0, 400) }));
  check('readable photo → review, not manual entry', !rv.manual && /€/.test(rv.text), rv);
  if (shotDir) await pg.screenshot({ path: shotDir + '/photo-readable-review.png' });
}
check('no page errors', errors.length === 0, errors);
await browser.close();
process.exit(failed ? 1 : 0);
