import test from 'node:test';
import assert from 'node:assert/strict';
import { SOURCES, SOURCE_KEY, SCAN_KEY, cleanUrl, initSource, isStatsOrigin, isPreviewOrigin, isStatsTest, setOwnerTestFlag, applyOwnerTestStatus, receiptScanHost, parseSource, sendEvent, sendScanEvent, reportScan, flushScans, sourceSignup, validEvent } from '../src/source.js';

const memory = (init = {}) => { const m = new Map(Object.entries(init)); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), m }; };

test('source: allowlist, case, utm_source=sofisstore, unknown -> other, none -> direct', () => {
  assert.deepEqual(SOURCES, ['tiktok', 'facebook', 'instagram', 'telegram', 'viber', 'reddit', 'pinterest', 'sofisstore', 'play', 'pwastore', 'invite', 'vibez', 'eftiaksa']);
  for (const s of SOURCES) assert.equal(parseSource(`?src=${s}`), s);
  assert.equal(parseSource('?src=TikTok'), 'tiktok');
  assert.equal(parseSource('?utm_source=sofisstore&utm_medium=link'), 'sofisstore');
  assert.equal(parseSource('?src=myspace'), 'other');
  assert.equal(parseSource('?src=<script>'), 'other');
  assert.equal(parseSource('?src='), 'direct');
  assert.equal(parseSource(''), 'direct');
  assert.equal(parseSource('?share=1'), 'direct');
  assert.equal(parseSource('?src=pwastore'), 'pwastore');
  assert.equal(parseSource('?src=PWAStore'), 'pwastore');
  assert.equal(parseSource('?utm_source=pwastore'), 'pwastore');
  assert.ok(validEvent('visit', 'pwastore') && validEvent('signup', 'pwastore'));
});

test('source: clean address keeps path, other params and #view', () => {
  assert.equal(cleanUrl('https://spitothiki.web.app/?src=tiktok#bills'), '/#bills');
  assert.equal(cleanUrl('https://spitothiki.web.app/?utm_source=sofisstore&utm_campaign=x&share=1'), '/?share=1');
  assert.equal(cleanUrl('https://spitothiki.web.app/#overview'), null);
});

test('source: event validation and origins (live + previews only)', () => {
  assert.ok(validEvent('visit', 'tiktok') && validEvent('signup', 'direct') && validEvent('visit', 'other'));
  assert.ok(!validEvent('visit', 'myspace') && !validEvent('click', 'tiktok') && !validEvent('visit', ''));
  for (const ok of [isStatsOrigin]) {
    assert.ok(ok('https://spitothiki.web.app') && ok('https://spitothiki--stats-abc123.web.app'));
    assert.ok(!ok('http://localhost:8080') && !ok('https://evil.web.app') && !ok('https://spitothiki.web.app.evil.com') && !ok(''));
  }
});

test('source: first open sends one visit with only the word, then strips ?src', async () => {
  const storage = memory(); const sent = []; const replaced = [];
  const loc = { href: 'https://spitothiki.web.app/?src=tiktok#pantry', search: '?src=tiktok' };
  const hist = { state: null, replaceState: (_s, _t, url) => replaced.push(url) };
  const send = async (type, src) => { sent.push([type, src]); return true; };
  await initSource({ waitTest: false,  storage, loc, hist, send });
  await initSource({ waitTest: false,  storage, loc: { href: 'https://spitothiki.web.app/?src=facebook', search: '?src=facebook' }, hist, send });
  assert.deepEqual(sent, [['visit', 'tiktok']]);
  assert.deepEqual(replaced, ['/#pantry', '/']);
  assert.deepEqual(JSON.parse(storage.getItem(SOURCE_KEY)), { src: 'tiktok', visit: true });
  await sourceSignup({ storage, send }); await sourceSignup({ storage, send });
  assert.deepEqual(sent, [['visit', 'tiktok'], ['signup', 'tiktok']]);
});

