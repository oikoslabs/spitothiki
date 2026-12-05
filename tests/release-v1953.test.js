import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SOURCES } from '../src/source.js';
import { BILL_PAID_NEXT, BILL_PAID_ONCE } from '../src/bills.js';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('v1.9.53 release: version, cache v173, clean UI, bill Pay, pwastore', () => {
  assert.match(read('package.json'), /"version": "1\.9\.53"/);
  const html = read('index.html');
  assert.equal((html.match(/data-no-i18n>1\.9\.53</g) || []).length, 2);
  assert.match(html, /styles\.css\?v=173/);
  assert.match(html, /src\/app\.js\?v=173/);
  assert.doesNotMatch(html, /v=173-preview/);
  assert.doesNotMatch(html, /Σκολαρ|Skolarikis|Giannis |Γιάννης /);
  const sw = read('sw.js');
  assert.match(sw, /CACHE_VERSION = 'v173';/);
  assert.doesNotMatch(sw, /CACHE_VERSION = 'v172-preview'/);
  assert.match(sw, /styles\.css\?v=173'/);
  assert.match(sw, /src\/app\.js\?v=173'/);
  assert.match(sw, /src\/bill-pay\.js/);
  assert.match(sw, /src\/icons\.js/);
  assert.match(sw, /pwastore/);
  assert.ok(SOURCES.includes('pwastore'));
  const app = read('src/app.js');
  assert.match(app, /data-action="bill-rf-pay"/);
  assert.match(app, /billPaidToast/);
  assert.match(app, /highlightNewBill/);
  assert.match(app, /true-black/);
  assert.match(read('src/theme.js'), /dataset\.trueBlack/);
  assert.match(app, /Καθαρό μαύρο/);
  assert.match(read('src/extras.js'), /suggestEmoji|EXTRA_EMOJI/);
  assert.match(BILL_PAID_NEXT, /Ο επόμενος \(\{date\}\)/);
  assert.match(BILL_PAID_ONCE, /Ιστορικό πληρωμένων/);
  const firebase = read('firebase.json');
  assert.match(firebase, /pwastore/);
});
