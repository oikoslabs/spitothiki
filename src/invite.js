// v1.9.57 (preview): «Κάλεσε την οικογένειά σου» — share the app link with family/friends.
// Privacy: the invite is ONLY to the app (https://spitothiki.web.app/?src=invite). It never includes a household
// join code; the invited person can join the shared household later with the code from «＋ Πρόσκληση μέλους».
// Uses the phone's own share sheet (navigator.share); otherwise a small dialog with Viber, WhatsApp and copy.

export const INVITE_URL = 'https://spitothiki.web.app/?src=invite';
export const INVITE_TEXT = 'Χρησιμοποιώ τη Σπιτοθήκη για να θυμάμαι λήξεις, λογαριασμούς και έξοδα του σπιτιού. Είναι δωρεάν, έλα να τη μοιραστούμε:';
export const INVITE_DISMISS_KEY = 'spitothiki:invite-tip-dismissed';

// Full message for one language. English UI gets the English wording.
export function inviteMessage(lang = 'el') {
  if (lang === 'en') return `I use Spitothiki to remember expiry dates, bills and household expenses. It's free, come and share it with me: ${INVITE_URL}`;
  return `${INVITE_TEXT} ${INVITE_URL}`;
}

export const whatsappInviteUrl = (message) => `https://wa.me/?text=${encodeURIComponent(message)}`;
export const viberInviteUrl = (message) => `viber://forward?text=${encodeURIComponent(message)}`;

// Try the native share sheet. Returns 'shared', 'cancelled' (user closed it: show nothing else) or 'fallback'.
export async function shareInvite(nav, message) {
  if (typeof nav?.share !== 'function') return 'fallback';
  try {
    await nav.share({ title: 'Σπιτοθήκη', text: message });
    return 'shared';
  } catch (error) {
    return error?.name === 'AbortError' ? 'cancelled' : 'fallback';
  }
}

// Home tip: only while the household has at most one member (signed out = just this person), and not dismissed.
export function showInviteTip({ members = 0, dismissed = false, hasData = true } = {}) {
  return !dismissed && hasData && Number(members || 0) <= 1;
}

export const INVITE_EN = {
  'Κάλεσε την οικογένειά σου': 'Invite your family',
  'Στείλε τον σύνδεσμο της Σπιτοθήκης σε κάποιον δικό σου. Είναι δωρεάν.': 'Send the Spitothiki link to someone close to you. It’s free.',
  'Ο σύνδεσμος ανοίγει μόνο την εφαρμογή και δεν περιέχει κωδικό του σπιτιού σου. Αφού γραφτεί, μπορεί να μπει στο κοινό σπίτι με τον κωδικό από «＋ Πρόσκληση μέλους».': 'The link only opens the app and does not contain your household code. After signing up, they can join the shared household with the code from «＋ Invite member».',
  'Χρησιμοποιείς τη Σπιτοθήκη μόνος σου; Κάλεσε κάποιον δικό σου να τη χρησιμοποιεί μαζί σου.': 'Using Spitothiki on your own? Invite someone close to use it with you.',
  'Απόκρυψη πρόσκλησης': 'Hide invite',
  'ΚΟΙΝΟΠΟΙΗΣΗ': 'SHARE',
  'Διάλεξε πού θα στείλεις την πρόσκληση.': 'Choose where to send the invite.',
  'Αντιγραφή συνδέσμου': 'Copy link',
  'Ο σύνδεσμος αντιγράφηκε.': 'The link was copied.',
  'Κείμενο πρόσκλησης': 'Invite text'
};
