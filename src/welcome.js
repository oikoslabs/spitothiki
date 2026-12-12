// v1.9.58 (preview): first-use welcome question «Τι θες να κάνεις πρώτα;» + one-tap starter items.
// Shown once per household (and once per device when signed out), only while there is no real data of the user's own
// (example items don't count). Pure helpers here (unit-tested); the screens live in app.js.
// Privacy: nothing is sent anywhere. The only thing remembered is a flag in this phone's storage.
import { DATA_KINDS } from './storage.js';

export const WELCOME_KEY = 'spitothiki:welcome';
// One flag per household: «spitothiki:welcome:local» when signed out, «spitothiki:welcome:<household>» when signed in.
export const welcomeKey = (householdId = '') => WELCOME_KEY + ':' + (String(householdId || '').trim() || 'local');

export const WELCOME_CHOICES = [
  { id: 'expiry', icon: '⏰', title: 'Να θυμάμαι τις λήξεις', hint: 'Πρόσθεσε τα πρώτα προϊόντα του σπιτιού' },
  { id: 'spend', icon: '🧾', title: 'Να βλέπω πόσα ξοδεύω', hint: 'Σκάναρε μια απόδειξη' },
  { id: 'bills', icon: '📄', title: 'Να μη ξεχνάω λογαριασμούς', hint: 'Πρόσθεσε τον πρώτο λογαριασμό' }
];

// Any saved thing of the user's own (any list). Example items (demo: true) don't count.
export function hasOwnData(state = {}) {
  return DATA_KINDS.some((kind) => {
    const list = state?.[kind];
    if (!Array.isArray(list)) return false;
    return kind === 'items' ? list.some((item) => !item?.demo) : list.length > 0;
  });
}

// Wait until sync has settled, so a person who signs in on a new phone (data arriving) never sees the question.
export const syncSettled = (status = {}) => {
  const s = status?.state;
  if (s === 'loading' || s === 'connecting') return false;
  if (s === 'error' && status?.user) return false;
  return true;
};

export function shouldShowWelcome({ state = {}, done = false, status = { state: 'disabled' }, busy = false } = {}) {
  if (done || busy) return false;
  if (!syncSettled(status)) return false;
  return !hasOwnData(state);
}

// ~10 common Greek household items. unit/category/location use the same values as the product form.
export const STARTER_ITEMS = [
  { id: 'milk', name: 'Γάλα', emoji: '🥛', category: 'Γαλακτοκομικά', location: 'Ψυγείο', unit: 'λίτρα' },
  { id: 'eggs', name: 'Αυγά', emoji: '🥚', category: 'Γαλακτοκομικά', location: 'Ψυγείο', unit: 'πακέτα' },
  { id: 'bread', name: 'Ψωμί', emoji: '🍞', category: 'Ξηρά τρόφιμα', location: 'Ντουλάπι', unit: 'τεμ.' },
  { id: 'feta', name: 'Τυρί φέτα', emoji: '🧀', category: 'Γαλακτοκομικά', location: 'Ψυγείο', unit: 'πακέτα' },
  { id: 'yogurt', name: 'Γιαούρτι', emoji: '🥣', category: 'Γαλακτοκομικά', location: 'Ψυγείο', unit: 'τεμ.' },
  { id: 'tomatoes', name: 'Ντομάτες', emoji: '🍅', category: 'Φρούτα & λαχανικά', location: 'Ψυγείο', unit: 'κιλά' },
  { id: 'coffee', name: 'Καφές', emoji: '☕', category: 'Ροφήματα', location: 'Ντουλάπι', unit: 'πακέτα' },
  { id: 'sugar', name: 'Ζάχαρη', emoji: '🍬', category: 'Ξηρά τρόφιμα', location: 'Ντουλάπι', unit: 'πακέτα' },
  { id: 'dish-soap', name: 'Απορρυπαντικό πιάτων', emoji: '🧽', category: 'Καθαριότητα', location: 'Ντουλάπι', unit: 'τεμ.' },
  { id: 'paper-towels', name: 'Χαρτί κουζίνας', emoji: '🧻', category: 'Καθαριότητα', location: 'Ντουλάπι', unit: 'πακέτα' }
];

export const foldName = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('el-GR');

// Which starter names are already there (so the chip shows ✓ and a second tap never adds a duplicate).
export function starterStatus(state = {}) {
  const stock = new Set((state.items || []).map((i) => foldName(i?.name)));
  const list = new Set((state.shopping || []).filter((r) => !r?.checked).map((r) => foldName(r?.name)));
  const out = {};
  for (const s of STARTER_ITEMS) out[s.id] = { stock: stock.has(foldName(s.name)), list: list.has(foldName(s.name)) };
  return out;
}

