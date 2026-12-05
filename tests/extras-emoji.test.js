import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { suggestEmoji, EXTRA_EMOJI_GROUPS, EXTRA_EMOJI_PALETTE, EMOJI_HINTS, cleanEmoji, EXTRA_DEFAULT_EMOJI } from '../src/extras.js';

test('suggestEmoji: everyday Greek and English names pick a fitting icon; unknowns stay empty', () => {
  const cases = {
    'Φούρνος': '🥐', 'ψωμί': '🥐', 'Τυρόπιτα': '🥐', 'κρουασάν': '🥐', croissant: '🥐',
    'πίτσα': '🍕', pizza: '🍕', 'μπέργκερ': '🍔', burger: '🍔',
    'σουβλάκι': '🥙', 'γύρος': '🥙',
    'φαγητό': '🍽️', 'γεύμα': '🍽️', 'ταβέρνα': '🍽️', restaurant: '🍽️',
    'γλυκό': '🍰', 'τούρτα': '🍰', cake: '🍰',
    'φρούτα': '🍎', 'φαρμακείο': '💊', 'φάρμακα': '💊', pharmacy: '💊', 'γιατρός': '🩺',
    'βενζίνη': '⛽', 'καύσιμα': '⛽', 'διόδια': '🛣️', 'ταξί': '🚕', taxi: '🚕',
    'πλυντήριο αυτοκινήτου': '🚗', 'κουρείο': '💇', 'κομμωτήριο': '💇',
    'καλλυντικά': '🧴', 'προσωπική φροντίδα': '🧴', 'δώρο': '🎁', 'λουλούδια': '💐',
    'κατοικίδιο': '🐾', 'σκύλος': '🐾', 'γάτα': '🐾',
    'σινεμά': '🎬', 'θέατρο': '🎬', 'γυμναστήριο': '🏋️', gym: '🏋️',
    'ρούχα': '👕', 'παπούτσια': '👟', 'βιβλίο': '📚', 'παιχνίδι': '🎮',
    'εργαλεία': '🔧', 'ταχυδρομείο': '📦', 'κούριερ': '📦', 'τηλέφωνο': '📱',
    'καθαριστήριο': '🧺', 'τράπεζα': '💳', 'προμήθεια': '💳'
  };
  for (const [name, emoji] of Object.entries(cases)) assert.equal(suggestEmoji(name), emoji, name);
  assert.equal(suggestEmoji('xyz'), '');
  assert.equal(suggestEmoji(''), '');
});

test('suggestEmoji: earlier everyday hints still work (coffee, papers, drinks, tickets…)', () => {
  assert.equal(suggestEmoji('Φρέντο'), '☕');
  assert.equal(suggestEmoji('Καφές'), '☕');
  assert.equal(suggestEmoji('espresso'), '☕');
  assert.equal(suggestEmoji('Σάντουιτς'), '🥪');
  assert.equal(suggestEmoji('τοστ'), '🥪');
  assert.equal(suggestEmoji('σνακ'), '🥪');
  assert.equal(suggestEmoji('Εφημερίδα'), '📰');
  assert.equal(suggestEmoji('Red Bull'), '🥤');
  assert.equal(suggestEmoji('μπύρα'), '🍺');
  assert.equal(suggestEmoji('παγωτό'), '🍦');
  assert.equal(suggestEmoji('σοκολάτα'), '🍫');
  assert.equal(suggestEmoji('πάρκινγκ'), '🅿️');
  assert.equal(suggestEmoji('εισιτήριο'), '🎫');
  assert.equal(suggestEmoji('καπνός'), '🚬');
  assert.equal(suggestEmoji('νερό'), '💧');
  assert.ok(EMOJI_HINTS.length >= 19);
});

test('extras emoji palette is 40–50 unique everyday icons in five groups', () => {
  assert.equal(EXTRA_EMOJI_GROUPS.length, 5);
  assert.equal(new Set(EXTRA_EMOJI_PALETTE).size, EXTRA_EMOJI_PALETTE.length);
  assert.ok(EXTRA_EMOJI_PALETTE.length >= 40 && EXTRA_EMOJI_PALETTE.length <= 50, String(EXTRA_EMOJI_PALETTE.length));
  assert.ok(EXTRA_EMOJI_PALETTE.includes('🥐') && EXTRA_EMOJI_PALETTE.includes('💊') && EXTRA_EMOJI_PALETTE.includes(EXTRA_DEFAULT_EMOJI));
});

test('new-button and edit forms open a picker; live name typing updates the preview unless the user picked one', () => {
  const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.match(app, /emojiPickButton\('extras-new-emoji'\)/);
  assert.match(app, /emojiPickerPanel\('extras-new-emoji'\)/);
  assert.match(app, /emojiPickButton\('extras-cat-emoji'/);
  assert.match(app, /emojiPickerPanel\('extras-cat-emoji'\)/);
  assert.match(app, /extras-new-emoji/);
  assert.match(app, /extras-cat-emoji/);
  assert.match(app, /data-action="emoji-pick-open"/);
  assert.match(app, /data-action="emoji-pick"/);
  assert.match(app, /Άλλο emoji/);
  assert.match(app, /syncExtrasEmojiFromName/);
  assert.match(app, /data-emoji-manual/);
  assert.equal(cleanEmoji('🎟️ extra'), '🎟️');
});
