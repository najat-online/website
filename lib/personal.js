import { store, dayKey } from './store.js';

// The reminders that come from the user's own lists, for «Now» (lib/now.js) and their pages: kept apart from the
// components so «Now» loads only these few lines.
//   /sijill-as-sadaqat/  "bb.sadaqa.log" = { items: [{ at: 'YYYY-MM-DD', … }], habit: null | 0–6 (weekday) | 7 (every day) }
//   /sijill-as-sila/     "bb.sila" = [{ every: days, last: 'YYYY-MM-DD' | null, … }]
export const SADAQA_KEY = 'sadaqa.log';
export const SILA_KEY = 'sila';

const parse = k => new Date(`${k}T12:00:00`);
/** The Saturday that starts the week of day key k (the site's weeks run Saturday to Friday). */
export const weekOf = k => { const d = parse(k); d.setDate(d.getDate() - ((d.getDay() + 1) % 7)); return dayKey(d); };

/** On the user's sadaqa day, nothing given yet this week (or today, for every day). */
export function sadaqaReminder(now = new Date()) {
    const s = store.get(SADAQA_KEY, null);
    if (!s || s.habit == null) return false;
    const today = dayKey(now), items = s.items || [];
    if (s.habit === 7) return !items.some(i => i.at === today);
    return now.getDay() === s.habit && !items.some(i => weekOf(i.at) === weekOf(today));
}

export const daysSince = k => Math.round((parse(dayKey()) - parse(k)) / 86400000);
/** Days until a relative's turn (0 or less: now; never contacted: now). */
export const silaWait = p => (p.last ? p.every - daysSince(p.last) : 0);
/** How many relatives are waiting to hear from the user. */
export const silaWaiting = () => store.get(SILA_KEY, []).filter(p => silaWait(p) <= 0).length;