test('source: offline -> retried on a later open; devices used before are "existing" and send no visit', async () => {
  const storage = memory(); const sent = []; let up = false;
  const send = async (type, src) => { if (!up) return false; sent.push([type, src]); return true; };
  const loc = { href: 'https://spitothiki.web.app/', search: '' };
  await initSource({ waitTest: false,  storage, loc, send });
  up = true; await initSource({ waitTest: false,  storage, loc, send });
  assert.deepEqual(sent, [['visit', 'direct']]);
  const old = memory(); const sent2 = [];
  await initSource({ waitTest: false,  storage: old, loc, hasData: true, send: async (...a) => { sent2.push(a); return true; } });
  await sourceSignup({ storage: old, send: async (...a) => { sent2.push(a); return true; } });
  assert.deepEqual(sent2, [['signup', 'existing']]);
});

test('source: sendEvent body is only {type, src}; skips offline, localhost and bad words; never throws', async () => {
  const calls = [];
  const fetchImpl = async (url, opts) => { calls.push([url, opts]); return { ok: true }; };
  assert.equal(await sendEvent('visit', 'tiktok', { fetchImpl, online: true, origin: 'https://spitothiki.web.app' }), true);
  assert.deepEqual(JSON.parse(calls[0][1].body), { type: 'visit', src: 'tiktok' });
  assert.equal(calls[0][1].credentials, 'omit');
  assert.equal(await sendEvent('visit', 'tiktok', { fetchImpl, online: false, origin: 'https://spitothiki.web.app' }), false);
  assert.equal(await sendEvent('visit', 'tiktok', { fetchImpl, online: true, origin: 'http://localhost:8080' }), false);
  assert.equal(await sendEvent('visit', 'evil', { fetchImpl, online: true, origin: 'https://spitothiki.web.app' }), false);
  assert.equal(await sendEvent('visit', 'tiktok', { fetchImpl: async () => { throw new Error('net'); }, online: true, origin: 'https://spitothiki.web.app' }), false);
  assert.equal(calls.length, 1);
});

test('source: preview origin or owner flag sends only t=1, never email/uid', async () => {
  const calls = [];
  const fetchImpl = async (url, opts) => { calls.push(JSON.parse(opts.body)); return { ok: true }; };
  assert.equal(isPreviewOrigin('https://spitothiki--pro-preview-dxxrjo2z.web.app'), true);
  assert.equal(isPreviewOrigin('https://spitothiki.web.app'), false);
  assert.equal(await sendEvent('visit', 'tiktok', { fetchImpl, online: true, origin: 'https://spitothiki--pro-preview-dxxrjo2z.web.app' }), true);
  assert.deepEqual(calls[0], { type: 'visit', src: 'tiktok', t: 1 });
  setOwnerTestFlag(true);
  try {
    assert.equal(isStatsTest({ origin: 'https://spitothiki.web.app' }), true);
    assert.equal(await sendEvent('signup', 'direct', { fetchImpl, online: true, origin: 'https://spitothiki.web.app' }), true);
    assert.deepEqual(calls[1], { type: 'signup', src: 'direct', t: 1 });
    assert.equal(await sendScanEvent({ type: 'supermarket', store: 'Lidl', success: true, via: 'direct' }, { fetchImpl, online: true, origin: 'https://spitothiki.web.app' }), true);
    assert.equal(calls[2].t, 1);
    assert.equal(JSON.stringify(calls).includes('email'), false);
    assert.equal(JSON.stringify(calls).includes('uid'), false);
  } finally {
    setOwnerTestFlag(false);
  }
  assert.equal(isStatsTest({ origin: 'https://spitothiki.web.app' }), false);
});

