import { hijri } from './hijri.js';

// Prayer times calculated on the device (no server), with the classic
// astronomical formulas used by PrayTimes.org and the Aladhan API.

const rad = d => (d * Math.PI) / 180;
const deg = r => (r * 180) / Math.PI;
const sin = d => Math.sin(rad(d));
const cos = d => Math.cos(rad(d));
const tan = d => Math.tan(rad(d));
const asin = x => deg(Math.asin(x));
const acos = x => deg(Math.acos(x));
const atan2 = (y, x) => deg(Math.atan2(y, x));
const acot = x => deg(Math.atan(1 / x));
const fix = (a, b) => ((a % b) + b) % b;
const fixAngle = a => fix(a, 360);
const fixHour = h => fix(h, 24);

/**
 * Calculation methods, numbered like the Aladhan API.
 * fajr / isha / maghrib: sun angle below the horizon in degrees, or { min } minutes
 * after the previous time. `ramadanIsha` replaces isha minutes during Ramadan.
 * tune: minutes the authority adds to its published times.
 */
export const METHODS = {
    3: { name: 'Muslim World League', fajr: 18, isha: 17 },
    2: { name: 'ISNA (North America)', fajr: 15, isha: 15 },
    4: { name: 'Umm al-Qura, Makkah', fajr: 18.5, isha: { min: 90 }, ramadanIsha: { min: 120 } },
    5: { name: 'Egyptian General Authority', fajr: 19.5, isha: 17.5 },
    12: { name: 'UOIF (France)', fajr: 12, isha: 12 },
    19: { name: 'Algeria', fajr: 18, isha: 17 },
    21: { name: 'Morocco', fajr: 19, isha: 17, tune: { Dhuhr: 5, Maghrib: 5 } },
    18: { name: 'Tunisia', fajr: 18, isha: 18 },
    1: { name: 'Karachi', fajr: 18, isha: 18 },
    13: { name: 'Diyanet (Turkey)', fajr: 18, isha: 17, tune: { Sunrise: -7, Dhuhr: 5, Asr: 4, Maghrib: 7 } },
    8: { name: 'Gulf Region', fajr: 19.5, isha: { min: 90 } },
    9: { name: 'Kuwait', fajr: 18, isha: 17.5 },
    10: { name: 'Qatar', fajr: 18, isha: { min: 90 } },
    16: { name: 'Dubai', fajr: 18.2, isha: 18.2, tune: { Dhuhr: 3, Maghrib: 3 } },
    11: { name: 'Singapore (MUIS)', fajr: 20, isha: 18 },
    20: { name: 'Indonesia (KEMENAG)', fajr: 20, isha: 18 },
    15: { name: 'Moonsighting Committee', fajr: 18, isha: 18 },
    7: { name: 'Tehran', fajr: 17.7, isha: 14, maghrib: 4.5 }
};

// The usual authority for a country (ISO code); Muslim World League elsewhere.
const BY_COUNTRY = {
    SA: 4, YE: 4, AE: 16, KW: 9, QA: 10, BH: 8, OM: 8,
    EG: 5, SD: 5, LY: 5, SY: 5, LB: 5, JO: 5, PS: 5, IQ: 5,
    DZ: 19, MA: 21, TN: 18, FR: 12, TR: 13,
    PK: 1, IN: 1, BD: 1, AF: 1, US: 2, CA: 2,
    SG: 11, MY: 11, BN: 11, ID: 20, IR: 7
};

export function methodFor(country) {
    return BY_COUNTRY[country] ?? 3;
}

