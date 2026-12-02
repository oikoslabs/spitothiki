// Light / dark / automatic theme: saved choice + the attributes the stylesheet reads.
export const THEME_KEY = 'spitothiki:theme';
export const TRUE_BLACK_KEY = 'spitothiki:true-black'; // «Καθαρό μαύρο (AMOLED)»: only has an effect while the dark theme is on

export function currentTheme() {
  try { const theme = localStorage.getItem(THEME_KEY); return theme === 'light' || theme === 'dark' ? theme : 'auto'; } catch { return 'auto'; }
}

export function trueBlack() { try { return localStorage.getItem(TRUE_BLACK_KEY) === '1'; } catch { return false; } }
export function setTrueBlack(on) {
  try { if (on) localStorage.setItem(TRUE_BLACK_KEY, '1'); else localStorage.removeItem(TRUE_BLACK_KEY); } catch {}
  applyTheme();
  return Boolean(on);
}

export function applyTheme(theme = currentTheme()) {
  if (theme === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  const dark = theme === 'dark' || (theme === 'auto' && window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.dark = dark ? '1' : '';
  if (trueBlack()) document.documentElement.dataset.trueBlack = '1'; else delete document.documentElement.dataset.trueBlack;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? (trueBlack() ? '#000000' : '#0e1512') : '#f5f7f1');
}
