import { store } from './store.js';
import { hijri, utcDay } from './hijri.js';
import { prayerHours } from './salat-now.js';
import { zakatDue } from './hawl.js';
import { sadaqaReminder, silaWaiting } from './personal.js';

// «Now»: every moment of the day, the week and the year that brings an app forward, with when it is on.
// The home page shows the ones on now (in its «Now» section); /al-an/ shows them all, the ones on now in colour
// and the others greyed with when they come. Hours are decimals of the local day, from the prayer times cached
// by /mawaqit-as-salat/ today, or usual hours (lib/salat-now.js).
const t3 = (en, ar, fr) => ({ en, ar, fr });

export const NOW = {
    morning: t3('Morning adhkar', 'أذكار الصباح', 'Adhkar du matin'),
    duha: t3('Time for the Duha prayer', 'وقت صلاة الضحى', 'L’heure de la prière du Douha'),
    evening: t3('Evening adhkar', 'أذكار المساء', 'Adhkar du soir'),
    wake: t3('On waking', 'عند الاستيقاظ', 'Au réveil'),
    out: t3('Duʿa for leaving home', 'دعاء الخروج من البيت', 'L’invocation en sortant'),
    sleep: t3('Duʿa before sleep', 'دعاء النوم', 'L’invocation avant de dormir'),
    third: t3('The last third of the night', 'الثلث الأخير من الليل', 'Le dernier tiers de la nuit'),
    after: t3('Adhkar after the prayer', 'أذكار بعد الصلاة', 'Adhkar après la prière'),
    adhan: t3('After the adhan: the duʿa of al-wasila', 'بعد الأذان: دعاء الوسيلة', 'Après l’adhan : l’invocation d’al-wasila'),
    rain: t3('It is raining: «اللَّهُمَّ صَيِّبًا نَافِعًا»', 'إنها تمطر: «اللَّهُمَّ صَيِّبًا نَافِعًا»', 'Il pleut : «اللَّهُمَّ صَيِّبًا نَافِعًا»'),
    heat: t3('Great heat: pray Dhuhr when it cools', 'شدة الحر: أبرِد بالظهر', 'Grande chaleur : le Dhohr quand il fait plus frais'),
    kahf: t3('Read Surah al-Kahf', 'اقرأ سورة الكهف', 'Lisez la sourate al-Kahf'),
    jumua: t3('The rituals of Friday', 'سنن يوم الجمعة', 'Les rites du vendredi'),
    nails: t3('Clip your nails', 'تقليم الأظفار', 'Coupez vos ongles'),
    fitr: t3('Eid al-Fitr is coming', 'عيد الفطر', 'L’Aïd al-Fitr approche'),
    adha: t3('Eid al-Adha is coming', 'عيد الأضحى', 'L’Aïd al-Adha approche'),
    iftar: t3('Iftar in {t}', 'الإفطار بعد {t}', 'Iftar dans {t}'),
    iftarSoon: t3('Iftar countdown', 'العدّ إلى الإفطار', 'Compte à rebours de l’iftar'),
    iftarNow: t3('Iftar time: «ذَهَبَ الظَّمَأُ…»', 'حان الإفطار: «ذهب الظمأ…»', 'L’heure de l’iftar : «ذَهَبَ الظَّمَأُ…»'),
    suhur: t3('Suhur: {t} left before Fajr', 'السحور: بقي {t} على الفجر', 'Souhour : encore {t} avant le Fajr'),
    suhurSoon: t3('Suhur before Fajr', 'السحور قبل الفجر', 'Le souhour avant le Fajr'),
    tarawih: t3('Tarawih at the mosque', 'التراويح في المسجد', 'Les Tarawih à la mosquée'),
    qiyam: t3('The last third: night prayer and duʿa', 'الثلث الأخير: القيام والدعاء', 'Le dernier tiers : prière de nuit et invocation'),
    qadr: t3('The last ten nights: seek Laylat al-Qadr', 'العشر الأواخر: تحرَّ ليلة القدر', 'Les dix dernières nuits : cherchez Laylat al-Qadr'),
    fastTomorrow: t3('Fasting tomorrow? {d}', 'صيام غدٍ؟ {d}', 'Jeûner demain ? {d}'),
    fastEve: t3('The evening before a Sunnah fast', 'ليلة صيام مستحب', 'La veille d’un jeûne recommandé'),
    monday: t3('Monday', 'الاثنين', 'lundi'),
    thursday: t3('Thursday', 'الخميس', 'jeudi'),
    white: t3('a white day', 'من الأيام البيض', 'un jour blanc'),
    zakat: t3('Your zakat year is complete', 'حال حول زكاتك', 'Ton année de zakat est complète'),
    sadaqa: t3('Your sadaqa day', 'يوم صدقتك', 'Ton jour d’aumône'),
    sila: t3('A relative is waiting to hear from you', 'قريب ينتظر تواصلك', 'Un proche attend de tes nouvelles')
};