function julian(y, m, d) {
    if (m <= 2) {
        y -= 1;
        m += 12;
    }
    const A = Math.floor(y / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}

function sunPosition(jd) {
    const D = jd - 2451545.0;
    const g = fixAngle(357.529 + 0.98560028 * D);
    const q = fixAngle(280.459 + 0.98564736 * D);
    const L = fixAngle(q + 1.915 * sin(g) + 0.020 * sin(2 * g));
    const e = 23.439 - 0.00000036 * D;
    const RA = atan2(cos(e) * sin(L), cos(L)) / 15;
    return { declination: asin(sin(e) * sin(L)), equation: q / 15 - fixHour(RA) };
}

/** Hijri month (1–12) of a civil date, the months as announced (lib/hijri.js). */
const hijriMonth = (y, m, d) => hijri(new Date(Date.UTC(y, m - 1, d))).m;

/**
 * Prayer times for a civil date at a place.
 * Returns { Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha } as Date objects (exact instants).
 * asr: 1 = standard (Shafi'i, Maliki, Hanbali), 2 = Hanafi.
 */
export function prayerTimes({ y, m, d }, lat, lng, methodId = 3, asr = 1) {
    const method = METHODS[methodId] || METHODS[3];
    let isha = method.isha;
    if (method.ramadanIsha && hijriMonth(y, m, d) === 9) isha = method.ramadanIsha;
    const jDate = julian(y, m, d) - lng / (15 * 24);

    const midDay = t => fixHour(12 - sunPosition(jDate + t).equation);
    const sunAngleTime = (angle, t, ccw) => {
        const decl = sunPosition(jDate + t).declination;
        const T = acos((-sin(angle) - sin(decl) * sin(lat)) / (cos(decl) * cos(lat))) / 15;
        return midDay(t) + (ccw ? -T : T);
    };
    const asrTime = (factor, t) => {
        const decl = sunPosition(jDate + t).declination;
        return sunAngleTime(-acot(factor + tan(Math.abs(lat - decl))), t);
    };

    // One refinement pass from rough guesses (fraction of the day).
    const p = h => h / 24;
    const t = {
        fajr: sunAngleTime(method.fajr, p(5), true),
        sunrise: sunAngleTime(0.833, p(6), true),
        dhuhr: midDay(p(12)),
        asr: asrTime(asr, p(13)),
        sunset: sunAngleTime(0.833, p(18)),
        maghrib: typeof method.maghrib === 'number' ? sunAngleTime(method.maghrib, p(18)) : NaN,
        isha: typeof isha === 'number' ? sunAngleTime(isha, p(18)) : NaN
    };
    for (const k in t) t[k] -= lng / 15; // to UTC hours

    if (typeof method.maghrib !== 'number') t.maghrib = t.sunset + (method.maghrib?.min || 0) / 60;
    if (typeof isha !== 'number') t.isha = t.maghrib + isha.min / 60;

    // High latitudes: keep fajr/isha within a share of the night (angle-based rule).
    const night = fixHour(t.sunrise - t.sunset);
    const portion = angle => (angle / 60) * night;
    if (isNaN(t.fajr) || fixHour(t.sunrise - t.fajr) > portion(method.fajr)) t.fajr = t.sunrise - portion(method.fajr);
    if (typeof isha === 'number' && (isNaN(t.isha) || fixHour(t.isha - t.sunset) > portion(isha))) t.isha = t.sunset + portion(isha);
    if (typeof method.maghrib === 'number' && (isNaN(t.maghrib) || fixHour(t.maghrib - t.sunset) > portion(method.maghrib))) {
        t.maghrib = t.sunset + portion(method.maghrib);
    }

    const base = Date.UTC(y, m - 1, d);
    const tune = method.tune || {};
    const out = { Fajr: t.fajr, Sunrise: t.sunrise, Dhuhr: t.dhuhr, Asr: t.asr, Maghrib: t.maghrib, Isha: t.isha };
    for (const k in out) out[k] = new Date(base + (Math.round(out[k] * 60) + (tune[k] || 0)) * 60000);
    return out;
}

/** Today's civil date { y, m, d } in an IANA time zone. */
export function dateIn(zone, when = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(when);
    const v = k => Number(parts.find(x => x.type === k).value);
    return { y: v('year'), m: v('month'), d: v('day') };
}

/** "HH:MM" (24 h) of an instant in a time zone. */
export function clock(date, zone) {
    return new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(date);
}
