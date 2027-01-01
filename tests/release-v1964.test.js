import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GUIDE_EN, GUIDE_SECTIONS, searchGuide } from '../src/guide.js';
import { dictionaries } from '../src/i18n.js';
import { versionNoticeText } from '../src/version-notice.js';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('v1.9.64 release: version, cache v184, Today home view and Receipt → pantry stock wiring + EL/EN', () => {
  assert.match(read('package.json'), /"version": "1\.9\.64"/);
  const html = read('index.html');
  assert.equal((html.match(/data-no-i18n>1\.9\.64</g) || []).length, 2);
  assert.match(html, /styles\.css\?v=184/);
  assert.match(html, /src\/app\.js\?v=184/);
  assert.match(html, /id="receipt-stock-dialog"/);

  const sw = read('sw.js');
  assert.match(sw, /CACHE_VERSION = 'v184';/);
  assert.match(sw, /styles\.css\?v=184'/);
  assert.match(sw, /src\/app\.js\?v=184'/);
  assert.match(sw, /\.\/src\/today\.js/);
  assert.match(sw, /\.\/src\/receipt-stock\.js/);

  const app = read('src/app.js');
  assert.match(app, /showVersionNotice\(\{ version: '1\.9\.64'/);
  assert.match(app, /id="home-today"/);
  assert.match(app, /id="receipt-stock-toggle"/);
  assert.match(app, /data-home-today="1"/);

  assert.match(versionNoticeText('1.9.64').msg, /^Νέα έκδοση 1\.9\.64 — Αρχική «Σήμερα»/);
  assert.match(versionNoticeText('1.9.64', 'en').msg, /^New version 1\.9\.64 — “Today” home view/);

  const whats = GUIDE_SECTIONS.find((s) => s.id === 'whats-new');
  assert.equal(whats.title, 'Τι νέο στην 1.9.64');
  assert.ok(whats.bullets[0].startsWith('Στην 1.9.64 '));
  assert.match(GUIDE_EN[whats.bullets[0]], /Version 1\.9\.63 added 8 new recipes/);
  assert.ok(whats.bullets.some((b) => b.includes('Στην 1.9.63 προστέθηκαν 8 νέες συνταγές στο «Τι να μαγειρέψω»: 5 ελληνικές και 3 ωμοφαγικές ή φρουτένιες. Για 30 ημέρες εμφανίζονται πρώτες στη λίστα με το σήμα «Νέα».')));
  for (const b of [...whats.bullets, GUIDE_SECTIONS.find((s) => s.id === 'start').bullets[1]]) assert.ok(GUIDE_EN[b], 'GUIDE_EN missing: ' + b.slice(0, 50));
  assert.ok(searchGuide('Σήμερα').some((s) => s.id === 'whats-new'));
  assert.ok(searchGuide('σακούλες').some((s) => s.id === 'receipts'));

  for (const section of GUIDE_SECTIONS) {
    assert.ok(dictionaries.en[section.title], `EN missing title: ${section.title}`);
    assert.ok(dictionaries.en[section.intro], `EN missing intro: ${section.id}`);
    for (const b of section.bullets) assert.ok(dictionaries.en[b], `EN missing bullet in ${section.id}: ${b.slice(0, 50)}`);
  }
});
