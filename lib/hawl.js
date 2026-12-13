import { store } from './store.js';
import { hijri, fromHijri, utcDay, DAY } from './hijri.js';

// The zakat year (الحول): the user gives the day their wealth reached the nisab; every Hijri year after it, on the same
// Hijri day, zakat is due on what they own then. Kept on this device: "bb.zakat.hawl" = { start: 'YYYY-MM-DD',
// paid: ['YYYY-MM-DD', …] } (the due days already paid). Used by /hawl-az-zakat/ and by «Now» (lib/now.js).
export const HAWL_KEY = 'zakat.hawl';
export const iso = d => d.toISOString().slice(0, 10);

/**
 * Where the year stands today, or null with no start: { start, h0, from, next, daysLeft, part, owed, dueToday }.
 * `from` and `next` are the current year's first and last day (UTC dates), `part` how far through it (0–1),
 * `owed` the due day of a past year not marked paid, `dueToday` true when today is the due day and it is not paid.
 */
export function hawlState(h = store.get(HAWL_KEY, null), today = utcDay()) {
    if (!h?.start) return null;
    const start = new Date(`${h.start}T00:00:00Z`), h0 = hijri(start), paid = h.paid || [];
    const dueOf = k => (k === 0 ? start : fromHijri(h0.y + k, h0.m, h0.d));
    let k = 1;
    while (dueOf(k) < today && k < 200) k++;
    const next = dueOf(k), from = dueOf(k - 1);
    // The latest past due day that was not paid (one year late at most is shown; older ones are the user's to settle).
    const owed = k > 1 && !paid.includes(iso(dueOf(k - 1))) ? dueOf(k - 1) : null;
    const daysLeft = Math.round((next - today) / DAY);
    return { start, h0, from, next, daysLeft, part: Math.min(1, Math.max(0, (today - from) / (next - from))), owed,
        dueToday: daysLeft === 0 && !paid.includes(iso(next)), years: k - 1 };
}

/** True when zakat is due now (today, or a past year not marked paid): «Now» shows it. */
export const zakatDue = () => { const s = hawlState(); return !!s && (s.dueToday || !!s.owed); };
