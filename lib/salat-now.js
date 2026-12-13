import { store } from './store.js';
import { savedLocation } from './geo.js';
import { methodFor, prayerTimes } from './praytimes.js';

// The prayer of this moment: whatever the hour, the prayer that fits it — the obligatory one and its Sunnah
// (the rawatib), the Duha, the Witr, the night prayer — or, in the times when no voluntary prayer is prayed,
// what to do instead. Used by «Now» on the home page and by /muqtarahat/, so opening the app always shows a
// reminder of what to pray now. Times come from the prayer times cached by /mawaqit-as-salat/ today; without
// them, usual hours stand in (and the card says so with `estimated`).
const t3 = (en, ar, fr) => ({ en, ar, fr });

export const SALAT_NOW = {
    fajrSoon: { app: 'fajr', icon: 'counter_2', label: t3('Fajr is near: pray its two rakʿas of Sunnah first', 'اقترب الفجر: صلِّ ركعتي سنّته أولًا', 'Le Fajr approche : priez d’abord ses deux rakʿas de Sunna'),
        note: t3('“The two rakʿas of Fajr are better than this world and all it holds.” (Muslim 725)', '«رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا» (مسلم ٧٢٥)', '« Les deux rakʿas du Fajr valent mieux que ce monde et ce qu’il contient. » (Mouslim 725)') },
    fajr: { app: 'fajr', icon: 'wb_twilight', label: t3('Fajr time: two rakʿas of Sunnah, then the prayer', 'وقت الفجر: ركعتا السنة ثم الفريضة', 'L’heure du Fajr : deux rakʿas de Sunna, puis la prière'),
        note: t3('Then the morning adhkar until sunrise.', 'ثم أذكار الصباح حتى الشروق.', 'Puis les adhkar du matin jusqu’au lever du soleil.') },
    sunrise: { app: 'sabah', icon: 'wb_sunny', label: t3('Sunrise: no voluntary prayer now — your morning adhkar', 'الشروق: لا نافلة الآن — أذكار الصباح', 'Le lever du soleil : pas de prière surérogatoire — vos adhkar du matin'),
        note: t3('No prayer after Fajr until the sun has risen. (Bukhari 586)', 'لا صلاة بعد الفجر حتى ترتفع الشمس. (البخاري ٥٨٦)', 'Pas de prière après le Fajr jusqu’à ce que le soleil se lève. (Boukhari 586)') },
    duha: { app: 'duha', icon: 'light_mode', label: t3('Duha time: two rakʿas or more', 'وقت الضحى: ركعتان فأكثر', 'L’heure du Douha : deux rakʿas ou plus'),
        note: t3('Its best time is when the sun is hot. (Muslim 748)', 'أفضل وقتها حين ترمض الفصال. (مسلم ٧٤٨)', 'Son meilleur moment est quand le soleil chauffe. (Mouslim 748)') },
    dhuhrSoon: { app: 'rawatib', icon: 'counter_4', label: t3('Before Dhuhr: four rakʿas of Sunnah', 'قبل الظهر: أربع ركعات سنّة', 'Avant le Dhouhr : quatre rakʿas de Sunna'),
        note: t3('He never left the four before Dhuhr. (Bukhari 1182)', 'كان لا يدع أربعًا قبل الظهر. (البخاري ١١٨٢)', 'Il ne délaissait jamais les quatre avant le Dhouhr. (Boukhari 1182)') },
    dhuhr: { app: 'dhuhr', icon: 'sunny', label: t3('Dhuhr time: four before, the prayer, two after', 'وقت الظهر: أربع قبلها، والفريضة، وركعتان بعدها', 'L’heure du Dhouhr : quatre avant, la prière, deux après'),
        note: t3('The rawatib: ten rakʿas a day he kept to. (Bukhari 1180)', 'الرواتب: عشر ركعات كان يحافظ عليها. (البخاري ١١٨٠)', 'Les rawatib : dix rakʿas par jour qu’il gardait. (Boukhari 1180)') },
    asrSoon: { app: 'asr', icon: 'counter_4', label: t3('Before ʿAsr: four rakʿas', 'قبل العصر: أربع ركعات', 'Avant le ʿAsr : quatre rakʿas'),
        note: t3('“May Allah have mercy on one who prays four before ʿAsr.” (Abu Dawud 1271)', '«رَحِمَ اللَّهُ امْرَأً صَلَّى قَبْلَ الْعَصْرِ أَرْبَعًا» (أبو داود ١٢٧١)', '« Qu’Allah fasse miséricorde à celui qui prie quatre avant le ʿAsr. » (Abou Daoud 1271)') },
    asr: { app: 'asr', icon: 'partly_cloudy_day', label: t3('ʿAsr time: pray it on time, then the evening adhkar', 'وقت العصر: صلِّها في وقتها، ثم أذكار المساء', 'L’heure du ʿAsr : priez-le à l’heure, puis les adhkar du soir'),
        note: t3('No voluntary prayer after ʿAsr until sunset. (Bukhari 586)', 'لا صلاة بعد العصر حتى تغرب الشمس. (البخاري ٥٨٦)', 'Pas de prière surérogatoire après le ʿAsr jusqu’au coucher du soleil. (Boukhari 586)') },
    maghrib: { app: 'maghrib', icon: 'nightlight', label: t3('Maghrib time: the prayer, then two rakʿas after it', 'وقت المغرب: الفريضة ثم ركعتان بعدها', 'L’heure du Maghrib : la prière, puis deux rakʿas après'),
        note: t3('The rawatib. (Bukhari 1180)', 'من الرواتب. (البخاري ١١٨٠)', 'Les rawatib. (Boukhari 1180)') },
    isha: { app: 'isha', icon: 'star', label: t3('ʿIsha time: the prayer, two after it, and the Witr', 'وقت العشاء: الفريضة وركعتان بعدها والوتر', 'L’heure du ʿIsha : la prière, deux après, et le Witr'),
        note: t3('“Make Witr the last of your prayer at night.” (Bukhari 998)', '«اجْعَلُوا آخِرَ صَلَاتِكُمْ بِاللَّيْلِ وِتْرًا» (البخاري ٩٩٨)', '« Faites du Witr la dernière de vos prières de la nuit. » (Boukhari 998)') },
    night: { app: 'witr', icon: 'counter_1', label: t3('Before you sleep: the Witr, if you have not prayed it', 'قبل النوم: الوتر إن لم تصلِّه', 'Avant de dormir : le Witr, si vous ne l’avez pas prié'),
        note: t3('Or pray it in the last third, if you trust yourself to wake. (Muslim 755)', 'أو في الثلث الأخير إن وثقت بالقيام. (مسلم ٧٥٥)', 'Ou dans le dernier tiers, si vous êtes sûr de vous réveiller. (Mouslim 755)') },
    qiyam: { app: 'qiyam', icon: 'nights_stay', label: t3('The last third of the night: stand in prayer', 'الثلث الأخير من الليل: قم فصلِّ', 'Le dernier tiers de la nuit : levez-vous pour prier'),
        note: t3('“Our Lord descends every night… Who calls on Me, that I may answer him?” (Bukhari 1145)', '«يَنْزِلُ رَبُّنَا… مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ؟» (البخاري ١١٤٥)', '« Notre Seigneur descend chaque nuit… Qui M’invoque, que Je l’exauce ? » (Boukhari 1145)') }
};

