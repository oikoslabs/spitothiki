// v1.9.61: once-per-version «Νέα έκδοση» notice. Pure decision + a small dismissible banner.
export const SEEN_VERSION_KEY = 'spitothiki_seen_version';

// 'none' = same version, 'record' = brand-new user (save silently, no banner), 'show' = upgrade from an older version.
export function versionNotice(seen, current, existingUser) {
  if (seen === current) return 'none';
  if (!seen && !existingUser) return 'record';
  return 'show';
}

export function versionNoticeText(version, lang = 'el') {
  return lang === 'en'
    ? { msg: `New version ${version} — “Today” home view and add receipt items to pantry.`, ok: 'OK' }
    : { msg: `Νέα έκδοση ${version} — Αρχική «Σήμερα» και πέρασμα ειδών από απόδειξη στην αποθήκη.`, ok: 'Εντάξει' };
}

export function showVersionNotice({ version, existingUser, lang = 'el', storage = globalThis.localStorage, doc = globalThis.document }) {
  let seen = null;
  try { seen = storage.getItem(SEEN_VERSION_KEY); } catch { return false; }
  const what = versionNotice(seen, version, existingUser);
  const save = () => { try { storage.setItem(SEEN_VERSION_KEY, version); } catch { /* private mode */ } };
  if (what === 'record') save();
  if (what !== 'show' || !doc) return false;
  const host = doc.querySelector('#main-content') || doc.body;
  if (!host || doc.querySelector('#version-notice')) return false;
  const { msg, ok } = versionNoticeText(version, lang);
  const bar = doc.createElement('div');
  bar.id = 'version-notice'; bar.className = 'version-notice'; bar.setAttribute('role', 'status'); bar.setAttribute('data-no-i18n', '');
  const p = doc.createElement('p'); p.textContent = msg;
  const b = doc.createElement('button'); b.type = 'button'; b.className = 'button button-quiet'; b.textContent = ok;
  b.addEventListener('click', () => { save(); bar.remove(); });
  bar.append(p, b); host.prepend(bar);
  return true;
}
