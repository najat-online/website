import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';
import { DAY, CAL, hijri, utcDay as utcToday, monthStart, monthLength, fromHijri, formatHijri, loadAround, hijriStamp } from '../lib/hijri.js';
import { shareContent, copyText } from '../lib/share.js';
import '../lib/events.js';
import { ayahsIn, verseStyles } from '../lib/verse-links.js';
import { linkHadith } from '../lib/hadith-links.js';
import '../siyam-at-tatawwu/siyam-app.js';
import { BRAND } from '../lib/brand.js';


// Key days by Hijri month/day. Only days agreed upon by the scholars are listed.
const EVENTS = [
    { m: 1, d: 1, icon: 'celebration', name: { en: 'Islamic New Year', ar: 'رأس السنة الهجرية', fr: 'Nouvel an hégirien' } },
    { m: 1, d: 9, icon: 'restaurant', name: { en: "Tasu'a (fast)", ar: 'تاسوعاء (صيام)', fr: "Tasou'a (jeûne)" } },
    { m: 1, d: 10, icon: 'restaurant', name: { en: 'Ashura (fast)', ar: 'عاشوراء (صيام)', fr: 'Achoura (jeûne)' } },
    { m: 9, d: 1, icon: 'nightlight', name: { en: 'Ramadan begins', ar: 'بداية رمضان', fr: 'Début du Ramadan' } },
    { m: 9, d: 21, icon: 'auto_awesome', name: { en: 'Last ten nights begin', ar: 'بداية العشر الأواخر', fr: 'Début des dix dernières nuits' } },
    { m: 10, d: 1, icon: 'celebration', name: { en: 'Eid al-Fitr', ar: 'عيد الفطر', fr: 'Aïd al-Fitr' } },
    { m: 12, d: 1, icon: 'auto_awesome', name: { en: 'First ten days of Dhul-Hijjah', ar: 'العشر الأوائل من ذي الحجة', fr: 'Dix premiers jours de Dhoul-Hijja' } },
    { m: 12, d: 8, icon: 'hiking', name: { en: 'Day of Tarwiyah', ar: 'يوم التروية', fr: 'Jour de Tarwiya' } },
    { m: 12, d: 9, icon: 'landscape', name: { en: 'Day of Arafah (fast)', ar: 'يوم عرفة (صيام)', fr: "Jour de 'Arafat (jeûne)" } },
    { m: 12, d: 10, icon: 'celebration', name: { en: 'Eid al-Adha', ar: 'عيد الأضحى', fr: 'Aïd al-Adha' } },
    { m: 12, d: 11, icon: 'event', name: { en: 'Days of Tashriq', ar: 'أيام التشريق', fr: 'Jours de Tachriq' } }
];

