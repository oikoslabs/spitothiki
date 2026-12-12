// v1.9.58: first use is ONE window, «Τι θες να κάνεις πρώτα;» (the old «Καλώς ήρθες» dialog no longer opens by itself).
// Checks: single window for a new user, compact ΕΛ/EN switch, folded optional settings (bills → shortcuts), «Αργότερα»,
// never shown to users with data, and the old questions still reopen from Settings.
// Usage: node tests/smoke/onboard-smoke.mjs <url> [width] [shotsDir]
import puppeteer from 'puppeteer-core';
const url = process.argv[2] || 'http://127.0.0.1:8080/';
const width = Number(process.argv[3] || 390); const shots = process.argv[4];
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'], headless: true });
const wait = (ms = 400) => new Promise((r) => setTimeout(r, ms));
let failed = 0; const check = async (n, fn) => { let ok = false; try { ok = await fn(); } catch (e) { console.log(e.message); } console.log(`${ok ? 'ok  ' : 'FAIL'} ${n}`); failed += !ok; };
const errors = [];
async function fresh(seed) {
  const ctx = await browser.createBrowserContext(); const page = await ctx.newPage(); await page.setBypassServiceWorker(true);
  await page.setViewport({ width, height: 844, deviceScaleFactor: 2, isMobile: width < 700, hasTouch: width < 700 });
  await page.evaluateOnNewDocument(() => { window.__spitoOnboarding = true; Object.defineProperty(navigator, 'language', { get: () => 'el-GR' }); });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: 'networkidle0' });
  if (seed) { await page.evaluate((s) => { localStorage.clear(); localStorage.setItem('spitothiki:v1', JSON.stringify(s)); }, seed); await page.reload({ waitUntil: 'networkidle0' }); }
  await wait(1500);
  return page;
}
const isOpen = (page, id) => page.evaluate((id) => Boolean(document.querySelector(id)?.open), id);
const click = (page, s) => page.evaluate((s) => document.querySelector(s).click(), s);

const page = await fresh();
await check('new user: ONE window («Τι θες να κάνεις πρώτα;»), old dialog not shown', async () => (await isOpen(page, '#welcome-dialog')) && !(await isOpen(page, '#onboard-dialog')) && (await page.evaluate(() => document.querySelectorAll('dialog[open]').length)) === 1 && (await page.$eval('#welcome-title', (e) => e.textContent)) === 'Τι θες να κάνεις πρώτα;' && (await page.$$eval('.welcome-choice', (b) => b.length)) === 3);
if (shots) await page.screenshot({ path: `${shots}/v11-after-firstrun-phone.png` });
await check('ΕΛ/EN switch, folded settings: ΔΕΗ + road tax, large text, then «Αργότερα»', async () => {
  await click(page, '[data-action="welcome-lang"][data-lang="en"]'); await wait();
  const en = await page.$eval('#welcome-title', (e) => e.textContent);
  await click(page, '[data-action="welcome-lang"][data-lang="el"]'); await wait();
  await click(page, '#welcome-more summary'); await wait();
  await click(page, '[data-action="welcome-bill"][data-id="dei"]'); await click(page, '[data-action="welcome-bill"][data-id="road"]');
  await click(page, '[data-action="welcome-size"][data-size="large"]'); await wait();
  await click(page, '#welcome-later'); await wait(800);
  const st = await page.evaluate(() => ({ open: document.querySelector('#welcome-dialog').open, lang: document.documentElement.lang, text: document.documentElement.dataset.text, flag: localStorage.getItem('spitothiki:onboarded'), done: localStorage.getItem('spitothiki:welcome:local') }));
  return en === 'What would you like to do first?' && !st.open && st.lang === 'el' && st.text === 'large' && st.flag === '1' && st.done === '1';
});
await check('bill shortcuts in Bills; tapping one opens a prefilled bill; it disappears once added', async () => {
  await page.evaluate(() => { location.hash = '#bills'; }); await wait(600);
  const chips = await page.$$eval('[data-action="bill-preset"]', (b) => b.map((x) => x.dataset.id));
  await click(page, '[data-action="bill-preset"][data-id="road"]'); await wait();
  const f = await page.evaluate(() => ({ name: document.querySelector('#bill-name').value, type: document.querySelector('#bill-type').value, period: document.querySelector('#bill-period').value }));
  await page.$eval('#bill-amount', (e) => { e.value = '120'; }); await page.$eval('#bill-due', (e) => { e.value = '2026-12-31'; });
  await click(page, '#bill-save'); await wait();
  const after = await page.$$eval('[data-action="bill-preset"]', (b) => b.map((x) => x.dataset.id));
  return chips.join() === 'dei,road' && f.name === 'Τέλη κυκλοφορίας' && f.type === 'tax' && f.period === '12' && after.join() === 'dei';
});
await check('reload: not shown again; Settings → «Κάνε τις ερωτήσεις ξανά» reopens the old questions', async () => {
  await page.reload({ waitUntil: 'networkidle0' }); await wait(1500);
  const closed = !(await isOpen(page, '#welcome-dialog')) && !(await isOpen(page, '#onboard-dialog'));
  await page.evaluate(() => { location.hash = '#settings'; }); await wait(500);
  await click(page, '[data-action="onboard-again"]'); await wait();
  const reopened = await isOpen(page, '#onboard-dialog');
  await click(page, '[data-action="onboard-skip"]'); await wait();
  return closed && reopened;
});
const old = await fresh({ items: [{ id: 'i1', name: 'Γάλα', quantity: 1, unit: 'τεμ.', category: 'dairy', location: 'fridge', minimum: 0, expiry: '' }], shopping: [] });
await check('existing user with data: never shown', async () => !(await isOpen(old, '#welcome-dialog')) && !(await isOpen(old, '#onboard-dialog')));
await check('«Αργότερα» works for a new user and the window stays closed after reload', async () => {
  const p = await fresh(); await click(p, '#welcome-later'); await wait();
  const closed = !(await isOpen(p, '#welcome-dialog'));
  await p.reload({ waitUntil: 'networkidle0' }); await wait(1500);
  return closed && !(await isOpen(p, '#welcome-dialog')) && (await p.evaluate(() => localStorage.getItem('spitothiki:onboarded'))) === '1';
});
await browser.close();
if (errors.length) { console.log(errors); failed++; }
console.log(failed ? `onboard smoke ${width}: FAILED` : `onboard smoke ${width}: all ok`);
process.exit(failed ? 1 : 0);
