import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GUIDE_SECTIONS, searchGuide } from '../src/guide.js';
import { dictionaries } from '../src/i18n.js';
import { versionNoticeText } from '../src/version-notice.js';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('v1.9.62 release: version, cache v182, updated Help and «Τι νέο»', () => {
  assert.match(read('package.json'), /"version": "1\.9\.64"/);
  const html = read('index.html');
  assert.equal((html.match(/data-no-i18n>1\.9\.64</g) || []).length, 2);
  assert.match(html, /styles\.css\?v=184/);
  assert.match(html, /src\/app\.js\?v=184/);
  const sw = read('sw.js');
  assert.match(sw, /CACHE_VERSION = 'v184';/);
  assert.match(sw, /styles\.css\?v=184'/);
  assert.match(sw, /src\/app\.js\?v=184'/);
  assert.match(read('src/app.js'), /showVersionNotice\(\{ version: '1\.9\.64'/);
  assert.match(versionNoticeText('1.9.64').msg, /^Νέα έκδοση 1\.9\.64 — Αρχική «Σήμερα»/);
  assert.match(versionNoticeText('1.9.64', 'en').msg, /^New version 1\.9\.64 — “Today” home view/);

  const whats = GUIDE_SECTIONS.find((s) => s.id === 'whats-new');
  assert.equal(whats.title, 'Τι νέο στην 1.9.64');
  const text = [whats.intro, ...whats.bullets].join('\n');
  for (const needle of ['1.9.62', '1.9.61', '1.9.60', '1.9.59', '1.9.58', '1.9.57', '1.9.53', 'Εγνατίας Οδού', 'Καθαρό μαύρο (AMOLED)', 'Πλήρωσε', 'Κάλεσε την οικογένειά σου', '16 νέες συνταγές']) {
    assert.ok(text.includes(needle), `whats-new missing: ${needle}`);
  }
  assert.doesNotMatch(text, /Σκολαρ|Skolarikis|Giannis |Γιάννης /);

  const byId = Object.fromEntries(GUIDE_SECTIONS.map((s) => [s.id, s]));
  assert.match(byId.bills.bullets.join('\n'), /Πλήρωσε/);
  assert.match(byId.bills.bullets.join('\n'), /κωδικό πληρωμής/);
  assert.match(byId.extras.bullets.join('\n'), /50 εικονίδια/);
  assert.match(byId.household.bullets.join('\n'), /Κάλεσε την οικογένειά σου/);
  assert.match(byId.settings.bullets.join('\n'), /Καθαρό μαύρο \(AMOLED\)/);
  assert.match(byId.receipts.bullets.join('\n'), /χειροκίνητης καταχώρισης/);

  assert.ok(searchGuide('AMOLED').some((s) => s.id === 'settings'));
  assert.ok(searchGuide('πληρωμής').some((s) => s.id === 'bills'));
  assert.ok(searchGuide('Εγνατίας').some((s) => s.id === 'whats-new'));

  for (const section of GUIDE_SECTIONS) {
    assert.ok(dictionaries.en[section.title], `EN missing title: ${section.title}`);
    assert.ok(dictionaries.en[section.intro], `EN missing intro: ${section.id}`);
    for (const b of section.bullets) assert.ok(dictionaries.en[b], `EN missing bullet in ${section.id}: ${b.slice(0, 50)}`);
  }
});
