import { MAX_QUANTITY, expiringItems, createPantryItem, createShoppingItem, expiringWithin, expiryStatus, expiryWarning, finishItemToShopping, normalizeSearch, normalizeUnit, pantrySummary, receiveShoppingItem, returnShoppingItem, shoppingListText, syncShoppingWithItem, toggleShoppingItem } from './domain.js';
import { filterRows, searchFieldHtml } from './list-search.js';
import { adoptCamera, captureVideoFrame, decodeImageCodes, lookupBarcode, normalizeBarcode, requestCamera, SCAN_IDLE_FALLBACK_MS, scanMode, startScanner, warmScanner } from './barcode.js';
import { isUrlCode, lastTollAmount, parseTollBarcode, parseTollText, tollAmountFromText } from './toll-barcode.js';
import { authProviders, firebaseConfig } from './firebase-config.js';
import { loadState, parseBackup, saveState } from './storage.js';
import { classifyReceiptUrl, extractReceiptLink, fetchAadeShop, fetchReceipt, findRelatedReceipt, receiptId, receiptLinkError } from './receipt.js';
import { ingredientName, isNewRecipe, pantryIngredients, recipeCat, scoreRecipe, suggestBuiltin } from './recipes.js';
import { WASTE_REASONS, addDays, applyWaste, createStore, createWaste, groupByStore, monthKey, rowCategory, monthlySpending, moveCategory, purchaseFor, shiftMonth, storeOrder, wasteStats } from './features.js';
import { showSigninCard, shouldShowSigninPrompt, promptSeen, markPromptSeen, countEntries, isSignedOutForPrompt, SIGNIN_PROMPT_KEYS } from './features.js';
import { routeCode, parseStoreReceiptBarcode } from './scan-router.js';
import { deleteReceipt, isStaleReceipt, listReceipts, receiptCategory, receiptItems, receiptMonths } from './receipts.js';
import { PROTECT_SEEN_KEY, PROTECT_SNOOZE_KEY, authKnown, showProtectCard, showProtectSheet, snoozeUntilFrom, storageMode } from './protect.js';
import { STARTER_ITEMS, WELCOME_CHOICES, addStarter, shouldShowWelcome, starterStatus, welcomeKey } from './welcome.js';
import { BILL_PRESETS, ONBOARD_KEY, PRESETS_KEY, pendingPresets, shouldOnboard, hasData as hasAnyData, hasRealData } from './onboarding.js';
import { applyDisplayPrefs, highContrast, setHighContrast, setTextSize, textSize } from './prefs.js';
import { RECURRING_INTERVALS, applyRecurring, createRecurring, dueFromSnapshot, expirySnapshot, parseVoiceItems } from './features.js';
import { MEAL_SLOTS, copyPreviousWeek, createMeal, recipeFromMealDb, shiftDays, weekDays, weekShoppingNeeds, weekStart } from './mealplan.js';
import { BUILTIN_RECIPES, RECIPE_CATS } from './recipes.js';
import { BILL_ICONS, BILL_PERIODS, BILL_TYPES, applyAutoPay, autoPayFor, incomeTaxPlan, billCountInfo, billsMonthList, billsMonthSplit, scheduledDebits, billStats, billsDue, billPaidToast, createBill, guessBillType, paidHistory, parseBillCode, unpaidBills, payBill, unpayBill } from './bills.js';
import { BILL_PAY_TOAST, canOfferBillPay, copyBillRf, officialPayPage, openOfficialPayPage } from './bill-pay.js';
import { findDuplicateBill, isUtilityBill, parseBillText, readBillFile } from './bill-pdf.js';
import { initDietUi, renderDietSection } from './diet-ui.js';
import { SHARED, cleanName, memberNames, monthBalance, monthExpenses, payerOf, setPayer, settlementsFor } from './whopaid.js';
import { lastScanDate, pushDates, scanNudgeDates, pushSupported, pushSubscription, syncPush, stopPush } from './push.js';
import { autoListAdds } from './auto-list.js';
import { comparePrices, listComparison } from './price-compare.js';
import { productPriceHistory } from './price-history.js';
import { extractShelfPrice, lastReceiptPrice } from './shelf-price.js';
import { NOTE_MAX, archiveChecked, cleanNote, createNoticeBatcher, listNoticeText, quickSuggestions, reshop, reshopSource, setRowNote, shoppingChanges } from './shopping-extras.js';
import { addCartItem, budgetState, createTrip, finishTrip, lastPrice, lineTotal, remainingShopping, removeCartItem, tripForReceipt, updateCartItem } from './cart.js';
import { VM_MODES, interpretCode } from './gs1.js';
import { initBackToTop } from './back-to-top.js';
import { HOME_KEY, HOME_OPTIONS, DEFAULT_HOME, parseHomeState, serializeHome, toggleHome } from './home-actions.js';
import { todaySummary } from './today.js';
import { applyReceiptToPantry, extractStockCandidates, matchPantryItem, readReceiptStockPrompt, setReceiptStockPrompt } from './receipt-stock.js';
import { insightChange, insightShort, insightText, monthInsights, spendSlices } from './month-insights.js';
import { NOTICE_KEY, activeBudget, budgetReport, createBudget, hasBudget, monthSpend, shouldNotify } from './budget.js';
import { EPAY_ID, activeEpayTarget, createEpayTarget, epaymentReport, isMarkedCash, paidCashWrite, paymentFromMethods } from './epayment-target.js';
import { buildExpenseCsv } from './csv-export.js';
import { NOTICE_KEY as CAL_NOTICE_KEY, PERSON_ALL, RECUR_OPTIONS, buildIcs, calendarEntries, calendarProEnabled, createEvent, dayDots, entriesOn, googleEventUrl, monthBounds, monthGrid, personColor, shortDayMonth, shouldNotify as calendarShouldNotify, weekBounds } from './calendar.js';
import { createReceiptPdf, periodBoundsForMonth } from './receipt-pdf.js';
import { GUIDE_SECTIONS, guideHeading, searchGuide, sectionForView } from './guide.js';
import { PRODUCT_TYPE_DEFAULT_EMOJI, PRODUCT_TYPE_EMOJIS, allProductTypes, createProductType, customProductTypes, deleteProductType, effectiveType, isCustomTypeId, isProductType, mergeTypeRows, setProductTypes, suggestTypeEmoji, typeEmoji, typeLabel, typeName, upsertProductType, validType } from './product-types.js';
import { BAR_KEY, BAR_MAX, BAR_OPTIONS, DEFAULT_BAR, barActive, barOption, moveBar, parseBar, toggleBar } from './bar.js';
import { iconSvg, paintMappedIcons } from './icons.js';
import { CHORE_SUGGESTIONS, choreDates, choreMembers, choreStatus, choreNotice, choresDueToday, choresSummary, createChore, historyCounts, lastDone, markDone, nextDue, sortChores, undoDone } from './chores.js';
import { decryptBackup, decryptWithKey, deriveDeviceKey, encryptBackup, encryptWithKey, readBackup } from './backup-crypto.js';
import { DRIVE_AUTO_KEY, DRIVE_ENABLED_KEY, DRIVE_HASH_KEY, DRIVE_LAST_KEY, autoBackupDue, createDriveClient, stateHash } from './gdrive.js';
import { forgetToken, getDriveToken } from './gdrive-auth.js';
import { confirmWordOk } from './account-delete.js';
import { DISPOSABLE_EMAIL_MSG, isDisposableEmail } from './disposable-email.js';
import { MARKETING_HINT, MARKETING_LABEL, readMarketingCheckbox } from './marketing-consent.js';
import { clearDriveKey, loadDriveKey, saveDriveKey } from './drive-key.js';
import { applyReceiptEdit, receiptEditError } from './receipt-edit.js';
import { addManualExpense, createManualExpense, guessManualCategory, manualCategory, parseAmount, photoFailPrefill, shouldAskAmount } from './manual-expense.js';
import { EXPENSE_CAT_DEFAULT_EMOJI, NO_CATEGORY, createExpenseCategory, deleteExpenseCategory, effectiveItemCategory, expenseCategories, expenseCategoryMonth, rememberedExpenseCategory, upsertExpenseCategory, visibleSpendRows } from './expense-cats.js';
import { BACKUP_SNOOZE_KEY, LAST_BACKUP_KEY, backupReminderDue, dequeue, enqueue, hasData, loadQueue, saveQueue } from './offline.js';
import { TRANSPORT_ICONS, TRANSPORT_TYPES, applyTransportRecurring, classifyReceipt, consumptionFor, createTransport, createTransportRecurring, fuelStats, mergeAadePhoto, pricePerLiter, transportMonth } from './transport.js';
import { EXTRA_DEFAULT_EMOJI, EXTRA_SUGGESTIONS, LEGACY_EXTRA_CATEGORIES, createExtra, createExtraCategory, deleteExtraCategory, extraCategories, findExtraCategory, suggestEmoji, cleanEmoji, EXTRA_EMOJI_GROUPS, extrasMonth, extrasSummary, lastUnitPrice, quickExtra, setExtraQty, unitPrice } from './extras.js';
import { showVersionNotice } from './version-notice.js';
import { getLang, locale, setLang, t, translateDom, untranslatedGreek } from './i18n.js';
import { daysUntil, escapeHtml, expiryLabel, formatDate, localDateKey, readKey, writeKey } from './format.js';
import { THEME_KEY, applyTheme, currentTheme, setTrueBlack, trueBlack } from './theme.js';
import { initSource, sourceSignup, reportScan, applyOwnerTestStatus, scanFailReason } from './source.js';
import { isOwnerEmail } from './owner.js';
import { TESTER_KEY, TWA_SESSION_KEY, isAndroid, isPlayApp, showTesterCard, TESTER_GROUP_URL, TESTER_PLAY_URL } from './tester-card.js';
import { INVITE_DISMISS_KEY, INVITE_URL, inviteMessage, shareInvite, showInviteTip, viberInviteUrl, whatsappInviteUrl } from './invite.js';
import { IOS_INSTALL_CLOSE, IOS_INSTALL_DISMISS_KEY, IOS_INSTALL_RESHOW, IOS_INSTALL_SETTINGS, iosInstallBrowserForHint, iosInstallCopy, shouldShowIosInstallHint } from './ios-install.js';

const viewRoot = document.querySelector('#view-content');
const itemDialog = document.querySelector('#item-dialog');
const confirmDialog = document.querySelector('#confirm-dialog');
const itemForm = document.querySelector('#item-form');
const backupFile = document.querySelector('#backup-file');
const toast = document.querySelector('#toast');

// v1.8.2: anonymous source count (first open only; devices used before are 'existing'). Never blocks the app.
const sourceHasData = (() => { try { return Boolean(localStorage.getItem('spitothiki:v1') || localStorage.getItem(ONBOARD_KEY)); } catch { return false; } })();
// v1.9.5: read before initSource() cleans ?src=play from the address.
const testerCtx = (() => { let session = null; try { session = sessionStorage; } catch {} const play = isPlayApp({ search: location.search, referrer: document.referrer, session }); if (play) { try { session?.setItem(TWA_SESSION_KEY, '1'); } catch {} } return play; })();
initSource({ hasData: sourceHasData });
let state = loadState();
setProductTypes(state.productTypes); // v1.9.20: own product types («Είδος προϊόντος»)
const VIEWS = ['overview', 'pantry', 'shopping', 'cart', 'cook', 'bills', 'transport', 'extras', 'chores', 'calendar', 'insights', 'receipts', 'settings', 'guide'];
let activeView = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
let pantryQuery = '';
// v1.9.45: search inside long lists (target list id → what the user typed); see src/list-search.js.
const listQueries = {};
const listSearchField = (target, count, min = 2) => (count >= min ? searchFieldHtml(target, listQueries[target] || '') : '');
function runListSearch(target) {
  const q = listQueries[target] || '';
  const shown = filterRows(document.getElementById(target), q);
  const box = document.querySelector(`[data-list-search-box="${target}"]`);
  const input = box?.querySelector('input');
  if (input && input.value !== q) input.value = q;
  const clear = box?.querySelector('[data-list-search-clear]');
  if (clear) clear.hidden = !q;
  const empty = document.querySelector(`[data-list-search-empty="${target}"]`);
  if (empty) empty.hidden = !(q.trim() && shown === 0);
}
function applyListSearch(root = document) {
  for (const input of root.querySelectorAll('[data-list-search]')) runListSearch(input.dataset.listSearch);
}
let pantryCategory = 'Όλα';
let pantryStatus = ''; // '' | 'expiring' (opened from the home card «λήγουν ή έληξαν»)
let toastTimer;
let confirmAction = null;


function showToast(message, { undo = null, scan = false, ms } = {}) {
  toast.textContent = t(message);
  toastUndo = undo;
  if (scan) { // v1.9.0: «Σκάναρε τώρα» button (opens the scanner)
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'toast-undo'; button.dataset.action = 'quick'; button.dataset.quick = 'scan'; button.textContent = t('Σκάναρε τώρα');
    toast.append(' ', button);
  }
  if (undo) {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'toast-undo'; button.dataset.action = 'toast-undo'; button.textContent = t('Αναίρεση');
    toast.append(' ', button);
  }
  toast.classList.toggle('has-undo', Boolean(undo || scan));
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.classList.remove('is-visible'); toastUndo = null; }, undo || scan ? 8000 : (ms ?? 2600));
}
let toastUndo = null;
// Reversible delete: do it at once and offer «Αναίρεση» in the toast (only the lists that changed are restored).
function undoable(message, mutate) {
  const before = JSON.parse(JSON.stringify(state));
  mutate();
  const keys = Object.keys({ ...before, ...state }).filter((k) => JSON.stringify(before[k]) !== JSON.stringify(state[k]));
  if (!keys.length) return;
  showToast(message, { undo: () => {
    for (const k of keys) { if (k in before) state[k] = before[k]; else delete state[k]; }
    if (!persist()) return;
    renderApp(); scheduleBackgroundSnapshot();
    if (extrasHistoryDialog()?.open) renderExtrasHistory();
    if (transportHistoryDialog()?.open) renderTransportHistory();
    showToast('Αναιρέθηκε.');
  } });
}

// ---------- Price comparison (own receipts) ----------
function openCompare(single = '') {
  const names = single ? [single] : state.shopping.filter((row) => !row.checked).map((row) => row.name);
  const r = listComparison(state.receipts || [], names);
  const storeRows = (p) => p.stores.length ? `<ul class="compare-stores">${p.stores.map((s, i) => `<li class="${i === 0 && p.stores.length > 1 ? 'is-cheapest' : ''}"><span data-no-i18n>${i === 0 && p.stores.length > 1 ? '⭐ ' : ''}${escapeHtml(s.store)}</span><strong>${escapeHtml(money(s.price))}</strong><small>${escapeHtml(formatDate(s.date))}</small></li>`).join('')}</ul>`
    : `<p class="field-hint">${escapeHtml(t('Δεν υπάρχει στις αποδείξεις σου.'))}</p>`;
  const body = document.querySelector('#compare-body');
  body.innerHTML = `<p class="field-hint">${escapeHtml(t('Από τις αποδείξεις που έχεις σκανάρει: η τελευταία τιμή ανά κατάστημα.'))}</p>
    ${!single && r.best ? `<div class="compare-best" id="compare-best">🏆 ${escapeHtml(t('Φθηνότερο για τη λίστα σου: {store} ({total} για όσα προϊόντα έχουν τιμή σε πολλά καταστήματα)', { store: r.best.store, total: money(r.best.total) }))}</div>` : ''}
    ${!single && !r.known ? `<p class="subtle-empty">${escapeHtml(t('Δεν βρέθηκαν τιμές. Σκάναρε αποδείξεις από διάφορα καταστήματα και η σύγκριση θα γεμίσει μόνη της.'))}</p>` : ''}
    <div class="compare-list" id="compare-list">${r.products.map((p) => `<section class="compare-product"><h3 data-no-i18n>${escapeHtml(p.name)}</h3>${storeRows(p)}<button class="button button-quiet compare-poso" type="button" data-action="posokanei" data-name="${escapeHtml(p.name)}">🔎 ${escapeHtml(t('Δες στο posokanei.gov.gr'))}</button></section>`).join('')}</div>
    <p class="field-hint">${escapeHtml(t('Για τις τιμές όλων των αλυσίδων, το κουμπί ανοίγει το επίσημο posokanei.gov.gr (ενδεικτικές τιμές).'))}</p>`;
  translateDom(body);
  document.querySelector('#compare-dialog').showModal();
}

// ---------- Last paid prices for one product (from saved receipts / purchases / cart prices) ----------
function priceLabel(entry) {
  return entry.unit === 'κιλά' ? t('{price} / κιλό', { price: money(entry.price) }) : money(entry.price);
}
function openPriceHistory(name = '', barcode = '') {
  const dialog = document.querySelector('#price-history-dialog');
  const body = document.querySelector('#price-history-body');
  const title = document.querySelector('#price-history-title');
  if (!dialog || !body) return;
  if (title) title.textContent = t('Τελευταίες τιμές');
  const r = productPriceHistory(state, { name, barcode }, 10);
  const storeOf = (s) => s || t('Άγνωστο κατάστημα');
  const cheapestKey = r.cheapest ? `${r.cheapest.date}|${r.cheapest.store}|${r.cheapest.price}|${r.cheapest.unit}` : '';
  const rows = r.entries.map((e) => {
    const key = `${e.date}|${e.store}|${e.price}|${e.unit}`;
    return `<li class="${key === cheapestKey ? 'is-cheapest' : ''}"><small data-no-i18n>${escapeHtml(formatDate(e.date) || e.date)}</small><span data-no-i18n>${escapeHtml(storeOf(e.store))}</span><strong data-no-i18n>${escapeHtml(priceLabel(e))}</strong></li>`;
  }).join('');
  const summary = r.cheapest ? `<p class="price-history-summary" id="price-history-lowest">${escapeHtml(t('Χαμηλότερη τιμή: {price} στο {store}', { price: priceLabel(r.cheapest), store: storeOf(r.cheapest.store) }))}</p>
    ${r.stores.length > 1 ? `<p class="field-hint" id="price-history-best">${escapeHtml(t('Φθηνότερα στο {store}', { store: storeOf(r.cheapest.store) }))}</p>` : ''}` : '';
  body.innerHTML = `${name ? `<h3 class="field-label" data-no-i18n>${escapeHtml(name)}</h3>` : ''}
    ${r.entries.length ? `${summary}<ul class="price-history-list" id="price-history-list">${rows}</ul>` : `<p class="subtle-empty" id="price-history-empty">${escapeHtml(t('Δεν υπάρχουν ακόμα τιμές. Σκάναρε αποδείξεις και θα εμφανιστούν εδώ.'))}</p>`}`;
  translateDom(body);
  dialog.showModal();
}

// ---------- Auto shopping list (out of stock / expired → list, tagged «αυτόματα») ----------
const AUTO_LIST_KEY = 'spitothiki:auto-list'; // '0' = off
const AUTO_BASE_KEY = 'spitothiki:auto-list-base'; // first run only marks what is already out/expired
const autoListOn = () => { try { return localStorage.getItem(AUTO_LIST_KEY) !== '0'; } catch { return true; } };
function runAutoList() {
  if (!autoListOn()) return { changed: false, added: [] };
  const r = autoListAdds(state.items || [], state.shopping || [], localDateKey());
  if (r.items === state.items) return { changed: false, added: [] };
  state.items = r.items;
  let base = ''; try { base = localStorage.getItem(AUTO_BASE_KEY) || ''; localStorage.setItem(AUTO_BASE_KEY, '1'); } catch {}
  if (!base) return { changed: true, added: [] };
  state.shopping = r.shopping;
  return { changed: true, added: r.added };
}

let demoLoading = false;
let signinPromptBusy = false;
let skipEntriesSigninPrompt = false;
function persist() {
  setProductTypes(state.productTypes);
  try {
    const auto = runAutoList();
    saveState(state);
    if (auto.added.length) setTimeout(() => showToast(t('Μπήκαν αυτόματα στη λίστα: {names}', { names: auto.added.map((row) => row.name).join(', ') })), 50);
    renderNavCounts();
    sync?.push();
    scheduleBackgroundSnapshot();
    requestPersistentStorage();
    if (!demoLoading) setTimeout(maybeProtectSheet, 600); // v1.9.0: asked only once something is saved
    if (!demoLoading && !skipEntriesSigninPrompt) offerSigninPrompt('entries', { delay: 1200 });
    setTimeout(checkBudgetNotifications, 0);
    setTimeout(checkCalendarNotifications, 0);
    return true;
  } catch {
    showToast('Δεν ήταν δυνατή η αποθήκευση στη συσκευή.');
    return false;
  }
}

function renderNavCounts() {
  document.querySelector('#nav-pantry-count').textContent = String(state.items.length);
  document.querySelector('#nav-shopping-count').textContent = String(state.shopping.filter((item) => !item.checked).length);
  const billCount = document.querySelector('#nav-bills-count');
  if (billCount) { const due = billsDue(state.bills || [], localDateKey()).length; billCount.textContent = String(due); billCount.hidden = !due; }
}

function pendingLabel(count) {
  return t(count === 1 ? '{count} εκκρεμές προϊόν' : '{count} εκκρεμή προϊόντα', { count });
}

const SECTION_LABELS = { overview: 'Σπιτοθήκη', pantry: 'Το απόθεμά μου', shopping: 'Λίστα αγορών', cart: 'Καλάθι στο κατάστημα', cook: 'Μαγείρεμα & γεύματα', bills: 'Λογαριασμοί', transport: 'Μετακινήσεις', extras: 'Μικροέξοδα', chores: 'Δουλειές σπιτιού', calendar: 'Ημερολόγιο', insights: 'Σύνολο εξόδων', receipts: 'Αποδείξεις', settings: 'Ρυθμίσεις', guide: 'Οδηγός' };
// Bottom bar: soft pill on the entry that matches the open screen (or the open menu / «Κινήσεις» sheet).
function updateQuickBarActive() {
  const bar = document.querySelector('.quick-bar'); if (!bar) return;
  const sheet = document.querySelector('#menu-sheet')?.open ? 'menu' : document.querySelector('#quick-sheet')?.open ? 'quick' : '';
  const itemId = (el) => (el.dataset.view ? `view:${el.dataset.view}` : el.dataset.quick || (el.classList.contains('quick-bar-menu') ? 'menu' : ''));
  const items = [...bar.querySelectorAll('.quick-bar-item')];
  const active = new Set(barActive(items.map(itemId).filter((id) => id && id !== 'menu'), activeView, sheet));
  for (const el of items) { const on = active.has(itemId(el)); el.classList.toggle('is-active', on); if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current'); }
}
function setActiveNavigation() {
  document.body.dataset.screen = activeView;
  const current = document.querySelector('#current-section');
  if (current) current.textContent = t(SECTION_LABELS[activeView] || 'Σπιτοθήκη');
  document.querySelectorAll('[data-view]').forEach((button) => {
    const active = button.dataset.view === activeView;
    button.classList.toggle('is-active', active);
    if (button.classList.contains('nav-item')) {
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
  });
  updateQuickBarActive();
}

// Collapsible panels (<details class="collapsible" id>) stay open across re-renders once the user opens them.
const openPanels = new Set();
const openAttr = (id) => (openPanels.has(id) ? 'open' : '');
document.addEventListener('toggle', (event) => { const d = event.target; if (d.matches?.('details.collapsible[id]')) { if (d.open) openPanels.add(d.id); else openPanels.delete(d.id); } }, true);

// Which menu group each section belongs to (shown as a breadcrumb under the top bar: ⌂ Αρχική › ΕΞΟΔΑ).
const SECTION_GROUPS = { pantry: 'ΣΠΙΤΙ', shopping: 'ΣΠΙΤΙ', cart: 'ΣΠΙΤΙ', cook: 'ΣΠΙΤΙ', chores: 'ΣΠΙΤΙ', calendar: 'ΣΠΙΤΙ', bills: 'ΕΞΟΔΑ', transport: 'ΕΞΟΔΑ', extras: 'ΕΞΟΔΑ', insights: 'ΕΞΟΔΑ', receipts: 'ΕΞΟΔΑ', settings: 'ΕΦΑΡΜΟΓΗ', guide: 'ΕΦΑΡΜΟΓΗ' };
function renderCrumbs() {
  const group = SECTION_GROUPS[activeView];
  return `<nav class="eyebrow crumbs" aria-label="${escapeHtml(t('Πού βρίσκομαι'))}"><button class="crumb-home" type="button" data-view="overview">⌂ ${escapeHtml(t('Αρχική'))}</button>${group ? `<span aria-hidden="true">›</span><span>${escapeHtml(t(group))}</span>` : ''}</nav>`;
}

// Most common actions: bottom bar on phones (first four + "all"), the quick-actions sheet and the home screen.
const QUICK_ACTIONS = [
  { id: 'scan', icon: '📷', label: 'Σκάναρε οτιδήποτε', hint: 'Απόδειξη, λογαριασμός, διόδια ή προϊόν' },
  { id: 'list', icon: '✓', label: 'Πρόσθεσε στη λίστα', hint: 'Κάτι που χρειάζεται το σπίτι' },
  { id: 'extra', icon: '☕', label: 'Μικροέξοδο', hint: 'Καφές, σάντουιτς, καπνός με ένα πάτημα' },
  { id: 'transport', icon: '⛽', label: 'Καύσιμα / μετακίνηση', hint: 'Βενζίνη, διόδια, ΜΜΜ, ταξί' },
  { id: 'bill', icon: '📄', label: 'Νέος λογαριασμός', hint: 'ΔΕΗ, νερό, ενοίκιο, συνδρομές' },
  { id: 'rent', icon: '🏠', label: 'Ενοίκιο / κοινόχρηστα', hint: 'Μπαίνει μόνο του κάθε μήνα' },
  { id: 'receipt', icon: '🧾', label: 'Σάρωση απόδειξης', hint: 'Ψώνια, καύσιμα ή διόδια με ένα QR/barcode' },
  { id: 'manual', icon: '✍️', label: 'Έξοδο με το χέρι', hint: 'Σούπερ μάρκετ, κρεοπωλείο, λαϊκή — χωρίς απόδειξη' },
  { id: 'product', icon: '＋', label: 'Πρόσθεσε προϊόν', hint: 'Κάτι που έφερες σπίτι' },
  { id: 'cart', icon: '🛒', label: 'Καλάθι στο κατάστημα', hint: 'Σκάναρε ό,τι βάζεις στο καρότσι' },
  { id: 'cook', icon: '🍳', label: 'Τι να μαγειρέψω;', hint: 'Ιδέες με ό,τι λήγει πρώτο' },
  { id: 'calendar', icon: '📅', label: 'Ημερολόγιο', hint: 'Λήξεις, λογαριασμοί και γεγονότα' }
];
const renderQuickActions = (ids) => QUICK_ACTIONS.filter((a) => !ids || ids.includes(a.id)).map((a) => `<button class="quick-action" type="button" data-action="quick" data-quick="${a.id}"><span class="quick-action-icon" aria-hidden="true">${iconSvg(a.icon, 22)}</span><span><strong>${escapeHtml(t(a.label))}</strong><small>${escapeHtml(t(a.hint))}</small></span><span class="arrow" aria-hidden="true">›</span></button>`).join('');
// v1.6.2: user-chosen bottom bar (device-local).
const barIds = () => { try { return parseBar(localStorage.getItem(BAR_KEY)); } catch { return [...DEFAULT_BAR]; } };
function saveBar(ids) { try { if (JSON.stringify(ids) === JSON.stringify(DEFAULT_BAR)) localStorage.removeItem(BAR_KEY); else localStorage.setItem(BAR_KEY, JSON.stringify(ids)); } catch {} renderQuickBar(); }
function renderQuickBar() {
  const bar = document.querySelector('.quick-bar'); if (!bar) return;
  const ids = barIds();
  bar.style.gridTemplateColumns = `repeat(${ids.length + 1}, minmax(0,1fr))`;
  // v1.6.5: labels are written in Greek (the source language) and translated by translateDom, like the rest of the static UI.
  // Writing t(label) here froze the bar in the language it was first drawn in (e.g. English browser → English bar after choosing Ελληνικά).
  bar.innerHTML = ids.map((id) => { const o = barOption(id); const attrs = id.startsWith('view:') ? `data-view="${id.slice(5)}"` : `data-action="quick" data-quick="${id}"${id === 'all' ? ' aria-haspopup="dialog"' : ''}`;
    return `<button class="quick-bar-item${id === 'all' ? ' quick-bar-more' : ''}" type="button" ${attrs}><span class="nav-icon" aria-hidden="true">${iconSvg(o.icon)}</span><span>${escapeHtml(o.label)}</span></button>`; }).join('')
    + '<button class="quick-bar-item quick-bar-menu" type="button" data-action="open-menu" aria-haspopup="dialog"><span class="nav-icon" aria-hidden="true">' + iconSvg('☰') + '</span><span>Μενού</span></button>';
  translateDom(bar);
  updateQuickBarActive();
}
function renderBarCard() {
  const ids = barIds(); const rest = BAR_OPTIONS.filter((o) => !ids.includes(o.id)); const full = ids.length >= BAR_MAX;
  return `<section class="panel settings-card" id="bar-card"><span class="stat-icon">▭</span><h2>${escapeHtml(t('Κάτω μπάρα'))}</h2><p>${escapeHtml(t('Διάλεξε έως 5 συντομεύσεις για την κάτω μπάρα του κινητού και τη σειρά τους.'))}</p>
    <ol class="bar-list" id="bar-list">${ids.map((id, i) => { const o = barOption(id); return `<li data-bar="${id}"><span class="bar-name"><span aria-hidden="true">${iconSvg(o.icon, 20)}</span> ${escapeHtml(t(o.label))}</span><span class="bar-btns"><button class="icon-button" type="button" data-action="bar-move" data-index="${i}" data-delta="-1" aria-label="${escapeHtml(t('Πιο αριστερά'))}" ${i === 0 ? 'disabled' : ''}>↑</button><button class="icon-button" type="button" data-action="bar-move" data-index="${i}" data-delta="1" aria-label="${escapeHtml(t('Πιο δεξιά'))}" ${i === ids.length - 1 ? 'disabled' : ''}>↓</button><button class="icon-button" type="button" data-action="bar-toggle" data-id="${id}" aria-label="${escapeHtml(t('Αφαίρεση'))}" ${ids.length === 1 ? 'disabled' : ''}>✕</button></span></li>`; }).join('')}</ol>
    <p class="field-hint bar-pinned"><span aria-hidden="true">${iconSvg('☰', 18)}</span> ${escapeHtml(t('Το «Μενού» μένει πάντα τελευταίο δεξιά και δεν μετράει στις 5.'))}</p>
    <h3 class="settings-sub">${escapeHtml(t(full ? 'Η μπάρα είναι γεμάτη (5). Βγάλε μία για να βάλεις άλλη.' : 'Πρόσθεσε:'))}</h3>
    <div class="chore-chips" id="bar-add">${rest.map((o) => `<button class="extras-chip" type="button" data-action="bar-toggle" data-id="${o.id}" ${full ? 'disabled' : ''}><span aria-hidden="true">${iconSvg(o.icon, 18)}</span> ${escapeHtml(t(o.label))}</button>`).join('')}</div>
    <div class="settings-actions"><button class="button button-quiet" type="button" data-action="bar-reset" id="bar-reset">↺ ${escapeHtml(t('Επαναφορά'))}</button></div></section>`;
}

function runQuickAction(id) {
  const sheet = document.querySelector('#quick-sheet');
  if (sheet?.open) sheet.close();
  const focus = (selector, block = 'center') => requestAnimationFrame(() => { const el = document.querySelector(selector); el?.scrollIntoView({ block }); if (el?.matches('input, select')) el.focus({ preventScroll: true }); });
  if (id === 'all') { document.querySelector('#quick-sheet-list').innerHTML = renderQuickActions(); translateDom(sheet); sheet.showModal(); }
  else if (id === 'scan') openUniversalScan();
  else if (id === 'receipt') openReceiptDialog();
  else if (id === 'manual') openManualExpense();
  else if (id === 'product') openItemDialog();
  else if (id === 'list') { navigate('shopping'); focus('#shopping-form input[name="name"]'); }
  else if (id === 'extra') { navigate('extras'); focus('#extras-quick-panel', 'start'); }
  else if (id === 'rent') openRentBill();
  else if (id === 'transport') { transportDraft = null; navigate('transport'); focus('#transport-amount'); }
  else if (id === 'bill') { navigate('bills'); openBillDialog(); }
  else if (id === 'cart' || id === 'cook' || id === 'calendar') navigate(id);
}

function helpButton(view = activeView) {
  if (view === 'guide') return '';
  const id = sectionForView(view, { cookTab });
  const section = GUIDE_SECTIONS.find((entry) => entry.id === id);
  const label = section ? t('Οδηγός: {title}', { title: t(section.title) }) : t('Οδηγός');
  return `<button class="icon-button help-button" type="button" data-action="open-guide" data-section="${id}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}">;</button>`;
}

function renderHeader(title, description, actionLabel = '') {
  const actions = `${helpButton()}${actionLabel ? `<button class="button button-primary" type="button" data-action="add-item"><span aria-hidden="true">＋</span>${actionLabel}</button>` : ''}`;
  return `<header class="page-heading"><div>${renderCrumbs()}<h1>${title}</h1><p>${description}</p></div>${actions ? `<div class="page-actions heading-actions">${actions}</div>` : ''}</header>`;
}

let guideQuery = '';
let guideFocus = '';

function displayGuideHeading(section) {
  const heading = guideHeading(section, GUIDE_SECTIONS.indexOf(section));
  return section.numbered === false ? t(section.title) : `${heading.split('. ')[0]}. ${t(section.title)}`;
}

function renderGuide() {
  const sections = searchGuide(guideQuery, { translate: t });
  const tocItems = sections.map((section) => `<li><button class="guide-toc-link" type="button" data-action="guide-jump" data-section="${section.id}">${escapeHtml(displayGuideHeading(section))}</button></li>`).join('');
  const body = sections.map((section) => `<section class="guide-section${guideFocus === section.id ? ' is-target' : ''}" id="guide-section-${section.id}">
      <h2>${escapeHtml(section.icon)} ${escapeHtml(displayGuideHeading(section))}</h2>
      <p class="guide-intro">${escapeHtml(t(section.intro))}</p>
      <ul class="guide-bullets">${section.bullets.map((bullet) => `<li>${escapeHtml(t(bullet))}</li>`).join('')}</ul>
      ${section.id === 'tips' ? `<p class="guide-ios-install"><button class="text-button" type="button" data-action="ios-install-reshow" id="guide-ios-install">${escapeHtml(t(IOS_INSTALL_RESHOW))}</button></p>` : ''}
    </section>`).join('');
  const empty = `<p class="subtle-empty" id="guide-empty">${escapeHtml(t('Δεν βρήκα ενότητες για «{query}».', { query: guideQuery.trim() }))}</p>`;
  return `${renderHeader(t('Οδηγός'), t('Πώς δουλεύει η Σπιτοθήκη'))}
    <section class="panel" id="guide-panel"><label class="search-wrap guide-search-wrap"><span aria-hidden="true">⌕</span><input id="guide-search" class="search-input" type="search" value="${escapeHtml(guideQuery)}" placeholder="${escapeHtml(t('Βρες μια λειτουργία ή μια λέξη, π.χ. απόδειξη, λήξη, λίστα.'))}" aria-label="${escapeHtml(t('Αναζήτηση στον οδηγό'))}"></label>
    ${sections.length ? `<nav class="guide-toc" aria-label="${escapeHtml(t('Περιεχόμενα'))}"><h2>${escapeHtml(t('Περιεχόμενα'))}</h2><ol>${tocItems}</ol></nav><div class="guide-manual">${body}</div>` : empty}</section>`;
}

function openGuide(sectionId = '') {
  guideQuery = '';
  guideFocus = sectionId || '';
  const sheet = document.querySelector('#menu-sheet');
  if (sheet?.open) sheet.close();
  if (activeView !== 'guide') navigate('guide');
  else renderApp();
  const el = sectionId && document.querySelector(`#guide-section-${sectionId}`);
  if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start', behavior: 'smooth' }));
}

function jumpGuideSection(sectionId) {
  if (!sectionId) return;
  guideFocus = sectionId;
  document.querySelectorAll('.guide-section.is-target').forEach((node) => node.classList.remove('is-target'));
  const el = document.querySelector(`#guide-section-${sectionId}`);
  if (el) { el.classList.add('is-target'); el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
}

function renderEmpty(title, description, action = 'add-item', label = 'Προσθήκη προϊόντος', emoji = '🧺') {
  return `<div class="empty-state"><span class="empty-art" aria-hidden="true">${emoji}</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(description)}</p><button class="button button-primary" type="button" data-action="${action}">${escapeHtml(label)}</button></div>`;
}

function renderExpiryPill(item) {
  if (!item.expiry) return '';
  const status = expiryStatus(item.expiry, localDateKey());
  const variant = status === 'expired' ? 'expired' : status === 'soon' ? '' : 'fresh';
  return `<span class="expiry-pill ${variant}">${status === 'expired' ? '!' : status === 'soon' ? '◷' : '✓'} ${escapeHtml(expiryLabel(item.expiry))}</span>`;
}

function renderMiniProduct(item) {
  const icon = typeIcon(item.category, 20);
  return `<div class="product-row"><span class="product-emoji" aria-hidden="true">${icon}</span><div class="product-main"><strong class="product-name">${escapeHtml(item.name)}</strong><div class="product-detail"><span data-no-i18n>${escapeHtml(typeName(item.category, t))}</span>${renderExpiryPill(item)}</div></div><span class="quantity-chip">${escapeHtml(item.quantity)} ${escapeHtml(t(item.unit))}</span></div>`;
}

function renderInventoryCard(item) {
  const icon = typeIcon(item.category, 22);
  const location = item.location ? `<span class="meta-tag">${escapeHtml(t(item.location))}</span>` : '';
  const expiry = item.expiry ? `<span class="meta-tag">${escapeHtml(expiryLabel(item.expiry))}</span>` : '';
  const low = Number(item.minimum) > 0 && Number(item.quantity) <= Number(item.minimum);
  const lowTag = low ? '<span class="meta-tag low-stock-tag">Χαμηλό απόθεμα</span>' : '';
  return `<article class="inventory-card">
    <span class="product-emoji" aria-hidden="true">${icon}</span>
    <div class="product-main"><strong class="product-name">${escapeHtml(item.name)}</strong><div class="inventory-meta"><span class="meta-tag" data-no-i18n>${escapeHtml(typeName(item.category, t))}</span>${location}${expiry}${lowTag}</div><span class="quantity-chip">${escapeHtml(item.quantity)} ${escapeHtml(t(item.unit))}</span></div>
    <div class="card-actions">
      <button class="icon-button" type="button" data-action="adjust-quantity" data-id="${escapeHtml(item.id)}" data-delta="-1" aria-label="${escapeHtml(t('Μείωση ποσότητας για {name}', { name: item.name }))}">−</button>
      <button class="icon-button" type="button" data-action="adjust-quantity" data-id="${escapeHtml(item.id)}" data-delta="1" aria-label="${escapeHtml(t('Αύξηση ποσότητας για {name}', { name: item.name }))}">＋</button>
      <button class="icon-button" type="button" data-action="edit-item" data-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(t('Επεξεργασία {name}', { name: item.name }))}">✎</button>
      <button class="icon-button" type="button" data-action="waste-item" data-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(t('Πετάχτηκε: {name}', { name: item.name }))}" title="${escapeHtml(t('Πετάχτηκε: {name}', { name: item.name }))}">🗑</button>
      <button class="icon-button danger" type="button" data-action="delete-item" data-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(t('Διαγραφή {name}', { name: item.name }))}">×</button>
      <button class="button button-quiet small-action" type="button" data-action="add-to-shopping" data-id="${escapeHtml(item.id)}">${escapeHtml(t('Στη λίστα'))}</button>
      <button class="button button-quiet small-action price-history-btn" type="button" data-action="price-history" data-name="${escapeHtml(item.name)}" data-barcode="${escapeHtml(item.barcode || '')}" aria-label="${escapeHtml(t('Τελευταίες τιμές για {name}', { name: item.name }))}">📈 ${escapeHtml(t('Τελευταίες τιμές'))}</button>
    </div>
    <button class="button button-quiet finish-to-list" type="button" data-action="finish-to-list" data-id="${escapeHtml(item.id)}">${escapeHtml(t('Τελείωσε; Βάλ’ το στη λίστα'))}</button>
  </article>`;
}

const SIGNIN_DISMISS_KEY = 'spitothiki:signin-card-dismissed';
// Session-only: the guide / Settings “show again” control can re-open the iOS hint even on a desktop.
let iosInstallForceOnce = false;
function iosInstallHintOpts() {
  const nav = globalThis.navigator || {};
  return {
    userAgent: nav.userAgent || '',
    platform: nav.platform || '',
    maxTouchPoints: nav.maxTouchPoints || 0,
    standalone: Boolean(nav.standalone),
    displayModeStandalone: Boolean(globalThis.matchMedia?.('(display-mode: standalone)')?.matches),
    dismissed: readKey(IOS_INSTALL_DISMISS_KEY) === '1',
    search: String(globalThis.location?.search || ''),
    forceOnce: iosInstallForceOnce
  };
}
function renderIosInstallHint() {
  const opts = iosInstallHintOpts();
  if (!shouldShowIosInstallHint(opts)) return '';
  const copy = iosInstallCopy(iosInstallBrowserForHint(opts));
  return `<section class="signin-card ios-install-hint" id="home-ios-install" aria-labelledby="home-ios-install-title">
    <header class="signin-head"><span class="signin-icon" aria-hidden="true">📱</span>
    <h2 id="home-ios-install-title">${escapeHtml(t(copy.title))}</h2>
    <button class="icon-button signin-close" type="button" data-action="ios-install-dismiss" aria-label="${escapeHtml(t(IOS_INSTALL_CLOSE))}" title="${escapeHtml(t(IOS_INSTALL_CLOSE))}">×</button></header>
    <p class="ios-install-intro">${escapeHtml(t(copy.intro))}</p>
    <p class="ios-install-steps">${escapeHtml(t(copy.primary))}</p>
    <p class="ios-install-more">${escapeHtml(t(copy.secondary))}</p>
  </section>`;
}
function signinDismissedAt() { try { return Number(localStorage.getItem(SIGNIN_DISMISS_KEY)) || 0; } catch { return 0; } }
// Compact nudge on the home screen while sync is available but the user is signed out.
function renderSigninCard() {
  if (!showSigninCard(syncStatus, signinDismissedAt())) return '';
  const google = authProviders.includes('google')
    ? `<button class="button button-primary" type="button" data-action="sync-google" id="home-signin-google">${escapeHtml(t('Σύνδεση με Google'))}</button>`
    : '';
  const email = authProviders.includes('password')
    ? `<button class="button ${google ? 'button-quiet' : 'button-primary'}" type="button" data-action="home-signin" id="home-signin">${escapeHtml(t('Email / νέος λογαριασμός'))}</button>`
    : (google ? '' : `<button class="button button-primary" type="button" data-action="home-signin" id="home-signin">${escapeHtml(t('Σύνδεση'))}</button>`);
  return `<section class="signin-card signin-nudge" id="home-signin-card" aria-labelledby="home-signin-title">
    <header class="signin-head"><span class="signin-icon" aria-hidden="true">☁️</span>
    <h2 id="home-signin-title">${escapeHtml(t('Συνδέσου για να μη χάσεις τα δεδομένα σου'))}</h2>
    <button class="icon-button signin-close" type="button" data-action="home-signin-dismiss" aria-label="${escapeHtml(t('Απόκρυψη για 14 ημέρες'))}" title="${escapeHtml(t('Απόκρυψη για 14 ημέρες'))}">×</button></header>
    <ul class="signin-benefits">
      <li>${escapeHtml(t('Μένουν ασφαλή αν αλλάξεις ή χάσεις κινητό.'))}</li>
      <li>${escapeHtml(t('Μοιράζεσαι λίστα, λογαριασμούς και ημερολόγιο με το σπίτι.'))}</li>
      <li>${escapeHtml(t('Δωρεάν, χωρίς κάρτα.'))}</li>
    </ul>
    <div class="signin-actions">${google}${email}</div></section>`;
}
// v1.4: small, dismissible «make a backup» nudge (only when not signed in and >30 days / never).
const numKey = (key) => { try { return Number(localStorage.getItem(key)) || 0; } catch { return 0; } };
function renderBackupReminder() {
  if (!backupReminderDue({ signedIn: Boolean(syncStatus.user), hasData: hasData(state), lastBackup: numKey(LAST_BACKUP_KEY), snoozeUntil: numKey(BACKUP_SNOOZE_KEY) })) return '';
  const last = numKey(LAST_BACKUP_KEY);
  return `<section class="signin-card backup-reminder" id="home-backup-card" aria-labelledby="home-backup-title"><span class="signin-icon" aria-hidden="true">💾</span>
    <div class="signin-text"><h2 id="home-backup-title">${escapeHtml(t('Κράτα ένα αντίγραφο των δεδομένων σου'))}</h2><p>${escapeHtml(last ? t('Το τελευταίο αντίγραφο έγινε {date}.', { date: formatDate(localDateKey(new Date(last))) }) : t('Δεν έχεις κάνει ακόμα αντίγραφο. Αν αλλάξεις κινητό, θα το χρειαστείς.'))}</p></div>
    <button class="button button-primary" type="button" data-action="export-backup" id="home-backup-now">${escapeHtml(t('Αντίγραφο'))}</button>
    <button class="icon-button signin-close" type="button" data-action="backup-snooze" aria-label="${escapeHtml(t('Υπενθύμιση σε 7 ημέρες'))}" title="${escapeHtml(t('Υπενθύμιση σε 7 ημέρες'))}">×</button></section>`;
}

// v1.5.1: one «protect your data» card, replacing the separate sign-in and backup cards. Shown only while the
// user is neither signed in nor has Google Drive backup on; hidden entirely once either is active.
const protectOpts = () => ({ signedIn: Boolean(syncStatus.user), driveOn: driveOn(), known: authKnown(syncStatus), hasData: hasRealData(state) });
const PROTECT_LINE = 'Συνδέσου ή σύνδεσε Google Drive για να μη χαθούν.';
function protectButtons(prefix) {
  const signin = syncStatus.state === 'disabled' ? '' : `<button class="button button-primary" type="button" data-action="${prefix}-signin" id="${prefix}-signin">${escapeHtml(t('Σύνδεση'))}</button>`;
  return `${signin}<button class="button ${signin ? 'button-quiet' : 'button-primary'}" type="button" data-action="${prefix}-drive" id="${prefix}-drive">${escapeHtml(t('Σύνδεση Google Drive'))}</button>`;
}
function renderProtectCard() {
  if (!showProtectCard({ ...protectOpts(), snoozeUntil: numKey(PROTECT_SNOOZE_KEY) })) return '';
  const last = numKey(LAST_BACKUP_KEY);
  const extra = last ? ` ${t('Το τελευταίο αντίγραφο έγινε {date}.', { date: formatDate(localDateKey(new Date(last))) })}` : '';
  return `<section class="signin-card protect-card" id="home-protect-card" aria-labelledby="home-protect-title"><span class="signin-icon" aria-hidden="true">📱</span>
    <div class="signin-text"><h2 id="home-protect-title">${escapeHtml(t('Τα δεδομένα σου είναι μόνο σε αυτό το κινητό'))}</h2><p>${escapeHtml(t(PROTECT_LINE) + extra)}</p></div>
    <div class="protect-actions">${protectButtons('protect')}</div>
    <button class="icon-button signin-close" type="button" data-action="protect-snooze" aria-label="${escapeHtml(t('Απόκρυψη για 14 ημέρες'))}" title="${escapeHtml(t('Απόκρυψη για 14 ημέρες'))}">×</button></section>`;
}
// Play Store tester invite: Android browsers only, until public launch (TESTER_INVITE_UNTIL_LAUNCH).
// Hidden in the installed Play/TWA app. × dismisses it for good (TESTER_KEY).
// v1.9.57 (preview): «Κάλεσε την οικογένειά σου» — shares only the app link (?src=invite), never a household code.
const INVITE_NOTE = 'Ο σύνδεσμος ανοίγει μόνο την εφαρμογή και δεν περιέχει κωδικό του σπιτιού σου. Αφού γραφτεί, μπορεί να μπει στο κοινό σπίτι με τον κωδικό από «＋ Πρόσκληση μέλους».';
function inviteButton(id, cls = 'button button-primary') {
  return `<button class="${cls} invite-button" type="button" data-action="family-invite" id="${id}"><span class="invite-icon" aria-hidden="true">${iconSvg('👥', 18)}</span> ${escapeHtml(t('Κάλεσε την οικογένειά σου'))}</button>`;
}
function renderInviteSettings() {
  return `<div class="invite-block" id="settings-invite">
    <div class="settings-actions">${inviteButton('settings-family-invite')}</div>
    <p class="field-hint">${escapeHtml(t('Στείλε τον σύνδεσμο της Σπιτοθήκης σε κάποιον δικό σου. Είναι δωρεάν.'))} ${escapeHtml(t(INVITE_NOTE))}</p>
  </div>`;
}
function renderInviteTip() {
  let dismissed = false; try { dismissed = localStorage.getItem(INVITE_DISMISS_KEY) === '1'; } catch {}
  if (!showInviteTip({ members: householdMembers().length, dismissed, hasData: hasAnyData(state) })) return '';
  return `<section class="signin-card invite-tip" id="home-invite-tip" aria-labelledby="home-invite-title">
    <header class="signin-head"><span class="signin-icon invite-icon" aria-hidden="true">${iconSvg('👥', 22)}</span>
    <h2 id="home-invite-title">${escapeHtml(t('Κάλεσε την οικογένειά σου'))}</h2>
    <button class="icon-button signin-close" type="button" data-action="invite-tip-dismiss" aria-label="${escapeHtml(t('Απόκρυψη πρόσκλησης'))}" title="${escapeHtml(t('Απόκρυψη πρόσκλησης'))}">×</button></header>
    <p>${escapeHtml(t('Χρησιμοποιείς τη Σπιτοθήκη μόνος σου; Κάλεσε κάποιον δικό σου να τη χρησιμοποιεί μαζί σου.'))}</p>
    <div class="invite-tip-actions">${inviteButton('home-family-invite', 'button button-quiet')}</div></section>`;
}
async function openFamilyInvite() {
  const message = inviteMessage(getLang());
  const result = await shareInvite(navigator, message);
  if (result !== 'fallback') return;
  const dialog = document.querySelector('#invite-dialog');
  document.querySelector('#invite-text').value = message;
  document.querySelector('#invite-whatsapp').href = whatsappInviteUrl(message);
  document.querySelector('#invite-viber').href = viberInviteUrl(message);
  if (!dialog.open) dialog.showModal();
}
async function copyInviteLink() {
  const link = INVITE_URL;
  try { await navigator.clipboard.writeText(link); }
  catch { const field = document.querySelector('#invite-text'); field.select(); document.execCommand('copy'); }
  showToast(t('Ο σύνδεσμος αντιγράφηκε.'));
}
function renderTesterCard() {
  let done = false; try { done = localStorage.getItem(TESTER_KEY) === '1'; } catch {}
  if (!showTesterCard({ playApp: testerCtx, android: isAndroid(navigator.userAgent), done })) return '';
  const title = escapeHtml(t('Βοήθησε να βγει η Σπιτοθήκη στο Play Store!'));
  const link = (url, label, id) => `<a class="button button-primary" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" id="${id}">${escapeHtml(t(label))}</a>`;
  return `<section class="signin-card tester-card" id="home-tester-card" aria-labelledby="home-tester-title"><span class="signin-icon" aria-hidden="true">📱</span>
    <div class="signin-text"><h2 id="home-tester-title">${title}</h2><p>${escapeHtml(t('Βοήθησέ μας να βγει η Σπιτοθήκη στο Google Play. Θέλει περίπου 1 λεπτό, είναι δωρεάν και τίποτα δεν αλλάζει στα δεδομένα σου. Δύο βήματα, με τον ίδιο λογαριασμό Google και στα δύο:'))}</p>
    <ol class="tester-steps"><li>${escapeHtml(t('Μπες στην ομάδα δοκιμαστών στο Google Groups (πάτα «Join group» / «Συμμετοχή στην ομάδα»).'))} ${link(TESTER_GROUP_URL, '1. Ομάδα δοκιμαστών', 'home-tester-group')}</li>
    <li>${escapeHtml(t('Μετά άνοιξε τη σελίδα δοκιμής του Google Play, πάτα «Become a tester» και εγκατάστησε την εφαρμογή από το Play Store.'))} ${link(TESTER_PLAY_URL, '2. Δοκιμή στο Google Play', 'home-tester-play')}</li></ol>
    <p class="field-hint">${escapeHtml(t('Η Σπιτοθήκη δεν μπορεί να δει αν ολοκλήρωσες τα βήματα. Αν σε ρωτήσει για λογαριασμό, διάλεξε αυτόν που έχεις στο Play Store. Πάτα το × αν δεν θέλεις να ξαναδείς αυτό το μήνυμα.'))}</p></div>
    <button class="icon-button signin-close" type="button" data-action="tester-done" aria-label="${escapeHtml(t('Μην το εμφανίσεις ξανά'))}" title="${escapeHtml(t('Μην το εμφανίσεις ξανά'))}">×</button></section>`;
}
// v1.9.0: empty app → one clear first step instead of the «only on this phone» warning. Gone after the first save.
function renderStarterCard() {
  if (hasAnyData(state)) return '';
  const steps = ['Σκανάρεις το QR της απόδειξης.', 'Βλέπεις πού πάνε τα λεφτά σου κάθε μήνα.', 'Ξέρεις τι έχεις στο σπίτι πριν πας για ψώνια.'];
  return `<section class="signin-card starter-card" id="home-starter-card" aria-labelledby="home-starter-title">
    <div class="starter-body"><h2 id="home-starter-title">${escapeHtml(t('Πέτα τις αποδείξεις στο συρτάρι. Σκάναρέ τες εδώ.'))}</h2>
    <p>${escapeHtml(t('Κάθε απόδειξη που σκανάρεις μπαίνει στα έξοδα του μήνα.'))}</p>
    <div class="starter-actions"><button class="button button-primary" type="button" data-action="quick" data-quick="scan" id="starter-scan">📷 ${escapeHtml(t('Σκάναρε την πρώτη σου απόδειξη'))}</button><button class="text-button" type="button" data-action="open-guide" data-section="start" id="starter-guide">${escapeHtml(t('Διάβασε τον οδηγό'))}</button><button class="text-button" type="button" data-action="load-demo" id="starter-demo">${escapeHtml(t('ή δες με παραδείγματα'))}</button></div>
    <details class="starter-more" id="starter-more"><summary>${escapeHtml(t('Πώς δουλεύει;'))}</summary>
    <p>${escapeHtml(t('Σκανάρεις το QR της απόδειξης. Από τις υποστηριζόμενες ηλεκτρονικές αποδείξεις η Σπιτοθήκη παίρνει τα προϊόντα και το ποσό. Σε άλλες (π.χ. QR της ΑΑΔΕ) μπορεί να σου ζητήσει το ποσό, μια φωτογραφία ή να το γράψεις με το χέρι.'))}</p>
    <p class="starter-example">${escapeHtml(t('Π.χ. σκάναρες την απόδειξη από τον Σκλαβενίτη: 14 προϊόντα, 38,40 €. Μπήκαν στα έξοδα του μήνα και στο ντουλάπι σου.'))}</p>
    <ol class="starter-steps">${steps.map((x) => `<li>${escapeHtml(t(x))}</li>`).join('')}</ol>
    </details>
    <p class="starter-note">${escapeHtml(t('Δωρεάν και χωρίς κάρτα. Μπορείς να ξεκινήσεις αμέσως.'))}</p></div></section>`;
}
function storageBadge() {
  if (!authKnown(syncStatus) && !driveOn()) return '';
  return storageMode(protectOpts()) === 'synced'
    ? `<p class="storage-badge is-synced" id="storage-badge" role="status">☁️ ${escapeHtml(t('Συγχρονισμένο'))}</p>`
    : `<p class="storage-badge is-local" id="storage-badge" role="status"><span>📱 ${escapeHtml(t('Μόνο στο κινητό'))}</span> <button class="text-button" type="button" data-action="protect-signin">${escapeHtml(t('Προστασία δεδομένων'))}</button></p>`;
}
function renderProtectSheet() {
  document.querySelector('#protect-body').innerHTML = `<div class="dialog-heading"><div><p class="eyebrow">${escapeHtml(t('ΤΑ ΔΕΔΟΜΕΝΑ ΣΟΥ'))}</p><h2 id="protect-title">📱 ${escapeHtml(t('Τα δεδομένα σου είναι μόνο σε αυτό το κινητό'))}</h2></div></div>
    <p>${escapeHtml(t(PROTECT_LINE))}</p>
    <p class="field-hint">${escapeHtml(t('Αν αλλάξεις κινητό ή σβηστούν τα δεδομένα του browser, χωρίς σύνδεση ή Drive χάνονται. Η σύνδεση κρατά τα πάντα και σε άλλες συσκευές· το Google Drive κρατά κρυπτογραφημένο αντίγραφο στο δικό σου Drive.'))}</p>
    <div class="choice-actions protect-sheet-actions">${protectButtons('sheet')}<button class="button button-quiet" type="button" data-action="sheet-later" id="sheet-later">${escapeHtml(t('Αργότερα'))}</button></div>`;
}
// v1.9.0: right after a sign-in in this tab (also after the Google redirect), point to the first step.
const SIGNIN_WATCH_KEY = 'spitothiki:signin-watch';
// Tag later anonymous stats as test when the signed-in user is the owner. Never send or store the email.
async function refreshOwnerTestFlag(status) {
  await applyOwnerTestStatus(status, isOwnerEmail);
}
function noteSignin(status) {
  try {
    if (!status.user && status.state === 'signed-out') sessionStorage.setItem(SIGNIN_WATCH_KEY, '1');
    else if (status.user && !syncStatus.user && sessionStorage.getItem(SIGNIN_WATCH_KEY)) {
      sessionStorage.removeItem(SIGNIN_WATCH_KEY);
      if (!(state.receipts || []).length) setTimeout(() => showToast(t('Έτοιμο! Τώρα σκάναρε την πρώτη σου απόδειξη'), { scan: true }), 400);
    }
  } catch {}
}
function maybeProtectSheet() {
  if (navigator.webdriver && !window.__spitoProtect) return; // automated tests opt in explicitly
  const dialog = document.querySelector('#protect-dialog');
  if (!dialog || dialog.open) return;
  const onboarding = Boolean(document.querySelector('#onboard-dialog')?.open || document.querySelector('#welcome-dialog')?.open);
  if (!showProtectSheet({ ...protectOpts(), seen: Boolean(readKey(PROTECT_SEEN_KEY)), onboarding })) return;
  writeKey(PROTECT_SEEN_KEY, String(Date.now()));
  renderProtectSheet();
  dialog.showModal();
  dialog.querySelector('#sheet-signin, #sheet-drive')?.focus();
}
function closeProtectSheet() { document.querySelector('#protect-dialog')?.close(); }

// v1.4: ask the browser not to clear our data (after first save / sign-in). Status shown in Ρυθμίσεις.
let persistAsked = false;
let storagePersisted = null;
function requestPersistentStorage() {
  if (persistAsked || !navigator.storage?.persist) return;
  persistAsked = true;
  navigator.storage.persisted().then((done) => done || navigator.storage.persist()).then((ok) => { storagePersisted = Boolean(ok); }).catch(() => {});
}
navigator.storage?.persisted?.().then((ok) => { storagePersisted = ok; }).catch(() => {});
function persistLine() {
  if (!navigator.storage?.persist) return `<p class="field-hint" id="persist-status">${escapeHtml(t('Ο browser δεν υποστηρίζει μόνιμη αποθήκευση· κράτα αντίγραφο.'))}</p>`;
  return `<p class="field-hint" id="persist-status">${escapeHtml(t(storagePersisted ? '🔒 Μόνιμη αποθήκευση: ενεργή (ο browser δεν θα σβήσει τα δεδομένα μόνος του).' : '⚠️ Μόνιμη αποθήκευση: όχι ακόμα. Ενεργοποιείται μόλις αποθηκεύσεις κάτι ή συνδεθείς.'))}</p>`;
}
function lastBackupLine() {
  const last = numKey(LAST_BACKUP_KEY);
  return `<p class="field-hint" id="last-backup">${escapeHtml(last ? t('Τελευταίο αντίγραφο: {date}', { date: formatDate(localDateKey(new Date(last))) }) : t('Δεν έχει γίνει αντίγραφο σε αυτή τη συσκευή.'))}</p>`;
}

// ---------- v1.5: Google Drive backup (hidden app folder, no backend) ----------
let driveKey = null; let driveBusy = false;
loadDriveKey().then((k) => { driveKey = k || null; if (activeView === 'settings') renderApp(); maybeArmAutoBackup(); }).catch(() => {});
const driveOn = () => readKey(DRIVE_ENABLED_KEY) === '1';
const driveAuto = () => readKey(DRIVE_AUTO_KEY) !== '0';
const drive = createDriveClient({ getToken: (force) => getDriveToken(force) });
function driveSection() {
  const last = numKey(DRIVE_LAST_KEY);
  if (!driveOn()) return `<div class="drive-box" id="drive-box"><h3 class="settings-sub">☁️ ${escapeHtml(t('Google Drive'))}</h3><p class="field-hint">${escapeHtml(t('Αυτόματο κρυπτογραφημένο αντίγραφο σε έναν κρυφό φάκελο του δικού σου Drive. Η εφαρμογή δεν βλέπει τα άλλα αρχεία σου.'))}</p><div class="settings-actions"><button class="button button-primary" type="button" data-action="drive-connect" id="drive-connect">${escapeHtml(t('Σύνδεση με Google Drive'))}</button></div></div>`;
  return `<div class="drive-box" id="drive-box"><h3 class="settings-sub">☁️ ${escapeHtml(t('Google Drive'))}</h3>
    <p class="field-hint" id="drive-last">${escapeHtml(last ? t('Τελευταίο αντίγραφο στο Drive: {date}', { date: new Date(last).toLocaleString(locale(), { dateStyle: 'medium', timeStyle: 'short' }) }) : t('Δεν έχει γίνει ακόμα αντίγραφο στο Drive.'))}</p>
    ${driveKey ? '' : `<p class="field-hint">${escapeHtml(t('🔑 Για το αυτόματο αντίγραφο χρειάζεται ο κωδικός μία φορά σε αυτή τη συσκευή.'))}</p>`}
    <label class="toggle-row"><input type="checkbox" id="drive-auto" ${driveAuto() ? 'checked' : ''}> ${escapeHtml(t('Αυτόματο αντίγραφο μία φορά τη μέρα (κρατάει τα 5 τελευταία)'))}</label>
    <div class="settings-actions"><button class="button button-primary" type="button" data-action="drive-backup" id="drive-backup">${escapeHtml(t('Αντίγραφο τώρα'))}</button><button class="button button-quiet" type="button" data-action="drive-restore" id="drive-restore">${escapeHtml(t('Επαναφορά από Drive'))}</button><button class="text-button" type="button" data-action="drive-disconnect" id="drive-disconnect">${escapeHtml(t('Αποσύνδεση Drive'))}</button></div></div>`;
}
async function ensureDriveKey() {
  if (driveKey) return driveKey;
  const pass = await askBackupPassword('drive');
  if (!pass) return null;
  showToast('Ετοιμάζω την κρυπτογράφηση…');
  const derived = await deriveDeviceKey(pass);
  driveKey = derived; await saveDriveKey(derived).catch(() => {});
  return driveKey;
}
async function driveBackupNow({ silent = false } = {}) {
  if (driveBusy) return; driveBusy = true;
  try {
    const key = silent ? driveKey : await ensureDriveKey();
    if (!key) return;
    if (!silent) showToast('Ανεβαίνει το αντίγραφο στο Drive…');
    await drive.upload(await encryptWithKey(state, key));
    await drive.prune().catch(() => {});
    try { localStorage.setItem(DRIVE_LAST_KEY, String(Date.now())); localStorage.setItem(DRIVE_HASH_KEY, stateHash(state)); localStorage.setItem(LAST_BACKUP_KEY, String(Date.now())); localStorage.removeItem(BACKUP_SNOOZE_KEY); } catch {}
    if (!silent) showToast('Το αντίγραφο αποθηκεύτηκε στο Google Drive.');
    renderApp();
  } catch (error) { if (!silent) showToast(error.message || 'Δεν ήταν δυνατό το αντίγραφο στο Drive.'); }
  finally { driveBusy = false; }
}
async function driveConnect() {
  try {
    await getDriveToken(true, { interactive: true });
    localStorage.setItem(DRIVE_ENABLED_KEY, '1');
    await drive.list();
    renderApp();
    showToast('Συνδέθηκες με το Google Drive.');
    await driveBackupNow();
  } catch (error) { showToast(error.message || 'Η σύνδεση με το Google Drive δεν ολοκληρώθηκε.'); }
}
async function driveRestore() {
  let files;
  try { showToast('Φέρνω τα αντίγραφα από το Drive…'); files = await drive.list(); } catch (error) { showToast(error.message); return; }
  if (!files.length) { showToast('Δεν υπάρχει αντίγραφο στο Drive ακόμα.'); return; }
  const dialog = document.querySelector('#drive-dialog');
  dialog.querySelector('#drive-list').innerHTML = files.map((f, i) => `<li><button class="button ${i === 0 ? 'button-primary' : 'button-quiet'} drive-version" type="button" data-file="${escapeHtml(f.id)}">${escapeHtml(new Date(f.createdTime).toLocaleString(locale(), { dateStyle: 'medium', timeStyle: 'short' }))}${i === 0 ? ` · ${escapeHtml(t('πιο πρόσφατο'))}` : ''}</button></li>`).join('');
  dialog.querySelector('#drive-list').onclick = async (event) => {
    const btn = event.target.closest('[data-file]'); if (!btn) return;
    dialog.close();
    let text; try { text = await drive.download(btn.dataset.file); } catch (error) { showToast(error.message); return; }
    let imported = driveKey ? await decryptWithKey(text, driveKey) : null;
    while (!imported) {
      const pass = await askBackupPassword('import'); if (pass == null) return;
      try { imported = await decryptBackup(text, pass); } catch (error) { showToast(error.message); }
    }
    showConfirm(t('Το αντίγραφο περιέχει {items} προϊόντα και {shopping} είδη στη λίστα. Θα αντικαταστήσει τα τωρινά δεδομένα.', { items: imported.items.length, shopping: imported.shopping.length }), () => {
      state = { ...state, ...imported }; persist(); try { localStorage.setItem(DRIVE_HASH_KEY, stateHash(state)); } catch {} renderApp(); showToast('Τα δεδομένα επανήλθαν από το Drive.');
    }, 'Επαναφορά από Drive;');
  };
  translateDom(dialog); dialog.showModal();
}
function driveDisconnect() {
  showConfirm(t('Η εφαρμογή θα σταματήσει να κάνει αντίγραφα στο Drive και θα ξεχάσει τον κωδικό σε αυτή τη συσκευή. Τα αντίγραφα που ήδη υπάρχουν μένουν στο Drive σου.'), () => {
    forgetToken(); clearDriveKey(); driveKey = null;
    [DRIVE_ENABLED_KEY, DRIVE_LAST_KEY, DRIVE_HASH_KEY].forEach((k) => { try { localStorage.removeItem(k); } catch {} });
    renderApp(); showToast('Αποσυνδέθηκες από το Google Drive.');
  }, 'Αποσύνδεση από Drive;');
}
// The Google token window needs a real tap. v1.9.17: use click (not pointerdown) so the first
// finger-down of a scroll does not fire silent Drive backup / Google account picker.
let autoArmed = false;
function maybeArmAutoBackup() {
  if (autoArmed || !navigator.onLine) return;
  if (!autoBackupDue({ enabled: driveOn(), auto: driveAuto(), hasKey: Boolean(driveKey), lastAt: numKey(DRIVE_LAST_KEY), lastHash: readKey(DRIVE_HASH_KEY) || '', hash: stateHash(state) })) return;
  autoArmed = true;
  document.addEventListener('click', () => { driveBackupNow({ silent: true }); }, { once: true, capture: true });
}

function goToSignin() {
  navigate('settings');
  requestAnimationFrame(() => {
    const card = document.querySelector('#sync-card');
    if (!card) return;
    card.scrollIntoView({ block: 'start' });
    card.classList.add('is-highlight');
    setTimeout(() => card.classList.remove('is-highlight'), 2500);
    // v1.9.17: do not auto-focus the email field — Chrome/Android can open the Google
    // account/password picker just from focusing an autocomplete=email input while scrolling.
  });
}

// v1.9.39 home polish: big month total, a small donut per category (pure SVG, no library) and a short legend:
// the 5 biggest categories that were actually spent this month, the rest folded into «Άλλα».
const HOME_DONUT_R = 15.9155; // circumference ≈ 100, so dash lengths are percentages
function renderHomeDonut(slices) {
  let at = 0;
  const gap = slices.length > 1 ? 0.8 : 0;
  const segs = slices.map((s, i) => {
    const len = Math.max(0.01, s.share * 100 - gap);
    const seg = `<circle class="home-donut-seg ${s.other ? 'c-other' : `c${i + 1}`}" cx="21" cy="21" r="${HOME_DONUT_R}" stroke-dasharray="${len.toFixed(2)} ${(100 - len).toFixed(2)}" stroke-dashoffset="${(25 - at).toFixed(2)}"></circle>`;
    at += s.share * 100;
    return seg;
  }).join('');
  return `<svg class="home-donut" viewBox="0 0 42 42" aria-hidden="true" focusable="false"><circle class="home-donut-ring" cx="21" cy="21" r="${HOME_DONUT_R}"></circle>${segs}</svg>`;
}
function homeShare(share) {
  const p = share * 100;
  return p > 0 && p < 1 ? '<1%' : `${Math.round(p)}%`;
}
function renderHomeMonthBody(totals) {
  const slices = spendSlices(totals.rows, { limit: 5, otherLabel: t('Άλλα') });
  const head = `<div class="home-month-summary"><div class="home-month-amount"><p class="home-month-label">${escapeHtml(t('Αυτόν τον μήνα'))}</p><p class="big-number home-month-total" id="home-month-total">${escapeHtml(money(totals.total))}</p></div>${slices.length ? renderHomeDonut(slices) : ''}</div>`;
  if (!slices.length) return `${head}<p class="subtle-empty" id="home-month-empty">${escapeHtml(t('Κανένα έξοδο αυτόν τον μήνα ακόμη.'))}</p>`;
  const legend = slices.map((s, i) => `<li class="home-legend-row"><span class="home-legend-dot ${s.other ? 'c-other' : `c${i + 1}`}" aria-hidden="true"></span><span class="home-legend-label">${escapeHtml(s.label)}</span><strong class="home-legend-value" data-no-i18n>${escapeHtml(money(s.value))}</strong><span class="home-legend-pct" data-no-i18n>${escapeHtml(homeShare(s.share))}</span></li>`).join('');
  return `${head}<ul class="home-month-legend" id="home-month-legend" aria-label="${escapeHtml(t('Τα έξοδα του μήνα ανά κατηγορία'))}">${legend}</ul>`;
}

// Friendly home (preview): three big primary actions first, everything else grouped and quieter below.
// Same data-quick ids as before, so every action, the bottom bar and the ⚡ sheet keep working unchanged.
// v1.9.19 friendly home: the user's chosen shortcuts (Settings → «Αρχική οθόνη»; default scan, manual, list) first,
// everything not chosen grouped and quieter below. Same data-quick ids as the bottom bar and the ⚡ sheet.
const HOME_HINTS = { scan: ['Σκάναρε απόδειξη', 'ή λογαριασμό, διόδια, προϊόν'], manual: ['Έξοδο με το χέρι', 'Χωρίς απόδειξη'], list: ['Λίστα αγορών', 'Πρόσθεσε κάτι που χρειάζεσαι'] };
const homeAction = (id) => { const a = QUICK_ACTIONS.find((x) => x.id === id); if (!a) return null; const h = HOME_HINTS[id]; return h ? { ...a, label: h[0], hint: h[1] } : a; };
const HOME_GROUPS = [
  { title: 'Έξοδα', ids: ['scan', 'manual', 'receipt', 'extra', 'transport', 'bill', 'rent'] },
  { title: 'Σπίτι & ψώνια', ids: ['list', 'product', 'cart', 'cook', 'calendar'] }
];
const homeState = () => { try { return parseHomeState(localStorage.getItem(HOME_KEY)); } catch { return { ids: [...DEFAULT_HOME], guide: true, insights: true, budget: true, calendar: true, today: true }; } };
const homeIds = () => homeState().ids;
function saveHome(ids, guide = homeState().guide, insights = homeState().insights, budget = homeState().budget, calendar = homeState().calendar, today = homeState().today) {
  try {
    const raw = serializeHome({ ids, guide: guide !== false, insights: insights !== false, budget: budget !== false, calendar: calendar !== false, today: today !== false });
    if (raw == null) localStorage.removeItem(HOME_KEY); else localStorage.setItem(HOME_KEY, raw);
  } catch {}
}
function renderHomeGuide() {
  if (!homeState().guide) return '';
  return `<button class="home-guide-link" type="button" data-action="open-guide" data-section="start" id="home-guide"><span aria-hidden="true">${iconSvg('📖', 20)}</span> ${escapeHtml(t('Οδηγός χρήσης'))}</button>`;
}
function renderHomeToday() {
  if (!homeState().today) return '';
  const today = localDateKey();
  const info = todaySummary(state, today);

  // 1. Expiring / expired subtitle
  let expirySub = t('Όλα φρέσκα');
  if (info.expiry.expired && info.expiry.soon) {
    expirySub = info.expiry.expired === 1 ? t('1 έληξε · {soon} σύντομα', { soon: info.expiry.soon }) : t('{expired} έληξαν · {soon} σύντομα', { expired: info.expiry.expired, soon: info.expiry.soon });
  } else if (info.expiry.expired) {
    expirySub = info.expiry.expired === 1 ? t('1 προϊόν έχει λήξει') : t('{count} προϊόντα έχουν λήξει', { count: info.expiry.expired });
  } else if (info.expiry.soon) {
    expirySub = info.expiry.soon === 1 ? t('1 λήγει στις επόμενες 3 μέρες') : t('{count} λήγουν στις επόμενες 3 μέρες', { count: info.expiry.soon });
  }
  const expiryTone = info.expiry.hasExpired ? 'is-danger' : info.expiry.soon ? 'is-warn' : 'is-calm';

  // 2. Bills due / overdue subtitle
  let billsSub = t('Κανένας άμεσος');
  if (info.bills.overdue) {
    billsSub = info.bills.overdue === 1 ? t('1 ληξιπρόθεσμος') : t('{count} ληξιπρόθεσμοι', { count: info.bills.overdue });
    if (info.bills.totalAmount > 0) billsSub += ` · ${money(info.bills.totalAmount)}`;
  } else if (info.bills.soon) {
    billsSub = info.bills.soon === 1 ? t('1 λήγει σύντομα') : t('{count} λήγουν σύντομα', { count: info.bills.soon });
    if (info.bills.totalAmount > 0) billsSub += ` · ${money(info.bills.totalAmount)}`;
  }
  const billsTone = info.bills.hasOverdue ? 'is-danger' : info.bills.soon ? 'is-warn' : 'is-calm';

  // 3. Low pantry / shopping list subtitle
  let stockSub = t('Όλα γεμάτα');
  if (info.stock.shoppingCount && info.stock.lowCount) {
    stockSub = t('{shopping} στη λίστα · {low} χαμηλό', { shopping: info.stock.shoppingCount, low: info.stock.lowCount });
  } else if (info.stock.shoppingCount) {
    stockSub = info.stock.shoppingCount === 1 ? t('1 στη λίστα αγορών') : t('{count} στη λίστα αγορών', { count: info.stock.shoppingCount });
  } else if (info.stock.lowCount) {
    stockSub = info.stock.lowCount === 1 ? t('1 με χαμηλό απόθεμα') : t('{count} με χαμηλό απόθεμα', { count: info.stock.lowCount });
  }
  const stockTone = info.stock.urgent ? 'is-info' : 'is-calm';
  const stockAttr = info.stock.target === 'inventory'
    ? 'data-action="home-card" data-card="all"'
    : 'data-action="home-card" data-card="shopping"';

  // 4. Month spending subtitle
  let spendSub = t('Αυτόν τον μήνα');
  if (info.spending.hasPrevious && info.spending.diffPct !== null) {
    if (info.spending.diffPct === 0) spendSub = t('Ίδια με τον προηγ. μήνα');
    else {
      const sign = info.spending.diffPct > 0 ? '+' : '−';
      spendSub = t('{sign}{pct}% από προηγ. μήνα', { sign, pct: Math.abs(info.spending.diffPct) });
    }
  }

  return `<section class="panel today-panel" id="home-today" aria-labelledby="home-today-title">
    <div class="today-header">
      <div><h2 id="home-today-title">${escapeHtml(t('Σήμερα'))}</h2><p class="today-date" data-no-i18n>${escapeHtml(dayLabel(today))}</p></div>
      ${info.allClear ? `<span class="today-all-clear" id="today-all-clear" role="status">✓ ${escapeHtml(t('Όλα εντάξει για σήμερα'))}</span>` : ''}
    </div>
    <div class="today-grid">
      <button class="today-card ${expiryTone}" type="button" data-action="home-card" data-card="expiring" id="today-card-expiry">
        <span class="today-card-head"><span class="today-card-label">${escapeHtml(t('Λήξεις'))}</span><span class="today-card-arrow" aria-hidden="true">›</span></span>
        <strong class="today-card-val" data-no-i18n>${info.expiry.count}</strong>
        <span class="today-card-sub">${escapeHtml(expirySub)}</span>
      </button>
      <button class="today-card ${billsTone}" type="button" data-view="bills" id="today-card-bills">
        <span class="today-card-head"><span class="today-card-label">${escapeHtml(t('Λογαριασμοί'))}</span><span class="today-card-arrow" aria-hidden="true">›</span></span>
        <strong class="today-card-val" data-no-i18n>${info.bills.count}</strong>
        <span class="today-card-sub">${escapeHtml(billsSub)}</span>
      </button>
      <button class="today-card ${stockTone}" type="button" ${stockAttr} id="today-card-stock">
        <span class="today-card-head"><span class="today-card-label">${escapeHtml(t('Λίστα & Απόθεμα'))}</span><span class="today-card-arrow" aria-hidden="true">›</span></span>
        <strong class="today-card-val" data-no-i18n>${info.stock.count}</strong>
        <span class="today-card-sub">${escapeHtml(stockSub)}</span>
      </button>
      <button class="today-card is-spend" type="button" data-view="insights" id="today-card-spending">
        <span class="today-card-head"><span class="today-card-label">${escapeHtml(t('Έξοδα μήνα'))}</span><span class="today-card-arrow" aria-hidden="true">›</span></span>
        <strong class="today-card-val" data-no-i18n>${escapeHtml(money(info.spending.currentTotal))}</strong>
        <span class="today-card-sub">${escapeHtml(spendSub)}</span>
      </button>
    </div>
  </section>`;
}
function renderHomePrimary() {
  const ids = homeIds();
  if (!ids.length) return `<section class="home-primary home-primary-empty" id="home-quick" aria-labelledby="home-primary-title"><h2 class="visually-hidden" id="home-primary-title">${escapeHtml(t('Βασικές κινήσεις'))}</h2><p class="field-hint">${escapeHtml(t('Δεν έχεις διαλέξει συντομεύσεις για την αρχική. Όλες οι λειτουργίες είναι στα «Περισσότερα» και στο μενού.'))} <button class="text-button" type="button" data-view="settings" data-focus="home-card">${escapeHtml(t('Διάλεξε στις Ρυθμίσεις'))}</button></p></section>`;
  return `<section class="home-primary" id="home-quick" aria-labelledby="home-primary-title"><h2 class="visually-hidden" id="home-primary-title">${escapeHtml(t('Βασικές κινήσεις'))}</h2>
    <div class="home-primary-grid${ids.length > 3 ? ' is-many' : ''}">${ids.map(homeAction).filter(Boolean).map((a) => `<button class="quick-action home-primary-action" type="button" data-action="quick" data-quick="${a.id}" id="home-primary-${a.id}"><span class="quick-action-icon" aria-hidden="true">${iconSvg(a.icon, 24)}</span><span class="home-primary-text"><strong>${escapeHtml(t(a.label))}</strong><small>${escapeHtml(t(a.hint))}</small></span></button>`).join('')}</div></section>`;
}
function renderHomeMore() {
  const chosen = new Set(homeIds());
  const chip = (id) => { const a = QUICK_ACTIONS.find((x) => x.id === id); return a ? `<button class="home-more-chip" type="button" data-action="quick" data-quick="${a.id}"><span aria-hidden="true">${iconSvg(a.icon, 18)}</span> ${escapeHtml(t(a.label))}</button>` : ''; };
  const groups = HOME_GROUPS.map((g) => ({ ...g, ids: g.ids.filter((id) => !chosen.has(id)) })).filter((g) => g.ids.length);
  return `<section class="panel home-more" id="home-more" aria-labelledby="home-more-title"><div class="panel-heading"><div><h2 id="home-more-title">${escapeHtml(t('Περισσότερα'))}</h2></div><button class="panel-link" type="button" data-action="quick" data-quick="all" aria-haspopup="dialog">${escapeHtml(t('Όλες οι κινήσεις →'))}</button></div>
    ${groups.map((g, i) => `<div class="home-more-group" role="group" aria-labelledby="home-more-g${i}"><h3 id="home-more-g${i}">${escapeHtml(t(g.title))}</h3><div class="home-more-chips">${g.ids.map(chip).join('')}</div></div>`).join('')}
    <p class="field-hint home-more-hint"><button class="text-button" type="button" data-view="settings" data-focus="home-card">${escapeHtml(t('Άλλαξε τι φαίνεται στην αρχική'))}</button></p></section>`;
}
function renderHomeCard() {
  const { ids, guide, insights, budget, calendar, today } = homeState();
  const chosen = new Set(ids);
  return `<section class="panel settings-card" id="home-card" aria-labelledby="home-card-title"><span class="stat-icon">⌂</span><h2 id="home-card-title">${escapeHtml(t('Αρχική οθόνη'))}</h2><p>${escapeHtml(t('Διάλεξε ποιες λειτουργίες φαίνονται ως μεγάλα κουμπιά στην αρχική. Αλλάζει μόνο τις συντομεύσεις: τίποτα δεν διαγράφεται και όλα μένουν στο μενού και στις «Όλες οι κινήσεις».'))}</p>
    <label class="home-choice" id="home-choice-today"><input type="checkbox" data-home-today="1"${today ? ' checked' : ''}><span aria-hidden="true">${iconSvg('◷', 18)}</span> <span>${escapeHtml(t('Κάρτα «Σήμερα» στην κορυφή'))}</span></label>
    <p class="field-hint">${escapeHtml(t('Δείχνει πρώτα ό,τι χρειάζεται προσοχή σήμερα (λήξεις, λογαριασμούς, ελλείψεις και έξοδα μήνα). Κλείσε την για την παλιά αρχική.'))}</p>
    <label class="home-choice" id="home-choice-guide"><input type="checkbox" data-home-guide="1"${guide ? ' checked' : ''}><span aria-hidden="true">${iconSvg('📖', 18)}</span> <span>${escapeHtml(t('Οδηγός χρήσης'))}</span></label>
    <p class="field-hint">${escapeHtml(t('Φαίνεται ως μικρός σύνδεσμος στην κορυφή της αρχικής, όχι ως μεγάλο κουμπί.'))}</p>
    <label class="home-choice" id="home-choice-insights"><input type="checkbox" data-home-insights="1"${insights ? ' checked' : ''}><span aria-hidden="true">${iconSvg('∑', 18)}</span> <span>${escapeHtml(t('Κάρτα «Τι άλλαξε αυτόν τον μήνα»'))}</span></label>
    <p class="field-hint">${escapeHtml(t('Φαίνεται στην αρχική όταν υπάρχουν αρκετά έξοδα για σύγκριση με τον προηγούμενο μήνα. Υπολογίζεται μόνο στη συσκευή σου.'))}</p>
    <label class="home-choice" id="home-choice-budget"><input type="checkbox" data-home-budget="1"${budget ? ' checked' : ''}><span aria-hidden="true">${iconSvg('🎯', 18)}</span> <span>${escapeHtml(t('Κάρτα προϋπολογισμού μήνα'))}</span></label>
    <p class="field-hint">${escapeHtml(t('Φαίνεται στην αρχική όταν έχεις βάλει όριο. Μετράει τα ίδια έξοδα με το «Σύνολο εξόδων».'))}</p>
    <label class="home-choice" id="home-choice-calendar"><input type="checkbox" data-home-calendar="1"${calendar ? ' checked' : ''}><span aria-hidden="true">${iconSvg('📅', 18)}</span> <span>${escapeHtml(t('Κάρτα «Σήμερα» στο ημερολόγιο'))}</span></label>
    <p class="field-hint">${escapeHtml(t('Φαίνεται στην αρχική με ό,τι πέφτει σήμερα: λήξεις, λογαριασμούς, δουλειές και γεγονότα.'))}</p>
    <fieldset class="home-choices"><legend class="visually-hidden">${escapeHtml(t('Λειτουργίες στην αρχική'))}</legend>${HOME_OPTIONS.map((id) => { const a = QUICK_ACTIONS.find((x) => x.id === id); return a ? `<label class="home-choice"><input type="checkbox" data-home-id="${id}"${chosen.has(id) ? ' checked' : ''}><span aria-hidden="true">${iconSvg(a.icon, 18)}</span> <span>${escapeHtml(t(a.label))}</span></label>` : ''; }).join('')}</fieldset>
    <p class="field-hint">${escapeHtml(t('Η κάτω μπάρα του κινητού ρυθμίζεται χωριστά, στην «Κάτω μπάρα».'))}</p>
    <div class="settings-actions"><button class="button button-quiet" type="button" data-action="home-reset" id="home-reset">↺ ${escapeHtml(t('Επαναφορά'))}</button></div></section>`;
}


function renderHomeChanged() {
  if (!homeState().insights) return '';
  const items = monthInsights(state, localDateKey());
  if (!items.length) return '';
  const catLabel = (name) => t(name);
  const loc = locale();
  const list = items.map((ins) => {
    const full = insightText(ins, { t, money, categoryLabel: catLabel, locale: loc });
    const short = insightShort(ins, { t, categoryLabel: catLabel, locale: loc });
    const change = insightChange(ins, { locale: loc });
    let body = escapeHtml(short.text);
    if (change.label && short.change) {
      const needle = escapeHtml(short.change);
      const at = body.indexOf(needle);
      if (at >= 0) body = `${body.slice(0, at)}<span class="home-changed-pct">${needle}</span>${body.slice(at + needle.length)}`;
    }
    const mark = ins.dir === 'up' ? '▲' : ins.dir === 'down' ? '▼' : '';
    const markHtml = mark ? `<span class="home-changed-mark" aria-hidden="true">${mark}</span>` : '';
    return `<li class="home-changed-item ${ins.dir}" title="${escapeHtml(full)}">${markHtml}${body}</li>`;
  }).join('');
  return `<section class="panel" id="home-changed"><div class="panel-heading"><div><h2>${escapeHtml(t('Τι άλλαξε αυτόν τον μήνα'))}</h2><p>${escapeHtml(t('Σύγκριση με το ίδιο διάστημα του προηγούμενου μήνα'))}</p></div><button class="panel-link" type="button" data-view="insights">${escapeHtml(t('Αναλυτικά →'))}</button></div><ul class="home-changed-list" id="home-changed-list">${list}</ul></section>`;
}

function renderOverview() {
  const today = localDateKey();
  const summary = pantrySummary(state.items, today);
  const upcoming = expiringItems(state.items, today)
    .sort((a, b) => String(a.expiry).localeCompare(String(b.expiry))).slice(0, 3);
  const month = monthKey(today);
  const totals = monthTotals(month);
  const pending = state.shopping.filter((item) => !item.checked).length;
  const due = billsDue(state.bills || [], today);
  return `<section class="hero-panel home-hero">${helpButton('overview')}<div class="hero-copy"><p class="eyebrow">ΜΙΚΡΕΣ ΣΥΝΗΘΕΙΕΣ, ΠΙΟ ΗΡΕΜΟ ΣΠΙΤΙ</p><h1>Η Σπιτοθήκη σου <br>με μια ματιά</h1><p>${escapeHtml(t('Τι θέλεις να κάνεις τώρα;'))}</p></div><div class="hero-illustration" aria-hidden="true"><span>🫒</span></div></section>
    ${renderHomeGuide()}
    ${renderHomeToday()}
    ${renderHomePrimary()}
    ${summary.expired ? `<div class="alert-banner" role="status">${t(summary.expired === 1 ? '⚠️ Έχεις {count} προϊόν που έχει λήξει. Έλεγξέ τα πριν τα χρησιμοποιήσεις.' : '⚠️ Έχεις {count} προϊόντα που έχουν λήξει. Έλεγξέ τα πριν τα χρησιμοποιήσεις.', { count: summary.expired })}</div>` : ''}
    ${renderIosInstallHint()}${renderStarterCard()}${renderSigninCard()}${renderProtectCard()}${renderTesterCard()}${renderInviteTip()}
    <section class="stats-grid home-stats" aria-label="Σύνοψη αποθέματος">
      <button class="stat-card" type="button" data-action="home-card" data-card="all" id="home-card-all"><span class="stat-icon">🧺</span><div><strong>${summary.products}</strong><span>προϊόντα στο σπίτι</span></div></button>
      <button class="stat-card" type="button" data-action="home-card" data-card="expiring" id="home-card-expiring"><span class="stat-icon amber">◷</span><div><strong>${summary.expiringSoon + summary.expired}</strong><span>λήγουν ή έληξαν</span></div></button>
      <button class="stat-card" type="button" data-action="home-card" data-card="shopping" id="home-card-shopping"><span class="stat-icon blue">✓</span><div><strong>${pending}</strong><span>${escapeHtml(t('στη λίστα αγορών'))}</span></div></button>
    </section>
    ${renderHomeChanged()}${renderHomeBudget()}${renderHomeCalendar()}
    <div class="dashboard-grid">
      <section class="panel" id="home-month"><div class="panel-heading"><div><h2>${escapeHtml(t('Τα έξοδα του μήνα'))}</h2><p data-no-i18n>${escapeHtml(monthLabel(month))}</p></div><button class="panel-link" type="button" data-view="insights">${escapeHtml(t('Αναλυτικά →'))}</button></div>
        ${renderHomeMonthBody(totals)}
        ${due.length ? `<button class="alert-banner home-bills-due" type="button" data-view="bills">📄 ${escapeHtml((due.length === 1 ? t('1 λογαριασμός λήγει σύντομα ή έχει λήξει') : t('{count} λογαριασμοί λήγουν σύντομα ή έχουν λήξει', { count: due.length })))} ›</button>` : ''}</section>
      <section class="panel" id="home-expiry"><div class="panel-heading"><div><h2>Έλεγξε τις ημερομηνίες</h2><p>Ό,τι λήγει μέσα στις επόμενες 7 ημέρες</p></div><button class="panel-link" type="button" data-action="home-card" data-card="expiring">${escapeHtml(t('Όλα όσα λήγουν →'))}</button></div><div class="product-list">${upcoming.length ? upcoming.map(renderMiniProduct).join('') : renderEmpty('Όλα καλά εδώ', 'Δεν έχεις προϊόντα που λήγουν σύντομα.', 'add-item', 'Πρόσθεσε προϊόν', '🌿')}</div></section>
    </div>
    ${renderHomeMore()}`;
}

function renderPantryList() {
  const list = document.querySelector('#inventory-list');
  const count = document.querySelector('#inventory-count');
  if (!list || !count) return;
  const q = normalizeSearch(pantryQuery.trim());
  const source = pantryStatus === 'expiring' ? expiringItems(state.items, localDateKey()) : state.items;
  const filtered = source.filter((item) => {
    const matchesText = !q || normalizeSearch(`${item.name} ${typeName(item.category)} ${item.location} ${typeName(item.category, t)} ${t(item.location)}`).includes(q);
    const matchesCategory = pantryCategory === 'Όλα' || effectiveType(item.category) === pantryCategory;
    return matchesText && matchesCategory;
  });
  if (pantryStatus !== 'expiring') filtered.sort((a, b) => a.name.localeCompare(b.name, getLang()));
  count.textContent = t(filtered.length === 1 ? '{count} προϊόν' : '{count} προϊόντα', { count: filtered.length });
  list.innerHTML = filtered.length ? filtered.map(renderInventoryCard).join('') : renderEmpty(state.items.length ? 'Δεν βρήκα προϊόντα' : 'Το απόθεμα είναι άδειο', state.items.length ? 'Δοκίμασε άλλη αναζήτηση ή κατηγορία.' : 'Πρόσθεσε τα πρώτα προϊόντα που έχεις στο σπίτι.', state.items.length ? 'clear-filters' : 'add-item', state.items.length ? 'Καθαρισμός φίλτρων' : 'Προσθήκη προϊόντος') + (state.items.length ? '' : starterOpenButton('stock'));
  translateDom(list);
  translateDom(count);
}

function renderReceiptButton() {
  return '<button class="button button-quiet" type="button" data-action="open-receipt">🧾 Σάρωση απόδειξης</button>';
}

function renderPantry() {
  const categories = ['Όλα', ...new Set(state.items.map((item) => effectiveType(item.category)))];
  return `${renderHeader('Το απόθεμά μου', 'Όσα έχεις στο σπίτι, οργανωμένα σε ένα σημείο.', 'Προσθήκη προϊόντος')}
    <div class="settings-actions page-actions">${renderReceiptButton()}</div>
    <section class="panel"><div class="toolbar"><label class="search-wrap"><span aria-hidden="true">⌕</span><input id="pantry-search" class="search-input" type="search" value="${escapeHtml(pantryQuery)}" placeholder="Αναζήτηση προϊόντος ή θέσης" aria-label="Αναζήτηση στο απόθεμα"></label><span class="inventory-count" id="inventory-count">${t('{count} προϊόντα', { count: state.items.length })}</span></div>
    ${pantryStatus === 'expiring' ? `<div class="active-filter" id="pantry-status-filter" role="status"><span>${escapeHtml(t('Εμφανίζονται μόνο όσα λήγουν μέσα σε 7 ημέρες ή έληξαν, πρώτα τα πιο επείγοντα.'))}</span><button type="button" class="filter-chip is-active" data-action="clear-pantry-status" aria-label="${escapeHtml(t('Κατάργηση φίλτρου: Λήγουν ή έληξαν'))}">◷ ${escapeHtml(t('Λήγουν ή έληξαν'))} ×</button></div>` : ''}
    <div class="filter-row" aria-label="Φίλτρο είδους προϊόντος">${categories.map((category) => `<button type="button" class="filter-chip ${pantryCategory === category ? 'is-active' : ''}" data-action="filter-category" data-category="${escapeHtml(category)}" aria-pressed="${pantryCategory === category}">${category === 'Όλα' ? escapeHtml(category) : `${typeMark(category, 16)}`}</button>`).join('')}</div>
    <div id="inventory-list" class="inventory-list"></div></section>`;
}

function renderShoppingRow(item) {
  return `<div class="shopping-row ${item.checked ? 'checked has-price' : ''}"><input class="shopping-check" type="checkbox" data-action="toggle-shopping" data-id="${escapeHtml(item.id)}" ${item.checked ? 'checked' : ''} aria-label="${escapeHtml(t(item.checked ? 'Ολοκληρώθηκε: {name}' : 'Σημείωση ως αγορασμένο: {name}', { name: item.name }))}"><div><strong class="shopping-row-name">${escapeHtml(item.name)}</strong>${item.auto && !item.checked ? ` <span class="auto-tag">${escapeHtml(t('αυτόματα'))}</span>` : ''}<div class="shopping-row-detail">${escapeHtml(item.quantity)} ${escapeHtml(t(item.unit))}</div>${renderRowNote(item)}<button class="panel-link price-history-link" type="button" data-action="price-history" data-name="${escapeHtml(item.name)}" aria-label="${escapeHtml(t('Τελευταίες τιμές για {name}', { name: item.name }))}">📈 ${escapeHtml(t('Τελευταίες τιμές'))}</button></div><span class="shopping-state">${item.checked ? (item.pantryAdded ? 'Μπήκε στο απόθεμα' : 'Μπήκε στο καλάθι') : ''}</span>${item.checked ? renderPriceField(item) : ''}<button class="icon-button danger" type="button" data-action="remove-shopping" data-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(t('Αφαίρεση {name} από τη λίστα', { name: item.name }))}">×</button></div>`;
}

// v1.9.22: note per row (brand/size), visible to whoever shops; ✎ opens a small inline editor.
let noteEditId = '';
let noteDraft = null; // v1.9.22: what is typed in the note editor, kept across re-renders (e.g. a sync update)
function renderRowNote(item) {
  if (noteEditId === item.id) return `<form class="row-note-form" id="row-note-form" data-id="${escapeHtml(item.id)}" novalidate><input class="field-input" name="note" id="row-note-input" maxlength="${NOTE_MAX}" value="${escapeHtml(noteDraft ?? item.note ?? '')}" placeholder="π.χ. Barilla 500 γρ., χωρίς λακτόζη" aria-label="${escapeHtml(t('Σημείωση για {name}', { name: item.name }))}" autocomplete="off"><button class="button button-primary small-action" type="submit">Αποθήκευση</button><button class="button button-quiet small-action" type="button" data-action="note-cancel">Άκυρο</button></form>`;
  const label = escapeHtml(t(item.note ? 'Αλλαγή σημείωσης για {name}' : 'Σημείωση για {name}', { name: item.name }));
  const note = item.note ? `<div class="shopping-row-note"><span aria-hidden="true">📝</span> <span class="row-note-text" data-no-i18n>${escapeHtml(item.note)}</span></div>` : '';
  if (item.checked) return note;
  return `${note}<button class="panel-link row-note-edit" type="button" data-action="note-edit" data-id="${escapeHtml(item.id)}" aria-label="${label}" title="${label}">✎ ${escapeHtml(t(item.note ? 'Σημείωση' : 'Πρόσθεσε σημείωση'))}</button>`;
}

// v1.9.22: one-tap chips of what this household buys often; filtered while typing in «Προϊόν για αγορά».
function renderSuggestChips(query = '') {
  const list = quickSuggestions(state, { query, limit: 8 });
  if (!list.length) return '';
  return `<span class="suggest-label">${escapeHtml(t(query ? 'Ταιριάζουν:' : 'Συχνά:'))}</span>${list.map((s, i) => `<button class="extras-chip suggest-chip" type="button" data-action="suggest-add" data-index="${i}" data-name="${escapeHtml(s.name)}" aria-label="${escapeHtml(t('Πρόσθεσε {name} στη λίστα', { name: s.name }))}"><span data-no-i18n>＋ ${escapeHtml(s.name)}</span></button>`).join('')}`;
}
function refreshSuggestChips() {
  const box = document.querySelector('#shopping-suggest');
  if (!box) return;
  box.innerHTML = renderSuggestChips(document.querySelector('#shopping-form input[name="name"]')?.value || '');
  translateDom(box);
}

function renderPriceField(row) {
  const purchase = (state.purchases || []).find((p) => p.id === `pur-${row.id}`);
  const label = t('Τιμή για {name}', { name: row.name });
  return `<label class="price-field" title="${escapeHtml(label)}"><span aria-hidden="true">€</span><input class="field-input price-input" type="number" inputmode="decimal" min="0" max="100000" step="0.01" data-id="${escapeHtml(row.id)}" value="${purchase ? escapeHtml(purchase.price) : ''}" placeholder="Τιμή" aria-label="${escapeHtml(label)}"></label>`;
}

const STORE_KEY = 'spitothiki:store';
let storesOpen = false;
const activeStore = () => { let id = ''; try { id = localStorage.getItem(STORE_KEY) || ''; } catch {} return (state.stores || []).find((store) => store.id === id) || null; };
const categoryLabel = (category) => typeLabel(category, t); // v1.9.20: built-in or own product type (plain text: selects, CSV, insight copy)
function typeGlyph(emoji, size = 20) {
  const raw = String(emoji || '');
  const svg = iconSvg(raw, size);
  if (typeof svg === 'string' && svg.startsWith('<svg')) return svg;
  return `<span class="ui-emoji" style="--ui-emoji:${size}px" aria-hidden="true">${escapeHtml(raw)}</span>`;
}
function typeIcon(value, size = 20) { return typeGlyph(typeEmoji(value), size); }
function typeMark(value, size = 18) { return `<span class="type-icon" aria-hidden="true">${typeIcon(value, size)}</span> <span data-no-i18n>${escapeHtml(typeName(value, t))}</span>`; }
// <option>s for every «Είδος προϊόντος» list (built-ins + own types). Own names are never translated.
const typeOptions = (selected) => allProductTypes().map((c) => `<option value="${escapeHtml(c)}"${c === selected ? ' selected' : ''}${isCustomTypeId(c) ? ' data-no-i18n' : ''}>${escapeHtml(categoryLabel(c))}</option>`).join('');
// Hardcoded selects in index.html (item dialog): refill so own types appear, keep/repair the value.
function fillTypeSelect(select, value) {
  if (!select) return;
  select.innerHTML = typeOptions(validType(value));
  select.value = validType(value);
}

function renderStoreBar() {
  const current = activeStore();
  const stores = state.stores || [];
  const chip = (id, label, active) => `<button type="button" class="filter-chip ${active ? 'is-active' : ''}" data-action="set-store" data-store="${escapeHtml(id)}" aria-pressed="${active}">${escapeHtml(label)}</button>`;
  const bar = `<div class="store-bar" role="group" aria-label="Σειρά λίστας ανά κατάστημα">${chip('', 'Χωρίς κατάστημα', !current)}${stores.map((store) => chip(store.id, store.name, current?.id === store.id)).join('')}<button type="button" class="panel-link" data-action="toggle-stores" aria-expanded="${storesOpen}">⚙ Καταστήματα</button></div>`;
  if (!storesOpen) return bar;
  const order = current ? storeOrder(current.order) : [];
  return `${bar}<div class="store-manager" id="store-manager"><form id="store-form" class="store-form" novalidate><input class="field-input" name="name" maxlength="40" placeholder="π.χ. Σουπερμάρκετ της γειτονιάς" aria-label="Όνομα καταστήματος"><button class="button button-quiet" type="submit">＋ Νέο κατάστημα</button></form>
    ${current ? `<p class="field-hint">${escapeHtml(t('Σειρά διαδρόμων στο «{name}»: βάλε τα είδη προϊόντων με τη σειρά που περπατάς.', { name: current.name }))}</p><ol class="aisle-list">${order.map((category, index) => `<li class="aisle-row"><span class="aisle-number">${index + 1}</span><span class="aisle-name">${typeMark(category, 16)}</span><button class="icon-button" type="button" data-action="aisle-up" data-category="${escapeHtml(category)}" ${index === 0 ? 'disabled' : ''} aria-label="${escapeHtml(t('Πιο νωρίς: {name}', { name: typeName(category, t) }))}">↑</button><button class="icon-button" type="button" data-action="aisle-down" data-category="${escapeHtml(category)}" ${index === order.length - 1 ? 'disabled' : ''} aria-label="${escapeHtml(t('Πιο αργά: {name}', { name: typeName(category, t) }))}">↓</button></li>`).join('')}</ol>
    <details class="vm-settings" id="vm-settings"><summary>${escapeHtml(t('Barcode ζυγιζόμενων (20–29)'))}</summary><p class="field-hint">${escapeHtml(t('Οι ζυγαριές του καταστήματος τυπώνουν τιμή ή βάρος μέσα στον barcode. Με το «Αυτόματα» η εφαρμογή το καταλαβαίνει μόνη της.'))}</p><div class="vm-grid">${['20','21','22','23','24','25','26','27','28','29'].map((prefix) => `<label class="vm-row"><span data-no-i18n>${prefix}…</span><select class="field-input vm-mode" data-prefix="${prefix}" aria-label="${escapeHtml(t('Πρόθεμα {prefix}', { prefix }))}">${VM_MODES.map((mode) => `<option value="${mode}" ${(current.vm?.[prefix] || 'auto') === mode ? 'selected' : ''}>${escapeHtml(t({ auto: 'Αυτόματα', price: 'Τιμή', weight: 'Βάρος' }[mode]))}</option>`).join('')}</select></label>`).join('')}</div></details>
    <div class="settings-actions"><button class="button button-quiet" type="button" data-action="delete-store">${escapeHtml(t('Διαγραφή καταστήματος «{name}»', { name: current.name }))}</button></div>` : '<p class="field-hint">Διάλεξε ή φτιάξε ένα κατάστημα για να ορίσεις τη σειρά των διαδρόμων.</p>'}</div>`;
}

function renderShoppingRows(pending, checked) {
  const store = activeStore();
  if (!store) return [...pending, ...checked].map(renderShoppingRow).join('');
  const groups = groupByStore(pending, store, state.items);
  return `${groups.map((group) => `<div class="aisle-heading"><span>${escapeHtml(t('Διάδρομος {n}', { n: group.aisle }))}</span> ${typeMark(group.category, 16)}</div>${group.rows.map(renderShoppingRow).join('')}`).join('')}${checked.length ? `<div class="aisle-heading">${escapeHtml(t('Στο καλάθι'))}</div>${checked.map(renderShoppingRow).join('')}` : ''}`;
}

function renderShopping() {
  const pending = state.shopping.filter((item) => !item.checked);
  const checked = state.shopping.filter((item) => item.checked);
  const trip = activeTrip();
  return `${renderHeader('Λίστα αγορών', 'Σημείωσε όσα χρειάζεσαι και πάρε τη λίστα μαζί σου.')}
    <div class="page-actions cart-entry"><button class="button ${trip ? 'button-primary' : 'button-quiet'}" type="button" data-view="cart" id="open-cart">🛒 ${escapeHtml(trip ? t('Συνέχεια καλαθιού · {total}', { total: money(trip.total) }) : t('Καλάθι στο κατάστημα'))}</button></div>
    <div class="shopping-layout"><section class="panel"><div class="panel-heading"><div><h2>Τι χρειάζεται το σπίτι;</h2><p>${pending.length ? pendingLabel(pending.length) : 'Κανένα εκκρεμές προϊόν'}</p></div><div class="panel-links">${pending.length ? '<button class="panel-link" type="button" data-action="compare-list">💶 Σύγκριση τιμών</button><button class="panel-link" type="button" data-action="share-shopping">↗ Κοινοποίηση</button>' : ''}${checked.length ? '<button class="panel-link" type="button" data-action="clear-completed">Καθάρισε τα αγορασμένα</button>' : ''}${reshopSource(state.shopping, state.pastLists || []).source ? '<button class="panel-link" type="button" data-action="reshop" id="reshop">🔁 Ξαναψώνισε τα ίδια</button>' : ''}</div></div>
    ${renderItemAddForm({ id: 'shopping-form', label: 'Προϊόν για αγορά', placeholder: 'π.χ. Φέτα', voice: Boolean(SpeechRecognitionApi), extra: `<input class="field-input note-input" name="note" maxlength="${NOTE_MAX}" placeholder="Σημείωση: μάρκα, μέγεθος (προαιρετικά)" aria-label="Σημείωση: μάρκα, μέγεθος (προαιρετικά)" autocomplete="off">` })}
    <div class="suggest-chips" id="shopping-suggest" aria-label="Γρήγορες προτάσεις">${renderSuggestChips()}</div>
    <p class="form-error" id="shopping-error" role="alert" hidden></p>
    ${renderStoreBar()}
    ${listSearchField('shopping-rows', state.shopping.length, 6)}<div class="shopping-list" id="shopping-rows">${state.shopping.length ? renderShoppingRows(pending, checked) : renderEmpty('Η λίστα είναι άδεια', 'Πρόσθεσε όσα χρειάζεσαι πριν πας για ψώνια.', 'focus-shopping', 'Γράψε το πρώτο προϊόν', '🛒') + starterOpenButton('list')}</div></section>
    <aside class="panel shopping-summary"><span class="stat-icon">🛍️</span><h2>Μικρή υπενθύμιση</h2><p>Κράτησε τη λίστα απλή και πρόσθεσε μόνο ό,τι χρειάζεσαι.</p><div class="shopping-summary-list"><div class="summary-line"><span>Εκκρεμούν</span><strong>${pending.length}</strong></div><div class="summary-line"><span>Στο καλάθι</span><strong>${checked.length}</strong></div><div class="summary-line"><span>Στη συσκευή</span><strong>Ιδιωτικά</strong></div></div></aside></div>
    ${renderRecurringPanel()}`;
}

function renderSettings() {
  return `${renderHeader('Ρυθμίσεις', 'Διαχείριση και αντίγραφο ασφαλείας των δεδομένων σου.')}${storageBadge()}
    <div class="settings-grid"><section class="panel settings-card" id="privacy"><span class="stat-icon">🔒</span><h2>Απόρρητο πρώτα</h2><p>Τα δεδομένα σου μένουν στη συσκευή σου και η εφαρμογή δουλεύει και χωρίς internet. Δεν υπάρχουν διαφημίσεις.</p><details class="privacy-details" id="privacy-details"><summary>Τι ακριβώς αποθηκεύεται και πού</summary><ul class="privacy-list"><li>Στη συσκευή σου: απόθεμα, λίστες, έξοδα, λογαριασμοί, μετακινήσεις, πρόγραμμα διατροφής και ρυθμίσεις. Δεν φεύγουν από εκεί αν δεν συνδεθείς.</li><li>Αν συνδεθείς: τα ίδια δεδομένα συγχρονίζονται στο Firebase (Google) και τα βλέπουν μόνο τα μέλη του νοικοκυριού σου. Μπορείς να αποσυνδεθείς ή να τα διαγράψεις όποτε θες.</li><li>Αποδείξεις με QR: ο σύνδεσμος της απόδειξης περνά από έναν μικρό διακομιστή μας (Cloudflare) μόνο για να διαβαστεί, όταν ο πάροχος δεν επιτρέπει απευθείας ανάγνωση. Δεν κρατάμε τα είδη, τα ποσά ή τη διεύθυνση IP σου, μόνο ανώνυμη μέτρηση (π.χ. «σούπερ μάρκετ, επιτυχία»), και όταν η απόδειξη διαβάζεται στη συσκευή σου (QR της ΑΑΔΕ, φωτογραφία ή απευθείας σύνδεση).</li><li>Φωτογραφίες και PDF (αποδείξεις, λογαριασμοί, πρόγραμμα διατροφής) διαβάζονται μέσα στο κινητό σου και δεν ανεβαίνουν πουθενά.</li><li>Barcode: στέλνεται μόνο ο αριθμός στο Open Food Facts. Οι βασικές συνταγές είναι μέσα στην εφαρμογή. Αν ψάξεις νέα συνταγή, στέλνεται μόνο η λέξη αναζήτησης στο TheMealDB. Ειδοποιήσεις με κλειστή εφαρμογή: ο διακομιστής μας (Cloudflare) κρατά μόνο τις ημερομηνίες υπενθύμισης, όχι ονόματα, ποσά ή προϊόντα.</li><li>Δεν υπάρχουν διαφημίσεις ούτε cookies παρακολούθησης. Χρησιμοποιούμε μόνο το ανώνυμο Cloudflare Web Analytics (χωρίς cookies) για να ξέρουμε πόσοι μπαίνουν και αν η εφαρμογή είναι γρήγορη.</li><li>Μετράμε ανώνυμα από ποια σελίδα ήρθες (π.χ. TikTok, Facebook), μόνο ως συνολικό αριθμό. Χωρίς προσωπικά στοιχεία και χωρίς να δίνουμε τίποτα σε τρίτους.</li><li>Η εφαρμογή φτιάχνεται από έναν άνθρωπο με τη βοήθεια AI. Εγώ αποφασίζω τι κάνει, τη δοκιμάζω καθημερινά και διορθώνω ό,τι βρεθεί. Η πρόσβαση στα δεδομένα ελέγχεται από κανόνες ασφαλείας και ο καθένας βλέπει μόνο τα δικά του.</li></ul></details><p class="privacy-policy-link" id="privacy-policy-link"><a href="./privacy.html" target="_blank" rel="noopener">Πλήρης πολιτική απορρήτου</a> · <a href="mailto:oikoslabs.apps@gmail.com" data-no-i18n>oikoslabs.apps@gmail.com</a></p><div class="privacy-note">Αν δεν έχεις συνδεθεί και καθαρίσεις τα δεδομένα του browser ή αλλάξεις συσκευή, χρησιμοποίησε αντίγραφο ασφαλείας.</div></section>
    ${renderSyncCard()}
    <section class="panel settings-card"><span class="stat-icon">◐</span><h2>Εμφάνιση</h2><p>Θέμα, μέγεθος γραμμάτων και αντίθεση. Ισχύουν σε όλη την εφαρμογή, σε αυτή τη συσκευή.</p><div class="theme-options" role="group" aria-label="Θέμα">${[['auto', 'Αυτόματο'], ['light', 'Φωτεινό'], ['dark', 'Σκούρο']].map(([value, label]) => `<button type="button" class="filter-chip ${currentTheme() === value ? 'is-active' : ''}" data-action="set-theme" data-theme="${value}" aria-pressed="${currentTheme() === value}">${label}</button>`).join('')}</div>
      <label class="switch-row" for="true-black"><span class="switch-text"><strong>Καθαρό μαύρο (AMOLED)</strong><small>Εντελώς μαύρο φόντο στο σκούρο θέμα</small></span><input type="checkbox" role="switch" class="switch-input" id="true-black" ${trueBlack() ? 'checked' : ''}><span class="switch-track" aria-hidden="true"></span></label>
      <h3 class="settings-sub" id="text-size-label">Μέγεθος γραμμάτων</h3><div class="theme-options size-options" role="group" aria-labelledby="text-size-label">${[['normal', 'Κανονικά'], ['large', 'Μεγάλα'], ['xlarge', 'Πολύ μεγάλα']].map(([value, label]) => `<button type="button" class="filter-chip ${textSize() === value ? 'is-active' : ''}" data-action="set-text-size" data-size="${value}" aria-pressed="${textSize() === value}">${label}</button>`).join('')}</div>
      <label class="check-row"><input type="checkbox" id="high-contrast" ${highContrast() ? 'checked' : ''}> <span>Υψηλή αντίθεση (πιο έντονα γράμματα και περιγράμματα)</span></label></section>
    ${renderHomeCard()}${renderBarCard()}${renderLanguageCard()}
    <section class="panel settings-card" id="guide-card"><span class="stat-icon">📖</span><h2>${escapeHtml(t('Οδηγός'))}</h2><p>${escapeHtml(t('Πώς δουλεύει κάθε λειτουργία, με απλά βήματα.'))}</p><div class="settings-actions"><button class="button button-primary" type="button" data-view="guide" id="open-guide-settings">📖 ${escapeHtml(t('Άνοιξε τον οδηγό'))}</button></div></section>
    <section class="panel settings-card"><span class="stat-icon amber">👋</span><h2>Αρχικές ερωτήσεις</h2><p>Γλώσσα, οι λογαριασμοί που έχεις και μέγεθος γραμμάτων, σε ένα λεπτό.</p><div class="settings-actions"><button class="button button-quiet" type="button" data-action="onboard-again">Κάνε τις ερωτήσεις ξανά</button></div></section>
    ${renderProductTypesCard()}
    ${renderNotificationCard()}
    <section class="panel settings-card" id="auto-list-card"><span class="stat-icon">🛒</span><h2>${escapeHtml(t('Αυτόματη λίστα αγορών'))}</h2><p>${escapeHtml(t('Ό,τι τελειώνει (ποσότητα 0) ή λήγει στο απόθεμα μπαίνει μόνο του στη λίστα, με την ένδειξη «αυτόματα».'))}</p>
      <label class="check-row big-check"><input type="checkbox" id="auto-list-toggle" ${autoListOn() ? 'checked' : ''}> <span>${escapeHtml(t('Ενεργή'))}</span></label></section>
    <section class="panel settings-card" id="receipt-stock-card"><span class="stat-icon">🧾</span><h2>${escapeHtml(t('Απόδειξη στην αποθήκη'))}</h2><p>${escapeHtml(t('Μετά την αποθήκευση μιας απόδειξης με είδη, σε ρωτάει αν θέλεις να μπουν στην αποθήκη σου.'))}</p>
      <label class="check-row big-check"><input type="checkbox" id="receipt-stock-toggle" ${readReceiptStockPrompt() ? 'checked' : ''}> <span>${escapeHtml(t('Ερώτηση μετά από απόδειξη'))}</span></label></section>
    <section class="panel settings-card"><span class="stat-icon blue">↗</span><h2>Αντίγραφο ασφαλείας</h2><p>Αποθήκευσε όλα τα δεδομένα σου (απόθεμα, λίστες, έξοδα) σε ένα αρχείο, ή φέρε τα πίσω από ένα αρχείο. Με κωδικό, το αρχείο κρυπτογραφείται και δεν διαβάζεται χωρίς αυτόν.</p>${lastBackupLine()}${persistLine()}<div class="settings-actions" id="backup-actions"><button class="button button-primary" type="button" data-action="export-backup">⬇ Εξαγωγή αντιγράφου</button><button class="button button-quiet" type="button" data-action="import-backup">⬆ Εισαγωγή αντιγράφου</button></div>${driveSection()}</section>
    <section class="panel settings-card" id="csv-export-card"><span class="stat-icon">📊</span><h2>${escapeHtml(t('Εξαγωγή εξόδων (Excel)'))}</h2><p>${escapeHtml(t('Κατέβασε τα έξοδά σου σε αρχείο που ανοίγει στο Excel ή το δίνεις σε κάποιο AI. Μένει στη συσκευή σου, δεν ανεβαίνει πουθενά.'))}</p><div class="settings-actions"><button class="button button-quiet" type="button" data-action="export-expenses" id="settings-export-csv">${escapeHtml(t('📊 Εξαγωγή εξόδων (Excel)'))}</button></div></section>
    <section class="panel settings-card" id="about"><span class="stat-icon">ℹ️</span><h2>${escapeHtml(t('Σχετικά'))}</h2>
      <h3 class="settings-sub">${escapeHtml(t('Ποιοι είμαστε'))}</h3>
      <p>${escapeHtml(t('Η Σπιτοθήκη φτιάχνεται από την Oikos Labs.'))}</p>
      <p class="field-hint" id="about-trust">${escapeHtml(t('Δωρεάν, χωρίς διαφημίσεις, δουλεύει και χωρίς λογαριασμό. Δεν πουλάμε δεδομένα.'))}</p>
      <aside class="we-dont-box" id="we-dont-box">
        <h3 class="settings-sub">${escapeHtml(t('Τι δεν μαζεύουμε'))}</h3>
        <ul class="we-dont-list">
          <li>${escapeHtml(t('Χωρίς διαφημίσεις'))}</li>
          <li>${escapeHtml(t('Δεν πουλάμε δεδομένα'))}</li>
          <li>${escapeHtml(t('Τα στοιχεία του σπιτιού σου τα βλέπουν μόνο τα μέλη του σπιτιού'))}</li>
          <li>${escapeHtml(t('Ανώνυμες μετρήσεις χωρίς cookies'))}</li>
          <li>${escapeHtml(t('Μπορείς να τα σβήσεις όλα όποτε θες'))}</li>
        </ul>
        <p class="we-dont-link"><a href="./privacy.html" target="_blank" rel="noopener">${escapeHtml(t('Πλήρης πολιτική απορρήτου'))}</a></p>
      </aside>
      <p class="about-contact"><a href="mailto:oikoslabs.apps@gmail.com" data-no-i18n>oikoslabs.apps@gmail.com</a> · <a href="./privacy.html" target="_blank" rel="noopener">${escapeHtml(t('Πολιτική απορρήτου'))}</a> · <a href="https://oikoslabs.github.io" target="_blank" rel="noopener" data-link="oikoslabs-site">${escapeHtml(t('Ιστότοπος Oikos Labs'))}</a></p>
      <p class="ios-install-settings"><button class="text-button" type="button" data-action="ios-install-reshow" id="settings-ios-install">${escapeHtml(t(IOS_INSTALL_SETTINGS))}</button></p>
      <p>${escapeHtml(t('Ακολούθησε τη Σπιτοθήκη για νέα και tips.'))}</p>
      <div class="settings-actions" id="about-links"><a class="button button-quiet" data-link="facebook-about" href="https://www.facebook.com/people/SpitoThiki/61596458362898/" target="_blank" rel="noopener">Facebook</a><a class="button button-quiet" data-link="telegram-about" href="https://t.me/spitothiki" target="_blank" rel="noopener">Telegram</a><a class="button button-quiet" data-link="tiktok-about" href="https://www.tiktok.com/@spitothikiapp" target="_blank" rel="noopener">TikTok</a></div></section></div>
    <details class="panel collapsible settings-more" id="settings-advanced" ${openAttr('settings-advanced')}><summary><h2>Για προχωρημένους</h2><span class="field-hint">Ρύθμιση αποδείξεων, δοκιμαστικά δεδομένα, διαγραφή όλων</span></summary>
    <div class="settings-grid">
    ${renderReceiptSettingsCard()}
    <section class="panel settings-card"><span class="stat-icon amber">✨</span><h2>Δοκιμαστικά δεδομένα</h2><p>Γέμισε την εφαρμογή με ενδεικτικά προϊόντα για να δεις πώς λειτουργεί.</p>${storageMode(protectOpts()) === 'local' ? `<p class="field-hint" id="demo-protect-hint">📱 ${escapeHtml(t('Τα δεδομένα σου είναι μόνο σε αυτό το κινητό.'))} ${escapeHtml(t(PROTECT_LINE))}</p>` : ''}<div class="settings-actions"><button class="button button-quiet" type="button" data-action="load-demo">Φόρτωση παραδειγμάτων</button></div></section>
    <section class="panel settings-card danger-zone"><span class="stat-icon" style="background:var(--red-soft)">⌫</span><h2>Καθαρισμός δεδομένων</h2><p>Διέγραψε όλα τα δεδομένα (απόθεμα, λίστες, έξοδα) από αυτή τη συσκευή.</p><div class="settings-actions"><button class="button button-danger" type="button" data-action="clear-data">Διαγραφή όλων</button></div></section></div></details>`;
}

// Let the browser paint the tap's feedback before running heavy work (keeps INP low on slow phones).
function afterPaint(fn) {
  // scheduler.yield when available, then a double rAF + timeout: a single rAF+timeout can run before the paint on mobile Chrome (INP).
  const paint = () => new Promise((resolve) => {
    const run = () => setTimeout(() => resolve(fn?.()), 0);
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => requestAnimationFrame(run));
    else run();
  });
  return globalThis.scheduler?.yield ? scheduler.yield().then(paint) : paint();
}
function pressFeedback(el) { el.classList.add('is-pressed'); setTimeout(() => el.classList.remove('is-pressed'), 400); }

function renderApp() {
  setProductTypes(state.productTypes);
  setActiveNavigation();
  renderNavCounts();
  if (activeView === 'overview') viewRoot.innerHTML = renderOverview();
  else if (activeView === 'pantry') viewRoot.innerHTML = renderPantry();
  else if (activeView === 'shopping') viewRoot.innerHTML = renderShopping();
  else if (activeView === 'insights') viewRoot.innerHTML = renderInsights();
  else if (activeView === 'receipts') viewRoot.innerHTML = renderReceipts();
  else if (activeView === 'bills') viewRoot.innerHTML = renderBills();
  else if (activeView === 'transport') viewRoot.innerHTML = renderTransport();
  else if (activeView === 'extras') viewRoot.innerHTML = renderExtras();
  else if (activeView === 'chores') viewRoot.innerHTML = renderChores();
  else if (activeView === 'calendar') viewRoot.innerHTML = renderCalendar();
  else if (activeView === 'cart') viewRoot.innerHTML = renderCart();
  else if (activeView === 'cook') { viewRoot.innerHTML = renderCook(); loadOnlineRecipes(); }
  else if (activeView === 'guide') viewRoot.innerHTML = renderGuide();
  else viewRoot.innerHTML = renderSettings();
  if (activeView === 'pantry') renderPantryList();
  if (firstHint && firstHint.view === activeView) viewRoot.insertAdjacentHTML('afterbegin', '<p class="first-hint" id="first-hint" role="status"><span aria-hidden="true">💡</span> ' + escapeHtml(t(firstHint.text)) + '</p>');
  translateDom(viewRoot);
  applyListSearch(viewRoot);
}

function navigate(view) {
  if (firstHint && firstHint.view !== view) firstHint = null;
  if (!VIEWS.includes(view)) return;
  if (view !== activeView) for (const key of Object.keys(listQueries)) delete listQueries[key];
  activeView = view;
  if (location.hash !== `#${view}`) history.replaceState(null, '', `#${view}`);
  pantryQuery = view === 'pantry' ? pantryQuery : '';
  if (view !== 'pantry') pantryStatus = '';
  renderApp();
  viewRoot.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openItemDialog(id = '') {
  itemForm.reset();
  document.querySelector('#form-error').hidden = true;
  const existing = state.items.find((item) => item.id === id);
  itemForm.elements.id.value = existing?.id || '';
  itemForm.elements.name.value = existing?.name || '';
  fillTypeSelect(itemForm.elements.category, existing?.category || 'Άλλο');
  itemForm.elements.location.value = existing?.location || '';
  itemForm.elements.quantity.value = existing?.quantity ?? 1;
  itemForm.elements.unit.value = normalizeUnit(existing?.unit);
  updateNameCounter();
  updateExpiryWarning();
  itemForm.elements.minimum.value = existing?.minimum ?? 0;
  itemForm.elements.expiry.value = existing?.expiry || '';
  itemForm.elements.barcode.value = existing?.barcode || '';
  document.querySelector('#barcode-status').textContent = '';
  document.querySelector('#dialog-title').textContent = t(existing ? 'Επεξεργασία προϊόντος' : 'Νέο προϊόν');
  setFirstHint('#item-first-hint', '');
  itemDialog.showModal();
  requestAnimationFrame(() => document.querySelector('#item-name').focus());
}

function updateNameCounter() {
  const input = document.querySelector('#item-name');
  document.querySelector('#item-name-count').textContent = `${input.value.length}/${input.maxLength}`;
}

function updateExpiryWarning() {
  const warning = document.querySelector('#expiry-warning');
  warning.textContent = t(expiryWarning(itemForm.elements.expiry.value, localDateKey()));
  warning.hidden = !warning.textContent;
}

async function shareShoppingList() {
  const text = shoppingListText(state.shopping).split('\n').map((line, i) => i === 0 ? t(line) : line.replace(/( — [\d.,]+ )(\S+)/, (m, pre, unit) => `${pre}${t(unit)}`)).join('\n');
  if (!text) { showToast('Η λίστα δεν έχει εκκρεμή προϊόντα.'); return; }
  if (navigator.share) {
    try { await navigator.share({ title: t('Λίστα αγορών'), text }); return; }
    catch (error) { if (error?.name === 'AbortError') return; }
  }
  const dialog = document.querySelector('#share-dialog');
  document.querySelector('#share-text').value = text;
  document.querySelector('#share-whatsapp').href = `https://wa.me/?text=${encodeURIComponent(text)}`;
  document.querySelector('#share-viber').href = `viber://forward?text=${encodeURIComponent(text)}`;
  dialog.showModal();
}

async function copyShareText() {
  const field = document.querySelector('#share-text');
  try { await navigator.clipboard.writeText(field.value); }
  catch { field.select(); document.execCommand('copy'); }
  showToast('Η λίστα αντιγράφηκε.');
}

let stopScanner = null;
let scanAbort = null;
let sync = null;
let syncStatus = { state: firebaseConfig ? 'loading' : 'disabled' };

const AUTH_ERRORS = {
  'auth/invalid-credential': 'Λάθος email ή κωδικός.', 'auth/wrong-password': 'Λάθος email ή κωδικός.', 'auth/user-not-found': 'Λάθος email ή κωδικός.',
  'auth/email-already-in-use': 'Υπάρχει ήδη λογαριασμός με αυτό το email.', 'auth/weak-password': 'Ο κωδικός θέλει τουλάχιστον 6 χαρακτήρες.',
  'auth/invalid-email': 'Το email δεν είναι σωστό.', 'auth/popup-closed-by-user': 'Η σύνδεση ακυρώθηκε.', 'auth/unauthorized-domain': 'Το domain δεν έχει εγκριθεί στο Firebase (Authorized domains).',
  'auth/operation-not-allowed': 'Αυτός ο τρόπος σύνδεσης δεν έχει ενεργοποιηθεί στο Firebase.', 'auth/network-request-failed': 'Χωρίς σύνδεση στο internet.',
  'permission-denied': 'Δεν επιτρέπεται (έλεγξε τον κωδικό πρόσκλησης ή τους κανόνες του Firestore).', 'not-found': 'Δεν βρέθηκε το νοικοκυριό.',
  'resource-exhausted': 'Ο συγχρονισμός έφτασε το ημερήσιο όριο. Τα δεδομένα σου μένουν στη συσκευή και θα συγχρονιστούν αργότερα.',
  'unavailable': 'Ο συγχρονισμός δεν είναι διαθέσιμος τώρα. Τα δεδομένα σου μένουν στη συσκευή.', 'deadline-exceeded': 'Ο συγχρονισμός άργησε να απαντήσει. Θα ξαναδοκιμάσει μόνος του.',
  'auth/too-many-requests': 'Πολλές προσπάθειες. Περίμενε λίγο και δοκίμασε ξανά.', 'auth/quota-exceeded': 'Η σύνδεση έφτασε το όριο για σήμερα. Δοκίμασε αργότερα: η εφαρμογή δουλεύει κανονικά και χωρίς σύνδεση.',
  'auth/disposable-email': DISPOSABLE_EMAIL_MSG
};
const authMessage = (error) => t(AUTH_ERRORS[error?.code] || error?.message || 'Κάτι πήγε στραβά.');

async function startSync() {
  if (!firebaseConfig) return;
  try {
    const { createFirebaseSync } = await import('./sync-firebase.js');
    sync = await createFirebaseSync({
      config: firebaseConfig,
      getState: () => state,
      setState: (next) => {
        state = next; try { saveState(state); } catch {}
        // v1.9.22: a sync update must not take the note being typed (text is in noteDraft; keep focus and caret).
        const typing = document.activeElement?.id === 'row-note-input' ? document.activeElement.selectionStart : null;
        renderApp();
        if (typing !== null) { const input = document.querySelector('#row-note-input'); if (input) { input.focus(); input.setSelectionRange(typing, typing); } }
      },
      onNewHousehold: () => { sourceSignup(); },
      onRemote: (docs, before, me) => { if (notifySettings().listNotify) listNotices.push(shoppingChanges(before?.shopping || [], docs, me)); },
      onStatus: (status) => { noteSignin(status); syncStatus = status; void refreshOwnerTestFlag(status); if (status.user) requestPersistentStorage(); ensureMyName(); if (activeView === 'settings' || activeView === 'overview' || activeView === 'insights') renderApp(); maybeProtectSheet(); maybeWelcome(); takeSharedReceipt(); }
    });
  } catch {
    syncStatus = { state: 'error', message: navigator.onLine === false ? 'Χωρίς σύνδεση: ο συγχρονισμός θα ξεκινήσει όταν επιστρέψει το internet.' : 'Δεν φόρτωσε το Firebase.' };
    if (activeView === 'settings') renderApp();
    takeSharedReceipt();
  }
}

function renderSyncCard() {
  const status = syncStatus;
  const head = '<section class="panel settings-card sync-card" id="sync-card"><span class="stat-icon blue">⇅</span><h2>Συγχρονισμός συσκευών</h2>';
  if (status.state === 'disabled') {
    return `${head}<p>Ανενεργός. Για να μοιράζεσαι το απόθεμα και τη λίστα με άλλες συσκευές ή μέλη του σπιτιού, χρειάζεται ρύθμιση Firebase στο <code>src/firebase-config.js</code>.</p><p class="field-hint">Μέχρι τότε όλα μένουν μόνο σε αυτή τη συσκευή. Μπορείς να μεταφέρεις δεδομένα με το αντίγραφο ασφαλείας.</p></section>`;
  }
  if (status.state === 'loading' || status.state === 'connecting') return `${head}<p id="sync-status">Σύνδεση…</p></section>`;
  if (status.state === 'signed-out' || (status.state === 'error' && !status.user)) {
    return `${head}<p>Συνδέσου για να έχεις τα ίδια δεδομένα σε όλες τις συσκευές σου και για να τα μοιράζεσαι με τα μέλη του σπιτιού σου. Τα δεδομένα αυτής της συσκευής θα ενωθούν με όσα έχεις ήδη.</p>
      ${status.message ? `<p class="form-error" id="sync-status">${escapeHtml(t(AUTH_ERRORS[status.message] || status.message))}</p>` : '<p class="field-hint" id="sync-status">Αποσυνδεδεμένος</p>'}
      ${(authProviders.includes('google') || authProviders.includes('password')) ? `<label class="check-row" for="marketing-optin"><input type="checkbox" id="marketing-optin" name="marketingOptIn" ${(authProviders.includes('password') ? 'form="sync-email-form" ' : '')}><span>${escapeHtml(t(MARKETING_LABEL))}</span></label><p class="field-hint">${escapeHtml(t(MARKETING_HINT))}</p>` : ''}
      ${authProviders.includes('google') ? '<div class="settings-actions"><button class="button button-primary" type="button" data-action="sync-google">Σύνδεση με Google</button></div>' : ''}
      ${authProviders.includes('password') ? `<form id="sync-email-form" class="sync-email-form" novalidate><input class="field-input" name="email" type="email" autocomplete="email" placeholder="Email" aria-label="Email" required><input class="field-input" name="password" type="password" autocomplete="current-password" placeholder="Κωδικός" aria-label="Κωδικός" minlength="6" required>
        <div class="settings-actions"><button class="button button-quiet" type="submit" name="mode" value="signin">Σύνδεση</button><button class="button button-quiet" type="submit" name="mode" value="signup">Νέος λογαριασμός</button><button class="text-button" type="submit" name="mode" value="reset">Ξέχασα τον κωδικό</button></div></form>` : ''}
      <div class="settings-actions"><button class="button button-quiet" type="button" data-action="sync-invite" id="sync-invite-signed-out">＋ Πρόσκληση μέλους</button></div>${renderInviteSettings()}</section>`;
  }
  const who = status.user?.email || status.user?.name || 'Συνδεδεμένος';
  const shared = status.householdId && status.user && status.householdId !== status.user.uid;
  const line = status.state === 'error' ? `<p class="form-error" id="sync-status">${escapeHtml(t(AUTH_ERRORS[status.message] || status.message || 'Σφάλμα συγχρονισμού'))}</p>`
    : `<p class="field-hint" id="sync-status">${status.offline ? 'Εκτός σύνδεσης: οι αλλαγές θα σταλούν μόλις επιστρέψει το internet.' : 'Συγχρονισμένο ✓'}</p>`;
  return `${head}<p>Συνδεδεμένος ως <strong>${escapeHtml(who)}</strong>${shared ? ` · ${escapeHtml(t('μέλος κοινού σπιτιού'))}` : ''}.</p>${line}${renderSyncCounts()}
    <h3 class="settings-sub">Κοινό σπίτι</h3>
    <p>Όσοι είναι στο ίδιο σπίτι βλέπουν και αλλάζουν τα ίδια: απόθεμα, λίστα αγορών, λογαριασμούς και έξοδα. Ό,τι αλλάζει ο ένας, το βλέπει ο άλλος σε λίγα δευτερόλεπτα.</p>
    ${Array.isArray(status.members) && status.members.length ? `<p class="field-hint" id="sync-members">${escapeHtml(t('Μέλη σε αυτό το σπίτι: {n}', { n: status.members.length }))}</p>` : ''}
    <div class="settings-actions"><button class="button button-quiet" type="button" data-action="sync-invite">＋ Πρόσκληση μέλους</button>${shared ? '<button class="button button-quiet" type="button" data-action="sync-leave">Αποχώρηση από το κοινό σπίτι</button>' : ''}<button class="button button-quiet" type="button" data-action="sync-signout">Αποσύνδεση</button></div>
    ${renderInviteSettings()}
    <form id="sync-join-form" class="sync-join-form" novalidate><label class="field-label" for="sync-invite-code">Σου έδωσαν κωδικό πρόσκλησης; Γράψ' τον εδώ για να μπεις στο σπίτι τους.</label><input class="field-input" id="sync-invite-code" name="invite" placeholder="Κωδικός πρόσκλησης" autocomplete="off"><button class="button button-quiet" type="submit">Μπες στο σπίτι</button></form>
    <p class="field-hint">Όταν μπαίνεις σε άλλο σπίτι, τα προϊόντα αυτής της συσκευής προστίθενται στο κοινό απόθεμα.</p>
    <details class="relative-help" id="relative-help"><summary>Θέλεις να φροντίζεις την εφαρμογή για έναν δικό σου άνθρωπο (π.χ. γονιό);</summary>
      <ol>
        <li>Στο δικό του κινητό: άνοιξε τη Σπιτοθήκη, πάτα «Σύνδεση» και σύνδεσέ τον με το δικό του Google ή email.</li>
        <li>Στο δικό του κινητό: πάτα «＋ Πρόσκληση μέλους». Εμφανίζεται ένας κωδικός και αντιγράφεται.</li>
        <li>Στο δικό σου κινητό: γράψε αυτόν τον κωδικό στο «Μπες στο σπίτι».</li>
        <li>Τώρα βλέπετε και οι δύο τα ίδια. Μπορείς από το δικό σου κινητό να του βάζεις λογαριασμούς, λίστα αγορών και ημερομηνίες λήξης, κι εκείνος τα βλέπει αμέσως.</li>
      </ol>
      <p class="field-hint">Όσο είσαι μέσα στο σπίτι του, βλέπεις τα δικά του δεδομένα. Για να γυρίσεις στα δικά σου, πάτα «Αποχώρηση από το κοινό σπίτι».</p>
    </details>
    <h3 class="settings-sub">${escapeHtml(t('Νέα για τη Σπιτοθήκη'))}</h3>
    <label class="check-row" for="marketing-optin-settings"><input type="checkbox" id="marketing-optin-settings" ${status.marketingOptIn ? 'checked' : ''}><span>${escapeHtml(t(MARKETING_LABEL))}</span></label>
    <p class="field-hint">${escapeHtml(t(MARKETING_HINT))}</p>
    <details class="relative-help account-delete" id="account-delete"><summary>Διαγραφή λογαριασμού</summary>
      <p>Σβήνει οριστικά τον λογαριασμό σου (email και σύνδεση) και τα δεδομένα σου στον συγχρονισμό. Αν μένεις μόνος στο σπίτι σου, σβήνονται όλα του. Αν έχουν μπει κι άλλοι, το σπίτι και τα κοινά δεδομένα περνούν στο επόμενο μέλος. Σβήνονται και τα δεδομένα αυτής της συσκευής. Δεν αναιρείται.</p>
      <form id="account-delete-form" class="sync-join-form" novalidate><label class="field-label" for="account-delete-word">Για επιβεβαίωση, γράψε ΔΙΑΓΡΑΦΗ</label><input class="field-input" id="account-delete-word" name="word" autocomplete="off" autocapitalize="characters" placeholder="ΔΙΑΓΡΑΦΗ"><button class="button button-danger" type="submit">Διαγραφή λογαριασμού</button></form>
    </details></section>`;
}

// v1.9.4: delete the account, then everything on this device, then reload.
async function deleteAccountNow() {
  showToast('Διαγραφή λογαριασμού…');
  try { await sync.deleteAccount(); }
  catch (error) {
    if (error?.code === 'auth/requires-recent-login') {
      try { await sync.signOut(); } catch {}
      showConfirm('Για την ασφάλειά σου, συνδέσου ξανά και μετά πάτα πάλι «Διαγραφή λογαριασμού».', null, 'Χρειάζεται νέα σύνδεση');
      return;
    }
    showToast(authMessage(error)); return;
  }
  try { stopPush(); } catch {}
  try { forgetToken(); } catch {}
  try { Object.keys(localStorage).filter((k) => k.startsWith('spitothiki')).forEach((k) => localStorage.removeItem(k)); } catch {}
  try { sessionStorage.setItem('spitothiki:account-deleted', '1'); } catch {}
  location.reload();
}
try { if (sessionStorage.getItem('spitothiki:account-deleted')) { sessionStorage.removeItem('spitothiki:account-deleted'); setTimeout(() => showToast('Ο λογαριασμός σου και τα δεδομένα σου διαγράφηκαν.'), 800); } } catch {}

// v1.9.46: what is still waiting to be uploaded / what the server refused, and the manual check.
let syncCheckBusy = false;
function renderSyncCounts() {
  const pending = sync?.pending?.() || 0;
  const failed = sync?.failed?.() || 0;
  const rows = [];
  if (pending) rows.push(`<p class="field-hint" id="sync-pending">⏳ ${escapeHtml(t(pending === 1 ? '1 αλλαγή σε αναμονή για αποστολή' : '{n} αλλαγές σε αναμονή για αποστολή', { n: pending }))}</p>`);
  if (failed) rows.push(`<p class="form-error" id="sync-failed">⚠️ ${escapeHtml(t(failed === 1 ? '1 αλλαγή δεν ανέβηκε. Πάτα «Έλεγχος & αποστολή όσων λείπουν».' : '{n} αλλαγές δεν ανέβηκαν. Πάτα «Έλεγχος & αποστολή όσων λείπουν».', { n: failed }))}</p>`);
  return `${rows.join('')}<div class="settings-actions"><button class="button button-quiet" type="button" data-action="sync-check" id="sync-check"${syncCheckBusy ? ' disabled' : ''}>${escapeHtml(t(syncCheckBusy ? '🔄 Έλεγχος…' : '🔄 Έλεγχος & αποστολή όσων λείπουν'))}</button></div>
    <p class="field-hint">${escapeHtml(t('Αν μια συσκευή δείχνει κάτι που δεν βλέπεις στην άλλη, πάτα το σε εκείνη που το έχει: ανεβάζει ό,τι λείπει από τον λογαριασμό. Δεν σβήνει τίποτα.'))}</p>`;
}
function syncCheckMessage(r) {
  if (r.waiting) return t('Στάλθηκαν. Περιμένουν επιβεβαίωση από τον server, θα ολοκληρωθεί μόλις υπάρχει internet.');
  if (r.failed) return t('Ανέβηκαν {sent}. {failed} δεν ανέβηκαν, δοκίμασε ξανά αργότερα.', { sent: Math.max(0, r.missing - r.failed - r.pending), failed: r.failed });
  if (r.pending) return t('Στάλθηκαν {n}. Μερικές περιμένουν ακόμα, θα ξαναδοκιμάσει μόνο του.', { n: r.missing });
  if (!r.missing) return t('Όλα είναι ήδη στον λογαριασμό ✓');
  return t(r.missing === 1 ? 'Ανέβηκε 1 εγγραφή που έλειπε ✓' : 'Ανέβηκαν {n} εγγραφές που έλειπαν ✓', { n: r.missing });
}
async function runSyncCheck() {
  if (syncCheckBusy || !sync?.checkMissing) return;
  syncCheckBusy = true; if (activeView === 'settings') renderApp();
  try { showToast(syncCheckMessage(await sync.checkMissing())); }
  catch (error) { showToast(error?.code === 'not-ready' ? t('Ο συγχρονισμός δεν έχει συνδεθεί ακόμα. Δοκίμασε σε λίγο.') : authMessage(error)); }
  finally { syncCheckBusy = false; if (activeView === 'settings') renderApp(); }
}

async function syncAction(fn, success) {
  try { const result = await fn(); if (success) showToast(typeof success === 'function' ? success(result) : success); }
  catch (error) { showToast(authMessage(error)); }
}

function codeInfo(code, store = activeStore()) {
  const memoryUnit = (id) => (state.prices || []).filter((p) => p.barcode === id).sort((a, b) => (Number(b.storeId === store?.id) - Number(a.storeId === store?.id)) || String(b.date).localeCompare(String(a.date)))[0]?.unit || '';
  return interpretCode(code, { vmMode: (prefix) => store?.vm?.[prefix] || 'auto', memoryUnit });
}
const kgText = (kg) => kg.toLocaleString(locale(), { maximumFractionDigits: 3 });

async function fillFromBarcode(code) {
  const status = document.querySelector('#barcode-status');
  const info = codeInfo(code);
  const barcode = info.barcode;
  const gs1Note = [];
  if (info.kind === 'gs1') {
    const date = info.expiry || info.bestBefore;
    if (date && !itemForm.elements.expiry.value) { itemForm.elements.expiry.value = date; gs1Note.push(t('Λήξη από τον κωδικό: {date}', { date: formatDate(date) })); }
    if (info.batch) gs1Note.push(t('Παρτίδα {batch}', { batch: info.batch }));
  }
  if (info.weightKg) gs1Note.push(t('Βάρος {kg} κιλά', { kg: kgText(info.weightKg) }));
  const withNote = (text) => [text, ...gs1Note].filter(Boolean).join(' · ');
  itemForm.elements.barcode.value = barcode || String(code || '');
  if (!barcode) { status.textContent = t('Ο κωδικός δεν είναι έγκυρος barcode.'); return; }
  const editingId = itemForm.elements.id.value;
  const known = state.items.find((item) => item.barcode === barcode && item.id !== editingId);
  if (known) {
    itemForm.elements.name.value = itemForm.elements.name.value || known.name;
    itemForm.elements.category.value = known.category ? validType(known.category) : itemForm.elements.category.value;
    updateNameCounter();
    status.textContent = withNote(t('Υπάρχει ήδη στο απόθεμα ως «{name}».', { name: known.name }));
    return;
  }
  if (info.kind === 'vm') { status.textContent = withNote(t('Ζυγιζόμενο προϊόν καταστήματος (κωδικός {plu}). Γράψε το όνομα.', { plu: info.plu })); return; }
  status.textContent = t('Αναζήτηση στο Open Food Facts…');
  try {
    const product = await lookupBarcode(barcode);
    if (!product) { status.textContent = withNote(t('Δεν βρέθηκε το προϊόν. Γράψε το όνομα και θα το θυμάμαι για αυτόν τον barcode.')); return; }
    if (!itemForm.elements.name.value.trim() || !editingId) itemForm.elements.name.value = product.name;
    if (product.category) itemForm.elements.category.value = product.category;
    updateNameCounter();
    status.textContent = withNote(t('Βρέθηκε: {name}. Έλεγξε τα στοιχεία πριν την αποθήκευση.', { name: product.name }));
  } catch (error) {
    status.textContent = t(navigator.onLine === false ? 'Χωρίς σύνδεση: η αναζήτηση δεν είναι διαθέσιμη.' : t(error.message || 'Η αναζήτηση απέτυχε.'));
  }
}

// v1.9.39: anonymous scan timing for the one count per scan: camera time to the first accepted read, and whether
// the flashlight was on. Kept in memory only for the next report (no ids, never stored).
let scanTiming = null;
const nowMs = () => (globalThis.performance?.now ? performance.now() : Date.now());
function takeScanTiming() {
  const timing = scanTiming && nowMs() - scanTiming.readAt < 10000 ? scanTiming : null;
  scanTiming = null;
  return timing ? { cam: timing.cam, ms: Math.round(nowMs() - timing.start), torch: timing.torch } : {};
}
const TORCH_HINT_MS = 3000;
const TILL_SKIP_HINT = 'Αυτός είναι ο barcode του ταμείου και δεν έχει τα είδη. Στόχευσε το QR της απόδειξης (συνήθως κάτω δεξιά).';
const IDLE_FAR_HINT_FILE = 'Δεν το πιάνει ακόμα; Απομάκρυνε λίγο το κινητό (15–20 εκ.) ώστε να χωράει όλη η απόδειξη και να εστιάσει η κάμερα, ή πάτα «📎 Από φωτογραφία ή PDF». Συνεχίζω να ψάχνω…';
const IDLE_ASSIST_TRIES = 3;
const IDLE_ASSIST_GAP_MS = 2500;

// SW v170 (ships in 1.9.50): receipt/«all» idle help that never ends the live scan.
// v1.9.48 snapshotted ONE live frame after 5 s, closed the camera and sent the frame to the photo OCR. Held close,
// that frame is out of focus or the bars overflow it, so the OCR failed, the scan was rejected and counted as a
// failed photo scan, although moving the phone back a little would have read it a second later.
// Now the camera keeps scanning; in the background a few frames are tried as still images (barcode/QR, and one
// quiet OCR pass for the printed toll digits / toll text). Only a hit closes the scanner; a miss is never shown as
// an error and never counted. The user gets the «hold it further away» hint and the photo/PDF button.
async function idleScanAssist({ dialog, status, qr, signal, onFound }) {
  const alive = () => dialog.open && !signal.aborted;
  if (!alive()) return;
  if (qr !== true && qr !== 'all') { status.textContent = t('Δεν το πιάνει; Κράτα το κινητό λίγο πιο μακριά (15–20 εκ.) και με καλό φως.'); return; }
  document.querySelector('#scan-file-row').hidden = false;
  status.textContent = t(IDLE_FAR_HINT_FILE);
  const video = document.querySelector('#scan-video');
  for (let i = 0; i < IDLE_ASSIST_TRIES && alive(); i += 1) {
    const file = await captureVideoFrame(video).catch(() => null);
    if (!alive()) return;
    if (file) {
      const codes = await decodeImageCodes(file, { mode: scanMode(qr), timeBudgetMs: 2500 }).catch(() => []);
      if (!alive()) return;
      const code = codes.find((c) => parseTollBarcode(c) || isUrlCode(c) || routeCode(c).route === 'bill');
      if (code) { onFound({ code }); return; }
      if (i === 0) {
        try {
          const { ocrReceipt, photoError } = await import('./receipt-photo.js').catch((error) => { throw Object.assign(new Error(error?.message || 'Η αναγνώριση απέτυχε.'), { code: 'ocr_load' }); });
          const result = await ocrReceipt(file, { recognizeImpl: window.__spitoOcrMock, angles: [0] });
          if (!alive()) return;
          const toll = parseTollText(result?.text);
          if (toll) { onFound({ toll }); return; }
        } catch {}
      }
    }
    await new Promise((resolve) => setTimeout(resolve, IDLE_ASSIST_GAP_MS));
  }
}

async function openScanner({ onCode = fillFromBarcode, qr = false, confident = null } = {}) {
  const dialog = document.querySelector('#scan-dialog');
  const status = document.querySelector('#scan-status');
  status.textContent = t('Ανοίγει η κάμερα…');
  document.querySelector('#scan-file-row').hidden = qr !== 'all';
  document.querySelector('#scan-title').textContent = t(qr === 'all' ? 'Σκάναρε οτιδήποτε' : qr === 'any' ? 'Σάρωση κωδικού λογαριασμού' : qr ? 'Σάρωση QR απόδειξης' : 'Σάρωση προϊόντος');
  const torch = document.querySelector('#scan-torch');
  torch.hidden = true; torch.setAttribute('aria-pressed', 'false'); torch.textContent = t('🔦 Φακός'); torch.classList.remove('scan-torch-suggest');
  const torchHint = document.querySelector('#scan-torch-hint');
  if (torchHint) torchHint.hidden = true;
  scanAbort?.abort();
  const ac = new AbortController();
  scanAbort = ac;
  const scanStart = nowMs();
  scanTiming = null;
  let torchHintTimer = 0;
  ac.signal.addEventListener('abort', () => clearTimeout(torchHintTimer), { once: true });
  // Start getUserMedia in the same turn as the tap (keeps the user gesture) and as showModal, so the dialog can paint while the camera opens.
  let streamPromise;
  try { streamPromise = adoptCamera(requestCamera(), ac.signal); }
  catch (error) { streamPromise = Promise.reject(error); }
  dialog.showModal();
  await afterPaint(); // let the dialog paint before detector setup (INP)
  if (!dialog.open) ac.abort();
  try {
    const markRead = () => {
      clearTimeout(torchHintTimer);
      scanTiming = { start: scanStart, readAt: nowMs(), cam: Math.round(nowMs() - scanStart), torch: torch.getAttribute('aria-pressed') === 'true' ? 1 : 0 };
    };
    // Every scanner mode: a valid toll Code128 goes to Μετακινήσεις, including «📷 Σάρωση»
    // and the pantry/cart product scanner (not only receipt mode / handleScanned).
    const routeRead = (code) => {
      const toll = parseTollBarcode(code);
      if (toll) { tollToTransport(toll); return; }
      if (routeCode(code).route === 'bill') { navigate('bills'); openBillDialog(); applyBillCode(code); return; }
      onCode(code);
    };
    // A hit from the idle helper (a still frame): stop the camera, then route it like a live read.
    const onAssistFound = ({ code, toll }) => {
      if (!dialog.open || ac.signal.aborted) return;
      markRead();
      closeScanner();
      if (toll) { tollToTransport(toll, 'photo'); return; }
      routeRead(code);
    };
    stopScanner = await startScanner(document.querySelector('#scan-video'), (code) => {
      markRead();
      stopScanner = null;
      dialog.close();
      routeRead(code);
    }, { qr, confident, signal: ac.signal, streamPromise,
      // Receipt/«all» scans: a receipt's till barcode (date + till + transaction) is skipped so the QR can be read.
      skip: qr === true || qr === 'all' ? (v) => Boolean(parseStoreReceiptBarcode(v)) : null,
      onSkip: () => { if (dialog.open) status.textContent = t(TILL_SKIP_HINT); },
      idleMs: qr === true || qr === 'all' ? SCAN_IDLE_FALLBACK_MS : undefined,
      onIdle: () => { if (dialog.open) idleScanAssist({ dialog, status, qr, signal: ac.signal, onFound: onAssistFound }); } });
    if (ac.signal.aborted || !dialog.open) { closeScanner(); return; }
    if (stopScanner?.hasTorch) torch.hidden = false;
    // Some phones report the flashlight only a moment after the camera starts.
    else setTimeout(() => { if (dialog.open && stopScanner?.checkTorch?.()) torch.hidden = false; }, 800);
    // v1.9.39: receipts on thin, shiny paper (e.g. tolls) read at once with the flashlight on — suggest it after ~3 s.
    if (qr) torchHintTimer = setTimeout(() => {
      if (!dialog.open || ac.signal.aborted || torch.hidden || torch.getAttribute('aria-pressed') === 'true') return;
      const hint = document.querySelector('#scan-torch-hint');
      if (hint) { hint.textContent = t('🔦 Άναψε τον φακό: οι αποδείξεις σε λεπτό χαρτί (π.χ. διόδια) διαβάζονται αμέσως.'); hint.hidden = false; }
      torch.classList.add('scan-torch-suggest');
    }, TORCH_HINT_MS);
    if (dialog.open) status.textContent = t(qr === 'all' ? 'Στόχευσε QR ή barcode: απόδειξη, λογαριασμό, διόδια ή προϊόν.' : qr === 'any' ? 'Στόχευσε το QR ή τον barcode του λογαριασμού.' : qr ? 'Στόχευσε το QR της απόδειξης μέσα στο πλαίσιο, όχι την κάρτα πόντων ή το barcode του ταμείου.' : 'Στόχευσε τον barcode με την κάμερα.');
    else closeScanner();
  } catch (error) {
    if (error?.name === 'AbortError' || ac.signal.aborted) return;
    status.textContent = t(error?.name === 'NotAllowedError' ? 'Δεν δόθηκε άδεια για την κάμερα. Μπορείς να γράψεις τον barcode με το χέρι.'
      : error?.name === 'NotFoundError' ? 'Δεν βρέθηκε κάμερα. Μπορείς να γράψεις τον barcode με το χέρι.'
      : (error.message || 'Η σάρωση δεν είναι διαθέσιμη.'));
  }
}

// ---------- «Σκάναρε οτιδήποτε» ----------
function openUniversalScan() { openScanner({ qr: 'all', onCode: handleScanned, confident: (v) => routeCode(v).route !== 'unknown' }); }

function showChoice({ title, message = '', raw = '', eyebrow, choices }) {
  const dialog = document.querySelector('#choice-dialog');
  const eye = dialog?.querySelector('.eyebrow');
  if (eye) eye.textContent = t(eyebrow || 'ΣΑΡΩΣΗ');
  document.querySelector('#choice-title').textContent = t(title);
  document.querySelector('#choice-message').textContent = message;
  const pre = document.querySelector('#choice-raw'); pre.hidden = !raw; pre.textContent = raw;
  choiceHandlers = choices.map((c) => c.run);
  document.querySelector('#choice-actions').innerHTML = choices.map((c, i) => `<button class="button ${c.primary ? 'button-primary' : 'button-quiet'}" type="button" data-action="choice" data-index="${i}">${escapeHtml(t(c.label))}</button>`).join('');
  dialog.showModal();
  dialog.querySelector('[data-action="choice"]')?.focus();
}
let choiceHandlers = [];

// v1.9.35: once-each, local-only sign-in prompts. Cheap checks; dialog after paint to keep INP/CLS low.
const SIGNIN_PROMPT_COPY = {
  scans: { title: 'Συνδέσου να μη χάσεις τις αποδείξεις σου', message: 'Έχεις ήδη 3 αποδείξεις σε αυτό το κινητό. Με σύνδεση μένουν ασφαλείς αν το αλλάξεις, και τις βλέπει όλο το σπίτι.' },
  share: { title: 'Συνδέσου για να μοιραστείς τη λίστα με το σπίτι', message: 'Με σύνδεση, η λίστα, οι λογαριασμοί και το ημερολόγιο φαίνονται σε όλα τα κινητά του σπιτιού. Μπορείς και τώρα να στείλεις το κείμενο της λίστας.' },
  member: { title: 'Συνδέσου για να προσθέσεις μέλος στο σπίτι', message: 'Η πρόσκληση μέλους χρειάζεται λογαριασμό. Είναι δωρεάν, χωρίς κάρτα.' },
  entries: { title: 'Συνδέσου να μη χάσεις όσα έγραψες', message: 'Έχεις ήδη αρκετά σε αυτό το κινητό. Με σύνδεση μένουν ασφαλή αν το αλλάξεις ή το χάσεις, και τα μοιράζεσαι με το σπίτι.' }
};
function offerSigninPrompt(kind, { onLater, delay = 0, retries = 5 } = {}) {
  const storageKind = kind === 'member' ? 'share' : kind;
  const key = SIGNIN_PROMPT_KEYS[storageKind];
  if (!key || signinPromptBusy) return false;
  if (typeof navigator !== 'undefined' && navigator.webdriver && !globalThis.__spitoSigninPrompt) return false;
  const seen = promptSeen(key);
  if (!shouldShowSigninPrompt({ kind: storageKind, status: syncStatus, seen, scanCount: (state.receipts || []).length, entryCount: countEntries(state) })) return false;
  signinPromptBusy = true;
  const show = (left) => {
    if (document.querySelector('dialog[open]')) {
      if (left > 0) { setTimeout(() => show(left - 1), 2000); return; }
      signinPromptBusy = false;
      onLater?.();
      return;
    }
    if (!shouldShowSigninPrompt({ kind: storageKind, status: syncStatus, seen: promptSeen(key), scanCount: (state.receipts || []).length, entryCount: countEntries(state) })) {
      signinPromptBusy = false;
      return;
    }
    const copy = SIGNIN_PROMPT_COPY[kind] || SIGNIN_PROMPT_COPY[storageKind];
    markPromptSeen(key);
    showChoice({
      eyebrow: 'ΣΥΝΔΕΣΗ',
      title: copy.title,
      message: t(copy.message),
      choices: [
        { label: 'Σύνδεση', primary: true, run: () => { signinPromptBusy = false; goToSignin(); } },
        { label: 'Όχι τώρα', run: () => { signinPromptBusy = false; onLater?.(); } }
      ]
    });
  };
  const start = () => { afterPaint(() => show(retries)); };
  if (delay) setTimeout(start, delay);
  else start();
  return true;
}

async function addBarcodeToList(code) {
  const info = codeInfo(code);
  const known = state.items.find((item) => item.barcode === info.barcode);
  let name = known?.name || '';
  if (!name && info.barcode && info.kind !== 'vm') { try { name = (await lookupBarcode(info.barcode))?.name || ''; } catch {} }
  name ||= t('Προϊόν {code}', { code: info.barcode || code });
  state.shopping.push(createShoppingItem({ name, itemId: known?.id }));
  if (!persist()) return;
  navigate('shopping');
  showToast(t('Προστέθηκε στη λίστα: {name}', { name }));
}

// v1.8.5: «Σκάναρε οτιδήποτε» → product: say what the product is (saved item or Open Food Facts)
// before asking where it goes; if nothing is found, say so clearly (the name is typed in the next step).
let productChoiceSeq = 0;
async function showProductChoice(r) {
  const seq = ++productChoiceSeq;
  const where = t('Barcode {code}. Πού να το βάλω;', { code: r.barcode });
  const known = state.items.find((item) => item.barcode === r.barcode);
  const weighed = codeInfo(r.raw).kind === 'vm';
  const lookup = !known && !weighed;
  showChoice({ title: 'Βρέθηκε προϊόν', message: known ? `${known.name} · ${where}` : lookup ? `${t('Αναζήτηση στοιχείων…')} ${where}` : where, choices: [
    { label: 'Στο απόθεμα του σπιτιού', primary: true, run: () => { navigate('pantry'); openItemDialog(); fillFromBarcode(r.raw); } },
    { label: 'Στη λίστα αγορών', run: () => addBarcodeToList(r.raw) }
  ] });
  if (!lookup) return;
  let text;
  if (navigator.onLine === false) text = t('Χωρίς σύνδεση: η αναζήτηση δεν είναι διαθέσιμη.');
  else {
    try { text = (await lookupBarcode(r.barcode))?.name || t('Δεν βρέθηκαν στοιχεία για αυτό το προϊόν. Μπορείς να γράψεις εσύ το όνομα.'); }
    catch { text = t('Δεν βρέθηκαν στοιχεία για αυτό το προϊόν. Μπορείς να γράψεις εσύ το όνομα.'); }
  }
  if (seq !== productChoiceSeq || !document.querySelector('#choice-dialog').open) return;
  document.querySelector('#choice-message').textContent = `${text} · ${where}`;
}

function handleScanned(code) {
  const r = routeCode(code);
  if (r.route === 'receipt') { openReceiptDialog(); receiptCode(r.raw); return; }
  if (r.route === 'toll') { tollToTransport(r.toll); return; }
  if (r.route === 'store-receipt') { openReceiptDialog(); receiptCode(r.raw); return; }
  if (r.route === 'bill') { navigate('bills'); openBillDialog(); applyBillCode(r.raw); return; }
  if (r.route === 'product') { showProductChoice(r); return; }
  showChoice({ title: 'Άγνωστος κωδικός', message: t('Δεν αναγνώρισα τι είναι. Αυτό διάβασα:'), raw: r.raw.slice(0, 300), choices: [
    { label: 'Αντιγραφή', primary: true, run: async () => { try { await navigator.clipboard.writeText(r.raw); showToast('Αντιγράφηκε.'); } catch { showToast('Η αντιγραφή δεν ήταν δυνατή.'); } } },
    { label: 'Ως κωδικός πληρωμής σε νέο λογαριασμό', run: () => { navigate('bills'); openBillDialog(); document.querySelector('#bill-reference').value = r.raw.replace(/\s+/g, '').slice(0, 40); } },
    { label: 'Κλείσιμο', run: () => {} }
  ] });
}

async function handleScanFile(file) {
  if (!file) return;
  closeScanner();
  const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '');
  if (isPdf) { navigate('bills'); importBillFile(file); return; }
  showToast('Ανάγνωση εικόνας…');
  let codes = [];
  try { codes = await decodeImageCodes(file, { mode: 'all', timeBudgetMs: 6000 }); } catch {}
  if (codes.length) {
    const pick = codes.find((c) => routeCode(c).route === 'bill') || codes.find((c) => routeCode(c).route === 'toll') || codes.find(isUrlCode) || codes[0];
    handleScanned(pick);
    return;
  }
  if (!document.querySelector('#receipt-dialog')?.open) openReceiptDialog();
  loadReceiptPhoto(file);
}

// ---------- First-run setup (3 questions) ----------
const billPresetIds = () => { try { return JSON.parse(readKey(PRESETS_KEY) || '[]'); } catch { return []; } };
let onboardPicks = new Set();
let onboardMoreOpen = false;
function renderOnboard() {
  const lang = getLang(); const size = textSize();
  document.querySelector('#onboard-body').innerHTML = `<div class="dialog-heading"><div><p class="eyebrow">${escapeHtml(t('ΚΑΛΩΣ ΗΡΘΕΣ'))}</p><h2 id="onboard-title">${escapeHtml(t('Καλώς ήρθες στη Σπιτοθήκη'))}</h2><p class="onboard-sub" id="onboard-what">${escapeHtml(t('Σκανάρεις την απόδειξη και βλέπεις τι έχεις στο σπίτι, τι λήγει και πόσα ξοδεύεις. Χωρίς λογαριασμό.'))}</p></div><button class="icon-button" type="button" data-action="onboard-skip" aria-label="${escapeHtml(t('Παράλειψη'))}">×</button></div>
    <h3 class="settings-sub" id="ob-lang">${escapeHtml(t('Γλώσσα'))}</h3><div class="theme-options" role="group" aria-labelledby="ob-lang" data-no-i18n>${[['el', 'Ελληνικά'], ['en', 'English']].map(([v, l]) => `<button type="button" class="filter-chip ${lang === v ? 'is-active' : ''}" data-action="onboard-lang" data-lang="${v}" lang="${v}" aria-pressed="${lang === v}">${l}</button>`).join('')}</div>
    <details class="onboard-more" id="onboard-more" ${onboardMoreOpen ? 'open' : ''}><summary>${escapeHtml(t('Περισσότερες ρυθμίσεις (προαιρετικά)'))}</summary>
    <h3 class="settings-sub" id="ob-bills">${escapeHtml(t('Ποιους λογαριασμούς έχεις;'))}</h3><div class="theme-options onboard-bills" role="group" aria-labelledby="ob-bills">${BILL_PRESETS.map((p) => `<button type="button" class="filter-chip ${onboardPicks.has(p.id) ? 'is-active' : ''}" data-action="onboard-bill" data-id="${p.id}" aria-pressed="${onboardPicks.has(p.id)}">${p.icon} ${escapeHtml(t(p.name))}</button>`).join('')}</div>
    <h3 class="settings-sub" id="ob-size">${escapeHtml(t('Μέγεθος γραμμάτων'))}</h3><div class="theme-options size-options" role="group" aria-labelledby="ob-size">${[['normal', 'Κανονικά'], ['large', 'Μεγάλα'], ['xlarge', 'Πολύ μεγάλα']].map(([v, l]) => `<button type="button" class="filter-chip ${size === v ? 'is-active' : ''}" data-action="onboard-size" data-size="${v}" aria-pressed="${size === v}">${escapeHtml(t(l))}</button>`).join('')}</div>
    <h3 class="settings-sub" id="ob-theme">${escapeHtml(t('Θέμα'))}</h3><div class="theme-options" role="group" aria-labelledby="ob-theme">${[['auto', 'Αυτόματο'], ['light', 'Φωτεινό'], ['dark', 'Σκούρο']].map(([v, l]) => `<button type="button" class="filter-chip ${currentTheme() === v ? 'is-active' : ''}" data-action="onboard-theme" data-theme="${v}" aria-pressed="${currentTheme() === v}">${escapeHtml(t(l))}</button>`).join('')}</div>
    <p class="field-hint">${escapeHtml(t('Όλα αλλάζουν αργότερα από τις Ρυθμίσεις.'))}</p></details>
    <!-- v1.9.1: examples are offered on the starter card right after this, so a new user sees it -->
    <div class="choice-actions onboard-actions"><button class="button button-primary" type="button" data-action="onboard-done" id="onboard-done">${escapeHtml(t('Ξεκίνα'))}</button><button class="text-button" type="button" data-action="onboard-guide" id="onboard-guide">${escapeHtml(t('Διάβασε τον οδηγό'))}</button></div>`;
  document.querySelector('#onboard-more')?.addEventListener('toggle', (e) => { onboardMoreOpen = e.target.open; });
}
function openOnboard() {
  onboardPicks = new Set(billPresetIds());
  renderOnboard();
  const dialog = document.querySelector('#onboard-dialog');
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('#onboard-done')?.focus();
}
function finishOnboard(save, { demo = false, guide = false } = {}) {
  if (save) writeKey(PRESETS_KEY, JSON.stringify([...onboardPicks]));
  writeKey(ONBOARD_KEY, '1');
  document.querySelector('#onboard-dialog').close();
  // Close first and let the phone paint, then do the heavy re-render (v1.6.10: the tap used to wait for renderApp).
  afterPaint(() => {
    renderApp();
    if (demo) { loadDemoData(); return; }
    if (guide) { openGuide('start'); return; }
    if (save) showToast(onboardPicks.size ? t('Έτοιμο! Οι λογαριασμοί σου είναι στους Λογαριασμούς, για να τους προσθέσεις με ένα πάτημα.') : t('Έτοιμο!'));
    setTimeout(maybeProtectSheet, 300);
    if (!demo && !guide) setTimeout(() => maybeWelcome(), 450);
  });
}
// ---------- v1.9.58: first-use welcome question + one-tap starter items ----------
let welcomeStep = 'choose'; // 'choose' | 'starter'
let starterTarget = 'stock'; // 'stock' | 'list'
let starterTouched = 0; // how many chips were tapped since the panel opened
let welcomeSession = false; // the question is offered at most once per page load
let welcomeMoreOpen = false; // «Περισσότερες ρυθμίσεις» inside the single welcome window
let firstHint = null; // { view, text }: one line shown at the top of the screen someone was sent to
const welcomeDoneKey = () => welcomeKey(syncStatus?.user ? syncStatus.householdId : '');
const starterOpenButton = (target) => '<div class="starter-open"><button class="button button-quiet" type="button" data-action="starter-open" data-target="' + target + '">' + escapeHtml(t('Διάλεξε από συνηθισμένα προϊόντα')) + '</button></div>';
function setFirstHint(selector, text) {
  const el = document.querySelector(selector);
  if (!el) return;
  el.textContent = text ? t(text) : '';
  el.hidden = !text;
}
function renderWelcome() {
  const body = document.querySelector('#welcome-body');
  if (welcomeStep === 'starter') {
    const status = starterStatus(state);
    const key = starterTarget === 'list' ? 'list' : 'stock';
    body.innerHTML = '<div class="dialog-heading"><div><p class="eyebrow">' + escapeHtml(t('ΞΕΚΙΝΑΜΕ')) + '</p><h2 id="welcome-title">' + escapeHtml(t('Τι έχεις σπίτι;')) + '</h2><p class="onboard-sub">' + escapeHtml(t('Πάτα ό,τι έχεις ή χρειάζεσαι. Μπαίνει αμέσως.')) + '</p></div><button class="icon-button" type="button" data-action="starter-done" aria-label="' + escapeHtml(t('Τέλος')) + '">×</button></div>'
      + '<div class="theme-options starter-target" role="group" aria-label="' + escapeHtml(t('Πού να μπει;')) + '">' + [['stock', 'Στο απόθεμα'], ['list', 'Στη λίστα αγορών']].map(([v, l]) => '<button type="button" class="filter-chip ' + (starterTarget === v ? 'is-active' : '') + '" data-action="starter-target" data-target="' + v + '" aria-pressed="' + (starterTarget === v) + '">' + escapeHtml(t(l)) + '</button>').join('') + '</div>'
      + '<div class="starter-chips" role="group" aria-label="' + escapeHtml(t('Συνηθισμένα προϊόντα')) + '">' + STARTER_ITEMS.map((s) => { const done = status[s.id][key]; return '<button type="button" class="starter-chip ' + (done ? 'is-done' : '') + '" data-action="starter-add" data-id="' + s.id + '" aria-pressed="' + done + '"><span aria-hidden="true">' + (done ? '✓' : s.emoji) + '</span> ' + escapeHtml(t(s.name)) + '</button>'; }).join('') + '</div>'
      + '<div class="choice-actions onboard-actions"><button class="button button-primary" type="button" data-action="starter-done" id="starter-done">' + escapeHtml(t('Τέλος')) + '</button>' + (starterTarget === 'stock' ? '<button class="text-button" type="button" data-action="starter-custom">' + escapeHtml(t('＋ Άλλο προϊόν με ημερομηνία λήξης')) + '</button>' : '') + '</div>';
  } else {
    body.innerHTML = welcomeLangSwitch() + '<div class="dialog-heading"><div><p class="eyebrow">' + escapeHtml(t('ΚΑΛΩΣ ΗΡΘΕΣ')) + '</p><h2 id="welcome-title">' + escapeHtml(t('Τι θες να κάνεις πρώτα;')) + '</h2><p class="onboard-sub">' + escapeHtml(t('Διάλεξε ένα. Αλλάζει όποτε θες και δεν χάνεις τίποτα.')) + '</p></div><button class="icon-button" type="button" data-action="welcome-later" aria-label="' + escapeHtml(t('Αργότερα')) + '">×</button></div>'
      + '<div class="welcome-choices">' + WELCOME_CHOICES.map((c) => '<button type="button" class="welcome-choice" data-action="welcome-choice" data-choice="' + c.id + '"><span class="welcome-icon" aria-hidden="true">' + c.icon + '</span><span class="welcome-text"><strong>' + escapeHtml(t(c.title)) + '</strong><small>' + escapeHtml(t(c.hint)) + '</small></span></button>').join('') + '</div>'
      + welcomeMoreHtml()
      + '<div class="choice-actions onboard-actions"><button class="text-button" type="button" data-action="welcome-later" id="welcome-later">' + escapeHtml(t('Αργότερα')) + '</button><button class="text-button" type="button" data-action="welcome-guide" id="welcome-guide">' + escapeHtml(t('Διάβασε τον οδηγό')) + '</button></div>';
    body.querySelector('#welcome-more')?.addEventListener('toggle', (e) => { welcomeMoreOpen = e.target.open; });
  }
  translateDom(body);
}
// Compact ΕΛ / EN switch (the same choice the old «Καλώς ήρθες» dialog offered).
function welcomeLangSwitch() {
  const lang = getLang();
  return '<div class="welcome-lang" role="group" aria-label="' + escapeHtml(t('Γλώσσα')) + '" data-no-i18n>' + [['el', 'ΕΛ'], ['en', 'EN']].map(([v, l]) => '<button type="button" class="welcome-lang-btn ' + (lang === v ? 'is-active' : '') + '" data-action="welcome-lang" data-lang="' + v + '" lang="' + v + '" aria-pressed="' + (lang === v) + '">' + l + '</button>').join('') + '</div>';
}
// The optional settings of the old first-run dialog (bills, text size, theme), folded away. Nothing is lost.
function welcomeMoreHtml() {
  const size = textSize();
  const chip = (active, attrs, label) => '<button type="button" class="filter-chip ' + (active ? 'is-active' : '') + '" ' + attrs + ' aria-pressed="' + active + '">' + label + '</button>';
  return '<details class="onboard-more welcome-more" id="welcome-more"' + (welcomeMoreOpen ? ' open' : '') + '><summary>' + escapeHtml(t('Περισσότερες ρυθμίσεις (προαιρετικά)')) + '</summary>'
    + '<h3 class="settings-sub" id="wl-bills">' + escapeHtml(t('Ποιους λογαριασμούς έχεις;')) + '</h3><div class="theme-options onboard-bills" role="group" aria-labelledby="wl-bills">' + BILL_PRESETS.map((p) => chip(onboardPicks.has(p.id), 'data-action="welcome-bill" data-id="' + p.id + '"', p.icon + ' ' + escapeHtml(t(p.name)))).join('') + '</div>'
    + '<h3 class="settings-sub" id="wl-size">' + escapeHtml(t('Μέγεθος γραμμάτων')) + '</h3><div class="theme-options size-options" role="group" aria-labelledby="wl-size">' + [['normal', 'Κανονικά'], ['large', 'Μεγάλα'], ['xlarge', 'Πολύ μεγάλα']].map(([v, l]) => chip(size === v, 'data-action="welcome-size" data-size="' + v + '"', escapeHtml(t(l)))).join('') + '</div>'
    + '<h3 class="settings-sub" id="wl-theme">' + escapeHtml(t('Θέμα')) + '</h3><div class="theme-options" role="group" aria-labelledby="wl-theme">' + [['auto', 'Αυτόματο'], ['light', 'Φωτεινό'], ['dark', 'Σκούρο']].map(([v, l]) => chip(currentTheme() === v, 'data-action="welcome-theme" data-theme="' + v + '"', escapeHtml(t(l)))).join('') + '</div>'
    + '<p class="field-hint">' + escapeHtml(t('Όλα αλλάζουν αργότερα από τις Ρυθμίσεις.')) + '</p></details>';
}
function showWelcomeDialog(step, target = 'stock') {
  if (step === 'choose' && !document.querySelector('#welcome-dialog')?.open) { onboardPicks = new Set(billPresetIds()); welcomeMoreOpen = false; }
  welcomeStep = step; starterTarget = target; starterTouched = 0;
  renderWelcome();
  const dialog = document.querySelector('#welcome-dialog');
  toast.classList.remove('is-visible'); // the «Έτοιμο!» of the first-run dialog must not sit under this one
  if (!dialog.open) dialog.showModal();
  dialog.querySelector(step === 'starter' ? '.starter-chip' : '.welcome-choice')?.focus();
}
// Offered once per household, only while there is no real data, and only after sync has settled.
function maybeWelcome(attempt = 0) {
  if (welcomeSession) return;
  if (navigator.webdriver && !window.__spitoOnboarding) return; // automated tests opt in explicitly
  if (!shouldShowWelcome({ state, done: Boolean(readKey(welcomeDoneKey())), status: syncStatus })) return;
  if (document.querySelector('dialog[open]')) { if (attempt < 6) setTimeout(() => maybeWelcome(attempt + 1), 1500); return; }
  welcomeSession = true;
  writeKey(ONBOARD_KEY, '1');
  writeKey(welcomeDoneKey(), '1'); // remembered at once: it is never shown twice
  showWelcomeDialog('choose');
}
function closeWelcome() {
  // bill shortcuts chosen in «Περισσότερες ρυθμίσεις» are kept, like «Ξεκίνα» did in the old dialog
  if (onboardPicks.size) writeKey(PRESETS_KEY, JSON.stringify([...onboardPicks])); // also when the window was left through the starter panel
  document.querySelector('#welcome-dialog')?.close();
}
function finishStarter() {
  const touched = starterTouched; const target = starterTarget;
  closeWelcome();
  afterPaint(() => {
    if (touched && target === 'stock') { firstHint = { view: 'pantry', text: 'Για να σε ειδοποιώ πριν λήξουν, πάτα ✎ σε ένα προϊόν και βάλε ημερομηνία λήξης.' }; navigate('pantry'); }
    else if (touched) navigate('shopping');
    else renderApp();
    setTimeout(maybeProtectSheet, 600);
  });
}
function handleWelcomeAction(action, button) {
  if (action === 'welcome-later') { closeWelcome(); return true; }
  if (action === 'welcome-choice') {
    const choice = button.dataset.choice;
    if (choice === 'expiry') { showWelcomeDialog('starter', 'stock'); return true; }
    closeWelcome();
    afterPaint(() => {
      if (choice === 'spend') runQuickAction('scan');
      else if (choice === 'bills') { navigate('bills'); openBillDialog(); setFirstHint('#bill-first-hint', 'Γράψε τον λογαριασμό (π.χ. ΔΕΗ), το ποσό και πότε λήγει. Θα σου θυμίσω εγώ.'); }
    });
    return true;
  }
  if (action === 'welcome-lang') { changeLanguage(button.dataset.lang); renderWelcome(); document.querySelector('[data-action="welcome-lang"][data-lang="' + button.dataset.lang + '"]')?.focus(); return true; }
  if (action === 'welcome-bill') { const id = button.dataset.id; if (onboardPicks.has(id)) onboardPicks.delete(id); else onboardPicks.add(id); renderWelcome(); document.querySelector('[data-action="welcome-bill"][data-id="' + id + '"]')?.focus(); return true; }
  if (action === 'welcome-size') { setTextSize(button.dataset.size); renderWelcome(); document.querySelector('[data-action="welcome-size"][data-size="' + button.dataset.size + '"]')?.focus(); return true; }
  if (action === 'welcome-theme') { setTheme(button.dataset.theme); renderWelcome(); document.querySelector('[data-action="welcome-theme"][data-theme="' + button.dataset.theme + '"]')?.focus(); return true; }
  if (action === 'welcome-guide') { closeWelcome(); afterPaint(() => { renderApp(); openGuide('start'); }); return true; }
  if (action === 'starter-open') { showWelcomeDialog('starter', button.dataset.target === 'list' ? 'list' : 'stock'); return true; }
  if (action === 'starter-target') { starterTarget = button.dataset.target === 'list' ? 'list' : 'stock'; renderWelcome(); document.querySelector('[data-action="starter-target"][data-target="' + starterTarget + '"]')?.focus(); return true; }
  if (action === 'starter-add') {
    const id = button.dataset.id;
    const result = addStarter(state, id, starterTarget, { createPantryItem, createShoppingItem });
    if (result.added) {
      state = result.state;
      if (persist()) {
        starterTouched += 1;
        const name = STARTER_ITEMS.find((s) => s.id === id)?.name || '';
        showToast(t(starterTarget === 'list' ? 'Μπήκε στη λίστα: {name}' : 'Μπήκε στο απόθεμα: {name}', { name: t(name) }), { ms: 1400 });
      }
    }
    renderWelcome();
    document.querySelector('.starter-chip[data-id="' + id + '"]')?.focus();
    return true;
  }
  if (action === 'starter-done') { finishStarter(); return true; }
  if (action === 'starter-custom') {
    closeWelcome();
    afterPaint(() => { renderApp(); openItemDialog(); setFirstHint('#item-first-hint', 'Βάλε το προϊόν και, αν έχει, την ημερομηνία λήξης. Θα σου πω πριν λήξει.'); });
    return true;
  }
  return false;
}

function maybeOnboard() {
  if (navigator.webdriver && !window.__spitoOnboarding) return; // automated tests opt in explicitly
  const flag = readKey(ONBOARD_KEY);
  if (!flag && !shouldOnboard(state, flag)) { writeKey(ONBOARD_KEY, '1'); return; } // existing user with data: never
  // v1.9.58: no automatic old dialog for new users — the single welcome window («Τι θες να κάνεις πρώτα;») covers the first use.
  // The old questions stay reachable from Settings → «Κάνε τις ερωτήσεις ξανά».
  if (shouldOnboard(state, flag)) writeKey(ONBOARD_KEY, '1');
}
function renderBillPresets() {
  const pending = pendingPresets(billPresetIds(), state.bills || []);
  if (!pending.length) return '';
  return `<section class="panel bill-presets" id="bill-presets"><div class="panel-heading"><div><h2>Οι λογαριασμοί σου</h2><p>Πάτα για να προσθέσεις τον επόμενο με ποσό και λήξη.</p></div></div><div class="theme-options">${pending.map((p) => `<button type="button" class="filter-chip" data-action="bill-preset" data-id="${p.id}">＋ ${p.icon} ${escapeHtml(t(p.name))}</button>`).join('')}</div></section>`;
}
function openBillPreset(id) {
  const preset = BILL_PRESETS.find((p) => p.id === id);
  if (!preset) return;
  openBillDialog();
  const form = document.querySelector('#bill-form');
  form.elements.name.value = t(preset.name); form.elements.type.value = preset.type; form.dataset.typeTouched = '1';
  form.elements.period.value = String(preset.period);
  form.dataset.preset = preset.id;
  if (preset.plan === 'incometax') applyIncomeTaxPlan(form);
  rememberAutoPay(form);
  form.elements.amount.focus();
}

// v1.7.1: income tax in 8 instalments (end of July → end of February). Prefills the next due date and which
// instalment it is; the user can change amount, date and numbers before saving.
function applyIncomeTaxPlan(form) {
  const plan = incomeTaxPlan(localDateKey());
  form.elements.period.value = '1';
  form.elements.due.value = plan.due;
  form.elements.installment.value = String(plan.installment);
  form.elements.installments.value = String(plan.installments);
  document.querySelector('#bill-installments').open = true;
}

function releaseScanner() {
  scanAbort?.abort();
  scanAbort = null;
  const stop = stopScanner;
  stopScanner = null;
  if (stop) afterPaint(() => stop());
}
function closeScanner() {
  const dialog = document.querySelector('#scan-dialog');
  if (dialog.open) dialog.close();
  else releaseScanner();
}

const NOTIFY_KEY = 'spitothiki:notifications';
// Shared with sw.js: the service worker reads this snapshot for periodic background checks.
const DATA_CACHE = 'spitothiki-data';
const SNAPSHOT_URL = './__expiry.json';
const PERIODIC_TAG = 'spitothiki-expiry';
const backgroundSyncSupported = () => typeof ServiceWorkerRegistration !== 'undefined' && 'periodicSync' in ServiceWorkerRegistration.prototype;

async function readBackgroundSnapshot() {
  try { const res = await (await caches.open(DATA_CACHE)).match(SNAPSHOT_URL); return res ? await res.json() : null; } catch { return null; }
}

async function writeBackgroundSnapshot() {
  if (!('caches' in window)) return;
  const settings = notifySettings();
  try {
    const cache = await caches.open(DATA_CACHE);
    if (!settings.enabled) { await cache.delete(SNAPSHOT_URL); return; }
    const snapshot = expirySnapshot(state.items, { days: settings.days, lang: getLang(), lastNotified: settings.lastNotified,
      titleOne: t('1 προϊόν λήγει σύντομα'), titleMany: t('{count} προϊόντα λήγουν σύντομα', { count: '{count}' }), more: t(' και {count} ακόμη', { count: '{count}' }) });
    Object.assign(snapshot, { pushTitle: t('Έχεις υπενθυμίσεις στη Σπιτοθήκη'), pushBody: t('Άνοιξε για λεπτομέρειες.'), lastBillNotified: settings.lastBillNotified, billTitleOne: t('1 λογαριασμός προς πληρωμή'), billTitleMany: t('{count} λογαριασμοί προς πληρωμή', { count: '{count}' }),
      scanNudge: settings.scanNudge, lastScan: lastScanDate(state.receipts || []), scanTitle: t('Σκάναρες τα ψώνια σου;'), scanBody: t('Μια απόδειξη σε 5 δευτερόλεπτα, και τα έξοδα γράφονται μόνα τους.'),
      choreTitle: t('Σήμερα: {list}', { list: '{list}' }), lastChoreNotified: settings.lastChoreNotified, chores: (state.chores || []).filter((c) => c.remind).map((c) => ({ name: c.name, next: nextDue(c) })),
      bills: (state.bills || []).filter((bill) => !bill.paid && !bill.autoPay).map((bill) => ({ name: bill.name, due: bill.due, remind: bill.remind ?? 3, amount: money(bill.amount) })) });
    await cache.put(SNAPSHOT_URL, new Response(JSON.stringify(snapshot), { headers: { 'content-type': 'application/json' } }));
  } catch {}
}

// Periodic Background Sync (Chromium, installed app only): lets the service worker check expiries about once a day.
async function updateBackgroundCheck() {
  await writeBackgroundSnapshot();
  const registration = await navigator.serviceWorker?.getRegistration?.().catch(() => null);
  if (!registration?.periodicSync) return;
  try {
    if (notifySettings().enabled) {
      const permission = await navigator.permissions?.query({ name: 'periodic-background-sync' }).catch(() => null);
      if (!permission || permission.state === 'granted') await registration.periodicSync.register(PERIODIC_TAG, { minInterval: 12 * 60 * 60 * 1000 });
    } else await registration.periodicSync.unregister(PERIODIC_TAG);
  } catch {}
}

let snapshotTimer;
function scheduleBackgroundSnapshot() {
  clearTimeout(snapshotTimer);
  snapshotTimer = setTimeout(() => { if (notifySettings().enabled) { writeBackgroundSnapshot(); refreshPush(); } }, 500);
}

// ---------- Push (app closed): Cloudflare Worker wakes the SW on the dates that need a reminder ----------
const PUSH_KEY = 'spitothiki:push-dates';
let pushState = ''; // '', 'on', 'off', 'error'
let pushError = ''; // Greek, human-readable reason of the last failure (shown in Settings)
let pushFailedSig = '';
const pushErrorText = (error) => {
  if (typeof Notification !== 'undefined' && Notification.permission === 'denied') return t('Οι ειδοποιήσεις είναι μπλοκαρισμένες για την εφαρμογή στο Android/Chrome.');
  const name = error?.name || '';
  const msg = String(error?.message || error || '');
  if (error?.serverStatus) return t('Σφάλμα server ({code}).', { code: error.serverStatus });
  if (error?.pushStatus) return t('Η υπηρεσία ειδοποιήσεων της Google απάντησε {code}.', { code: error.pushStatus });
  if (name === 'NotAllowedError') return t('Το Android/Chrome δεν επέτρεψε την εγγραφή στις ειδοποιήσεις.');
  if (name === 'AbortError' || /push service/i.test(msg)) return t('Αποτυχία εγγραφής στην υπηρεσία ειδοποιήσεων (Google). Έλεγξε σύνδεση και Google Play Services.');
  if (name === 'TypeError' && /fetch/i.test(msg)) return t('Χωρίς σύνδεση με τον server ειδοποιήσεων.');
  return t('Άγνωστο σφάλμα: {msg}', { msg: `${name} ${msg}`.trim().slice(0, 80) });
};
// Makes sure this device has a push subscription (created silently once permission is granted) and that the
// server knows the reminder dates. Older installs that had notifications on before v1.2 get subscribed here too.
async function refreshPush({ force = false, test = false } = {}) {
  if (!pushSupported() || !notifySettings().enabled || Notification.permission !== 'granted') { if (test) pushError = pushErrorText(null); return null; }
  try {
    const dates = [...new Set([...pushDates({ bills: state.bills || [], items: state.items || [] }, { days: notifySettings().days, today: localDateKey() }), ...choreDates(state.chores || [], localDateKey()), ...(notifySettings().scanNudge ? scanNudgeDates(lastScanDate(state.receipts || []), localDateKey()) : [])])].sort().slice(0, 120);
    const sig = `${localDateKey()}|${dates.join(',')}`;
    let last = ''; try { last = localStorage.getItem(PUSH_KEY) || ''; } catch {}
    const existing = await pushSubscription(false);
    if (existing && !force && !test && sig === last) { pushState = 'on'; return null; }
    if (!force && !test && sig === pushFailedSig) return null; // failed once for these dates: retry on next app open
    pushFailedSig = sig;
    if (!existing) await pushSubscription(true);
    const res = await syncPush(dates, { test });
    if (!res) throw new Error('no subscription');
    if (test && !res.ok) throw Object.assign(new Error('push'), { pushStatus: res.status });
    try { localStorage.setItem(PUSH_KEY, sig); } catch {}
    pushFailedSig = ''; pushError = ''; pushState = 'on';
    return res;
  } catch (error) { pushState = 'error'; pushError = pushErrorText(error); return null; }
}
async function enablePush() {
  if (!pushSupported()) return false;
  try { localStorage.removeItem(PUSH_KEY); } catch {}
  return Boolean(await refreshPush({ force: true }));
}
async function testPush() {
  showToast('Στέλνω δοκιμαστική ειδοποίηση…');
  try { const cache = await caches.open(DATA_CACHE); await cache.put('./__push-test.json', new Response(JSON.stringify({ until: Date.now() + 5 * 60_000, title: t('✅ Οι ειδοποιήσεις λειτουργούν'), body: t('Θα σου θυμίζουμε λογαριασμούς και λήξεις κάθε πρωί στις 9:00.') }))); } catch {}
  const res = await refreshPush({ test: true });
  if (activeView === 'settings') renderApp();
  showToast(res?.ok ? 'Στάλθηκε. Αν δεν εμφανιστεί σε 1 λεπτό, δες τις οδηγίες κάτω από το κουμπί.' : `${t('Η δοκιμή απέτυχε:')} ${pushError}`);
}

function notifySettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(NOTIFY_KEY) || '{}');
    return { enabled: Boolean(saved.enabled), days: Number.isInteger(saved.days) && saved.days >= 0 && saved.days <= 30 ? saved.days : 3, lastNotified: String(saved.lastNotified || ''), lastBillNotified: String(saved.lastBillNotified || ''), scanNudge: Boolean(saved.scanNudge), listNotify: saved.listNotify !== false };
  } catch { return { enabled: false, days: 3, lastNotified: '', lastBillNotified: '', scanNudge: false, listNotify: true }; }
}

function saveNotifySettings(changes) {
  try { localStorage.setItem(NOTIFY_KEY, JSON.stringify({ ...notifySettings(), ...changes })); } catch {}
}

// ---------- v1.9.22: «Η Μαρία πρόσθεσε γάλα» — changes by another member to the shared shopping list ----------
// Built on this phone from the synced rows (no server, no new data). Batched: one notice per burst of changes and at
// most one every 2 minutes. App on screen → a short message; app in the background (still running) → a system
// notification (needs notifications on). Fully closed app: nothing arrives, the changes show on the next open.
const LIST_TAG = 'spitothiki-list';
let missedListNotice = null;
const listNotices = createNoticeBatcher({ quiet: 10_000, maxWait: 45_000, gap: 120_000, onFlush: (events) => deliverListNotice(events) });
async function deliverListNotice(events) {
  if (!syncStatus?.user || !notifySettings().listNotify) return;
  const names = memberNames(householdMembers(), state.people || [], (n) => t('Μέλος {n}', { n }));
  const notice = listNoticeText(events, names, t);
  if (!notice) return;
  if (document.visibilityState === 'visible') { missedListNotice = null; showToast(`🛒 ${notice.title}${notice.body && notice.body !== t('Λίστα αγορών') ? ` · ${notice.body}` : ''}`); return; }
  const settings = notifySettings();
  if (settings.enabled && notificationsSupported() && Notification.permission === 'granted') {
    try { await showNotification(notice.title, notice.body, LIST_TAG); missedListNotice = null; return; } catch {}
  }
  missedListNotice = notice;
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || !missedListNotice) return;
  const notice = missedListNotice; missedListNotice = null;
  showToast(`🛒 ${notice.title}${notice.body && notice.body !== t('Λίστα αγορών') ? ` · ${notice.body}` : ''}`);
});

function notificationsSupported() {
  return 'Notification' in window;
}

async function showNotification(title, body, tag = 'spitothiki-expiry') {
  const options = { body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag, lang: getLang() };
  const registration = await navigator.serviceWorker?.getRegistration?.().catch(() => null);
  if (registration?.showNotification) return registration.showNotification(title, options);
  return new Notification(title, options);
}

// Checks expiries when the app opens or comes back to the foreground; notifies at most once per day.
async function checkBudgetNotifications() {
  if (!notificationsSupported() || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  const today = localDateKey();
  const month = monthKey(today);
  const budget = activeBudget(state.budgets || []);
  if (!hasBudget(budget)) return;
  const report = budgetReport(budget, monthSpend(state, month), { today });
  if (!report || (report.status !== 'warn' && report.status !== 'over')) return;
  let prev = null;
  try { prev = JSON.parse(localStorage.getItem(NOTICE_KEY) || ''); } catch {}
  if (!shouldNotify(prev, { month: report.month, level: report.status })) return;
  const title = report.status === 'over' ? t('Ξεπέρασες τον προϋπολογισμό του μήνα.') : t('Πλησιάζεις το όριο του προϋπολογισμού (80%).');
  const body = report.total.limit ? t('Ξόδεψες {spent} από {limit}', { spent: money(report.total.spent), limit: money(report.total.limit) }) : '';
  try {
    await showNotification(title, body, 'spitothiki-budget');
    localStorage.setItem(NOTICE_KEY, JSON.stringify({ month: report.month, level: report.status }));
  } catch {}
}

async function checkExpiryNotifications() {
  const settings = notifySettings();
  if (!settings.enabled || !notificationsSupported() || Notification.permission !== 'granted') return;
  const today = localDateKey();
  const swSnapshot = await readBackgroundSnapshot();
  if (swSnapshot?.lastBillNotified === today) saveNotifySettings({ lastBillNotified: today });
  const bills = billsDue(state.bills || [], today);
  if (bills.length && settings.lastBillNotified !== today) {
    try {
      const body = bills.slice(0, 3).map((bill) => `${bill.name} ${money(bill.amount)} (${billDueLabel(bill).toLocaleLowerCase(locale())})`).join(', ') + (bills.length > 3 ? t(' και {count} ακόμη', { count: bills.length - 3 }) : '');
      await showNotification(bills.length === 1 ? t('1 λογαριασμός προς πληρωμή') : t('{count} λογαριασμοί προς πληρωμή', { count: bills.length }), `${body}.`, 'spitothiki-bills');
      saveNotifySettings({ lastBillNotified: today });
    } catch {}
  }
  // v1.6.11: chores due or late also notify when the app opens (once a day, shared with the service worker's mark).
  try {
    const cache = await caches.open(DATA_CACHE);
    const last = await (await cache.match('./__chores-notified'))?.text() || '';
    const notice = choreNotice(state.chores || [], today, last);
    if (notice) {
      await showNotification(t('Σήμερα: {list}', { list: notice.names.join(', ') + (notice.more ? '…' : '') }), '', 'spitothiki-chores');
      await cache.put('./__chores-notified', new Response(today));
    }
  } catch {}
  if (settings.lastNotified === today) return;
  if (swSnapshot?.lastNotified === today) { saveNotifySettings({ lastNotified: today }); return; }
  const due = expiringWithin(state.items, today, settings.days);
  if (!due.length) return;
  const names = due.slice(0, 3).map((item) => `${item.name} (${expiryLabel(item.expiry).toLocaleLowerCase(locale())})`).join(', ');
  const more = due.length > 3 ? t(' και {count} ακόμη', { count: due.length - 3 }) : '';
  try {
    await showNotification(due.length === 1 ? t('1 προϊόν λήγει σύντομα') : t('{count} προϊόντα λήγουν σύντομα', { count: due.length }), `${names}${more}.`);
    saveNotifySettings({ lastNotified: today });
    await writeBackgroundSnapshot();
  } catch {}
}

async function enableNotifications() {
  if (!notificationsSupported()) { showToast('Ο browser δεν υποστηρίζει ειδοποιήσεις.'); return; }
  const permission = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
  if (permission !== 'granted') { showToast('Οι ειδοποιήσεις δεν επιτράπηκαν. Μπορείς να τις ενεργοποιήσεις από τις ρυθμίσεις του browser.'); renderApp(); return; }
  saveNotifySettings({ enabled: true, lastNotified: '' });
  updateBackgroundCheck();
  renderApp();
  showToast('Οι ειδοποιήσεις ενεργοποιήθηκαν.');
  enablePush().then((push) => { if (activeView === 'settings') renderApp(); if (push) showToast('Οι ειδοποιήσεις ενεργοποιήθηκαν, και με κλειστή εφαρμογή.'); });
  checkExpiryNotifications();
  checkBudgetNotifications();
  checkCalendarNotifications();
}

function renderNotificationCard() {
  const settings = notifySettings();
  const permission = notificationsSupported() ? Notification.permission : 'unsupported';
  const active = settings.enabled && permission === 'granted';
  const status = permission === 'unsupported' ? 'Ο browser δεν υποστηρίζει ειδοποιήσεις.'
    : permission === 'denied' ? 'Οι ειδοποιήσεις είναι μπλοκαρισμένες στις ρυθμίσεις του browser.'
    : active ? 'Ενεργές' : 'Ανενεργές';
  return `<section class="panel settings-card"><span class="stat-icon amber">🔔</span><h2>Ειδοποιήσεις λήξης</h2><p>Όταν ανοίγεις την εφαρμογή, σου θυμίζουμε (μία φορά τη μέρα) ό,τι λήγει μέσα στις επόμενες ημέρες.</p>
    <p class="field-hint" id="notify-status">${escapeHtml(t('Κατάσταση: {status}', { status: t(status) }))}</p>
    <label class="field-label" for="notify-days">Ειδοποίηση για λήξη μέσα σε (ημέρες)</label><input class="field-input notify-days" id="notify-days" type="number" min="0" max="30" step="1" value="${settings.days}" inputmode="numeric">
    <div class="settings-actions">${active ? '<button class="button button-quiet" type="button" data-action="disable-notifications">Απενεργοποίηση</button>' : `<button class="button button-primary" type="button" data-action="enable-notifications" ${permission === 'unsupported' || permission === 'denied' ? 'disabled' : ''}>Ενεργοποίηση ειδοποιήσεων</button>`}</div>
    ${active ? `<label class="check-row" for="notify-scan"><input type="checkbox" id="notify-scan" ${settings.scanNudge ? 'checked' : ''}> <span>${escapeHtml(t('Υπενθύμιση σκαναρίσματος, αν δεν σκανάρεις 7 μέρες (το πολύ μία την εβδομάδα)'))}</span></label>` : ''}
    <label class="check-row" for="notify-list"><input type="checkbox" id="notify-list" ${settings.listNotify ? 'checked' : ''}> <span>${escapeHtml(t('Ειδοποίηση όταν άλλο μέλος αλλάζει την κοινή λίστα αγορών'))}</span></label>
    <p class="field-hint" id="notify-list-hint">${escapeHtml(t('Μόνο σε κοινό σπίτι. Έρχεται όσο η εφαρμογή είναι ανοιχτή ή στο παρασκήνιο, μαζεμένα (το πολύ μία κάθε 2 λεπτά). Ποτέ για δικές σου αλλαγές.'))}</p>
    <p class="field-hint" id="notify-background">${backgroundSyncSupported() ? 'Έλεγχος στο παρασκήνιο: διαθέσιμος. Με την εφαρμογή εγκατεστημένη, ο browser ελέγχει περίπου μία φορά τη μέρα, όποτε κρίνει.' : 'Έλεγχος στο παρασκήνιο: δεν υποστηρίζεται από αυτόν τον browser. Ο έλεγχος γίνεται όταν ανοίγεις την εφαρμογή.'}</p>
    <p class="field-hint" id="notify-push">${escapeHtml(t(!pushSupported() ? 'Με κλειστή εφαρμογή: δεν υποστηρίζεται από αυτόν τον browser.' : permission === 'denied' ? 'Με κλειστή εφαρμογή: μπλοκαρισμένες. Άνοιξε Ρυθμίσεις Android → Εφαρμογές → Σπιτοθήκη (ή Chrome) → Ειδοποιήσεις → Να επιτρέπονται.' : !active ? 'Με κλειστή εφαρμογή: ενεργοποίησε τις ειδοποιήσεις για να έρχονται και με κλειστή εφαρμογή (κάθε πρωί στις 9:00).' : pushState === 'error' ? 'Με κλειστή εφαρμογή: πρόβλημα.' : pushState === 'on' ? 'Με κλειστή εφαρμογή: ενεργές. Κάθε πρωί στις 9:00 για λογαριασμούς και λήξεις.' : 'Με κλειστή εφαρμογή: έλεγχος…'))}${pushState === 'error' && pushError ? ` <strong class="form-error" id="notify-push-error">${escapeHtml(pushError)}</strong>` : ''}</p>
    ${active && pushSupported() ? `<div class="settings-actions"><button class="button button-primary" type="button" data-action="push-test">🔔 Δοκιμαστική ειδοποίηση</button></div><p class="field-hint">${escapeHtml(t('Αν δεν έρθει: Ρυθμίσεις Android → Εφαρμογές → Σπιτοθήκη (ή Chrome) → Ειδοποιήσεις → ενεργές, και απενεργοποίησε την «Εξοικονόμηση μπαταρίας» για την εφαρμογή.'))}</p>` : ''}</section>`;
}

function renderLanguageCard() {
  const lang = getLang();
  return `<section class="panel settings-card"><span class="stat-icon blue">🌐</span><h2>Γλώσσα</h2><p>Διάλεξε τη γλώσσα της εφαρμογής. Τα δεδομένα σου δεν αλλάζουν.</p><div class="theme-options" role="group" aria-label="Γλώσσα" data-no-i18n>${[['el', 'Ελληνικά'], ['en', 'English']].map(([value, label]) => `<button type="button" class="filter-chip ${lang === value ? 'is-active' : ''}" data-action="set-lang" data-lang="${value}" lang="${value}" aria-pressed="${lang === value}">${label}</button>`).join('')}</div></section>`;
}

function applyLanguage() {
  const lang = getLang();
  renderQuickBar();
  document.documentElement.lang = lang;
  document.title = t('Σπιτοθήκη — Το σπίτι σε τάξη');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('Οργάνωσε το σπίτι και τα έξοδά σου: απόθεμα και λήξεις, λίστα αγορών, λογαριασμοί, μετακινήσεις και μικροέξοδα.'));
  const toggle = document.querySelector('#lang-toggle');
  if (toggle) { toggle.textContent = lang === 'en' ? 'ΕΛ' : 'EN'; toggle.setAttribute('title', lang === 'en' ? 'Switch to Greek' : 'Αλλαγή σε English'); toggle.setAttribute('aria-label', `${toggle.textContent} — ${toggle.title}`); }
  translateDom(document.body);
}

function changeLanguage(lang) {
  setLang(lang);
  applyLanguage();
  renderApp();
}

// Exposed for the smoke test.
window.__i18n = { getLang, untranslatedGreek };

function setTheme(theme) {
  try { if (theme === 'auto') localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, theme); } catch {}
  applyTheme(theme);
  renderApp();
}

function showConfirm(message, action, title = 'Να συνεχίσω;') {
  confirmAction = action;
  document.querySelector('#confirm-title').textContent = t(title);
  document.querySelector('#confirm-message').textContent = t(message);
  confirmDialog.showModal();
}

function addItemToShopping(item) {
  const existing = state.shopping.find((row) => !row.checked && (row.itemId ? row.itemId === item.id : row.name.toLocaleLowerCase('el-GR') === item.name.toLocaleLowerCase('el-GR')));
  if (existing) {
    existing.quantity = Number(existing.quantity) + Math.max(1, Number(item.minimum) - Number(item.quantity));
    existing.itemId = item.id;
  } else {
    state.shopping.push(createShoppingItem({ itemId: item.id, name: item.name, quantity: Math.max(1, Math.ceil(Number(item.minimum) - Number(item.quantity))), unit: item.unit }));
  }
  persist();
  showToast(t('Το {name} προστέθηκε στη λίστα.', { name: item.name }));
}

// ---------- Recurring items ----------
const INTERVAL_LABELS = { 7: 'Κάθε εβδομάδα', 14: 'Κάθε 2 εβδομάδες', 30: 'Κάθε μήνα' };
const intervalLabel = (days) => INTERVAL_LABELS[days] ? t(INTERVAL_LABELS[days]) : t('Κάθε {days} ημέρες', { days });
const UNITS = ['τεμ.', 'πακέτα', 'κιλά', 'γραμμάρια', 'λίτρα'];
const unitOptions = (selected = 'τεμ.') => UNITS.map((unit) => `<option value="${unit}" ${unit === selected ? 'selected' : ''}>${escapeHtml(t(unit))}</option>`).join('');

function runRecurring() {
  const result = applyRecurring(state.recurring || [], state.shopping, localDateKey());
  if (!result.changed) return;
  state.recurring = result.recurring;
  state.shopping = result.shopping;
  persist(); renderApp();
  if (result.added.length) showToast(t('Μπήκαν στη λίστα (επαναλαμβανόμενα): {names}', { names: result.added.map((row) => row.name).join(', ') }));
}

// v1.6.5: one add form for «Τι χρειάζεται το σπίτι» and «Επαναλαμβανόμενα» (same look, both with Είδος προϊόντος).
function renderItemAddForm({ id, label, placeholder, extra = '', voice = false }) {
  return `<form id="${id}" class="item-add-form${extra ? ' has-extra' : ''}" novalidate><input class="field-input item-add-name" name="name" required maxlength="80" placeholder="${placeholder}" aria-label="${label}"><input class="field-input" name="quantity" type="number" min="0.1" max="${MAX_QUANTITY}" step="0.1" value="1" aria-label="Ποσότητα"><select class="field-input unit-select" name="unit" aria-label="Μονάδα">${unitOptions()}</select><select class="field-input category-select" name="category" aria-label="Είδος προϊόντος"><option value="">Είδος προϊόντος: αυτόματα</option>${typeOptions('')}</select>${extra}<div class="item-add-actions"><button class="button button-primary" type="submit">＋ Προσθήκη</button>${voice ? '<button class="button button-quiet voice-button" type="button" data-action="voice-add" aria-label="Προσθήκη με φωνή" title="Προσθήκη με φωνή">🎤</button>' : ''}</div></form>`;
}

function renderRecurringPanel() {
  const rules = [...(state.recurring || [])].sort((a, b) => String(a.nextDue).localeCompare(String(b.nextDue)));
  return `<section class="panel recurring-panel" id="recurring-panel"><div class="panel-heading"><div><h2>Επαναλαμβανόμενα</h2><p>Μπαίνουν μόνα τους στη λίστα όταν έρθει η ώρα.</p></div></div>
    ${renderItemAddForm({ id: 'recurring-form', label: 'Επαναλαμβανόμενο προϊόν', placeholder: 'π.χ. Γάλα', extra: `<select class="field-input" name="everyDays" aria-label="Κάθε πότε">${RECURRING_INTERVALS.map((days) => `<option value="${days}">${escapeHtml(intervalLabel(days))}</option>`).join('')}</select>` })}
    <p class="form-error" id="recurring-error" role="alert" hidden></p>
    <div class="recurring-list">${rules.length ? rules.map((rule) => `<div class="recurring-row"><div><strong class="product-name">${escapeHtml(rule.name)}</strong><div class="shopping-row-detail">${escapeHtml(rule.quantity)} ${escapeHtml(t(rule.unit))} · ${escapeHtml(intervalLabel(rule.everyDays))} · ${escapeHtml(t('Επόμενη: {date}', { date: formatDate(rule.nextDue) }))}</div></div><button class="icon-button danger" type="button" data-action="remove-recurring" data-id="${escapeHtml(rule.id)}" aria-label="${escapeHtml(t('Διαγραφή {name}', { name: rule.name }))}">×</button></div>`).join('') : '<p class="subtle-empty">Π.χ. γάλα κάθε εβδομάδα ή απορρυπαντικό κάθε μήνα.</p>'}</div></section>`;
}

// ---------- Voice add (Web Speech API) ----------
const SpeechRecognitionApi = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

function startVoiceAdd(button) {
  if (!SpeechRecognitionApi) { showToast('Η φωνητική προσθήκη δεν υποστηρίζεται σε αυτόν τον browser.'); return; }
  if (recognition) { recognition.stop(); return; }
  recognition = new SpeechRecognitionApi();
  recognition.lang = getLang() === 'en' ? 'en-US' : 'el-GR';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  button.classList.add('is-listening');
  showToast('Σε ακούω… πες π.χ. «ψωμί και αυγά».');
  recognition.onresult = (event) => {
    const transcript = Array.from(event.results || []).map((result) => result[0]?.transcript || '').join(' ');
    const parsed = parseVoiceItems(transcript);
    if (!parsed.length) { showToast('Δεν κατάλαβα κάποιο προϊόν. Δοκίμασε ξανά.'); return; }
    for (const entry of parsed) state.shopping.push(createShoppingItem({ name: entry.name, quantity: entry.quantity }));
    if (persist()) { renderApp(); showToast(t('Προστέθηκαν: {names}', { names: parsed.map((entry) => entry.name).join(', ') })); }
  };
  recognition.onerror = (event) => { showToast(event?.error === 'not-allowed' ? 'Δεν δόθηκε άδεια για το μικρόφωνο.' : 'Η φωνητική προσθήκη απέτυχε. Δοκίμασε ξανά.'); };
  recognition.onend = () => { recognition = null; document.querySelector('[data-action="voice-add"]')?.classList.remove('is-listening'); };
  try { recognition.start(); } catch { recognition = null; button.classList.remove('is-listening'); }
}

// ---------- Scan receipt (Greek e-receipts via the QR's provider link) ----------
const PROXY_KEY = 'spitothiki:receiptProxy';
const DEFAULT_PROXY = 'https://spitothiki-receipt-proxy.cornerstore553.workers.dev';
const storedProxy = () => { try { return localStorage.getItem(PROXY_KEY) || ''; } catch { return ''; } };
const receiptProxy = () => storedProxy() || DEFAULT_PROXY;
let receiptState = { step: 'start' };
let receiptTarget = '';
const photoButtons = (mode = '') => {
  const cam = mode === 'fuel' ? t('Φωτογραφία για λίτρα & πρατήριο') : t('Φωτογραφία απόδειξης');
  return `<div class="settings-actions receipt-photo-actions"><label class="button button-quiet file-button"><span>📸 ${escapeHtml(cam)}</span><input type="file" accept="image/*" capture="environment" class="visually-hidden" data-receipt-photo id="receipt-photo-camera"></label><label class="button button-quiet file-button"><span>🖼️ ${escapeHtml(t('Από τη συλλογή'))}</span><input type="file" accept="image/*" class="visually-hidden" data-receipt-photo id="receipt-photo-file"></label></div>`;
};

async function loadReceiptPhoto(file) {
  if (!file) return;
  // v1.9.60: anonymous duration + coarse fail reason for the scan count; what was read prefills manual entry on failure.
  const photoStarted = Date.now();
  const photoMs = () => Date.now() - photoStarted;
  let photoRead = null;
  // Keep a scanned ΑΑΔΕ receipt so a second photo (for litres / station) can be merged with the QR total.
  const previous = (receiptState.receipt && receiptState.step !== 'start' && receiptState.step !== 'loading') ? { ...receiptState } : null;
  receiptState = { step: 'loading', photo: true, progress: '' };
  renderReceipt();
  let toll = null;
  let link = '';
  try {
    // 1) A QR link or toll barcode in the photo beats OCR — unless we already have an ΑΑΔΕ receipt, or the
    //    QR itself is a cash-register link that has no litres (we still OCR and merge).
    const loading = document.querySelector('#receipt-loading');
    if (loading) loading.textContent = t('Αναζήτηση QR / barcode στη φωτογραφία…');
    const codes = await decodeImageCodes(file).catch(() => []);
    link = codes.find(isUrlCode) || '';
    const aadeLink = link && classifyReceiptUrl(link).kind === 'aade';
    const billCode = codes.find((c) => routeCode(c).route === 'bill');
    if (billCode && !previous) { applyBillParsed(routeCode(billCode).bill, 'code'); return; }
    if (link && !previous && !aadeLink && receiptTarget !== 'transport') { loadReceipt(link); return; }
    toll = codes.map(parseTollBarcode).find(Boolean) || null;
  } catch {}
  try {
    const { ocrReceipt, photoError } = await import('./receipt-photo.js').catch((error) => { throw Object.assign(new Error(error?.message || 'Η αναγνώριση απέτυχε.'), { code: 'ocr_load' }); });
    const result = await ocrReceipt(file, {
      recognizeImpl: window.__spitoOcrMock, decodeImpl: window.__spitoBillCodesMock,
      onProgress: (m) => {
        const el = document.querySelector('#receipt-loading');
        if (!el) return;
        el.textContent = m.status === 'recognizing text' ? t('Αναγνώριση κειμένου… {pct}%', { pct: Math.round((m.progress || 0) * 100) })
          : m.status === 'orientation' ? t('Αναγνώριση κειμένου… (περιστροφή {angle}°)', { angle: m.angle }) : t('Φόρτωση αναγνώρισης κειμένου (μόνο την πρώτη φορά)…');
      }
    });
    photoRead = result?.parsed || null;
    // 2) Toll receipt: barcode data (if read) + amount from the OCR text, or everything from the text
    //    (printed digits under a defective barcode, and/or station/date/amount lines). Prefer this
    //    even if the till-text parser also picked up a couple of lines.
    if (toll) { tollToTransport({ ...toll, amount: tollAmountFromText(result?.text) }, 'photo'); return; }
    const tollText = parseTollText(result?.text);
    if (tollText) { tollToTransport(tollText, 'photo'); return; }
    const bill = parseBillText(result?.text || '');
    if (!previous && receiptTarget !== 'transport' && isUtilityBill(bill)) { applyBillParsed(bill, 'ocr'); return; }
    let qrReceipt = previous?.receipt && previous.receipt.format === 'AADE' ? previous.receipt : null;
    if (!qrReceipt && link && classifyReceiptUrl(link).kind === 'aade') {
      try { qrReceipt = await fetchReceipt(link, { proxy: receiptProxy() }); }
      catch { if (!previous?.receipt && !result.parsed.lines.length && !result.parsed.total) { loadReceipt(link); return; } }
    }
    const photo = result.parsed;
    const merged = qrReceipt ? mergeAadePhoto(qrReceipt, photo, result.text) : null;
    const useFuel = merged && (merged.guess?.type === 'fuel' || receiptTarget === 'transport' || previous?.target === 'transport');
    if (useFuel) {
      const receipt = merged.receipt;
      const id = previous?.id || await receiptId(receipt, receipt.sourceUrl);
      const duplicate = (state.receipts || []).find((entry) => entry.id === id && !isStaleReceipt(entry, state));
      receiptState = { step: 'review', receipt, id, duplicate, photo: true, trip: tripForReceipt(state.trips || [], receipt), target: receiptTarget || previous?.target || '', guess: merged.guess, totalMismatch: merged.totalMismatch, photoTotal: merged.photoTotal };
      reportScan({ receipt, text: result.text, success: true, via: 'photo', proxied: false, ms: photoMs() });
      renderReceipt();
      return;
    }
    const receipt = photo;
    if (!receipt.lines.length && !receipt.total) {
      if (link && !previous) { loadReceipt(link); return; }
      throw photoError('Δεν βρέθηκαν είδη στη φωτογραφία. Δοκίμασε πιο καθαρή, ίσια λήψη με καλό φως.', 'no_items_no_total');
    }
    const id = previous?.id || await receiptId(receipt, `photo:${receipt.issuerName}`);
    const duplicate = (state.receipts || []).find((entry) => entry.id === id);
    receiptState = { step: 'review', receipt, id, duplicate, photo: true, trip: tripForReceipt(state.trips || [], receipt), target: receiptTarget, guess: classifyReceipt(receipt, result.text) };
    reportScan({ receipt, text: result.text, success: true, via: 'photo', proxied: false, ms: photoMs() });
  } catch (error) {
    if (toll) { tollToTransport(toll, 'photo'); return; }
    if (previous?.receipt) {
      receiptState = { ...previous, error: t(error.message || 'Η αναγνώριση απέτυχε.') };
      renderReceipt();
      return;
    }
    reportScan({ receipt: {}, success: false, via: 'photo', proxied: false, ms: photoMs(), reason: scanFailReason(error?.code) });
    // v1.9.60: a failed photo goes straight to «Έξοδο με το χέρι», with whatever was read (date, shop) filled in.
    if (receiptTarget !== 'transport') { openManualExpense(photoFailPrefill(photoRead, localDateKey())); return; }
    receiptState = { step: 'start', error: t(error.message || 'Η αναγνώριση απέτυχε.') };
  }
  renderReceipt();
}

// A code read in receipt mode: provider/AADE link → fetch; known toll barcode → transport entry; else explain.
function receiptCode(code) {
  const value = String(code || '').trim();
  if (isUrlCode(value)) { loadReceipt(value); return; }
  const toll = parseTollBarcode(value);
  if (toll) { tollToTransport(toll); return; }
  if (routeCode(value).route === 'bill') { navigate('bills'); openBillDialog(); applyBillCode(value); return; }
  const till = parseStoreReceiptBarcode(value);
  if (till) { receiptState = { step: 'start', error: t('Διάβασα τον barcode του ταμείου ({date}), όχι το QR. Αυτός ο barcode δεν έχει τα είδη της απόδειξης, γι’ αυτό δεν μπορεί να ανοίξει. Σκάναρε το QR της απόδειξης (συνήθως κάτω δεξιά) ή βγάλε της φωτογραφία.', { date: formatDate(till.date) }), raw: value.slice(0, 120) }; renderReceipt(); return; }
  receiptState = { step: 'start', error: t('Αυτός ο κωδικός δεν είναι το QR της απόδειξης (μπορεί να είναι κάρτα πόντων ή ο barcode του ταμείου). Σκάναρε το QR της απόδειξης ή βγάλε φωτογραφία την απόδειξη.'), raw: value.slice(0, 120) };
  renderReceipt();
}

// v1.9.39: an AADE cash-register QR only has the amount; the shop name comes from the AADE check page a moment later.
// It fills the shop only if nothing was typed there yet, and never changes the amount, date or receipt id.
async function fillAadeShop(receipt) {
  const shop = await fetchAadeShop(receipt.sourceUrl, { proxy: receiptProxy() }).catch(() => null);
  if (!shop?.issuerName || receiptState.receipt !== receipt || receipt.issuerName) return;
  receipt.issuerName = shop.issuerName;
  if (shop.issuerAddress) receipt.issuerAddress = shop.issuerAddress;
  if (receiptState.step === 'manual' && receiptState.manual) {
    const input = document.querySelector('#manual-store');
    if (!receiptState.manual.store && (!input || !input.value.trim())) {
      receiptState.manual.store = shop.issuerName;
      if (input) { input.value = shop.issuerName; if (input.form?.elements.category) input.dispatchEvent(new Event('input', { bubbles: true })); }
      applyExpCatMemory(document.querySelector('#manual-expcat'), receipt.issuerVat, shop.issuerName);
    }
  } else if (receiptState.step === 'review') {
    const el = document.querySelector('#receipt-store');
    if (el) el.textContent = shop.issuerName;
    applyExpCatMemory(document.querySelector('#review-expcat'), receipt.issuerVat, shop.issuerName);
  }
}

function tollToTransport(toll, via = 'barcode') {
  // v1.9.39: one anonymous count per toll scan (type toll + operator name only; no receipt number, time or amount).
  reportScan({ receipt: { issuerName: toll.operator || '' }, success: true, via, proxied: false, ...takeScanTiming() });
  if ((state.receipts || []).some((r) => r.id === toll.id) || (state.transport || []).some((e) => e.receiptId === toll.id)) {
    receiptState = { step: 'start', error: t('Αυτή η απόδειξη διοδίων ({no}) έχει ήδη καταχωρηθεί.', { no: toll.receiptNo }) };
    renderReceipt();
    return;
  }
  transportDraft = { type: 'tolls', amount: toll.amount || lastTollAmount(state.transport || []), date: toll.date, note: `${toll.operator} · ${toll.time.slice(0, 5)} · #${toll.receiptNo}`, receiptId: toll.id, fromReceipt: true, tollBarcode: true, amountFromOcr: Boolean(toll.amount) };
  receiptState = { step: 'start' };
  renderReceipt();
  document.querySelector('#receipt-dialog')?.close();
  navigate('transport');
  requestAnimationFrame(() => { const el = document.querySelector('#transport-amount'); el?.focus(); el?.select?.(); document.querySelector('#transport-add')?.scrollIntoView({ block: 'center' }); });
}

function openReceiptDialog(target = '') {
  receiptTarget = target;
  receiptState = { step: 'start' };
  renderReceipt();
  document.querySelector('#receipt-dialog').showModal();
}

function openReceiptFromText(raw) {
  const error = receiptLinkError(raw);
  if (error) {
    receiptState = { step: 'start', link: String(raw || '').trim(), error: t(error) };
    renderReceipt();
    return;
  }
  receiptCode(extractReceiptLink(raw));
}

async function pasteReceiptLink() {
  try {
    const text = await navigator.clipboard.readText();
    openReceiptFromText(text);
  } catch {
    showToast(t('Δεν μπόρεσα να διαβάσω το πρόχειρο. Επικόλλησε το λινκ με το χέρι.'));
  }
}

let pendingSharedReceipt = null;
function takeSharedReceipt() {
  const params = new URLSearchParams(location.search);
  const fromPath = /\/share-target\/?$/.test(location.pathname);
  if (params.has('share-target') || fromPath) {
    const shared = [params.get('url'), params.get('text'), params.get('title')].filter(Boolean).join('\n');
    if (shared) pendingSharedReceipt = shared;
    const path = fromPath ? location.pathname.replace(/share-target\/?$/, '') || '/' : location.pathname;
    history.replaceState(null, '', `${path}${location.hash}`);
  }
  if (!pendingSharedReceipt) return;
  if (!authKnown(syncStatus)) return;
  const onboard = document.querySelector('#onboard-dialog');
  if (onboard?.open) { onboard.addEventListener('close', () => takeSharedReceipt(), { once: true }); return; }
  const text = pendingSharedReceipt;
  pendingSharedReceipt = null;
  openReceiptDialog();
  openReceiptFromText(text);
}

async function loadReceipt(link, { fromQueue = false } = {}) {
  receiptState = { step: 'loading', link: String(link || '').trim() };
  renderReceipt();
  const timing = takeScanTiming();
  const started = nowMs();
  const total = () => ({ ...timing, ms: Math.round((timing.ms || 0) + nowMs() - started) });
  try {
    if (navigator.onLine === false) throw Object.assign(new Error('Δεν υπάρχει σύνδεση στο internet.'), { cors: true });
    const receipt = await fetchReceipt(receiptState.link, { proxy: receiptProxy() });
    reportScan({ receipt, success: true, via: receipt.via, proxied: receipt.proxied, ...total() });
    if (fromQueue || loadQueue().some((e) => e.link === receiptState.link)) saveQueue(dequeue(loadQueue(), receiptState.link));
    const id = await receiptId(receipt, receipt.sourceUrl);
    // v1.9.7: a saved record whose expenses were all deleted no longer blocks scanning it again.
    const duplicate = (state.receipts || []).find((entry) => entry.id === id && !isStaleReceipt(entry, state));
    const related = duplicate ? null : findRelatedReceipt(receipt, state.receipts || [], id);
    // v1.8.0: a scan with neither items nor an amount (ΑΑΔΕ cash-register QR) asks for the amount — never a 0 € expense.
    // Also when the scan started from Μετακινήσεις: skipping the form used to show 0,00 €.
    if (shouldAskAmount(receipt, { duplicate })) {
      receiptState = { step: 'manual', receipt, id, guess: classifyReceipt(receipt), target: receiptTarget, manual: { id, url: receipt.sourceUrl, format: receipt.format, date: receipt.date, store: receipt.issuerName, reason: 'aade' } };
    } else receiptState = { step: 'review', receipt, id, duplicate, related, trip: tripForReceipt(state.trips || [], receipt), target: receiptTarget, guess: classifyReceipt(receipt) };
    if (receipt.format === 'AADE' && !receipt.issuerName) fillAadeShop(receipt);
  } catch (error) {
    reportScan({ receipt: {}, success: false, via: error.via, proxied: error.proxied, ...total() });
    receiptState = { step: 'start', link: receiptState.link, error: t(error.message || 'Η αναζήτηση απέτυχε.'), unsupported: Boolean(error.unsupported), cors: Boolean(error.cors), canQueue: Boolean(error.cors) && !error.status && !/πολλές αναζητήσεις/i.test(error.message || '') };
  }
  renderReceipt();
}

function renderReceiptStart() {
  const { link = '', error = '', cors = false, canQueue = false } = receiptState;
  const manualButton = (primary) => `<button class="button ${primary ? 'button-primary' : 'button-quiet'}" type="button" data-action="receipt-manual" id="${primary ? 'receipt-manual-error' : 'receipt-manual'}">＋ ${escapeHtml(t('Έξοδο με το χέρι'))}</button>`;
  return `${renderQueueNote()}<p class="field-hint">Σκάναρε το QR code της ηλεκτρονικής απόδειξης ή επικόλλησε τον σύνδεσμό του. Θα δεις τα είδη πριν μπουν οπουδήποτε.</p>
    <p class="field-hint receipt-qr-hint" id="receipt-qr-hint">💡 ${escapeHtml(t('Σκάναρε το QR της απόδειξης, όχι την κάρτα πόντων ή το barcode του ταμείου.'))}</p>
    <div class="settings-actions"><button class="button button-primary" type="button" data-action="receipt-scan">📷 Σάρωση QR</button>${error ? '' : manualButton(false)}</div>
    <p class="field-hint">Χωρίς QR παρόχου (π.χ. ταμειακή με QR της ΑΑΔΕ); Βγάλε φωτογραφία την απόδειξη και θα διαβαστούν τα είδη στη συσκευή σου.</p>${photoButtons()}
    <label class="field-label" for="receipt-link-input">🔗 ${escapeHtml(t('Επικόλληση λινκ απόδειξης'))}</label>
    <form id="receipt-link-form" class="store-form receipt-link-form" novalidate><input class="field-input" id="receipt-link-input" name="link" type="text" inputmode="url" value="${escapeHtml(link)}" placeholder="https://… (σύνδεσμος απόδειξης)" aria-label="${escapeHtml(t('Σύνδεσμος απόδειξης'))}" autocomplete="off">${navigator.clipboard?.readText ? `<button class="button button-quiet" type="button" data-action="receipt-paste-link" id="receipt-paste-link">${escapeHtml(t('Επικόλληση'))}</button>` : ''}<button class="button button-quiet" type="submit">${escapeHtml(t('Άνοιγμα'))}</button></form>
    ${error ? `<div class="receipt-fail" id="receipt-fail"><p class="form-error" id="receipt-error" role="alert">${escapeHtml(error)}</p><p class="field-hint">${escapeHtml(t('Χωρίς απόδειξη ή δεν διαβάζεται; Γράψε απλώς το ποσό:'))}</p><div class="settings-actions">${manualButton(true)}</div></div>` : ''}${receiptState.raw ? `<p class="field-hint" id="receipt-raw-code"><small>${escapeHtml(t('Διαβάστηκε:'))} <code data-no-i18n>${escapeHtml(receiptState.raw)}</code> (${receiptState.raw.length})</small></p>` : ''}
    ${error && canQueue && link ? `<div class="alert-banner" id="receipt-save-later-box"><p>${escapeHtml(t('Χωρίς σύνδεση; Κράτα την απόδειξη και θα ανοίξει μόνη της μόλις επιστρέψει το internet.'))}</p><div class="settings-actions"><button class="button button-primary" type="button" data-action="receipt-save-later" id="receipt-save-later">💾 ${escapeHtml(t('Αποθήκευση για αργότερα'))}</button></div></div>` : ''}
    ${cors && !receiptProxy() ? '<p class="field-hint">Αν δεν ανοίγει, δοκίμασε τη φωτογραφία της απόδειξης.</p>' : ''}`;
}

function renderTripLink() {
  const { trip, receipt, duplicate } = receiptState;
  if (!trip || duplicate) return '';
  const diff = Math.round((receipt.total - trip.total) * 100) / 100;
  return `<div class="alert-banner receipt-trip" id="receipt-trip" role="status"><p>${escapeHtml(t('Ταιριάζει με το καλάθι «{store}» ({date}): εκτίμηση {estimate}, απόδειξη {total} ({diff}).', { store: trip.storeName || t('Καλάθι'), date: formatDate(trip.date), estimate: money(trip.total), total: money(receipt.total), diff: `${diff >= 0 ? '+' : ''}${money(diff)}` }))}</p>
    <label class="check-row"><input type="checkbox" name="linkTrip" checked form="receipt-review-form"> <span>${escapeHtml(t('Σύνδεση με το καλάθι: τα έξοδα της απόδειξης αντικαθιστούν την εκτίμηση (χωρίς διπλή καταμέτρηση)'))}</span></label></div>`;
}

// v1.9.7: the receipt says it replaces an already-saved order slip («Σχετικά παραστατικά») → ask, pre-ticked.
function renderRelatedOffer() {
  const { related, duplicate } = receiptState;
  if (!related || duplicate) return '';
  return `<div class="alert-banner receipt-related" id="receipt-related" role="status"><p>${escapeHtml(t('Αυτή η απόδειξη αντικαθιστά το δελτίο παραγγελίας που έχεις ήδη καταχωρήσει ({store}, {date}, {total}).', { store: related.store || t('Κατάστημα'), date: formatDate(related.date), total: money(related.total) }))}</p>
    <label class="check-row"><input type="checkbox" name="replaceRelated" id="receipt-replace-related" checked form="receipt-review-form"> <span>${escapeHtml(t('Αντικατάσταση του δελτίου (χωρίς διπλό έξοδο)'))}</span></label></div>`;
}


function rememberedCatFor(issuerVat, store) {
  return rememberedExpenseCategory(state.receipts || [], expCats(), { issuerVat, store });
}
const expCatMemoryHint = (id, suggested) => `<p class="field-hint expcat-memory-hint" id="${id}"${suggested ? '' : ' hidden'}>${suggested ? escapeHtml(t('Προτάθηκε από την προηγούμενη απόδειξη του ίδιου καταστήματος')) : ''}</p>`;
function syncExpCatMemoryHint(root, suggested) {
  const hint = root?.querySelector?.('.expcat-memory-hint');
  if (!hint) return;
  hint.hidden = !suggested;
  hint.textContent = suggested ? t('Προτάθηκε από την προηγούμενη απόδειξη του ίδιου καταστήματος') : '';
}
// Update the select only if the user has not picked something else.
function applyExpCatMemory(sel, issuerVat, store) {
  if (!sel || sel.dataset.userSet === '1') return;
  const suggested = rememberedCatFor(issuerVat, store);
  if (sel.dataset.suggested !== undefined && sel.value && sel.value !== (sel.dataset.suggested || '')) return;
  sel.value = suggested;
  sel.dataset.prev = suggested;
  sel.dataset.suggested = suggested;
  syncExpCatMemoryHint(sel.form || sel.closest('form') || sel.parentElement, suggested);
}

function receiptPaidCashRow(checked = false, { id = 'receipt-paid-cash' } = {}) {
  return `<label class="check-row" for="${id}"><input type="checkbox" id="${id}" name="paidCash" ${checked ? 'checked' : ''}> <span>${escapeHtml(t('Πληρώθηκε με μετρητά'))} <small class="field-hint">— ${escapeHtml(t('δεν μετράει στον στόχο ηλεκτρονικών πληρωμών'))}</small></span></label>`;
}
function receiptReviewPaidCashRow() {
  return receiptPaidCashRow(isMarkedCash(receiptState.receipt || {}), { id: 'review-paid-cash' });
}
function receiptReviewExpCatFields() {
  const receipt = receiptState.receipt || {};
  const suggested = rememberedCatFor(receipt.issuerVat, receipt.issuerName);
  return `<div id="receipt-review-expcat"><label class="field-label" for="review-expcat">${escapeHtml(t('Κατηγορία εξόδου'))}</label><select class="field-input expcat-select" id="review-expcat" name="expenseCategory" data-prev="${escapeHtml(suggested)}" data-suggested="${escapeHtml(suggested)}">${expCatOptions(suggested, 'receipt')}</select>${expCatMemoryHint('review-expcat-memory', suggested)}${expCatHint('review-expcat-hint')}${expCatInlineRow()}</div>`;
}
function renderReceiptReview() {
  const { receipt, duplicate } = receiptState;
  const store = receipt.issuerName || (receipt.issuerVat ? t('ΑΦΜ {vat}', { vat: receipt.issuerVat }) : t('Άγνωστο κατάστημα'));
  const head = `<div class="receipt-summary"><div><strong class="product-name" id="receipt-store">${escapeHtml(store)}</strong><span class="field-hint">${escapeHtml(receipt.date ? formatDate(receipt.date) : '')}${receipt.lines.length ? ` · ${escapeHtml(t('{count} είδη', { count: receipt.lines.length }))}` : ''}</span></div><strong class="big-number" id="receipt-total">${escapeHtml(money(receipt.total))}</strong></div>`;
  const dup = duplicate ? `<div class="alert-banner" id="receipt-duplicate" role="status"><p>${escapeHtml(t('Αυτή η απόδειξη είναι ήδη καταχωρημένη ({date}, {total}). Τη βρίσκεις στις «🧾 Αποδείξεις».', { date: formatDate(String(duplicate.importedAt || duplicate.date || '').slice(0, 10)), total: money(duplicate.total) }))}</p><div class="settings-actions"><button class="button button-quiet" type="button" data-action="receipt-save-anyway" id="receipt-save-anyway">${escapeHtml(t('Αποθήκευση ξανά'))}</button></div></div>` : '';
  if (!receipt.lines.length) {
    const fuelPhoto = receiptState.target === 'transport' || receiptState.guess?.type === 'fuel';
    const mismatch = receiptState.totalMismatch ? `<div class="alert-banner" id="receipt-total-mismatch" role="status"><p>${escapeHtml(t('Το σύνολο της φωτογραφίας ({photo}) διαφέρει από το QR ({qr}) — κρατήθηκε το ποσό του QR.', { photo: money(receiptState.photoTotal), qr: money(receipt.total) }))}</p></div>` : '';
    const aadeNote = receiptState.guess?.liters
      ? t('Διαβάστηκαν {liters} λίτρα ({ppl} €/λίτρο). Έλεγξε και καταχώρισέ τα στις Μετακινήσεις.', { liters: fmtNum(receiptState.guess.liters, 2), ppl: fmtNum(receiptState.guess.ppl || 0, 3) })
      : fuelPhoto
        ? t('Το QR έχει το ποσό, όχι τα λίτρα. Βγάλε φωτογραφία την απόδειξη για λίτρα, τιμή/λίτρο και πρατήριο.')
        : t('Οι αποδείξεις με QR της ΑΑΔΕ (ταμειακές) δεν περιέχουν τα είδη στο QR, μόνο το σύνολο. Για να περάσουν τα είδη, βγάλε φωτογραφία την απόδειξη — ή κατέγραψε μόνο το ποσό ως έξοδο.');
    const toTransport = receiptState.target === 'transport' || ['tolls', 'fuel'].includes(receiptState.guess?.type);
    return `${head}${dup}${mismatch}${renderRelatedOffer()}${renderTransportReceiptOffer()}${renderTripLink()}<p class="field-hint" id="receipt-aade-note">${escapeHtml(aadeNote)}</p>${photoButtons(fuelPhoto ? 'fuel' : '')}
      <form id="receipt-review-form" novalidate><input type="hidden" name="mode" value="total">${toTransport ? '' : receiptReviewExpCatFields()}${toTransport ? '' : receiptReviewPaidCashRow()}<div class="dialog-actions"><button class="button button-quiet" type="button" data-action="receipt-reset">Πίσω</button><button class="button button-primary" type="submit" ${duplicate ? 'disabled' : ''}>${toTransport ? `🚗 ${escapeHtml(t('Καταχώριση στις Μετακινήσεις'))}` : 'Καταγραφή εξόδου'}</button></div></form>`;
  }
  const rows = receipt.lines.map((line, index) => `<div class="receipt-line${line.doubtful ? ' is-doubtful' : ''}" data-line="${index}"${line.doubtful ? ` title="${escapeHtml(t('Έλεγξε αυτή τη γραμμή: ποσότητα × τιμή δεν ταιριάζει με το ποσό.'))}"` : ''}><input class="shopping-check" type="checkbox" name="use" checked aria-label="${escapeHtml(t('Εισαγωγή: {name}', { name: line.name }))}">
    <input class="field-input receipt-name" name="name" value="${escapeHtml(line.name)}" maxlength="80" aria-label="Όνομα προϊόντος">
    <input class="field-input receipt-qty" name="quantity" type="number" min="0" step="0.001" value="${escapeHtml(line.quantity)}" aria-label="Ποσότητα"><select class="field-input receipt-unit" name="unit" aria-label="Μονάδα">${unitOptions(line.unit)}</select>
    <input class="field-input receipt-price" name="price" type="number" min="0" step="0.01" value="${escapeHtml(line.price.toFixed(2))}" aria-label="Τιμή">
    <select class="field-input receipt-category" name="category" aria-label="Είδος προϊόντος">${typeOptions(validType(line.category))}</select></div>`).join('');
  const doubtful = receipt.lines.filter((line) => line.doubtful).length;
  const photoNote = receiptState.photo ? `<p class="field-hint" id="receipt-photo-note">${escapeHtml(t('Διαβάστηκε από φωτογραφία — έλεγξε ονόματα και ποσά πριν την εισαγωγή.'))}${doubtful ? ` <strong class="doubtful-hint">${escapeHtml(t('{count} γραμμές θέλουν έλεγχο (σημειωμένες).', { count: doubtful }))}</strong>` : ''}${receipt.totalMismatch ? ` ${escapeHtml(t('Το άθροισμα των ειδών ({sum}) διαφέρει από το σύνολο.', { sum: money(receipt.linesTotal) }))}` : ''}</p>` : '';
  return `${head}${dup}${renderRelatedOffer()}${renderTransportReceiptOffer()}${renderTripLink()}${photoNote}<form id="receipt-review-form" novalidate><input type="hidden" name="mode" value="lines">
    <div class="receipt-lines" id="receipt-lines">${rows}</div>
    <label class="check-row"><input type="checkbox" name="toPantry"> <span>Πρόσθεσε αμέσως στο απόθεμα (χωρίς ερώτηση)</span></label>${receiptState.trip && !duplicate ? `<p class="field-hint">${escapeHtml(t('Τα προϊόντα του καλαθιού έχουν ήδη μπει στο απόθεμα.'))}</p>` : ''}
    <label class="check-row"><input type="checkbox" name="toSpending" checked> <span>Κατέγραψε τα έξοδα στο Σύνολο εξόδων</span></label>
    ${receiptReviewExpCatFields()}
    ${receiptReviewPaidCashRow()}
    <div class="dialog-actions"><button class="button button-quiet" type="button" data-action="receipt-reset">Πίσω</button><button class="button button-primary" type="submit" ${duplicate ? 'disabled' : ''}>Εισαγωγή</button></div></form>`;
}

// v1.8.0: «＋ Έξοδο με το χέρι»: amount, optional shop, date, expense category → saved like a receipt with only a total.
function photoFailNote(m) {
  const read = Boolean(m.amount || m.store || m.date);
  return '<div class="alert-banner" id="manual-photo-note" role="status"><p>📸 <strong>' + escapeHtml(t('Δεν μπόρεσα να διαβάσω την απόδειξη από τη φωτογραφία.')) + '</strong></p><p>'
    + escapeHtml(t(read ? 'Συμπλήρωσα ό,τι διάβασα. Γράψε το σύνολο της απόδειξης και πάτα «Αποθήκευση».' : 'Δεν πειράζει: γράψε απλώς το σύνολο της απόδειξης και πάτα «Αποθήκευση».')) + '</p></div>';
}
function renderReceiptManual() {
  const m = receiptState.manual || {};
  const stores = [...new Set((state.stores || []).map((s) => s.name).filter(Boolean))].slice(0, 50);
  let note = m.reason === 'aade'
    ? `<p class="alert-banner" id="manual-aade-note" role="status">${escapeHtml(t('Αυτό το QR (ταμειακή μηχανή, ΑΑΔΕ) δεν έχει μέσα το ποσό ούτε τα είδη. Γράψε το σύνολο της απόδειξης.'))}</p>`
    : `<p class="field-hint" id="manual-note">${escapeHtml(t('Για ψώνια χωρίς απόδειξη: σούπερ μάρκετ, κρεοπωλείο, λαϊκή… Μετράει στα έξοδα του μήνα.'))}</p>`;
  if (m.reason === 'photo') note = photoFailNote(m);
  const toTransport = receiptState.target === 'transport';
  const suggested = toTransport ? '' : rememberedCatFor(receiptState.receipt?.issuerVat, m.store || receiptState.receipt?.issuerName);
  const transport = !toTransport && m.reason === 'aade' && receiptState.receipt ? `<button class="button button-quiet" type="button" data-action="receipt-to-transport" id="manual-to-transport">🚗 ${escapeHtml(t('Είναι καύσιμα / διόδια'))}</button>` : '';
  const cats = toTransport ? '' : `<label class="field-label" for="manual-group">${escapeHtml(t('Είδος προϊόντος'))}</label><select class="field-input" id="manual-group" name="category">${groupOptions(m.category || guessManualCategory(m.store) || 'Άλλο')}</select>
    <label class="field-label" for="manual-expcat">${escapeHtml(t('Κατηγορία εξόδου'))}</label><select class="field-input expcat-select" id="manual-expcat" name="expenseCategory" data-prev="${escapeHtml(suggested)}" data-suggested="${escapeHtml(suggested)}">${expCatOptions(suggested, 'receipt')}</select>${expCatMemoryHint('manual-expcat-memory', suggested)}${expCatHint('manual-expcat-hint')}${expCatInlineRow()}`;
  const saveLabel = toTransport ? `🚗 ${escapeHtml(t('Καταχώριση στις Μετακινήσεις'))}` : escapeHtml(t('Αποθήκευση'));
  return `${note}<form id="receipt-manual-form" novalidate>
    <label class="field-label" for="manual-amount">${escapeHtml(t('Ποσό (€)'))}</label><input class="field-input" id="manual-amount" name="amount" type="number" min="0.01" max="100000" step="0.01" inputmode="decimal" required placeholder="€" value="${escapeHtml(m.amount ?? '')}">
    <label class="field-label" for="manual-store">${escapeHtml(t('Κατάστημα (προαιρετικό)'))}</label><input class="field-input" id="manual-store" name="store" maxlength="80" autocomplete="off" list="manual-stores" placeholder="${escapeHtml(t('π.χ. Κρεοπωλείο, λαϊκή'))}" value="${escapeHtml(m.store || '')}"><datalist id="manual-stores">${stores.map((n) => `<option value="${escapeHtml(n)}"></option>`).join('')}</datalist>
    <label class="field-label" for="manual-date">${escapeHtml(t('Ημερομηνία'))}</label><input class="field-input" id="manual-date" name="date" type="date" required value="${escapeHtml(m.date || localDateKey())}" max="${escapeHtml(localDateKey())}">
    ${cats}
    ${receiptPaidCashRow(false, { id: 'manual-paid-cash' })}
    <p class="form-error" id="manual-error" role="alert" hidden></p>
    <div class="dialog-actions">${transport}<button class="button button-quiet" type="button" data-action="receipt-reset">${escapeHtml(t('Πίσω'))}</button><button class="button button-primary" type="submit" id="manual-save">${saveLabel}</button></div></form>
    ${m.reason === 'aade' ? `<p class="field-hint">${escapeHtml(t(receiptState.target === 'transport' ? 'Το QR έχει το ποσό, όχι τα λίτρα. Βγάλε φωτογραφία την απόδειξη για λίτρα, τιμή/λίτρο και πρατήριο.' : 'Θες και τα είδη; Βγάλε φωτογραφία την απόδειξη:'))}</p>${photoButtons(receiptState.target === 'transport' ? 'fuel' : '')}` : ''}`
    + (m.reason === 'photo' ? '<p class="field-hint" id="manual-photo-retry">' + escapeHtml(t('Ή δοκίμασε ξανά με πιο καθαρή, ίσια λήψη και καλό φως:')) + '</p>' + photoButtons() : '');
}
// v1.8.4: product group («Είδος προϊόντος» since v1.8.6), same groups/emoji as the items of a scanned receipt.
const groupOptions = (selected) => typeOptions(manualCategory(selected));
function openManualExpense(prefill = {}) {
  const dialog = document.querySelector('#receipt-dialog');
  if (!dialog.open) openReceiptDialog();
  receiptState = { step: 'manual', manual: { ...prefill } };
  renderReceipt();
  requestAnimationFrame(() => document.querySelector('#manual-amount')?.focus());
}
function saveManualExpense(form) {
  const m = receiptState.manual || {};
  const error = document.querySelector('#manual-error');
  const sel = form.elements.expenseCategory;
  const expenseCategory = sel ? (sel.value === '__new' ? sel.dataset.prev || '' : sel.value) : '';
  let entry;
  try {
    if (m.id && (state.receipts || []).some((r) => r.id === m.id)) throw new Error('Αυτή η απόδειξη έχει ήδη καταχωρηθεί.');
    entry = createManualExpense({ amount: form.elements.amount.value, store: form.elements.store.value, date: form.elements.date.value, category: form.elements.category?.value, expenseCategory, paidCash: Boolean(form.elements.paidCash?.checked), id: m.id, url: m.url, format: m.format === 'AADE' ? 'AADE' : 'manual' }, localDateKey());
  } catch (err) { error.textContent = t(err.message); error.hidden = false; form.elements.amount.focus(); return; }
  const next = addManualExpense(state, entry);
  state.receipts = next.receipts; state.purchases = next.purchases;
  if (!persist()) return;
  receiptState = { step: 'start' };
  document.querySelector('#receipt-dialog').close();
  renderApp();
  showToast(t('Καταχωρήθηκε έξοδο {amount}', { amount: `${money(entry.receipt.total)}${entry.receipt.store ? ` · ${entry.receipt.store}` : ''}` }));
}

function renderReceipt() {
  const body = document.querySelector('#receipt-body');
  if (!body) return;
  body.innerHTML = receiptState.step === 'manual' ? renderReceiptManual() : receiptState.step === 'loading' ? `<p class="field-hint" id="receipt-loading" role="status">${escapeHtml(t(receiptState.photo ? 'Φόρτωση αναγνώρισης κειμένου (μόνο την πρώτη φορά)…' : 'Φόρτωση απόδειξης…'))}</p>`
    : receiptState.step === 'review' ? renderReceiptReview() : renderReceiptStart();
  translateDom(body);
}

function importReceipt(form) {
  const { receipt, id, duplicate } = receiptState;
  if (!receipt || duplicate) return;
  const now = new Date().toISOString();
  const date = receipt.date || localDateKey();
  const storeName = receipt.issuerName || '';
  const knownStore = (state.stores || []).find((store) => storeName && normalizeSearch(store.name).trim() === normalizeSearch(storeName).trim());
  const extra = { receiptId: id, ...(storeName ? { storeName } : {}), ...(knownStore ? { storeId: knownStore.id } : {}) };
  state.purchases = [...(state.purchases || [])];
  let added = 0;
  let merged = 0;
  let spent = 0;
  const savedLines = [];
  let toPantry = false;
  const sel = form.elements.expenseCategory;
  const chosenCat = sel ? (sel.value === '__new' ? sel.dataset.prev || '' : sel.value) : '';
  let expenseCategory = '';
  if (form.elements.mode.value === 'total') {
    if (!(receipt.total > 0)) { receiptState = { ...receiptState, step: 'manual', manual: { id, url: receipt.sourceUrl, format: receipt.format, date: receipt.date, store: storeName, reason: 'aade' } }; renderReceipt(); return; }
    expenseCategory = chosenCat;
    state.purchases.push({ id: `pur-${id}`, rowId: '', name: storeName || t('Απόδειξη'), category: 'Άλλο', price: receipt.total, date, ...extra, ...(expenseCategory ? { expenseCategory } : {}), updatedAt: now });
    spent = receipt.total;
  } else {
    toPantry = form.elements.toPantry.checked;
    const toSpending = form.elements.toSpending.checked;
    if (toSpending) expenseCategory = chosenCat;
    for (const row of form.querySelectorAll('[data-line]')) {
      const field = (name) => row.querySelector(`[name="${name}"]`);
      if (!field('use').checked) continue;
      const name = field('name').value.trim();
      if (!name) continue;
      const quantity = Math.max(0, Number(field('quantity').value) || 0);
      const unit = field('unit').value;
      const category = field('category').value;
      const price = Math.max(0, Math.round((Number(field('price').value) || 0) * 100) / 100);
      savedLines.push({ name, quantity, unit, category, price });
      if (toPantry) {
        const existing = state.items.find((item) => normalizeSearch(item.name).trim() === normalizeSearch(name).trim() && normalizeUnit(item.unit) === unit);
        if (existing) { state.items = state.items.map((item) => item === existing ? { ...item, quantity: Math.min(MAX_QUANTITY, Math.round((Number(item.quantity) + quantity) * 1000) / 1000), updatedAt: now } : item); merged += 1; }
        else { state.items = [createPantryItem({ name, quantity, unit, category }), ...state.items]; added += 1; }
      }
      if (toSpending && price > 0) {
        state.purchases.push({ id: `pur-${id}-${row.dataset.line}`, rowId: '', name, category, price, date, ...extra, ...(expenseCategory ? { expenseCategory } : {}), updatedAt: now });
        spent += price;
      }
    }
  }
  const linkTrip = receiptState.trip && form.elements.linkTrip?.checked ? receiptState.trip : null;
  if (linkTrip) {
    state.purchases = state.purchases.filter((purchase) => purchase.tripId !== linkTrip.id);
    state.trips = (state.trips || []).map((trip) => (trip.id === linkTrip.id ? { ...trip, receiptId: id, receiptTotal: receipt.total, updatedAt: now } : trip));
  }
  // v1.9.7: replace the order slip this receipt supersedes (user ticked it), and any stale record with the same id.
  const replace = receiptState.related && form.elements.replaceRelated?.checked ? receiptState.related.id : '';
  if (replace) Object.assign(state, deleteReceipt(state, replace));
  const payment = paymentFromMethods(receipt.paymentMethods);
  const cash = paidCashWrite(Boolean(form.elements.paidCash?.checked), { payment, paymentMethods: receipt.paymentMethods });
  const refs = { ...(receipt.mark ? { mark: receipt.mark } : {}), ...(receipt.series ? { series: receipt.series } : {}), ...(receipt.number ? { number: receipt.number } : {}), ...(receipt.invoiceType ? { invoiceType: receipt.invoiceType } : {}) };
  state.receipts = [...(state.receipts || []).filter((r) => r.id !== id), { id, date, total: receipt.total, store: storeName, issuerVat: receipt.issuerVat || '', format: receipt.format, ...refs, lines: receipt.lines.length, items: receipt.lines.slice(0, 80).map((l) => ({ name: l.name, quantity: l.quantity, unit: l.unit, price: l.price })), ...(expenseCategory ? { expenseCategory } : {}), ...(payment ? { payment } : {}), ...cash, ...(receipt.sourceUrl ? { url: receipt.sourceUrl } : {}), importedAt: now }];
  skipEntriesSigninPrompt = true;
  const saved = persist();
  skipEntriesSigninPrompt = false;
  if (!saved) return;
  const linkedTrip = Boolean(receiptState.trip);
  document.querySelector('#receipt-dialog').close();
  renderApp();
  const stockCandidates = (!toPantry && !linkedTrip && savedLines.length && readReceiptStockPrompt())
    ? extractStockCandidates(savedLines)
    : { items: [], skippedCount: 0 };
  if (toPantry) {
    showToast(t('Απόδειξη: {added} νέα, {merged} ενημερώθηκαν, έξοδα {spent}.', { added, merged, spent: money(Math.round(spent * 100) / 100) }));
  } else {
    showToast(t('Καταχωρήθηκε έξοδο {amount}', { amount: `${money(Math.round((spent || receipt.total) * 100) / 100)}${storeName ? ` · ${storeName}` : ''}` }));
  }
  if (stockCandidates.items.length) openReceiptStockPrompt(stockCandidates.items, stockCandidates.skippedCount);
  // v1.9.14: also existing users: ask once after any saved receipt (not just the first).
  setTimeout(offerScanReminder, 1800);
  // v1.9.35: after the 3rd successful scan, a one-time sign-in prompt (after the scan reminder if that is still pending).
  offerSigninPrompt('scans', { delay: 2400 });
}


// v1.9.64: Receipt → pantry stock confirmation (non-blocking, noise-filtered, undoable, remember choice).
let receiptStockCandidates = [];
function openReceiptStockPrompt(candidates, skippedCount = 0) {
  const dlg = document.querySelector('#receipt-stock-dialog');
  const body = document.querySelector('#receipt-stock-body');
  if (!dlg || !body || !candidates?.length) return;
  receiptStockCandidates = candidates;
  const rows = candidates.map((item, idx) => {
    const existing = matchPantryItem(state.items, item);
    const badge = existing
      ? `<span class="receipt-stock-tag is-existing">${escapeHtml(t('Υπάρχει ήδη'))}</span>`
      : `<span class="receipt-stock-tag is-new">${escapeHtml(t('Νέο'))}</span>`;
    return `<div class="receipt-stock-row" data-stock-idx="${idx}">
      <input class="shopping-check" type="checkbox" name="use" checked aria-label="${escapeHtml(item.name)}">
      <div class="receipt-stock-info"><strong class="receipt-stock-name" data-no-i18n>${escapeHtml(item.name)}</strong>${badge}</div>
      <div class="receipt-stock-qty-wrap"><input class="field-input receipt-stock-qty" type="number" name="quantity" min="0.1" step="any" value="${escapeHtml(String(item.quantity))}" aria-label="${escapeHtml(t('Ποσότητα'))}"><span class="receipt-stock-unit" data-no-i18n>${escapeHtml(item.unit)}</span></div>
    </div>`;
  }).join('');
  const skippedNote = skippedCount > 0
    ? `<p class="field-hint receipt-stock-skipped">${escapeHtml(skippedCount === 1 ? t('Παραλείφθηκε 1 μη-είδος (π.χ. σακούλα ή εγγύηση).') : t('Παραλείφθηκαν {count} μη-είδη (π.χ. σακούλες ή εγγυήσεις).', { count: skippedCount }))}</p>`
    : '';
  body.innerHTML = `<p class="field-hint">${escapeHtml(t('Έλεγξε τα είδη που αναγνωρίστηκαν. Ξετίκαρε ό,τι δεν θέλεις ή άλλαξε ποσότητα.'))}</p>${skippedNote}
    <form id="receipt-stock-form" novalidate>
      <div class="receipt-stock-list" id="receipt-stock-list">${rows}</div>
      <label class="check-row receipt-stock-never"><input type="checkbox" name="neverAsk" id="receipt-stock-never"> <span>${escapeHtml(t('Να μην ξαναρωτηθώ'))}</span></label>
      <div class="dialog-actions">
        <button class="button button-quiet" type="button" data-action="receipt-stock-skip" id="receipt-stock-no">${escapeHtml(t('Όχι'))}</button>
        <button class="button button-primary" type="submit" id="receipt-stock-yes">${escapeHtml(t('Ναι'))}</button>
      </div>
    </form>`;
  translateDom(body);
  if (!dlg.open) dlg.showModal();
}

function closeReceiptStock(rememberNever = false) {
  const dlg = document.querySelector('#receipt-stock-dialog');
  if (rememberNever) setReceiptStockPrompt(false);
  receiptStockCandidates = [];
  if (dlg?.open) dlg.close();
}

function submitReceiptStock(form) {
  const neverAsk = Boolean(form.elements.neverAsk?.checked);
  const selected = [];
  for (const row of form.querySelectorAll('[data-stock-idx]')) {
    const idx = Number(row.dataset.stockIdx);
    const base = receiptStockCandidates[idx];
    if (!base) continue;
    const use = row.querySelector('[name="use"]');
    if (!use?.checked) continue;
    const qty = Number(row.querySelector('[name="quantity"]')?.value);
    if (!Number.isFinite(qty) || qty <= 0) continue;
    selected.push({ ...base, quantity: qty });
  }
  closeReceiptStock(neverAsk);
  if (!selected.length) return;
  const now = new Date().toISOString();
  const next = applyReceiptToPantry(state.items, selected, now);
  if (!next.added && !next.merged) return;
  let msg;
  if (next.added && next.merged) msg = next.merged === 1 ? t('Μπήκαν στην αποθήκη: {added} νέα, 1 ενημερώθηκε.', { added: next.added }) : t('Μπήκαν στην αποθήκη: {added} νέα, {merged} ενημερώθηκαν.', { added: next.added, merged: next.merged });
  else if (next.added) msg = next.added === 1 ? t('Μπήκε 1 νέο είδος στην αποθήκη.') : t('Μπήκαν {count} νέα είδη στην αποθήκη.', { count: next.added });
  else msg = next.merged === 1 ? t('Ενημερώθηκε 1 είδος στην αποθήκη.') : t('Ενημερώθηκαν {count} είδη στην αποθήκη.', { count: next.merged });
  undoable(msg, () => { state.items = next.items; if (!persist()) return; renderApp(); });
}

// v1.9.13: after the first scanned receipt, ask once whether to turn on the scan reminder (same path as the Settings checkbox).
const SCAN_PROMPT_KEY = 'spitothiki-scan-reminder-asked';
function offerScanReminder() {
  try { if (localStorage.getItem(SCAN_PROMPT_KEY)) return; } catch { return; }
  if (notifySettings().scanNudge || !notificationsSupported() || Notification.permission === 'denied') return;
  if (document.querySelector('dialog[open]')) { setTimeout(offerScanReminder, 2000); return; }
  const remember = (answer) => { try { localStorage.setItem(SCAN_PROMPT_KEY, answer); } catch {} };
  showChoice({ title: 'Να σου θυμίζω να σκανάρεις τα ψώνια σου;', message: t('Υπενθύμιση σκαναρίσματος, αν δεν σκανάρεις 7 μέρες (το πολύ μία την εβδομάδα)'), choices: [
    { label: 'Ναι', primary: true, run: async () => {
      remember('yes');
      const s = notifySettings();
      if (s.enabled && Notification.permission === 'granted') { saveNotifySettings({ scanNudge: true }); scheduleBackgroundSnapshot(); showToast(t('Η υπενθύμιση σκαναρίσματος ενεργοποιήθηκε.')); return; }
      saveNotifySettings({ scanNudge: true });
      await enableNotifications();
      if (Notification.permission !== 'granted') { saveNotifySettings({ scanNudge: false }); return; }
      scheduleBackgroundSnapshot();
      showToast(t('Η υπενθύμιση σκαναρίσματος ενεργοποιήθηκε.'));
    } },
    { label: 'Όχι, ευχαριστώ', run: () => remember('no') },
  ] });
}

function renderReceiptSettingsCard() {
  return `<section class="panel settings-card" id="receipt-settings"><span class="stat-icon">🧾</span><h2>Σάρωση απόδειξης</h2><p>Οι ηλεκτρονικές αποδείξεις διαβάζονται απευθείας από τον πάροχο. Για παρόχους που δεν το επιτρέπουν, χρησιμοποιείται ένας μικρός ιδιωτικός βοηθητικός server που δεν αποθηκεύει κανένα στοιχείο.</p>
    <form id="proxy-form" class="store-form" novalidate><input class="field-input" name="proxy" type="url" value="${escapeHtml(storedProxy())}" placeholder="${DEFAULT_PROXY}" data-no-i18n aria-label="Διεύθυνση proxy"><button class="button button-quiet" type="submit">Αποθήκευση</button></form>
    <p class="field-hint">${escapeHtml((state.receipts || []).length ? t('Έχουν εισαχθεί {count} αποδείξεις.', { count: state.receipts.length }) : t('Δεν έχει εισαχθεί καμία απόδειξη ακόμα.'))}</p></section>`;
}

// ---------- What do I cook? ----------
let onlineRecipes = { key: '', state: 'idle', list: [] };
let shownRecipes = [];

const recipeKey = () => Object.entries(pantryIngredients(state.items, localDateKey())).map(([id, entry]) => `${id}:${entry.urgency}`).sort().join(',');

function loadOnlineRecipes() {} // v1.3: only built-in Greek & raw recipes (no foreign online source)

function missingNames(recipe) {
  const lang = getLang();
  return [...recipe.missing.map((id) => ingredientName(id, lang)), ...(recipe.missingRaw || [])];
}

// «📅 Στο πρόγραμμα»: pick a day (next 7 days); goes to lunch, else dinner, else breakfast.
function recipeToPlan(recipeId) {
  const recipe = BUILTIN_RECIPES.find((entry) => entry.id === recipeId);
  if (!recipe) return;
  const today = localDateKey();
  const days = Array.from({ length: 7 }, (_, i) => shiftDays(today, i));
  const taken = new Set((state.meals || []).map((meal) => meal.id));
  showChoice({ title: 'Σε ποια μέρα;', message: recipe.name[getLang()] || recipe.name.el, choices: days.map((date, i) => ({ label: i === 0 ? `${t('Σήμερα')} · ${dayLabel(date)}` : dayLabel(date), primary: i === 0, run: () => {
    const slot = ['lunch', 'dinner', 'breakfast'].find((s) => !taken.has(`meal-${date}-${s}`)) || 'lunch';
    saveMeal(createMeal({ date, slot, recipe: { source: 'builtin', ...recipe } }));
    showToast(t('Μπήκε στο πρόγραμμα: {day} · {slot}', { day: dayLabel(date), slot: t(SLOT_LABELS[slot]) }));
  } })) });
}

function addMissingToList(recipeId) {
  const recipe = shownRecipes.find((entry) => entry.id === recipeId);
  if (!recipe) return;
  const pendingNames = new Set(state.shopping.filter((row) => !row.checked).map((row) => normalizeSearch(row.name).trim()));
  const names = missingNames(recipe).filter((name) => !pendingNames.has(normalizeSearch(name).trim()));
  if (!names.length) { showToast('Όλα τα υλικά είναι ήδη στη λίστα.'); return; }
  for (const name of names) state.shopping.push(createShoppingItem({ name: name.charAt(0).toLocaleUpperCase() + name.slice(1) }));
  if (persist()) { renderApp(); showToast(t('Μπήκαν στη λίστα: {names}', { names: names.join(', ') })); }
}

function renderRecipeCard(recipe, pantry) {
  const lang = getLang();
  const chip = (id, kind) => {
    const urgent = kind === 'have' && pantry[id]?.urgency >= 1;
    return `<span class="ingredient-chip ${kind}${urgent ? ' urgent' : ''}">${kind === 'have' ? (urgent ? '◷' : '✓') : '+'} ${escapeHtml(ingredientName(id, lang))}</span>`;
  };
  const missingCount = recipe.missing.length + (recipe.missingRaw || []).length;
  return `<article class="panel recipe-card" data-recipe="${escapeHtml(recipe.id)}"><div class="recipe-head">${recipe.thumb ? `<img class="recipe-thumb" src="${escapeHtml(recipe.thumb)}/preview" alt="" loading="lazy">` : '<span class="stat-icon">🍲</span>'}<div><h3 class="recipe-name" data-no-i18n lang="${recipe.source === 'mealdb' ? 'en' : lang}">${escapeHtml(recipe.name[lang] || recipe.name.el)}${recipe.source === 'builtin' && isNewRecipe(recipe, localDateKey()) ? ` <span class="new-badge">${escapeHtml(t('Νέα'))}</span>` : ''}</h3>
    <p class="field-hint">${recipe.source === 'mealdb' ? escapeHtml(t('Από TheMealDB (στα αγγλικά)')) : escapeHtml(t('Συνταγή της Σπιτοθήκης'))}${recipe.urgent.length ? ` · <strong class="recipe-urgent">${escapeHtml(t('χρησιμοποιεί ό,τι λήγει σύντομα'))}</strong>` : ''}</p></div></div>
    <p class="recipe-label">${escapeHtml(t('Έχεις ({count})', { count: recipe.matched.length }))}</p><div class="ingredient-chips">${recipe.matched.map((id) => chip(id, 'have')).join('')}</div>
    ${missingCount ? `<p class="recipe-label">${escapeHtml(t('Λείπουν ({count})', { count: missingCount }))}</p><div class="ingredient-chips" data-no-i18n>${recipe.missing.map((id) => chip(id, 'need')).join('')}${(recipe.missingRaw || []).map((name) => `<span class="ingredient-chip need" lang="en">+ ${escapeHtml(name)}</span>`).join('')}</div>` : `<p class="recipe-label ok">${escapeHtml(t('Τα έχεις όλα!'))}</p>`}
    ${recipe.steps ? `<details class="recipe-steps"><summary>${escapeHtml(t('Πώς γίνεται'))}</summary><p>${escapeHtml(recipe.steps[lang] || recipe.steps.el)}</p></details>` : ''}
    <div class="settings-actions">${missingCount ? `<button class="button button-primary" type="button" data-action="add-missing" data-recipe="${escapeHtml(recipe.id)}">${escapeHtml(t('＋ Τα υπόλοιπα στη λίστα'))}</button>` : ''}<button class="button button-quiet" type="button" data-action="recipe-to-plan" data-recipe="${escapeHtml(recipe.id)}">${escapeHtml(t('📅 Στο πρόγραμμα'))}</button></div></article>`;
}

let cookTab = 'ideas';
let recipeFilter = 'greek';
const cookTabs = () => `<div class="segmented cook-tabs" role="tablist"><button type="button" role="tab" class="filter-chip${cookTab === 'ideas' ? ' is-active' : ''}" aria-selected="${cookTab === 'ideas'}" data-action="cook-tab" data-tab="ideas">💡 Τι να μαγειρέψω</button><button type="button" role="tab" class="filter-chip${cookTab === 'plan' ? ' is-active' : ''}" aria-selected="${cookTab === 'plan'}" data-action="cook-tab" data-tab="plan" id="tab-plan">📅 Πρόγραμμα γευμάτων</button></div>`;

// ---------- Weekly meal plan ----------
const SLOT_LABELS = { breakfast: 'Πρωινό', lunch: 'Μεσημεριανό', dinner: 'Βραδινό' };
let planWeek = weekStart(localDateKey());
let mealEdit = null; // { date, slot, results, state }
const mealTitle = (meal) => meal.title?.[getLang()] || meal.title?.el || '';
const dayLabel = (key, style = 'long') => new Intl.DateTimeFormat(locale(), { weekday: style, day: 'numeric', month: 'short' }).format(new Date(`${key}T12:00:00`));

function renderPlan() {
  const days = weekDays(planWeek);
  const meals = state.meals || [];
  const byId = new Map(meals.map((meal) => [meal.id, meal]));
  const today = localDateKey();
  const range = `${dayLabel(days[0], undefined)} – ${dayLabel(days[6], undefined)}`;
  const count = meals.filter((meal) => meal.date >= days[0] && meal.date <= days[6]).length;
  const hasDiet = (state.dietPlans || []).length > 0; // the diet plan's 4-meal grid is the main one; the classic grid folds away
  const cell = (date, slot) => {
    const meal = byId.get(`meal-${date}-${slot}`);
    return `<button type="button" class="plan-cell${meal ? ' has-meal' : ''}" data-action="plan-meal" data-date="${date}" data-slot="${slot}" aria-label="${escapeHtml(`${dayLabel(date)} · ${t(SLOT_LABELS[slot])}${meal ? `: ${mealTitle(meal)}` : ''}`)}" data-no-i18n><span class="plan-slot">${escapeHtml(t(SLOT_LABELS[slot]))}</span>${meal ? `<span class="plan-meal" ${meal.source === 'mealdb' ? 'lang="en"' : ''}>${escapeHtml(mealTitle(meal))}</span>` : '<span class="plan-add">＋</span>'}</button>`;
  };
  return `<div class="month-switch" role="group" aria-label="Εβδομάδα"><button class="icon-button" type="button" data-action="plan-week" data-delta="-7" aria-label="Προηγούμενη εβδομάδα">‹</button><strong id="plan-range" data-no-i18n>${escapeHtml(range)}</strong><button class="icon-button" type="button" data-action="plan-week" data-delta="7" aria-label="Επόμενη εβδομάδα">›</button>${planWeek !== weekStart(today) ? `<button class="text-button" type="button" data-action="plan-week" data-delta="0">Αυτή η εβδομάδα</button>` : ''}</div>
    ${renderDietSection()}
    ${hasDiet ? `<details class="plan-classic" id="plan-classic"${count ? ' open' : ''}><summary>${escapeHtml(t('Άλλα γεύματα: πρωινό, μεσημεριανό, βραδινό'))}</summary>` : ''}
    <div class="settings-actions plan-actions"><button class="button button-primary" type="button" data-action="plan-shopping" ${count ? '' : 'disabled'}>🛒 Ό,τι λείπει στη λίστα</button><button class="button button-quiet" type="button" data-action="plan-copy">📋 Αντιγραφή προηγούμενης εβδομάδας</button></div>
    <div class="plan-grid" id="plan-grid">${days.map((date) => `<section class="plan-day${date === today ? ' is-today' : ''}" data-day="${date}"><h3 class="plan-day-name" data-no-i18n>${escapeHtml(dayLabel(date))}</h3>${MEAL_SLOTS.map((slot) => cell(date, slot)).join('')}</section>`).join('')}</div>
    <p class="field-hint">${escapeHtml(t('{count} γεύματα αυτή την εβδομάδα. Η λίστα αφαιρεί ό,τι έχεις ήδη στο απόθεμα ή στη λίστα.', { count }))}</p>${hasDiet ? '</details>' : ''}`;
}

function openMealDialog(date, slot) {
  mealEdit = { date, slot, results: [], state: 'idle', query: '' };
  document.querySelector('#meal-when').textContent = `${dayLabel(date)} · ${t(SLOT_LABELS[slot])}`;
  renderMealDialog();
  document.querySelector('#meal-dialog').showModal();
}

function renderMealDialog() {
  const body = document.querySelector('#meal-body');
  if (!body || !mealEdit) return;
  const lang = getLang();
  const current = (state.meals || []).find((meal) => meal.id === `meal-${mealEdit.date}-${mealEdit.slot}`);
  const pantry = pantryIngredients(state.items, localDateKey());
  const builtin = suggestBuiltin(state.items, localDateKey(), 50);
  const order = [...builtin, ...BUILTIN_RECIPES.filter((recipe) => !builtin.some((entry) => entry.id === recipe.id))];
  const status = { loading: 'Αναζήτηση…', error: 'Το TheMealDB δεν απάντησε. Δοκίμασε ξανά.', empty: 'Δεν βρέθηκαν συνταγές.' }[mealEdit.state];
  body.innerHTML = `${current ? `<p class="field-hint" id="meal-current">${escapeHtml(t('Τώρα: {name}', { name: mealTitle(current) }))} <button class="text-button" type="button" data-action="plan-clear">Αφαίρεση</button></p>` : ''}
    <form id="meal-text-form" class="store-form" novalidate><input class="field-input" name="text" maxlength="80" placeholder="Γράψε ελεύθερα, π.χ. Φακές με ρύζι" aria-label="Γεύμα" value="${current?.source === 'text' ? escapeHtml(mealTitle(current)) : ''}"><button class="button button-primary" type="submit">Αποθήκευση</button></form>
    <h3 class="insights-subtitle">Συνταγές της Σπιτοθήκης</h3>
    <div class="meal-options" id="meal-builtin">${order.map((recipe) => `<button type="button" class="meal-option" data-action="plan-pick" data-recipe="${escapeHtml(recipe.id)}" data-no-i18n><span>${escapeHtml(recipe.name[lang] || recipe.name.el)}</span>${(recipe.matched || []).length ? `<small>${escapeHtml(t('έχεις {have}/{all}', { have: recipe.matched.length, all: recipe.matched.length + recipe.missing.length }))}</small>` : ''}</button>`).join('')}</div>
  `;
  translateDom(body);
}

async function searchMeals(query) {
  mealEdit = { ...mealEdit, query, state: 'loading', results: [] };
  renderMealDialog();
  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('TheMealDB');
    const results = ((await res.json()).meals || []).slice(0, 12).map(recipeFromMealDb);
    mealEdit = { ...mealEdit, results, state: results.length ? 'done' : 'empty' };
  } catch { mealEdit = { ...mealEdit, state: 'error' }; }
  renderMealDialog();
}

function saveMeal(entry) {
  state.meals = [...(state.meals || []).filter((meal) => meal.id !== entry.id), entry];
  if (!persist()) return;
  document.querySelector('#meal-dialog').close();
  renderApp();
}

function planToShopping() {
  const needs = weekShoppingNeeds(state.meals || [], planWeek, { items: state.items, shopping: state.shopping, today: localDateKey(), lang: getLang() });
  if (!needs.length) { showToast('Έχεις ό,τι χρειάζεται η εβδομάδα (ή είναι ήδη στη λίστα).'); return; }
  for (const need of needs) state.shopping.push(createShoppingItem({ name: need.name.charAt(0).toLocaleUpperCase() + need.name.slice(1), quantity: need.count }));
  if (persist()) { renderApp(); showToast(t('Μπήκαν στη λίστα: {names}', { names: needs.map((need) => need.name).join(', ') })); }
}

function renderCook() {
  if (cookTab === 'plan') return `${renderHeader('Μαγείρεμα & γεύματα', 'Σχεδίασε την εβδομάδα και πάρε έτοιμη τη λίστα αγορών.')}${cookTabs()}${renderPlan()}`;
  const today = localDateKey();
  const pantry = pantryIngredients(state.items, today);
  const inCat = (r) => recipeCat(r) === recipeFilter;
  const builtin = suggestBuiltin(state.items, today, 200).filter(inCat).slice(0, 12);
  const rest = BUILTIN_RECIPES.filter((r) => inCat(r) && !builtin.some((b) => b.id === r.id)).map((r) => ({ ...r, source: 'builtin', ...scoreRecipe(r.ingredients, pantry, r.optional) })).sort((x, y) => (isNewRecipe(y, today) - isNewRecipe(x, today)) || x.name.el.localeCompare(y.name.el, 'el'));
  shownRecipes = [...builtin, ...rest];
  const urgentNames = state.items.filter((item) => pantry[Object.keys(pantry).find((id) => pantry[id].items.includes(item))]?.urgency >= 1).map((item) => item.name);
  const chips = `<div class="segmented recipe-filter" role="group" aria-label="${escapeHtml(t('Είδος συνταγών'))}">${Object.entries(RECIPE_CATS).map(([id, label]) => `<button type="button" class="filter-chip${recipeFilter === id ? ' is-active' : ''}" aria-pressed="${recipeFilter === id}" data-action="recipe-filter" data-cat="${id}">${id === 'greek' ? '🇬🇷' : '🍓'} ${escapeHtml(t(label))}</button>`).join('')}</div>`;
  return `${renderHeader('Μαγείρεμα & γεύματα', 'Ιδέες με ό,τι έχεις στο σπίτι, πρώτα όσα λήγουν σύντομα.')}${cookTabs()}${chips}
    ${urgentNames.length ? `<div class="alert-banner" role="status">◷ ${escapeHtml(t('Λήγουν σύντομα: {names}', { names: urgentNames.join(', ') }))}</div>` : ''}
    ${builtin.length ? `<div class="recipe-grid" id="recipe-list">${builtin.map((recipe) => renderRecipeCard(recipe, pantry)).join('')}</div>` : renderEmpty('Δεν βρήκα συνταγές με ό,τι έχεις', 'Πρόσθεσε στο απόθεμα βασικά υλικά (π.χ. αυγά, ντομάτες, ρύζι, φρούτα) ή δες όλες τις συνταγές παρακάτω.')}
    <details class="all-recipes" id="all-recipes"><summary>${escapeHtml(t('Όλες οι συνταγές ({count})', { count: rest.length }))}</summary><div class="recipe-grid">${rest.map((recipe) => renderRecipeCard(recipe, pantry)).join('')}</div></details>`;
}

// ---------- In-store cart ----------
const activeTrip = () => (state.trips || []).find((trip) => trip.status === 'active') || null;
let cartScanning = false;

function saveTrip(trip) {
  state.trips = [...(state.trips || []).filter((entry) => entry.id !== trip.id), trip];
  return persist();
}

function renderCart() {
  const trip = activeTrip();
  if (!trip) {
    const stores = state.stores || [];
    const recent = (state.trips || []).filter((entry) => entry.status === 'done').sort((a, b) => String(b.finishedAt).localeCompare(String(a.finishedAt))).slice(0, 5);
    return `${renderHeader('Καλάθι στο κατάστημα', 'Σκάναρε ό,τι βάζεις στο καρότσι και δες το σύνολο πριν το ταμείο.')}
      <section class="panel settings-card" id="cart-start"><span class="stat-icon">🛒</span><h2>Νέα ψώνια</h2>
        <form id="cart-start-form" class="cart-start-form" novalidate>
          <label class="field-label" for="cart-store">Κατάστημα</label>
          <select class="field-input" id="cart-store" name="store">${stores.map((store) => `<option value="${escapeHtml(store.id)}" data-no-i18n ${activeStore()?.id === store.id ? 'selected' : ''}>${escapeHtml(store.name)}</option>`).join('')}<option value="__new" ${stores.length ? '' : 'selected'}>${escapeHtml(t('＋ Νέο κατάστημα…'))}</option><option value="">${escapeHtml(t('Άλλο / χωρίς κατάστημα'))}</option></select>
          <div id="cart-new-store-row" ${stores.length ? 'hidden' : ''}><input class="field-input" id="cart-new-store" name="storeName" maxlength="40" placeholder="π.χ. Σκλαβενίτης Παγκρατίου" aria-label="Όνομα νέου καταστήματος" autocomplete="off"><p class="field-hint">${escapeHtml(t('Θα αποθηκευτεί στα καταστήματά σου για την επόμενη φορά.'))}</p></div>
          <label class="field-label" for="cart-budget">Προϋπολογισμός (€, προαιρετικά)</label>
          <input class="field-input" id="cart-budget" name="budget" type="number" min="0" step="1" inputmode="decimal" placeholder="π.χ. 50">
          <button class="button button-primary" type="submit">Ξεκίνα</button>
        </form></section>
      ${recent.length ? `<section class="panel"><div class="panel-heading"><div><h2>Πρόσφατα καλάθια</h2><p>Εκτίμηση και απόδειξη</p></div></div><ul class="trip-list" id="cart-recent">${recent.map((entry) => `<li><span data-no-i18n>${escapeHtml(entry.storeName || t('Κατάστημα'))} · ${escapeHtml(formatDate(entry.date))}</span><strong>${escapeHtml(money(entry.total))}</strong>${entry.receiptTotal != null ? `<small>${escapeHtml(t('απόδειξη {total} ({diff})', { total: money(entry.receiptTotal), diff: `${entry.receiptTotal - entry.total >= 0 ? '+' : ''}${money(entry.receiptTotal - entry.total)}` }))}</small>` : ''}</li>`).join('')}</ul></section>` : ''}`;
  }
  const remaining = remainingShopping(state.shopping, trip);
  const budget = budgetState(trip);
  const left = trip.budget ? trip.budget - trip.total : 0;
  return `<header class="page-heading"><div><p class="eyebrow">ΚΑΛΑΘΙ</p><h1 data-no-i18n>${escapeHtml(trip.storeName || t('Καλάθι'))}</h1><p>${escapeHtml(t('{count} προϊόντα στο καλάθι', { count: trip.items.length }))}</p></div><div class="page-actions heading-actions">${helpButton('cart')}</div></header>
    <section class="panel cart-total-panel is-${budget}"><p class="eyebrow">Σύνολο</p><p class="cart-total" id="cart-total">${escapeHtml(money(trip.total))}</p>
      ${trip.budget ? `<div class="budget-track"><span style="width:${Math.min(100, Math.round((trip.total / trip.budget) * 100))}%"></span></div><p class="field-hint" id="cart-budget-state">${escapeHtml(budget === 'over' ? t('Ξεπέρασες τον προϋπολογισμό κατά {amount}!', { amount: money(-left) }) : t('Απομένουν {amount} από {budget}', { amount: money(left), budget: money(trip.budget) }))}</p>` : ''}
      ${budget === 'over' ? `<p class="alert-banner is-danger" id="cart-budget-warning" role="alert">${escapeHtml(t('Πάνω από τον προϋπολογισμό'))}</p>` : ''}
      <div class="settings-actions cart-actions"><button class="button button-primary" type="button" data-action="cart-scan">📷 Σάρωση</button><button class="button button-quiet" type="button" data-action="cart-add-manual">＋ Χωρίς barcode</button></div></section>
    <section class="panel"><div class="panel-heading"><div><h2>Στο καλάθι</h2></div></div><div class="cart-lines" id="cart-lines">${trip.items.length ? trip.items.map((item) => `<div class="cart-line" data-key="${escapeHtml(item.key)}"><div class="cart-line-main"><strong class="product-name" data-no-i18n>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.unit === 'κιλά' ? t('{qty} κιλά × {price}/κιλό', { qty: String(item.qty).replace('.', ','), price: money(item.price) }) : t('{qty} × {price}', { qty: item.qty, price: money(item.price) }))}</small></div>
      ${item.unit === 'κιλά' ? '' : `<div class="qty-stepper small"><button class="icon-button" type="button" data-action="cart-line-step" data-key="${escapeHtml(item.key)}" data-delta="-1" aria-label="${escapeHtml(t('Λιγότερα {name}', { name: item.name }))}">−</button><span class="cart-qty">${item.qty}</span><button class="icon-button" type="button" data-action="cart-line-step" data-key="${escapeHtml(item.key)}" data-delta="1" aria-label="${escapeHtml(t('Περισσότερα {name}', { name: item.name }))}">＋</button></div>`}
      <button class="text-button cart-line-total" type="button" data-action="cart-edit" data-key="${escapeHtml(item.key)}" aria-label="${escapeHtml(t('Επεξεργασία {name}', { name: item.name }))}">${escapeHtml(money(lineTotal(item)))}</button><button class="icon-button" type="button" data-action="cart-remove" data-key="${escapeHtml(item.key)}" aria-label="${escapeHtml(t('Διαγραφή {name}', { name: item.name }))}">×</button></div>`).join('') : '<p class="subtle-empty">Σκάναρε το πρώτο προϊόν ή διάλεξε από τη λίστα.</p>'}</div></section>
    ${remaining.length ? `<section class="panel"><div class="panel-heading"><div><h2>Από τη λίστα (λείπουν)</h2><p>${escapeHtml(t('{count} ακόμη', { count: remaining.length }))}</p></div></div><div class="cart-remaining" id="cart-remaining">${remaining.map((row) => `<button type="button" class="meal-option" data-action="cart-from-list" data-id="${escapeHtml(row.id)}"><span data-no-i18n>${escapeHtml(row.name)}</span><small>＋ ${escapeHtml(t('στο καλάθι'))}</small></button>`).join('')}</div></section>` : ''}
    <div class="settings-actions cart-finish"><button class="button button-quiet" type="button" data-action="cart-cancel">Ακύρωση καλαθιού</button><button class="button button-primary" type="button" data-action="cart-finish" ${trip.items.length ? '' : 'disabled'}>✓ Τέλος ψωνίσματος</button></div>`;
}

function openCartItem(prefill = {}) {
  const trip = activeTrip();
  if (!trip) return;
  const form = document.querySelector('#cart-item-form');
  form.reset();
  const existing = prefill.key ? trip.items.find((item) => item.key === prefill.key) : null;
  const data = { ...existing, ...prefill };
  form.elements.key.value = existing?.key || '';
  form.elements.barcode.value = data.barcode || '';
  form.elements.shoppingId.value = data.shoppingId || '';
  form.elements.category.value = data.category || 'Άλλο';
  form.elements.name.value = data.name || '';
  form.elements.unit.value = data.unit === 'κιλά' ? 'κιλά' : 'τεμ.';
  form.elements.qty.value = String(data.qty ?? (data.unit === 'κιλά' ? '' : 1));
  const memory = existing ? null : lastPrice(state.prices || [], trip, { barcode: data.barcode, name: data.name || '' });
  const price = existing?.price ?? memory?.price;
  form.elements.raw.value = data.raw || '';
  form.elements.fixed.value = data.fixed || '';
  const priceValue = data.price ?? price;
  form.elements.price.value = priceValue ? String(priceValue.toFixed(2)).replace('.', ',') : '';
  const info = data.info;
  const note = document.querySelector('#cart-code-info');
  note.hidden = !info || info.kind === 'plain';
  if (info && info.kind !== 'plain') {
    const other = info.mode === 'weight' ? 'price' : 'weight';
    note.innerHTML = `${escapeHtml(cartCodeNote(info))}${info.prefix && info.mode ? ` <button class="panel-link" type="button" data-action="vm-switch" data-prefix="${info.prefix}" data-mode="${other}">${escapeHtml(t(other === 'price' ? 'Είναι τιμή, όχι βάρος' : 'Είναι βάρος, όχι τιμή'))}</button>` : ''}`;
  }
  if (memory && !existing && !data.unit && !data.fixed) form.elements.unit.value = memory.unit === 'κιλά' ? 'κιλά' : 'τεμ.';
  document.querySelector('#cart-price-hint').textContent = memory ? (memory.sameStore ? t('Τελευταία τιμή εδώ: {price} ({date})', { price: money(memory.price), date: formatDate(memory.date) }) : t('Τελευταία τιμή σε {store}: {price}', { store: memory.store || t('άλλο κατάστημα'), price: money(memory.price) })) : '';
  document.querySelector('#cart-item-lookup').textContent = data.lookup || '';
  document.querySelector('#cart-item-error').hidden = true;
  document.querySelector('#cart-item-title').textContent = t(existing ? 'Επεξεργασία' : 'Προϊόν στο καλάθι');
  updateCartQtyLabel();
  document.querySelector('#cart-price-tools').hidden = Boolean(existing);
  document.querySelector('#cart-shelf-status').textContent = '';
  refreshCartPriceChips();
  document.querySelector('#cart-item-dialog').showModal();
  (data.name ? form.elements.price : form.elements.name).focus();
}

const priceText = (n) => String(n.toFixed(2)).replace('.', ',');
function priceChip(price, label) { return `<button class="price-chip" type="button" data-action="cart-use-price" data-price="${price}">${escapeHtml(label)}</button>`; }

// «Τελευταία τιμή» chip from the newest scanned receipt line that matches the product (one tap fills the price).
function refreshCartPriceChips(shelf = null) {
  const form = document.querySelector('#cart-item-form');
  const box = document.querySelector('#cart-price-chips');
  if (!form || !box) return;
  const chips = [];
  if (shelf) for (const c of shelf) chips.push(priceChip(c.price, t('Ράφι: {price}', { price: money(c.price) })));
  const memory = form.elements.key.value ? null : lastReceiptPrice(state.receipts || [], { barcode: form.elements.barcode.value, name: form.elements.name.value });
  if (memory) chips.push(priceChip(memory.price, `${t('Τελευταία τιμή {price}', { price: money(memory.price) })}${memory.store ? ` · ${memory.store}` : ''}${memory.date ? ` ${formatDate(memory.date)}` : ''}`));
  const html = chips.join('');
  if (box.dataset.html !== html) { box.dataset.html = html; box.innerHTML = html; } // unchanged → keep the buttons (a tap may be in progress)
}

async function loadShelfPhoto(file) {
  if (!file) return;
  const status = document.querySelector('#cart-shelf-status');
  status.textContent = t('Διαβάζω την ετικέτα…');
  try {
    const { ocrShelfLabel } = await import('./receipt-photo.js');
    const text = await ocrShelfLabel(file, {
      recognizeImpl: window.__spitoOcrMock,
      onProgress: (m) => { status.textContent = m.status === 'recognizing text' ? t('Αναγνώριση κειμένου… {pct}%', { pct: Math.round((m.progress || 0) * 100) }) : t('Φόρτωση αναγνώρισης κειμένου (μόνο την πρώτη φορά)…'); }
    });
    const result = extractShelfPrice(text);
    const input = document.querySelector('#cart-item-price');
    if (!result.best) { status.textContent = t('Δεν βρέθηκε τιμή στην ετικέτα. Γράψ’ την εσύ.'); refreshCartPriceChips(); return; }
    if (result.ambiguous) { status.textContent = t('Βρήκα περισσότερες τιμές. Πάτα τη σωστή:'); refreshCartPriceChips(result.candidates); return; }
    input.value = priceText(result.best);
    status.textContent = t('Τιμή από ράφι: {price}. Έλεγξέ την πριν την προσθήκη.', { price: money(result.best) });
    refreshCartPriceChips(result.candidates.slice(1));
  } catch (error) {
    status.textContent = t(navigator.onLine === false ? 'Χωρίς σύνδεση: η αναγνώριση της ετικέτας χρειάζεται ίντερνετ την πρώτη φορά.' : 'Η αναγνώριση απέτυχε. Γράψε την τιμή.');
  }
}

function updateCartQtyLabel() {
  const form = document.querySelector('#cart-item-form');
  const kg = form.elements.unit.value === 'κιλά';
  document.querySelector('#cart-qty-label').textContent = t(kg ? 'Βάρος (κιλά)' : 'Ποσότητα');
  form.elements.qty.step = kg ? '0.005' : '1';
}

function cartCodeNote(info) {
  if (info.kind === 'plain') return '';
  const parts = [];
  if (info.kind === 'vm' || info.plu) parts.push(t('Ζυγιζόμενο (πρόθεμα {prefix}, κωδικός {plu})', { prefix: info.prefix, plu: info.plu }));
  if (info.price != null && info.mode !== 'weight') parts.push(t('Τιμή από τον κωδικό: {price}', { price: money(info.price) }));
  if (info.weightKg) parts.push(t('Βάρος από τον κωδικό: {kg} κιλά', { kg: kgText(info.weightKg) }));
  if (info.expiry || info.bestBefore) parts.push(t('Λήξη {date}', { date: formatDate(info.expiry || info.bestBefore) }));
  if (info.batch) parts.push(t('Παρτίδα {batch}', { batch: info.batch }));
  return parts.join(' · ');
}

async function cartBarcode(code) {
  const trip = activeTrip();
  const store = (state.stores || []).find((entry) => entry.id === trip?.storeId) || null;
  const info = codeInfo(code, store);
  const barcode = info.barcode || normalizeBarcode(code);
  if (!trip || !barcode) return;
  const embedded = info.price != null || info.weightKg != null;
  const inCart = trip.items.find((item) => item.barcode === barcode);
  if (!embedded && inCart && inCart.unit === 'τεμ.') {
    if (saveTrip(updateCartItem(trip, inCart.key, { qty: inCart.qty + 1 }))) { renderApp(); showToast(t('+1 {name}', { name: inCart.name })); }
    if (cartScanning) setTimeout(() => startCartScan(), 600);
    return;
  }
  const weight = info.weightKg != null;
  const prefill = { barcode, raw: String(code), fixed: embedded ? '1' : '', info, ...(weight ? { unit: 'κιλά', qty: info.weightKg } : info.price != null ? { unit: 'τεμ.', qty: 1, price: info.price } : {}) };
  const known = state.items.find((item) => item.barcode === barcode) || (state.prices || []).find((p) => p.barcode === barcode);
  if (known) { openCartItem({ ...prefill, name: known.name, category: known.category, lookup: t('Γνωστό προϊόν') }); return; }
  if (info.kind === 'vm') { openCartItem({ ...prefill, name: '', lookup: t('Ζυγιζόμενο προϊόν καταστήματος: γράψε το όνομα μία φορά, θα το θυμάμαι.') }); return; }
  openCartItem({ ...prefill, name: '', lookup: t('Αναζήτηση στο Open Food Facts…') });
  try {
    const product = navigator.onLine === false ? null : await lookupBarcode(barcode);
    const form = document.querySelector('#cart-item-form');
    if (form.elements.barcode.value !== barcode) return;
    if (product?.name && !form.elements.name.value) { form.elements.name.value = product.name; if (product.category) form.elements.category.value = product.category; }
    document.querySelector('#cart-item-lookup').textContent = product?.name ? t('Βρέθηκε στο Open Food Facts.') : t('Δεν βρέθηκε όνομα. Γράψ’ το εσύ.');
    refreshCartPriceChips();
    if (product?.name && info.price == null) {
      const memory = lastPrice(state.prices || [], trip, { barcode, name: product.name });
      if (memory && !form.elements.price.value) form.elements.price.value = String(memory.price.toFixed(2)).replace('.', ',');
    }
  } catch { document.querySelector('#cart-item-lookup').textContent = t('Χωρίς σύνδεση: γράψε το όνομα.'); }
}

function startCartScan() {
  cartScanning = true;
  openScanner({ onCode: cartBarcode });
}

function saveCartItem(form) {
  const trip = activeTrip();
  if (!trip) return;
  const error = document.querySelector('#cart-item-error');
  const price = Number(String(form.elements.price.value).replace(/\s/g, '').replace(',', '.'));
  const qty = Number(String(form.elements.qty.value).replace(',', '.'));
  const unit = form.elements.unit.value;
  if (!form.elements.name.value.trim()) { error.textContent = t('Γράψε όνομα προϊόντος.'); error.hidden = false; return; }
  if (!Number.isFinite(price) || price < 0 || price > 10000) { error.textContent = t('Γράψε μια έγκυρη τιμή.'); error.hidden = false; return; }
  if (!(qty > 0)) { error.textContent = t(unit === 'κιλά' ? 'Γράψε το βάρος σε κιλά.' : 'Η ποσότητα πρέπει να είναι πάνω από 0.'); error.hidden = false; return; }
  const key = form.elements.key.value;
  const next = key ? updateCartItem(trip, key, { name: form.elements.name.value.trim(), unit, qty, price })
    : addCartItem(trip, { barcode: form.elements.barcode.value, shoppingId: form.elements.shoppingId.value, category: form.elements.category.value, name: form.elements.name.value, unit, qty, price, noMerge: Boolean(form.elements.fixed.value) });
  if (!saveTrip(next)) return;
  document.querySelector('#cart-item-dialog').close();
  afterPaint(renderApp); // close first, re-render after the paint (INP)
  if (cartScanning && !key && form.elements.barcode.value) setTimeout(() => startCartScan(), 400);
}

function finishCart() {
  const trip = activeTrip();
  if (!trip) return;
  showConfirm(t('Σύνολο {total}. Θα σημειωθούν ως αγορασμένα όσα είναι στη λίστα, θα μπουν στο απόθεμα και θα καταγραφούν τα έξοδα.', { total: money(trip.total) }), () => {
    const out = finishTrip(state, trip);
    state.items = out.items; state.shopping = out.shopping; state.purchases = out.purchases; state.prices = out.prices;
    state.trips = [...(state.trips || []).filter((entry) => entry.id !== trip.id), out.trip];
    if (!persist()) return;
    cartScanning = false;
    navigate('shopping');
    showToast(t('Τέλος! {total} · {bought} από τη λίστα. Αν σκανάρεις την απόδειξη, θα συνδεθεί με αυτό το καλάθι.', { total: money(out.trip.total), bought: out.bought }));
  }, 'Τέλος ψωνίσματος;');
}


// ---------- Transport (fuel, tolls, public transport…) ----------
const TRANSPORT_LABELS = { fuel: 'Βενζίνη / καύσιμα', tolls: 'Διόδια', transit: 'ΜΜΜ (μετρό/λεωφορείο/τρένο)', taxi: 'Ταξί', parking: 'Στάθμευση', other: 'Άλλο' };
let transportMonthKey = monthKey(localDateKey());
let transportDraft = null;
const vehicleName = (id) => (state.vehicles || []).find((v) => v.id === id)?.name || '';
const transportTypeOptions = (selected) => TRANSPORT_TYPES.map((type) => `<option value="${type}" ${type === selected ? 'selected' : ''}>${TRANSPORT_ICONS[type]} ${escapeHtml(t(TRANSPORT_LABELS[type]))}</option>`).join('');
const fmtNum = (n, digits) => new Intl.NumberFormat(locale(), { maximumFractionDigits: digits }).format(n);

function runTransportRecurring() {
  const result = applyTransportRecurring(state.transportRecurring || [], state.transport || [], localDateKey());
  if (!result.changed) return;
  state.transportRecurring = result.rules;
  state.transport = result.entries;
  persist();
}

function renderTransportEntry(entry) {
  const ppl = pricePerLiter(entry);
  const cons = entry.type === 'fuel' ? consumptionFor(state.transport || [], entry) : null;
  const meta = [formatDate(entry.date)];
  if (entry.liters) meta.push(`${fmtNum(entry.liters, 2)} l`);
  if (ppl) meta.push(`${fmtNum(ppl, 3)} €/l`);
  if (cons) meta.push(`${fmtNum(cons.l100, 1)} l/100km`);
  if (entry.odometer) meta.push(`${fmtNum(entry.odometer, 0)} km`);
  const vname = vehicleName(entry.vehicle);
  return `<article class="product-card bill-row transport-row" data-transport="${escapeHtml(entry.id)}"><span class="product-emoji" aria-hidden="true">${TRANSPORT_ICONS[entry.type] || '🚗'}</span>
    <div class="bill-main"><h3 class="product-name">${escapeHtml(t(TRANSPORT_LABELS[entry.type]))}</h3><p class="bill-meta" data-no-i18n>${escapeHtml(meta.join(' · '))}${vname ? ` · ${escapeHtml(vname)}` : ''}${entry.note ? ` · ${escapeHtml(entry.note)}` : ''}${entry.recurringId ? ' · ↻' : ''}</p></div>
    <strong class="bill-amount">${escapeHtml(money(entry.amount))}</strong>
    <div class="bill-actions"><button class="icon-button" type="button" data-action="transport-edit" data-id="${escapeHtml(entry.id)}" aria-label="${escapeHtml(t('Επεξεργασία'))}">✎</button><button class="icon-button" type="button" data-action="transport-delete" data-id="${escapeHtml(entry.id)}" aria-label="${escapeHtml(t('Διαγραφή'))}">🗑️</button></div></article>`;
}

// v1.5.6: the last entries saved, whatever their month (so an entry with an unexpected date is never "lost").
function renderTransportRecent() {
  const recent = [...(state.transport || [])].filter((e) => !e.recurringId).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))).slice(0, 5);
  if (!recent.length) return '';
  return `<h3 class="field-label" id="transport-recent-title">${escapeHtml(t('Τελευταίες καταχωρίσεις'))}</h3><div class="product-list" id="transport-recent">${recent.map(renderTransportEntry).join('')}</div>`;
}

function renderTransportForm() {
  const d = transportDraft || {};
  const type = d.type || 'fuel';
  const vehicles = state.vehicles || [];
  return `<section class="panel" id="transport-add"><div class="panel-heading"><div><h2>${escapeHtml(t(d.id ? 'Επεξεργασία εξόδου' : 'Νέο έξοδο μετακίνησης'))}</h2>${d.fromReceipt ? `<p id="transport-from-receipt">${escapeHtml(t(d.tollBarcode ? (d.amountFromOcr ? 'Απόδειξη διοδίων — το ποσό διαβάστηκε από τη φωτογραφία: έλεγξέ το και πάτα Αποθήκευση.' : 'Απόδειξη διοδίων από barcode — το ποσό δεν υπάρχει στον barcode: γράψε το ποσό και πάτα Αποθήκευση.') : 'Από απόδειξη — έλεγξε τα στοιχεία και πάτα Αποθήκευση.'))}</p>` : ''}${d.totalMismatch ? `<p class="alert-banner" id="transport-total-mismatch" role="status">${escapeHtml(t('Το σύνολο της φωτογραφίας ({photo}) διαφέρει από το QR ({qr}) — κρατήθηκε το ποσό του QR.', { photo: money(d.photoTotal), qr: money(d.amount) }))}</p>` : ''}</div></div>
    <form id="transport-form" novalidate><input type="hidden" name="entryId" value="${escapeHtml(d.id || '')}"><input type="hidden" name="receiptId" value="${escapeHtml(d.receiptId || '')}">
      <div class="field-row field-row-three">
        <div><label class="field-label" for="transport-type">Κατηγορία</label><select class="field-input" id="transport-type" name="type">${transportTypeOptions(type)}</select></div>
        <div><label class="field-label" for="transport-amount">Ποσό (€)</label><input class="field-input" id="transport-amount" name="amount" type="number" min="0" max="100000" step="0.01" inputmode="decimal" required value="${escapeHtml(d.amount ?? '')}"></div>
        <div><label class="field-label" for="transport-date">Ημερομηνία</label><input class="field-input" id="transport-date" name="date" type="date" required value="${escapeHtml(d.date || localDateKey())}"></div>
      </div>
      <div class="field-row field-row-three transport-fuel" id="transport-fuel" ${type === 'fuel' ? '' : 'hidden'}>
        <div><label class="field-label" for="transport-liters">Λίτρα</label><input class="field-input" id="transport-liters" name="liters" type="number" min="0" step="0.01" inputmode="decimal" value="${escapeHtml(d.liters ?? '')}"></div>
        <div><label class="field-label" for="transport-odometer">Χιλιόμετρα οδόμετρου</label><input class="field-input" id="transport-odometer" name="odometer" type="number" min="0" step="1" inputmode="numeric" value="${escapeHtml(d.odometer ?? '')}"></div>
        <div><label class="field-label" for="transport-vehicle">Όχημα</label><select class="field-input" id="transport-vehicle" name="vehicle"><option value="">${escapeHtml(t('Κύριο όχημα'))}</option>${vehicles.map((v) => `<option value="${escapeHtml(v.id)}" data-no-i18n ${v.id === (d.id || d.vehicle !== undefined ? d.vehicle : lastVehicle()) ? 'selected' : ''}>${escapeHtml(v.name)}</option>`).join('')}</select></div>
      </div>
      <p class="field-hint" id="transport-ppl" ${type === 'fuel' ? '' : 'hidden'}>${d.ppl ? escapeHtml(t('Τιμή απόδειξης: {ppl} €/λίτρο', { ppl: fmtNum(d.ppl, 3) })) : escapeHtml(t('Με λίτρα υπολογίζεται η τιμή ανά λίτρο· με τα χιλιόμετρα κάθε γεμίσματος και η κατανάλωση (l/100km).'))}</p>
      <label class="field-label" for="transport-note">Σημείωση</label><input class="field-input" id="transport-note" name="note" maxlength="80" placeholder="π.χ. Αθήνα – Κόρινθος" value="${escapeHtml(d.note || '')}">
      <p class="form-error" id="transport-error" role="alert" hidden></p>
      <div class="dialog-actions">${d.id || d.fromReceipt ? '<button class="button button-quiet" type="button" data-action="transport-cancel">Άκυρο</button>' : ''}<button class="button button-quiet" type="button" data-action="transport-receipt">🧾 Σάρωση απόδειξης</button><button class="button button-primary" type="submit" id="transport-save">Αποθήκευση</button></div>
    </form></section>`;
}

function renderTransport() {
  const entries = state.transport || [];
  const month = transportMonth(entries, transportMonthKey);
  const list = entries.filter((e) => e.date.startsWith(`${transportMonthKey}-`)).sort((a, b) => b.date.localeCompare(a.date) || String(b.createdAt).localeCompare(String(a.createdAt)));
  const isCurrent = transportMonthKey >= monthKey(localDateKey());
  const vehicles = state.vehicles || [];
  const fuelAvg = [{ id: '', name: t('Κύριο όχημα') }, ...vehicles].map((v) => ({ v, s: fuelStats(entries, v.id) })).filter((x) => x.s.average);
  const rules = state.transportRecurring || [];
  return `${renderHeader('Μετακινήσεις', 'Βενζίνη, διόδια, ΜΜΜ, ταξί και στάθμευση — πόσα ξοδεύεις κάθε μήνα.')}
    ${renderMisfiledBanner()}${renderTransportForm()}
    <div class="month-switch" role="group" aria-label="Μήνας"><button class="icon-button" type="button" data-action="transport-month" data-delta="-1" aria-label="Προηγούμενος μήνας">‹</button><strong id="transport-month" data-no-i18n>${escapeHtml(monthLabel(transportMonthKey))}</strong><button class="icon-button" type="button" data-action="transport-month" data-delta="1" aria-label="Επόμενος μήνας" ${isCurrent ? 'disabled' : ''}>›</button></div>
    <section class="panel"><div class="panel-heading"><div><h2>Σύνολο μήνα</h2><p class="big-number" id="transport-total">${escapeHtml(money(month.total))}</p></div></div>
      ${month.count ? renderBars(month.byType.map((row) => ({ label: `${TRANSPORT_ICONS[row.type]} ${t(TRANSPORT_LABELS[row.type])}`, value: row.total })), money) : '<p class="subtle-empty">Κανένα έξοδο μετακίνησης αυτόν τον μήνα.</p>'}
      ${fuelAvg.length ? `<p class="field-hint" id="transport-consumption" data-no-i18n>${fuelAvg.map((x) => `⛽ ${escapeHtml(x.v.name)}: ${escapeHtml(t('μέση κατανάλωση {l} l/100km', { l: fmtNum(x.s.average, 1) }))}`).join(' · ')}</p>` : ''}
      ${renderTransportRecent()}
      <button class="button button-quiet history-open" type="button" data-action="transport-history" id="transport-history-open" aria-haspopup="dialog">📋 ${escapeHtml(t('Ιστορικό ({count})', { count: list.length }))}</button></section>
    <details class="panel collapsible" id="transport-recurring" ${openAttr('transport-recurring')}><summary><h2>Μηνιαία πάγια</h2><span class="field-hint">${escapeHtml(t('{count} ενεργά', { count: rules.length }))}</span></summary><p class="field-hint">π.χ. κάρτα απεριορίστων διαδρομών ή μηνιαία στάθμευση· καταχωρούνται μόνα τους κάθε μήνα.</p>
      <form id="transport-recurring-form" class="shopping-add-form recurring-form" novalidate><select class="field-input" name="type" aria-label="Κατηγορία">${transportTypeOptions('transit')}</select><input class="field-input" name="amount" type="number" min="0" step="0.01" inputmode="decimal" placeholder="€" aria-label="Ποσό (€)"><input class="field-input" name="day" type="number" min="1" max="28" value="1" aria-label="Ημέρα του μήνα"><input class="field-input" name="note" maxlength="80" placeholder="π.χ. Κάρτα ΜΜΜ" aria-label="Σημείωση"><button class="button button-quiet" type="submit">＋ Προσθήκη</button></form>
      <p class="form-error" id="transport-recurring-error" role="alert" hidden></p>
      <ul class="waste-top" id="transport-rules">${rules.map((r) => `<li><span class="product-name">${TRANSPORT_ICONS[r.type]} ${escapeHtml(t(TRANSPORT_LABELS[r.type]))}${r.note ? ` · <span data-no-i18n>${escapeHtml(r.note)}</span>` : ''} · <span>${escapeHtml(t('κάθε μήνα στις {day}', { day: r.day }))}</span></span><strong>${escapeHtml(money(r.amount))}</strong><button class="icon-button" type="button" data-action="transport-rule-delete" data-id="${escapeHtml(r.id)}" aria-label="${escapeHtml(t('Διαγραφή'))}">🗑️</button></li>`).join('')}</ul></details>
    <details class="panel collapsible" id="transport-vehicles" ${openAttr('transport-vehicles')}><summary><h2>Οχήματα</h2><span class="field-hint">${escapeHtml(t('{count} οχήματα', { count: vehicles.length }))}</span></summary><p class="field-hint">Προαιρετικά, αν έχεις πάνω από ένα όχημα (για χωριστή κατανάλωση).</p>
      <form id="vehicle-form" class="store-form" novalidate><input class="field-input" name="name" maxlength="40" placeholder="π.χ. Αυτοκίνητο, Μηχανάκι" aria-label="Όνομα οχήματος"><button class="button button-quiet" type="submit">＋ Προσθήκη</button></form>
      <ul class="waste-top" id="vehicle-list">${vehicles.map((v) => `<li><span class="product-name" data-no-i18n>${escapeHtml(v.name)}</span><button class="icon-button" type="button" data-action="vehicle-delete" data-id="${escapeHtml(v.id)}" aria-label="${escapeHtml(t('Διαγραφή'))}">🗑️</button></li>`).join('')}</ul></details>`;
}

// Entries of the selected month, in a modal (same month as the summary; its own month switch stays in sync).
function renderTransportHistory() {
  const body = document.querySelector('#transport-history-body');
  if (!body) return;
  const list = (state.transport || []).filter((e) => e.date.startsWith(`${transportMonthKey}-`)).sort((a, b) => b.date.localeCompare(a.date) || String(b.createdAt).localeCompare(String(a.createdAt)));
  const isCurrent = transportMonthKey >= monthKey(localDateKey());
  const total = list.reduce((sum, e) => sum + e.amount, 0);
  body.innerHTML = `<div class="month-switch" role="group" aria-label="${escapeHtml(t('Μήνας'))}"><button class="icon-button" type="button" data-action="transport-month" data-delta="-1" aria-label="${escapeHtml(t('Προηγούμενος μήνας'))}">‹</button><strong id="transport-history-month" data-no-i18n>${escapeHtml(monthLabel(transportMonthKey))}</strong><button class="icon-button" type="button" data-action="transport-month" data-delta="1" aria-label="${escapeHtml(t('Επόμενος μήνας'))}" ${isCurrent ? 'disabled' : ''}>›</button></div>
    ${list.length ? `<p class="field-hint" id="transport-history-total">${escapeHtml(t('{count} έξοδα · σύνολο {total}', { count: list.length, total: money(Math.round(total * 100) / 100) }))}</p>${listSearchField('transport-list', list.length)}<div class="product-list" id="transport-list">${list.map(renderTransportEntry).join('')}</div>` : `<p class="subtle-empty">${escapeHtml(t('Κανένα έξοδο μετακίνησης αυτόν τον μήνα.'))}</p>`}`;
  applyListSearch(body);
}

const transportHistoryDialog = () => document.querySelector('#transport-history-dialog');
function openTransportHistory() {
  const dialog = transportHistoryDialog();
  if (!dialog?.open) listQueries['transport-list'] = '';
  renderTransportHistory();
  if (dialog.open) return;
  dialog.showModal();
  // Android back button: an extra history entry that closes the modal instead of leaving the screen.
  history.pushState({ ...(history.state || {}), transportHistory: true }, '', location.href);
}
function closeTransportHistory() { const dialog = transportHistoryDialog(); if (dialog?.open) dialog.close(); }

// v1.6.5: new entries start on the vehicle used last on this phone (each person usually drives their own); fallback: Κύριο όχημα.
const LAST_VEHICLE_KEY = 'spitothiki:last-vehicle';
function lastVehicle() { try { const id = localStorage.getItem(LAST_VEHICLE_KEY) || ''; return (state.vehicles || []).some((v) => v.id === id) ? id : ''; } catch { return ''; } }
function rememberVehicle(id) { try { if (id) localStorage.setItem(LAST_VEHICLE_KEY, id); else localStorage.removeItem(LAST_VEHICLE_KEY); } catch {} }
function saveTransportForm(form) {
  const error = document.querySelector('#transport-error');
  const id = form.elements.entryId.value;
  const existing = (state.transport || []).find((e) => e.id === id);
  const receiptRef = form.elements.receiptId.value;
  try {
    const entry = createTransport({ ...(existing || {}), id: id || undefined, type: form.elements.type.value, amount: form.elements.amount.value, date: form.elements.date.value, note: form.elements.note.value, liters: form.elements.liters.value, odometer: form.elements.odometer.value, vehicle: form.elements.vehicle.value, ...(receiptRef ? { receiptId: receiptRef } : {}) });
    if (receiptRef) entry.receiptId = receiptRef;
    state.transport = existing ? state.transport.map((e) => (e.id === id ? entry : e)) : [...(state.transport || []), entry];
    if (receiptRef && !(state.receipts || []).some((r) => r.id === receiptRef)) state.receipts = [...(state.receipts || []), { id: receiptRef, date: entry.date, total: entry.amount, store: entry.note, format: 'transport', lines: 0, importedAt: new Date().toISOString() }];
    transportMonthKey = monthKey(entry.date);
    if (entry.type === 'fuel') rememberVehicle(form.elements.vehicle.value);
  } catch (err) { error.textContent = t(err.message); error.hidden = false; return; }
  if (!persist()) return;
  transportDraft = null;
  renderApp();
  showToast(existing ? 'Το έξοδο ενημερώθηκε.' : 'Το έξοδο μετακίνησης καταχωρήθηκε.');
}

function receiptToTransport() {
  const { receipt, id, guess } = receiptState;
  if (!receipt) return;
  const form = document.querySelector('#receipt-manual-form');
  const typed = form ? parseAmount(form.elements.amount?.value) : NaN;
  if (form && !(typed > 0)) {
    const error = document.querySelector('#manual-error');
    if (error) { error.textContent = t('Γράψε ποσό μεγαλύτερο από 0.'); error.hidden = false; }
    form.elements.amount?.focus();
    return;
  }
  const amount = typed > 0 ? typed : (guess?.amount || receipt.total || '');
  const date = form?.elements.date?.value || guess?.date || receipt.date || localDateKey();
  const note = String(form?.elements.store?.value || '').trim() || guess?.note || receipt.issuerName || '';
  const type = guess?.type || 'fuel';
  transportDraft = { ...guess, type, amount: amount || '', date, note, receiptId: id, fromReceipt: true, totalMismatch: Boolean(receiptState.totalMismatch), photoTotal: receiptState.photoTotal };
  receiptState = { step: 'start' };
  renderReceipt();
  document.querySelector('#receipt-dialog').close();
  navigate('transport');
}

// v1.5.5: a receipt saved by mistake as groceries → one tap moves it to Μετακινήσεις (removes the grocery expense, opens the transport form prefilled).
const TOLLISH_RE = /ΔΙΟΔ|DIODI|TOLL|ΑΤΤΙΚΗ\s*Ο[ΔΛ∆]ΟΣ|ATTIKI\s*ODOS|ΟΛΥΜΠΙΑ\s*Ο[ΔΛ∆]ΟΣ|OLYMPIA\s*ODOS|ΝΕΑ\s*Ο[ΔΛ∆]ΟΣ|NEA\s*ODOS|ΚΕΝΤΡΙΚΗ\s*Ο[ΔΛ∆]ΟΣ|KENTRIKI\s*ODOS|ΕΓΝΑΤΙΑ|EGNATIA|ΜΟΡΕΑΣ|MOREAS|ΓΕΦΥΡΑ|GEFYRA|ΑΥΤΟΚΙΝΗΤΟ[ΔΛ∆]ΡΟΜΟΣ|E-?PASS|ΚΑΥΣΙΜ|ΠΡΑΤΗΡΙ|ΒΕΝΖΙΝ|\bBP\b|SHELL|AVIN|\bEKO\b|\bΕΚΟ\b|ELINOIL|REVOIL|CORAL|AEGEAN\s*OIL|JETOIL|CYCLON/i;
function misfiledTransportReceipts() {
  const linked = new Set((state.transport || []).map((e) => e.receiptId).filter(Boolean));
  // v1.5.7: only toll/fuel names (store) or toll ids, dated in the last 14 days — never supermarkets.
  const since = new Date(Date.now() - 14 * 864e5).toISOString().slice(0, 10);
  return (state.receipts || []).filter((r) => r.format !== 'transport' && !linked.has(r.id) && String(r.date || '') >= since && (TOLLISH_RE.test(r.store || '') || String(r.id).startsWith('toll:')))
    .sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 8);
}
function moveReceiptToTransport(id) {
  const r = (state.receipts || []).find((x) => x.id === id); if (!r) return;
  Object.assign(state, deleteReceipt(state, id));
  if (!persist()) return;
  const fuel = /ΚΑΥΣΙΜ|FUEL|ΒΕΝΖΙΝ|BP|SHELL|AVIN|EKO|ΕΚΟ/i.test(r.store || '');
  transportDraft = { type: fuel ? 'fuel' : 'tolls', amount: r.total || '', date: r.date || localDateKey(), note: r.store && r.store !== t('Απόδειξη') ? String(r.store).slice(0, 80) : '', receiptId: id, fromReceipt: true };
  receiptState = { step: 'start' };
  document.querySelector('#receipt-detail-dialog')?.close(); document.querySelector('#receipt-dialog')?.close();
  navigate('transport');
  requestAnimationFrame(() => document.querySelector('#transport-add')?.scrollIntoView({ block: 'center' }));
  showToast(t('Έλεγξε κατηγορία και ποσό και πάτα Αποθήκευση.'));
}
function renderMisfiledBanner() {
  const list = misfiledTransportReceipts(); if (!list.length) return '';
  return `<section class="alert-banner" id="transport-misfiled" role="status"><p>${escapeHtml(t('Αυτές οι αποδείξεις διοδίων/βενζίνης μπήκαν στα ψώνια. Πάτα «Μεταφορά».'))}</p><ul class="misfiled-list">${list.map((r) => `<li><span class="misfiled-name" data-no-i18n>${escapeHtml(formatDate(r.date))} · ${escapeHtml(r.store || t('Απόδειξη'))}</span><strong data-no-i18n>${escapeHtml(money(r.total))}</strong><button class="button button-primary" type="button" data-action="receipt-move-transport" data-id="${escapeHtml(r.id)}">🚗 ${escapeHtml(t('Μεταφορά'))}</button></li>`).join('')}</ul></section>`;
}

function renderTransportReceiptOffer() {
  const { guess, target, duplicate } = receiptState;
  if (duplicate && duplicate.format !== 'transport' && looksLikeTransport(duplicate) && !(state.transport || []).some((e) => e.receiptId === duplicate.id)) return `<div class="alert-banner receipt-transport" id="receipt-move" role="status"><p>${escapeHtml(t('Αυτή η απόδειξη είχε μπει στα ψώνια. Θες να μεταφερθεί στις Μετακινήσεις;'))}</p><div class="settings-actions"><button class="button button-primary" type="button" data-action="receipt-move-transport" data-id="${escapeHtml(duplicate.id)}">🚗 ${escapeHtml(t('Μεταφορά στις Μετακινήσεις'))}</button></div></div>`;
  if (duplicate || (!guess && target !== 'transport')) return '';
  const label = guess?.type === 'tolls' ? t('Μοιάζει με απόδειξη διοδίων.') : guess?.type === 'fuel' ? t('Μοιάζει με απόδειξη καυσίμων.') : '';
  return `<div class="alert-banner receipt-transport" id="receipt-transport" role="status"><p>${escapeHtml(label)} ${escapeHtml(t('Θες να την καταχωρίσεις ως έξοδο μετακίνησης αντί για προϊόντα;'))}</p><div class="settings-actions"><button class="button button-primary" type="button" data-action="receipt-to-transport">🚗 ${escapeHtml(t('Καταχώριση στις Μετακινήσεις'))}</button></div></div>`;
}

// ---------- v1.6.0: «🧹 Δουλειές σπιτιού» ----------
let choresMode = null; // null (list) | { edit: id|'' , draft } | { history: id }
let calendarTab = 'month';
let calendarMonth = '';
let calendarDay = '';
let calendarForm = null;
let choresLastDone = null; // chore id of the last ✓ (undo banner)
const choreToday = () => localDateKey();
const myName = () => String(syncStatus?.user?.name || '').split(' ')[0];
const choreName = (c) => t(c.name);
const STATUS_LABEL = { late: 'καθυστερεί', today: 'σήμερα', ok: 'οκ' };
function choreDayLabel(key) {
  const today = choreToday(); const diff = Math.round((Date.parse(`${key}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 864e5);
  const base = new Intl.DateTimeFormat(locale(), { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${key}T00:00:00Z`));
  return diff === 0 ? t('Σήμερα') : diff === -1 ? `${base} (${t('χθες')})` : diff === 1 ? `${base} (${t('αύριο')})` : base;
}
function renderChoreCard(c) {
  const today = choreToday(); const st = choreStatus(c, today); const last = lastDone(c); const lastBy = c.history?.length ? c.history[c.history.length - 1].by : '';
  return `<article class="chore-card chore-${st}" data-chore="${escapeHtml(c.id)}"><span class="chore-emoji" aria-hidden="true">${escapeHtml(c.emoji)}</span>
    <div class="chore-main"><h3><button class="chore-title" type="button" data-action="chore-history" data-id="${escapeHtml(c.id)}">${escapeHtml(choreName(c))}</button> <span class="chore-pill">${escapeHtml(t(STATUS_LABEL[st]))}</span></h3>
    <p class="chore-meta">${escapeHtml(t('Κάθε {n} μέρες', { n: c.every }))} · ${escapeHtml(t('Τελευταία φορά: {date}', { date: last ? choreDayLabel(last) : t('ποτέ') }))}${lastBy ? ` <span data-no-i18n>(${escapeHtml(lastBy)})</span>` : ''}<br>${escapeHtml(t('Επόμενη:'))} <strong>${escapeHtml(choreDayLabel(nextDue(c)))}</strong>${c.assignee ? ` · 👤 <span data-no-i18n>${escapeHtml(c.assignee)}</span>` : ''}${c.remind ? ' · 🔔' : ''}</p></div>
    <button class="button button-primary chore-done" type="button" data-action="chore-done" data-id="${escapeHtml(c.id)}">✓ ${escapeHtml(t('Έγινε'))}</button></article>`;
}
function renderChoresList() {
  const today = choreToday(); const list = sortChores(state.chores || [], today); const sum = choresSummary(list, today);
  const undo = choresLastDone && (state.chores || []).find((c) => c.id === choresLastDone);
  const summary = list.length ? `<section class="panel chores-summary" id="chores-summary"><p class="chores-sum-line">${sum.late ? `<span class="chore-badge chore-late">${escapeHtml(t('{n} καθυστερούν', { n: sum.late }))}</span>` : ''}${sum.today ? `<span class="chore-badge chore-today">${escapeHtml(t('{n} σήμερα', { n: sum.today }))}</span>` : ''}${sum.ok ? `<span class="chore-badge chore-ok">${escapeHtml(t('{n} εντάξει', { n: sum.ok }))}</span>` : ''}</p></section>` : '';
  return `${renderHeader(t('Δουλειές σπιτιού'), t('Τι πρέπει να γίνει και πότε — χωρίς να το θυμάσαι.'))}
    ${undo ? `<div class="alert-banner" id="chores-undo" role="status"><p>✓ ${escapeHtml(t('Έγινε: {name}', { name: choreName(undo) }))}</p><div class="settings-actions"><button class="button button-quiet" type="button" data-action="chore-undo" data-id="${escapeHtml(undo.id)}">↶ ${escapeHtml(t('Αναίρεση'))}</button></div></div>` : ''}
    ${summary}<div class="chores-list" id="chores-list">${list.map(renderChoreCard).join('')}</div>
    ${list.length ? '' : `<div class="empty-state"><span class="empty-art" aria-hidden="true">🧹</span><h3>${escapeHtml(t('Καμία δουλειά ακόμα'))}</h3><p>${escapeHtml(t('Πρόσθεσε τις δουλειές του σπιτιού και κάθε πόσες μέρες γίνονται.'))}</p></div>`}
    <button class="button button-quiet chores-add" type="button" data-action="chore-new" id="chore-new">＋ ${escapeHtml(t('Νέα δουλειά'))}</button>`;
}
function renderChoreForm() {
  const d = choresMode.draft || {}; const editing = Boolean(choresMode.edit);
  const members = choreMembers(state.chores || [], [myName()]);
  return `${renderHeader(t(editing ? 'Επεξεργασία δουλειάς' : 'Νέα δουλειά'), t('Πες τι και κάθε πόσο· τα υπόλοιπα τα θυμάται η εφαρμογή.'))}
    <section class="panel"><form id="chore-form" novalidate><input type="hidden" name="choreId" value="${escapeHtml(choresMode.edit || '')}">
      <label class="field-label" for="chore-name">${escapeHtml(t('Τι δουλειά;'))}</label><input class="field-input" id="chore-name" name="name" maxlength="50" autocomplete="off" value="${escapeHtml(d.name || '')}" placeholder="${escapeHtml(t('π.χ. Σκούπισμα'))}">
      <div class="chore-chips" id="chore-suggest">${CHORE_SUGGESTIONS.map((x) => `<button class="extras-chip" type="button" data-action="chore-suggest" data-name="${escapeHtml(x.name)}" data-every="${x.every}" data-emoji="${escapeHtml(x.emoji)}"><span aria-hidden="true">${x.emoji}</span> ${escapeHtml(t(x.name))}</button>`).join('')}</div>
      <input type="hidden" name="emoji" value="${escapeHtml(d.emoji || '')}">
      <label class="field-label" for="chore-every">${escapeHtml(t('Κάθε πόσες μέρες;'))}</label>
      <div class="chore-stepper"><button class="icon-button" type="button" data-action="chore-step" data-delta="-1" aria-label="${escapeHtml(t('Λιγότερες'))}">−</button><input class="field-input" id="chore-every" name="every" type="number" min="1" max="365" inputmode="numeric" value="${escapeHtml(String(d.every ?? 7))}"><button class="icon-button" type="button" data-action="chore-step" data-delta="1" aria-label="${escapeHtml(t('Περισσότερες'))}">+</button><span>${escapeHtml(t('μέρες'))}</span></div>
      <label class="check-row chore-remind"><input type="checkbox" name="remind" id="chore-remind" ${d.remind === false ? '' : 'checked'}> <span>🔔 ${escapeHtml(t('Υπενθύμιση'))}</span></label>
      <p class="field-hint" id="chore-remind-hint">${escapeHtml(t('Μία ειδοποίηση το πρωί (09:00) με όλες τις δουλειές της ημέρας. Ενεργοποίησε τις ειδοποιήσεις στις Ρυθμίσεις.'))}</p>
      <label class="field-label" for="chore-assignee">${escapeHtml(t('Ποιος το κάνει; (προαιρετικό)'))}</label><input class="field-input" id="chore-assignee" name="assignee" maxlength="30" list="chore-members" value="${escapeHtml(d.assignee || '')}" placeholder="${escapeHtml(t('Όποιος προλάβει'))}"><datalist id="chore-members">${members.map((m) => `<option value="${escapeHtml(m)}"></option>`).join('')}</datalist>
      ${members.length ? `<div class="chore-chips">${members.map((m) => `<button class="extras-chip" type="button" data-action="chore-assignee" data-name="${escapeHtml(m)}" data-no-i18n>${escapeHtml(m)}</button>`).join('')}</div>` : ''}
      <p class="form-error" id="chore-error" role="alert" hidden></p>
      <div class="dialog-actions">${editing ? `<button class="button button-danger" type="button" data-action="chore-delete" data-id="${escapeHtml(choresMode.edit)}">🗑 ${escapeHtml(t('Διαγραφή'))}</button>` : ''}<button class="button button-quiet" type="button" data-action="chore-back">${escapeHtml(t('Άκυρο'))}</button><button class="button button-primary" type="submit" id="chore-save">${escapeHtml(t('Αποθήκευση'))}</button></div>
    </form></section>`;
}
function renderChoreHistory() {
  const c = (state.chores || []).find((x) => x.id === choresMode.history); if (!c) { choresMode = null; return renderChoresList(); }
  const counts = historyCounts(c, choreToday()); const rows = [...(c.history || [])].reverse();
  return `${renderHeader(`${escapeHtml(c.emoji)} ${escapeHtml(choreName(c))}`, escapeHtml(`${t('Κάθε {n} μέρες', { n: c.every })} · ${t('Επόμενη:')} ${choreDayLabel(nextDue(c))}`))}
    <section class="panel" id="chore-history"><h2>${escapeHtml(t('Ιστορικό'))}</h2>
      <p class="field-hint" id="chore-counts">${escapeHtml(t('Τον τελευταίο μήνα: {n} φορές', { n: counts.total }))}${counts.by.filter((x) => x.name).map((x) => ` · <span data-no-i18n>${escapeHtml(x.name)}</span> ${x.count}`).join('')}</p>
      ${rows.length ? `<ul class="chore-hist">${rows.map((e) => `<li><span>✓ ${escapeHtml(choreDayLabel(e.date))}</span><strong data-no-i18n>${escapeHtml(e.by || '')}</strong></li>`).join('')}</ul>` : `<p class="subtle-empty">${escapeHtml(t('Δεν έχει γίνει ακόμα.'))}</p>`}
      <div class="dialog-actions">${rows.length ? `<button class="button button-quiet" type="button" data-action="chore-undo" data-id="${escapeHtml(c.id)}">↶ ${escapeHtml(t('Αναίρεση τελευταίου'))}</button>` : ''}<button class="button button-quiet" type="button" data-action="chore-edit" data-id="${escapeHtml(c.id)}">✎ ${escapeHtml(t('Επεξεργασία'))}</button><button class="button button-primary" type="button" data-action="chore-done" data-id="${escapeHtml(c.id)}">✓ ${escapeHtml(t('Έγινε σήμερα'))}</button></div>
      <button class="button button-quiet chores-add" type="button" data-action="chore-back">‹ ${escapeHtml(t('Όλες οι δουλειές'))}</button></section>`;
}
function renderChores() {
  if (choresMode?.history) return renderChoreHistory();
  if (choresMode && 'edit' in choresMode) return renderChoreForm();
  return renderChoresList();
}
function saveChoreForm(form) {
  const error = form.querySelector('#chore-error'); const id = form.elements.choreId.value;
  const existing = (state.chores || []).find((c) => c.id === id);
  try {
    const chore = createChore({ ...(existing || {}), id: id || undefined, name: form.elements.name.value, emoji: form.elements.emoji.value || existing?.emoji, every: form.elements.every.value, remind: form.elements.remind.checked, assignee: form.elements.assignee.value }, choreToday());
    state.chores = existing ? state.chores.map((c) => (c.id === id ? chore : c)) : [...(state.chores || []), chore];
  } catch (err) { error.textContent = t(err.message); error.hidden = false; return; }
  if (!persist()) return;
  choresMode = null; renderApp(); scheduleBackgroundSnapshot(); showToast(existing ? 'Η δουλειά ενημερώθηκε.' : 'Η δουλειά προστέθηκε.');
}
function choreAction(action, button) {
  const id = button.dataset.id; const find = () => (state.chores || []).find((c) => c.id === id);
  if (action === 'chore-new') { choresMode = { edit: '', draft: {} }; renderApp(); document.querySelector('#chore-name')?.focus(); }
  else if (action === 'chore-edit') { const c = find(); if (c) { choresMode = { edit: c.id, draft: { ...c } }; renderApp(); } }
  else if (action === 'chore-history') { choresMode = { history: id }; renderApp(); window.scrollTo(0, 0); }
  else if (action === 'chore-back') { choresMode = null; renderApp(); }
  else if (action === 'chore-done') {
    const c = find(); if (!c) return;
    state.chores = state.chores.map((x) => (x.id === id ? markDone(x, { date: choreToday(), by: myName() || x.assignee || '' }) : x));
    if (!persist()) return; choresLastDone = id; renderApp(); scheduleBackgroundSnapshot();
  } else if (action === 'chore-undo') {
    state.chores = (state.chores || []).map((x) => (x.id === id ? undoDone(x) : x));
    if (!persist()) return; choresLastDone = null; renderApp(); scheduleBackgroundSnapshot(); showToast('Αναιρέθηκε.');
  } else if (action === 'chore-delete') {
    choresMode = null;
    undoable('Η δουλειά διαγράφηκε.', () => { state.chores = (state.chores || []).filter((c) => c.id !== id); if (persist()) { renderApp(); scheduleBackgroundSnapshot(); } });
  } else if (action === 'chore-suggest' || action === 'chore-assignee' || action === 'chore-step') {
    const form = document.querySelector('#chore-form'); if (!form) return;
    if (action === 'chore-suggest') { form.elements.name.value = t(button.dataset.name); form.elements.every.value = button.dataset.every; form.elements.emoji.value = button.dataset.emoji; }
    else if (action === 'chore-assignee') form.elements.assignee.value = button.dataset.name;
    else form.elements.every.value = String(Math.min(365, Math.max(1, (Number(form.elements.every.value) || 7) + Number(button.dataset.delta))));
  }
}

function renderTransportCard() {
  const month = transportMonth(state.transport || [], insightsMonth);
  return `<section class="panel settings-card" id="transport-card"><span class="stat-icon">🚗</span><h2>Μετακινήσεις</h2>
    <p class="big-number" id="transport-insights-total">${escapeHtml(money(month.total))}</p>
    ${month.count ? renderBars(month.byType.map((row) => ({ label: `${TRANSPORT_ICONS[row.type]} ${t(TRANSPORT_LABELS[row.type])}`, value: row.total })), money) : '<p class="subtle-empty">Κανένα έξοδο μετακίνησης αυτόν τον μήνα.</p>'}</section>`;
}

function renderBudgetBars(report, { compact = false } = {}) {
  if (!report) return '';
  const line = (row, title) => {
    const width = Math.min(100, row.pct || 0);
    const remainingText = row.remaining == null ? ''
      : row.remaining >= 0 ? t('Απομένουν {amount}', { amount: money(row.remaining) })
      : t('Ξεπέρασες το όριο κατά {amount}', { amount: money(-row.remaining) });
    return `<div class="budget-line is-${row.status}">
      <div class="budget-line-head"><strong>${title}</strong><span>${escapeHtml(t('Ξόδεψες {spent} από {limit}', { spent: money(row.spent), limit: money(row.limit) }))}</span></div>
      <div class="budget-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(100, row.pct || 0)}"><span style="width:${width}%"></span></div>
      <p class="field-hint">${escapeHtml(remainingText)}</p>
    </div>`;
  };
  const daysText = report.total.limit
    ? (report.total.daysLeft === 1 ? t('Απομένει 1 ημέρα αυτόν τον μήνα') : t('Απομένουν {count} ημέρες αυτόν τον μήνα', { count: report.total.daysLeft }))
    : '';
  const projText = report.total.projection != null && report.total.limit
    ? t('Αν συνεχίσεις έτσι: {amount} στο τέλος του μήνα', { amount: money(report.total.projection) })
    : '';
  const banner = report.total.status === 'over'
    ? `<p class="alert-banner is-danger budget-banner" role="alert">${escapeHtml(t('Ξεπέρασες τον προϋπολογισμό του μήνα.'))}</p>`
    : report.categories.some((c) => c.status === 'over')
    ? `<p class="alert-banner is-danger budget-banner" role="alert">${escapeHtml(t('Ξεπέρασες το όριο μιας κατηγορίας.'))}</p>`
    : report.status === 'warn'
    ? `<p class="alert-banner budget-banner" role="status">${escapeHtml(t('Πλησιάζεις το όριο του προϋπολογισμού (80%).'))}</p>`
    : '';
  const cats = (compact ? report.categories.slice(0, 3) : report.categories).map((c) => line(c, `${escapeHtml(c.emoji)} ${escapeHtml(t(c.label))}`)).join('');
  return `${banner}${report.total.limit ? line(report.total, escapeHtml(t('Προϋπολογισμός μήνα'))) : ''}${daysText || projText ? `<p class="field-hint" id="budget-forecast">${escapeHtml([daysText, projText].filter(Boolean).join(' · '))}</p>` : ''}${cats}`;
}

function renderHomeBudget() {
  if (!homeState().budget) return '';
  const today = localDateKey();
  const month = monthKey(today);
  const budget = activeBudget(state.budgets || []);
  if (!hasBudget(budget)) {
    return `<section class="panel" id="home-budget"><div class="panel-heading"><div><h2>${escapeHtml(t('Προϋπολογισμός μήνα'))}</h2><p>${escapeHtml(t('Βάλε ένα συνολικό όριο και, αν θέλεις, όρια ανά κατηγορία. Μετράνε τα ίδια έξοδα με το «Σύνολο εξόδων μήνα».'))}</p></div><button class="panel-link" type="button" data-view="insights">${escapeHtml(t('Βάλε προϋπολογισμό μήνα'))} →</button></div></section>`;
  }
  const report = budgetReport(budget, monthSpend(state, month), { today });
  return `<section class="panel" id="home-budget"><div class="panel-heading"><div><h2>${escapeHtml(t('Προϋπολογισμός μήνα'))}</h2><p data-no-i18n>${escapeHtml(monthLabel(month))}</p></div><button class="panel-link" type="button" data-view="insights">${escapeHtml(t('Αναλυτικά →'))}</button></div>
    ${renderBudgetBars(report, { compact: true })}</section>`;
}

function renderBudgetCard(month = insightsMonth) {
  const today = localDateKey();
  const budget = activeBudget(state.budgets || []);
  const spend = monthSpend(state, month);
  const report = hasBudget(budget) ? budgetReport(budget, spend, { today }) : null;
  const limits = new Map((budget?.categories || []).map((c) => [c.id, c.amount]));
  const fields = (spend.rows || []).map((row) => `<label class="field budget-cat-field"><span class="field-label">${escapeHtml(row.emoji)} ${escapeHtml(t(row.label))}</span><input class="field-input" name="cat-${escapeHtml(row.id)}" inputmode="decimal" value="${escapeHtml(limits.has(row.id) ? String(limits.get(row.id)) : '')}"></label>`).join('');
  return `<section class="panel settings-card" id="budget-card"><span class="stat-icon">🎯</span><h2>${escapeHtml(t('Προϋπολογισμός μήνα'))}</h2>
    <p>${escapeHtml(t('Βάλε ένα συνολικό όριο και, αν θέλεις, όρια ανά κατηγορία. Μετράνε τα ίδια έξοδα με το «Σύνολο εξόδων μήνα».'))}</p>
    ${report ? renderBudgetBars(report) : `<p class="subtle-empty">${escapeHtml(t('Βάλε προϋπολογισμό μήνα'))}</p>`}
    <form id="budget-form" class="budget-form">
      <label class="field"><span class="field-label">${escapeHtml(t('Συνολικό όριο μήνα (€)'))}</span><input class="field-input" name="total" inputmode="decimal" value="${escapeHtml(budget?.total != null ? String(budget.total) : '')}" placeholder="${escapeHtml(t('π.χ. 1.200'))}"></label>
      <h3 class="settings-sub">${escapeHtml(t('Όρια ανά κατηγορία (προαιρετικά)'))}</h3>
      <div class="budget-cat-fields">${fields}</div>
      <div class="dialog-actions"><button class="button button-primary" type="submit">${escapeHtml(t('Αποθήκευση προϋπολογισμού'))}</button>
      ${hasBudget(budget) ? `<button class="button button-quiet" type="button" data-action="budget-clear">${escapeHtml(t('Αφαίρεση ορίων'))}</button>` : ''}</div>
    </form></section>`;
}

function saveBudgetForm(form) {
  try {
    const existing = activeBudget(state.budgets || []);
    const categories = [...form.querySelectorAll('input[name^="cat-"]')].map((el) => ({ id: el.name.slice(4), amount: el.value }));
    const rec = createBudget({ ...(existing || {}), id: 'month', total: form.elements.total.value, categories, createdAt: existing?.createdAt });
    const rest = (state.budgets || []).filter((b) => b.id !== rec.id);
    state.budgets = [...rest, rec];
    if (persist()) { showToast(t('Ο προϋπολογισμός αποθηκεύτηκε.')); renderApp(); }
  } catch (err) {
    showToast(t(err.message || 'Σφάλμα'));
  }
}

function renderEpayCard() {
  const today = localDateKey();
  const saved = activeEpayTarget(state.epayTargets || []);
  const report = epaymentReport({ income: saved?.income, state, today });
  const width = Math.min(100, report?.pct || 0);
  const progress = report && report.target != null ? `<div class="budget-line is-${report.status === 'met' ? 'met' : 'ok'}">
      <div class="budget-line-head"><strong>${escapeHtml(t('Στόχος ηλεκτρονικών πληρωμών'))}</strong><span>${escapeHtml(t('Ξόδεψες {spent} από {target}', { spent: money(report.spent), target: money(report.target) }))}</span></div>
      <div class="budget-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(100, report.pct || 0)}"><span style="width:${width}%"></span></div>
      <p class="field-hint">${escapeHtml(report.status === 'met' ? t('Έφτασες τον ενδεικτικό στόχο.') : t('Απομένουν {amount}', { amount: money(report.remaining) }))}</p>
      ${report.monthly > 0 ? `<p class="field-hint">${escapeHtml(t('Χρειάζεσαι ~{amount} τον μήνα μέχρι τέλος χρονιάς', { amount: money(report.monthly) }))}</p>` : ''}
      <p class="field-hint epay-note">${escapeHtml(t('(όσα δεν ξέρουμε τρόπο πληρωμής μετράνε ως κάρτα· μπορείς να σημειώσεις «Πληρώθηκε με μετρητά» στην απόδειξη)'))}</p>
    </div>` : '';
  const form = `<form id="epay-form" class="epay-form">
      <label class="field"><span class="field-label">${escapeHtml(t('Ετήσιο εισόδημα (€)'))}</span><input class="field-input" name="income" inputmode="decimal" value="${escapeHtml(saved?.income != null ? String(saved.income) : '')}" placeholder="${escapeHtml(t('π.χ. 18.000'))}"></label>
      <div class="dialog-actions"><button class="button button-primary" type="submit">${escapeHtml(t(saved ? 'Άλλαξε το εισόδημα' : 'Αποθήκευση εισοδήματος'))}</button></div>
    </form>`;
  return `<section class="panel settings-card" id="epay-card"><span class="stat-icon">💳</span><h2>${escapeHtml(t('Στόχος ηλεκτρονικών πληρωμών'))}</h2>
    <p>${escapeHtml(t('Για τον φόρο, μετράνε οι πληρωμές με κάρτα ή τράπεζα, περίπου στο 30% του εισοδήματος της χρονιάς (το πολύ 20.000 € στόχος). Ενδεικτικό· για ακρίβεια ρώτα τον λογιστή σου.'))}</p>
    ${progress}${form}</section>`;
}

function saveEpayForm(form) {
  try {
    const existing = activeEpayTarget(state.epayTargets || []);
    const rec = createEpayTarget({ ...(existing || {}), id: EPAY_ID, income: form.elements.income.value, createdAt: existing?.createdAt });
    const rest = (state.epayTargets || []).filter((row) => row.id !== rec.id);
    state.epayTargets = [...rest, rec];
    if (persist()) { showToast(t('Το εισόδημα αποθηκεύτηκε.')); renderApp(); }
  } catch (err) {
    showToast(t(err.message || 'Σφάλμα'));
  }
}

function calendarToday() { return localDateKey(); }
function calendarRows(from, to) { return calendarEntries(state, from, to, { today: calendarToday() }); }
function ensureCalendarCursor() {
  const today = calendarToday();
  if (!calendarMonth) calendarMonth = today.slice(0, 7);
  if (!calendarDay) calendarDay = today;
}
function calendarKindLabel(entry) {
  if (entry.source === 'expiry') return t('Λήξη');
  if (entry.source === 'debit') return t('Πάγια');
  if (entry.source === 'bill') return t('Λογαριασμός');
  if (entry.source === 'chore') return t('Δουλειά σπιτιού');
  return t('Γεγονός');
}
function calendarPeopleNames() {
  try {
    const names = memberNames(householdMembers(), state.people || [], (n) => t('Μέλος {n}', { n }));
    return [...new Set(Object.values(names).filter(Boolean))];
  } catch {
    return (state.people || []).map((p) => p.name).filter(Boolean);
  }
}
function calendarBillStatusLine(entry) {
  if (entry.paid) {
    return entry.paidAt
      ? t('✓ Πληρώθηκε {date}', { date: shortDayMonth(entry.paidAt, calendarToday()) })
      : t('✓ Πληρώθηκε');
  }
  return '';
}
function renderCalendarEntry(entry, { pro = calendarProEnabled() } = {}) {
  const color = pro ? personColor(entry.person) : '';
  const style = color ? ` style="--cal-color:${color}"` : '';
  const time = entry.time ? ` · ${escapeHtml(entry.time)}` : '';
  const who = entry.person && entry.person !== PERSON_ALL ? ` · ${escapeHtml(entry.person)}` : (entry.person === PERSON_ALL ? ` · ${escapeHtml(t('Όλοι'))}` : '');
  const billish = entry.source === 'bill' || entry.source === 'debit';
  const paidLine = billish ? calendarBillStatusLine(entry) : '';
  const extra = paidLine
    ? `<small>${escapeHtml(paidLine)}</small>`
    : (entry.overdue && !billish ? `<small>${escapeHtml(t('Εκκρεμεί από {date}', { date: formatDate(entry.due || entry.date) }))}</small>` : (entry.notes ? `<small>${escapeHtml(entry.notes)}</small>` : ''));
  const amount = entry.amount ? ` · ${escapeHtml(money(entry.amount))}` : '';
  const marker = entry.pending ? '⏳ ' : '';
  const action = entry.source === 'event' ? 'calendar-edit' : 'calendar-open';
  const cls = ['cal-entry', entry.overdue && billish ? 'is-overdue' : ''].filter(Boolean).join(' ');
  return `<button class="${cls}" type="button" data-action="${action}" data-id="${escapeHtml(entry.sourceId || '')}" data-source="${escapeHtml(entry.source)}" data-date="${escapeHtml(entry.date)}"${style}><span><span class="cal-entry-kind">${marker}${escapeHtml(calendarKindLabel(entry))}${time}${who}${amount}</span><strong>${escapeHtml(entry.title)}</strong>${extra}</span></button>`;
}
function renderCalendarList(entries, empty) {
  if (!entries.length) return `<p class="subtle-empty">${escapeHtml(t(empty))}</p>`;
  const pro = calendarProEnabled();
  return entries.map((e) => renderCalendarEntry(e, { pro })).join('');
}
function renderHomeCalendar() {
  if (!homeState().calendar) return '';
  const today = calendarToday();
  const entries = entriesOn(calendarRows(today, today), today);
  return `<section class="panel" id="home-calendar"><div class="panel-heading"><div><h2>${escapeHtml(t('Σήμερα στο ημερολόγιο'))}</h2><p data-no-i18n>${escapeHtml(formatDate(today))}</p></div><button class="panel-link" type="button" data-view="calendar">${escapeHtml(t('Όλα στο ημερολόγιο →'))}</button></div>
    ${renderCalendarList(entries, 'Σήμερα δεν έχει τίποτα στο ημερολόγιο.')}</section>`;
}

function calDaySheet() { return document.querySelector('#cal-day-sheet'); }
function closeCalDaySheet() { const d = calDaySheet(); if (d?.open) d.close(); }
function renderCalDaySheetBody(date) {
  const entries = entriesOn(calendarRows(date, date), date);
  const list = entries.length
    ? renderCalendarList(entries, '')
    : `<p class="subtle-empty" id="cal-day-empty">${escapeHtml(t('Ήσυχη ημέρα. Δεν έχει λήξεις, λογαριασμούς ή γεγονότα.'))}</p>`;
  return `${list}<div class="cal-sheet-actions"><button class="button button-primary" type="button" data-action="calendar-add" data-date="${escapeHtml(date)}" id="cal-day-add">➕ ${escapeHtml(t('Πρόσθεσε γεγονός'))}</button></div>`;
}
function bindCalDaySheet(dialog) {
  if (dialog.dataset.bound) return;
  dialog.dataset.bound = '1';
  dialog.addEventListener('click', (event) => {
    const r = dialog.getBoundingClientRect();
    if (event.clientY < r.top - 1 || event.clientX < r.left - 1 || event.clientX > r.right + 1) dialog.close();
  });
  let startY = 0, dragging = false;
  const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  dialog.addEventListener('pointerdown', (event) => {
    if (event.button && event.button !== 0) return;
    if (!event.target.closest('.cal-sheet-handle, #cal-day-sheet > .dialog-heading')) return;
    dragging = true;
    startY = event.clientY;
    try { dialog.setPointerCapture(event.pointerId); } catch {}
  });
  dialog.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const dy = Math.max(0, event.clientY - startY);
    if (!reduced()) dialog.style.transform = `translateY(${dy}px)`;
  });
  const endDrag = (event) => {
    if (!dragging) return;
    dragging = false;
    const dy = event.clientY - startY;
    dialog.style.transform = '';
    if (dy > 80) dialog.close();
  };
  dialog.addEventListener('pointerup', endDrag);
  dialog.addEventListener('pointercancel', endDrag);
}
function openCalDaySheet(date) {
  const dialog = calDaySheet();
  if (!dialog || !date) return;
  bindCalDaySheet(dialog);
  const title = dialog.querySelector('#cal-day-title');
  const eye = dialog.querySelector('#cal-day-eyebrow');
  if (title) title.textContent = formatDate(date);
  if (eye) eye.textContent = date === calendarToday() ? t('Σήμερα') : t('Ημερολόγιο');
  const body = dialog.querySelector('#cal-day-sheet-body');
  if (body) body.innerHTML = renderCalDaySheetBody(date);
  translateDom(dialog);
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('#cal-day-close')?.focus();
}
function startNewCalendarEvent(date) {
  closeCalDaySheet();
  if (date) {
    calendarDay = date;
    calendarMonth = date.slice(0, 7);
  }
  calendarForm = { id: '' };
  renderApp();
  afterPaint(() => document.querySelector('#cal-title')?.focus());
}

function renderCalendarForm() {
  const today = calendarToday();
  const existing = calendarForm?.id ? (state.events || []).find((e) => e.id === calendarForm.id) : null;
  const ev = existing || { title: '', date: calendarDay || today, time: '', person: PERSON_ALL, notes: '', recur: '' };
  const pro = calendarProEnabled();
  const people = calendarPeopleNames();
  const personOpts = [`<option value="${PERSON_ALL}"${(ev.person || PERSON_ALL) === PERSON_ALL ? ' selected' : ''}>${escapeHtml(t('Όλοι'))}</option>`]
    .concat(people.map((name) => `<option value="${escapeHtml(name)}"${ev.person === name ? ' selected' : ''}>${escapeHtml(name)}</option>`))
    .join('');
  const recurOpts = RECUR_OPTIONS.map((o) => `<option value="${escapeHtml(o.id)}"${(ev.recur || '') === o.id ? ' selected' : ''}>${escapeHtml(t(o.label))}</option>`).join('');
  return `<section class="panel cal-form" id="calendar-form-card"><h2>${escapeHtml(t(existing ? 'Γεγονός' : 'Νέο γεγονός'))}</h2>
    <form id="calendar-form" novalidate>
      <input type="hidden" name="eventId" value="${escapeHtml(existing?.id || '')}">
      <p class="form-error" id="calendar-error" hidden></p>
      <label class="field"><span class="field-label">${escapeHtml(t('Τίτλος'))}</span><input class="field-input" id="cal-title" name="title" maxlength="80" required value="${escapeHtml(ev.title || '')}"></label>
      <div class="field-row">
        <label class="field"><span class="field-label">${escapeHtml(t('Ημερομηνία'))}</span><input class="field-input" type="date" name="date" required value="${escapeHtml(ev.date || today)}"></label>
        <label class="field"><span class="field-label">${escapeHtml(t('Ώρα (προαιρετικά)'))}</span><input class="field-input" type="time" name="time" value="${escapeHtml(ev.time || '')}"></label>
      </div>
      <label class="field"><span class="field-label">${escapeHtml(t('Ποιος'))}</span><select class="field-input" name="person">${personOpts}</select></label>
      ${pro ? `<label class="field"><span class="field-label">${escapeHtml(t('Επανάληψη'))}</span><select class="field-input" name="recur">${recurOpts}</select></label>` : '<input type="hidden" name="recur" value="">'}
      <label class="field"><span class="field-label">${escapeHtml(t('Σημειώσεις'))}</span><textarea class="field-input" name="notes" rows="3" maxlength="240">${escapeHtml(ev.notes || '')}</textarea></label>
      <div class="dialog-actions">${existing ? `<button class="button button-danger" type="button" data-action="calendar-delete" data-id="${escapeHtml(existing.id)}">${escapeHtml(t('Διαγραφή γεγονότος'))}</button>` : ''}<button class="button button-quiet" type="button" data-action="calendar-cancel">${escapeHtml(t('Άκυρο'))}</button><button class="button button-primary" type="submit">${escapeHtml(t('Αποθήκευση'))}</button></div>
    </form>
    ${existing ? `<p class="field-hint"><a class="panel-link" href="${escapeHtml(googleEventUrl(existing))}" target="_blank" rel="noopener">${escapeHtml(t('Άνοιγμα στο Google Calendar'))}</a></p>` : ''}
  </section>`;
}
function renderCalendar() {
  ensureCalendarCursor();
  const today = calendarToday();
  const tabs = [['month', 'Μήνας'], ['today', 'Σήμερα'], ['week', 'Αυτή την εβδομάδα']].map(([id, label]) =>
    `<button class="filter-chip${calendarTab === id ? ' is-active' : ''}" type="button" data-action="calendar-tab" data-id="${id}">${escapeHtml(t(label))}</button>`).join('');
  let body = '';
  if (calendarTab === 'today') {
    const entries = calendarRows(today, today);
    body = renderCalendarList(entries, 'Σήμερα δεν έχει τίποτα στο ημερολόγιο.');
  } else if (calendarTab === 'week') {
    const week = weekBounds(today);
    const entries = calendarRows(week.from, week.to);
    const days = [];
    for (let d = week.from; d <= week.to; d = addDays(d, 1)) {
      const on = entriesOn(entries, d);
      days.push(`<h3 class="settings-sub">${escapeHtml(formatDate(d))}${d === today ? ` · ${escapeHtml(t('Σήμερα'))}` : ''}</h3>${renderCalendarList(on, 'Δεν υπάρχει τίποτα αυτή την ημέρα.')}`);
    }
    body = days.join('');
  } else {
    const bounds = monthBounds(calendarMonth);
    const entries = calendarRows(bounds.from, bounds.to);
    const dows = ['Δευ', 'Τρι', 'Τετ', 'Πεμ', 'Παρ', 'Σαβ', 'Κυρ'].map((d) => `<div class="cal-dow">${escapeHtml(t(d))}</div>`).join('');
    const cells = monthGrid(calendarMonth).map((cell) => {
      const on = entriesOn(entries, cell.date);
      const dots = dayDots(on).map((kind) => `<span class="cal-dot is-${kind}"></span>`).join('');
      const cls = ['cal-day', cell.inMonth ? '' : 'is-out', cell.date === today ? 'is-today' : '', cell.date === calendarDay ? 'is-selected' : ''].filter(Boolean).join(' ');
      const count = on.length;
      const label = count ? `${Number(cell.date.slice(8, 10))}, ${count}` : `${Number(cell.date.slice(8, 10))}`;
      return `<button class="${cls}" type="button" data-action="calendar-select" data-date="${cell.date}" aria-current="${cell.date === today ? 'date' : 'false'}" aria-haspopup="dialog" aria-label="${escapeHtml(label)}"><span class="cal-day-num">${Number(cell.date.slice(8, 10))}</span><span class="cal-dots">${dots}</span></button>`;
    }).join('');
    body = `<div class="cal-month-nav"><button class="icon-button" type="button" data-action="calendar-month" data-delta="-1" aria-label="${escapeHtml(t('Προηγούμενος μήνας'))}">‹</button><h2 data-no-i18n>${escapeHtml(monthLabel(calendarMonth))}</h2><button class="icon-button" type="button" data-action="calendar-month" data-delta="1" aria-label="${escapeHtml(t('Επόμενος μήνας'))}">›</button></div>
      <div class="cal-grid">${dows}${cells}</div>`;
  }
  return `${renderHeader(t('Ημερολόγιο'), t('Λήξεις, λογαριασμοί, πάγιες εντολές, δουλειές και τα δικά σου γεγονότα, σε ένα μέρος.'), t('Νέο γεγονός'))}
    <div class="cal-tabs" role="tablist">${tabs}</div>
    ${calendarForm ? renderCalendarForm() : ''}
    <div class="cal-toolbar"><button class="button" type="button" data-action="calendar-ics">${escapeHtml(t('Πρόσθεσε στο ημερολόγιο του κινητού'))}</button></div>
    ${body}`;
}
function saveCalendarForm(form) {
  const error = form.querySelector('#calendar-error');
  const id = form.elements.eventId.value;
  const existing = (state.events || []).find((e) => e.id === id);
  try {
    const rec = createEvent({
      ...(existing || {}),
      id: id || undefined,
      title: form.elements.title.value,
      date: form.elements.date.value,
      time: form.elements.time.value,
      person: form.elements.person.value,
      notes: form.elements.notes.value,
      recur: form.elements.recur.value
    });
    state.events = existing ? (state.events || []).map((e) => (e.id === id ? rec : e)) : [...(state.events || []), rec];
  } catch (err) {
    error.textContent = t(err.message);
    error.hidden = false;
    return;
  }
  if (!persist()) return;
  calendarForm = null;
  calendarDay = form.elements.date.value;
  calendarMonth = calendarDay.slice(0, 7);
  renderApp();
  showToast(t('Το γεγονός αποθηκεύτηκε.'));
}
function openCalendarSource(source, sourceId) {
  document.querySelector('#menu-sheet')?.close?.();
  closeCalDaySheet();
  if (source === 'expiry') { navigate('pantry'); openItemDialog(sourceId); return; }
  if (source === 'bill' || source === 'debit') { navigate('bills'); openBillDialog(sourceId); return; }
  if (source === 'chore') {
    const c = (state.chores || []).find((x) => x.id === sourceId);
    if (c) choresMode = { edit: c.id, draft: { ...c } };
    navigate('chores');
  }
}
function downloadCalendarIcs() {
  const today = calendarToday();
  const month = calendarMonth || today.slice(0, 7);
  const bounds = monthBounds(month) || { from: today };
  const from = bounds.from < today ? bounds.from : today;
  const entries = calendarRows(from, addDays(today, 90));
  const blob = new Blob([buildIcs(entries)], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'spitothiki-calendar.ics';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  showToast(t('Κατεβάστηκε ένα αρχείο .ics για να το ανοίξεις στο ημερολόγιο του κινητού.'));
}
function calendarAction(action, button) {
  const id = button.dataset.id;
  if (action === 'calendar-tab') { calendarTab = button.dataset.id || 'month'; calendarForm = null; renderApp(); }
  else if (action === 'calendar-month') {
    calendarMonth = shiftMonth(calendarMonth || calendarToday().slice(0, 7), Number(button.dataset.delta) || 0);
    const days = monthBounds(calendarMonth)?.days || 28;
    const day = Math.min(Number((calendarDay || '01').slice(8, 10)), days);
    calendarDay = `${calendarMonth}-${String(day).padStart(2, '0')}`;
    renderApp();
  } else if (action === 'calendar-select') {
    calendarDay = button.dataset.date;
    if (calendarDay) calendarMonth = calendarDay.slice(0, 7);
    const hadForm = Boolean(calendarForm);
    calendarForm = null;
    if (hadForm) renderApp();
    else {
      document.querySelectorAll('.cal-day.is-selected').forEach((el) => el.classList.remove('is-selected'));
      button.classList.add('is-selected');
    }
    afterPaint(() => openCalDaySheet(calendarDay));
  } else if (action === 'calendar-sheet-close') { closeCalDaySheet(); }
  else if (action === 'calendar-add') { startNewCalendarEvent(button.dataset.date || calendarDay); }
  else if (action === 'calendar-cancel') { calendarForm = null; renderApp(); }
  else if (action === 'calendar-edit') { closeCalDaySheet(); calendarForm = { id }; calendarDay = button.dataset.date || calendarDay; renderApp(); afterPaint(() => document.querySelector('#cal-title')?.focus()); }
  else if (action === 'calendar-open') openCalendarSource(button.dataset.source, id);
  else if (action === 'calendar-ics') downloadCalendarIcs();
  else if (action === 'calendar-delete') {
    undoable(t('Το γεγονός διαγράφηκε.'), () => {
      state.events = (state.events || []).filter((e) => e.id !== id);
      calendarForm = null;
      if (persist()) renderApp();
    });
  }
}

async function checkCalendarNotifications() {
  if (!notificationsSupported() || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  const today = calendarToday();
  const items = entriesOn(calendarRows(today, today), today);
  if (!items.length) return;
  let prev = null;
  try { prev = JSON.parse(localStorage.getItem(CAL_NOTICE_KEY) || ''); } catch {}
  if (!calendarShouldNotify(prev, { day: today, count: items.length })) return;
  const title = items.length === 1 ? t('1 στο ημερολόγιο σήμερα') : t('{count} στο ημερολόγιο σήμερα', { count: items.length });
  const body = items.slice(0, 4).map((e) => e.title).join(', ');
  try {
    await showNotification(t('Υπενθύμιση ημερολογίου'), body, 'spitothiki-calendar');
    localStorage.setItem(CAL_NOTICE_KEY, JSON.stringify({ day: today, count: items.length }));
  } catch {}
}


// Everything spent in a month: purchases + bills due + transport + small expenses (separate data, no overlap).
function monthTotals(month) {
  const shopping = monthlySpending(state.purchases || [], month).total;
  const tm = transportMonth(state.transport || [], month);
  const tolls = tm.byType.find((x) => x.type === 'tolls')?.total || 0;
  const transport = Math.round((tm.total - tolls) * 100) / 100;
  const extras = extrasMonth(state.extras || [], month).total;
  const split = billsMonthSplit(state.bills || [], month);
  const bills = Math.round((split.rent + split.other) * 100) / 100;
  // v1.6.8: the user's own categories take their share out of «Αγορές» / «Μικροέξοδα» (no double counting).
  const own = expenseCategoryMonth({ purchases: state.purchases || [], extras: state.extras || [], categories: state.expenseCategories || [] }, month);
  const rows = [{ label: `🛒 ${t('Αγορές')}`, value: own.shopping }, { label: `🏠 ${t('Ενοίκιο / κοινόχρηστα')}`, value: split.rent }, { label: `📄 ${t('Λογαριασμοί')}`, value: split.other }, { label: `🛣️ ${t('Διόδια')}`, value: tolls }, { label: `🚗 ${t('Μετακινήσεις')}`, value: transport }, { label: `☕ ${t('Μικροέξοδα')}`, value: own.extras },
    ...own.rows.map((c) => ({ label: `${c.emoji} ${c.name}`, value: c.total, own: true }))];
  return { rows, pending: { count: split.pendingCount, total: split.pending }, total: Math.round((shopping + tolls + transport + extras + bills) * 100) / 100 };
}
function renderMonthTotals() {
  const { rows, total, pending } = monthTotals(insightsMonth);
  const prev = monthTotals(shiftMonth(insightsMonth, -1));
  const diff = Math.round((total - prev.total) * 100) / 100;
  const trend = !prev.total ? '' : diff > 0 ? t('▲ {amount} από τον προηγούμενο μήνα', { amount: money(diff) }) : diff < 0 ? t('▼ {amount} από τον προηγούμενο μήνα', { amount: money(-diff) }) : t('Ίδιο με τον προηγούμενο μήνα');
  // v1.6.14: only categories with spending this month, biggest first (zero rows such as an unused «Ενοίκιο» hidden).
  const shown = visibleSpendRows(rows.map((row, i) => ({ ...row, label: prev.rows[i]?.value ? `${row.label} · ${t('πριν: {amount}', { amount: money(prev.rows[i].value) })}` : row.label }))).rows;
  return `<section class="panel settings-card" id="month-totals-card"><span class="stat-icon blue">∑</span><h2>Σύνολο εξόδων μήνα</h2><p class="big-number" id="month-grand-total">${escapeHtml(money(total))}</p>
    <p class="field-hint month-trend ${diff > 0 ? 'up' : 'down'}" id="month-trend">${escapeHtml(trend || t('Προηγούμενος μήνας: {amount}', { amount: money(prev.total) }))}</p>
    ${shown.length ? renderBars(shown, money) : `<p class="subtle-empty">${escapeHtml(t('Κανένα έξοδο αυτόν τον μήνα ακόμη.'))}</p>`}${renderPendingBills(pending, 'month-pending-bills')}</section>`;
}
// v1.6.12: «Ποιοι λογαριασμοί μετράνε» for the chosen month: closed by default, one line per bill.
function renderBillsMonthList() {
  const list = billsMonthList(state.bills || [], insightsMonth);
  if (!list.length) return '';
  return `<details class="bills-month-list" id="bills-month-list"><summary>${escapeHtml(t('Ποιοι μετράνε τον {month} ({count})', { month: monthLabel(insightsMonth), count: list.length }))}</summary><ul>${list.map((b) => `<li><span><span data-no-i18n>${escapeHtml(b.name)}</span> <small>${escapeHtml(t('λήξη {date}', { date: formatDate(b.due) }))}${b.paidAt ? ` · ${escapeHtml(t(b.autoPay ? 'πάγια {date}' : 'πληρώθηκε {date}', { date: formatDate(b.paidAt) }))}` : ''} · ${escapeHtml(t(b.by === 'due' ? 'μετράει στη λήξη (παλιός)' : 'μετράει στην πληρωμή'))}</small></span><strong data-no-i18n>${escapeHtml(money(b.amount))}</strong></li>`).join('')}</ul><p class="field-hint">${escapeHtml(t('Λάθος μήνας; Λογαριασμοί → ✎ → «Πληρώθηκε στις» ή «Παλιός λογαριασμός».'))}</p></details>`;
}
// v1.6.11: unpaid bills are not spent money yet: shown apart, never in the totals; they count on the day they are paid.
function renderPendingBills(pending, id) {
  if (!pending?.count) return '';
  return `<button class="field-hint pending-bills text-button" type="button" data-view="bills" id="${id}">⏳ ${escapeHtml(pending.count === 1 ? t('1 απλήρωτος λογαριασμός · {amount} · δεν μετράει ακόμη', { amount: money(pending.total) }) : t('{count} απλήρωτοι λογαριασμοί · {amount} · δεν μετράνε ακόμη', { count: pending.count, amount: money(pending.total) }))}</button>`;
}

// ---------- v1.7.0: «Ποιος πλήρωσε τι» (shared households only) ----------
// Shown only when signed in to a household with 2+ members. Reads the same expenses as «Σύνολο εξόδων μήνα»
// (never changes them); who paid = the member's choice, else whoever entered it. Settlements are not expenses.
const householdMembers = () => (syncStatus?.user && Array.isArray(syncStatus.members) ? syncStatus.members : []);
const whoPaidOn = () => householdMembers().length >= 2 && householdMembers().includes(syncStatus.user.uid);
function ensureMyName() {
  if (!whoPaidOn() || syncStatus.state !== 'synced') return;
  const uid = syncStatus.user.uid;
  if ((state.people || []).some((p) => p.id === uid)) return;
  state.people = [...(state.people || []), { id: uid, name: cleanName(String(syncStatus.user.name || '').split(' ')[0]), updatedAt: new Date().toISOString() }];
  persist();
}
function whoPaidData(month = insightsMonth) {
  const members = householdMembers();
  const names = memberNames(members, state.people || [], (n) => t('Μέλος {n}', { n }));
  const expenses = monthExpenses(state, month, sync?.writers?.() || {});
  const balance = monthBalance({ expenses, payers: state.payers || [], members, split: (state.paySplit || []).find((x) => x.id === 'split'), settlements: state.settlements || [], month });
  return { members, names, expenses, balance };
}
function whoPaidLabel(e) {
  if (e.kind === 'receipt') return `🧾 ${e.label || t('Απόδειξη')}`;
  if (e.kind === 'trip') return `🛒 ${e.label || t('Καλάθι')}`;
  if (e.kind === 'purchase') return `🛒 ${e.label || t('Αγορά')}`;
  if (e.kind === 'bill') return `📄 ${e.label}`;
  if (e.kind === 'transport') return `${TRANSPORT_ICONS[e.type] || '🚗'} ${t(TRANSPORT_LABELS[e.type] || 'Μετακινήσεις')}${e.label ? ` · ${e.label}` : ''}`;
  const cat = extraCats().find((c) => c.id === e.category);
  return `${cat?.emoji || '☕'} ${cat ? extraCatLabel(cat) : t('Μικροέξοδα')}${e.label ? ` · ${e.label}` : ''}`;
}
function renderWhoPaid() {
  // One member (signed in, members known): just a one-line hint, only here in Σύνολο εξόδων.
  if (syncStatus?.user && householdMembers().length === 1) return `<p class="field-hint" id="whopaid-hint">🤝 ${escapeHtml(t('Για «Ποιος πλήρωσε τι» χρειάζονται 2 μέλη: Ρυθμίσεις → Κοινό σπίτι → ＋ Πρόσκληση μέλους.'))}</p>`;
  if (!whoPaidOn()) return '';
  const { members, names, expenses, balance } = whoPaidData();
  const me = syncStatus.user.uid;
  const pct = (m) => `${Math.round(balance.shares[m] * 10) / 10}%`;
  const rows = members.map((m) => ({ label: `${names[m]} · ${t('μερίδιο {pct}', { pct: pct(m) })}`, value: balance.paid[m] }));
  const lines = balance.transfers.length
    ? balance.transfers.map((x) => `<p class="whopaid-owe" data-no-i18n>${escapeHtml(t('{from} χρωστάει σε {to}: {amount}', { from: names[x.from], to: names[x.to], amount: money(x.amount) }))}</p>`).join('')
    : `<p class="whopaid-owe is-even">${escapeHtml(balance.counted ? t('Είστε πάτσι αυτόν τον μήνα ✓') : t('Κανένα έξοδο αυτόν τον μήνα ακόμη.'))}</p>`;
  const done = balance.settlements.map((x) => `<li><span data-no-i18n>${escapeHtml(t('Εξοφλήθηκε {date}: {from} → {to} {amount}', { date: formatDate(x.date), from: names[x.from], to: names[x.to], amount: money(x.amount) }))}</span><button class="icon-button" type="button" data-action="whopaid-unsettle" data-id="${escapeHtml(x.id)}" aria-label="${escapeHtml(t('Αναίρεση εξόφλησης'))}">×</button></li>`).join('');
  const options = (cur) => [...members.map((m) => `<option value="${escapeHtml(m)}" data-no-i18n ${cur === m ? 'selected' : ''}>${escapeHtml(names[m])}</option>`), `<option value="${SHARED}" ${cur === SHARED ? 'selected' : ''}>${escapeHtml(t('Κοινό ταμείο / δεν μετράει'))}</option>`, cur ? '' : `<option value="" selected>${escapeHtml(t('Χωρίς πληρωτή'))}</option>`].join('');
  const list = expenses.map((e) => { const cur = payerOf(e, state.payers || [], members); return `<li><span><span data-no-i18n>${escapeHtml(whoPaidLabel(e))}</span> <small>${escapeHtml(formatDate(e.date))} · <strong data-no-i18n>${escapeHtml(money(e.amount))}</strong></small></span><label class="whopaid-select"><span class="visually-hidden">${escapeHtml(t('Πλήρωσε'))}</span><select class="field-input" data-whopaid-key="${escapeHtml(e.key)}">${options(cur)}</select></label></li>`; }).join('');
  const split = (state.paySplit || []).find((x) => x.id === 'split');
  return `<section class="panel settings-card" id="whopaid-card"><span class="stat-icon">🤝</span><h2>${escapeHtml(t('Ποιος πλήρωσε τι'))}</h2>
    <p class="field-hint">${escapeHtml(t('{month} · μετράνε {amount}', { month: monthLabel(insightsMonth), amount: money(balance.counted) }))}</p>
    ${renderBars(rows, money)}
    ${balance.shared ? `<p class="field-hint" id="whopaid-shared">${escapeHtml(t('Κοινό ταμείο (δεν μετράει): {amount}', { amount: money(balance.shared) }))}</p>` : ''}
    ${balance.unknown ? `<p class="field-hint" id="whopaid-unknown">${escapeHtml(t('Χωρίς πληρωτή: {amount} · διάλεξε παρακάτω ποιος πλήρωσε', { amount: money(balance.unknown) }))}</p>` : ''}
    <div id="whopaid-balance">${lines}</div>
    ${balance.transfers.length ? `<div class="settings-actions"><button class="button button-primary" type="button" data-action="whopaid-settle" id="whopaid-settle">✓ ${escapeHtml(t('Εξοφλήθηκε'))}</button></div>` : ''}
    ${done ? `<ul class="whopaid-done" id="whopaid-done">${done}</ul>` : ''}
    ${expenses.length ? `<details class="collapsible whopaid-list" id="whopaid-list" ${openAttr('whopaid-list')}><summary>${escapeHtml(t('Ποιος πλήρωσε κάθε έξοδο ({count})', { count: expenses.length }))}</summary><ul>${list}</ul></details>` : ''}
    <details class="collapsible whopaid-list" id="whopaid-settings" ${openAttr('whopaid-settings')}><summary>${escapeHtml(t('Όνομα και μοίρασμα'))}</summary>
      <form id="whopaid-form" novalidate>
        <label class="field-label" for="whopaid-name">${escapeHtml(t('Το όνομά μου'))}</label><input class="field-input" id="whopaid-name" name="name" maxlength="30" value="${escapeHtml((state.people || []).find((p) => p.id === me)?.name || '')}" placeholder="${escapeHtml(names[me])}" autocomplete="off">
        <p class="field-label">${escapeHtml(t('Ποσοστό του καθενός (%)'))}</p>
        ${members.map((m) => `<div class="whopaid-share"><label for="whopaid-share-${escapeHtml(m)}" data-no-i18n>${escapeHtml(names[m])}</label><input class="field-input" id="whopaid-share-${escapeHtml(m)}" name="share" data-member="${escapeHtml(m)}" type="number" min="0" max="100" step="1" inputmode="numeric" value="${escapeHtml(String(Math.round((split ? balance.shares[m] : 100 / members.length) * 10) / 10))}"></div>`).join('')}
        <p class="field-hint">${escapeHtml(t('Αρχικά μισά-μισά (ίσα). Τα ποσοστά ισχύουν για όλους τους μήνες.'))}</p>
        <div class="settings-actions"><button class="button button-quiet" type="button" data-action="whopaid-equal">${escapeHtml(t('Ίσα'))}</button><button class="button button-primary" type="submit">${escapeHtml(t('Αποθήκευση'))}</button></div>
      </form></details></section>`;
}
function saveWhoPaidForm(form) {
  const me = syncStatus.user?.uid; if (!me) return;
  const now = new Date().toISOString();
  const name = cleanName(form.elements.name.value);
  state.people = [...(state.people || []).filter((p) => p.id !== me), { id: me, name, updatedAt: now }];
  const shares = {}; for (const input of form.querySelectorAll('[name="share"]')) shares[input.dataset.member] = Math.max(0, Math.min(100, Number(String(input.value).replace(',', '.')) || 0));
  if (Object.values(shares).some((v) => v > 0)) state.paySplit = [...(state.paySplit || []).filter((x) => x.id !== 'split'), { id: 'split', shares, updatedAt: now }];
  if (!persist()) return;
  renderApp(); showToast('Αποθηκεύτηκε.');
}

// ---------- Small daily expenses (coffee, snacks, tobacco…) ----------
let extrasMonthKey = monthKey(localDateKey());
let extrasDraft = null; // manual form prefill / edit
let extrasAsk = null; // category id (or 'suggest:<id>') waiting for its first price
let extrasLast = null; // id of the entry just added with a quick button (undo / change)
let extrasCatEdit = null; // category being renamed
const extraCats = () => extraCategories(state.extraCategories || [], state.extras || []);
const extraCatLabel = (c) => (c.legacy ? t(c.name) : c.name);
const SUGGEST_OFF_KEY = 'spitothiki:extras-suggestions-off';
const suggestionsOff = () => { try { return localStorage.getItem(SUGGEST_OFF_KEY) === '1'; } catch { return false; } };
function extraCatOf(id) {
  const c = extraCats().find((x) => x.id === id);
  if (c) return { emoji: c.emoji || EXTRA_DEFAULT_EMOJI, label: extraCatLabel(c) };
  const sug = String(id).startsWith('suggest:') && EXTRA_SUGGESTIONS.find((x) => `suggest:${x.id}` === id);
  if (sug) return { emoji: sug.emoji, label: t(sug.name) };
  const d = LEGACY_EXTRA_CATEGORIES.find((x) => x.id === id);
  const stored = (state.extraCategories || []).find((x) => x.id === id);
  if (d || stored?.name) return { emoji: stored?.emoji || d?.emoji || EXTRA_DEFAULT_EMOJI, label: stored?.name || t(d.name) };
  return { emoji: EXTRA_DEFAULT_EMOJI, label: t('Κατηγορία που διαγράφηκε') };
}
const extraMonthList = (month) => (state.extras || []).filter((e) => e.date.startsWith(`${month}-`)).sort((a, b) => b.date.localeCompare(a.date) || String(b.createdAt).localeCompare(String(a.createdAt)));

function renderExtraEntry(entry) {
  const c = extraCatOf(entry.category);
  const meta = [formatDate(entry.date)];
  if (entry.qty > 1) meta.push(`× ${entry.qty} (${money(unitPrice(entry))})`);
  return `<article class="product-card bill-row extras-row" data-extra="${escapeHtml(entry.id)}"><span class="product-emoji" aria-hidden="true">${escapeHtml(c.emoji)}</span>
    <div class="bill-main"><h3 class="product-name">${escapeHtml(c.label)}</h3><p class="bill-meta" data-no-i18n>${escapeHtml([...meta, ...(expCatOf(entry.expenseCategory) ? [expCatLabel(expCatOf(entry.expenseCategory))] : [])].join(' · '))}${entry.note ? ` · ${escapeHtml(entry.note)}` : ''}</p></div>
    <strong class="bill-amount">${escapeHtml(money(entry.amount))}</strong>
    <div class="bill-actions"><button class="icon-button" type="button" data-action="extras-edit" data-id="${escapeHtml(entry.id)}" aria-label="${escapeHtml(t('Επεξεργασία'))}">✎</button><button class="icon-button" type="button" data-action="extras-delete" data-id="${escapeHtml(entry.id)}" aria-label="${escapeHtml(t('Διαγραφή'))}">🗑️</button></div></article>`;
}

function renderExtrasAsk() {
  if (!extrasAsk) return '';
  const c = extraCatOf(extrasAsk);
  return `<form class="extras-ask" id="extras-price-form" novalidate><input type="hidden" name="category" value="${escapeHtml(extrasAsk)}">
    <label class="field-label" for="extras-ask-amount">${escapeHtml(t('Πόσο κοστίζει: {name};', { name: `${c.emoji} ${c.label}` }))}</label>
    <div class="extras-ask-row"><input class="field-input" id="extras-ask-amount" name="amount" type="number" min="0" max="10000" step="0.01" inputmode="decimal" placeholder="€" aria-label="${escapeHtml(t('Ποσό (€)'))}"><button class="button button-primary" type="submit" id="extras-ask-save">${escapeHtml(t('Καταχώριση'))}</button><button class="button button-quiet" type="button" data-action="extras-ask-cancel">${escapeHtml(t('Άκυρο'))}</button></div>
    <p class="field-hint">${escapeHtml(t('Την επόμενη φορά αρκεί ένα πάτημα — θα μπαίνει αυτή η τιμή.'))}</p>
    <p class="form-error" id="extras-ask-error" role="alert" hidden></p></form>`;
}

function renderExtrasLast() {
  const e = extrasLast && (state.extras || []).find((x) => x.id === extrasLast);
  if (!e) return '';
  const c = extraCatOf(e.category);
  return `<div class="alert-banner extras-last" id="extras-last" role="status"><p>✓ ${escapeHtml(t('Καταχωρήθηκε: {name} · {amount}', { name: `${c.emoji} ${c.label}`, amount: money(e.amount) }))}</p>
    <div class="extras-last-actions"><div class="qty-stepper" role="group" aria-label="${escapeHtml(t('Ποσότητα'))}"><button class="icon-button" type="button" data-action="extras-qty" data-delta="-1" aria-label="${escapeHtml(t('Λιγότερα'))}" ${e.qty <= 1 ? 'disabled' : ''}>−</button><strong id="extras-last-qty" data-no-i18n>× ${e.qty}</strong><button class="icon-button" type="button" data-action="extras-qty" data-delta="1" aria-label="${escapeHtml(t('Περισσότερα'))}">+</button></div>
    <button class="button button-quiet" type="button" data-action="extras-last-edit">✎ ${escapeHtml(t('Αλλαγή ποσού'))}</button><button class="button button-quiet" type="button" data-action="extras-undo" id="extras-undo">↶ ${escapeHtml(t('Αναίρεση'))}</button></div></div>`;
}

// Faint chips while the user has no buttons of their own; a chip becomes a real button only when used.
function renderExtrasSuggestions() {
  if (suggestionsOff()) return `<p class="field-hint" id="extras-empty">${escapeHtml(t('Γράψε παρακάτω κάτι που αγοράζεις συχνά — γίνεται κουμπί.'))}</p>`;
  return `<div class="extras-suggest" id="extras-suggest"><p class="field-hint">${escapeHtml(t('Δεν έχεις ακόμα κουμπιά. Γράψε παρακάτω κάτι που αγοράζεις συχνά ή πάτα μια πρόταση:'))}</p>
    <div class="extras-suggest-row">${EXTRA_SUGGESTIONS.map((x) => `<button class="extras-chip" type="button" data-action="extras-suggest" data-id="${escapeHtml(x.id)}"><span aria-hidden="true">${x.emoji}</span> ${escapeHtml(t(x.name))}</button>`).join('')}<button class="icon-button extras-chip-off" type="button" data-action="extras-suggest-off" aria-label="${escapeHtml(t('Απόκρυψη προτάσεων'))}" title="${escapeHtml(t('Απόκρυψη προτάσεων'))}">×</button></div></div>`;
}
// Typing an item once (name + price) records it today and turns it into a quick button.
function renderExtrasNewForm(first) {
  return `<form class="extras-new" id="extras-new-form" novalidate><label class="field-label" for="extras-new-name">${escapeHtml(t(first ? 'Το πρώτο σου κουμπί' : '＋ Νέο κουμπί'))}</label>
    <div class="extras-new-row">${emojiPickButton('extras-new-emoji')}<input class="field-input" id="extras-new-name" name="name" maxlength="40" placeholder="${escapeHtml(t('π.χ. Φρέντο'))}" aria-label="${escapeHtml(t('Τι αγόρασες;'))}" autocomplete="off"><input class="field-input" id="extras-new-amount" name="amount" type="number" min="0" max="10000" step="0.01" inputmode="decimal" placeholder="€" aria-label="${escapeHtml(t('Ποσό (€)'))}"><button class="button button-primary" type="submit" id="extras-new-save">${escapeHtml(t('Καταχώριση'))}</button>${emojiPickerPanel('extras-new-emoji')}</div>
    <p class="field-hint">${escapeHtml(t('Καταχωρείται σήμερα και γίνεται κουμπί· την επόμενη φορά αρκεί ένα πάτημα.'))}</p>
    <p class="form-error" id="extras-new-error" role="alert" hidden></p></form>`;
}

function emojiPickButton(inputId, value = '') {
  const shown = value || EXTRA_DEFAULT_EMOJI;
  return `<button type="button" class="emoji-pick-btn" data-action="emoji-pick-open" aria-haspopup="dialog" aria-expanded="false" aria-controls="${escapeHtml(inputId)}-picker" aria-label="${escapeHtml(t('Εικονίδιο (προαιρετικό)'))}" title="${escapeHtml(t('Διάλεξε εικονίδιο'))}"><span class="emoji-pick-preview" aria-hidden="true">${escapeHtml(shown)}</span></button>
    <input class="extras-emoji-input visually-hidden" id="${escapeHtml(inputId)}" name="emoji" maxlength="16" value="${escapeHtml(value)}" placeholder="${EXTRA_DEFAULT_EMOJI}" data-emoji-manual="${value ? '1' : ''}" tabindex="-1" autocomplete="off">`;
}
function emojiPickerPanel(inputId) {
  const groups = EXTRA_EMOJI_GROUPS.map((g) => `<div class="emoji-picker-group"><h3 class="emoji-picker-label">${escapeHtml(t(g.label))}</h3><div class="emoji-picker-grid" role="group" aria-label="${escapeHtml(t(g.label))}">${g.emojis.map((e) => `<button type="button" class="emoji-pick-choice" data-action="emoji-pick" data-emoji="${escapeHtml(e)}" aria-label="${escapeHtml(t('Εικονίδιο {emoji}', { emoji: e }))}" data-no-i18n>${e}</button>`).join('')}</div></div>`).join('');
  return `<div class="emoji-picker" id="${escapeHtml(inputId)}-picker" hidden role="dialog" aria-label="${escapeHtml(t('Διάλεξε εικονίδιο'))}">
      ${groups}
      <div class="emoji-picker-custom"><label class="field-label" for="${escapeHtml(inputId)}-custom">${escapeHtml(t('Άλλο emoji'))}</label><input class="field-input" id="${escapeHtml(inputId)}-custom" maxlength="16" autocomplete="off" inputmode="text" data-emoji-custom="${escapeHtml(inputId)}" placeholder="${escapeHtml(t('Γράψε ή επικόλλησε ένα emoji'))}" aria-label="${escapeHtml(t('Άλλο emoji'))}"></div>
    </div>`;
}
function closeEmojiPickers(except) {
  document.querySelectorAll('.emoji-picker').forEach((p) => {
    if (p === except) return;
    p.hidden = true;
    document.querySelector(`[aria-controls="${p.id}"]`)?.setAttribute('aria-expanded', 'false');
  });
}
function setEmojiPreview(input, emoji, manual) {
  if (!input) return;
  if (manual) { input.value = emoji; input.dataset.emojiManual = '1'; }
  else { input.value = ''; delete input.dataset.emojiManual; }
  const preview = input.form?.querySelector('.emoji-pick-preview');
  if (preview) preview.textContent = emoji || input.placeholder || EXTRA_DEFAULT_EMOJI;
  input.placeholder = emoji || EXTRA_DEFAULT_EMOJI;
}
function syncExtrasEmojiFromName(nameInput) {
  const input = nameInput?.form?.elements?.emoji;
  if (!input || input.dataset.emojiManual === '1') return;
  const suggested = suggestEmoji(nameInput.value) || EXTRA_DEFAULT_EMOJI;
  setEmojiPreview(input, suggested, false);
}

function saveExtrasNew(form) {
  const error = document.querySelector('#extras-new-error');
  const name = form.elements.name.value;
  try {
    const amountCheck = createExtra({ category: 'x', amount: form.elements.amount.value, date: localDateKey() });
    let cat = findExtraCategory(extraCats(), name);
    if (!cat) {
      const stored = state.extraCategories || [];
      cat = createExtraCategory({ name, emoji: form.elements.emoji.value }, stored, undefined, state.extras || []);
      state.extraCategories = [...stored, cat];
    }
    addExtra({ ...amountCheck, category: cat.id }, true);
  } catch (err) { error.textContent = t(err.message); error.hidden = false; }
}

function renderExtrasForm() {
  const d = extrasDraft || {};
  const cats = extraCats();
  const sel = d.category || cats[0]?.id || '';
  const opts = cats.map((c) => `<option value="${escapeHtml(c.id)}" data-no-i18n ${c.id === sel ? 'selected' : ''}>${escapeHtml(`${c.emoji || EXTRA_DEFAULT_EMOJI} ${extraCatLabel(c)}`)}</option>`).join('')
    + (d.category && !cats.some((c) => c.id === d.category) ? `<option value="${escapeHtml(d.category)}" selected data-no-i18n>${escapeHtml(extraCatOf(d.category).label)}</option>` : '');
  if (!cats.length && !d.id) return '';
  return `<details class="panel collapsible" id="extras-add" ${d.id || openPanels.has('extras-add') ? 'open' : ''}><summary><h2>${escapeHtml(t(d.id ? 'Επεξεργασία εξόδου' : 'Καταχώριση με το χέρι'))}</h2>${d.id ? '' : `<span class="field-hint">${escapeHtml(t('Για άλλη μέρα, άλλη τιμή ή σημείωση.'))}</span>`}</summary>
    <form id="extras-form" novalidate><input type="hidden" name="entryId" value="${escapeHtml(d.id || '')}">
      <div class="field-row"><div><label class="field-label" for="extras-category">${escapeHtml(t('Είδος'))}</label><select class="field-input" id="extras-category" name="category">${opts}</select></div>
        <div><label class="field-label" for="extras-amount">${escapeHtml(t('Ποσό (€)'))}</label><input class="field-input" id="extras-amount" name="amount" type="number" min="0" max="10000" step="0.01" inputmode="decimal" required value="${escapeHtml(d.amount ?? '')}"></div></div>
      <div class="field-row"><div><label class="field-label" for="extras-qty">${escapeHtml(t('Τεμάχια'))}</label><input class="field-input" id="extras-qty" name="qty" type="number" min="1" max="99" step="1" inputmode="numeric" value="${escapeHtml(d.qty ?? 1)}"></div>
        <div><label class="field-label" for="extras-date">${escapeHtml(t('Ημερομηνία'))}</label><input class="field-input" id="extras-date" name="date" type="date" required value="${escapeHtml(d.date || localDateKey())}"></div></div>
      <label class="field-label" for="extras-expcat">${escapeHtml(t('Κατηγορία εξόδου'))}</label><select class="field-input expcat-select" id="extras-expcat" name="expenseCategory" data-prev="${escapeHtml(d.expenseCategory || '')}">${expCatOptions(d.expenseCategory || '', 'extra')}</select>${expCatHint('extras-expcat-hint')}${expCatInlineRow()}
      <label class="field-label" for="extras-note">${escapeHtml(t('Σημείωση'))}</label><input class="field-input" id="extras-note" name="note" maxlength="80" placeholder="${escapeHtml(t('π.χ. καφές με συνάδελφο'))}" value="${escapeHtml(d.note || '')}">
      <p class="field-hint">${escapeHtml(t('Το ποσό είναι το σύνολο για όλα τα τεμάχια.'))}</p>
      <p class="form-error" id="extras-error" role="alert" hidden></p>
      <div class="dialog-actions">${d.id ? `<button class="button button-quiet" type="button" data-action="extras-cancel">${escapeHtml(t('Άκυρο'))}</button>` : ''}<button class="button button-primary" type="submit" id="extras-save">${escapeHtml(t('Αποθήκευση'))}</button></div>
    </form></details>`;
}

function renderExtrasCategories() {
  const cats = extraCats();
  if (!cats.length) return '';
  const row = (c) => (extrasCatEdit === c.id
    ? `<li><form class="extras-cat-form" id="extras-cat-edit-form" novalidate><input type="hidden" name="catId" value="${escapeHtml(c.id)}">${emojiPickButton('extras-cat-emoji', c.emoji || '')}<input class="field-input" name="name" maxlength="40" value="${escapeHtml(extraCatLabel(c))}" aria-label="${escapeHtml(t('Όνομα κατηγορίας'))}" data-no-i18n><button class="button button-primary" type="submit">${escapeHtml(t('Αποθήκευση'))}</button><button class="button button-quiet" type="button" data-action="extras-cat-cancel">${escapeHtml(t('Άκυρο'))}</button>${emojiPickerPanel('extras-cat-emoji')}</form></li>`
    : `<li><span class="product-name">${escapeHtml(c.emoji || EXTRA_DEFAULT_EMOJI)} ${escapeHtml(extraCatLabel(c))}</span><span class="extras-cat-actions"><button class="icon-button" type="button" data-action="extras-cat-edit" data-id="${escapeHtml(c.id)}" aria-label="${escapeHtml(t('Μετονομασία'))}">✎</button><button class="icon-button" type="button" data-action="extras-cat-delete" data-id="${escapeHtml(c.id)}" aria-label="${escapeHtml(t('Διαγραφή'))}">🗑️</button></span></li>`);
  return `<details class="panel collapsible extras-cats" id="extras-categories" ${extrasCatEdit || openPanels.has('extras-categories') ? 'open' : ''}><summary><h2>${escapeHtml(t('Τα κουμπιά μου'))}</h2><span class="field-hint">${escapeHtml(t('Μετονόμασε ή αφαίρεσε κουμπιά. Τα πιο συχνά μπαίνουν πρώτα.'))}</span></summary>
    <ul class="waste-top" id="extras-cat-list">${cats.map(row).join('')}</ul>
    <p class="form-error" id="extras-cat-error" role="alert" hidden></p></details>`;
}

function renderExtras() {
  const entries = state.extras || [];
  const cats = extraCats();
  const today = localDateKey();
  const sum = extrasSummary(entries, today);
  const month = extrasMonth(entries, extrasMonthKey, cats);
  const list = extraMonthList(extrasMonthKey);
  const isCurrent = extrasMonthKey >= monthKey(today);
  const todayCount = (id) => entries.filter((e) => e.date === today && e.category === id).reduce((s, e) => s + (e.qty || 1), 0);
  const quick = cats.map((c) => {
    const price = lastUnitPrice(entries, c.id);
    const n = todayCount(c.id);
    return `<button class="extras-quick-button" type="button" data-action="extras-quick" data-id="${escapeHtml(c.id)}"><span class="extras-emoji" aria-hidden="true">${escapeHtml(c.emoji || EXTRA_DEFAULT_EMOJI)}</span><span class="extras-name" data-no-i18n>${escapeHtml(extraCatLabel(c))}</span><span class="extras-price" data-no-i18n>${escapeHtml(price ? money(price) : t('όρισε τιμή'))}</span>${n ? `<span class="extras-badge" data-no-i18n>${escapeHtml(t('{count} σήμερα', { count: n }))}</span>` : ''}</button>`;
  }).join('');
  const top = month.byCategory[0];
  return `${renderHeader('Μικροέξοδα', 'Καφές, σάντουιτς, καπνός και ό,τι μικρό πληρώνεις κάθε μέρα — με ένα πάτημα.')}
    <section class="panel" id="extras-quick-panel"><div class="panel-heading"><div><h2>Γρήγορη καταχώριση</h2><p>Ένα πάτημα = ένα έξοδο σήμερα, με την τελευταία τιμή.</p></div></div>
      ${renderExtrasAsk()}${renderExtrasLast()}
      ${cats.length ? `<div class="extras-quick" id="extras-quick">${quick}</div>` : renderExtrasSuggestions()}
      ${renderExtrasNewForm(!cats.length)}</section>
    <section class="stats-grid extras-stats" aria-label="${escapeHtml(t('Σύνοψη μικροεξόδων'))}">
      <article class="stat-card"><span class="stat-icon">☀️</span><div><strong id="extras-today">${escapeHtml(money(sum.today))}</strong><span>${escapeHtml(t('σήμερα'))}</span></div></article>
      <article class="stat-card"><span class="stat-icon amber">7</span><div><strong id="extras-week">${escapeHtml(money(sum.week))}</strong><span>${escapeHtml(t('αυτή την εβδομάδα'))}</span></div></article>
      <article class="stat-card"><span class="stat-icon blue">€</span><div><strong id="extras-month-now">${escapeHtml(money(sum.month))}</strong><span>${escapeHtml(t('αυτόν τον μήνα'))}</span></div></article></section>
    <div class="month-switch" role="group" aria-label="${escapeHtml(t('Μήνας'))}"><button class="icon-button" type="button" data-action="extras-month" data-delta="-1" aria-label="${escapeHtml(t('Προηγούμενος μήνας'))}">‹</button><strong id="extras-month" data-no-i18n>${escapeHtml(monthLabel(extrasMonthKey))}</strong><button class="icon-button" type="button" data-action="extras-month" data-delta="1" aria-label="${escapeHtml(t('Επόμενος μήνας'))}" ${isCurrent ? 'disabled' : ''}>›</button></div>
    <section class="panel" id="extras-month-panel"><div class="panel-heading"><div><h2>Σύνολο μήνα</h2><p class="big-number" id="extras-total">${escapeHtml(money(month.total))}</p></div></div>
      ${top ? `<p class="field-hint" id="extras-top" data-no-i18n>${escapeHtml(t('{name}: {total} τον μήνα', { name: `${extraCatOf(top.category).emoji} ${extraCatOf(top.category).label}`, total: money(top.total) }))}</p>${renderBars(month.byCategory.map((r) => ({ label: `${extraCatOf(r.category).emoji} ${extraCatOf(r.category).label} × ${r.count}`, value: r.total })), money)}` : `<p class="subtle-empty">${escapeHtml(t('Κανένα μικροέξοδο αυτόν τον μήνα.'))}</p>`}
      <button class="button button-quiet history-open" type="button" data-action="extras-history" id="extras-history-open" aria-haspopup="dialog">📋 ${escapeHtml(t('Ιστορικό ({count})', { count: list.length }))}</button></section>
    ${renderExtrasForm()}
    ${renderExtrasCategories()}`;
}

function renderExtrasHistory() {
  const body = document.querySelector('#extras-history-body');
  if (!body) return;
  const list = extraMonthList(extrasMonthKey);
  const isCurrent = extrasMonthKey >= monthKey(localDateKey());
  const total = list.reduce((sum, e) => sum + e.amount, 0);
  body.innerHTML = `<div class="month-switch" role="group" aria-label="${escapeHtml(t('Μήνας'))}"><button class="icon-button" type="button" data-action="extras-month" data-delta="-1" aria-label="${escapeHtml(t('Προηγούμενος μήνας'))}">‹</button><strong id="extras-history-month" data-no-i18n>${escapeHtml(monthLabel(extrasMonthKey))}</strong><button class="icon-button" type="button" data-action="extras-month" data-delta="1" aria-label="${escapeHtml(t('Επόμενος μήνας'))}" ${isCurrent ? 'disabled' : ''}>›</button></div>
    ${list.length ? `<p class="field-hint" id="extras-history-total">${escapeHtml(t('{count} έξοδα · σύνολο {total}', { count: list.length, total: money(Math.round(total * 100) / 100) }))}</p>${listSearchField('extras-list', list.length)}<div class="product-list" id="extras-list">${list.map(renderExtraEntry).join('')}</div>` : `<p class="subtle-empty">${escapeHtml(t('Κανένα μικροέξοδο αυτόν τον μήνα.'))}</p>`}`;
  translateDom(body);
  applyListSearch(body);
}
const extrasHistoryDialog = () => document.querySelector('#extras-history-dialog');
function openExtrasHistory() {
  const dialog = extrasHistoryDialog();
  if (!dialog?.open) listQueries['extras-list'] = '';
  renderExtrasHistory();
  if (dialog.open) return;
  dialog.showModal();
  history.pushState({ ...(history.state || {}), extrasHistory: true }, '', location.href);
}
function closeExtrasHistory() { const dialog = extrasHistoryDialog(); if (dialog?.open) dialog.close(); }

function addExtra(entry, quick) {
  state.extras = [...(state.extras || []), entry];
  extrasMonthKey = monthKey(entry.date);
  extrasLast = quick ? entry.id : null;
  extrasAsk = null;
  if (!persist()) return;
  renderApp();
  const c = extraCatOf(entry.category);
  showToast(t('Καταχωρήθηκε: {name} · {amount}', { name: `${c.emoji} ${c.label}`, amount: money(entry.amount) }));
}
function extrasQuick(id) {
  const entry = quickExtra(state.extras || [], id, localDateKey());
  if (!entry) { extrasAsk = id; extrasLast = null; renderApp(); requestAnimationFrame(() => { const el = document.querySelector('#extras-ask-amount'); el?.focus(); el?.scrollIntoView({ block: 'center' }); }); return; }
  addExtra(entry, true);
}
const extraExpCat = (form, existing) => { const sel = form.elements.expenseCategory; if (!sel) return existing?.expenseCategory || ''; return sel.value === '__new' ? sel.dataset.prev || '' : sel.value; };
function saveExtrasForm(form) {
  const error = document.querySelector('#extras-error');
  const id = form.elements.entryId.value;
  const existing = (state.extras || []).find((e) => e.id === id);
  let entry;
  try { entry = createExtra({ ...(existing || {}), id: id || undefined, category: form.elements.category.value, amount: form.elements.amount.value, qty: form.elements.qty.value, date: form.elements.date.value, note: form.elements.note.value, expenseCategory: extraExpCat(form, existing) }); }
  catch (err) { error.textContent = t(err.message); error.hidden = false; return; }
  extrasDraft = null;
  if (!existing) { addExtra(entry, false); return; }
  state.extras = state.extras.map((e) => (e.id === id ? entry : e));
  extrasMonthKey = monthKey(entry.date);
  if (persist()) { renderApp(); showToast('Το έξοδο ενημερώθηκε.'); }
}
function saveExtraCategory(form, isEdit) {
  const error = document.querySelector('#extras-cat-error');
  const stored = state.extraCategories || [];
  try {
    const rec = createExtraCategory({ id: isEdit ? form.elements.catId.value : undefined, name: form.elements.name.value, emoji: form.elements.emoji.value }, stored, undefined, state.extras || []);
    state.extraCategories = stored.some((c) => c.id === rec.id) ? stored.map((c) => (c.id === rec.id ? rec : c)) : [...stored, rec];
  } catch (err) { if (error) { error.textContent = t(err.message); error.hidden = false; } return; }
  extrasCatEdit = null;
  if (persist()) { renderApp(); showToast(isEdit ? 'Η κατηγορία ενημερώθηκε.' : 'Η κατηγορία προστέθηκε.'); }
}
function renderExtrasCard() {
  const cats = extraCats();
  const month = extrasMonth(state.extras || [], insightsMonth, cats);
  return `<section class="panel settings-card" id="extras-card"><span class="stat-icon">☕</span><h2>Μικροέξοδα</h2>
    <p class="big-number" id="extras-insights-total">${escapeHtml(money(month.total))}</p>
    ${month.count ? renderBars(month.byCategory.map((r) => ({ label: `${extraCatOf(r.category).emoji} ${extraCatOf(r.category).label}`, value: r.total })), money) : `<p class="subtle-empty">${escapeHtml(t('Κανένα μικροέξοδο αυτόν τον μήνα.'))}</p>`}</section>`;
}

// ---------- Household bills ----------
// v1.6.5: «Λογαριασμοί» are fixed monthly obligations, not only utilities.
const OBLIGATION_CHIPS = [{ name: 'Γυμναστήριο', type: 'gym' }, { name: 'Φροντιστήριο', type: 'education' }, { name: 'Ξένες γλώσσες', type: 'education' }, { name: 'Παιδικός σταθμός', type: 'childcare' }, { name: 'Συνδρομή (Netflix, Spotify…)', type: 'subscription' }, { name: 'Δόση δανείου', type: 'loan' }, { name: 'Φόρος εισοδήματος (8 δόσεις)', type: 'tax', plan: 'incometax' }, { name: 'Πάρκινγκ', type: 'parking' }];
const BILL_TYPE_LABELS = { gym: 'Γυμναστήριο / αθλητισμός', education: 'Φροντιστήριο / μαθήματα', childcare: 'Παιδικός σταθμός / νταντά', loan: 'Δόση δανείου', parking: 'Πάρκινγκ', electricity: 'Ρεύμα', water: 'Νερό', gas: 'Φυσικό αέριο / θέρμανση', rent: 'Ενοίκιο / κοινόχρηστα', phone: 'Τηλέφωνο', internet: 'Internet', subscription: 'Συνδρομή', insurance: 'Ασφάλεια', tax: 'Φόροι / τέλη', other: 'Άλλο' };
const BILL_PERIOD_LABELS = { 0: 'Μία φορά', 1: 'Κάθε μήνα', 2: 'Κάθε 2 μήνες', 3: 'Κάθε 3 μήνες', 4: 'Κάθε 4 μήνες', 6: 'Κάθε 6 μήνες', 12: 'Κάθε χρόνο' };
let billsYear = Number(localDateKey().slice(0, 4));

function billDueLabel(bill) {
  if (bill.paid) return t(bill.autoPay ? 'Χρεώθηκε με πάγια εντολή {date}' : 'Πληρώθηκε {date}', { date: formatDate(bill.paidAt || bill.due) });
  if (bill.autoPay) return t('Θα χρεωθεί στις {date}', { date: formatDate(bill.due) });
  const days = Math.round((Date.parse(`${bill.due}T00:00:00Z`) - Date.parse(`${localDateKey()}T00:00:00Z`)) / 86_400_000);
  if (days < 0) return t('Έληξε πριν {days} ημ. ({date})', { days: -days, date: formatDate(bill.due) });
  if (days === 0) return t('Λήγει σήμερα');
  if (days === 1) return t('Λήγει αύριο');
  return t('Λήγει σε {days} ημέρες ({date})', { days, date: formatDate(bill.due) });
}


// Copy the saved RF locally and, when the provider has a verified official page, open that page.
// The RF is never put in the URL and is never sent to logs or stats.

function highlightNewBill(id) {
  if (!id) return;
  requestAnimationFrame(() => {
    const card = document.querySelector(`[data-bill="${CSS.escape(id)}"]`);
    if (!card) return;
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    card.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    card.classList.add('is-new');
    setTimeout(() => card.classList.remove('is-new'), 2000);
  });
}

function startBillRfPay(bill, mount) {
  openOfficialPayPage(officialPayPage(bill?.name));
  copyBillRf(bill, { document, mount }).then((result) => {
    if (result.ok) showToast(BILL_PAY_TOAST, { ms: 5200 });
  });
}

function renderBillRow(bill) {
  const today = localDateKey();
  const state_ = bill.paid ? 'paid' : bill.autoPay ? 'debit' : bill.due < today ? 'overdue' : billsDue([bill], today).length ? 'soon' : 'later';
  return `<article class="product-card bill-row is-${state_}" data-bill="${escapeHtml(bill.id)}"><span class="product-emoji" aria-hidden="true">${BILL_ICONS[bill.type] || '📄'}</span>
    <div class="bill-main"><h3 class="product-name"><span data-no-i18n>${escapeHtml(bill.name)}</span>${bill.autoPay ? ` <span class="bill-badge">${escapeHtml(t('🏦 Πάγια εντολή'))}</span>` : ''}</h3><p class="bill-meta"><span class="bill-due">${escapeHtml(billDueLabel(bill))}</span>${bill.period ? ` · <span>${escapeHtml(t(BILL_PERIOD_LABELS[bill.period]))}</span>` : ''}${bill.installments ? ` · <span class="bill-installment">${escapeHtml(t('δόση {n} από {total}', { n: bill.installment || 1, total: bill.installments }))}</span>` : ''}${bill.billingFrom && bill.billingTo ? ` · <span class="bill-billing">${escapeHtml(t('περίοδος {from} – {to}', { from: formatDate(bill.billingFrom), to: formatDate(bill.billingTo) }))}</span>` : ''}${bill.reference ? ` · <code class="bill-ref" data-no-i18n>${escapeHtml(bill.reference)}</code>` : ''}</p></div>
    <strong class="bill-amount">${escapeHtml(money(bill.amount))}</strong>
    <div class="bill-actions">${canOfferBillPay(bill) ? `<button class="button button-quiet bill-rf-pay" type="button" data-action="bill-rf-pay" data-id="${escapeHtml(bill.id)}" data-no-i18n>${escapeHtml(getLang() === 'en' ? 'Pay' : 'Πλήρωσε')}</button>` : ''}${bill.autoPay && !bill.paid ? '' : bill.paid ? `<button class="button button-quiet" type="button" data-action="bill-unpay" data-id="${escapeHtml(bill.id)}">Αναίρεση</button>` : `<button class="button button-primary" type="button" data-action="bill-pay" data-id="${escapeHtml(bill.id)}">✓ Πληρώθηκε</button>`}
    ${bill.reference ? `<button class="icon-button" type="button" data-action="bill-copy" data-id="${escapeHtml(bill.id)}" aria-label="${escapeHtml(t('Αντιγραφή κωδικού {name}', { name: bill.name }))}" title="${escapeHtml(t('Αντιγραφή'))}">📋</button>` : ''}
    <button class="icon-button" type="button" data-action="bill-edit" data-id="${escapeHtml(bill.id)}" aria-label="${escapeHtml(t('Επεξεργασία {name}', { name: bill.name }))}">✎</button><button class="icon-button" type="button" data-action="bill-delete" data-id="${escapeHtml(bill.id)}" aria-label="${escapeHtml(t('Διαγραφή {name}', { name: bill.name }))}">🗑️</button></div></article>`;
}

const billsHistory = { open: false, filter: '', limit: 10 };
function renderBillsHistory(history) {
  if (!history.count) return '';
  const label = t('Ιστορικό πληρωμένων ({count})', { count: history.count });
  if (!billsHistory.open) return `<section class="panel bills-history" id="bills-history"><button class="history-toggle" type="button" data-action="bills-history-toggle" aria-expanded="false"><span>${escapeHtml(label)}</span><span aria-hidden="true">▸</span></button></section>`;
  const options = [`<option value="">${escapeHtml(t('Όλοι'))}</option>`,
    ...history.types.map((type) => `<option value="type:${escapeHtml(type)}" ${billsHistory.filter === `type:${type}` ? 'selected' : ''}>${BILL_ICONS[type] || ''} ${escapeHtml(t(BILL_TYPE_LABELS[type] || 'Άλλο'))}</option>`),
    ...history.names.map((name) => `<option value="name:${escapeHtml(name)}" data-no-i18n ${billsHistory.filter.toLocaleLowerCase('el-GR') === `name:${name}`.toLocaleLowerCase('el-GR') ? 'selected' : ''}>${escapeHtml(name)}</option>`)];
  return `<section class="panel bills-history" id="bills-history"><button class="history-toggle" type="button" data-action="bills-history-toggle" aria-expanded="true"><span>${escapeHtml(label)}</span><span aria-hidden="true">▾</span></button>
    <label class="history-filter"><span>Φίλτρο</span> <select class="field-input" id="bills-history-filter">${options.join('')}</select></label>
    <div id="bills-paid">${history.groups.length ? history.groups.map((group) => `<div class="history-month"><h3><span data-no-i18n>${escapeHtml(monthLabel(group.month))}</span> <small data-no-i18n>${escapeHtml(money(group.total))}</small></h3><div class="product-list">${group.bills.map(renderBillRow).join('')}</div></div>`).join('') : `<p class="subtle-empty">${escapeHtml(t('Κανένας πληρωμένος με αυτό το φίλτρο.'))}</p>`}</div>
    ${history.more > 0 ? `<button class="button button-quiet history-more" type="button" data-action="bills-history-more">${escapeHtml(t('Δείξε περισσότερα ({count})', { count: history.more }))}</button>` : ''}</section>`;
}

function renderBills() {
  const bills = state.bills || [];
  const today = localDateKey();
  const unpaid = unpaidBills(bills);
  const debits = scheduledDebits(bills);
  const history = paidHistory(bills, { filter: billsHistory.filter, limit: billsHistory.limit });
  const due = billsDue(bills, today);
  const overdue = due.filter((bill) => bill.overdue);
  const toPay = unpaid.reduce((sum, bill) => sum + bill.amount, 0);
  return `<header class="page-heading"><div>${renderCrumbs()}<h1>Λογαριασμοί</h1><p>Λογαριασμοί και σταθερά μηνιαία έξοδα: ΔΕΗ, νερό, ενοίκιο, γυμναστήριο, φροντιστήριο, συνδρομές. Τι πληρώνεις και πότε.</p></div><div class="page-actions heading-actions">${helpButton('bills')}<label class="button button-quiet file-button" id="bill-import"><span>📥 Εισαγωγή PDF</span><input type="file" accept="application/pdf,.pdf,image/*" class="visually-hidden" data-bill-file id="bill-file"></label><button class="button button-primary" type="button" data-action="add-bill"><span aria-hidden="true">＋</span>Προσθήκη λογαριασμού</button></div></header>
    ${renderBillPresets()}
    ${due.length ? `<div class="alert-banner${overdue.length ? ' is-danger' : ''}" role="status" id="bills-alert">${escapeHtml(overdue.length ? t(overdue.length === 1 ? '1 ληξιπρόθεσμος λογαριασμός · σύνολο {sum}' : '{count} ληξιπρόθεσμοι λογαριασμοί · σύνολο {sum}', { count: overdue.length, sum: money(overdue.reduce((s, b) => s + b.amount, 0)) }) : t(due.length === 1 ? '1 λογαριασμός λήγει σύντομα · σύνολο {sum}' : '{count} λογαριασμοί λήγουν σύντομα · σύνολο {sum}', { count: due.length, sum: money(due.reduce((s, b) => s + b.amount, 0)) }))}</div>` : ''}
    ${bills.length ? `<section class="panel"><div class="panel-heading"><div><h2>Προς πληρωμή</h2><p>${escapeHtml(t(unpaid.length === 1 ? '1 απλήρωτος · {sum}' : '{count} απλήρωτοι · {sum}', { count: unpaid.length, sum: money(toPay) }))}</p></div></div><div class="product-list" id="bills-unpaid">${unpaid.length ? unpaid.map(renderBillRow).join('') : `<p class="subtle-empty">${escapeHtml(t(debits.length ? 'Τίποτα να πληρώσεις με το χέρι. 🎉' : 'Όλα πληρωμένα! 🎉'))}</p>`}</div></section>
    ${debits.length ? `<section class="panel" id="bills-debits"><div class="panel-heading"><div><h2>Με πάγια εντολή</h2><p>${escapeHtml(t('Χρεώνονται αυτόματα · {sum}', { sum: money(debits.reduce((sum, bill) => sum + bill.amount, 0)) }))}</p></div></div><div class="product-list">${debits.map(renderBillRow).join('')}</div></section>` : ''}
    ${renderBillsHistory(history)}
    <p class="field-hint">${escapeHtml(t('Οι υπενθυμίσεις έρχονται με τις ειδοποιήσεις της εφαρμογής (Ρυθμίσεις). Τα ποσά ανά μήνα θα τα βρεις στο «Σύνολο εξόδων».'))}</p>`
    : renderEmpty('Κανένας λογαριασμός ακόμη', 'Πρόσθεσε ΔΕΗ, νερό, ενοίκιο ή συνδρομές για να θυμάσαι πότε λήγουν.', 'add-bill', 'Προσθήκη λογαριασμού', '📄')}`;
}

// Quick action: new rent bill prefilled (name, type, every month); the user only adds amount + day.
function openRentBill() {
  openBillDialog();
  const form = document.querySelector('#bill-form');
  form.elements.name.value = t('Ενοίκιο'); form.elements.type.value = 'rent'; form.dataset.typeTouched = '1'; form.elements.period.value = '1';
  requestAnimationFrame(() => form.elements.amount.focus());
}
function openBillDialog(id = '') {
  setFirstHint('#bill-first-hint', '');
  const form = document.querySelector('#bill-form');
  form.reset(); form.dataset.importToken = '';
  const bill = (state.bills || []).find((entry) => entry.id === id);
  form.elements.type.innerHTML = BILL_TYPES.map((type) => `<option value="${type}">${BILL_ICONS[type]} ${escapeHtml(t(BILL_TYPE_LABELS[type]))}</option>`).join('');
  form.elements.period.innerHTML = BILL_PERIODS.map((period) => `<option value="${period}">${escapeHtml(t(BILL_PERIOD_LABELS[period]))}</option>`).join('');
  form.elements.billId.value = bill?.id || '';
  form.elements.name.value = bill?.name || '';
  form.elements.type.value = bill?.type || 'other';
  form.elements.amount.value = bill ? bill.amount : '';
  form.elements.due.value = bill?.due || '';
  form.elements.period.value = String(bill?.period ?? 1);
  form.elements.remind.value = String(bill?.remind ?? 3);
  form.elements.reference.value = bill?.reference || '';
  form.dataset.typeTouched = bill ? '1' : '';
  form.elements.billingFrom.value = bill?.billingFrom || '';
  form.elements.billingTo.value = bill?.billingTo || '';
  form.elements.autoPay.checked = Boolean(bill?.autoPay);
  form.dataset.autoPayTouched = bill ? '1' : '';
  // v1.6.13: a paid bill: its payment date and «Παλιός λογαριασμός — μέτρα στον μήνα λήξης» can be corrected.
  form.querySelector('#bill-paid-fields').hidden = !bill?.paid;
  form.elements.paidAt.value = bill?.paid ? bill.paidAt || '' : '';
  form.elements.countDue.checked = Boolean(bill?.paid && billCountInfo(state.bills || []).get(bill)?.by === 'due');
  form.dataset.preset = bill?.presetId || '';
  form.elements.installment.value = bill?.installments ? String(bill.installment || 1) : '';
  form.elements.installments.value = bill?.installments ? String(bill.installments) : '';
  document.querySelector('#bill-installments').open = Boolean(bill?.installments);
  setBillDuplicate(null);
  document.querySelector('#bill-error').hidden = true;
  document.querySelector('#bill-scan-status').textContent = t('Σκάναρε το QR ή τον barcode του λογαριασμού για να συμπληρωθεί ο κωδικός πληρωμής και, αν υπάρχει, το ποσό.');
  document.querySelector('#bill-title').textContent = t(bill ? 'Επεξεργασία λογαριασμού' : 'Νέος λογαριασμός ή σταθερό έξοδο');
  const chips = document.querySelector('#bill-chips');
  if (chips) { chips.hidden = Boolean(bill); chips.innerHTML = OBLIGATION_CHIPS.map((c) => `<button class="extras-chip" type="button" data-action="bill-chip" data-name="${escapeHtml(c.name)}" data-type="${c.type}"${c.plan ? ` data-plan="${c.plan}"` : ''}><span aria-hidden="true">${BILL_ICONS[c.type]}</span> ${escapeHtml(t(c.name))}</button>`).join(''); }
  document.querySelector('#bill-obligation-hint')?.toggleAttribute('hidden', Boolean(bill));
  document.querySelector('#bill-dialog').showModal();
}

function applyBillParsed(parsed, source = 'ocr') {
  if (!parsed || (!parsed.name && parsed.amount == null && !parsed.due && !parsed.reference)) return false;
  document.querySelector('#receipt-dialog')?.close();
  navigate('bills');
  if (!document.querySelector('#bill-dialog')?.open) openBillDialog();
  const form = document.querySelector('#bill-form');
  const status = document.querySelector('#bill-scan-status');
  if (parsed.reference) form.elements.reference.value = parsed.reference;
  if (parsed.amount != null) form.elements.amount.value = parsed.amount;
  if (parsed.due) form.elements.due.value = parsed.due;
  if (parsed.name && !form.elements.name.value) { form.elements.name.value = parsed.name; if (!form.dataset.typeTouched) form.elements.type.value = parsed.type || guessBillType(parsed.name); }
  if ((parsed.type === 'water' || parsed.kind === 'eydap') && !form.elements.billId.value) { form.elements.type.value = 'water'; form.elements.period.value = '4'; form.dataset.typeTouched = '1'; }
  else if (parsed.type === 'electricity' && !form.elements.billId.value) { form.elements.type.value = 'electricity'; form.elements.period.value = '1'; form.dataset.typeTouched = '1'; }
  if (parsed.period) { form.elements.billingFrom.value = parsed.period.from || ''; form.elements.billingTo.value = parsed.period.to || ''; }
  rememberAutoPay(form);
  const found = [parsed.name && t('πάροχος'), parsed.amount != null && t('ποσό'), parsed.due && t('λήξη'), parsed.reference && t('κωδικός πληρωμής (έλεγξέ τον)'), parsed.period && t('περίοδος {from} – {to}', { from: formatDate(parsed.period.from), to: formatDate(parsed.period.to) })].filter(Boolean);
  if (found.length) status.textContent = `${t(source === 'code' ? 'Βρέθηκε barcode λογαριασμού' : 'Από αναγνώριση εικόνας')}: ${found.join(', ')}. ${t('Έλεγξε και πάτα Αποθήκευση.')}`;
  return true;
}

function applyBillCode(code) {
  const dialog = document.querySelector('#bill-dialog');
  if (!dialog.open) dialog.showModal();
  const form = document.querySelector('#bill-form');
  const status = document.querySelector('#bill-scan-status');
  const parsed = parseBillCode(code);
  if (!parsed || (!parsed.reference && !parsed.amount && !parsed.due)) { status.textContent = t('Ο κωδικός δεν αναγνωρίστηκε. Συμπλήρωσε τα στοιχεία με το χέρι.'); return; }
  if (parsed.reference) form.elements.reference.value = parsed.reference;
  if (parsed.amount) form.elements.amount.value = parsed.amount;
  if (parsed.due) form.elements.due.value = parsed.due;
  if (parsed.name && !form.elements.name.value) { form.elements.name.value = parsed.name; if (!form.dataset.typeTouched) form.elements.type.value = parsed.type || guessBillType(parsed.name); }
  if (parsed.kind === 'eydap' && !form.elements.billId.value) { form.elements.type.value = 'water'; form.elements.period.value = '4'; form.dataset.typeTouched = '1'; }
  status.textContent = parsed.kind === 'eydap' ? t('Βρέθηκε barcode ΕΥΔΑΠ: συμπληρώθηκαν πάροχος, ποσό, λήξη και κωδικός πληρωμής.')
    : parsed.kind === 'epc' ? t('Βρέθηκε QR πληρωμής: συμπληρώθηκαν δικαιούχος, ποσό και κωδικός πληρωμής.')
    : parsed.rfValid ? t('Βρέθηκε έγκυρος κωδικός πληρωμής.')
    : parsed.kind === 'rf' ? t('Βρέθηκε κωδικός πληρωμής, αλλά φαίνεται λάθος. Έλεγξέ τον με τον λογαριασμό.')
    : t('Ο κωδικός αποθηκεύτηκε ως αναφορά πληρωμής. Συμπλήρωσε ποσό και λήξη.');
}

window.__spitoApplyBillCode = applyBillCode;
window.__spitoHandleScanned = handleScanned;
window.__spitoHandleScanFile = handleScanFile;

// New bill of a provider already paid by direct debit: tick «πάγια εντολή» (unless the user changed it).
function rememberAutoPay(form) {
  if (form.dataset.autoPayTouched || form.elements.billId.value) return;
  form.elements.autoPay.checked = autoPayFor(state.bills || [], form.elements.name.value);
}
// Direct-debit bills whose due date has come are marked paid (once; recurring ones get their next instance).
function runAutoPay() {
  const { bills, paid } = applyAutoPay(state.bills || [], localDateKey());
  if (!paid.length) return;
  state.bills = bills;
  if (!persist()) return;
  renderApp(); scheduleBackgroundSnapshot();
  showToast(t(paid.length === 1 ? '1 λογαριασμός χρεώθηκε με πάγια εντολή.' : '{count} λογαριασμοί χρεώθηκαν με πάγια εντολή.', { count: paid.length }));
}

function setBillDuplicate(duplicate) {
  const banner = document.querySelector('#bill-duplicate');
  banner.hidden = !duplicate;
  banner.textContent = duplicate ? t('Αυτός ο λογαριασμός υπάρχει ήδη ({name}, {amount}, λήξη {date}).', { name: duplicate.name, amount: money(duplicate.amount), date: formatDate(duplicate.due) }) : '';
  document.querySelector('#bill-save').disabled = Boolean(duplicate);
}

// PDF / photo of a bill -> prefilled dialog for review (nothing is saved until the user presses Save).
async function importBillFile(file) {
  if (!file) return;
  openBillDialog();
  const form = document.querySelector('#bill-form');
  const status = document.querySelector('#bill-scan-status');
  status.textContent = t('Ανάγνωση λογαριασμού…');
  let early = null; let fill = () => {};
  const token = String(Date.now() + Math.random()); form.dataset.importToken = token;
  const current = () => form.dataset.importToken === token && document.querySelector('#bill-dialog').open;
  try {
    // Fields are filled as soon as the PDF text is read; QR/OCR may add more later, but never overwrite
    // a field the user has already edited.
    const filled = {};
    const put = (name, value) => {
      const el = form.elements[name];
      if (value == null || value === '' || !el) return;
      if (el.value !== '' && filled[name] !== el.value) return;
      el.value = value; filled[name] = el.value;
    };
    fill = (parsed, source, final) => {
      if (!current()) return; // a newer import or a closed dialog: drop late results
      if (parsed.name) { put('name', parsed.name); if (filled.name === parsed.name) { form.elements.type.value = parsed.type; form.dataset.typeTouched = '1'; } }
      put('amount', parsed.amount); put('due', parsed.due); put('reference', parsed.reference);
      rememberAutoPay(form);
      if (!filled.period) { form.elements.period.value = parsed.type === 'water' ? '4' : parsed.type === 'electricity' ? '1' : form.elements.period.value; filled.period = true; }
      put('billingFrom', parsed.period?.from || ''); put('billingTo', parsed.period?.to || '');
      const found = [parsed.name && t('πάροχος'), parsed.amount != null && (parsed.sources?.amount === 'code' ? t('ποσό (από QR)') : parsed.sources?.amount === 'ocr' ? t('ποσό (από εικόνα)') : t('ποσό')), parsed.due && (parsed.sources?.due === 'ocr' ? t('λήξη (από εικόνα)') : t('λήξη')), parsed.reference && (parsed.rfValid ? t('κωδικός πληρωμής ✓') : t('κωδικός πληρωμής (έλεγξέ τον)')), parsed.period && t('περίοδος {from} – {to}', { from: formatDate(parsed.period.from), to: formatDate(parsed.period.to) })].filter(Boolean);
      const missing = [!parsed.name && t('πάροχος'), parsed.amount == null && t('ποσό'), !parsed.due && t('λήξη')].filter(Boolean);
      status.textContent = found.length
        ? `${t(source === 'ocr' ? 'Από αναγνώριση εικόνας' : 'Από το PDF')}: ${found.join(', ')}.${missing.length ? ` ${final ? t('Συμπλήρωσε: {fields}.', { fields: missing.join(', ') }) : t('Αναζήτηση για: {fields}…', { fields: missing.join(', ') })}` : ''} ${t('Έλεγξε και πάτα Αποθήκευση.')}`
        : final ? t('Δεν βρέθηκαν στοιχεία λογαριασμού στο αρχείο. Συμπλήρωσε τα στοιχεία με το χέρι.') : status.textContent;
      setBillDuplicate(parsed.name || parsed.reference ? findDuplicateBill(state.bills || [], { ...parsed, amount: parsed.amount ?? 0 }) : null);
    };
    const { parsed, source, ocrFailed } = await readBillFile(file, {
      recognizeImpl: window.__spitoOcrMock, decodeImpl: window.__spitoBillCodesMock,
      onParsed: (p) => { early = p; fill(p, 'pdf', false); },
      onProgress: (m) => { if (early) return; status.textContent = m.status === 'recognizing text' ? t('Αναγνώριση κειμένου… {pct}%', { pct: Math.round((m.progress || 0) * 100) }) : m.status === 'ocr' ? t('Το PDF δεν έχει κείμενο· αναγνώριση από εικόνα…') : t('Ανάγνωση λογαριασμού…'); }
    });
    fill(parsed, source, true);
    if (ocrFailed && current() && !parsed.name && parsed.amount == null && !parsed.due) {
      const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '');
      status.textContent = t(isPdf ? 'Δεν διαβάστηκε — δοκίμασε φωτογραφία' : 'Δεν διαβάστηκε η φωτογραφία. Συμπλήρωσε τα στοιχεία με το χέρι.');
    }
  } catch (error) {
    if (early) { fill(early, 'pdf', true); return; }
    if (!current()) return;
    status.textContent = t('Δεν ήταν δυνατή η ανάγνωση του αρχείου. Συμπλήρωσε τα στοιχεία με το χέρι.');
  }
}

// A file shared to the app (Web Share Target) waits in the SW cache; import it once.
async function takeSharedFile() {
  if (!new URLSearchParams(location.search).has('share') || !('caches' in window)) return;
  history.replaceState(null, '', `${location.pathname}#bills`);
  try {
    const cache = await caches.open('spitothiki-share');
    const response = await cache.match('./__shared-file');
    if (!response) { showToast('Δεν βρέθηκε το κοινοποιημένο αρχείο.'); return; }
    await cache.delete('./__shared-file');
    const blob = await response.blob();
    const file = new File([blob], decodeURIComponent(response.headers.get('x-file-name') || 'shared'), { type: response.headers.get('content-type') || blob.type });
    navigate('bills');
    importBillFile(file);
  } catch {}
}

function saveBillForm(form) {
  const error = document.querySelector('#bill-error');
  const id = form.elements.billId.value;
  const existing = (state.bills || []).find((bill) => bill.id === id);
  try {
    const bill = createBill({ ...(existing || {}), id: id || undefined, name: form.elements.name.value, type: form.elements.type.value, amount: form.elements.amount.value === '' ? NaN : form.elements.amount.value, due: form.elements.due.value, period: form.elements.period.value, remind: form.elements.remind.value, reference: form.elements.reference.value, billingFrom: form.elements.billingFrom.value, billingTo: form.elements.billingTo.value, autoPay: form.elements.autoPay.checked, presetId: form.dataset.preset || '',
      installments: form.elements.installments.value, installment: form.elements.installment.value,
      ...(existing?.paid ? { paidAt: /^\d{4}-\d{2}-\d{2}$/.test(form.elements.paidAt.value) ? form.elements.paidAt.value : existing.paidAt, countBy: form.elements.countDue.checked ? 'due' : 'paid' } : {}) });
    state.bills = existing ? state.bills.map((entry) => (entry.id === id ? bill : entry)) : [...(state.bills || []), bill];
  } catch (err) { error.textContent = t(err.message); error.hidden = false; return; }
  if (!persist()) return;
  document.querySelector('#bill-dialog').close();
  renderApp(); scheduleBackgroundSnapshot();
  showToast(existing ? 'Ο λογαριασμός ενημερώθηκε.' : 'Ο λογαριασμός προστέθηκε.');
}

function renderBillsCard() {
  const stats = billStats(state.bills || [], billsYear);
  const short = (month) => new Intl.DateTimeFormat(locale(), { month: 'short' }).format(new Date(`${month}-15T12:00:00`));
  const current = Number(localDateKey().slice(0, 4));
  return `<section class="panel settings-card" id="bills-card"><span class="stat-icon">📄</span><h2>Λογαριασμοί</h2>
    <div class="month-switch" role="group" aria-label="Έτος"><button class="icon-button" type="button" data-action="bills-year" data-delta="-1" aria-label="Προηγούμενο έτος">‹</button><strong id="bills-year" data-no-i18n>${billsYear}</strong><button class="icon-button" type="button" data-action="bills-year" data-delta="1" aria-label="Επόμενο έτος" ${billsYear > current ? 'disabled' : ''}>›</button></div>
    <p class="big-number" id="bills-year-total">${escapeHtml(money(stats.total))}</p>${renderPendingBills(stats.pending, 'bills-year-pending')}${renderBillsMonthList()}
    <p class="field-hint">${escapeHtml(t('Πληρωμένοι έτους · {month}: {sum}', { month: monthLabel(insightsMonth), sum: money(insightsMonth.startsWith(`${billsYear}-`) ? stats.months[Number(insightsMonth.slice(5, 7)) - 1].total : 0) }))}</p>
    ${stats.total ? `<div id="bills-months">${renderBars(stats.months.map((row) => ({ label: short(row.month), value: row.total })), money)}</div><h3 class="insights-subtitle">Ανά είδος</h3>${renderBars(stats.byType.map((row) => ({ label: `${BILL_ICONS[row.type]} ${t(BILL_TYPE_LABELS[row.type])}`, value: row.total })), money)}` : '<p class="subtle-empty">Δεν υπάρχουν λογαριασμοί για αυτό το έτος.</p>'}</section>`;
}

// ---------- Food waste ----------
const WASTE_LABELS = { expired: 'Έληξε', spoiled: 'Χάλασε', leftover: 'Περίσσεψε', other: 'Άλλος λόγος' };

function openWasteDialog(id) {
  const item = state.items.find((entry) => entry.id === id);
  if (!item) return;
  const dialog = document.querySelector('#waste-dialog');
  const form = document.querySelector('#waste-form');
  form.elements.itemId.value = item.id;
  form.elements.quantity.value = item.quantity > 0 ? item.quantity : 1;
  form.elements.quantity.max = String(Math.max(Number(item.quantity), 1));
  form.elements.reason.innerHTML = WASTE_REASONS.map((reason) => `<option value="${reason}">${escapeHtml(t(WASTE_LABELS[reason]))}</option>`).join('');
  form.elements.reason.value = expiryStatus(item.expiry, localDateKey()) === 'expired' ? 'expired' : 'spoiled';
  document.querySelector('#waste-name').textContent = `${item.name} · ${item.quantity} ${t(item.unit)}`;
  document.querySelector('#waste-error').hidden = true;
  dialog.showModal();
}

// ---------- Insights: spending & waste ----------
let insightsMonth = monthKey(localDateKey());
const money = (value) => new Intl.NumberFormat(locale(), { style: 'currency', currency: 'EUR' }).format(value || 0);
const monthLabel = (month) => new Intl.DateTimeFormat(locale(), { month: 'long', year: 'numeric' }).format(new Date(`${month}-15T12:00:00`));

function renderBars(rows, format) {
  const max = Math.max(...rows.map((row) => row.value), 1);
  return `<div class="bar-list">${rows.map((row) => `<div class="bar-row"><span class="bar-label">${row.mark || escapeHtml(row.label)}</span><span class="bar-track"><span class="bar-fill" style="width:${Math.max(3, Math.round((row.value / max) * 100))}%"></span></span><strong class="bar-value">${escapeHtml(format(row.value))}</strong></div>`).join('')}</div>`;
}

// ---------- «🧾 Αποδείξεις»: saved receipts, newest first, by month ----------
let receiptsMonth = '';
function renderReceipts() {
  const all = state.receipts || [];
  const months = receiptMonths(all);
  if (receiptsMonth && !months.includes(receiptsMonth)) receiptsMonth = '';
  const rows = listReceipts(all, receiptsMonth);
  const total = rows.reduce((s, r) => s + (Number(r.total) || 0), 0);
  const filter = months.length > 1 ? `<div class="segmented receipts-months" role="group" aria-label="${escapeHtml(t('Μήνας'))}"><button type="button" class="filter-chip${receiptsMonth ? '' : ' is-active'}" data-action="receipts-month" data-month="">${escapeHtml(t('Όλοι'))}</button>${months.map((m) => `<button type="button" class="filter-chip${m === receiptsMonth ? ' is-active' : ''}" data-action="receipts-month" data-month="${m}" data-no-i18n>${escapeHtml(monthLabel(m))}</button>`).join('')}</div>` : '';
  const list = rows.length ? `${listSearchField('receipts-list', rows.length)}<ul class="receipts-list" id="receipts-list">${rows.map((r) => `<li><button type="button" class="receipt-row" data-action="receipt-open" data-id="${escapeHtml(r.id)}"><span class="receipt-main"><strong data-no-i18n>${escapeHtml(r.store || t('Απόδειξη'))}</strong><small>${escapeHtml(formatDate(r.date))} · ${escapeHtml(receiptCatText(r))}</small></span><span class="receipt-total" data-no-i18n>${escapeHtml(money(r.total))}</span><span class="arrow" aria-hidden="true">›</span></button></li>`).join('')}</ul>`
    : `<p class="subtle-empty">${escapeHtml(t(all.length ? 'Καμία απόδειξη αυτόν τον μήνα.' : 'Δεν έχεις σκανάρει αποδείξεις ακόμα. Πάτα «📷 Σάρωση» και στόχευσε το QR της απόδειξης.'))}</p>`;
  return `${renderHeader('Αποδείξεις', 'Όσες αποδείξεις έχεις σκανάρει, οι πιο πρόσφατες πρώτα.')}
    <div class="settings-actions"><button class="button button-primary" type="button" data-action="menu-receipt">📷 ${escapeHtml(t('Σάρωση απόδειξης'))}</button><button class="button button-quiet" type="button" data-action="receipt-manual" id="receipts-manual">＋ ${escapeHtml(t('Έξοδο με το χέρι'))}</button><button class="button button-quiet" type="button" data-action="receipts-export" id="receipts-export">📄 ${escapeHtml(t('Εξαγωγή PDF'))}</button></div>
    <section class="panel" id="receipts-panel">${filter}${rows.length ? `<p class="field-hint" id="receipts-summary">${escapeHtml(t('{count} αποδείξεις · σύνολο {total}', { count: rows.length, total: money(total) }))}</p>` : ''}${list}</section>`;
}

// v1.6.10: «Μεταφορά στις Μετακινήσεις» only for a saved receipt that looks like fuel or tolls (same detection as the scan).
function looksLikeTransport(r) {
  if (String(r.id || '').startsWith('toll:')) return true;
  const items = r.items || [];
  const lines = items.length ? items : Array.from({ length: Number(r.lines) || 0 }, () => ({ name: '' }));
  return Boolean(classifyReceipt({ issuerName: r.store || '', total: r.total, lines }));
}
function openReceiptDetails(id) {
  const r = (state.receipts || []).find((x) => x.id === id); if (!r) return;
  const items = receiptItems(r, state.purchases);
  const dialog = document.querySelector('#receipt-detail-dialog');
  dialog.querySelector('#receipt-detail-title').textContent = r.store || t('Απόδειξη');
  const rc = expCatOf(r.expenseCategory);
  const itemCat = (it) => { const c = expCatOf(effectiveItemCategory(it.expenseCategory, r.expenseCategory)); return c && c !== rc ? ` · ${expCatLabel(c)}` : ''; };
  dialog.querySelector('#receipt-detail-body').innerHTML = `<p class="field-hint">${escapeHtml(formatDate(r.date))} · ${escapeHtml(receiptCatText(r))} · <strong data-no-i18n>${escapeHtml(money(r.total))}</strong>${rc ? ` · <span id="receipt-expcat" data-no-i18n>${escapeHtml(expCatLabel(rc))}</span>` : ''}</p>
    ${items.length ? `<ul class="receipt-items" id="receipt-items">${items.map((it) => `<li><span data-no-i18n>${escapeHtml(it.name)}${it.quantity && it.quantity !== 1 ? ` ×${escapeHtml(String(it.quantity))}` : ''}${escapeHtml(itemCat(it))}</span><span data-no-i18n>${it.price ? escapeHtml(money(it.price)) : ''}</span><button class="panel-link price-history-link" type="button" data-action="price-history" data-name="${escapeHtml(it.name)}" aria-label="${escapeHtml(t('Τελευταίες τιμές για {name}', { name: it.name }))}">📈</button></li>`).join('')}</ul>` : `<p class="subtle-empty">${escapeHtml(t(r.lines ? 'Τα είδη δεν κρατήθηκαν για αυτή την απόδειξη (καταγράφηκε μόνο το σύνολο).' : 'Χωρίς αναλυτικά είδη.'))}</p>`}
    ${/^https:\/\//i.test(String(r.url || '')) ? `<p><a class="panel-link" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" id="receipt-link">${escapeHtml(t('Άνοιγμα ηλεκτρονικής απόδειξης'))} ↗</a></p>` : ''}
    ${receiptPaidCashRow(isMarkedCash(r), { id: 'receipt-detail-paid-cash' })}
    <div class="dialog-actions">${r.format !== 'transport' && looksLikeTransport(r) ? `<button class="button button-primary" type="button" data-action="receipt-move-transport" data-id="${escapeHtml(r.id)}" id="receipt-move-transport">🚗 ${escapeHtml(t('Μεταφορά στις Μετακινήσεις'))}</button>` : ''}<button class="button button-danger" type="button" data-action="receipt-delete" data-id="${escapeHtml(r.id)}">🗑 ${escapeHtml(t('Διαγραφή'))}</button><button class="button button-quiet" type="button" data-action="receipt-edit" data-id="${escapeHtml(r.id)}" id="receipt-edit">✎ ${escapeHtml(t('Διόρθωση'))}</button><button class="button button-quiet" type="button" data-action="receipt-detail-close">${escapeHtml(t('Κλείσιμο'))}</button></div>`;
  translateDom(dialog);
  dialog.showModal();
}

// v1.8.6: purchases moved to the user's own expense categories still count here by product type;
// say so, because «Σύνολο εξόδων μήνα» shows them on their own line instead of «Αγορές».
function renderOwnCatNote(spending) {
  if (!expCats().length) return '';
  const own = expenseCategoryMonth({ purchases: state.purchases || [], extras: [], categories: state.expenseCategories || [] }, insightsMonth);
  const moved = Math.round(own.rows.reduce((sum, r) => sum + r.total, 0) * 100) / 100;
  if (!(moved > 0) || !spending.count) return '';
  return `<p class="field-hint" id="spending-own-note">${escapeHtml(t('Μαζί και {amount} σε δικές σου κατηγορίες εξόδων (π.χ. Ρούχα), που στο «Σύνολο εξόδων μήνα» έχουν δική τους γραμμή.', { amount: money(moved) }))}</p>`;
}
function renderInsights() {
  const spending = monthlySpending(state.purchases || [], insightsMonth);
  const previous = monthlySpending(state.purchases || [], shiftMonth(insightsMonth, -1));
  const waste = wasteStats(state.waste || [], insightsMonth);
  const isCurrent = insightsMonth >= monthKey(localDateKey());
  return `${renderHeader('Σύνολο εξόδων', 'Πόσα ξοδεύεις και τι πετιέται, ανά μήνα.')}
    <div class="settings-actions"><button class="button button-quiet" type="button" data-view="receipts" id="insights-receipts">🧾 ${escapeHtml(t('Αποδείξεις'))} (${(state.receipts || []).length})</button><button class="button button-quiet" type="button" data-action="export-expenses" id="insights-export-csv">${escapeHtml(t('📊 Εξαγωγή εξόδων (Excel)'))}</button></div>
    <div class="month-switch" role="group" aria-label="Μήνας"><button class="icon-button" type="button" data-action="insights-month" data-delta="-1" aria-label="Προηγούμενος μήνας">‹</button><strong id="insights-month" data-no-i18n>${escapeHtml(monthLabel(insightsMonth))}</strong><button class="icon-button" type="button" data-action="insights-month" data-delta="1" aria-label="Επόμενος μήνας" ${isCurrent ? 'disabled' : ''}>›</button></div>
    <div class="settings-grid insights-grid">${renderMonthTotals(spending)}${renderEpayCard()}${renderBudgetCard()}${renderWhoPaid()}
    <section class="panel settings-card" id="spending-card"><span class="stat-icon blue">€</span><h2>${escapeHtml(t('Αγορές ανά είδος προϊόντος'))}</h2>
      <p class="big-number" id="spending-total">${escapeHtml(money(spending.total))}</p>
      <p class="field-hint">${escapeHtml(t('{count} αγορές με τιμή · προηγούμενος μήνας: {prev}', { count: spending.count, prev: money(previous.total) }))}</p>${renderOwnCatNote(spending)}
      ${spending.byCategory.length ? renderBars(mergeTypeRows(spending.byCategory).map((row) => ({ label: categoryLabel(row.category), mark: typeMark(row.category, 16), value: row.total })), money) : '<p class="subtle-empty">Όταν τσεκάρεις κάτι ως αγορασμένο, γράψε την τιμή του (€) στη λίστα αγορών για να βλέπεις εδώ τα έξοδα.</p>'}</section>
    <section class="panel settings-card" id="waste-card"><span class="stat-icon amber">🗑</span><h2>Σπατάλη τροφίμων</h2>
      <p class="big-number" id="waste-total">${waste.count}</p>
      <p class="field-hint">${escapeHtml(t(waste.count === 1 ? 'φορά που πετάχτηκε κάτι' : 'φορές που πετάχτηκε κάτι'))}</p>
      ${waste.count ? `${renderBars(WASTE_REASONS.filter((reason) => waste.byReason[reason]).map((reason) => ({ label: t(WASTE_LABELS[reason]), value: waste.byReason[reason] })), String)}
      <h3 class="insights-subtitle">Πετιούνται πιο συχνά</h3><ul class="waste-top">${waste.top.map((entry) => `<li><span class="product-name">${escapeHtml(entry.name)}</span><strong>× ${entry.count}</strong></li>`).join('')}</ul>` : '<p class="subtle-empty">Τίποτα αυτόν τον μήνα. Όταν πετάς κάτι, πάτα 🗑 στο απόθεμα για να το καταγράψεις.</p>'}</section>${renderBillsCard()}${renderTransportCard()}${renderExtrasCard()}</div>${renderExpenseCats()}`;
}

// Receipt list/detail: its product group (own type by name, deleted own type → «Άλλο»), else the usual words.
function receiptCatText(r) { const v = receiptCategory(r, state.purchases); return isCustomTypeId(v) ? typeName(v, t) : t(v); }
// ---------- v1.9.20: the user's own product types («🐾 Κατοικίδια»…) ----------
let ptypeEdit = null; // id being renamed / given a new emoji
const ptypes = () => customProductTypes(state.productTypes || []);
const ptypeOf = (id) => ptypes().find((c) => c.id === id) || null;
const BUILTIN_EN_NAMES = () => [t('Φρούτα & λαχανικά'), t('Κρέας & ψάρι'), t('Γαλακτοκομικά'), t('Ξηρά τρόφιμα'), t('Κατεψυγμένα'), t('Ροφήματα'), t('Καθαριότητα'), t('Άλλο')];
const ptypeEmojiPicks = () => `<div class="ptype-emojis" role="group" aria-label="${escapeHtml(t('Διάλεξε εικονίδιο'))}">${PRODUCT_TYPE_EMOJIS.map((e) => `<button type="button" class="ptype-emoji" data-action="ptype-emoji" data-emoji="${escapeHtml(e)}" aria-label="${escapeHtml(t('Εικονίδιο {emoji}', { emoji: e }))}" data-no-i18n>${typeGlyph(e, 20)}</button>`).join('')}</div>`;
function savePtypeForm(form) {
  const error = form.querySelector('.form-error');
  let rec;
  try { rec = createProductType({ id: form.elements.typeId?.value || undefined, name: form.elements.name.value, emoji: form.elements.emoji.value }, state.productTypes || [], undefined, BUILTIN_EN_NAMES()); }
  catch (err) { if (error) { error.textContent = t(err.message); error.hidden = false; } return; }
  const isEdit = Boolean(form.elements.typeId?.value);
  state.productTypes = upsertProductType(state.productTypes || [], rec);
  ptypeEdit = null;
  if (persist()) { renderApp(); showToast(t(isEdit ? 'Το είδος «{name}» ενημερώθηκε.' : 'Το είδος «{name}» προστέθηκε. Θα το βρεις σε κάθε «Είδος προϊόντος».', { name: `${rec.emoji} ${rec.name}` })); }
}
function renderProductTypesCard() {
  const own = ptypes();
  const used = (id) => (state.items || []).filter((i) => i.category === id).length + (state.shopping || []).filter((r) => r.category === id).length;
  const row = (c) => (ptypeEdit === c.id
    ? `<li><form class="ptype-form" id="ptype-edit-form" novalidate><input type="hidden" name="typeId" value="${escapeHtml(c.id)}"><input class="field-input extras-emoji-input" name="emoji" maxlength="16" value="${escapeHtml(c.emoji || '')}" aria-label="${escapeHtml(t('Εικονίδιο'))}" data-no-i18n><input class="field-input" name="name" maxlength="40" value="${escapeHtml(c.name)}" aria-label="${escapeHtml(t('Όνομα είδους'))}" data-no-i18n><button class="button button-primary" type="submit">${escapeHtml(t('Αποθήκευση'))}</button><button class="button button-quiet" type="button" data-action="ptype-cancel">${escapeHtml(t('Άκυρο'))}</button>${ptypeEmojiPicks()}<p class="form-error" role="alert" hidden></p></form></li>`
    : `<li><span class="product-name ptype-name">${typeGlyph(c.emoji || PRODUCT_TYPE_DEFAULT_EMOJI, 18)} <span data-no-i18n>${escapeHtml(c.name)}</span></span><span class="extras-cat-actions"><small class="field-hint" data-no-i18n>${escapeHtml(used(c.id) === 1 ? t('1 προϊόν') : t('{count} προϊόντα', { count: used(c.id) }))}</small><button class="icon-button" type="button" data-action="ptype-edit" data-id="${escapeHtml(c.id)}" aria-label="${escapeHtml(t('Αλλαγή ονόματος ή εικονιδίου: {name}', { name: c.name }))}">✎</button><button class="icon-button" type="button" data-action="ptype-delete" data-id="${escapeHtml(c.id)}" aria-label="${escapeHtml(t('Διαγραφή: {name}', { name: c.name }))}">🗑️</button></span></li>`);
  const builtins = allProductTypes([]).map((c) => `<span class="ptype-chip">${typeMark(c, 16)}</span>`).join('');
  return `<section class="panel settings-card" id="product-types-card"><span class="stat-icon" aria-hidden="true">${iconSvg('🧺', 20)}</span><h2>${escapeHtml(t('Είδη προϊόντων'))}</h2>
    <p>${escapeHtml(t('Πρόσθεσε δικά σου είδη με το εικονίδιό τους (π.χ. 🐾 Κατοικίδια). Εμφανίζονται σε απόθεμα, λίστα αγορών, αποδείξεις, σειρά διαδρόμων και «Αγορές ανά είδος προϊόντος».'))}</p>
    <div class="field-hint ptype-builtins-block" id="ptype-builtins"><strong>${escapeHtml(t('Βασικά (μένουν πάντα):'))}</strong><div class="ptype-builtins">${builtins}</div></div>
    ${own.length ? `<ul class="waste-top" id="ptype-list">${own.map(row).join('')}</ul>` : `<p class="subtle-empty" id="ptype-empty">${escapeHtml(t('Δεν έχεις ακόμα δικά σου είδη.'))}</p>`}
    <form class="ptype-form" id="ptype-form" novalidate><input class="field-input extras-emoji-input" name="emoji" id="ptype-emoji" maxlength="16" placeholder="${PRODUCT_TYPE_DEFAULT_EMOJI}" aria-label="${escapeHtml(t('Εικονίδιο'))}" data-no-i18n><input class="field-input" name="name" id="ptype-name" maxlength="40" placeholder="${escapeHtml(t('π.χ. Κατοικίδια'))}" aria-label="${escapeHtml(t('Όνομα είδους'))}" autocomplete="off"><button class="button button-primary" type="submit" id="ptype-add">${escapeHtml(t('＋ Προσθήκη'))}</button>${ptypeEmojiPicks()}<p class="form-error" role="alert" hidden></p></form>
    <p class="field-hint">${escapeHtml(t('Εικονίδιο: πάτα ένα από τα παραπάνω ή γράψε όποιο emoji θέλεις από το πληκτρολόγιο. Αν το αφήσεις κενό, διαλέγουμε ένα ταιριαστό. Αν σβήσεις ένα δικό σου είδος, τα προϊόντα του περνούν στο «Άλλο».'))}</p></section>`;
}

// ---------- v1.6.8: the user's own expense categories («👕 Ρούχα»…) ----------
let expCatEdit = null; // id being renamed
let expCatTarget = null; // <select> waiting for an inline «＋ Νέα κατηγορία»
const expCats = () => expenseCategories(state.expenseCategories || []);
const expCatLabel = (c) => `${c.emoji || EXPENSE_CAT_DEFAULT_EMOJI} ${c.name}`;
const expCatOf = (id) => expCats().find((c) => c.id === id) || null;
// mode: 'receipt' (whole receipt), 'item' (one receipt line), 'extra' (a small expense)
function expCatOptions(selected, mode) {
  const cats = expCats();
  const sel = selected === NO_CATEGORY && mode === 'item' ? NO_CATEGORY : cats.some((c) => c.id === selected) ? selected : '';
  const base = mode === 'item' ? [['', t('Όπως η απόδειξη')], [NO_CATEGORY, `🛒 ${t('Αγορές')}`]]
    : [['', mode === 'extra' ? `☕ ${t('Μικροέξοδα (προεπιλογή)')}` : `🛒 ${t('Αγορές (προεπιλογή)')}`]];
  return [...base, ...cats.map((c) => [c.id, expCatLabel(c)]), ['__new', t('＋ Νέα κατηγορία…')]]
    .map(([v, label]) => `<option value="${escapeHtml(v)}" data-no-i18n${v === sel ? ' selected' : ''}>${escapeHtml(label)}</option>`).join('');
}
// v1.8.6: one line under every «Κατηγορία εξόδου» so it is not mixed up with «Είδος προϊόντος».
const expCatHint = (id) => `<p class="field-hint expcat-hint" id="${id}">${escapeHtml(t('Σε ποια γραμμή του «Σύνολο εξόδων μήνα» μετράει. Μια δική σου κατηγορία (π.χ. Ρούχα) φαίνεται εκεί σε δική της γραμμή.'))}</p>`;
function expCatInlineRow() {
  return `<div class="expcat-new" hidden><label class="field-label" for="expcat-new-name">${escapeHtml(t('Νέα κατηγορία εξόδων'))}</label>
    <div class="expcat-new-row"><input class="field-input extras-emoji-input" id="expcat-new-emoji" maxlength="16" placeholder="${EXPENSE_CAT_DEFAULT_EMOJI}" aria-label="${escapeHtml(t('Εικονίδιο (προαιρετικό)'))}"><input class="field-input" id="expcat-new-name" maxlength="40" placeholder="${escapeHtml(t('π.χ. Ρούχα'))}" autocomplete="off"><button class="button button-primary" type="button" data-action="expcat-inline-add">${escapeHtml(t('Προσθήκη'))}</button><button class="button button-quiet" type="button" data-action="expcat-inline-cancel">${escapeHtml(t('Άκυρο'))}</button></div>
    <p class="form-error" id="expcat-new-error" role="alert" hidden></p></div>`;
}
function openExpCatInline(select) {
  select.value = select.dataset.prev || '';
  const row = select.form?.querySelector('.expcat-new'); if (!row) return;
  expCatTarget = select; row.hidden = false;
  row.querySelector('#expcat-new-name').value = ''; row.querySelector('#expcat-new-emoji').value = '';
  row.querySelector('#expcat-new-error').hidden = true;
  row.querySelector('#expcat-new-name').focus();
}
function closeExpCatInline() {
  const row = document.querySelector('.expcat-new:not([hidden])'); if (row) row.hidden = true;
  expCatTarget?.focus(); expCatTarget = null;
}
function addExpCatInline() {
  const row = document.querySelector('.expcat-new:not([hidden])'); if (!row) return;
  const error = row.querySelector('#expcat-new-error');
  let rec;
  try { rec = createExpenseCategory({ name: row.querySelector('#expcat-new-name').value, emoji: row.querySelector('#expcat-new-emoji').value }, state.expenseCategories || []); }
  catch (err) { error.textContent = t(err.message); error.hidden = false; return; }
  state.expenseCategories = upsertExpenseCategory(state.expenseCategories || [], rec);
  if (!persist()) return;
  // Add the new option to every category list of the open form (no re-render: keeps what was typed).
  for (const sel of row.closest('form').querySelectorAll('select.expcat-select')) {
    const opt = document.createElement('option'); opt.value = rec.id; opt.textContent = expCatLabel(rec); opt.dataset.noI18n = '';
    sel.insertBefore(opt, sel.querySelector('option[value="__new"]'));
    sel.hidden = false;
  }
  if (expCatTarget) {
    expCatTarget.value = rec.id; expCatTarget.dataset.prev = rec.id;
    if (expCatTarget.id === 'review-expcat' || expCatTarget.id === 'manual-expcat') {
      expCatTarget.dataset.userSet = '1';
      syncExpCatMemoryHint(expCatTarget.form, '');
    }
  }
  row.hidden = true; expCatTarget?.focus(); expCatTarget = null;
  showToast(t('Η κατηγορία «{name}» προστέθηκε.', { name: rec.name }));
}
function saveExpCatForm(form) {
  const error = form.querySelector('.form-error');
  let rec;
  try { rec = createExpenseCategory({ id: form.elements.catId?.value || undefined, name: form.elements.name.value, emoji: form.elements.emoji.value }, state.expenseCategories || []); }
  catch (err) { if (error) { error.textContent = t(err.message); error.hidden = false; } return; }
  const isEdit = Boolean(form.elements.catId?.value);
  state.expenseCategories = upsertExpenseCategory(state.expenseCategories || [], rec);
  expCatEdit = null; openPanels.add('expense-cats');
  if (persist()) { renderApp(); showToast(isEdit ? 'Η κατηγορία ενημερώθηκε.' : 'Η κατηγορία προστέθηκε.'); }
}
function renderExpenseCats() {
  const cats = expCats();
  const month = expenseCategoryMonth({ purchases: state.purchases || [], extras: state.extras || [], categories: state.expenseCategories || [] }, insightsMonth);
  const totalOf = (id) => month.rows.find((r) => r.id === id)?.total || 0;
  const row = (c) => (expCatEdit === c.id
    ? `<li><form class="extras-cat-form" id="expcat-edit-form" novalidate><input type="hidden" name="catId" value="${escapeHtml(c.id)}"><input class="field-input extras-emoji-input" name="emoji" maxlength="16" value="${escapeHtml(c.emoji || '')}" aria-label="${escapeHtml(t('Εικονίδιο (προαιρετικό)'))}"><input class="field-input" name="name" maxlength="40" value="${escapeHtml(c.name)}" aria-label="${escapeHtml(t('Όνομα κατηγορίας'))}" data-no-i18n><button class="button button-primary" type="submit">${escapeHtml(t('Αποθήκευση'))}</button><button class="button button-quiet" type="button" data-action="expcat-cancel">${escapeHtml(t('Άκυρο'))}</button><p class="form-error" role="alert" hidden></p></form></li>`
    : `<li><span class="product-name" data-no-i18n>${escapeHtml(expCatLabel(c))}</span><span class="extras-cat-actions"><strong data-no-i18n>${escapeHtml(money(totalOf(c.id)))}</strong><button class="icon-button" type="button" data-action="expcat-edit" data-id="${escapeHtml(c.id)}" aria-label="${escapeHtml(t('Μετονομασία: {name}', { name: c.name }))}">✎</button><button class="icon-button" type="button" data-action="expcat-delete" data-id="${escapeHtml(c.id)}" aria-label="${escapeHtml(t('Διαγραφή: {name}', { name: c.name }))}">🗑️</button></span></li>`);
  return `<details class="panel collapsible extras-cats" id="expense-cats" ${expCatEdit || openPanels.has('expense-cats') ? 'open' : ''}><summary><h2>🏷️ ${escapeHtml(t('Οι κατηγορίες εξόδων μου'))}</h2><span class="field-hint">${escapeHtml(t('Φτιάξε δικές σου κατηγορίες (π.χ. Ρούχα) και μετέφερε έξοδα με «✎ Διόρθωση».'))}</span></summary>
    ${cats.length ? `<ul class="waste-top" id="expcat-list">${cats.map(row).join('')}</ul>` : `<p class="subtle-empty">${escapeHtml(t('Δεν έχεις ακόμα δικές σου κατηγορίες.'))}</p>`}
    <form class="extras-cat-form" id="expcat-form" novalidate><input class="field-input extras-emoji-input" name="emoji" maxlength="16" placeholder="${EXPENSE_CAT_DEFAULT_EMOJI}" aria-label="${escapeHtml(t('Εικονίδιο (προαιρετικό)'))}"><input class="field-input" name="name" id="expcat-name" maxlength="40" placeholder="${escapeHtml(t('π.χ. Ρούχα'))}" aria-label="${escapeHtml(t('Όνομα κατηγορίας'))}" autocomplete="off"><button class="button button-primary" type="submit" id="expcat-add">${escapeHtml(t('＋ Προσθήκη'))}</button><p class="form-error" role="alert" hidden></p></form>
    <p class="field-hint">${escapeHtml(t('Κάθε κατηγορία φαίνεται σε δική της γραμμή στο «Σύνολο εξόδων μήνα». Δεν αλλάζει το είδος προϊόντος (π.χ. Γαλακτοκομικά). Μεταφορά εξόδου: άνοιξε την απόδειξη (🧾 Αποδείξεις) ή το μικροέξοδο και πάτα «✎ Διόρθωση». Αν σβήσεις μια κατηγορία, τα έξοδά της γυρίζουν στις Αγορές ή στα Μικροέξοδα.'))}</p></details>`;
}

function loadDemoData() { demoLoading = true; try { state = { ...state, items: makeDemoItems(), shopping: [] }; persist(); if (activeView !== 'overview') navigate('overview'); else renderApp(); showToast(storageMode(protectOpts()) === 'local' ? t('Τα παραδείγματα φορτώθηκαν. Τα δεδομένα σου είναι μόνο σε αυτό το κινητό: συνδέσου ή σύνδεσε Google Drive για να μη χαθούν.') : t('Τα παραδείγματα φορτώθηκαν.')); } finally { demoLoading = false; } }
function makeDemoItems() {
  const today = localDateKey();
  const addDays = (amount) => { const date = new Date(`${today}T12:00:00`); date.setDate(date.getDate() + amount); return localDateKey(date); };
  return [
    createPantryItem({ name: 'Γάλα', quantity: 1, unit: 'λίτρα', minimum: 2, category: 'Γαλακτοκομικά', location: 'Ψυγείο', expiry: addDays(3) }),
    createPantryItem({ name: 'Μήλα', quantity: 4, unit: 'τεμ.', minimum: 2, category: 'Φρούτα & λαχανικά', location: 'Ντουλάπι', expiry: addDays(6) }),
    createPantryItem({ name: 'Ρύζι', quantity: 2, unit: 'πακέτα', minimum: 1, category: 'Ξηρά τρόφιμα', location: 'Ντουλάπι' }),
    createPantryItem({ name: 'Γιαούρτι', quantity: 2, unit: 'τεμ.', minimum: 2, category: 'Γαλακτοκομικά', location: 'Ψυγείο', expiry: addDays(1) }),
    createPantryItem({ name: 'Ελαιόλαδο', quantity: 1, unit: 'λίτρα', minimum: 1, category: 'Ξηρά τρόφιμα', location: 'Ντουλάπι' })
  ].map((item) => ({ ...item, demo: true }));
}

// v1.4: export asks for an optional password → encrypted .spitobak (else plain .json). Web Share on Android.
function askBackupPassword(mode) {
  return new Promise((resolve) => {
    const dialog = document.querySelector('#backup-pass-dialog');
    const form = dialog.querySelector('form');
    form.reset();
    dialog.querySelector('#backup-pass-title').textContent = t(mode === 'drive' ? 'Κωδικός για το Google Drive' : mode === 'export' ? 'Κωδικός για το αντίγραφο' : 'Κωδικός αντιγράφου');
    dialog.querySelector('#backup-pass-hint').textContent = t(mode === 'drive' ? 'Τα αντίγραφα στο Drive κρυπτογραφούνται πάντα. Η συσκευή θυμάται μόνο ένα κλειδί, όχι τον κωδικό. Αν τον ξεχάσεις, τα αντίγραφα δεν ανοίγουν, γράψ\' τον κάπου.' : mode === 'export' ? 'Προαιρετικό: με κωδικό το αρχείο κρυπτογραφείται (AES-256). Αν τον ξεχάσεις, το αντίγραφο δεν ανοίγει, γράψ\' τον κάπου.' : 'Το αρχείο είναι κρυπτογραφημένο. Γράψε τον κωδικό που έβαλες στην εξαγωγή.');
    const isNew = mode === 'export' || mode === 'drive';
    dialog.querySelector('#backup-pass2-row').hidden = !isNew;
    dialog.querySelector('#backup-plain').hidden = mode !== 'export';
    dialog.querySelector('#backup-pass-error').hidden = true;
    dialog.querySelector('#backup-pass-ok').textContent = t(isNew ? 'Κρυπτογράφηση & αποθήκευση' : 'Άνοιγμα');
    let done = false;
    const finish = (value) => { if (done) return; done = true; form.onsubmit = null; dialog.querySelector('#backup-plain').onclick = null; dialog.close(); resolve(value); };
    form.onsubmit = (event) => {
      event.preventDefault();
      const pass = form.elements.pass.value;
      const error = dialog.querySelector('#backup-pass-error');
      if (pass.length < (isNew ? 6 : 1)) { error.textContent = t('Ο κωδικός θέλει τουλάχιστον 6 χαρακτήρες.'); error.hidden = false; return; }
      if (isNew && pass !== form.elements.pass2.value) { error.textContent = t('Οι δύο κωδικοί δεν ταιριάζουν.'); error.hidden = false; return; }
      finish(pass);
    };
    dialog.querySelector('#backup-plain').onclick = () => finish('');
    dialog.onclose = () => finish(null);
    translateDom(dialog);
    dialog.showModal();
    form.elements.pass.focus();
  });
}

async function downloadBackup() {
  const pass = await askBackupPassword('export');
  if (pass === null) return;
  let text; let name; let type;
  try {
    if (pass) { showToast('Κρυπτογράφηση…'); text = await encryptBackup(state, pass); name = `spitothiki-backup-${localDateKey()}.spitobak`; type = 'application/octet-stream'; }
    else { text = JSON.stringify(state, null, 2); name = `spitothiki-backup-${localDateKey()}.json`; type = 'application/json'; }
  } catch (error) { showToast(error.message || 'Δεν ήταν δυνατή η δημιουργία αντιγράφου.'); return; }
  const markDone = () => { try { localStorage.setItem(LAST_BACKUP_KEY, String(Date.now())); localStorage.removeItem(BACKUP_SNOOZE_KEY); } catch {} renderApp(); };
  const file = typeof File === 'function' ? new File([text], name, { type }) : null;
  if (file && /Android/i.test(navigator.userAgent) && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], title: t('Αντίγραφο Σπιτοθήκης') }); markDone(); showToast('Το αντίγραφο στάλθηκε.'); return; }
    catch (error) { if (error?.name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  markDone();
  showToast(pass ? 'Το κρυπτογραφημένο αντίγραφο κατέβηκε.' : 'Το αντίγραφο ασφαλείας κατέβηκε.');
}

function openExpenseExport() {
  showChoice({
    title: 'Εξαγωγή εξόδων (Excel)',
    eyebrow: 'ΕΞΟΔΑ',
    message: t('Διάλεξε περίοδο. Το αρχείο μένει στη συσκευή σου και δεν ανεβαίνει πουθενά.'),
    choices: [
      { label: 'Αυτός ο μήνας', primary: true, run: () => downloadExpenseCsv('month') },
      { label: 'Αυτή η χρονιά', run: () => downloadExpenseCsv('year') },
      { label: 'Όλα', run: () => downloadExpenseCsv('all') }
    ]
  });
}

async function downloadExpenseCsv(period) {
  let built;
  try { built = buildExpenseCsv(state, { period, today: localDateKey(), translate: t }); }
  catch (error) { showToast(error.message || t('Δεν ήταν δυνατή η δημιουργία του αρχείου.')); return; }
  if (!built.count) { showToast(t('Δεν υπάρχουν έξοδα σε αυτή την περίοδο.')); return; }
  const blob = new Blob([built.csv], { type: 'text/csv;charset=utf-8' });
  const name = built.filename;
  const file = typeof File === 'function' ? new File([blob], name, { type: blob.type }) : null;
  if (file && /Android/i.test(navigator.userAgent) && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], title: t('Εξαγωγή εξόδων (Excel)') }); showToast(t('Το αρχείο εξόδων στάλθηκε.')); return; }
    catch (error) { if (error?.name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.rel = 'noopener';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  showToast(t('Το αρχείο εξόδων κατέβηκε.'));
}

async function importBackupText(text) {
  let imported;
  for (;;) {
    try { imported = await readBackup(text, () => askBackupPassword('import')); break; }
    catch (error) { showToast(error.message || 'Δεν ήταν δυνατή η εισαγωγή.'); if (!/Λάθος κωδικός/.test(error.message || '')) return; }
  }
  if (!imported) return;
  showConfirm(t('Το αντίγραφο περιέχει {items} προϊόντα και {shopping} είδη στη λίστα. Θα αντικαταστήσει τα τωρινά δεδομένα.', { items: imported.items.length, shopping: imported.shopping.length }), () => {
    state = { ...state, ...imported }; persist(); renderApp(); showToast('Το αντίγραφο εισήχθη.');
  }, 'Εισαγωγή αντιγράφου;');
}

// ---------- v1.4: edit a saved receipt ----------
function openReceiptEdit(id) {
  const r = (state.receipts || []).find((x) => x.id === id); if (!r) return;
  const items = Array.isArray(r.items) ? r.items : [];
  const hasSpend = (state.purchases || []).some((p) => p.receiptId === r.id); // a category only matters if it was recorded as an expense
  const whole = !items.length && (state.purchases || []).find((p) => p.id === `pur-${r.id}`); // v1.8.4: only a total → its product group
  const dialog = document.querySelector('#receipt-detail-dialog');
  dialog.querySelector('#receipt-detail-body').innerHTML = `<form id="receipt-edit-form" data-id="${escapeHtml(r.id)}" novalidate>
    <label class="field-label" for="re-store">${escapeHtml(t('Κατάστημα'))}</label><input class="field-input" id="re-store" name="store" value="${escapeHtml(r.store || '')}" maxlength="80">
    <label class="field-label" for="re-date">${escapeHtml(t('Ημερομηνία'))}</label><input class="field-input" id="re-date" name="date" type="date" value="${escapeHtml(r.date || '')}">
    ${hasSpend ? `<label class="field-label" for="re-expcat">${escapeHtml(t('Κατηγορία εξόδου'))}</label><select class="field-input expcat-select" id="re-expcat" data-prev="${escapeHtml(r.expenseCategory || '')}">${expCatOptions(r.expenseCategory || '', 'receipt')}</select>
    <p class="field-hint" id="re-expcat-hint">${escapeHtml(t('Σε ποια γραμμή του «Σύνολο εξόδων μήνα» μετράει. Μια δική σου κατηγορία (π.χ. Ρούχα) φαίνεται εκεί σε δική της γραμμή. Αν ένα προϊόν πάει αλλού (π.χ. ένα ρούχο), άλλαξέ το στη γραμμή του.'))}</p>${expCatInlineRow()}` : ''}
    ${items.length ? `<p class="field-hint">${escapeHtml(t('Ξετσέκαρε ό,τι θες να αφαιρεθεί. Το σύνολο υπολογίζεται από τα είδη.'))}</p><div class="receipt-lines" id="receipt-edit-lines">${items.map((it, i) => `<div class="receipt-line receipt-edit-line" data-line="${i}"><input class="shopping-check" type="checkbox" name="use" checked aria-label="${escapeHtml(t('Κράτα: {name}', { name: it.name }))}">
      <input class="field-input receipt-name" name="name" value="${escapeHtml(it.name)}" maxlength="80" aria-label="${escapeHtml(t('Όνομα προϊόντος'))}">
      <input class="field-input receipt-qty" name="quantity" type="number" min="0" step="0.001" value="${escapeHtml(String(it.quantity ?? 1))}" aria-label="${escapeHtml(t('Ποσότητα'))}">
      <input class="field-input receipt-price" name="price" type="text" inputmode="decimal" autocomplete="off" value="${escapeHtml((Number(it.price) || 0).toFixed(2).replace('.', ','))}" aria-label="${escapeHtml(t('Τιμή'))}">${hasSpend ? `<select class="field-input receipt-expcat expcat-select" name="itemCategory" data-prev="${escapeHtml(it.expenseCategory || '')}" aria-label="${escapeHtml(t('Κατηγορία εξόδου: {name}', { name: it.name }))}"${expCats().length || it.expenseCategory ? '' : ' hidden'}>${expCatOptions(it.expenseCategory || '', 'item')}</select>` : ''}</div>`).join('')}</div>
      <p class="field-hint" id="receipt-edit-sum"></p>`
      : `<label class="field-label" for="re-total">${escapeHtml(t('Σύνολο (€)'))}</label><input class="field-input" id="re-total" name="total" type="text" inputmode="decimal" autocomplete="off" aria-describedby="receipt-edit-error" value="${escapeHtml((Number(r.total) || 0).toFixed(2).replace('.', ','))}">${whole ? `<label class="field-label" for="re-group">${escapeHtml(t('Είδος προϊόντος'))}</label><select class="field-input" id="re-group" name="category">${groupOptions(whole.category)}</select>` : ''}`}
    ${receiptPaidCashRow(isMarkedCash(r), { id: 're-paid-cash' })}
    <p class="field-error" id="receipt-edit-error" role="alert" hidden></p>
    <div class="dialog-actions"><button class="button button-quiet" type="button" data-action="receipt-open" data-id="${escapeHtml(r.id)}">${escapeHtml(t('Άκυρο'))}</button><button class="button button-primary" type="submit" id="receipt-edit-save">${escapeHtml(t('Αποθήκευση αλλαγών'))}</button></div></form>`;
  updateReceiptEditSum();
  dialog.querySelector('#re-store')?.focus();
}
function readReceiptEdit(form) {
  const rows = [...form.querySelectorAll('.receipt-edit-line')];
  const cat = (sel) => (sel && sel.value !== '__new' ? sel.value : sel?.dataset.prev || '');
  const items = rows.length ? rows.map((row) => { const f = (n) => row.querySelector(`[name="${n}"]`); const c = f('itemCategory'); return f('use').checked ? { name: f('name').value, quantity: f('quantity').value, price: f('price').value, ...(c ? { expenseCategory: cat(c) } : {}) } : { name: '', price: 0 }; }) : undefined;
  const receiptCat = form.querySelector('#re-expcat');
  const group = form.querySelector('#re-group');
  const cash = paidCashWrite(Boolean(form.elements.paidCash?.checked), (state.receipts || []).find((x) => x.id === form.dataset.id) || {});
  return { store: form.elements.store.value, date: form.elements.date.value, ...(group ? { category: group.value } : {}), ...(receiptCat ? { expenseCategory: cat(receiptCat) } : {}), ...(items ? { items } : { total: form.elements.total.value }), paidCash: cash.paidCash === true ? true : cash.paidCash === false ? false : null };
}
function updateReceiptEditSum() {
  const form = document.querySelector('#receipt-edit-form'); const out = document.querySelector('#receipt-edit-sum');
  if (!form || !out) return;
  const sum = (readReceiptEdit(form).items || []).reduce((s, it) => s + (it.name.trim() ? Math.max(0, parseAmount(it.price) || 0) : 0), 0);
  out.textContent = t('Νέο σύνολο: {total}', { total: money(Math.round(sum * 100) / 100) });
}
function saveReceiptEdit(form) {
  const id = form.dataset.id;
  const edits = readReceiptEdit(form);
  const error = receiptEditError(edits); const box = form.querySelector('#receipt-edit-error');
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  if (error) { // v1.9.19: never save a wrong amount as 0 €; the saved receipt stays as it was.
    if (box) { box.textContent = t(error); box.hidden = false; }
    const bad = form.querySelector('#re-total') || [...form.querySelectorAll('.receipt-edit-line')].find((row) => { const p = row.querySelector('[name="price"]').value; return row.querySelector('[name="use"]').checked && p.trim() && !(parseAmount(p) >= 0); })?.querySelector('[name="price"]');
    if (bad) { bad.setAttribute('aria-invalid', 'true'); bad.focus(); }
    return;
  }
  if (box) box.hidden = true;
  const next = applyReceiptEdit(state, id, edits);
  state.receipts = next.receipts; state.purchases = next.purchases;
  if (!persist()) return;
  renderApp();
  openReceiptDetails(id);
  showToast('Η απόδειξη διορθώθηκε.');
}
function saveReceiptPaidCash(input) {
  const dialog = document.querySelector('#receipt-detail-dialog');
  const id = dialog?.querySelector('[data-action="receipt-edit"]')?.dataset.id || dialog?.querySelector('[data-action="receipt-delete"]')?.dataset.id;
  if (!id) return;
  const rec = (state.receipts || []).find((x) => x.id === id);
  if (!rec) return;
  const cash = paidCashWrite(Boolean(input.checked), rec);
  const paidCash = cash.paidCash === true ? true : cash.paidCash === false ? false : null;
  const next = applyReceiptEdit(state, id, { paidCash });
  state.receipts = next.receipts; state.purchases = next.purchases;
  if (!persist()) { input.checked = isMarkedCash(rec); return; }
  showToast(t(input.checked ? 'Σημειώθηκε ως μετρητά.' : 'Αφαιρέθηκε η σήμανση μετρητών.'));
}

// ---------- v1.4: offline bar + receipts saved for later ----------
function updateOfflineBar() {
  const bar = document.querySelector('#offline-bar');
  if (bar) bar.hidden = navigator.onLine !== false;
}
function queueReceipt(link) {
  saveQueue(enqueue(loadQueue(), link));
  receiptState = { step: 'start' };
  document.querySelector('#receipt-dialog')?.close();
  showToast(t('Αποθηκεύτηκε. Θα ανοίξει μόλις επιστρέψει η σύνδεση ({count} σε αναμονή).', { count: loadQueue().length }));
}
let queueBusy = false;
async function processReceiptQueue() {
  const queue = loadQueue();
  if (!queue.length || navigator.onLine === false || queueBusy) return;
  if (document.querySelector('dialog[open]')) { showToast(t('{count} αποδείξεις σε αναμονή: άνοιξε «Σάρωση απόδειξης».', { count: queue.length })); return; }
  queueBusy = true;
  try {
    const { link } = queue[0];
    openReceiptDialog();
    await loadReceipt(link, { fromQueue: true });
  } finally { queueBusy = false; }
}
function renderQueueNote() {
  const queue = loadQueue();
  if (!queue.length) return '';
  return `<div class="alert-banner" id="receipt-queue" role="status"><p>${escapeHtml(t('⏳ {count} αποδείξεις περιμένουν σύνδεση.', { count: queue.length }))}</p>${navigator.onLine === false ? '' : `<div class="settings-actions"><button class="button button-quiet" type="button" data-action="receipt-queue-open" data-link="${escapeHtml(queue[0].link)}">${escapeHtml(t('Άνοιγμα της επόμενης'))}</button></div>`}<button class="button button-quiet small-action" type="button" data-action="receipt-queue-clear">${escapeHtml(t('Διαγραφή αναμονής'))}</button></div>`;
}


function receiptExportTodayBounds() {
  const today = localDateKey();
  const month = receiptsMonth || monthKey(today);
  return periodBoundsForMonth(month) || { from: `${monthKey(today)}-01`, to: today };
}
function setReceiptExportMode(mode) {
  const form = document.querySelector('#receipt-export-form');
  if (!form) return;
  const isCustom = mode === 'custom';
  form.dataset.mode = isCustom ? 'custom' : 'month';
  const monthWrap = document.querySelector('#receipt-export-month-wrap');
  const customWrap = document.querySelector('#receipt-export-custom-wrap');
  if (monthWrap) monthWrap.hidden = isCustom;
  if (customWrap) customWrap.hidden = !isCustom;
  form.querySelectorAll('[data-action="receipts-export-mode"]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.mode === form.dataset.mode);
    btn.setAttribute('aria-pressed', btn.dataset.mode === form.dataset.mode ? 'true' : 'false');
  });
}
function openReceiptExport() {
  const dialog = document.querySelector('#receipt-export-dialog');
  const form = document.querySelector('#receipt-export-form');
  if (!dialog || !form) return;
  const today = localDateKey();
  const months = receiptMonths(state.receipts || []);
  const selected = receiptsMonth && months.includes(receiptsMonth) ? receiptsMonth : (months.includes(monthKey(today)) ? monthKey(today) : (months[0] || monthKey(today)));
  const sel = form.elements.month;
  if (sel) {
    const opts = (months.length ? months : [monthKey(today)]).map((m) => `<option value="${m}"${m === selected ? ' selected' : ''} data-no-i18n>${escapeHtml(monthLabel(m))}</option>`).join('');
    sel.innerHTML = opts;
  }
  const bounds = periodBoundsForMonth(selected) || { from: `${monthKey(today)}-01`, to: today };
  if (form.elements.from) form.elements.from.value = bounds.from;
  if (form.elements.to) form.elements.to.value = bounds.to > today ? today : bounds.to;
  form.dataset.busy = '';
  const go = document.querySelector('#receipt-export-go');
  if (go) { go.disabled = false; go.textContent = t('Λήψη PDF'); }
  setReceiptExportMode('month');
  translateDom(dialog);
  dialog.showModal();
}
async function submitReceiptExport(event) {
  event.preventDefault();
  const form = event.target;
  if (form.dataset.busy) return;
  let from, to;
  if (form.dataset.mode === 'custom') {
    from = form.elements.from.value;
    to = form.elements.to.value;
  } else {
    const bounds = periodBoundsForMonth(form.elements.month.value);
    from = bounds?.from;
    to = bounds?.to;
  }
  if (!from || !to || from > to) { showToast('Διάλεξε ημερομηνία.'); return; }
  form.dataset.busy = '1';
  const go = document.querySelector('#receipt-export-go');
  if (go) { go.disabled = true; go.textContent = t('Δημιουργία PDF…'); }
  try {
    const { summary, filename, bytes } = await createReceiptPdf(state, from, to, {
      t, money, locale: locale(), categoryLabel: (name) => receiptCatText({ category: name })
    });
    if (!summary.count) { showToast('Δεν υπάρχουν αποδείξεις σε αυτή την περίοδο.'); return; }
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    document.querySelector('#receipt-export-dialog')?.close();
    showToast('Το PDF αποθηκεύτηκε.');
  } catch (err) {
    console.warn('receipt pdf', err);
    showToast('Δεν μπόρεσα να φτιάξω το PDF. Δοκίμασε ξανά.');
  } finally {
    form.dataset.busy = '';
    if (go) { go.disabled = false; go.textContent = t('Λήψη PDF'); }
  }
}

function handleAction(button) {
  const { action, id } = button.dataset;
  if (handleWelcomeAction(action, button)) return;
  if (action === 'add-item' && activeView === 'calendar') { startNewCalendarEvent(calendarDay); }
  else if (action === 'add-item') openItemDialog();
  else if (action === 'close-dialog') itemDialog.close();
  else if (action === 'edit-item') openItemDialog(id);
  else if (action === 'navigate') navigate(button.dataset.view);
  else if (action === 'budget-clear') {
    state.budgets = (state.budgets || []).filter((b) => b.id !== 'month');
    if (persist()) { showToast(t('Ο προϋπολογισμός αφαιρέθηκε.')); renderApp(); }
  }
  else if (action === 'home-reset') { saveHome([...DEFAULT_HOME], true, true, true, true, true); const card = document.querySelector('#home-card'); if (card) { card.outerHTML = renderHomeCard(); translateDom(document.querySelector('#home-card')); } document.querySelector('#home-reset')?.focus(); showToast('Η αρχική επανήλθε.'); }
  else if (action === 'bar-move' || action === 'bar-toggle' || action === 'bar-reset') {
    const ids = barIds();
    saveBar(action === 'bar-reset' ? [...DEFAULT_BAR] : action === 'bar-move' ? moveBar(ids, Number(button.dataset.index), Number(button.dataset.delta)) : toggleBar(ids, button.dataset.id));
    const card = document.querySelector('#bar-card'); if (card) { card.outerHTML = renderBarCard(); translateDom(document.querySelector('#bar-card')); }
    if (action === 'bar-reset') showToast('Η κάτω μπάρα επανήλθε.');
  }
  else if (action === 'adjust-quantity') {
    const item = state.items.find((entry) => entry.id === id);
    if (!item) return;
    const nextQuantity = Math.min(MAX_QUANTITY, Math.max(0, Number(item.quantity) + Number(button.dataset.delta)));
    if (nextQuantity === Number(item.quantity) && Number(button.dataset.delta) > 0) { showToast(t('Η μέγιστη ποσότητα είναι {max}.', { max: MAX_QUANTITY })); return; }
    state.items = state.items.map((entry) => entry.id === id ? { ...entry, quantity: nextQuantity, updatedAt: new Date().toISOString() } : entry);
    persist(); renderApp();
  } else if (action === 'cart-scan') startCartScan();
  else if (action === 'cart-use-price') { const input = document.querySelector('#cart-item-price'); input.value = priceText(Number(button.dataset.price)); input.focus(); }
  else if (action === 'cart-add-manual') { cartScanning = false; openCartItem({}); }
  else if (action === 'close-cart-item') { cartScanning = false; document.querySelector('#cart-item-dialog').close(); }
  else if (action === 'cart-from-list') { const row = state.shopping.find((entry) => entry.id === id); if (row) { cartScanning = false; openCartItem({ name: row.name, shoppingId: row.id, qty: normalizeUnit(row.unit) === 'κιλά' ? row.quantity : Math.max(1, Math.round(row.quantity)), unit: normalizeUnit(row.unit) === 'κιλά' ? 'κιλά' : 'τεμ.', category: rowCategory(row, state.items) }); } }
  else if (action === 'cart-edit') { cartScanning = false; openCartItem({ key: button.dataset.key }); }
  else if (action === 'cart-remove') { const trip = activeTrip(); if (trip && saveTrip(removeCartItem(trip, button.dataset.key))) renderApp(); }
  else if (action === 'cart-line-step') { const trip = activeTrip(); const item = trip?.items.find((entry) => entry.key === button.dataset.key); if (item && saveTrip(updateCartItem(trip, item.key, { qty: item.qty + Number(button.dataset.delta) }))) renderApp(); }
  else if (action === 'cart-qty-step') { const input = document.querySelector('#cart-item-qty'); const kg = document.querySelector('#cart-item-unit').value === 'κιλά'; input.value = String(Math.max(0, Math.round(((Number(input.value) || 0) + Number(button.dataset.delta) * (kg ? 0.1 : 1)) * 1000) / 1000)); }
  else if (action === 'whopaid-settle') {
    const { names, balance } = whoPaidData();
    if (!balance.transfers.length) return;
    showConfirm(balance.transfers.map((x) => t('{from} έδωσε σε {to} {amount}', { from: names[x.from], to: names[x.to], amount: money(x.amount) })).join(' · ') + t('. Το υπόλοιπο του μήνα μηδενίζεται· τα έξοδα δεν αλλάζουν.'), () => {
      state.settlements = [...(state.settlements || []), ...settlementsFor(balance, localDateKey())];
      if (persist()) { renderApp(); showToast('Καταγράφηκε η εξόφληση.'); }
    }, 'Εξοφλήθηκε;');
  } else if (action === 'whopaid-unsettle') { state.settlements = (state.settlements || []).filter((x) => x.id !== button.dataset.id); if (persist()) renderApp(); }
  else if (action === 'whopaid-equal') { const form = document.querySelector('#whopaid-form'); const n = form.querySelectorAll('[name="share"]').length; form.querySelectorAll('[name="share"]').forEach((i) => { i.value = String(Math.round((100 / n) * 10) / 10); }); }
  else if (action === 'keypad') {
    const input = document.querySelector('#cart-item-price');
    const key = button.dataset.key;
    let value = input.value.replace('.', ',');
    if (key === '⌫') value = value.slice(0, -1);
    else if (key === ',') { if (!value.includes(',')) value = `${value || '0'},`; }
    else if (!/,\d{2}$/.test(value)) value = value === '0' ? key : value + key;
    input.value = value;
  } else if (action === 'cart-finish') finishCart();
  else if (action === 'cart-cancel') {
    const trip = activeTrip();
    if (trip) undoable('Το καλάθι ακυρώθηκε.', () => { state.trips = state.trips.filter((entry) => entry.id !== trip.id); cartScanning = false; if (persist()) renderApp(); });
  } else if (action === 'open-menu') {
    // Paint the tap first; building is-active and opening the sheet in the same click was a ~900ms INP on Android.
    pressFeedback(button);
    afterPaint(() => {
      const sheet = document.querySelector('#menu-sheet');
      sheet.querySelectorAll('[data-view]').forEach((b) => b.classList.toggle('is-active', b.dataset.view === activeView));
      sheet.showModal();
    });
  }
  else if (action === 'close-menu') document.querySelector('#menu-sheet').close();
  else if (action === 'quick' && button.dataset.quick === 'scan') { pressFeedback(button); runQuickAction('scan'); }
  else if (action === 'quick') { const id = button.dataset.quick; if (button.closest('#quick-sheet')) document.querySelector('#quick-sheet')?.close(); pressFeedback(button); afterPaint(() => runQuickAction(id)); }
  else if (action === 'close-quick') document.querySelector('#quick-sheet').close();
  else if (action === 'menu-receipt') { const sheet = document.querySelector('#menu-sheet'); if (sheet?.open) sheet.close(); openReceiptDialog(); } // phone menu, desktop sidebar or Αποδείξεις
  else if (action === 'menu-mealplan') { document.querySelector('#menu-sheet').close(); afterPaint(() => { cookTab = 'plan'; navigate('cook'); setTimeout(() => (document.querySelector('#plan-classic:not([open])') ? document.querySelector('#diet-section') : document.querySelector('#plan-grid'))?.scrollIntoView({ block: 'start' }), 50); }); }
  else if (action === 'transport-month') { transportMonthKey = shiftMonth(transportMonthKey, Number(button.dataset.delta)); renderApp(); if (transportHistoryDialog()?.open) renderTransportHistory(); }
  else if (action === 'transport-history') openTransportHistory();
  else if (action === 'extras-month') { extrasMonthKey = shiftMonth(extrasMonthKey, Number(button.dataset.delta)); renderApp(); if (extrasHistoryDialog()?.open) renderExtrasHistory(); }
  else if (action === 'extras-history') openExtrasHistory();
  else if (action === 'close-extras-history') closeExtrasHistory();
  else if (action === 'extras-quick') extrasQuick(id);
  else if (action === 'extras-ask-cancel') { extrasAsk = null; renderApp(); }
  else if (action === 'extras-suggest') { extrasAsk = `suggest:${id}`; extrasLast = null; renderApp(); requestAnimationFrame(() => document.querySelector('#extras-ask-amount')?.focus()); }
  else if (action === 'extras-suggest-off') { try { localStorage.setItem(SUGGEST_OFF_KEY, '1'); } catch {} renderApp(); }
  else if (action === 'extras-qty') { const e = (state.extras || []).find((x) => x.id === extrasLast); if (e) { state.extras = state.extras.map((x) => (x.id === e.id ? setExtraQty(e, e.qty + Number(button.dataset.delta)) : x)); if (persist()) renderApp(); } }
  else if (action === 'extras-undo') { const e = (state.extras || []).find((x) => x.id === extrasLast); if (e) { state.extras = state.extras.filter((x) => x.id !== e.id); extrasLast = null; if (persist()) { renderApp(); showToast('Αναιρέθηκε.'); } } }
  else if (action === 'ptype-edit') { ptypeEdit = id; renderApp(); requestAnimationFrame(() => document.querySelector('#ptype-edit-form [name="name"]')?.focus()); }
  else if (action === 'ptype-cancel') { ptypeEdit = null; renderApp(); }
  else if (action === 'ptype-emoji') { const input = button.closest('form')?.elements.emoji; if (input) { input.value = button.dataset.emoji || ''; input.focus(); } }
  else if (action === 'ptype-delete') { const c = ptypeOf(id); undoable(t('Το είδος «{name}» διαγράφηκε. Τα προϊόντα του φαίνονται πλέον στο «Άλλο».', { name: c?.name || '' }), () => { state.productTypes = deleteProductType(state.productTypes || [], id); if (ptypeEdit === id) ptypeEdit = null; if (persist()) renderApp(); }); }
  else if (action === 'expcat-inline-add') addExpCatInline();
  else if (action === 'expcat-inline-cancel') closeExpCatInline();
  else if (action === 'expcat-edit') { expCatEdit = id; renderApp(); requestAnimationFrame(() => document.querySelector('#expcat-edit-form [name="name"]')?.focus()); }
  else if (action === 'expcat-cancel') { expCatEdit = null; renderApp(); }
  else if (action === 'expcat-delete') { const c = expCatOf(id); undoable(t('Η κατηγορία «{name}» διαγράφηκε. Τα έξοδά της γύρισαν στις Αγορές / Μικροέξοδα.', { name: c?.name || '' }), () => { state.expenseCategories = deleteExpenseCategory(state.expenseCategories || [], id); if (persist()) renderApp(); }); }
  else if (action === 'extras-last-edit' || action === 'extras-edit') { const e = (state.extras || []).find((x) => x.id === (action === 'extras-edit' ? id : extrasLast)); if (e) { closeExtrasHistory(); extrasDraft = { ...e }; extrasLast = null; renderApp(); requestAnimationFrame(() => { document.querySelector('#extras-add')?.scrollIntoView({ block: 'center' }); const el = document.querySelector('#extras-amount'); el?.focus(); el?.select?.(); }); } }
  else if (action === 'extras-cancel') { extrasDraft = null; renderApp(); }
  else if (action === 'extras-delete') undoable('Το μικροέξοδο διαγράφηκε.', () => { state.extras = (state.extras || []).filter((e) => e.id !== id); if (extrasLast === id) extrasLast = null; if (persist()) { renderApp(); if (extrasHistoryDialog()?.open) renderExtrasHistory(); } });
  else if (action === 'emoji-pick-open') {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) return;
    const opening = panel.hidden;
    closeEmojiPickers(opening ? panel : null);
    panel.hidden = !opening;
    button.setAttribute('aria-expanded', String(opening));
    if (opening) { requestAnimationFrame(() => panel.scrollIntoView({ block: 'nearest' })); }
  }
  else if (action === 'emoji-pick') {
    const form = button.form || button.closest('form');
    const input = form?.elements?.emoji;
    setEmojiPreview(input, button.dataset.emoji, true);
    closeEmojiPickers();
    form?.elements?.name?.focus?.();
  }
  else if (action === 'extras-cat-edit') { extrasCatEdit = id; renderApp(); document.querySelector('#extras-cat-edit-form input[name="name"]')?.focus(); }
  else if (action === 'extras-cat-cancel') { extrasCatEdit = null; renderApp(); }
  else if (action === 'extras-cat-delete') undoable('Το κουμπί αφαιρέθηκε. Τα έξοδά του μένουν στο ιστορικό.', () => { state.extraCategories = deleteExtraCategory(state.extraCategories || [], id); if (extrasAsk === id) extrasAsk = null; if (persist()) renderApp(); });
  else if (action === 'close-transport-history') closeTransportHistory();
  else if (action === 'transport-receipt') openReceiptDialog('transport');
  else if (action === 'receipt-to-transport') receiptToTransport();
  else if (action.startsWith('calendar-')) calendarAction(action, button);
  else if (action.startsWith('chore-')) choreAction(action, button);
  else if (action === 'transport-cancel') { transportDraft = null; renderApp(); }
  else if (action === 'transport-edit') { const e = (state.transport || []).find((x) => x.id === id); if (e) { closeTransportHistory(); transportDraft = { ...e }; renderApp(); document.querySelector('#transport-add')?.scrollIntoView({ behavior: 'smooth' }); } }
  else if (action === 'transport-delete') undoable('Το έξοδο μετακίνησης διαγράφηκε.', () => { state.transport = (state.transport || []).filter((e) => e.id !== id); if (persist()) { renderApp(); if (transportHistoryDialog()?.open) renderTransportHistory(); } });
  else if (action === 'transport-rule-delete') { state.transportRecurring = (state.transportRecurring || []).filter((r) => r.id !== id); if (persist()) renderApp(); }
  else if (action === 'bill-chip') { const f = document.querySelector('#bill-form'); f.elements.name.value = t(button.dataset.name).replace(/ \(.*\)$/, ''); f.elements.type.value = button.dataset.type; f.elements.period.value = '1'; if (button.dataset.plan === 'incometax') applyIncomeTaxPlan(f); else if (!f.elements.billId.value) { f.elements.installment.value = ''; f.elements.installments.value = ''; document.querySelector('#bill-installments').open = false; } document.querySelectorAll('#bill-chips [data-action="bill-chip"]').forEach((b) => b.setAttribute('aria-pressed', String(b === button))); f.elements.amount.focus(); }
  else if (action === 'vehicle-delete') { state.vehicles = (state.vehicles || []).filter((v) => v.id !== id); if (persist()) renderApp(); }
  else if (action === 'add-bill') openBillDialog();
  else if (action === 'close-bill') document.querySelector('#bill-dialog').close();
  else if (action === 'bill-edit') openBillDialog(id);
  else if (action === 'bill-scan') openScanner({ qr: 'any', onCode: applyBillCode });
  else if (action === 'bill-pay') {
    const { bills, next } = payBill(state.bills || [], id, localDateKey());
    state.bills = bills;
    if (persist()) {
      renderApp();
      scheduleBackgroundSnapshot();
      const msg = billPaidToast(next, formatDate);
      showToast(t(msg.key, msg.vars), { ms: 6500 });
      highlightNewBill(next?.id);
    }
  } else if (action === 'bill-unpay') { state.bills = unpayBill(state.bills || [], id); if (persist()) { renderApp(); scheduleBackgroundSnapshot(); } }
  else if (action === 'bill-copy') {
    const bill = (state.bills || []).find((entry) => entry.id === id);
    navigator.clipboard?.writeText(bill?.reference || '').then(() => showToast('Ο κωδικός πληρωμής αντιγράφηκε.'), () => showToast(bill?.reference || ''));
  } else if (action === 'bill-rf-pay') {
    const bill = (state.bills || []).find((entry) => entry.id === id);
    if (!canOfferBillPay(bill)) return;
    startBillRfPay(bill, button.closest('.bill-row'));
  } else if (action === 'bill-delete') {
    const bill = (state.bills || []).find((entry) => entry.id === id);
    if (!bill) return;
    undoable(t('Ο λογαριασμός «{name}» διαγράφηκε.', { name: bill.name }), () => { state.bills = state.bills.filter((entry) => entry.id !== id); if (persist()) { renderApp(); scheduleBackgroundSnapshot(); } });
  } else if (action === 'bills-year') { billsYear += Number(button.dataset.delta); renderApp(); }
  else if (action === 'cook-tab') { cookTab = button.dataset.tab; renderApp(); }
  else if (action === 'plan-week') { planWeek = Number(button.dataset.delta) ? shiftDays(planWeek, Number(button.dataset.delta)) : weekStart(localDateKey()); renderApp(); }
  else if (action === 'plan-meal') openMealDialog(button.dataset.date, button.dataset.slot);
  else if (action === 'close-meal') document.querySelector('#meal-dialog').close();
  else if (action === 'plan-pick') {
    const recipeIdValue = button.dataset.recipe;
    const recipe = BUILTIN_RECIPES.find((entry) => entry.id === recipeIdValue) || mealEdit?.results.find((entry) => entry.id === recipeIdValue);
    if (recipe) saveMeal(createMeal({ date: mealEdit.date, slot: mealEdit.slot, recipe: { source: 'builtin', ...recipe } }));
  } else if (action === 'plan-clear') {
    state.meals = (state.meals || []).filter((meal) => meal.id !== `meal-${mealEdit.date}-${mealEdit.slot}`);
    if (persist()) { document.querySelector('#meal-dialog').close(); renderApp(); }
  } else if (action === 'plan-copy') {
    const { meals, copied } = copyPreviousWeek(state.meals || [], planWeek);
    if (!copied) { showToast('Δεν υπάρχει κάτι να αντιγραφεί (ή οι θέσεις είναι ήδη γεμάτες).'); return; }
    state.meals = meals;
    if (persist()) { renderApp(); showToast(t('Αντιγράφηκαν {count} γεύματα.', { count: copied })); }
  } else if (action === 'plan-shopping') planToShopping();
  else if (action === 'open-receipt') openReceiptDialog();
  else if (action === 'close-receipt') document.querySelector('#receipt-dialog').close();
  else if (action === 'close-receipt-stock') closeReceiptStock(false);
  else if (action === 'receipt-stock-skip') closeReceiptStock(Boolean(document.querySelector('#receipt-stock-never')?.checked));
  else if (action === 'receipt-scan') openScanner({ qr: true, onCode: receiptCode, confident: (v) => Boolean(parseTollBarcode(v)) });
  else if (action === 'receipt-paste-link') pasteReceiptLink();
  else if (action === 'receipt-reset') { receiptState = { step: 'start' }; renderReceipt(); }
  else if (action === 'receipt-manual') { const sheet = document.querySelector('#menu-sheet'); if (sheet?.open) sheet.close(); openManualExpense(); }
  else if (action === 'delete-item') {
    const item = state.items.find((entry) => entry.id === id);
    if (!item) return;
    undoable(t('Το «{name}» αφαιρέθηκε από το απόθεμα.', { name: item.name }), () => {
      state.items = state.items.filter((entry) => entry.id !== id);
      persist(); renderApp();
    });
  } else if (action === 'add-to-shopping') {
    const item = state.items.find((entry) => entry.id === id);
    if (item) addItemToShopping(item);
  } else if (action === 'finish-to-list') {
    const item = state.items.find((entry) => entry.id === id);
    if (!item) return;
    const result = finishItemToShopping(state.items, state.shopping, id);
    if (!result.changed) { showToast(t('Μπήκε στη λίστα ψωνιών')); return; }
    undoable(t('Μπήκε στη λίστα ψωνιών'), () => {
      state.items = result.items;
      state.shopping = result.shopping;
      persist(); renderApp();
    });
  } else if (action === 'toggle-shopping') {
    const row = state.shopping.find((entry) => entry.id === id);
    if (!row) return;
    const result = row.checked ? returnShoppingItem(state.items, row) : receiveShoppingItem(state.items, row);
    if (row.checked) state.purchases = (state.purchases || []).filter((p) => p.id !== `pur-${row.id}`);
    state.items = result.items;
    state.shopping = toggleShoppingItem(state.shopping, id).map((entry) => entry.id === id ? result.row : entry);
    persist(); renderApp();
    if (result.message) showToast(result.message);
  } else if (action === 'remove-shopping') {
    state.shopping = state.shopping.filter((entry) => entry.id !== id);
    persist(); renderApp(); showToast('Το προϊόν αφαιρέθηκε από τη λίστα.');
  } else if (action === 'sync-google') syncAction(() => sync.signInWithGoogle({ marketingOptIn: readMarketingCheckbox() }));
  else if (action === 'sync-check') runSyncCheck();
  else if (action === 'sync-signout') syncAction(() => sync.signOut(), 'Αποσυνδέθηκες. Τα δεδομένα μένουν σε αυτή τη συσκευή.');
  else if (action === 'sync-invite') {
    if (isSignedOutForPrompt(syncStatus)) {
      if (!offerSigninPrompt('member', { onLater: () => {} })) goToSignin();
      return;
    }
    syncAction(async () => {
    const code = await sync.createInvite();
    try { await navigator.clipboard.writeText(code); } catch {}
    showConfirm(t('Ο κωδικός αντιγράφηκε. Δώσ’ τον στον άλλον άνθρωπο: θα τον γράψει στο «Μπες στο σπίτι» στο δικό του κινητό. Κωδικός: {code}', { code }), null, 'Κωδικός πρόσκλησης');
  });
  }
  else if (action === 'sync-leave') showConfirm('Θα επιστρέψεις στο δικό σου νοικοκυριό. Τα κοινά προϊόντα θα μείνουν στο κοινό νοικοκυριό.', () => syncAction(() => sync.leaveHousehold(), 'Αποχώρησες από το νοικοκυριό.'), 'Αποχώρηση;');
  else if (action === 'scan-barcode') openScanner();
  else if (action === 'scan-torch') {
    const apply = stopScanner?.torch;
    if (!apply) return;
    const on = button.getAttribute('aria-pressed') !== 'true';
    // Visual feedback first; applyConstraints on the track is slow on some Androids and was blocking INP.
    button.setAttribute('aria-pressed', String(on));
    button.textContent = t(on ? '🔦 Φακός: ανοιχτός' : '🔦 Φακός');
    if (on) { button.classList.remove('scan-torch-suggest'); const hint = document.querySelector('#scan-torch-hint'); if (hint) hint.hidden = true; }
    afterPaint(() => {
      apply(on).then((ok) => {
        if (ok) return;
        button.setAttribute('aria-pressed', 'false');
        button.textContent = t('🔦 Φακός');
        button.hidden = true;
      }).catch(() => {
        button.setAttribute('aria-pressed', String(!on));
        button.textContent = t(!on ? '🔦 Φακός: ανοιχτός' : '🔦 Φακός');
      });
    });
  }
  else if (action === 'close-scan') { cartScanning = false; closeScanner(); }
  else if (action === 'lookup-barcode') fillFromBarcode(itemForm.elements.barcode.value);
  else if (action === 'enable-notifications') enableNotifications();
  else if (action === 'push-test') testPush();
  else if (action === 'disable-notifications') { stopPush(); pushState = 'off'; try { localStorage.removeItem(PUSH_KEY); } catch {} saveNotifySettings({ enabled: false }); updateBackgroundCheck(); renderApp(); showToast('Οι ειδοποιήσεις απενεργοποιήθηκαν.'); }
  else if (action === 'set-theme') setTheme(button.dataset.theme);
  else if (action === 'toast-undo') { const run = toastUndo; toastUndo = null; clearTimeout(toastTimer); toast.classList.remove('is-visible'); run?.(); }
  else if (action === 'onboard-lang') { changeLanguage(button.dataset.lang); renderOnboard(); document.querySelector(`[data-action="onboard-lang"][data-lang="${button.dataset.lang}"]`)?.focus(); }
  else if (action === 'onboard-bill') { const id = button.dataset.id; if (onboardPicks.has(id)) onboardPicks.delete(id); else onboardPicks.add(id); renderOnboard(); document.querySelector(`[data-action="onboard-bill"][data-id="${id}"]`)?.focus(); }
  else if (action === 'onboard-size') { setTextSize(button.dataset.size); renderOnboard(); document.querySelector(`[data-action="onboard-size"][data-size="${button.dataset.size}"]`)?.focus(); }
  else if (action === 'onboard-theme') { setTheme(button.dataset.theme); renderOnboard(); document.querySelector(`[data-action="onboard-theme"][data-theme="${button.dataset.theme}"]`)?.focus(); }
  else if (action === 'onboard-done') finishOnboard(true);
  else if (action === 'onboard-skip') finishOnboard(false);
  else if (action === 'onboard-demo') { finishOnboard(true, { demo: true }); }
  else if (action === 'onboard-again') openOnboard();
  else if (action === 'onboard-guide') finishOnboard(true, { guide: true });
  else if (action === 'open-guide') openGuide(button.dataset.section || '');
  else if (action === 'guide-jump') jumpGuideSection(button.dataset.section || '');
  else if (action === 'bill-preset') openBillPreset(button.dataset.id);
  else if (action === 'choice') { const run = choiceHandlers[Number(button.dataset.index)]; document.querySelector('#choice-dialog').close(); run?.(); }
  else if (action === 'close-choice') { document.querySelector('#choice-dialog').close(); signinPromptBusy = false; }
  else if (action === 'set-text-size') { const size = setTextSize(button.dataset.size); renderApp(); document.querySelector(`[data-action="set-text-size"][data-size="${size}"]`)?.focus(); showToast(t('Το μέγεθος γραμμάτων άλλαξε.')); }
  else if (action === 'set-store') { try { if (button.dataset.store) localStorage.setItem(STORE_KEY, button.dataset.store); else localStorage.removeItem(STORE_KEY); } catch {} renderApp(); }
  else if (action === 'vm-switch') {
    const trip = activeTrip();
    const form = document.querySelector('#cart-item-form');
    const raw = form.elements.raw.value;
    if (trip?.storeId) state.stores = state.stores.map((store) => (store.id === trip.storeId ? { ...store, vm: { ...(store.vm || {}), [button.dataset.prefix]: button.dataset.mode }, updatedAt: new Date().toISOString() } : store));
    persist();
    document.querySelector('#cart-item-dialog').close();
    const store = (state.stores || []).find((entry) => entry.id === trip?.storeId);
    if (!store) { const info = interpretCode(raw, { vmMode: () => button.dataset.mode }); openCartItem({ barcode: info.barcode, raw, fixed: '1', info, name: form.elements.name.value, ...(info.weightKg != null ? { unit: 'κιλά', qty: info.weightKg } : { unit: 'τεμ.', qty: 1, price: info.price }) }); }
    else { const keepName = form.elements.name.value; cartBarcode(raw).then(() => { const f = document.querySelector('#cart-item-form'); if (!f.elements.name.value) f.elements.name.value = keepName; }); }
    if (store) showToast(t('Το «{store}» θα διαβάζει το πρόθεμα {prefix} ως {mode}.', { store: store.name, prefix: button.dataset.prefix, mode: t(button.dataset.mode === 'price' ? 'τιμή' : 'βάρος') }));
  }
  else if (action === 'bills-history-toggle') { billsHistory.open = !billsHistory.open; billsHistory.limit = 10; renderApp(); }
  else if (action === 'bills-history-more') { billsHistory.limit += 10; renderApp(); }
  else if (action === 'toggle-stores') { storesOpen = !storesOpen; renderApp(); }
  else if (action === 'aisle-up' || action === 'aisle-down') {
    const store = activeStore();
    if (store) { state.stores = state.stores.map((entry) => entry.id === store.id ? moveCategory(entry, button.dataset.category, action === 'aisle-up' ? -1 : 1) : entry); persist(); renderApp(); }
  } else if (action === 'delete-store') {
    const store = activeStore();
    if (store) undoable(t('Το κατάστημα «{name}» διαγράφηκε.', { name: store.name }), () => { state.stores = state.stores.filter((entry) => entry.id !== store.id); try { localStorage.removeItem(STORE_KEY); } catch {} persist(); renderApp(); });
  }
  else if (action === 'waste-item') openWasteDialog(id);
  else if (action === 'close-waste') document.querySelector('#waste-dialog').close();
  else if (action === 'receipts-month') { receiptsMonth = button.dataset.month || ''; renderApp(); }
  else if (action === 'receipts-export') openReceiptExport();
  else if (action === 'receipts-export-close') document.querySelector('#receipt-export-dialog')?.close();
  else if (action === 'receipts-export-mode') setReceiptExportMode(button.dataset.mode);
  else if (action === 'receipt-open') openReceiptDetails(button.dataset.id);
  else if (action === 'receipt-detail-close') document.querySelector('#receipt-detail-dialog').close();
  else if (action === 'receipt-edit') openReceiptEdit(button.dataset.id);
  else if (action === 'receipt-save-later') queueReceipt(receiptState.link);
  else if (action === 'receipt-queue-open') loadReceipt(button.dataset.link, { fromQueue: true });
  else if (action === 'receipt-queue-clear') { saveQueue([]); renderReceipt(); }
  else if (action === 'backup-snooze') { try { localStorage.setItem(BACKUP_SNOOZE_KEY, String(Date.now() + 7 * 86400000)); } catch {} renderApp(); }
  else if (action === 'receipt-save-anyway') { receiptState = { ...receiptState, id: `${receiptState.id}-${Date.now().toString(36)}`, duplicate: null }; renderReceipt(); }
  else if (action === 'receipt-move-transport') moveReceiptToTransport(button.dataset.id);
  else if (action === 'receipt-delete') {
    const id = button.dataset.id; document.querySelector('#receipt-detail-dialog').close();
    undoable('Η απόδειξη διαγράφηκε μαζί με τα έξοδά της.', () => { Object.assign(state, deleteReceipt(state, id)); persist(); renderApp(); });
  }
  else if (action === 'insights-month') { insightsMonth = shiftMonth(insightsMonth, Number(button.dataset.delta)); renderApp(); }
  else if (action === 'add-missing') addMissingToList(button.dataset.recipe);
  else if (action === 'recipe-filter') { recipeFilter = button.dataset.cat === 'raw' ? 'raw' : 'greek'; renderApp(); }
  else if (action === 'recipe-to-plan') recipeToPlan(button.dataset.recipe);
  else if (action === 'retry-recipes') { onlineRecipes = { key: '', state: 'idle', list: [] }; renderApp(); }
  else if (action === 'voice-add') startVoiceAdd(button);
  else if (action === 'remove-recurring') { state.recurring = (state.recurring || []).filter((rule) => rule.id !== id); persist(); renderApp(); showToast('Το επαναλαμβανόμενο αφαιρέθηκε.'); }
  else if (action === 'set-lang') changeLanguage(button.dataset.lang);
  else if (action === 'toggle-lang') changeLanguage(getLang() === 'en' ? 'el' : 'en');
  else if (action === 'share-shopping') {
    if (offerSigninPrompt('share', { onLater: () => shareShoppingList() })) return;
    shareShoppingList();
  }
  else if (action === 'compare-list') openCompare();
  else if (action === 'compare-one') openCompare(button.dataset.name);
  else if (action === 'close-compare') document.querySelector('#compare-dialog').close();
  else if (action === 'price-history') openPriceHistory(button.dataset.name || '', button.dataset.barcode || '');
  else if (action === 'close-price-history') document.querySelector('#price-history-dialog')?.close();
  else if (action === 'posokanei') { const name = button.dataset.name || ''; navigator.clipboard?.writeText(name).catch(() => {}); window.open('https://posokanei.gov.gr/', '_blank', 'noopener'); if (name) showToast(t('Αντιγράφηκε «{name}»: επικόλλησέ το στην αναζήτηση.', { name })); }
  else if (action === 'copy-share') copyShareText();
  else if (action === 'close-share') document.querySelector('#share-dialog').close();
  else if (action === 'clear-completed') {
    // v1.9.22: the ticked rows are kept as the last completed list, for «Ξαναψώνισε τα ίδια».
    state.pastLists = archiveChecked(state.pastLists || [], state.shopping);
    state.shopping = state.shopping.filter((entry) => !entry.checked);
    persist(); renderApp(); showToast('Η λίστα καθαρίστηκε.');
  } else if (action === 'reshop') {
    const before = reshopSource(state.shopping, state.pastLists || []);
    if (!before.source) return;
    const result = reshop(state);
    if (!result.added && before.source === 'last') { showToast('Όλα είναι ήδη στη λίστα.'); return; }
    undoable(t('Ξαναμπήκαν στη λίστα: {count}', { count: result.added }), () => { state.shopping = result.shopping; state.pastLists = result.pastLists; if (persist()) renderApp(); });
  } else if (action === 'suggest-add') {
    const query = document.querySelector('#shopping-form input[name="name"]')?.value || '';
    const pick = quickSuggestions(state, { query, limit: 8 })[Number(button.dataset.index)];
    if (!pick || pick.name !== button.dataset.name) { refreshSuggestChips(); return; }
    try {
      const row = createShoppingItem({ name: pick.name, quantity: pick.quantity, unit: pick.unit, itemId: pick.itemId });
      state.shopping.push({ ...row, ...(isProductType(pick.category) ? { category: pick.category } : {}), ...(pick.note ? { note: pick.note } : {}) });
    } catch (error) { showToast(error.message); return; }
    if (persist()) { renderApp(); showToast(t('Προστέθηκε: {name}', { name: pick.name })); document.querySelector('#shopping-form input[name="name"]')?.focus(); }
  } else if (action === 'note-edit') {
    noteEditId = id; noteDraft = null; renderApp();
    const input = document.querySelector('#row-note-input');
    if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
  } else if (action === 'note-cancel') { noteEditId = ''; noteDraft = null; renderApp();
  } else if (action === 'filter-category') {
    pantryCategory = button.dataset.category || 'Όλα';
    renderApp();
  } else if (action === 'clear-filters') {
    pantryCategory = 'Όλα'; pantryQuery = ''; pantryStatus = ''; renderApp();
  } else if (action === 'clear-pantry-status') { pantryStatus = ''; renderApp(); }
  else if (action === 'home-signin' || action === 'protect-signin') goToSignin();
  else if (action === 'protect-drive') driveConnect();
  else if (action === 'family-invite') openFamilyInvite();
  else if (action === 'invite-close') document.querySelector('#invite-dialog').close();
  else if (action === 'invite-copy') copyInviteLink();
  else if (action === 'invite-tip-dismiss') { writeKey(INVITE_DISMISS_KEY, '1'); renderApp(); }
  else if (action === 'tester-done') { writeKey(TESTER_KEY, '1'); renderApp(); }
  else if (action === 'protect-snooze') { writeKey(PROTECT_SNOOZE_KEY, String(snoozeUntilFrom())); renderApp(); }
  else if (action === 'sheet-signin') { pressFeedback(button); afterPaint(() => { closeProtectSheet(); goToSignin(); }); }
  else if (action === 'sheet-drive') { closeProtectSheet(); driveConnect(); }
  else if (action === 'sheet-later') closeProtectSheet();
  else if (action === 'home-signin-dismiss') { try { localStorage.setItem(SIGNIN_DISMISS_KEY, String(Date.now())); } catch {} renderApp(); }
  else if (action === 'ios-install-dismiss') { writeKey(IOS_INSTALL_DISMISS_KEY, '1'); iosInstallForceOnce = false; renderApp(); }
  else if (action === 'ios-install-reshow') {
    writeKey(IOS_INSTALL_DISMISS_KEY, null);
    iosInstallForceOnce = true;
    const sheet = document.querySelector('#menu-sheet');
    if (sheet?.open) sheet.close();
    if (activeView !== 'overview') navigate('overview');
    else renderApp();
    requestAnimationFrame(() => document.querySelector('#home-ios-install')?.scrollIntoView({ block: 'start', behavior: 'smooth' }));
  }
  else if (action === 'home-card') {
    // Each home count card opens the matching view: all products / only expiring / the open shopping list.
    const card = button.dataset.card;
    pantryCategory = 'Όλα'; pantryQuery = '';
    if (card === 'shopping') { navigate('shopping'); requestAnimationFrame(() => document.querySelector('.shopping-list')?.scrollIntoView({ block: 'start' })); return; }
    pantryStatus = card === 'expiring' ? 'expiring' : '';
    navigate('pantry');
  } else if (action === 'focus-shopping') {
    document.querySelector('#shopping-form input[name="name"]')?.focus();
  } else if (action === 'export-backup') downloadBackup();
  else if (action === 'export-expenses') openExpenseExport();
  else if (action === 'import-backup') backupFile.click();
  else if (action === 'drive-connect') driveConnect();
  else if (action === 'drive-backup') driveBackupNow();
  else if (action === 'drive-restore') driveRestore();
  else if (action === 'drive-disconnect') driveDisconnect();
  else if (action === 'load-demo') {
    const loadDemo = loadDemoData;
    if (state.items.length || state.shopping.length) showConfirm('Τα τωρινά δεδομένα θα αντικατασταθούν από δοκιμαστικά προϊόντα.', loadDemo, 'Φόρτωση παραδειγμάτων;');
    else loadDemo();
  } else if (action === 'clear-data') {
    showConfirm(`${t('Θα διαγραφούν όλα τα δεδομένα (απόθεμα, λίστες και έξοδα) από αυτή τη συσκευή.')}${syncStatus.user ? t(' Επειδή είσαι συνδεδεμένος, θα διαγραφούν και από τις συγχρονισμένες συσκευές.') : ''}${t(' Φρόντισε να έχεις αντίγραφο αν τα χρειάζεσαι.')}`, () => {
      state = { items: [], shopping: [], recurring: [], stores: [], purchases: [], waste: [], receipts: [], meals: [], bills: [], trips: [], prices: [], transport: [], transportRecurring: [], vehicles: [], extras: [], extraCategories: [], expenseCategories: [], productTypes: [], pastLists: [] }; persist(); renderApp(); showToast('Τα δεδομένα διαγράφηκαν.');
    }, 'Διαγραφή όλων των δεδομένων;');
  }
}

initDietUi({ getState: () => state, persist, rerender: () => renderApp(), toast: showToast, createShoppingItem, getWeek: () => planWeek });

document.addEventListener('pointerdown', (event) => {
  const el = event.target.closest?.('[data-action="quick"][data-quick="scan"], [data-action="scan-barcode"], [data-action="receipt-scan"], [data-action="bill-scan"], [data-quick="scan"]');
  if (el) warmScanner();
}, { passive: true });

document.addEventListener('click', (event) => {
  if (!event.target.closest?.('.emoji-picker, [data-action="emoji-pick-open"]')) closeEmojiPickers();
  const clearSearch = event.target.closest?.('[data-list-search-clear]');
  if (clearSearch) { const target = clearSearch.dataset.listSearchClear; listQueries[target] = ''; runListSearch(target); document.querySelector(`[data-list-search="${target}"]`)?.focus(); return; }
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) {
    event.preventDefault(); const view = viewButton.dataset.view;
    // Fast feedback first; close the menu and render after the next paint (INP).
    const fromMenu = viewButton.closest('#menu-sheet');
    const focusId = viewButton.dataset.focus; // e.g. «Άλλαξε τι φαίνεται στην αρχική» → Settings → «Αρχική οθόνη»
    pressFeedback(viewButton);
    afterPaint(() => {
      if (fromMenu) document.querySelector('#menu-sheet')?.close();
      navigate(view);
      if (focusId) requestAnimationFrame(() => { const el = document.getElementById(focusId); el?.scrollIntoView({ block: 'start' }); el?.querySelector('input, button')?.focus({ preventScroll: true }); });
    });
    return;
  }
  if (event.target.id === 'menu-sheet' || event.target.id === 'quick-sheet') { event.target.close(); return; }
  const button = event.target.closest('[data-action]');
  if (button && button.type !== 'checkbox') handleAction(button);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && document.querySelector('.emoji-picker:not([hidden])')) { event.preventDefault(); closeEmojiPickers(); return; }
  // Enter in the inline «＋ Νέα κατηγορία» adds the category instead of submitting the whole form.
  if (event.key === 'Enter' && (event.target.id === 'expcat-new-name' || event.target.id === 'expcat-new-emoji')) { event.preventDefault(); addExpCatInline(); }
  if (event.key === 'Escape' && event.target.closest?.('.expcat-new')) { event.preventDefault(); event.stopPropagation(); closeExpCatInline(); }
});
document.addEventListener('input', (event) => {
  if (event.target.dataset?.listSearch) { listQueries[event.target.dataset.listSearch] = event.target.value; runListSearch(event.target.dataset.listSearch); return; }
  if (event.target.id === 'ptype-name') { const e = document.querySelector('#ptype-emoji'); if (e) e.placeholder = suggestTypeEmoji(event.target.value) || PRODUCT_TYPE_DEFAULT_EMOJI; }
  if (event.target.id === 'extras-new-name' || (event.target.name === 'name' && event.target.form?.id === 'extras-cat-edit-form')) syncExtrasEmojiFromName(event.target);
  if (event.target.dataset?.emojiCustom) { const input = document.getElementById(event.target.dataset.emojiCustom); const emoji = cleanEmoji(event.target.value); if (emoji) setEmojiPreview(input, emoji, true); else if (input) { delete input.dataset.emojiManual; syncExtrasEmojiFromName(input.form?.elements?.name); } }
  if (event.target.id === 'bill-name' && !event.target.form.dataset.typeTouched) event.target.form.elements.type.value = guessBillType(event.target.value);
  if (event.target.id === 'manual-store') {
    if (!event.target.form.dataset.groupTouched && event.target.form.elements.category) event.target.form.elements.category.value = guessManualCategory(event.target.value) || 'Άλλο';
    applyExpCatMemory(event.target.form.elements.expenseCategory, receiptState.receipt?.issuerVat, event.target.value);
  }
  if ((event.target.id === 'bill-name' || event.target.name === 'type') && event.target.form?.id === 'bill-form' && !event.target.form.elements.billId.value && event.target.form.elements.type.value === 'rent') event.target.form.elements.period.value = '1';
  if (event.target.id === 'bill-name') rememberAutoPay(event.target.form);
  if (event.target.name === 'name' && event.target.form?.id === 'shopping-form') refreshSuggestChips();
  if (event.target.id === 'row-note-input') noteDraft = event.target.value;
});

document.addEventListener('change', (event) => {
  if (event.target.dataset?.homeGuide) { saveHome(homeIds(), event.target.checked); showToast('Η αρχική ενημερώθηκε.'); return; }
  if (event.target.dataset?.homeInsights) { saveHome(homeIds(), homeState().guide, event.target.checked, homeState().budget); showToast('Η αρχική ενημερώθηκε.'); return; }
  if (event.target.dataset?.homeBudget) { saveHome(homeIds(), homeState().guide, homeState().insights, event.target.checked); showToast('Η αρχική ενημερώθηκε.'); return; }
  if (event.target.dataset?.homeCalendar) { saveHome(homeIds(), homeState().guide, homeState().insights, homeState().budget, event.target.checked, homeState().today); showToast('Η αρχική ενημερώθηκε.'); return; }
  if (event.target.dataset?.homeToday) { saveHome(homeIds(), homeState().guide, homeState().insights, homeState().budget, homeState().calendar, event.target.checked); showToast('Η αρχική ενημερώθηκε.'); return; }
  if (event.target.id === 'receipt-export-month') {
    const b = periodBoundsForMonth(event.target.value);
    const form = event.target.form;
    if (b && form) {
      const today = localDateKey();
      form.elements.from.value = b.from;
      form.elements.to.value = b.to > today ? today : b.to;
    }
    return;
  }
  if (event.target.dataset?.homeId) { saveHome(toggleHome(homeIds(), event.target.dataset.homeId, event.target.checked)); showToast('Η αρχική ενημερώθηκε.'); return; }
  if (event.target.id === 'drive-auto') { try { localStorage.setItem(DRIVE_AUTO_KEY, event.target.checked ? '1' : '0'); } catch {} showToast(event.target.checked ? 'Το αυτόματο αντίγραφο ενεργοποιήθηκε.' : 'Το αυτόματο αντίγραφο σταμάτησε.'); return; }
  if (event.target.dataset?.whopaidKey !== undefined) { state.payers = setPayer(state.payers || [], event.target.dataset.whopaidKey, event.target.value); if (persist()) { openPanels.add('whopaid-list'); renderApp(); } return; }
  if (event.target.id === 'bill-autopay') event.target.form.dataset.autoPayTouched = '1';
  if (event.target.id === 'scan-file') { const file = event.target.files?.[0]; event.target.value = ''; handleScanFile(file); return; }
  if (event.target.id === 'true-black') { setTrueBlack(event.target.checked); document.querySelector('#true-black')?.focus(); return; }
  if (event.target.id === 'high-contrast') { setHighContrast(event.target.checked); renderApp(); document.querySelector('#high-contrast')?.focus(); return; }
  if (event.target.id === 'transport-type') { const fuel = event.target.value === 'fuel'; document.querySelector('#transport-fuel').hidden = !fuel; document.querySelector('#transport-ppl').hidden = !fuel; }
  if (event.target.id === 'bill-type') event.target.form.dataset.typeTouched = '1';
  if (event.target.id === 'manual-group') event.target.form.dataset.groupTouched = '1';
  if (event.target.id === 'cart-item-unit') updateCartQtyLabel();
  if (event.target.matches?.('select.expcat-select')) {
    if (event.target.value === '__new') openExpCatInline(event.target);
    else {
      event.target.dataset.prev = event.target.value;
      if (event.target.id === 'review-expcat' || event.target.id === 'manual-expcat') {
        const same = event.target.value === (event.target.dataset.suggested || '');
        event.target.dataset.userSet = same ? '' : '1';
        syncExpCatMemoryHint(event.target.form, same ? event.target.dataset.suggested : '');
      }
    }
    return;
  }
  if (event.target.id === 'receipt-detail-paid-cash') {
    saveReceiptPaidCash(event.target);
    return;
  }
  if (event.target.name === 'toSpending' && event.target.form?.id === 'receipt-review-form') {
    const box = event.target.form.querySelector('#receipt-review-expcat');
    if (box) box.hidden = !event.target.checked;
    return;
  }
  if (event.target.id === 'bills-history-filter') { billsHistory.filter = event.target.value; billsHistory.limit = 10; renderApp(); return; }
  if (event.target.id === 'cart-store') { const row = document.querySelector('#cart-new-store-row'); row.hidden = event.target.value !== '__new'; if (!row.hidden) document.querySelector('#cart-new-store').focus(); }
  if (event.target.classList?.contains('vm-mode')) {
    const current = activeStore();
    if (current) { const vm = { ...(current.vm || {}) }; if (event.target.value === 'auto') delete vm[event.target.dataset.prefix]; else vm[event.target.dataset.prefix] = event.target.value; state.stores = state.stores.map((store) => (store.id === current.id ? { ...store, vm, updatedAt: new Date().toISOString() } : store)); persist(); showToast(t('Αποθηκεύτηκε.')); }
    return;
  }
  if (event.target.matches?.('[data-bill-file]')) { importBillFile(event.target.files?.[0]); event.target.value = ''; return; }
  if (event.target.id === 'marketing-optin-settings') {
    const on = event.target.checked;
    syncAction(async () => { await sync.setMarketingOptIn(on); }, on ? t('Θα λαμβάνεις περιστασιακά νέα για τη Σπιτοθήκη.') : t('Σταμάτησες τα νέα για τη Σπιτοθήκη.'));
    return;
  }
  if (event.target.id === 'auto-list-toggle') { try { localStorage.setItem(AUTO_LIST_KEY, event.target.checked ? '1' : '0'); } catch {} showToast(event.target.checked ? 'Η αυτόματη λίστα ενεργοποιήθηκε.' : 'Η αυτόματη λίστα απενεργοποιήθηκε.'); if (event.target.checked) persist(); return; }
  if (event.target.id === 'receipt-stock-toggle') { setReceiptStockPrompt(event.target.checked); showToast(event.target.checked ? t('Θα ρωτάει για την αποθήκη μετά από κάθε απόδειξη.') : t('Δεν θα ρωτάει ξανά μετά από απόδειξη.')); return; }
  if (event.target.matches?.('[data-shelf-photo]')) { loadShelfPhoto(event.target.files?.[0]); event.target.value = ''; return; }
  if (event.target.id === 'cart-item-name') { refreshCartPriceChips(); return; }
  if (event.target.matches?.('[data-receipt-photo]')) { loadReceiptPhoto(event.target.files?.[0]); return; }
  if (event.target.classList?.contains('price-input')) {
    const row = state.shopping.find((entry) => entry.id === event.target.dataset.id);
    if (!row) return;
    const value = event.target.value.trim();
    state.purchases = (state.purchases || []).filter((p) => p.id !== `pur-${row.id}`);
    if (value !== '') {
      try { state.purchases.push(purchaseFor(row, value, { items: state.items, date: localDateKey(), storeId: activeStore()?.id || '' })); }
      catch (error) { showToast(error.message); return; }
    }
    persist();
    showToast(value === '' ? 'Η τιμή αφαιρέθηκε.' : t('Η τιμή αποθηκεύτηκε: {price}', { price: money(Number(value.replace(',', '.'))) }));
    return;
  }
  const checkbox = event.target.closest('[data-action="toggle-shopping"]');
  if (checkbox) handleAction(checkbox);
  if (event.target === backupFile && backupFile.files?.[0]) {
    const file = backupFile.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result;
      backupFile.value = '';
      importBackupText(text);
    };
    reader.onerror = () => showToast('Δεν ήταν δυνατή η ανάγνωση του αρχείου.');
    reader.readAsText(file);
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'notify-list') { saveNotifySettings({ listNotify: event.target.checked }); if (!event.target.checked) listNotices.cancel(); showToast(event.target.checked ? t('Οι ειδοποιήσεις κοινής λίστας ενεργοποιήθηκαν.') : t('Οι ειδοποιήσεις κοινής λίστας απενεργοποιήθηκαν.')); }
  if (event.target.id === 'notify-scan') { saveNotifySettings({ scanNudge: event.target.checked }); scheduleBackgroundSnapshot(); showToast(event.target.checked ? t('Η υπενθύμιση σκαναρίσματος ενεργοποιήθηκε.') : t('Η υπενθύμιση σκαναρίσματος απενεργοποιήθηκε.')); }
  if (event.target.id === 'notify-days') {
    const days = Math.round(Number(event.target.value));
    if (Number.isFinite(days) && days >= 0 && days <= 30) { saveNotifySettings({ days, lastNotified: '' }); scheduleBackgroundSnapshot(); }
  }
  if (event.target.closest?.('#receipt-edit-form')) updateReceiptEditSum();
  if (event.target.id === 'item-name') updateNameCounter();
  if (event.target.id === 'item-expiry') updateExpiryWarning();
  if (event.target.id === 'pantry-search') {
    const caret = event.target.selectionStart;
    pantryQuery = event.target.value;
    renderPantryList();
    const input = document.querySelector('#pantry-search');
    input?.focus(); input?.setSelectionRange(caret, caret);
  }
  if (event.target.id === 'guide-search') {
    const caret = event.target.selectionStart;
    guideQuery = event.target.value;
    guideFocus = '';
    renderApp();
    const input = document.querySelector('#guide-search');
    input?.focus(); input?.setSelectionRange(caret, caret);
  }
});

document.addEventListener('submit', (event) => {
  if (event.target.id === 'receipt-export-form') { submitReceiptExport(event); return; }
  if (event.target.id === 'receipt-edit-form') { event.preventDefault(); saveReceiptEdit(event.target); return; }
  if (event.target.id === 'ptype-form' || event.target.id === 'ptype-edit-form') { event.preventDefault(); savePtypeForm(event.target); return; }
  if (event.target.id === 'expcat-form' || event.target.id === 'expcat-edit-form') { event.preventDefault(); saveExpCatForm(event.target); return; }
  if (event.target.id === 'whopaid-form') { event.preventDefault(); openPanels.add('whopaid-settings'); saveWhoPaidForm(event.target); return; }
  if (event.target.id === 'bill-form') { event.preventDefault(); saveBillForm(event.target); return; }
  if (event.target.id === 'budget-form') { event.preventDefault(); saveBudgetForm(event.target); return; }
  if (event.target.id === 'epay-form') { event.preventDefault(); saveEpayForm(event.target); return; }
  if (event.target.id === 'chore-form') { event.preventDefault(); saveChoreForm(event.target); return; }
  if (event.target.id === 'calendar-form') { event.preventDefault(); saveCalendarForm(event.target); return; }
  if (event.target.id === 'transport-form') { event.preventDefault(); saveTransportForm(event.target); return; }
  if (event.target.id === 'extras-form') { event.preventDefault(); saveExtrasForm(event.target); return; }
  if (event.target.id === 'extras-new-form') { event.preventDefault(); saveExtrasNew(event.target); return; }
  if (event.target.id === 'extras-cat-edit-form') { event.preventDefault(); saveExtraCategory(event.target, true); return; }
  if (event.target.id === 'extras-price-form') {
    event.preventDefault();
    const f = event.target;
    try {
      let category = f.elements.category.value;
      const entry = createExtra({ category, amount: f.elements.amount.value, qty: 1, date: localDateKey() });
      const sug = EXTRA_SUGGESTIONS.find((x) => `suggest:${x.id}` === category);
      if (sug) {
        // A suggestion chip becomes a real button (fixed id, so synced devices don't duplicate it).
        const stored = (state.extraCategories || []).filter((c) => c.id !== sug.id);
        const existing = findExtraCategory(extraCats(), t(sug.name));
        if (existing) category = existing.id;
        else { state.extraCategories = [...stored, createExtraCategory({ id: sug.id, name: t(sug.name), emoji: sug.emoji }, stored)]; category = sug.id; }
      }
      addExtra({ ...entry, category }, true);
    }
    catch (err) { const e = document.querySelector('#extras-ask-error'); e.textContent = t(err.message); e.hidden = false; }
    return;
  }
  if (event.target.id === 'transport-recurring-form') {
    event.preventDefault();
    const f = event.target; const err = document.querySelector('#transport-recurring-error');
    const day = Math.min(28, Math.max(1, Number(f.elements.day.value) || 1));
    const today = localDateKey();
    const start = `${today.slice(0, 7)}-${String(day).padStart(2, '0')}`;
    try { state.transportRecurring = [...(state.transportRecurring || []), createTransportRecurring({ type: f.elements.type.value, amount: f.elements.amount.value, note: f.elements.note.value, day, start: start > today ? `${shiftMonth(today.slice(0, 7), 1)}-${String(day).padStart(2, '0')}` : start })]; }
    catch (e) { err.textContent = t(e.message); err.hidden = false; return; }
    runTransportRecurring(); if (persist()) { renderApp(); showToast('Το μηνιαίο πάγιο προστέθηκε.'); }
    return;
  }
  if (event.target.id === 'vehicle-form') {
    event.preventDefault();
    const name = event.target.elements.name.value.trim();
    if (!name) return;
    state.vehicles = [...(state.vehicles || []), { id: globalThis.crypto?.randomUUID ? crypto.randomUUID() : `veh-${Date.now()}`, name: name.slice(0, 40), updatedAt: new Date().toISOString() }];
    if (persist()) renderApp();
    return;
  }
  if (event.target.id === 'cart-item-form') { event.preventDefault(); saveCartItem(event.target); return; }
  if (event.target.id === 'cart-start-form') {
    event.preventDefault();
    const form = event.target;
    let store = (state.stores || []).find((entry) => entry.id === form.elements.store.value) || null;
    const typed = form.elements.storeName.value.trim();
    if (form.elements.store.value === '__new' && typed) {
      store = (state.stores || []).find((entry) => normalizeSearch(entry.name).trim() === normalizeSearch(typed).trim()) || null;
      if (!store) {
        try { store = createStore({ name: typed }); } catch (error) { showToast(t(error.message)); return; }
        state.stores = [...(state.stores || []), store];
        showToast(t('Το κατάστημα «{name}» αποθηκεύτηκε.', { name: store.name }));
      }
    }
    if (store) { try { localStorage.setItem(STORE_KEY, store.id); } catch {} }
    if (saveTrip(createTrip({ store, budget: form.elements.budget.value }))) renderApp();
    return;
  }
  if (event.target === itemForm) {
    event.preventDefault();
    const formData = new FormData(itemForm);
    const current = state.items.find((item) => item.id === String(formData.get('id') || ''));
    try {
      const item = createPantryItem({
        id: current?.id,
        createdAt: current?.createdAt,
        name: formData.get('name'), quantity: formData.get('quantity'), unit: formData.get('unit'),
        minimum: formData.get('minimum'), category: formData.get('category'), location: formData.get('location'), expiry: formData.get('expiry'),
        barcode: normalizeBarcode(formData.get('barcode'))
      });
      if (current) state.shopping = syncShoppingWithItem(state.shopping, current, item);
      state.items = current ? state.items.map((entry) => entry.id === current.id ? item : entry) : [item, ...state.items];
      if (persist()) { itemDialog.close(); renderApp(); showToast(current ? 'Οι αλλαγές αποθηκεύτηκαν.' : 'Το προϊόν προστέθηκε.'); }
    } catch (error) {
      const message = document.querySelector('#form-error');
      message.textContent = t(error.message || 'Έλεγξε τα στοιχεία και δοκίμασε ξανά.');
      message.hidden = false;
    }
  }

  if (event.target.id === 'sync-email-form') {
    event.preventDefault();
    const email = String(event.target.elements.email.value || '').trim();
    const password = String(event.target.elements.password.value || '');
    const mode = event.submitter?.value || 'signin';
    if (!email) { showToast('Γράψε το email σου.'); return; }
    if (mode === 'reset') { syncAction(() => sync.resetPassword(email), 'Σου στείλαμε email για νέο κωδικό.'); return; }
    if (password.length < 6) { showToast('Ο κωδικός θέλει τουλάχιστον 6 χαρακτήρες.'); return; }
    // v1.9.16: block disposable/temp emails on new account creation (not Google, not existing sign-in).
    if (mode === 'signup' && isDisposableEmail(email)) { showToast(DISPOSABLE_EMAIL_MSG); return; }
    // v1.9.18: marketing checkbox applies only to new accounts; sign-in must not overwrite stored consent.
    syncAction(() => mode === 'signup' ? sync.signUpWithEmail(email, password, { marketingOptIn: readMarketingCheckbox(event.target.ownerDocument) }) : sync.signInWithEmail(email, password));
    return;
  }
  if (event.target.id === 'account-delete-form') { // v1.9.4: typed word + a second confirm
    event.preventDefault();
    if (!syncStatus.user || !sync) { showToast('Συνδέσου πρώτα.'); return; }
    if (!confirmWordOk(event.target.elements.word.value)) { showToast('Γράψε ΔΙΑΓΡΑΦΗ για να συνεχίσεις.'); return; }
    showConfirm('Τελευταία ερώτηση: να διαγραφεί οριστικά ο λογαριασμός σου και τα δεδομένα σου; Δεν αναιρείται.', () => deleteAccountNow(), 'Διαγραφή λογαριασμού;');
    return;
  }
  if (event.target.id === 'sync-join-form') {
    event.preventDefault();
    const invite = String(event.target.elements.invite.value || '').trim();
    if (!invite) { showToast('Γράψε τον κωδικό πρόσκλησης.'); return; }
    syncAction(() => sync.joinHousehold(invite), 'Μπήκες στο κοινό νοικοκυριό.');
    return;
  }

  if (event.target.id === 'meal-text-form') {
    event.preventDefault();
    try { saveMeal(createMeal({ date: mealEdit.date, slot: mealEdit.slot, text: event.target.elements.text.value })); }
    catch (error) { showToast(error.message); }
    return;
  }
  if (event.target.id === 'meal-search-form') {
    event.preventDefault();
    const query = event.target.elements.q.value.trim();
    if (query) searchMeals(query);
    return;
  }
  if (event.target.id === 'receipt-link-form') {
    event.preventDefault();
    openReceiptFromText(event.target.elements.link.value);
    return;
  }
  if (event.target.id === 'receipt-stock-form') { event.preventDefault(); submitReceiptStock(event.target); return; }
  if (event.target.id === 'receipt-manual-form') { event.preventDefault(); if (receiptState.target === 'transport' && receiptState.receipt) { receiptToTransport(); return; } saveManualExpense(event.target); return; }
  if (event.target.id === 'receipt-review-form') {
    event.preventDefault();
    const form = event.target;
    // v1.5.4: opened from Μετακινήσεις (or a toll/fuel receipt) with only a total → it's a transport expense, not groceries.
    if (form.elements.mode.value === 'total' && (receiptState.target === 'transport' || ['tolls', 'fuel'].includes(receiptState.guess?.type))) { receiptToTransport(); return; }
    const button = form.querySelector('button[type="submit"]');
    if (button?.disabled) return;
    const label = button?.textContent;
    if (button) { button.disabled = true; button.setAttribute('aria-busy', 'true'); button.textContent = t('Αποθήκευση…'); }
    // Paint the feedback first, then do the heavy save + re-render (INP).
    afterPaint(() => { try { importReceipt(form); } finally { if (button?.isConnected) { button.disabled = false; button.removeAttribute('aria-busy'); button.textContent = label; } } });
    return;
  }
  if (event.target.id === 'proxy-form') {
    event.preventDefault();
    const value = event.target.elements.proxy.value.trim();
    if (value && !/^https:\/\/[^\s/]+/.test(value)) { showToast('Ο σύνδεσμος πρέπει να ξεκινά με https://'); return; }
    try { if (value) localStorage.setItem(PROXY_KEY, value.replace(/\/+$/, '')); else localStorage.removeItem(PROXY_KEY); } catch {}
    showToast(value ? 'Ο proxy αποθηκεύτηκε.' : 'Ο proxy αφαιρέθηκε.');
    renderApp();
    return;
  }

  if (event.target.id === 'store-form') {
    event.preventDefault();
    try {
      const store = createStore({ name: event.target.elements.name.value });
      state.stores = [...(state.stores || []), store];
      try { localStorage.setItem(STORE_KEY, store.id); } catch {}
      persist(); renderApp(); showToast(t('Το κατάστημα «{name}» προστέθηκε.', { name: store.name }));
    } catch (error) { showToast(error.message); }
    return;
  }
  if (event.target.id === 'waste-form') {
    event.preventDefault();
    const item = state.items.find((entry) => entry.id === event.target.elements.itemId.value);
    if (!item) return;
    try {
      const record = createWaste(item, { quantity: event.target.elements.quantity.value, reason: event.target.elements.reason.value }, localDateKey());
      state.waste = [...(state.waste || []), record];
      state.items = applyWaste(state.items, record);
      if (persist()) { document.querySelector('#waste-dialog').close(); renderApp(); showToast(t('Καταγράφηκε ως σπατάλη: {name}.', { name: item.name })); }
    } catch (error) { const message = document.querySelector('#waste-error'); message.textContent = t(error.message); message.hidden = false; }
    return;
  }

  if (event.target.id === 'recurring-form') {
    event.preventDefault();
    const formData = new FormData(event.target);
    try {
      const rule = createRecurring({ name: formData.get('name'), quantity: formData.get('quantity'), unit: formData.get('unit'), everyDays: formData.get('everyDays'), category: isProductType(String(formData.get('category') || '')) ? formData.get('category') : '' }, localDateKey());
      state.recurring = [...(state.recurring || []), rule];
      persist();
      showToast(t('Το «{name}» θα μπαίνει στη λίστα: {every}.', { name: rule.name, every: intervalLabel(rule.everyDays).toLocaleLowerCase(locale()) }));
      runRecurring(); runTransportRecurring(); renderApp();
    } catch (error) {
      const message = document.querySelector('#recurring-error');
      message.textContent = t(error.message || 'Έλεγξε τα στοιχεία.');
      message.hidden = false;
    }
    return;
  }

  if (event.target.id === 'row-note-form') {
    event.preventDefault();
    const rowId = event.target.dataset.id;
    const value = cleanNote(event.target.elements.note.value);
    noteEditId = ''; noteDraft = null;
    if (state.shopping.some((row) => row.id === rowId)) { state.shopping = setRowNote(state.shopping, rowId, value); if (persist()) showToast(value ? 'Η σημείωση αποθηκεύτηκε.' : 'Η σημείωση αφαιρέθηκε.'); }
    renderApp();
    return;
  }
  if (event.target.id === 'shopping-form') {
    event.preventDefault();
    const formData = new FormData(event.target);
    try {
      const category = String(formData.get('category') || '');
      const note = cleanNote(formData.get('note'));
      state.shopping.push({ ...createShoppingItem({ name: formData.get('name'), quantity: formData.get('quantity'), unit: formData.get('unit') }), ...(isProductType(category) ? { category } : {}), ...(note ? { note } : {}) });
      if (persist()) { renderApp(); showToast('Προστέθηκε στη λίστα αγορών.'); document.querySelector('#shopping-form input[name="name"]')?.focus(); }
      return;
    } catch (error) {
      const message = document.querySelector('#shopping-error');
      message.textContent = t(error.message || 'Έλεγξε τα στοιχεία.');
      message.hidden = false;
    }
  }
});

transportHistoryDialog().addEventListener('close', () => { if (history.state?.transportHistory) history.back(); });
window.addEventListener('popstate', () => { if (transportHistoryDialog().open && !history.state?.transportHistory) transportHistoryDialog().close(); });
extrasHistoryDialog().addEventListener('close', () => { if (history.state?.extrasHistory) history.back(); });
window.addEventListener('popstate', () => { if (extrasHistoryDialog().open && !history.state?.extrasHistory) extrasHistoryDialog().close(); });
document.querySelector('#scan-dialog').addEventListener('close', () => { releaseScanner(); });
itemForm.elements.barcode.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') { event.preventDefault(); fillFromBarcode(event.target.value); }
});

confirmDialog.addEventListener('close', () => {
  if (confirmDialog.returnValue === 'confirm' && confirmAction) confirmAction();
  confirmAction = null;
});

applyLanguage();
applyDisplayPrefs();
applyTheme();
window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', () => applyTheme());
window.addEventListener('hashchange', () => navigate(location.hash.slice(1)));

state.items = state.items.map((item) => ({ ...item, unit: normalizeUnit(item.unit) }));
state.shopping = state.shopping.map((item) => ({ ...item, unit: normalizeUnit(item.unit) }));
renderApp();
maybeArmAutoBackup();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  // updateViaCache 'none' + update() on load/return: a new version reaches the phone without reinstalling.
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => { reg.update().catch(() => {}); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); }); }).catch(() => {}));
  // New worker took over: reload once so the new code runs. If a dialog with unsaved work is open,
  // wait until it closes — otherwise the phone keeps running the old script and stats stay untagged.
  let swReloaded = false; const hadController = Boolean(navigator.serviceWorker.controller);
  const reloadWhenIdle = () => {
    if (swReloaded) return;
    if (document.querySelector('dialog[open]')) {
      document.addEventListener('close', () => reloadWhenIdle(), { once: true, capture: true });
      return;
    }
    swReloaded = true;
    location.reload();
  };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!hadController) return; reloadWhenIdle(); });
}

takeSharedFile();
takeSharedReceipt();
maybeOnboard();
if (!document.querySelector('#onboard-dialog')?.open) maybeWelcome();
// v1.9.61: once-per-version «Νέα έκδοση» banner for existing users only (new users: version saved silently).
setTimeout(() => { if (document.querySelector('#welcome-dialog')?.open || document.querySelector('#onboard-dialog')?.open) return; /* never on top of the welcome window; it shows on a later open */ try { showVersionNotice({ version: '1.9.64', existingUser: sourceHasData, lang: getLang() }); } catch { /* never block start-up */ } }, 1200);

function runDailyChecks() {
  if (runAutoList().changed) persist();
  runRecurring();
  runAutoPay();
  runTransportRecurring();
  checkExpiryNotifications();
  checkBudgetNotifications();
  checkCalendarNotifications();
}
runDailyChecks();
updateBackgroundCheck();
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { runDailyChecks(); pushFailedSig = ''; refreshPush(); } });
setTimeout(() => refreshPush().then(() => { if (activeView === 'settings') renderApp(); }), 3000);
// While the app stays open (e.g. a tablet in the kitchen), re-check every hour so a new day is noticed.
setInterval(runDailyChecks, 60 * 60 * 1000);

startSync();
initBackToTop();
renderQuickBar();
paintMappedIcons(document);
for (const id of ['#menu-sheet', '#quick-sheet']) { const d = document.querySelector(id); if (d) { new MutationObserver(updateQuickBarActive).observe(d, { attributes: true, attributeFilter: ['open'] }); d.addEventListener('close', updateQuickBarActive); } }
// Long-press on the bottom bar → its settings.
{ let pressTimer = null;
  const openBarSettings = () => { navigate('settings'); requestAnimationFrame(() => document.querySelector('#bar-card')?.scrollIntoView({ block: 'start' })); };
  const bar = document.querySelector('.quick-bar');
  bar?.addEventListener('contextmenu', (e) => { e.preventDefault(); openBarSettings(); });
  bar?.addEventListener('touchstart', () => { clearTimeout(pressTimer); pressTimer = setTimeout(() => { pressTimer = 'fired'; openBarSettings(); }, 650); }, { passive: true });
  ['touchend', 'touchmove', 'touchcancel'].forEach((ev) => bar?.addEventListener(ev, (e) => { if (pressTimer === 'fired' && ev === 'touchend') e.preventDefault(); if (pressTimer !== 'fired') clearTimeout(pressTimer); pressTimer = null; })); }
updateOfflineBar();
window.addEventListener('offline', () => { updateOfflineBar(); });
window.addEventListener('online', () => { updateOfflineBar(); if (loadQueue().length) setTimeout(processReceiptQueue, 1500); });
if (navigator.onLine !== false && loadQueue().length) setTimeout(processReceiptQueue, 2500);
