// Inline line icons (Lucide/Material style): one uniform stroke, currentColor, decorative (aria-hidden).
// Used for the bottom bar, the home quick-action cards, the guide pill, Settings lists, the Μενού sheet and product-type (είδος) chips. Unknown glyphs fall back to the original emoji.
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
  megaphone: '<path d="m3 11 19-7-7 19-2.6-6.4L3 11z"/>',
  milk: '<path d="M8 2h8"/><path d="M9 2v3.2L7 8v13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V8l-2-2.8V2"/><path d="M7 8h10"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-3.8 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  meat: '<path d="M15.7 8.3a4 4 0 0 0-5.66-5.66c-3.1 3.1-2.2 7.3-1 9.5l-6 6a2.12 2.12 0 0 0 3 3l6-6c2.2 1.2 6.4 2.1 9.5-1a4 4 0 0 0-5.84-5.84z"/>',
  wheat: '<path d="M2 22 16 8"/><path d="M16 8c2-2 3-6 2-8-4 1-7 3-8 5"/><path d="M16 8c2 2 6 3 8 2-1-4-3-7-5-8"/><path d="M10 10c.5 2 2 3.5 4 4"/>',
  snowflake: '<path d="M12 2v20M4.9 6l14.2 12M4.9 18 19.1 6"/><path d="m8 4 4 2 4-2M8 20l4-2 4 2"/>',
  basket: '<path d="M4 10h16l-1.5 10H5.5L4 10z"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>',
  sponge: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  bread: '<path d="M4 11c0-4 3.5-7 8-7s8 3 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M4 11h16"/>',
  egg: '<path d="M12 22c4.4 0 8-4 8-10S14.5 2 12 2 4 6 4 12s3.6 10 8 10z"/>',
  cheese: '<path d="M2 12 13 3l9 9v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/><circle cx="9" cy="14" r="1.2"/><circle cx="15" cy="16" r="1.2"/>',
  chocolate: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 9h14M5 15h14M12 3v18"/>',
  wine: '<path d="M8 3h8l-1 8a5 5 0 1 1-6 0z"/><path d="M12 16v5M8 21h8"/>',
  beer: '<path d="M5 8h11v10a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/><path d="M16 9h2.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3c.5 1.5 1 2.5 2 3M12 3c.5 1.5 1 2.5 2 3"/>',
  can: '<path d="M7 6h10v14a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"/><path d="M7 6c0-2 10-2 10 0M7 10h10"/>',
  pasta: '<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M8 8c1 1 2 1 3 0s2-1 3 0 2 1 3 0"/>',
  salt: '<path d="M8 6h8l2 16H6z"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 12h.01M12 15h.01M14 12h.01"/>',
  olive: '<ellipse cx="12" cy="13" rx="6" ry="8"/><path d="M12 5c2-3 5-3 6-2"/>',
  bottle: '<path d="M10 2h4v3l2 2v13a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V7l2-2z"/>',
  paw: '<circle cx="11" cy="17" r="3.5"/><circle cx="6" cy="11" r="2"/><circle cx="11" cy="7" r="2"/><circle cx="16.5" cy="9" r="2"/><circle cx="17.5" cy="14" r="2"/>',
  lotion: '<path d="M10 2h4v3l2 2v13a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V7l2-2z"/><path d="M10 12h4"/>',
  paper: '<path d="M8 4c0-1.7 1.8-3 4-3s4 1.3 4 3v16c0 1.7-1.8 3-4 3s-4-1.3-4-3z"/><ellipse cx="12" cy="4" rx="4" ry="3"/>',
  pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z"/><path d="m8.5 8.5 7 7"/>',
  sprout: '<path d="M7 20h10"/><path d="M12 20V12"/><path d="M12 12c-3-1-6 .5-7 3 4 0 6-2 7-3"/><path d="M12 12c3-3 6-3 8-2-1 3-4 4-8 2"/>',
  cake: '<path d="M20 21H4v-6h16z"/><path d="M4 15a8 4 0 0 1 16 0"/><path d="M12 7v4M8 5c0-1 .8-2 2-2 .5 0 1 .3 2 2 .9-1.7 1.5-2 2-2 1.2 0 2 1 2 2"/>',
  cup: '<path d="M6 8h10l-1 11H7z"/><path d="M8 2v4M12 2v4"/>',
  carton: '<path d="M8 4h8v3l1 2v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l1-2z"/><path d="M11 4V2h2v2"/>',
  fish: '<path d="M6.5 12c4-6 9-8 15-6-1 5-3 8-7 10-2 1-4 1-6 0"/><path d="M3 9l3 3-3 3 1-3z"/><circle cx="16" cy="10" r=".8"/>',
  pepper: '<path d="M12 9c-4 1-7 6-5 11 4 2 9 0 11-5 1-3 0-6-2-7"/><path d="M12 9c1-3 4-4 5-3"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  honey: '<path d="M8 7h8l2 5H6z"/><path d="M6 12h12v8a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z"/><path d="M9 7V4h6v3"/>'
};
// emoji / glyph used by the app → icon name
export const ICON_FOR = {
  '📷': 'scan', '✓': 'list', '☕': 'coffee', '⛽': 'fuel', '⚡': 'zap', '☰': 'menu', '🧹': 'sparkles', '📅': 'calendar', '▦': 'package',
  '📝': 'note', '📄': 'note', '🚗': 'car', '🧾': 'receipt', '∑': 'chart', '🛒': 'cart', '🍳': 'chef', '✍️': 'pen', '➕': 'plus', '＋': 'plus',
  '⌂': 'home', '🏠': 'home', '⚙': 'settings', '📖': 'book', '🎯': 'target', '📢': 'megaphone',
  '🥛': 'milk', '🥬': 'leaf', '🍗': 'meat', '🌾': 'wheat', '🧊': 'snowflake', '🧽': 'sponge', '🧺': 'basket', '📦': 'package',
  '🍞': 'bread', '🥚': 'egg', '🧀': 'cheese', '🍫': 'chocolate', '🍷': 'wine', '🍺': 'beer', '🥫': 'can', '🍝': 'pasta',
  '🧂': 'salt', '🫒': 'olive', '🍼': 'bottle', '🐾': 'paw', '🐶': 'paw', '🧴': 'lotion', '🧻': 'paper', '💊': 'pill',
  '🌿': 'sprout', '👥': 'users', '🍰': 'cake', '🥤': 'cup', '🧃': 'carton', '🐟': 'fish', '🌶️': 'pepper', '🍯': 'honey'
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
