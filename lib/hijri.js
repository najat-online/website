import { store } from './store.js';
import { fetchJson } from './net.js';

// Hijri dates for every app. Months start as announced by the Hijri Calendar Committee of Saudi Arabia,
// asked from the AlAdhan API (calendarMethod=HJCoSA); a month not known yet falls back to the Umm al-Qura
// calculation of the browser. Answers are kept on the device ("bb.hijri.months": 'y-m' → { start: UTC ms of
// the 1st, len: 29 or 30, at }): a month that ended over a week ago is never asked again, others after 12
// hours. When an answer changes a date, a "bb-hijri" event on document makes every I18nElement redraw.
// Dates are UTC midnights; utcDay() turns a local moment (new Date()) into its day.
export const DAY = 86400000;
export const CAL = 'islamic-umalqura';
const API = 'https://api.aladhan.com/v1/hToGCalendar';
const fmtParts = new Intl.DateTimeFormat(`en-u-ca-${CAL}-nu-latn`, { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
const official = new Map(Object.entries(store.get('hijri.months', {})));
const loading = new Map();
let stamp = 0;

/** Changes each time announced months moved a date: a key for values worked out from Hijri dates. */
export const hijriStamp = () => stamp;

/** UTC midnight of the local day of a moment (default: now). */
export const utcDay = (date = new Date()) => new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));

/** Hijri {y, m, d} of a UTC-midnight Date by the Umm al-Qura calculation. */
export function computed(date) {
    const p = fmtParts.formatToParts(date);
    const v = t => parseInt(p.find(x => x.type === t).value, 10);
    return { y: v('year'), m: v('month'), d: v('day') };
}

export const neighbours = (y, m) => [m === 1 ? [y - 1, 12] : [y, m - 1], m === 12 ? [y + 1, 1] : [y, m + 1]];

/** Hijri {y, m, d} of a UTC-midnight Date: the announced months where known, else the calculation. */
export function hijri(date) {
    const t = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
    const h = computed(new Date(t));
    const [prev, next] = neighbours(h.y, h.m);
    for (const [y, m] of [prev, next, [h.y, h.m]]) {
        const o = official.get(`${y}-${m}`);
        if (o && t >= o.start && t < o.start + o.len * DAY) return { y, m, d: Math.round((t - o.start) / DAY) + 1 };
    }
    const own = official.get(`${h.y}-${h.m}`);
    if (!own) return h;
    // Before the announced 1st: the last days of the month before. After its last day: the next month.
    if (t < own.start) { const p = hijri(new Date(t - DAY)); return { ...p, d: p.d + 1 }; }
    return { y: next[0], m: next[1], d: Math.round((t - own.start) / DAY) - own.len + 1 };
}

/** Gregorian date (UTC midnight) of the 1st of a Hijri month. */
export function monthStart(y, m) {
    const o = official.get(`${y}-${m}`);
    if (o) return new Date(o.start);
    // Anchor on the 15th of a month before every jump: whole-month jumps of
    // 29.53 days from mid-month can never land across a month boundary.
    let d = utcDay();
    for (let i = 0; i < 40; i++) {
        d = new Date(d.getTime() - (hijri(d).d - 15) * DAY);
        const h = hijri(d);
        const diff = (y * 12 + m) - (h.y * 12 + h.m);
        if (diff === 0) return new Date(d.getTime() - (h.d - 1) * DAY);
        d = new Date(d.getTime() + Math.round(diff * 29.53) * DAY);
    }
    return utcDay();
}

/** Number of days of a Hijri month (29 or 30). */
export function monthLength(y, m) {
    const o = official.get(`${y}-${m}`);
    if (o) return o.len;
    const [, [ny, nm]] = neighbours(y, m);
    return Math.round((monthStart(ny, nm) - monthStart(y, m)) / DAY);
}

/** Gregorian date of a Hijri day, the day clamped to the month's length. */
export const fromHijri = (y, m, d) => new Date(monthStart(y, m).getTime() + (Math.min(d, monthLength(y, m)) - 1) * DAY);