test('v1.8.3 short links: /tiktok, /TikTok/, /TIKTOK count like ?src and the address becomes /', async () => {
  const { SHORT_PATH } = await import('../src/source.js');
  assert.equal(parseSource('', '/tiktok'), 'tiktok');
  assert.equal(parseSource('', '/TikTok/'), 'tiktok');
  assert.equal(parseSource('', '/SOFISSTORE'), 'sofisstore');
  assert.equal(parseSource('', '/pwastore'), 'pwastore');
  assert.equal(parseSource('', '/PWAStore/'), 'pwastore');
  assert.equal(parseSource('', '/'), 'direct');
  assert.equal(parseSource('', '/tiktokx'), 'direct');
  assert.equal(parseSource('', '/src/app.js'), 'direct');
  assert.equal(parseSource('?src=facebook', '/tiktok'), 'facebook');
  assert.equal(cleanUrl('https://spitothiki.web.app/TikTok/'), '/');
  assert.equal(cleanUrl('https://spitothiki.web.app/viber#bills'), '/#bills');
  assert.ok(!SHORT_PATH.test('/tiktok/x') && !SHORT_PATH.test('/index.html'));
  const storage = memory(); const sent = []; const replaced = [];
  await initSource({ waitTest: false,  storage, loc: { href: 'https://spitothiki.web.app/TIKTOK', search: '', pathname: '/TIKTOK' }, hist: { replaceState: (_s, _t, u) => replaced.push(u) }, send: async (...a) => { sent.push(a); return true; } });
  assert.deepEqual(sent, [['visit', 'tiktok']]); assert.deepEqual(replaced, ['/']);
});

test('v1.8.3 short links: hosting redirect (302) and service worker use the same list', async () => {
  const { readFileSync } = await import('node:fs');
  const fb = JSON.parse(readFileSync(new URL('../firebase.json', import.meta.url)));
  const rule = fb.hosting.redirects.find((r) => r.destination === '/?src=:src');
  assert.equal(rule.type, 302);
  assert.ok(rule.regex.includes(`(?P<src>${SOURCES.join('|')})`) && rule.regex.includes('(?i)'));
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.ok(sw.includes(`/^\\/(${SOURCES.join('|')})\\/?$/i`));
  for (const f of SOURCES) assert.throws(() => readFileSync(new URL(`../${f}`, import.meta.url)), 'no file or folder clashes with a short link');
});

test('reportScan sends one anonymous {type, store, success, via} per scan (proxy too); queues offline', async () => {
  const storage = memory(); const calls = [];
  const fetchImpl = async (url, opts) => { calls.push(JSON.parse(opts.body)); return { ok: true }; };
  const opts = { storage, sendScan: (e) => sendScanEvent(e, { fetchImpl, online: true, origin: 'https://spitothiki.web.app' }) };
  assert.equal(await reportScan({ receipt: { issuerName: 'ΣΚΛΑΒΕΝΙΤΗΣ' }, success: true, via: 'photo', proxied: false }, opts), true);
  assert.deepEqual(calls, [{ type: 'supermarket', store: 'Sklavenitis', success: true, via: 'photo' }]);
  assert.ok(!('url' in calls[0]) && !('amount' in calls[0]));
  // v1.9.39: a proxied scan is counted once here too (the proxy marks the app's q=1 lookups as timings only).
  assert.equal(await reportScan({ receipt: { issuerName: 'Lidl' }, success: true, via: 'proxy', proxied: true, cam: 812.4, ms: 3021, torch: true }, opts), true);
  assert.deepEqual(calls[1], { type: 'supermarket', store: 'Lidl', success: true, via: 'proxy', cam: 812, ms: 3021, torch: 1 });
  calls.length = 1;
  const offline = { storage, sendScan: async () => false };
  assert.equal(await reportScan({ receipt: { issuerName: 'Lidl' }, success: false, via: 'direct', proxied: false }, offline), false);
  assert.equal(JSON.parse(storage.getItem(SCAN_KEY)).length, 1);
  const later = [];
  assert.equal(await flushScans({ storage, sendScan: async (e) => { later.push(e); return true; } }), 1);
  assert.equal(later[0].via, 'direct');
  assert.equal(later[0].success, false);
  assert.equal(JSON.parse(storage.getItem(SCAN_KEY)).length, 0);
});