const PATHS = { qiyam: '/qiyam-al-layl/#tahajjud', duha: '/salat-ad-duha/', rawatib: '/as-sunan-ar-rawatib/', sabah: '/adhkar-as-sabah/' };

/** The prayer times of today (hours as decimals), from the cache of /mawaqit-as-salat/, or usual hours. */
/**
 * Today's prayer hours on this device's clock: { known, guessed, fajr, sunrise, dhuhr, asr, maghrib, isha } (hours).
 * In order: the times the prayer times page kept today; else worked out for the city saved there; else for the
 * largest city of the device's time zone (looked up once, then kept: "bb.geo.guess"); else usual hours, while that
 * lookup runs (a "bb-prayer-hours" event says when it is done, for the pages to redraw).
 */
export function prayerHours(now = new Date()) {
    const cache = store.get('prayer.cache');
    const timings = cache && cache.day === now.toDateString() ? cache.timings : null;
    if (timings) {
        const at = (name, fallback) => {
            const [h, m] = String(timings[name] || '').split(':').map(Number);
            return Number.isFinite(h) && Number.isFinite(m) ? h + m / 60 : fallback;
        };
        return { known: true, fajr: at('Fajr', 5), sunrise: at('Sunrise', 7), dhuhr: at('Dhuhr', 12.5), asr: at('Asr', 15.5), maghrib: at('Maghrib', 18.5), isha: at('Isha', 20) };
    }
    const saved = savedLocation();
    if (Number.isFinite(saved?.lat)) return { known: true, ...computed(now, saved) };
    const zone = deviceZone(), guess = store.get('geo.guess');
    if (guess?.zone === zone && Number.isFinite(guess.lat)) return { known: false, guessed: { en: guess.name, ar: guess.ar || guess.name, fr: guess.fr || guess.name }, ...computed(now, guess) };
    guessFromZone(zone);
    return { known: false, fajr: 5, sunrise: 7, dhuhr: 12.5, asr: 15.5, maghrib: 18.5, isha: 20 };
}

