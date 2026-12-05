// Inline line icons (Lucide/Material style): one uniform stroke, currentColor, decorative (aria-hidden).
// Used for the bottom bar, the home quick-action cards, the guide pill, Settings lists and the Μενού sheet. Unknown glyphs fall back to the original emoji.
const P = {
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
  list: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8M13 12h8M13 18h8"/>',
  coffee: '<path d="M10 2v2M14 2v2M6 2v2"/><path d="M16 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h13v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/>',
  fuel: '<path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-7a2 2 0 0 0-.6-1.4L18 5"/><path d="M14 21V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v16"/><path d="M2 21h13M3 9h11"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  package: '<path d="m7.5 4.3 9 5.1"/><path d="M21 8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
  note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h8"/>',
  receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h2l2.7 12.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6L22 7H5.1"/>',
  chef: '<path d="M17 21a1 1 0 0 0 1-1v-5.4c0-.5.3-.8.7-1a4 4 0 0 0-2.1-7.6 5 5 0 0 0-9.2 0 4 4 0 0 0-2.1 7.6c.4.2.7.5.7 1V20a1 1 0 0 0 1 1z"/><path d="M6 17h12"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  megaphone: '<path d="m3 11 19-7-7 19-2.6-6.4L3 11z"/>'
};
// emoji / glyph used by the app → icon name
export const ICON_FOR = {
  '📷': 'scan', '✓': 'list', '☕': 'coffee', '⛽': 'fuel', '⚡': 'zap', '☰': 'menu', '🧹': 'sparkles', '📅': 'calendar', '▦': 'package',
  '📝': 'note', '📄': 'note', '🚗': 'car', '🧾': 'receipt', '∑': 'chart', '🛒': 'cart', '🍳': 'chef', '✍️': 'pen', '➕': 'plus', '＋': 'plus',
  '⌂': 'home', '🏠': 'home', '⚙': 'settings', '📖': 'book', '🎯': 'target', '📢': 'megaphone'
};
export const iconSvg = (glyph, size = 22) => {
  const name = ICON_FOR[glyph]; if (!name) return glyph;
  return `<svg class="ui-icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name]}</svg>`;
};
// Replace leftover emoji glyphs (sidebar, Μενού sheet, settings lists) with the same line icons as the bottom bar.
export const ICON_SLOTS = '.nav-icon, .menu-icon, .bar-name [aria-hidden="true"], #bar-add [aria-hidden="true"], .bar-pinned [aria-hidden="true"], .home-choice [aria-hidden="true"], .home-more-chip [aria-hidden="true"], .menu-button [aria-hidden="true"], .home-button';
export const paintMappedIcons = (root, size = 20) => {
  if (!root?.querySelectorAll) return;
  root.querySelectorAll(ICON_SLOTS).forEach((el) => {
    if (el.querySelector('svg.ui-icon')) return;
    const glyph = (el.textContent || '').trim();
    if (!ICON_FOR[glyph]) return;
    el.innerHTML = iconSvg(glyph, size);
  });
};
