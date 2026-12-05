import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import http from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

test('Settings product types wrap as chips; icon grid and forms stay inside the card', () => {
  assert.match(app, /class="ptype-chip"/);
  assert.match(app, /ptype-builtins-block/);
  assert.match(app, /function typeGlyph\(emoji, size = 20\)/);
  assert.match(app, /class="ui-emoji"/);
  assert.match(css, /\.ptype-builtins \{ display: flex; flex-wrap: wrap/);
  assert.match(css, /\.ptype-chip \{/);
  assert.match(css, /\.ptype-emojis \{[\s\S]*?grid-template-columns: repeat\(auto-fill, minmax\(40px, 1fr\)\)/);
  assert.match(css, /@media \(max-width: 760px\) \{[\s\S]*?\.ptype-form, #ptype-form, \.extras-cat-form \{ grid-template-columns: minmax\(0, 3\.25rem\) minmax\(0, 1fr\);/);
  assert.match(css, /#ptype-add[\s\S]*?grid-column: 1 \/ -1/);
  assert.match(css, /\.settings-card, \.settings-grid|#product-types-card[\s\S]*?max-width: 100%/);
});

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

function serve() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    let rel = decodeURIComponent(url.pathname);
    if (rel === '/') rel = '/index.html';
    const file = normalize(join(root, rel));
    if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('no'); return; }
    res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port })));
}

test('Settings tab does not overflow horizontally at 320, 360, 390 and 412px', async (t) => {
  const chrome = '/usr/bin/google-chrome';
  if (!existsSync(chrome)) { t.skip('google-chrome is not installed'); return; }
  const puppeteer = (await import('../node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js')).default;
  const { server, port } = await serve();
  const browser = await puppeteer.launch({ executablePath: chrome, args: ['--no-sandbox', '--disable-dev-shm-usage'], headless: true });
  const now = new Date().toISOString();
  const types = [
    { id: 'pt-pets', name: 'Κατοικίδια', emoji: '🐾', createdAt: now, updatedAt: now },
    { id: 'pt-meds', name: 'Φάρμακα', emoji: '💊', createdAt: now, updatedAt: now },
    { id: 'pt-fast', name: 'Fast Food', emoji: '🍽️', createdAt: now, updatedAt: now }
  ];
  const widths = [320, 360, 390, 412];
  try {
    for (const width of widths) {
      const page = await browser.newPage();
      await page.setViewport({ width, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
      await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.evaluate((types) => {
        localStorage.clear();
        localStorage.setItem('spitothiki:theme', 'dark');
        localStorage.setItem('spitothiki:lang', 'el');
        localStorage.setItem('spitothiki:onboarded', '1');
        localStorage.setItem('spitothiki:protect-sheet-seen', String(Date.now()));
        localStorage.setItem('spitothiki:v1', JSON.stringify({ items: [], shopping: [], bills: [], extras: [], transport: [], productTypes: types }));
      }, types);
      await page.reload({ waitUntil: 'networkidle0', timeout: 30000 });
      await page.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); location.hash = '#settings'; });
      await new Promise((r) => setTimeout(r, 700));
      await page.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); });
      const report = await page.evaluate((width) => {
        const doc = document.documentElement;
        const body = document.body;
        const view = document.querySelector('#view-content') || document.querySelector('#main-content') || doc;
        const overflow = Math.max(doc.scrollWidth, body.scrollWidth, view.scrollWidth);
        const cards = [...document.querySelectorAll('#view-content .settings-card, #view-content .panel')].map((el) => {
          const r = el.getBoundingClientRect();
          return { id: el.id || el.querySelector('h2')?.textContent?.slice(0, 40) || '', right: Math.round(r.right), overflow: r.right > width + 1 };
        }).filter((c) => c.overflow);
        const chips = document.querySelectorAll('#ptype-builtins .ptype-chip').length;
        const customEmoji = document.querySelector('#ptype-list .ui-emoji')?.textContent?.trim() || '';
        const grid = document.querySelector('#product-types-card .ptype-emojis');
        const gridRight = grid ? Math.round(grid.getBoundingClientRect().right) : 0;
        return { overflow, cards, chips, customEmoji, gridRight, addBtn: !!document.querySelector('#ptype-add') };
      }, width);
      await page.close();
      assert.ok(report.overflow <= width, `${width}px settings scrollWidth ${report.overflow} > ${width}; cards=${JSON.stringify(report.cards)}`);
      assert.equal(report.cards.length, 0, `${width}px overflowing cards: ${JSON.stringify(report.cards)}`);
      assert.ok(report.chips >= 7, `${width}px expected builtin chips, got ${report.chips}`);
      assert.ok(report.addBtn, `${width}px missing add button`);
      assert.ok(report.gridRight <= width + 1, `${width}px icon grid right ${report.gridRight}`);
      assert.equal(report.customEmoji, '🍽️');
    }
  } finally {
    await browser.close();
    await new Promise((r) => server.close(r));
  }
});