/**
 * Calls `fn` when the page is seen again (a phone woken, a tab brought back, an installed app reopened: their timers
 * wait meanwhile) and when today's prayer hours become known. Returns the function that stops it.
 */
export function onWake(fn) {
    const wake = () => { if (document.visibilityState !== 'hidden') fn(); };
    const on = [[document, 'visibilitychange'], [window, 'pageshow'], [window, 'focus'], [window, 'bb-prayer-hours']];
    on.forEach(([t, e]) => t.addEventListener(e, wake));
    return () => on.forEach(([t, e]) => t.removeEventListener(e, wake));
}

const deviceZone = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } };

/** The times of `now`'s day at a place, in hours of this device's clock, with the method and school chosen. */
function computed(now, loc) {
    const prefs = store.get('prayer.prefs', {});
    const method = (prefs.method ?? -1) < 0 ? methodFor(loc.country || '') : prefs.method;
    const at = prayerTimes({ y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() }, loc.lat, loc.lng, method, (prefs.school || 0) + 1);
    const h = d => d.getHours() + d.getMinutes() / 60;
    return { fajr: h(at.Fajr), sunrise: h(at.Sunrise), dhuhr: h(at.Dhuhr), asr: h(at.Asr), maghrib: h(at.Maghrib), isha: h(at.Isha) };
}

let guessing = null;
/** Once: the most populous city of the time zone, kept for the next visits. */
function guessFromZone(zone) {
    if (guessing || !zone || typeof window === 'undefined') return;
    guessing = import('./cities.js').then(m => m.loadCities()).then(cities => {
        const c = cities.filter(x => x.zone === zone).sort((a, b) => b.population - a.population)[0];
        if (!c) return;
        store.set('geo.guess', { zone, name: c.name, ar: c.ar, fr: c.fr, lat: c.lat, lng: c.lng, country: c.country });
        window.dispatchEvent(new Event('bb-prayer-hours'));
    }).catch(() => {});
}

/** When each key of SALAT_NOW is on, in hours: [[from, to]], in the order salatKey tries them («night» fills the rest). */
export function salatWindows(p) {
    const third = (p.maghrib + ((24 - p.maghrib + p.fajr) * 2) / 3) % 24;
    return {
        qiyam: [third, p.fajr - 1 / 3], fajrSoon: [p.fajr - 1 / 3, p.fajr], fajr: [p.fajr, p.sunrise], sunrise: [p.sunrise, p.sunrise + 1 / 3],
        duha: [p.sunrise + 1 / 3, p.dhuhr - 0.5], dhuhrSoon: [p.dhuhr - 0.5, p.dhuhr], dhuhr: [p.dhuhr, p.asr - 0.5], asrSoon: [p.asr - 0.5, p.asr],
        asr: [p.asr, p.maghrib], maghrib: [p.maghrib, p.isha], isha: [p.isha, p.isha + 2], night: [p.isha + 2, third]
    };
}

/** The key of SALAT_NOW for this moment: there is always one. */
export function salatKey(now = new Date(), p = prayerHours(now)) {
    const hour = now.getHours() + now.getMinutes() / 60;
    const third = (p.maghrib + ((24 - p.maghrib + p.fajr) * 2) / 3) % 24;
    const night = (a, b) => (a <= b ? hour >= a && hour < b : hour >= a || hour < b);
    if (night(third, p.fajr - 1 / 3)) return 'qiyam';
    if (hour >= p.fajr - 1 / 3 && hour < p.fajr) return 'fajrSoon';
    if (hour >= p.fajr && hour < p.sunrise) return 'fajr';
    if (hour >= p.sunrise && hour < p.sunrise + 1 / 3) return 'sunrise';
    if (hour >= p.sunrise + 1 / 3 && hour < p.dhuhr - 0.5) return 'duha';
    if (hour >= p.dhuhr - 0.5 && hour < p.dhuhr) return 'dhuhrSoon';
    if (hour >= p.dhuhr && hour < p.asr - 0.5) return 'dhuhr';
    if (hour >= p.asr - 0.5 && hour < p.asr) return 'asrSoon';
    if (hour >= p.asr && hour < p.maghrib) return 'asr';
    if (hour >= p.maghrib && hour < p.isha) return 'maghrib';
    if (hour >= p.isha && hour < p.isha + 2) return 'isha';
    return 'night';
}

/** The prayer of this moment: { key, app, icon, label, note, path, known }. */
export function salatNow(now = new Date()) {
    const p = prayerHours(now);
    const key = salatKey(now, p);
    const s = SALAT_NOW[key];
    return { key, ...s, path: PATHS[s.app], known: p.known, guessed: p.guessed };
}