// Events in history by Hijri month. y is the Hijri year (negative: years before
// the Hijra; 0: the time of earlier prophets). d is omitted when only the month is
// reported; approx marks a day on which the historians differ.
// Sources: Sahih al-Bukhari and Muslim, Ibn Hisham, al-Tabari, Ibn Kathir
// (al-Bidaya wa al-Nihaya), al-Mubarakfuri (al-Rahiq al-Makhtum).
const HISTORY = [
    { m: 1, d: 10, y: 0, name: { en: 'Allah saves Musa and his people from Pharaoh', ar: 'نجاة موسى عليه السلام وقومه من فرعون', fr: 'Allah sauve Moïse et son peuple de Pharaon' } },
    { m: 1, y: 7, name: { en: 'Conquest of Khaybar', ar: 'غزوة خيبر', fr: 'Conquête de Khaybar' } },
    { m: 1, d: 1, y: 24, name: { en: 'Uthman ibn Affan becomes caliph', ar: 'مبايعة عثمان بن عفان بالخلافة', fr: 'Othman ibn Affan devient calife' } },
    { m: 1, d: 10, y: 61, name: { en: 'Martyrdom of al-Husayn at Karbala', ar: 'استشهاد الحسين بن علي في كربلاء', fr: 'Martyre d’al-Hussein à Karbala' } },
    { m: 2, y: 2, name: { en: 'Al-Abwa (Waddan), the first expedition', ar: 'غزوة الأبواء (ودّان)، أول غزوة', fr: 'Al-Abwa (Waddan), première expédition' } },
    { m: 2, y: 4, name: { en: 'Tragedies of al-Raji‘ and Bi’r Ma‘unah', ar: 'يوم الرجيع وبئر معونة', fr: 'Drames d’al-Raji‘ et de Bi’r Ma‘ouna' } },
    { m: 3, y: -53, name: { en: 'Birth of the Prophet ﷺ, on a Monday', ar: 'مولد النبي ﷺ يوم الاثنين', fr: 'Naissance du Prophète ﷺ, un lundi' } },
    { m: 3, y: 1, name: { en: 'The Prophet ﷺ arrives in Quba and Madinah', ar: 'وصول النبي ﷺ إلى قباء والمدينة', fr: 'Le Prophète ﷺ arrive à Qouba et Médine' } },
    { m: 3, y: 4, name: { en: 'Expulsion of Banu al-Nadir', ar: 'غزوة بني النضير', fr: 'Expulsion des Banou an-Nadir' } },
    { m: 3, d: 12, y: 11, approx: true, name: { en: 'Death of the Prophet ﷺ, on a Monday', ar: 'وفاة النبي ﷺ يوم الاثنين', fr: 'Décès du Prophète ﷺ, un lundi' } },
    { m: 3, d: 12, y: 11, approx: true, name: { en: 'Abu Bakr al-Siddiq becomes caliph', ar: 'مبايعة أبي بكر الصديق بالخلافة', fr: 'Abou Bakr as-Siddiq devient calife' } },
    { m: 5, y: 8, name: { en: 'Battle of Mu’tah', ar: 'غزوة مؤتة', fr: 'Bataille de Mou’ta' } },
    { m: 6, d: 22, y: 13, name: { en: 'Death of Abu Bakr; Umar ibn al-Khattab becomes caliph', ar: 'وفاة أبي بكر واستخلاف عمر بن الخطاب', fr: 'Décès d’Abou Bakr ; Omar ibn al-Khattab devient calife' } },
    { m: 7, y: -8, name: { en: 'First emigration to Abyssinia', ar: 'الهجرة الأولى إلى الحبشة', fr: 'Première émigration en Abyssinie' } },
    { m: 7, y: 9, name: { en: 'Expedition of Tabuk', ar: 'غزوة تبوك', fr: 'Expédition de Tabouk' } },
    { m: 7, d: 27, y: 583, name: { en: 'Salah al-Din liberates Jerusalem', ar: 'صلاح الدين يحرر بيت المقدس', fr: 'Salah ad-Din libère Jérusalem' } },
    { m: 8, y: 2, name: { en: 'Fasting of Ramadan made obligatory', ar: 'فرض صيام رمضان', fr: 'Le jeûne du Ramadan devient obligatoire' } },
    { m: 9, d: 1, y: 0, name: { en: 'The scrolls of Ibrahim revealed', ar: 'نزول صحف إبراهيم', fr: 'Révélation des feuillets d’Abraham' } },
    { m: 9, d: 6, y: 0, name: { en: 'The Torah revealed to Musa', ar: 'نزول التوراة على موسى', fr: 'Révélation de la Torah à Moïse' } },
    { m: 9, d: 13, y: 0, name: { en: 'The Injil revealed to Isa', ar: 'نزول الإنجيل على عيسى', fr: 'Révélation de l’Évangile à Jésus' } },
    { m: 9, d: 18, y: 0, name: { en: 'The Zabur revealed to Dawud', ar: 'نزول الزبور على داود', fr: 'Révélation des Psaumes à David' } },
    { m: 9, y: -13, name: { en: 'Revelation of the Quran begins in the cave of Hira', ar: 'بدء نزول القرآن في غار حراء', fr: 'Début de la révélation du Coran dans la grotte de Hira' } },
    { m: 9, y: -3, name: { en: 'Death of Khadijah', ar: 'وفاة خديجة رضي الله عنها', fr: 'Décès de Khadija' } },
    { m: 9, d: 17, y: 2, name: { en: 'Battle of Badr', ar: 'غزوة بدر الكبرى', fr: 'Bataille de Badr' } },
    { m: 9, d: 20, y: 8, approx: true, name: { en: 'Conquest of Makkah', ar: 'فتح مكة', fr: 'Conquête de La Mecque' } },
    { m: 9, y: 92, name: { en: 'Tariq ibn Ziyad enters al-Andalus', ar: 'فتح الأندلس بقيادة طارق بن زياد', fr: 'Tariq ibn Ziyad entre en al-Andalus' } },
    { m: 9, d: 25, y: 658, name: { en: 'Battle of Ayn Jalut', ar: 'معركة عين جالوت', fr: 'Bataille d’Aïn Djalout' } },
    { m: 10, y: -3, name: { en: 'Journey to Ta’if', ar: 'رحلة الطائف', fr: 'Voyage à Ta’if' } },
    { m: 10, d: 15, y: 3, approx: true, name: { en: 'Battle of Uhud', ar: 'غزوة أحد', fr: 'Bataille d’Ouhoud' } },
    { m: 10, y: 5, name: { en: 'Battle of the Trench (al-Ahzab)', ar: 'غزوة الخندق (الأحزاب)', fr: 'Bataille du Fossé (al-Ahzab)' } },
    { m: 10, y: 8, name: { en: 'Battle of Hunayn', ar: 'غزوة حنين', fr: 'Bataille de Hounayn' } },
    { m: 11, y: 6, name: { en: 'Treaty of al-Hudaybiyyah', ar: 'صلح الحديبية', fr: 'Traité d’al-Houdaybiya' } },
    { m: 11, y: 7, name: { en: 'The make-up Umrah (‘Umrat al-Qada’)', ar: 'عمرة القضاء', fr: 'La ‘Omra de compensation' } },
    { m: 12, y: -2, name: { en: 'First Pledge of al-Aqabah', ar: 'بيعة العقبة الأولى', fr: 'Premier serment d’al-‘Aqaba' } },
    { m: 12, y: -1, name: { en: 'Second Pledge of al-Aqabah', ar: 'بيعة العقبة الثانية', fr: 'Second serment d’al-‘Aqaba' } },
    { m: 12, y: 9, name: { en: 'Abu Bakr leads the Hajj; Surah al-Tawbah proclaimed', ar: 'حج أبي بكر بالناس وإعلان سورة براءة', fr: 'Abou Bakr conduit le Hajj ; proclamation de la sourate at-Tawba' } },
    { m: 12, d: 9, y: 10, name: { en: 'Farewell Hajj: “This day I have perfected your religion” revealed at Arafah', ar: 'حجة الوداع ونزول ﴿اليوم أكملت لكم دينكم﴾ بعرفة', fr: 'Pèlerinage d’adieu : « Aujourd’hui, J’ai parachevé votre religion » révélé à ‘Arafat' } },
    { m: 12, y: 23, name: { en: 'Martyrdom of Umar ibn al-Khattab', ar: 'استشهاد عمر بن الخطاب', fr: 'Martyre d’Omar ibn al-Khattab' } },
    { m: 12, d: 18, y: 35, name: { en: 'Martyrdom of Uthman ibn Affan', ar: 'استشهاد عثمان بن عفان', fr: 'Martyre d’Othman ibn Affan' } }
];