test('sendScanEvent never throws and stays on live origins', async () => {
  const calls = [];
  const fetchImpl = async (url, opts) => { calls.push([url, opts]); return { ok: true }; };
  assert.equal(await sendScanEvent({ type: 'supermarket', store: 'Lidl', success: true, via: 'direct' }, { fetchImpl, online: true, origin: 'https://spitothiki.web.app' }), true);
  assert.equal(JSON.parse(calls[0][1].body).store, 'Lidl');
  assert.equal(await sendScanEvent({ type: 'supermarket', store: 'Lidl', success: true, via: 'direct' }, { fetchImpl, online: false, origin: 'https://spitothiki.web.app' }), false);
  assert.equal(await sendScanEvent({ type: 'supermarket', store: 'Lidl', success: true, via: 'direct' }, { fetchImpl, online: true, origin: 'http://localhost:8080' }), false);
  assert.equal(await sendScanEvent({ type: 'supermarket', store: 'Lidl', success: true, via: 'direct' }, { fetchImpl: async () => { throw new Error('net'); }, online: true, origin: 'https://spitothiki.web.app' }), false);
});


test('applyOwnerTestStatus keeps the flag unless the owner signs out; never puts email in the payload', async () => {
  const memory = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) }; };
  const storage = memory();
  const isOwner = async (email) => email === 'fixture-owner@example.test';
  setOwnerTestFlag(false, { storage });
  assert.equal(await applyOwnerTestStatus({ state: 'connecting', user: { email: 'fixture-owner@example.test' } }, isOwner, { storage }), true);
  assert.equal(isStatsTest({ origin: 'https://spitothiki.web.app', storage }), true);
  // A later status without email must not clear a confirmed owner flag.
  assert.equal(await applyOwnerTestStatus({ state: 'error' }, isOwner, { storage }), true);
  assert.equal(isStatsTest({ origin: 'https://spitothiki.web.app', storage }), true);
  assert.equal(await applyOwnerTestStatus({ state: 'signed-out' }, isOwner, { storage }), false);
  assert.equal(isStatsTest({ origin: 'https://spitothiki.web.app', storage }), false);
});

test('reportScan classifies the store from the receipt host; still never sends the URL', async () => {
  assert.equal(receiptScanHost({ sourceUrl: 'https://epsilondigital-sklavenitis.epsilonnet.gr/fd/abc' }), 'epsilondigital-sklavenitis.epsilonnet.gr');
  const calls = [];
  const fetchImpl = async (_url, opts) => { calls.push(JSON.parse(opts.body)); return { ok: true }; };
  setOwnerTestFlag(true);
  try {
    await reportScan(
      { receipt: { sourceUrl: 'https://epsilondigital-sklavenitis.epsilonnet.gr/fd/abc' }, success: true, via: 'direct', proxied: false },
      { sendScan: (e) => sendScanEvent(e, { fetchImpl, online: true, origin: 'https://spitothiki.web.app' }) }
    );
  } finally {
    setOwnerTestFlag(false);
  }
  assert.equal(calls[0].store, 'Sklavenitis');
  assert.equal(calls[0].type, 'supermarket');
  assert.equal(calls[0].t, 1);
  assert.equal(JSON.stringify(calls).includes('epsilonnet'), false);
  assert.equal(JSON.stringify(calls).includes('http'), false);
});