// When a greyed moment comes, for those that are not simply «from hh:mm».
const WHEN = {
    fastEve: t3('Sunday and Wednesday evenings, and before the white days', 'مساء الأحد والأربعاء، وقبل الأيام البيض', 'Le dimanche et le mercredi soir, et avant les jours blancs'),
    kahf: t3('From Thursday’s Maghrib through Friday', 'من مغرب الخميس إلى آخر الجمعة', 'Du Maghrib du jeudi à la fin du vendredi'),
    weather: t3('When it rains, or in great heat, where you are', 'عند المطر أو شدة الحر في مدينتك', 'Quand il pleut, ou par grande chaleur, chez vous'),
    jumua: t3('Friday, until the afternoon', 'يوم الجمعة إلى العصر', 'Le vendredi, jusqu’à l’après-midi'),
    nails: t3('On your fitra days', 'في أيام الفطرة التي اخترتها', 'Vos jours de fitra'),
    ramadan: t3('In Ramadan', 'في رمضان', 'Pendant le Ramadan'),
    qadr: t3('Nights 21 to 30 of Ramadan', 'ليالي ٢١ إلى ٣٠ من رمضان', 'Les nuits 21 à 30 du Ramadan'),
    fitr: t3('From 25 Ramadan to the Eid', 'من ٢٥ رمضان إلى العيد', 'Du 25 Ramadan à l’Aïd'),
    adha: t3('From 25 Dhu al-Qaʿda to the days of Tashriq', 'من ٢٥ ذي القعدة إلى أيام التشريق', 'Du 25 Dhou al-Qaʿda aux jours de Tachriq'),
    zakat: t3('On the day of your zakat year', 'يوم يحول حول زكاتك', 'Le jour de ton année de zakat'),
    sadaqa: t3('On the regular day you chose', 'في اليوم الثابت الذي اخترته', 'Le jour régulier que tu as choisi'),
    sila: t3('When it is someone’s turn on your family list', 'حين يحين دور أحد أقاربك', 'Quand c’est le tour d’un proche de ta liste')
};

// Each moment's own icon (the app's icon is shared by several moments).
const ICONS = { adhan: 'campaign', rain: 'rainy', heat: 'thermometer', iftar: 'hourglass_bottom', iftarNow: 'restaurant', tarawih: 'mosque', qadr: 'auto_awesome', suhur: 'free_breakfast', qiyam: 'nights_stay', third: 'notifications_active', fastEve: 'no_meals', wake: 'alarm', morning: 'brightness_7', out: 'door_open', duha: 'light_mode', after: 'done_all', evening: 'clear_night', sleep: 'bedtime', kahf: 'auto_stories', jumua: 'diversity_3', nails: 'content_cut', fitr: 'celebration', adha: 'festival', zakat: 'event_repeat', sadaqa: 'volunteer_activism', sila: 'diversity_1' };

const inWindow = (hour, [a, b]) => (a <= b ? hour >= a && hour < b : hour >= a || hour < b);
const fillEach = (l, v) => Object.fromEntries(Object.entries(l).map(([k, s]) => [k, s.replace('{d}', v[k])]));
const fillIn = (l, v) => Object.fromEntries(Object.entries(l).map(([k, s]) => [k, s.replace('{t}', v).replace('{d}', v)]));