/** Approximate Gregorian year of a Hijri date (1 Muharram 1 AH ≈ 16 July 622; mid-month when no day). */
const gregYear = ({ y, m, d = 15 }) => Math.floor(622.54 + ((y > 0 ? y - 1 : y) + (m - 1) / 12 + (d - 1) / 354.367) * (354.367 / 365.2425));

// Range of the converter: the years the Umm al-Qura tables cover.
const MIN_HY = 1300;
const MAX_HY = 1600;

const isoDay = date => date.toISOString().slice(0, 10);

export class CalendarApp extends I18nElement {
    static properties = {
        hy: { state: true },
        hm: { state: true },
        picked: { state: true },
        convert: { state: true },
        convMode: { state: true }
    };

    static strings = {
        en: {
            today: 'Today', times: 'Prayer times today', nyDesc: 'Muharram is “the month of Allah”: the best fasting after Ramadan is in it (Muslim 1163), and the fast of ʿAshura falls on the 10th.', nyShow: 'Show Muharram', nyRemind: 'Remind me', nyHint: 'Adds the day to your phone’s calendar, with an alert the evening before.', upcoming: 'Coming up', inDays: 'in {n} days', tomorrow: 'tomorrow', white: 'White days (13–15): sunnah fast', newYear: '1 Muharram: the Hijri year {y} begins',
            monThu: 'Monday & Thursday: sunnah fast', converter: 'Date converter', toHijri: 'Gregorian → Hijri', toGreg: 'Hijri → Gregorian', day: 'Day', monthLabel: 'Month', year: 'Year', swap: 'Swap', showInCal: 'Show in the calendar', outOfRange: 'Choose a date between {from} and {to}.', note: 'Months as announced by the Hijri Calendar Committee of Saudi Arabia (AlAdhan), otherwise the Umm al-Qura calculation. Local moon sighting may differ by a day.',
            weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], prevMonth: 'Previous month', nextMonth: 'Next month',
            history: 'In history: {month}', ah: '{y} AH', bh: '{y} years before the Hijra', prophets: 'Time of the prophets',
            ce: '{y} CE', inMonth: 'During the month', approx: 'day differs among historians', noHistory: 'No recorded event this month.'
        },
        ar: {
            today: 'اليوم', times: 'مواقيت الصلاة اليوم', nyDesc: 'المحرّم «شهر الله»: أفضل الصيام بعد رمضان صيامه (مسلم ١١٦٣)، وفي العاشر منه صيام عاشوراء.', nyShow: 'عرض شهر المحرّم', nyRemind: 'ذكّرني', nyHint: 'يضيف اليوم إلى تقويم هاتفك، مع تنبيه في المساء السابق.', upcoming: 'المواسم القادمة', inDays: { one: 'بعد يوم', two: 'بعد يومين', few: 'بعد {n} أيام', many: 'بعد {n} يوماً' }, tomorrow: 'غداً', white: 'الأيام البيض (١٣–١٥): صيام مسنون', newYear: '١ محرم: بداية السنة الهجرية {y}',
            monThu: 'الاثنين والخميس: صيام مسنون', converter: 'محوّل التاريخ', toHijri: 'ميلادي ← هجري', toGreg: 'هجري ← ميلادي', day: 'اليوم', monthLabel: 'الشهر', year: 'السنة', swap: 'عكس التحويل', showInCal: 'عرضه في التقويم', outOfRange: 'اختر تاريخاً بين {from} و{to}.', note: 'بداية الشهور كما أعلنتها لجنة التقويم الهجري في السعودية (AlAdhan)، وإلا فحسب حساب أم القرى. وقد تختلف رؤية الهلال المحلية بيوم.',
            weekdays: ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'], prevMonth: 'الشهر السابق', nextMonth: 'الشهر التالي',
            history: 'أحداث في شهر {month}', ah: '{y} هـ', bh: { one: 'قبل الهجرة بسنة', two: 'قبل الهجرة بسنتين', few: 'قبل الهجرة بـ{y} سنوات', many: 'قبل الهجرة بـ{y} سنة' }, prophets: 'زمن الأنبياء',
            ce: '{y} م', inMonth: 'خلال الشهر', approx: 'اختلف المؤرخون في اليوم', noHistory: 'لا أحداث مسجلة في هذا الشهر.'
        },
        fr: {
            today: "Aujourd'hui", times: 'Horaires de prière du jour', nyDesc: 'Mouharram est « le mois d’Allah » : le meilleur jeûne après le Ramadan s’y trouve (Mouslim 1163), et le jeûne de ʿAchoura tombe le 10.', nyShow: 'Voir Mouharram', nyRemind: 'Me le rappeler', nyHint: 'Ajoute le jour au calendrier de votre téléphone, avec une alerte la veille au soir.', upcoming: 'Prochaines dates', inDays: 'dans {n} jours', tomorrow: 'demain', white: 'Jours blancs (13–15) : jeûne recommandé', newYear: '1 Mouharram : début de l’année hégirienne {y}',
            monThu: 'Lundi et jeudi : jeûne recommandé', converter: 'Convertisseur de dates', toHijri: 'Grégorien → hégirien', toGreg: 'Hégirien → grégorien', day: 'Jour', monthLabel: 'Mois', year: 'Année', swap: 'Inverser', showInCal: 'Voir dans le calendrier', outOfRange: 'Choisissez une date entre le {from} et le {to}.', note: "Mois tels qu'annoncés par le comité du calendrier hégirien d'Arabie saoudite (AlAdhan), sinon le calcul Umm al-Qura. L'observation locale peut différer d'un jour.",
            weekdays: ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'], prevMonth: 'Mois précédent', nextMonth: 'Mois suivant',
            history: 'Dans l’histoire : {month}', ah: 'an {y} H', bh: '{y} ans avant l’Hégire', prophets: 'Époque des prophètes',
            ce: '{y} apr. J.-C.', inMonth: 'Au cours du mois', approx: 'le jour diffère selon les historiens', noHistory: 'Aucun événement retenu ce mois-ci.'
        }
    };

    static styles = [base, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #9d813a; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
        .hero {
            border-radius: var(--bb-radius-lg);
            padding: 22px;
            color: #fff;
            background: linear-gradient(150deg, color-mix(in srgb, var(--c) 62%, #000), var(--c) 58%, color-mix(in srgb, var(--c) 72%, #fff));
            display: grid;
            gap: 4px;
        }
        .hero small { opacity: .85; font-weight: 600; }
        .hero strong { font-size: var(--bb-h1, 1.9rem); }
        .hero span { opacity: .9; }
        .hero .chip.times { justify-self: center; margin-top: 6px; color: inherit; background: rgba(255, 255, 255, .16); border-color: rgba(255, 255, 255, .35); }
        .month { padding: 14px; }
        .month header { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 4px 4px 12px; }
        .month h2 { font-size: 1.15rem; text-align: center; flex: 1; }
        .month h2 small { display: block; color: var(--bb-muted); font-weight: 500; font-size: .8rem; }
        .grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
        .wd { text-align: center; font-size: .75rem; color: var(--bb-muted); padding: 4px 0; font-weight: 600; }
        .cell {
            position: relative;
            aspect-ratio: 1 / 1.05;
            border-radius: var(--bb-radius-sm);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 1px;
            background: var(--bb-surface);
            border: 1px solid transparent;
            font-variant-numeric: tabular-nums;
            transition: border-color .2s;
        }
        .cell:hover { border-color: var(--c); }
        .cell { min-width: 0; overflow: hidden; }
        .cell b { font-size: 1.05rem; }
        .cell small { font-size: .68rem; color: var(--bb-muted); }
        .cell.white { background: color-mix(in srgb, var(--bb-accent) 16%, var(--bb-surface)); }
        .cell.event { background: color-mix(in srgb, var(--bb-primary) 18%, var(--bb-surface)); }
        .cell.newyear { background: color-mix(in srgb, var(--c) 22%, var(--bb-surface)); box-shadow: inset 0 0 0 2px var(--bb-accent); }
        .cell .ny { position: absolute; top: 3px; inset-inline-end: 3px; font-size: 14px; color: var(--bb-accent); }
        .cell.picked .ny { color: #fff; }
        .cell.today { border-color: var(--c); box-shadow: inset 0 0 0 1px var(--c); }
        .cell.picked { background: var(--c); color: #fff; }
        .cell.picked small { color: rgba(255, 255, 255, .85); }
        .cell .dot { position: absolute; bottom: 5px; width: 4px; height: 4px; border-radius: 50%; background: var(--bb-primary); }
        .legend { display: flex; flex-wrap: wrap; gap: 8px; padding-top: 12px; font-size: .8rem; color: var(--bb-muted); }
        .legend span { display: inline-flex; align-items: center; gap: 6px; }
        .legend i { width: 12px; height: 12px; border-radius: 4px; display: inline-block; }
        .detail { padding: 12px 16px; display: flex; gap: 12px; align-items: center; }
        .detail .txt { flex: 1; display: flex; flex-direction: column; }
        .detail small { color: var(--bb-muted); }
        h3 { font-size: 1.05rem; margin-bottom: 8px; }
        .events { list-style: none; display: grid; gap: 8px; }
        .events li { display: flex; align-items: center; gap: 12px; padding: 12px 14px; }
        .events .icon { color: var(--ct); }
        .events .txt { flex: 1; display: flex; flex-direction: column; }
        .events small { color: var(--bb-muted); }
        .events .when { font-weight: 600; color: var(--ct); white-space: nowrap; font-size: .9rem; }
        .history .when { font-size: .8rem; }
        .history em { font-style: normal; opacity: .8; }
        .conv { padding: 16px; display: grid; gap: 14px; }
        .conv .hfields { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.6fr) minmax(0, 1fr); gap: 8px; }
        .conv .field { display: grid; gap: 4px; min-width: 0; }
        .conv .field > span { font-size: .78rem; color: var(--bb-muted); font-weight: 600; }
        .conv input, .conv select {
            width: 100%; min-width: 0; min-height: 42px; padding: 0 10px; border-radius: var(--bb-radius-sm);
            border: 1px solid var(--bb-border); background: var(--bb-surface); color: var(--bb-text);
        }
        .conv .result {
            display: grid; gap: 4px; text-align: center; padding: 16px 12px;
            border-radius: var(--bb-radius); background: color-mix(in srgb, var(--c) 12%, var(--bb-surface));
        }
        .conv .result strong { font-size: clamp(1.15rem, 1rem + 1vw, 1.45rem); color: var(--ct); }
        .conv .result small { color: var(--bb-muted); }
        .conv .actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .conv .actions .btn { gap: 6px; min-height: var(--bb-btn-sm, 38px); padding: 6px 14px; font-weight: 500; }
        .conv .range { color: var(--bb-muted); font-size: .75rem; }
        .note { color: var(--bb-muted); font-size: .82rem; text-align: center; }
        #new-year, #events { scroll-margin-top: calc(var(--bb-bar-h) + 10px); }
        .ny-card { padding: 14px 16px; display: grid; gap: 10px; box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--bb-accent) 55%, transparent); }
        .ny-row { display: flex; align-items: center; gap: 12px; }
        .ny-row .icon { color: var(--bb-accent); font-size: 28px; }
        .ny-row .txt { flex: 1; display: flex; flex-direction: column; min-width: 0; }
        .ny-row small, .ny-hint, .ny-note { color: var(--bb-muted); }
        .ny-row .when { font-weight: 600; color: var(--ct); white-space: nowrap; font-size: .9rem; }
        .ny-note { font-size: .9rem; line-height: 1.7; }
        .ny-actions { display: flex; flex-wrap: wrap; gap: 8px; }
        .ny-hint { font-size: .75rem; }
        @media (max-width: 520px) {
            .month { padding: 10px 6px; }
            .grid { gap: 3px; }
            .cell { aspect-ratio: auto; padding: 8px 0 10px; border-radius: var(--bb-radius-sm); }
            .cell small { font-size: .6rem; white-space: nowrap; }
            .hero { padding: 18px; }
        }
    `];

    constructor() {
        super();
        const t = hijri(utcToday());
        const y = parseInt(getQuery('y'), 10), m = parseInt(getQuery('m'), 10);
        this.hy = y > 1300 && y < 1600 ? y : t.y;
        this.hm = m >= 1 && m <= 12 ? m : t.m;
        this.picked = null;
        // ?cd= is the converted day (Gregorian ISO date), ?cm=h converts from the Hijri date.
        const cd = getQuery('cd');
        this.convert = /^\d{4}-\d\d-\d\d$/.test(cd || '') && !isNaN(new Date(`${cd}T00:00:00Z`)) ? cd : isoDay(utcToday());
        this.convMode = getQuery('cm') === 'h' ? 'h' : 'g';
        this.followToday = !(y > 1300 && y < 1600 && m >= 1 && m <= 12);
    }

    connectedCallback() {
        super.connectedCallback();
        this.loadMonths();
    }

    /** The announced dates of the month shown and its neighbours (lib/hijri.js asks for the year ahead). */
    loadMonths() {
        loadAround(this.hy, this.hm);
    }

    /** Gregorian bounds of the converter: 1 Muharram 1300 to the last day of 1600. */
    get convRange() {
        return this._range ??= [monthStart(MIN_HY, 1), new Date(monthStart(MAX_HY + 1, 1).getTime() - DAY)];
    }

    setConvert(date, mode = this.convMode) {
        const [min, max] = this.convRange;
        if (isNaN(date) || date < min || date > max) return;
        this.convert = isoDay(date);
        this.convMode = mode;
        setQuery({ cd: this.convert, cm: mode === 'h' ? 'h' : null });
    }

    /** A Hijri field changed: keep the other two and clamp the day to the month's length. */
    setHijriPart(part, value) {
        const h = { ...hijri(new Date(`${this.convert}T00:00:00Z`)), [part]: parseInt(value, 10) };
        if (!(h.y >= MIN_HY && h.y <= MAX_HY)) return;
        this.setConvert(fromHijri(h.y, h.m, h.d));
    }

    showInCalendar(date) {
        const h = hijri(date);
        this.hy = h.y;
        this.hm = h.m;
        this.picked = date;
        this.followToday = false;
        this.renderRoot.querySelector('.month')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /** "today", "in 3 days", "2 years ago"… in the reader's language. */
    relative(date) {
        const days = Math.round((date - utcToday()) / DAY);
        const rtf = new Intl.RelativeTimeFormat(this.locale(), { numeric: 'auto' });
        if (Math.abs(days) < 60) return rtf.format(days, 'day');
        if (Math.abs(days) < 730) return rtf.format(Math.round(days / 30.44), 'month');
        return rtf.format(Math.round(days / 365.2425), 'year');
    }

    renderConverter() {
        const date = new Date(`${this.convert}T00:00:00Z`);
        const h = hijri(date);
        const toHijri = this.convMode === 'g';
        const full = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
        const result = toHijri ? this.hijriLabel(date, full) : this.gregLabel(date, full);
        const source = toHijri ? this.gregLabel(date) : this.hijriLabel(date, full);
        const [min, max] = this.convRange;
        const len = monthLength(h.y, h.m);
        return html`
            <section>
                <h3>${this.t('converter')}</h3>
                <div class="card conv">
                    <div class="seg" role="group" aria-label=${this.t('converter')}>
                        <button aria-pressed=${toHijri} @click=${() => this.setConvert(date, 'g')}><span>${this.t('toHijri')}</span></button>
                        <button aria-pressed=${!toHijri} @click=${() => this.setConvert(date, 'h')}><span>${this.t('toGreg')}</span></button>
                    </div>
                    ${toHijri ? html`
                        <label class="field wide">
                            <span>${this.t('converter')}</span>
                            <input type="date" min=${isoDay(min)} max=${isoDay(max)} .value=${this.convert}
                                   @change=${e => this.setConvert(new Date(`${e.target.value}T00:00:00Z`))} />
                        </label>` : html`
                        <div class="hfields">
                            <label class="field">
                                <span>${this.t('day')}</span>
                                <select @change=${e => this.setHijriPart('d', e.target.value)}>
                                    ${Array.from({ length: len }, (_, i) => html`<option value=${i + 1} ?selected=${i + 1 === h.d}>${this.num(i + 1)}</option>`)}
                                </select>
                            </label>
                            <label class="field">
                                <span>${this.t('monthLabel')}</span>
                                <select @change=${e => this.setHijriPart('m', e.target.value)}>
                                    ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(m => html`
                                        <option value=${m} ?selected=${m === h.m}>${this.hijriLabel(monthStart(h.y, m), { month: 'long' })}</option>`)}
                                </select>
                            </label>
                            <label class="field">
                                <span>${this.t('year')}</span>
                                <input type="number" inputmode="numeric" min=${MIN_HY} max=${MAX_HY} .value=${String(h.y)}
                                       @change=${e => { this.setHijriPart('y', e.target.value); e.target.value = String(hijri(new Date(`${this.convert}T00:00:00Z`)).y); }} />
                            </label>
                        </div>`}
                    <div class="result">
                        <small>${source}</small>
                        <strong>${result}</strong>
                        <small>${this.relative(date)}${this.eventsOn(h).map(e => html` · ${pick(e.name, this.lang)}`)}</small>
                    </div>
                    <div class="actions">
                        <button class="btn ghost" @click=${() => this.setConvert(date, toHijri ? 'h' : 'g')}>${icon('swap_horiz')} ${this.t('swap')}</button>
                        <button class="btn ghost" @click=${() => this.setConvert(utcToday())}>${icon('today')} ${this.t('today')}</button>
                        <button class="btn ghost" @click=${() => this.showInCalendar(date)}>${icon('calendar_month')} ${this.t('showInCal')}</button>
                        <button class="icon-btn" title=${this.t('copy')} aria-label=${this.t('copy')}
                                @click=${() => copyText(`${source}\n= ${result}`)}>${icon('content_copy')}</button>
                        <button class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')}
                                @click=${() => shareContent({ text: `${source}\n= ${result}` })}>${icon('share')}</button>
                    </div>
                    <small class="range">${this.t('outOfRange', { from: this.gregLabel(min, { day: 'numeric', month: 'long', year: 'numeric' }), to: this.gregLabel(max, { day: 'numeric', month: 'long', year: 'numeric' }) })}</small>
                </div>
            </section>`;
    }

    hijriLabel(date, opts = { day: 'numeric', month: 'long', year: 'numeric' }) {
        return formatHijri(this.locale(CAL), date, opts);
    }

    gregLabel(date, opts = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) {
        return new Intl.DateTimeFormat(this.locale('gregory'), { ...opts, timeZone: 'UTC' }).format(date);
    }

    willUpdate(changed) {
        // Announced months moved a date: new converter bounds, and today's month unless one was chosen.
        if (this.stamp !== hijriStamp()) {
            this.stamp = hijriStamp();
            this._range = null;
            if (this.followToday) ({ y: this.hy, m: this.hm } = hijri(utcToday()));
        }
        if (changed.has("hy") || changed.has("hm")) {
            if (changed.get('hy') !== undefined || changed.get('hm') !== undefined) this.loadMonths();
            setQuery({ y: this.hy, m: this.hm });
            saveProgress('calendar', this.hijriLabel(monthStart(this.hy, this.hm), { month: 'long', year: 'numeric' }));
        }
    }

    /** The next 1 Muharram from today (today included). */
    nextNewYear() {
        const t = hijri(utcToday());
        const y = t.m === 1 && t.d === 1 ? t.y : t.y + 1;
        const date = monthStart(y, 1);
        return { y, date, days: Math.round((date.getTime() - utcToday().getTime()) / DAY) };
    }

    /** A calendar file for 1 Muharram, with an alert the evening before (the Hijri day starts at sunset). */
    newYearIcs() {
        const { y, date } = this.nextNewYear();
        const ymd = d => d.toISOString().slice(0, 10).replace(/-/g, '');
        const esc = x => x.replace(/[\\,;]/g, m => '\\' + m).replace(/\n/g, '\\n');
        const enc = new TextEncoder();
        const fold = line => {
            const out = [];
            let cur = '';
            for (const ch of line) {
                if (enc.encode(cur + ch).length > (out.length ? 74 : 75)) { out.push(cur); cur = ''; }
                cur += ch;
            }
            out.push(cur);
            return out.join('\r\n ');
        };
        const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
        const title = this.t('newYear', { y: this.digitsIn(String(y)) });
        const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${BRAND.en}//Calendar//EN`, 'CALSCALE:GREGORIAN',
            'BEGIN:VEVENT', `UID:hijri-new-year-${y}@${BRAND.domain}`, `DTSTAMP:${stamp}`,
            `DTSTART;VALUE=DATE:${ymd(date)}`, `DTEND;VALUE=DATE:${ymd(new Date(date.getTime() + DAY))}`,
            `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(this.t('nyDesc'))}`, `URL:${location.origin}/at-taqwim-al-hijri/?y=${y}&m=1`,
            'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT6H', `DESCRIPTION:${esc(title)}`, 'END:VALARM',
            'END:VEVENT', 'END:VCALENDAR'];
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([lines.map(fold).join('\r\n') + '\r\n'], { type: 'text/calendar' }));
        a.download = `hijri-new-year-${y}.ics`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    }

    renderNewYear() {
        const { y, date, days } = this.nextNewYear();
        const showing = this.hy === y && this.hm === 1;
        return html`
            <section class="card ny-card" id="new-year">
                <div class="ny-row">
                    ${icon('celebration')}
                    <span class="txt">
                        <strong>${this.t('newYear', { y: this.digitsIn(String(y)) })}</strong>
                        <small>${this.gregLabel(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</small>
                    </span>
                    <span class="when">${days === 0 ? this.t('today') : days === 1 ? this.t('tomorrow') : this.tn('inDays', days)}</span>
                </div>
                <p class="ny-note">${linkHadith(this.t('nyDesc'))}</p>
                <div class="ny-actions">
                    ${showing ? '' : html`<button class="btn ghost" @click=${() => { this.hy = y; this.hm = 1; this.picked = date; this.followToday = false; }}>${this.t('nyShow')}</button>`}
                    <button class="btn" @click=${() => this.newYearIcs()}>${this.t('nyRemind')}</button>
                </div>
                <small class="ny-hint">${this.t('nyHint')}</small>
            </section>`;
    }

    shift(n) {
        let m = this.hm + n, y = this.hy;
        if (m < 1) { m = 12; y--; }
        if (m > 12) { m = 1; y++; }
        this.hy = y;
        this.hm = m;
        this.picked = null;
        this.followToday = false;
    }

    eventsOn(h) {
        return EVENTS.filter(e => e.m === h.m && (e.d === h.d || (e.d === 11 && e.m === 12 && h.d >= 11 && h.d <= 13)));
    }

    upcoming() {
        const today = utcToday();
        const out = [];
        for (let i = 0; i < 400 && out.length < 8; i++) {
            const d = new Date(today.getTime() + i * DAY);
            const h = hijri(d);
            for (const e of EVENTS) if (e.m === h.m && e.d === h.d) out.push({ e, d, days: i });
        }
        return out;
    }

    /** Events in history for the shown month: earlier prophets first, then by year. */
    history() {
        const key = e => (e.y === 0 ? -1000 : e.y) * 100 + (e.d || 0);
        return HISTORY.filter(e => e.m === this.hm).sort((a, b) => key(a) - key(b));
    }

    era(e) {
        const y = n => this.digitsIn(String(n));
        if (e.y === 0) return this.t('prophets');
        const ce = this.t('ce', { y: y(gregYear(e)) });
        return `${e.y < 0 ? this.tn('bh', -e.y, { y: y(-e.y) }) : this.t('ah', { y: y(e.y) })} · ${ce}`;
    }

    // /at-taqwim-al-hijri/#events (from the home page) opens at the events.
    firstUpdated() {
        if (location.hash === '#events') requestAnimationFrame(() => this.renderRoot.querySelector('#events')?.scrollIntoView());
    }

    render() {
        const start = monthStart(this.hy, this.hm);
        const h0 = { y: this.hy, m: this.hm };
        const days = [];
        for (let d = start; hijri(d).m === this.hm; d = new Date(d.getTime() + DAY)) days.push(d);
        const firstDow = this.lang === 'ar' ? 6 : this.lang === 'fr' ? 1 : 0;
        const lead = (start.getUTCDay() - firstDow + 7) % 7;
        const wd = this.t('weekdays');
        const todayMs = utcToday().getTime();
        const history = this.history();
        const gregRange = `${this.gregLabel(days[0], { month: 'short', day: 'numeric' })} – ${this.gregLabel(days[days.length - 1], { month: 'short', day: 'numeric', year: 'numeric' })}`;

        return html`
            <bb-app-bar app="calendar">
                <button slot="actions" class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')}
                        @click=${() => shareContent({ text: this.hijriLabel(utcToday()) })}>${icon('share')}</button>
            </bb-app-bar>
            <main>
                <section class="hero">
                    <small>${this.t('today')}</small>
                    <strong>${this.hijriLabel(utcToday())}</strong>
                    <span>${this.gregLabel(utcToday())}</span>
                    <a class="chip times" href="/mawaqit-as-salat/">${icon('schedule')}${this.t('times')}</a>
                </section>

                <section class="month card">
                    <header>
                        <button class="icon-btn" @click=${() => this.shift(-1)} aria-label=${this.t('prevMonth')}>${icon('chevron_left', 'flip')}</button>
                        <h2>${this.hijriLabel(start, { month: 'long', year: 'numeric' })}<small>${gregRange}</small></h2>
                        <button class="icon-btn" @click=${() => this.shift(1)} aria-label=${this.t('nextMonth')}>${icon('chevron_right', 'flip')}</button>
                    </header>
                    <div class="grid">
                        ${[0, 1, 2, 3, 4, 5, 6].map(i => html`<span class="wd">${wd[(i + firstDow) % 7]}</span>`)}
                        ${Array.from({ length: lead }, () => html`<span></span>`)}
                        ${days.map(d => {
                            const h = hijri(d);
                            const ev = this.eventsOn(h);
                            const dow = d.getUTCDay();
                            const cls = [
                                d.getTime() === todayMs ? 'today' : '',
                                h.d >= 13 && h.d <= 15 ? 'white' : '',
                                ev.length ? 'event' : '',
                                h.m === 1 && h.d === 1 ? 'newyear' : '',
                                this.picked?.getTime() === d.getTime() ? 'picked' : ''
                            ].join(' ');
                            return html`
                                <button class="cell ${cls}" @click=${() => (this.picked = d)}
                                        title=${h.m === 1 && h.d === 1 ? this.t('newYear', { y: this.digitsIn(String(h.y)) }) : ''}>
                                    ${h.m === 1 && h.d === 1 ? html`<span class="icon ny" aria-hidden="true">celebration</span>` : ''}
                                    <b>${this.num(h.d)}</b>
                                    <small>${this.gregLabel(d, { day: 'numeric', month: 'short' })}</small>
                                    ${dow === 1 || dow === 4 ? html`<span class="dot"></span>` : ''}
                                </button>`;
                        })}
                    </div>
                    <div class="legend">
                        <span><i style="background:color-mix(in srgb, var(--bb-accent) 30%, var(--bb-surface))"></i>${this.t('white')}</span>
                        <span><i style="background:var(--bb-primary);width:6px;height:6px;border-radius:50%"></i>${this.t('monThu')}</span>
                        ${h0.m === 1 ? html`<span><i style="box-shadow:inset 0 0 0 2px var(--bb-accent)"></i>${this.t('newYear', { y: this.digitsIn(String(h0.y)) })}</span>` : ''}
                    </div>
                </section>

                ${this.renderNewYear()}

                ${this.picked ? html`
                    <section class="card detail">
                        ${icon('event')}
                        <span class="txt">
                            <strong>${this.hijriLabel(this.picked)}</strong>
                            <small>${this.gregLabel(this.picked)}</small>
                            ${this.eventsOn(hijri(this.picked)).map(e => html`<small>${icon(e.icon)} ${pick(e.name, this.lang)}</small>`)}
                        </span>
                    </section>` : ''}

                <section>
                    <h3>${this.t('history', { month: this.hijriLabel(start, { month: 'long' }) })}</h3>
                    ${history.length ? html`
                        <ul class="events history">
                            ${history.map(e => html`
                                <li class="card">
                                    ${icon(e.y === 0 ? 'menu_book' : 'history_edu')}
                                    <span class="txt">
                                        <strong>${ayahsIn(pick(e.name, this.lang))}</strong>
                                        <small>${this.era(e)}${e.approx ? html` · <em>${this.t('approx')}</em>` : ''}</small>
                                    </span>
                                    <span class="when">${e.d ? this.hijriLabel(new Date(start.getTime() + (e.d - 1) * DAY), { day: 'numeric', month: 'short' }) : this.t('inMonth')}</span>
                                </li>`)}
                        </ul>` : html`<p class="note">${this.t('noHistory')}</p>`}
                </section>

                <section id="events"><bb-events></bb-events></section>
                <section><siyam-app embedded></siyam-app></section>

                <section>
                    <h3>${this.t('upcoming')}</h3>
                    <ul class="events">
                        ${this.upcoming().map(({ e, d, days }) => html`
                            <li class="card">
                                ${icon(e.icon)}
                                <span class="txt">
                                    <strong>${ayahsIn(pick(e.name, this.lang))}</strong>
                                    <small>${this.hijriLabel(d, { day: 'numeric', month: 'long' })} · ${this.gregLabel(d, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</small>
                                </span>
                                <span class="when">${days === 0 ? this.t('today') : days === 1 ? this.t('tomorrow') : this.tn('inDays', days)}</span>
                            </li>`)}
                    </ul>
                </section>

                ${this.renderConverter()}
                <p class="note">${this.t('note')}</p>
            </main>
        `;
    }
}

customElements.get('calendar-app') || customElements.define('calendar-app', CalendarApp);
