import test from 'node:test';
import assert from 'node:assert/strict';
import { todaySummary, TODAY_EXPIRY_DAYS } from '../src/today.js';
import { parseHomeState, serializeHome, isDefaultHomeState, DEFAULT_HOME } from '../src/home-actions.js';

test('todaySummary: empty state is allClear with zero counts', () => {
  const s = todaySummary({ items: [], shopping: [], bills: [], purchases: [] }, '2027-01-10');
  assert.equal(TODAY_EXPIRY_DAYS, 3);
  assert.equal(s.allClear, true);
  assert.equal(s.expiry.count, 0);
  assert.equal(s.bills.count, 0);
  assert.equal(s.stock.count, 0);
  assert.equal(s.spending.currentTotal, 0);
  assert.equal(s.spending.hasPrevious, false);
  assert.equal(s.spending.diffPct, null);
});

test('todaySummary: counts expired + expiring in next 3 days, excludes 4+ days out', () => {
  const s = todaySummary({
    items: [
      { id: '1', name: 'Γάλα', quantity: 1, expiry: '2027-01-08' }, // expired (-2d)
      { id: '2', name: 'Γιαούρτι', quantity: 2, expiry: '2027-01-10' }, // today (0d)
      { id: '3', name: 'Τυρί', quantity: 1, expiry: '2027-01-13' }, // +3d (included)
      { id: '4', name: 'Μακαρόνια', quantity: 1, expiry: '2027-01-14' }, // +4d (excluded)
      { id: '5', name: 'Αλάτι', quantity: 1, expiry: '' }, // no expiry
    ],
    shopping: [],
    bills: [],
  }, '2027-01-10');
  assert.equal(s.expiry.expired, 1);
  assert.equal(s.expiry.soon, 2);
  assert.equal(s.expiry.count, 3);
  assert.equal(s.expiry.hasExpired, true);
  assert.equal(s.expiry.nextName, 'Γάλα');
  assert.equal(s.allClear, false);
});

test('todaySummary: counts overdue and due-soon bills with total amount', () => {
  const s = todaySummary({
    items: [],
    shopping: [],
    bills: [
      { id: 'b1', name: 'ΔΕΗ', amount: 85.5, due: '2027-01-08', paid: false, remind: 3 }, // overdue
      { id: 'b2', name: 'ΕΥΔΑΠ', amount: 24.0, due: '2027-01-12', paid: false, remind: 3 }, // due soon
      { id: 'b3', name: 'Internet', amount: 30.0, due: '2027-01-25', paid: false, remind: 3 }, // later
      { id: 'b4', name: 'Πληρωμένος', amount: 50.0, due: '2027-01-05', paid: true, remind: 3 }, // paid
    ],
  }, '2027-01-10');
  assert.equal(s.bills.overdue, 1);
  assert.equal(s.bills.soon, 1);
  assert.equal(s.bills.count, 2);
  assert.equal(s.bills.totalAmount, 109.5);
  assert.equal(s.bills.hasOverdue, true);
  assert.equal(s.allClear, false);
});

test('todaySummary: deduplicates low pantry items already on shopping list', () => {
  const s = todaySummary({
    items: [
      { id: 'i1', name: 'Γάλα', quantity: 0, minimum: 1 }, // low AND on list
      { id: 'i2', name: 'Καφές', quantity: 1, minimum: 1 }, // low only
      { id: 'i3', name: 'Ρύζι', quantity: 3, minimum: 1 }, // ok
    ],
    shopping: [
      { id: 's1', name: 'γάλα', checked: false },
      { id: 's2', name: 'Ψωμί', checked: false },
      { id: 's3', name: 'Νερό', checked: true }, // bought
    ],
  }, '2027-01-10');
  assert.equal(s.stock.shoppingCount, 2);
  assert.equal(s.stock.lowCount, 2);
  assert.equal(s.stock.count, 3); // γάλα + καφές + ψωμί
  assert.equal(s.stock.target, 'shopping');
});

test('todaySummary: compares month-to-date spending vs last month same day-span', () => {
  const s = todaySummary({
    purchases: [
      { id: 'p1', name: 'Σούπερ', price: 120, date: '2027-01-05' },
      { id: 'p2', name: 'Σούπερ', price: 100, date: '2026-12-06' },
      { id: 'p3', name: 'Αργότερα Δεκ', price: 500, date: '2026-12-25' }, // outside 1..10 window
    ],
  }, '2027-01-10');
  assert.equal(s.spending.currentTotal, 120);
  assert.equal(s.spending.previousTotal, 100);
  assert.equal(s.spending.hasPrevious, true);
  assert.equal(s.spending.diffPct, 20);
});

test('home-actions: today card defaults to true and can be disabled to keep old home', () => {
  assert.equal(parseHomeState(null).today, true);
  assert.equal(parseHomeState(JSON.stringify({ ids: DEFAULT_HOME })).today, true);
  const raw = serializeHome({ ids: DEFAULT_HOME, guide: true, insights: true, budget: true, calendar: true, today: false });
  assert.ok(raw);
  const parsed = parseHomeState(raw);
  assert.equal(parsed.today, false);
  assert.equal(isDefaultHomeState(parsed), false);
  assert.equal(serializeHome({ ids: DEFAULT_HOME, guide: true, insights: true, budget: true, calendar: true, today: true }), null);
});
