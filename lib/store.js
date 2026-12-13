// Small, failure-safe wrapper around localStorage (private mode can throw).
const PREFIX = 'bb.';

export const store = {
    get(key, fallback = null) {
        try {
            const raw = localStorage.getItem(PREFIX + key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch {
            return fallback;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(PREFIX + key, JSON.stringify(value));
        } catch {
            /* storage unavailable */
        }
    },
    remove(key) {
        try {
            localStorage.removeItem(PREFIX + key);
        } catch {
            /* storage unavailable */
        }
    }
};

/**
 * Remember where the reader stopped in an app so the home page can offer
 * "continue reading". `label` is {ar, en, fr} or a plain string.
 */
export function saveProgress(app, label, url = location.pathname + location.search) {
    const all = store.get('progress', {});
    all[app] = { url, label, at: Date.now() };
    store.set('progress', all);
    if (!ownCount.has(app)) logActivity(app, 1, { key: `${url}|${JSON.stringify(label)}`, label, url });
}

/*
 * Activity history, kept on this device for the profile page (/profile/):
 * - "bb.activity": how much was done in each app per local day ({ quran: { "2026-10-25": 12 } });
 * - "bb.activity.log": what was done, newest first. Steps in the same app less than 30 minutes
 *   apart are one session ({ app, first, label, url, n, start, at }: from `first` to `label`).
 * By default every new position an app saves counts once (a verse, a page, a hadith…); an app
 * with a better measure (tasbih: each tap) calls countOwnActivity() and logs it itself.
 */
const ownCount = new Set();
const KEEP_DAYS = 400;
const KEEP_SESSIONS = 300;
const SESSION_GAP = 30 * 60000;

/*
 * Backup: everything stays on this device, so the profile saves it to a file (/profile/#data). "bb.backup.at" is when
 * that was last done; backupDue() is true when the apps hold the user's own records (trackers, plans, lists) and the
 * last file is older than BACKUP_DAYS, or was never made. The settings sheet and the profile then suggest it.
 */
const BACKUP_DAYS = 30;
const OWN_DATA = ['tracker', 'khatma', 'hifz.review', 'hifzplan', 'duas.mine', 'siyam.track', 'arbain.state', 'shukr.journal', 'sadaqa.log', 'sila', 'zakat.hawl', 'path', 'harvest.goals', 'qada', 'dayn', 'quran.notes', 'khatma.group', 'hajj.check', 'day.plan'];
export const markBackup = () => store.set('backup.at', Date.now());
export function backupInfo() {
    const at = store.get('backup.at', 0);
    const days = at ? Math.floor((Date.now() - at) / 86400000) : null;
    const has = OWN_DATA.some(k => { const v = store.get(k, null); return v && (typeof v !== 'object' || Object.keys(v).length); });
    return { at, days, due: has && (days === null || days >= BACKUP_DAYS) };
}

export const dayKey = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function countOwnActivity(app) {
    ownCount.add(app);
}

/**
 * Add n to today's count for an app and to its current session. `label` ({ar, en, fr} or a string)
 * says what was done; with `key`, the same position is only counted once a day.
 */
export function logActivity(app, n = 1, { key = null, label = null, url = location.pathname + location.search } = {}) {
    if (!(n > 0)) return;
    const today = dayKey();
    if (key) {
        const last = store.get('activity.last', {});
        if (last[app] === `${today}|${key}`) return;
        last[app] = `${today}|${key}`;
        store.set('activity.last', last);
    }
    const all = store.get('activity', {});
    const days = all[app] || {};
    days[today] = (days[today] || 0) + n;
    const oldest = new Date();
    oldest.setDate(oldest.getDate() - KEEP_DAYS);
    const cut = dayKey(oldest);
    for (const d of Object.keys(days)) if (d < cut) delete days[d];
    all[app] = days;
    store.set('activity', all);

    const now = Date.now();
    const log = store.get('activity.log', []);
    const cur = log[0];
    if (cur && cur.app === app && now - cur.at < SESSION_GAP && dayKey(new Date(cur.at)) === today) {
        cur.n += n;
        cur.at = now;
        cur.url = url;
        if (label != null) cur.label = label;
    } else {
        log.unshift({ app, first: label, label, url, n, start: now, at: now });
        log.length = Math.min(log.length, KEEP_SESSIONS);
    }
    store.set('activity.log', log);
    window.dispatchEvent(new CustomEvent('bb-activity', { detail: { app } }));
}

/** Per-day counts for one app, or summed over every app when `app` is empty. */
export function getActivity(app = '') {
    const all = store.get('activity', {});
    if (app) return all[app] || {};
    const sum = {};
    for (const days of Object.values(all)) for (const [d, n] of Object.entries(days)) sum[d] = (sum[d] || 0) + n;
    return sum;
}

/** Per-day counts of every app: { app: { day: n } }. */
export const getAllActivity = () => store.get('activity', {});

/** Sessions, newest first. */
export const getActivityLog = () => store.get('activity.log', []);

/** Forget the activity history (not the apps' own data). */
export function clearActivity() {
    for (const k of ['activity', 'activity.last', 'activity.log']) store.remove(k);
    window.dispatchEvent(new CustomEvent('bb-activity', { detail: { app: '' } }));
}

export function getProgress() {
    const all = store.get('progress', {});
    return Object.entries(all)
        .map(([app, v]) => ({ app, ...v }))
        .sort((a, b) => b.at - a.at);
}

/** Replace query params without adding a history entry. */
export function setQuery(params) {
    const q = new URLSearchParams(location.search);
    for (const [k, v] of Object.entries(params)) {
        if (v === null || v === undefined || v === '') q.delete(k);
        else q.set(k, v);
    }
    const s = q.toString();
    history.replaceState(history.state, '', location.pathname + (s ? `?${s}` : '') + location.hash);
}

export function getQuery(key) {
    return new URLSearchParams(location.search).get(key);
}