test('reportScan: franchise fuel receipt with BP in items or page text sends only BP + fuel', async () => {
  const calls = [];
  const fetchImpl = async (_url, opts) => { calls.push(JSON.parse(opts.body)); return { ok: true }; };
  const opts = { sendScan: (e) => sendScanEvent(e, { fetchImpl, online: true, origin: 'https://spitothiki.web.app' }) };
  const issuer = { issuerName: 'ΠΑΠΑΔΟΠΟΥΛΟΣ ΕΝΕΡΓΕΙΑΚΗ Α.Ε.', lines: [{ rawName: 'ΑΜΟΛΥΒΔΗ 95 BP', name: 'Αμόλυβδη 95 BP' }] };
  assert.equal(await reportScan({ receipt: issuer, success: true, via: 'proxy', proxied: true }, opts), true);
  assert.deepEqual(calls[0], { type: 'fuel', store: 'BP', success: true, via: 'proxy' });
  assert.equal(JSON.stringify(calls[0]).includes('ΠΑΠΑΔΟΠΟΥΛΟΣ'), false);
  assert.equal(JSON.stringify(calls[0]).includes('ΑΜΟΛΥΒΔΗ'), false);
  assert.equal('pageText' in calls[0], false);
  assert.equal('url' in calls[0], false);

  calls.length = 0;
  const html = '<html><title>BP station</title><div>Αμόλυβδη 95</div></html>';
  assert.equal(await reportScan({ receipt: { issuerName: 'ΠΑΠΑΔΟΠΟΥΛΟΣ ΕΝΕΡΓΕΙΑΚΗ Α.Ε.', pageText: html }, success: true, via: 'direct', proxied: false }, opts), true);
  assert.deepEqual(calls[0], { type: 'fuel', store: 'BP', success: true, via: 'direct' });
  assert.equal(JSON.stringify(calls).includes('station'), false);
  assert.equal(JSON.stringify(calls).includes('<html'), false);

  calls.length = 0;
  assert.equal(await reportScan({ receipt: { issuerName: 'ΠΑΠΑΔΟΠΟΥΛΟΣ ΕΝΕΡΓΕΙΑΚΗ Α.Ε.' }, text: 'subpage diesel', success: true, via: 'photo', proxied: false }, opts), true);
  assert.deepEqual(calls[0], { type: 'fuel', store: '', success: true, via: 'photo' });
});

test('source: ?src=pwastore is stored and sent (preview sends only t=1)', async () => {
  const storage = memory(); const sent = []; const replaced = [];
  await initSource({ waitTest: false, storage, loc: { href: 'https://spitothiki.web.app/?src=pwastore#overview', search: '?src=pwastore' }, hist: { state: null, replaceState: (_s, _t, url) => replaced.push(url) }, send: async (type, src) => { sent.push([type, src]); return true; } });
  assert.deepEqual(sent, [['visit', 'pwastore']]);
  assert.deepEqual(replaced, ['/#overview']);
  assert.deepEqual(JSON.parse(storage.getItem(SOURCE_KEY)), { src: 'pwastore', visit: true });
  const calls = [];
  const fetchImpl = async (_url, opts) => { calls.push(JSON.parse(opts.body)); return { ok: true }; };
  assert.equal(await sendEvent('visit', 'pwastore', { fetchImpl, online: true, origin: 'https://spitothiki--clean-ui-preview-a0syj022.web.app' }), true);
  assert.deepEqual(calls[0], { type: 'visit', src: 'pwastore', t: 1 });
  await sourceSignup({ storage, send: async (type, src) => { sent.push([type, src]); return true; } });
  assert.deepEqual(sent, [['visit', 'pwastore'], ['signup', 'pwastore']]);
});

test('source: vibez.gr directory links count as vibez', () => {
  assert.equal(parseSource('?utm_source=vibez.gr&utm_medium=referral&utm_campaign=directory&utm_content=feed_card'), 'vibez');
  assert.equal(parseSource('?utm_source=Vibez.GR'), 'vibez');
  assert.equal(parseSource('?src=vibez'), 'vibez');
  assert.equal(parseSource('', '/vibez'), 'vibez');
  assert.equal(parseSource('?utm_source=vibez.com'), 'other');
});

test('source: eftiaksa.gr directory links count as eftiaksa', () => {
  assert.equal(parseSource('?utm_source=eftiaksa.gr&utm_medium=referral&utm_campaign=project_directory'), 'eftiaksa');
  assert.equal(parseSource('?utm_source=Eftiaksa.GR'), 'eftiaksa');
  for (const v of ['www.eftiaksa.gr', 'eftiaksa_gr', 'eftiaksagr', 'eftiaxa', 'eftiaxa.gr']) assert.equal(parseSource('?utm_source=' + v), 'eftiaksa');
  assert.equal(parseSource('?src=eftiaksa'), 'eftiaksa');
  assert.equal(parseSource('', '/eftiaksa'), 'eftiaksa');
  assert.equal(parseSource('', '/EFTIAKSA/'), 'eftiaksa');
  assert.equal(parseSource('?utm_source=eftiaksa.com'), 'other');
});