/**
 * Every moment, worked out for `now`: [{ id, app, path, label, kind: 'day'|'week'|'season'|'weather', active, from, when, icon }],
 * in the order the home page shows them. `from` is the hour a daily moment starts (for sorting and «from hh:mm»),
 * `when` the words for the others. `span(hours)` formats a countdown («1:25»).
 */
export function moments(now = new Date(), span = x => { const m = Math.max(0, Math.round(x * 60)); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; }) {
    const p = prayerHours(now);
    const hour = now.getHours() + now.getMinutes() / 60;
    const wd = now.getDay();
    const h = hijri(utcDay(now));
    const tomorrow = hijri(utcDay(new Date(now.getTime() + 864e5)));
    const ramadan = h.m === 9;
    const third = (p.maghrib + ((24 - p.maghrib + p.fajr) * 2) / 3) % 24;
    const out = [];
    const add = (id, app, path, label, kind, windows, extra = {}) => {
        const on = extra.on ?? true;
        const w = windows?.find(x => inWindow(hour, x));
        out.push({ id, app, path, label, kind, active: on && (!windows || !!w), from: windows?.[0]?.[0] ?? null, windows, when: extra.when || null, icon: ICONS[id] });
    };

    // Ramadan first: the iftar counted down through the afternoon, the Tarawih after ʿIsha, the suhur before Fajr.
    add('iftar', 'suhur', '/as-suhur-wal-iftar/', ramadan && inWindow(hour, [p.maghrib - 3, p.maghrib]) ? fillIn(NOW.iftar, span(p.maghrib - hour)) : NOW.iftarSoon, 'season', [[p.maghrib - 3, p.maghrib]], { on: ramadan, when: WHEN.ramadan });
    add('iftarNow', 'suhur', '/ramadan-was-siyam/#adab', NOW.iftarNow, 'season', [[p.maghrib, p.maghrib + 0.5]], { on: ramadan, when: WHEN.ramadan });
    add('tarawih', 'qiyam', '/qiyam-al-layl/#tarawih', NOW.tarawih, 'season', [[p.isha, p.isha + 2.5]], { on: ramadan, when: WHEN.ramadan });
    add('qadr', 'awakhir', '/al-ashr-al-awakhir/', NOW.qadr, 'season', [[p.maghrib, p.fajr]], { on: ramadan && h.d >= 20, when: WHEN.qadr });
    add('suhur', 'suhur', '/as-suhur-wal-iftar/', ramadan && inWindow(hour, [p.fajr - 1.5, p.fajr]) ? fillIn(NOW.suhur, span(p.fajr - hour)) : NOW.suhurSoon, 'season', [[p.fajr - 1.5, p.fajr]], { on: ramadan, when: WHEN.ramadan });
    // The last third of the night: the night prayer (and the bedtime companion's alarms).
    add('qiyam', 'qiyam', '/qiyam-al-layl/#tahajjud', NOW.qiyam, 'day', [[third, p.fajr]]);
    add('third', 'sleep', '/rafiq-an-nawm/', NOW.third, 'day', [[third, p.fajr]]);
    // The evening before a recommended fast: Monday, Thursday, the white days (13–15).
    const why = tomorrow.d >= 13 && tomorrow.d <= 15 ? NOW.white : (wd + 1) % 7 === 1 ? NOW.monday : (wd + 1) % 7 === 4 ? NOW.thursday : null;
    const fastOn = !ramadan && !!why && tomorrow.m !== 10 && !(tomorrow.m === 12 && tomorrow.d === 13);
    add('fastEve', 'siyam', '/siyam-at-tatawwu/', fastOn ? fillEach(NOW.fastTomorrow, why) : NOW.fastEve, 'week', [[p.maghrib, 23]], { on: fastOn, when: WHEN.fastEve });
    // The day, hour by hour.
    add('wake', 'wakeup', null, NOW.wake, 'day', [[p.fajr - 0.5, p.sunrise + 1]]);
    add('morning', 'sabah', '/adhkar-as-sabah/', NOW.morning, 'day', [[p.fajr, p.sunrise + 3]]);
    add('out', 'tawfiq', '/adiyat-al-amal-wad-dirasa/#out', NOW.out, 'day', [[6, 10]]);
    add('duha', 'duha', null, NOW.duha, 'day', [[p.sunrise + 1 / 3, p.dhuhr - 0.25]]);
    // The adhan: the quarter hour after each prayer time (repeat it, al-wasila, duʿa until the iqama); then the
    // prayer, then its adhkar.
    const five = [p.fajr, p.dhuhr, p.asr, p.maghrib, p.isha];
    add('adhan', 'adhan', '/adhkar-al-adhan/', NOW.adhan, 'day', five.map(x => [x, x + 0.25]));
    add('after', 'badsalat', '/adhkar-bad-as-salat/', NOW.after, 'day', five.map(x => [x + 1 / 3, x + 2 / 3]));
    // The weather where you are (lib/weather.js keeps it; a reading older than 90 minutes is not used).
    const w = store.get('weather');
    const fresh = w && Date.now() - w.at < 90 * 60000;
    add('rain', 'collections', '/at-tadhkirat/', NOW.rain, 'weather', null, { on: !!(fresh && w.rain), when: WHEN.weather });
    add('heat', 'dhuhr', '/salat-adh-dhuhr/', NOW.heat, 'weather', null, { on: !!(fresh && w.temp >= 35 && inWindow(hour, [p.dhuhr, p.asr])), when: WHEN.weather });
    add('evening', 'masa', '/adhkar-al-masa/', NOW.evening, 'day', [[p.asr, 21]]);
    add('sleep', 'sleep', '/rafiq-an-nawm/?dua=1', NOW.sleep, 'day', [[21, Math.min(2, p.fajr)]]);
    // Friday, from Thursday's Maghrib: al-Kahf, and the rituals until the Friday prayer.
    add('kahf', 'kahf', null, NOW.kahf, 'week', null, { on: wd === 5 || (wd === 4 && hour >= p.maghrib), when: WHEN.kahf });
    add('jumua', 'jumua', '/salat-al-jumua/#deeds', NOW.jumua, 'week', null, { on: wd === 5 && hour < 15, when: WHEN.jumua });
    // The fitra on the habit days chosen in /sunan-al-fitra/ (Monday and Thursday unless changed).
    add('nails', 'fitra', null, NOW.nails, 'week', null, { on: store.get('fitra.days', [1, 4]).includes(wd), when: WHEN.nails });
    // The user's own lists: the zakat year complete, the sadaqa day, a relative whose turn it is.
    // Only for those who use them: the others never see these rows.
    if (store.get('zakat.hawl')) add('zakat', 'hawl', null, NOW.zakat, 'season', null, { on: zakatDue(), when: WHEN.zakat });
    if (store.get('sadaqa.log')?.habit != null) add('sadaqa', 'sadaqalog', null, NOW.sadaqa, 'week', null, { on: sadaqaReminder(now), when: WHEN.sadaqa });
    if (store.get('sila', []).length) add('sila', 'silalog', null, NOW.sila, 'week', null, { on: silaWaiting() > 0 && inWindow(hour, [p.asr, 21]), when: WHEN.sila });
    // Before the two Eids.
    add('fitr', 'fitr', null, NOW.fitr, 'season', null, { on: (h.m === 9 && h.d >= 25) || (h.m === 10 && h.d === 1), when: WHEN.fitr });
    add('adha', 'adha', null, NOW.adha, 'season', null, { on: (h.m === 11 && h.d >= 25) || (h.m === 12 && h.d <= 13), when: WHEN.adha });
    return out;
}

/** Hours to wait from `hour` until a daily window opens (0 if open), across midnight. */
export const hoursUntil = (hour, windows) => Math.min(...windows.map(([a, b]) => (inWindow(hour, [a, b]) ? 0 : (a - hour + 24) % 24)));
