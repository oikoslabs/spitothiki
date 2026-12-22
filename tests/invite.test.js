import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { INVITE_URL, inviteMessage, shareInvite, showInviteTip, viberInviteUrl, whatsappInviteUrl, INVITE_EN } from '../src/invite.js';
import { SOURCES, parseSource } from '../src/source.js';
import { iconSvg } from '../src/icons.js';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('invite: link and message point to ?src=invite, no household code', () => {
  assert.equal(INVITE_URL, 'https://spitothiki.web.app/?src=invite');
  const el = inviteMessage('el');
  assert.equal(el, `Χρησιμοποιώ τη Σπιτοθήκη για να θυμάμαι λήξεις, λογαριασμούς και έξοδα του σπιτιού. Είναι δωρεάν, έλα να τη μοιραστούμε: ${INVITE_URL}`);
  assert.match(inviteMessage('en'), /\?src=invite$/);
  assert.doesNotMatch(el, /κωδικ/i);
  assert.equal(decodeURIComponent(whatsappInviteUrl(el).split('text=')[1]), el);
  assert.ok(whatsappInviteUrl(el).startsWith('https://wa.me/?text='));
  assert.ok(viberInviteUrl(el).startsWith('viber://forward?text='));
});

test('invite: native share, cancel, and fallback', async () => {
  assert.equal(await shareInvite({}, 'm'), 'fallback');
  let got;
  assert.equal(await shareInvite({ share: async (d) => { got = d; } }, 'm'), 'shared');
  assert.equal(got.text, 'm');
  assert.equal(await shareInvite({ share: async () => { throw Object.assign(new Error('x'), { name: 'AbortError' }); } }, 'm'), 'cancelled');
  assert.equal(await shareInvite({ share: async () => { throw new Error('nope'); } }, 'm'), 'fallback');
});

test('invite: home tip only for one-member households, not dismissed, with data', () => {
  assert.equal(showInviteTip({ members: 0 }), true);
  assert.equal(showInviteTip({ members: 1 }), true);
  assert.equal(showInviteTip({ members: 2 }), false);
  assert.equal(showInviteTip({ members: 1, dismissed: true }), false);
  assert.equal(showInviteTip({ members: 0, hasData: false }), false);
});

test('invite: wired in Settings (both sync states), home, dialog and service worker', () => {
  const app = read('src/app.js');
  assert.equal((app.match(/\$\{renderInviteSettings\(\)\}/g) || []).length, 2);
  assert.match(app, /\$\{renderTesterCard\(\)\}\$\{renderInviteTip\(\)\}/);
  assert.match(app, /action === 'family-invite'/);
  assert.match(app, /Κάλεσε την οικογένειά σου/);
  const html = read('index.html');
  assert.match(html, /<dialog id="invite-dialog"/);
  for (const id of ['invite-viber', 'invite-whatsapp', 'invite-copy']) assert.ok(html.includes(id), id);
  assert.match(read('sw.js'), /'\.\/src\/invite\.js'/);
  assert.match(iconSvg('👥'), /<svg/);
  for (const key of Object.keys(INVITE_EN)) assert.ok(INVITE_EN[key].length > 0);
});

test('invite: stats source word is allowed (client + short link)', () => {
  assert.ok(SOURCES.includes('invite'));
  assert.equal(parseSource('?src=invite'), 'invite');
  assert.equal(parseSource('', '/invite'), 'invite');
  assert.match(read('firebase.json'), /pwastore\|invite[|)]/);
  assert.match(read('sw.js'), /pwastore\|invite[|)]/);
});
