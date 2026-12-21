import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { classifyStore } from '../src/receipt-store.js';
import { ocrAngles } from '../src/receipt-photo.js';
import { versionNotice, versionNoticeText, SEEN_VERSION_KEY } from '../src/version-notice.js';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('v1.9.61 release: version and cache v181', () => {
  assert.match(read('package.json'), /"version": "1\.9\.61"/);
  const html = read('index.html');
  assert.equal((html.match(/data-no-i18n>1\.9\.61</g) || []).length, 2);
  const sw = read('sw.js');
  assert.match(sw, /CACHE_VERSION = 'v181';/);
  assert.match(sw, /'\.\/src\/version-notice\.js'/);
  assert.match(read('src/app.js'), /showVersionNotice\(\{ version: '1\.9\.61'/);
});

test('Εγνατία Οδός is always a toll, never a supermarket', () => {
  for (const s of ['ΕΓΝΑΤΙΑ ΟΔΟΣ Α.Ε.', 'Εγνατία Οδός', 'EGNATIA ODOS S.A.', 'ΕΓΝΑΤΙΑ OΔOΣ', 'ΕΓΝΑΤΙΑ ΟΔΟΣ ΜΑΛΓΑΡΑ super market'])
    assert.deepEqual(classifyStore(s, ''), { type: 'toll', store: 'Egnatia Odos' }, s);
  assert.equal(classifyStore('ΣΚΛΑΒΕΝΙΤΗΣ', '').type, 'supermarket');
});

test('photo OCR stops after the time budget with the best read so far', async () => {
  let clock = 0; const tried = [];
  const best = await ocrAngles(async (a) => { tried.push(a); clock += 20000; return { text: 'xx', confidence: 10 }; }, [0, 90, 270, 180], { budgetMs: 35000, now: () => clock });
  assert.deepEqual(tried, [0, 90]);
  assert.equal(best.angle, 0);
  const all = [];
  await ocrAngles(async (a) => { all.push(a); return { text: '', confidence: 0 }; }, [0, 90, 270, 180], { now: () => 0 });
  assert.equal(all.length, 4, 'fast phones still try every angle');
});

test('«Νέα έκδοση» notice: once per version, never for brand-new users', () => {
  assert.equal(SEEN_VERSION_KEY, 'spitothiki_seen_version');
  assert.equal(versionNotice('1.9.60', '1.9.61', true), 'show');
  assert.equal(versionNotice(null, '1.9.61', true), 'show');
  assert.equal(versionNotice(null, '1.9.61', false), 'record');
  assert.equal(versionNotice('1.9.61', '1.9.61', true), 'none');
  assert.match(versionNoticeText('1.9.61').msg, /^Νέα έκδοση 1\.9\.61 — /);
  assert.equal(versionNoticeText('1.9.61', 'en').ok, 'OK');
});
