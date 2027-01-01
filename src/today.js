// «Σήμερα» home view: pure, offline summary of what matters today.
// Zero network or Firestore calls — reads only local state.
import { normalizeSearch } from './domain.js';

function utcDay(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return null;
  const [y, m, d] = value.split('-').map(Number);
  const time = Date.UTC(y, m - 1, d);
  const check = new Date(time);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) return null;
  return time;
}

function daysUntilExpiry(expiry, today) {
  const due = utcDay(expiry);
  const base = utcDay(today);
  if (due === null || base === null) return null;
  return Math.round((due - base) / 86_400_000);
}
import { billsDue } from './bills.js';
import { monthToDateWindows, periodTotals } from './month-insights.js';

export const TODAY_EXPIRY_DAYS = 3;

const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

export function todaySummary(state = {}, today) {
  const items = state.items || [];
  const shopping = state.shopping || [];
  const billsList = state.bills || [];

  // 1. Items expiring within TODAY_EXPIRY_DAYS (default 3) or already expired
  const expired = [];
  const expiringSoon = [];
  for (const item of items) {
    const days = daysUntilExpiry(item.expiry, today);
    if (days === null) continue;
    if (days < 0) expired.push({ ...item, days });
    else if (days <= TODAY_EXPIRY_DAYS) expiringSoon.push({ ...item, days });
  }
  expired.sort((a, b) => a.days - b.days);
  expiringSoon.sort((a, b) => a.days - b.days);
  const expiryCount = expired.length + expiringSoon.length;
  const nextExpiry = expired[0] || expiringSoon[0] || null;

  // 2. Bills due soon or overdue
  const due = billsDue(billsList, today);
  const overdueBills = due.filter((b) => b.overdue);
  const soonBills = due.filter((b) => !b.overdue);
  const billsTotal = round2(due.reduce((sum, b) => sum + (Number(b.amount) || 0), 0));

  // 3. Low / missing in pantry or pending on shopping list (deduplicated by normalized name)
  const shoppingPending = shopping.filter((row) => !row.checked);
  const lowPantry = items.filter((item) => {
    const qty = Number(item.quantity) || 0;
    const min = Number(item.minimum) || 0;
    return qty <= 0 || (min > 0 && qty <= min);
  });
  const neededKeys = new Set();
  for (const row of shoppingPending) neededKeys.add(normalizeSearch(row.name).trim());
  for (const item of lowPantry) neededKeys.add(normalizeSearch(item.name).trim());
  neededKeys.delete('');
  const stockCount = neededKeys.size || (shoppingPending.length + lowPantry.length);
  const stockTarget = shoppingPending.length > 0 ? 'shopping' : lowPantry.length > 0 ? 'inventory' : 'shopping';

  // 4. This month's spending so far vs last month same day-span
  const win = monthToDateWindows(today);
  const currentTotal = win ? round2(periodTotals(state, win.current.from, win.current.to).total) : 0;
  const previousTotal = win ? round2(periodTotals(state, win.previous.from, win.previous.to).total) : 0;
  const hasPrevious = previousTotal > 0;
  const diffPct = hasPrevious ? Math.round(((currentTotal - previousTotal) / previousTotal) * 100) : null;

  const allClear = expiryCount === 0 && due.length === 0 && stockCount === 0;

  return {
    today,
    allClear,
    expiry: {
      expired: expired.length,
      soon: expiringSoon.length,
      count: expiryCount,
      urgent: expiryCount > 0,
      hasExpired: expired.length > 0,
      nextName: nextExpiry?.name || ''
    },
    bills: {
      overdue: overdueBills.length,
      soon: soonBills.length,
      count: due.length,
      totalAmount: billsTotal,
      urgent: due.length > 0,
      hasOverdue: overdueBills.length > 0,
      nextName: due[0]?.name || ''
    },
    stock: {
      shoppingCount: shoppingPending.length,
      lowCount: lowPantry.length,
      count: stockCount,
      urgent: stockCount > 0,
      target: stockTarget
    },
    spending: {
      currentTotal,
      previousTotal,
      hasPrevious,
      diffPct
    }
  };
}