/**
 * A Hijri date in words, e.g. formatHijri(this.locale(CAL), date, { day: 'numeric', month: 'long' }).
 * When the announced month differs from the calculation, a day of the same month is formatted by the
 * calculation and the announced day number and the real weekday are put back.
 */
export function formatHijri(locale, date, opts = { day: 'numeric', month: 'long', year: 'numeric' }) {
    const day0 = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
    const fmt = new Intl.DateTimeFormat(locale, { ...opts, timeZone: 'UTC' });
    const h = hijri(day0), c = computed(day0);
    if (h.y === c.y && h.m === c.m && h.d === c.d) return fmt.format(day0);
    let ref = day0;
    for (let k = -3; k <= 3; k++) {
        const d = new Date(day0.getTime() + k * DAY), x = computed(d);
        if (x.y === h.y && x.m === h.m) { ref = d; if (x.d === Math.min(h.d, 29)) break; }
    }
    const day = new Intl.NumberFormat(locale, { useGrouping: false }).format(h.d);
    const weekday = opts.weekday && new Intl.DateTimeFormat(locale, { weekday: opts.weekday, timeZone: 'UTC' }).format(day0);
    return fmt.formatToParts(ref).map(p => p.type === 'day' ? day : p.type === 'weekday' ? weekday : p.value).join('');
}

/** Ask the announced start and length of a Hijri month; resolves true when it changed what we knew. */
export function loadMonth(y, m) {
    const key = `${y}-${m}`, o = official.get(key);
    if (o && (o.start + (o.len + 7) * DAY < Date.now() || Date.now() - o.at < 12 * 3600000)) return Promise.resolve(false);
    if (!loading.has(key)) loading.set(key, fetchJson(`${API}/${m}/${y}?calendarMethod=HJCoSA`).then(res => {
        const days = res?.data || [];
        const greg = g => { const [d, mo, yr] = g.date.split('-').map(Number); return Date.UTC(yr, mo - 1, d); };
        if (!(days.length >= 29 && days.length <= 30) || +days[0].hijri.day !== 1 || days[0].hijri.month.number !== m || +days[0].hijri.year !== y) return false;
        const start = greg(days[0].gregorian), len = days.length;
        const changed = !o || o.start !== start || o.len !== len;
        official.set(key, { start, len, at: Date.now() });
        store.set('hijri.months', Object.fromEntries(official));
        return changed;
    }, () => false).finally(() => loading.delete(key)));
    return loading.get(key);
}

/** Ask a month and the months on either side; tells every app to redraw when a date changed. */
export async function loadAround(y, m) {
    const changed = (await Promise.all([[y, m], ...neighbours(y, m)].map(([a, b]) => loadMonth(a, b)))).some(Boolean);
    if (changed) { stamp++; document.dispatchEvent(new Event('bb-hijri')); }
    return changed;
}

/** Ask the months from last month to `n` months ahead (the countdowns and upcoming days look that far). */
export async function loadAhead(n = 12) {
    const now = hijri(utcDay());
    let [[y, m]] = neighbours(now.y, now.m);
    const months = [];
    for (let i = 0; i <= n + 1; i++) { months.push([y, m]); [, [y, m]] = neighbours(y, m); }
    const changed = (await Promise.all(months.map(([a, b]) => loadMonth(a, b)))).some(Boolean);
    if (changed) { stamp++; document.dispatchEvent(new Event('bb-hijri')); }
    return changed;
}

// Every page that shows a Hijri date asks once for the year ahead — after the page has loaded and gone quiet (the
// calculation stands in until then), so the requests never compete with the page's own files.
const idle = f => (window.requestIdleCallback || (g => setTimeout(g, 1500)))(f, { timeout: 8000 });
const later = () => setTimeout(() => idle(() => loadAhead()), 2500);
document.readyState === 'complete' ? later() : addEventListener('load', later, { once: true });