// Pure: returns the new state with one starter item added to 'stock' or 'list' (real data, not demo-flagged).
// create* functions come from domain.js (passed in so this file stays free of ids/time for tests).
export function addStarter(state, id, target, { createPantryItem, createShoppingItem }) {
  const s = STARTER_ITEMS.find((x) => x.id === id);
  if (!s) return { state, added: false };
  const here = starterStatus(state)[id];
  if (target === 'list') {
    if (here.list) return { state, added: false };
    const row = createShoppingItem({ name: s.name, quantity: 1, unit: s.unit });
    return { state: { ...state, shopping: [...(state.shopping || []), row] }, added: true };
  }
  if (here.stock) return { state, added: false };
  const item = createPantryItem({ name: s.name, quantity: 1, unit: s.unit, minimum: 0, category: s.category, location: s.location });
  return { state: { ...state, items: [...(state.items || []), item] }, added: true };
}

export const WELCOME_EN = {
  'Πού να μπει;': 'Where should it go?',
  'Συνηθισμένα προϊόντα': 'Common products',
  'Γάλα': 'Milk', 'Αυγά': 'Eggs', 'Ψωμί': 'Bread', 'Τυρί φέτα': 'Feta cheese', 'Γιαούρτι': 'Yogurt', 'Ντομάτες': 'Tomatoes', 'Καφές': 'Coffee', 'Ζάχαρη': 'Sugar', 'Απορρυπαντικό πιάτων': 'Dish soap', 'Χαρτί κουζίνας': 'Paper towels',
  'Τι θες να κάνεις πρώτα;': 'What would you like to do first?',
  'Διάλεξε ένα. Αλλάζει όποτε θες και δεν χάνεις τίποτα.': 'Pick one. You can change your mind any time and you lose nothing.',
  'Να θυμάμαι τις λήξεις': 'Remember expiry dates',
  'Να βλέπω πόσα ξοδεύω': 'See how much I spend',
  'Να μη ξεχνάω λογαριασμούς': 'Never forget a bill',
  'Πρόσθεσε τα πρώτα προϊόντα του σπιτιού': 'Add the first products at home',
  'Σκάναρε μια απόδειξη': 'Scan a receipt',
  'Πρόσθεσε τον πρώτο λογαριασμό': 'Add your first bill',
  'Αργότερα': 'Later',
  'ΞΕΚΙΝΑΜΕ': 'LET’S START',
  'Τι έχεις σπίτι;': 'What do you have at home?',
  'Πάτα ό,τι έχεις ή χρειάζεσαι. Μπαίνει αμέσως.': 'Tap what you have or need. It is added at once.',
  'Πρόσθεσε στο απόθεμα': 'Add to stock',
  'Πρόσθεσε στη λίστα αγορών': 'Add to shopping list',
  'Στο απόθεμα': 'In stock',
  'Στη λίστα αγορών': 'On shopping list',
  'Τέλος': 'Done',
  '＋ Άλλο προϊόν με ημερομηνία λήξης': '＋ Another product with expiry date',
  'Διάλεξε από συνηθισμένα προϊόντα': 'Pick from common products',
  'Μπήκε στο απόθεμα: {name}': 'Added to stock: {name}',
  'Μπήκε στη λίστα: {name}': 'Added to list: {name}',
  'Βάλε το προϊόν και, αν έχει, την ημερομηνία λήξης. Θα σου πω πριν λήξει.': 'Enter the product and, if it has one, the expiry date. I will tell you before it expires.',
  'Γράψε τον λογαριασμό (π.χ. ΔΕΗ), το ποσό και πότε λήγει. Θα σου θυμίσω εγώ.': 'Enter the bill (e.g. electricity), the amount and when it is due. I will remind you.',
  'Για να σε ειδοποιώ πριν λήξουν, πάτα ✎ σε ένα προϊόν και βάλε ημερομηνία λήξης.': 'To be told before they expire, tap ✎ on a product and add an expiry date.',
  'Σκάναρε μια απόδειξη και τα έξοδα του μήνα μπαίνουν μόνα τους.': 'Scan a receipt and this month’s spending adds itself up.',
  'Έτοιμο, το πρώτο προϊόν μπήκε στη λίστα αγορών.': 'Done, your first product is on the shopping list.'
};
