import { html, css } from './lib/lit.js';
import { salatNow, onWake } from './lib/salat-now.js';
import { findApps } from './lib/find-apps.js';
import { moments } from './lib/now.js';
import { currentWeather } from './lib/weather.js';
import './lib/salat-now-card.js';
import { I18nElement, pick, pluralForm } from './lib/i18n.js';
import { base, icon, toast, SectionSpy } from './lib/ui.js';
import { APPS, GROUPS, appById, isShown, isRemembered, groupApps, freshUrl, kidsMode, simpleMode, setMode, KIDS_HIDDEN_GROUPS } from './lib/apps.js';
import { getProgress, store } from './lib/store.js';
import { nearestOccasion } from './lib/events.js';
import { hijri, utcDay, formatHijri, CAL } from './lib/hijri.js';
import { BRAND } from './lib/brand.js';
import { fold } from './lib/fold.js';

// Featured apps, by the Hijri date (Umm al-Qura) and the weekday. A season lists apps (with an optional
// deep link and label); the section is hidden when no season applies.
const t3 = (en, ar, fr) => ({ en, ar, fr });
const SEASONS = [
    { when: h => h.m === 9 && h.d < 20, name: t3('Ramadan', 'رمضان', 'Ramadan'),
      apps: [{ id: 'ramadan' }, { id: 'sawm', path: '/ramadan-was-siyam/#day', label: t3('A day in Ramadan', 'يومك في رمضان', 'Une journée de Ramadan') }, { id: 'quran' }, { id: 'khatma' }, { id: 'tracker' }, { id: 'duas' }] },
    { when: h => h.m === 9 && h.d >= 20, name: t3('The last ten nights of Ramadan', 'العشر الأواخر من رمضان', 'Les dix dernières nuits du Ramadan'),
      apps: [{ id: 'ramadan' }, { id: 'qadr', path: '/surat-al-qadr/#deeds', label: t3('Laylat al-Qadr: what to do', 'أعمال ليلة القدر', 'La Nuit du Destin : que faire') }, { id: 'duas' }, { id: 'zakat', path: '/az-zakat/?view=guide&sec=fitr', label: t3('Zakat al-fitr', 'زكاة الفطر', 'Zakat al-fitr') }, { id: 'eid' }, { id: 'khatma' }] },
    { when: h => h.m === 10 && h.d === 1, name: t3('Eid al-Fitr', 'عيد الفطر', 'Aïd al-Fitr'),
      apps: [{ id: 'eid' }, { id: 'siyam', label: t3('Six days of Shawwal', 'ست من شوال', 'Six jours de Chawwal') }, { id: 'sawm', path: '/ramadan-was-siyam/#after', label: t3('After Ramadan', 'ثم ماذا بعد رمضان؟', 'Et après le Ramadan ?') }] },
    { when: h => h.m === 10 && h.d > 1, name: t3('Shawwal', 'شوال', 'Chawwal'),
      apps: [{ id: 'siyam', label: t3('Six days of Shawwal', 'ست من شوال', 'Six jours de Chawwal') }, { id: 'sawm', path: '/ramadan-was-siyam/#after', label: t3('After Ramadan', 'ثم ماذا بعد رمضان؟', 'Et après le Ramadan ?') }] },
    { when: h => h.m === 12 && h.d <= 13, name: t3('The days of Dhu al-Hijja', 'أيام ذي الحجة', 'Les jours de Dhou al-Hijja'),
      apps: [{ id: 'dhulhijja' }, { id: 'dhulhijja', path: '/ashr-dhil-hijja/#arafah', label: t3('The day of Arafah', 'يوم عرفة', 'Le jour de ʿArafa') }, { id: 'hajj' }, { id: 'eid' },
             { id: 'zakat', path: '/az-zakat/?view=guide&sec=adha', label: t3('The Eid sacrifice', 'الأضحية', 'Le sacrifice de l’Aïd') }] },
    { when: h => h.m === 1 && h.d <= 10, name: t3('Muharram', 'محرّم', 'Mouharram'),
      apps: [{ id: 'muharram' }, { id: 'ashura' }, { id: 'siyam' }] },
    { when: h => h.m === 7, name: t3('Rajab, a sacred month', 'رجب، شهر حرام', 'Rajab, un mois sacré'),
      apps: [{ id: 'rajab' }, { id: 'siyam' }, { id: 'khatma' }] },
    { when: h => h.m === 8 && h.d < 15, name: t3('Shaʿban, the month people neglect', 'شعبان، شهر يغفل عنه الناس', 'Chaʿban, le mois que l’on néglige'),
      apps: [{ id: 'shaban' }, { id: 'siyam' }, { id: 'khatma' }] },
    { when: h => h.m === 8 && h.d >= 15, name: t3('Ramadan is coming', 'رمضان على الأبواب', 'Le Ramadan approche'),
      apps: [{ id: 'ramadan' }, { id: 'shaban', path: '/shahr-shaban/#ramadan', label: t3('Getting ready for Ramadan', 'الاستعداد لرمضان', 'Se préparer au Ramadan') }, { id: 'siyam' }, { id: 'khatma' }] },
    { when: h => h.m === 2, name: t3('Safar', 'صفر', 'Safar'), apps: [{ id: 'shahrsafar' }, { id: 'siyam' }] },
    { when: h => h.m === 3, name: t3('Rabiʿ al-Awwal', 'ربيع الأول', 'Rabiʿ al-Awwal'), apps: [{ id: 'rabi1' }, { id: 'hubb' }, { id: 'sira' }] },
    { when: h => h.m === 4, name: t3('Rabiʿ al-Akhir', 'ربيع الآخر', 'Rabiʿ al-Akhir'), apps: [{ id: 'rabi2' }, { id: 'wird' }] },
    { when: h => h.m === 5, name: t3('Jumada al-Ula', 'جمادى الأولى', 'Joumada al-Oula'), apps: [{ id: 'jumada1' }, { id: 'siyam' }] },
    { when: h => h.m === 6, name: t3('Jumada al-Akhira', 'جمادى الآخرة', 'Joumada al-Akhira'), apps: [{ id: 'jumada2' }, { id: 'rajab' }] },
    { when: h => h.m === 11, name: t3('Dhu al-Qaʿda, a sacred month', 'ذو القعدة، شهر حرام', 'Dhou al-Qaʿda, un mois sacré'), apps: [{ id: 'dhulqada' }, { id: 'hajj' }, { id: 'dhulhijja' }] },
    { when: h => h.m === 12 && h.d > 13, name: t3('Dhu al-Hijja', 'ذو الحجة', 'Dhou al-Hijja'), apps: [{ id: 'shahrhijja' }, { id: 'muharram' }] },
    { when: (h, wd) => wd === 5, name: t3('Friday', 'يوم الجمعة', 'Vendredi'),
      apps: [{ id: 'kahf' }, { id: 'jumua' }, { id: 'duas' }] }
];

const MAX_FAVORITES = 3;

const hijriParts = date => hijri(utcDay(date));

export class HomeApp extends I18nElement {
    static properties = { group: { state: true }, now: { state: true }, favorites: { state: true }, find: { state: true } };

    static strings = {
        en: {
            greeting: 'Assalamu alaikum',
            kidsGreeting: 'Assalamu alaikum, young Muslim!',
            kidsTagline: 'Learn, play and grow closer to Allah — one app at a time.',
            simpleTagline: 'The essentials of every day: the prayer, the Quran and remembrance.',
            showAll: 'Show every app',
            tagline: 'Islamic apps to read, remember and practise — in Arabic, English and French.',
            today: 'Today', tomorrow: 'Tomorrow', sections: 'All sections', nowTitle: 'Now', allNow: 'All the moments of the day', prayerIn: '{p} in {n} min',
            featured: 'Featured', favorites: 'My favourites', addFav: 'Add to favourites', removeFav: 'Remove from favourites', favFull: 'Up to 3 favourites: remove one first.',
            continue: 'Continue where you left off',
            findPh: 'Find an app, or search the Quran and adhkar…', findAll: 'Search the Quran, adhkar and hadith for “{q}”', findApps: 'Apps', findNone: 'No app by that name.', clear: 'Clear',
            nextPrayer: 'Next prayer',
            footer: 'May Allah accept from us and from you. Do not forget us in your prayers.',
            ago: { now: 'just now', m: '{n} min ago', h: '{n} h ago', d: '{n} d ago' }
        },
        ar: {
            greeting: 'السلام عليكم ورحمة الله',
            kidsGreeting: 'السلام عليكم يا بطل!',
            kidsTagline: 'تعلّم والعب واقترب من الله، تطبيقاً بعد تطبيق.',
            simpleTagline: 'أساسيات كل يوم: الصلاة والقرآن والذكر.',
            showAll: 'عرض كل التطبيقات',
            tagline: 'تطبيقات إسلامية للقراءة والذكر والعبادة — بالعربية والإنجليزية والفرنسية.',
            today: 'اليوم', tomorrow: 'غدًا', sections: 'كل الأقسام', nowTitle: 'الآن', allNow: 'كل أوقات اليوم', prayerIn: '{p} بعد {n} دقيقة',
            featured: 'مقترحات اليوم', favorites: 'مفضّلتي', addFav: 'أضف إلى المفضلة', removeFav: 'أزل من المفضلة', favFull: 'ثلاثة تطبيقات مفضّلة على الأكثر: أزل واحدًا أولًا.',
            continue: 'تابع من حيث توقفت',
            findPh: 'ابحث عن تطبيق، أو في القرآن والأذكار…', findAll: 'ابحث عن «{q}» في القرآن والأذكار والأحاديث', findApps: 'التطبيقات', findNone: 'لا تطبيق بهذا الاسم.', clear: 'امسح',
            nextPrayer: 'الصلاة القادمة',
            footer: 'تقبّل الله منا ومنكم 🤲🏻 لا تنسونا من صالح دعائكم',
            ago: {
                now: 'الآن',
                m: { one: 'منذ دقيقة', two: 'منذ دقيقتين', few: 'منذ {n} دقائق', many: 'منذ {n} دقيقة' },
                h: { one: 'منذ ساعة', two: 'منذ ساعتين', few: 'منذ {n} ساعات', many: 'منذ {n} ساعة' },
                d: { one: 'منذ يوم', two: 'منذ يومين', few: 'منذ {n} أيام', many: 'منذ {n} يوماً' }
            }
        },
        fr: {
            greeting: 'Assalamou alaykoum',
            kidsGreeting: 'Assalamou alaykoum, jeune musulman !',
            kidsTagline: 'Apprends, joue et rapproche-toi d’Allah — une application à la fois.',
            simpleTagline: 'L’essentiel de chaque jour : la prière, le Coran et le rappel.',
            showAll: 'Voir toutes les applications',
            tagline: 'Des applications islamiques pour lire, invoquer et pratiquer — en arabe, anglais et français.',
            today: 'Aujourd’hui', tomorrow: 'Demain', sections: 'Toutes les sections', nowTitle: 'Maintenant', allNow: 'Tous les moments de la journée', prayerIn: '{p} dans {n} min',
            featured: 'À la une', favorites: 'Mes favoris', addFav: 'Ajouter aux favoris', removeFav: 'Retirer des favoris', favFull: 'Trois favoris au plus : retirez-en un d’abord.',
            continue: 'Reprendre là où vous étiez',
            findPh: 'Trouver une app, ou chercher dans le Coran et les adhkar…', findAll: 'Chercher « {q} » dans le Coran, les adhkar et les hadiths', findApps: 'Applications', findNone: 'Aucune application de ce nom.', clear: 'Effacer',
            nextPrayer: 'Prochaine prière',
            footer: "Qu'Allah accepte de nous et de vous. Ne nous oubliez pas dans vos invocations.",
            ago: { now: "à l'instant", m: 'il y a {n} min', h: 'il y a {n} h', d: 'il y a {n} j' }
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; }
        main {
            max-width: var(--bb-max);
            margin: 0 auto;
            padding: 24px var(--bb-gutter) 48px;
            display: flex;
            flex-direction: column;
            gap: 36px;
        }

        .hero {
            position: relative;
            overflow: hidden;
            border-radius: var(--bb-radius-lg);
            padding: clamp(24px, 5vw, 48px);
            background:
                radial-gradient(120% 140% at 100% 0%, rgba(60, 190, 197, .35), transparent 55%),
                linear-gradient(135deg, #1f8a90, #0f5960);
            color: #fff;
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 18px;
        }
        .hero::after {
            /* eight-point star pattern */
            content: '';
            position: absolute;
            inset: 0;
            opacity: .12;
            pointer-events: none;
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Cg fill='none' stroke='white' stroke-width='1.2'%3E%3Crect x='18' y='18' width='28' height='28'/%3E%3Crect x='18' y='18' width='28' height='28' transform='rotate(45 32 32)'/%3E%3C/g%3E%3C/svg%3E");
        }
        .hero > * { position: relative; z-index: 1; }
        .hero .greet { font-size: .95rem; opacity: .9; font-weight: 600; }
        .hero h1 {
            font-size: clamp(2rem, 1.4rem + 3vw, 3.2rem);
            line-height: 1.15;
            font-weight: 700;
        }
        .hero h1 .ar { font-weight: 600; }
        .hero p { max-width: 58ch; opacity: .92; font-size: 1.05rem; line-height: 1.6; }
        .hero .facts { display: flex; flex-wrap: wrap; gap: 8px; }
        /* Find an app as you type; Enter searches the whole site. */
        .find { display: flex; align-items: center; gap: 8px; max-width: 560px; padding-block: 0; padding-inline: 14px 6px; min-height: 50px; border-radius: 999px;
            background: rgba(255, 255, 255, .95); color: #1d2b2c; box-shadow: 0 8px 24px rgba(0, 0, 0, .14); }
        .find .icon { color: #0f5960; }
        .find input { flex: 1; min-width: 0; border: 0; background: none; font: inherit; font-size: 1rem; color: inherit; outline: none; padding: 12px 0; }
        .find input::placeholder { color: #6b7778; }
        .find input::-webkit-search-cancel-button { display: none; }
        .find button { width: 40px; height: 40px; border-radius: 50%; border: 0; background: none; color: #6b7778; cursor: pointer; display: grid; place-items: center; }
        .find:focus-within { box-shadow: 0 0 0 3px rgba(255, 255, 255, .45), 0 8px 24px rgba(0, 0, 0, .14); }
        .found { display: grid; gap: 12px; }
        .found h2 { margin: 0; }
        .found .everywhere { display: flex; align-items: center; gap: 10px; padding: 14px 16px; color: inherit; text-decoration: none; font-weight: 600; }
        .found .everywhere .icon { color: var(--bb-primary); }
        .found .everywhere:hover { border-color: var(--bb-primary); }
        .found .none { color: var(--bb-muted); margin: 0; }
        /* The occasion of today or tomorrow, right under the welcome. */
        .occasion { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 12px; padding: 12px 16px; margin-top: -8px;
            color: inherit; text-decoration: none; border-inline-start: 4px solid var(--k); }
        .occasion .badge { width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center; color: var(--k);
            background: color-mix(in srgb, var(--k) 14%, transparent); }
        .occasion .txt { display: grid; gap: 1px; min-width: 0; }
        .occasion small { color: var(--bb-muted); font-weight: 600; font-size: .8rem; }
        .occasion strong { font-size: 1rem; line-height: 1.5; }
        .occasion > .icon { color: var(--bb-muted); }
        .occasion:hover { border-color: var(--k); }
        /* The sections as tiles, on a phone. */
        #sections { scroll-margin-top: calc(var(--bb-bar-h) + 10px); }
        .tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .tiles a { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 8px; min-height: 60px; padding: 8px 10px; }
        .tiles .icon { color: color-mix(in srgb, var(--c) 70%, var(--bb-text)); }
        .tiles b { font-size: .9rem; line-height: 1.35; font-weight: 600; overflow-wrap: anywhere; }
        .tiles small { color: var(--bb-muted); font-size: .78rem; }
        .sections .chip.all { font-weight: 700; }
        .back-all { margin-top: 12px; min-height: 44px; width: 100%; justify-content: center; font-weight: 600; }
        /* «Now»: the prayer of the hour, the moments on now, and the link to all of them, spaced as one block. */
        section.now { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
        section.now > h2 { margin: 0; }
        .all-now { justify-self: start; text-decoration: none; color: var(--bb-muted); }
        .all-now:hover { color: var(--bb-text); }
        .hero .chip {
            background: rgba(255, 255, 255, .16);
            border-color: rgba(255, 255, 255, .25);
            color: #fff;
            backdrop-filter: blur(6px);
        }
        .hero a.chip:hover { background: rgba(255, 255, 255, .26); }

        h2 {
            font-size: 1.15rem;
            font-weight: 700;
            margin-bottom: 14px;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        h2 .icon { color: var(--bb-primary); }
        /* A section's colour as text: mixed with the text colour so it reads on light and dark themes. */
        .group h2 .icon { color: color-mix(in srgb, var(--c) 70%, var(--bb-text)); }
        .group { scroll-margin-top: calc(var(--bb-bar-h) + 64px); }
        .show-all { display: flex; justify-content: center; margin: 8px 0 0; }
        .sections {
            position: sticky;
            top: var(--bb-bar-h);
            z-index: 5;
            display: flex;
            gap: 8px;
            overflow-x: auto;
            scrollbar-width: none;
            margin-inline: calc(-1 * var(--bb-gutter));
            padding: 10px var(--bb-gutter);
            background: color-mix(in srgb, var(--bb-bg) 90%, transparent);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            --fade: linear-gradient(var(--fade-dir, to right), transparent, #000 var(--bb-gutter), #000 calc(100% - 48px), transparent);
            mask-image: var(--fade);
            -webkit-mask-image: var(--fade);
        }
        .sections:dir(rtl) { --fade-dir: to left; }
        .sections::-webkit-scrollbar { display: none; }
        .sections .chip { flex: none; }
        .sections .chip .icon { color: color-mix(in srgb, var(--c) 70%, var(--bb-text)); }
        .sections .chip:hover { border-color: var(--c); }
        /* The section in view: its chip is lit, and kept in sight in the bar. */
        .sections .chip.on { border-color: var(--c); background: color-mix(in srgb, var(--c) 16%, var(--bb-elevated)); font-weight: 700; }

        .continue {
            display: flex;
            gap: 12px;
            overflow-x: auto;
            padding-bottom: 6px;
            scroll-snap-type: x mandatory;
        }
        .continue a {
            scroll-snap-align: start;
            flex: 0 0 min(280px, 78vw);
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 14px;
            transition: border-color .2s, transform .2s;
        }
        .continue a:hover { border-color: var(--bb-primary); transform: translateY(-2px); }
        .continue .txt { display: flex; flex-direction: column; min-width: 0; line-height: 1.35; }
        .continue .txt strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .continue .txt small { color: var(--bb-muted); }

        .logo {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 44px;
            height: 44px;
            border-radius: var(--bb-radius);
            color: #fff;
            background: var(--c);
            flex: none;
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
            gap: 14px;
        }
        .app {
            position: relative;
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding: 20px;
            overflow: hidden;
            transition: transform .25s var(--bb-ease), border-color .25s, box-shadow .25s;
            animation: rise .5s var(--bb-ease) both;
        }
        .app::before {
            content: '';
            position: absolute;
            inset: 0;
            background: radial-gradient(120% 90% at 100% 0, color-mix(in srgb, var(--c) 14%, transparent), transparent 60%);
            pointer-events: none;
        }
        .app:hover {
            transform: translateY(-4px);
            border-color: color-mix(in srgb, var(--c) 60%, var(--bb-border));
            box-shadow: var(--bb-shadow);
        }
        .app h3 { font-size: 1.1rem; font-weight: 700; padding-inline-end: 34px; }
        .favs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
        .events { padding: 16px 16px 12px; }
        .favs a { display: grid; justify-items: center; gap: 8px; padding: 14px 8px; text-align: center; color: inherit; text-decoration: none;
            transition: border-color .2s, transform .2s; }
        .favs a:hover { border-color: var(--c); transform: translateY(-2px); }
        .favs strong { font-size: .9rem; line-height: 1.35; }
        .fav { position: absolute; top: 12px; inset-inline-end: 12px; z-index: 1; color: var(--bb-muted); }
        .fav.on { color: var(--bb-accent); }
        .fav .icon { font-size: 22px; }
        .season { display: inline-flex; align-items: center; gap: 4px; font-size: .78rem; font-weight: 600; padding: 2px 10px;
            border-radius: 999px; color: var(--bb-primary-strong); background: var(--bb-primary-soft); margin-inline-start: 4px; }
        .app p { color: var(--bb-muted); line-height: 1.55; font-size: .95rem; flex: 1; }

        /* Kids mode: a warm hero and big, colourful tiles with a short line each. */
        :host([kids]) .hero {
            background:
                radial-gradient(90% 120% at 100% 0%, rgba(255, 214, 102, .55), transparent 55%),
                radial-gradient(80% 120% at 0% 100%, rgba(76, 187, 136, .45), transparent 60%),
                linear-gradient(135deg, #f08a3e, #d9522f);
        }
        :host([kids]) .grid { grid-template-columns: repeat(auto-fill, minmax(165px, 1fr)); gap: 16px; }
        :host([kids]) .app {
            align-items: center;
            text-align: center;
            gap: 10px;
            padding: 22px 14px 18px;
            background: color-mix(in srgb, var(--c) 13%, var(--bb-elevated));
            border: 2px solid color-mix(in srgb, var(--c) 32%, transparent);
        }
        :host([kids]) .app::before { display: none; }
        :host([kids]) .app:hover { transform: translateY(-4px) rotate(-1deg); }
        :host([kids]) .app .logo { width: 64px; height: 64px; border-radius: 22px; box-shadow: 0 6px 16px color-mix(in srgb, var(--c) 35%, transparent); }
        :host([kids]) .app .logo .icon { font-size: 34px; }
        :host([kids]) .app h3 { padding-inline-end: 0; font-size: 1.05rem; }
        :host([kids]) .app p { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-size: .88rem; }
        :host([kids]) .group h2 { font-size: 1.3rem; }
        :host([kids]) .sections .chip { padding-block: 8px; }

        /* Phones: each app a row (icon, name, two lines), about half the height of a card, so a section fits a screen. */
        @media (max-width: 600px) {
            main { gap: 28px; }
            .hero { gap: 14px; }
            .hero p { font-size: .98rem; }
            :host(:not([kids])) .grid { grid-template-columns: minmax(0, 1fr); gap: 10px; }
            :host(:not([kids])) .app { display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 14px; row-gap: 2px; align-items: center; padding: 14px 16px; }
            :host(:not([kids])) .app .logo { grid-row: span 2; width: 42px; height: 42px; align-self: center; }
            :host(:not([kids])) .app h3 { font-size: 1.02rem; }
            :host(:not([kids])) .app p { font-size: .88rem; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
            :host(:not([kids])) .app:hover { transform: none; }
            .fav { top: 8px; inset-inline-end: 8px; }
            footer .credits { display: inline-block; padding: 8px 6px; }
        }

        footer {
            text-align: center;
            padding: 28px var(--bb-gutter) calc(28px + env(safe-area-inset-bottom));
            color: var(--bb-muted);
            border-top: 1px solid var(--bb-border);
            font-size: .92rem;
            line-height: 1.8;
        }

        footer .credits { color: var(--bb-primary); font-weight: 600; }

        @keyframes rise { from { opacity: 0; transform: translateY(12px); } }
    `];

    constructor() {
        super();
        this.progress = getProgress().filter(p => isRemembered(appById(p.app))).slice(0, 6);
        this.favorites = store.get('favorites', []).filter(id => isRemembered(appById(id))).slice(0, MAX_FAVORITES);
        this.now = new Date();
        this.find = '';
        this.phone = window.matchMedia('(max-width: 600px)');
        this.group = '';
        if (this.tiled) this.group = this.shownGroups().find(g => g.id === location.hash.slice(1))?.id || '';
        // The section in view lights its chip in the bar of sections (lib/ui.js).
        this.spy = new SectionSpy(this, 'section.group', 0.4);
    }

    /** On a phone the sections are tiles, and one opens at a time (/#hajj); elsewhere, and in the two short modes, all are listed. */
    get tiled() { return this.phone.matches && !kidsMode() && !simpleMode(); }

    /** Phone: opens a section, or shows the tiles again ('') where the reader left them. */
    openGroup(id) {
        const had = this.group;
        if (!had) this.tilesY = scrollY;
        this.group = this.shownGroups().some(g => g.id === id) ? id : '';
        this.updateComplete.then(() => {
            if (this.group) this.scrollToGroup(this.group, 'instant');
            else if (had && this.tilesY) scrollTo({ top: this.tilesY, behavior: 'instant' });
            else if (had) this.scrollToGroup('sections', 'instant');
            this.spy.onScroll();
        });
    }

    /** «All sections»: back in history when a tile opened the section, so the phone's Back does not pass twice. */
    closeGroup(e) {
        e.preventDefault();
        if (this.viaTile) return history.back();
        history.replaceState(history.state, '', location.pathname + location.search);
        this.openGroup('');
    }

    renderTiles() {
        return html`<section id="sections">
            <h2>${icon('apps')}${this.t('sections')}</h2>
            <nav class="tiles" aria-label=${this.t('sections')}>${this.shownGroups().map(g => html`
                <a class="card" href="#${g.id}" style="--c:${this.groupColor(g)}">${icon(g.icon)}<b>${pick(g.name, this.lang)}</b><small>${this.num(groupApps(g.id).filter(isShown).length)}</small></a>`)}</nav>
        </section>`;
    }

    renderGroups() {
        const tiled = this.tiled, groups = this.shownGroups();
        if (tiled && !this.group) return this.renderTiles();
        const lit = tiled ? this.group : this.spy.active;
        return html`
                <nav class="sections pinned" aria-label=${this.t('sections')}>
                    ${tiled ? html`<a class="chip all" href="/" @click=${this.closeGroup}>${icon('apps')}${this.t('sections')}</a>` : ''}
                    ${groups.map(g => html`<a class="chip ${lit === g.id ? 'on' : ''}" aria-current=${lit === g.id ? 'true' : 'false'} href="#${g.id}" @click=${e => this.goGroup(e, g.id)} style="--c:${this.groupColor(g)}">${icon(g.icon)}${pick(g.name, this.lang)}</a>`)}
                </nav>

                ${groups.filter(g => !tiled || g.id === this.group).map(group => html`
                    <section id=${group.id} class="group" style="--c:${this.groupColor(group)}">
                        <h2>${icon(group.icon)}${pick(group.name, this.lang)}</h2>
                        <div class="grid">${groupApps(group.id).filter(isShown).map((app, i) => this.card(app, { delay: i }))}</div>
                        ${tiled ? html`<a class="chip back-all" href="/" @click=${this.closeGroup}>${this.t('sections')}</a>` : ''}
                    </section>`)}`;
    }

    renderOccasion() {
        const r = nearestOccasion();
        if (!r) return '';
        return html`<a class="card occasion" href="/at-taqwim-al-hijri/#events" style="--k:${r.e.color}">
            <span class="badge">${icon(r.e.icon)}</span>
            <span class="txt"><small>${this.t(r.from ? 'tomorrow' : 'today')}</small><strong>${pick(r.e.name, this.lang)}</strong></span>
            ${icon('chevron_right', 'flip')}
        </a>`;
    }

    /** The apps whose name (in any language), keywords or description has the words typed, names first. */
    foundApps(q) {
        return findApps(q, this.lang).map(x => x.a);
    }

    /** Enter: the whole site's search, with the words. */
    searchAll(e) {
        e.preventDefault();
        const q = this.find.trim();
        if (q) location.href = `/al-bahth-ash-shamil/?q=${encodeURIComponent(q)}`;
    }

    connectedCallback() {
        super.connectedCallback();
        this.toggleAttribute('kids', kidsMode());
        // The banner's clock: ticks on the minute.
        const tick = () => {
            clearTimeout(this._clock);
            this.now = new Date();
            this._clock = setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
        };
        tick();
        this._unwake = onWake(tick);
        // A phone turned on its side may pass from the tiles to the full list.
        this._onPhone = () => { this.group = this.tiled ? this.group : ''; this.requestUpdate(); };
        this.phone.addEventListener('change', this._onPhone);
        // The weather for the «Now» of rain and heat (only with a city saved in Prayer times).
        currentWeather().then(w => w && this.requestUpdate());
    }

    disconnectedCallback() {
        clearTimeout(this._clock);
        this._unwake?.();
        this.phone.removeEventListener('change', this._onPhone);
        window.removeEventListener('hashchange', this._onHash);
        super.disconnectedCallback();
    }

    // The sections live in the shadow root, where the browser's own #id jump cannot reach them:
    // scroll to them here, on a chip click, on a link opened with #id, and on Back/Forward.
    firstUpdated() {
        this._onHash = () => {
            const id = location.hash.slice(1);
            if (!this.tiled) return this.scrollToGroup(id, 'smooth');
            this.viaTile = !!id && (this.viaTile || !this.group);
            this.openGroup(id);
        };
        window.addEventListener('hashchange', this._onHash);
        const id = location.hash.slice(1);
        // Coming back from an app, lib/scroll.js returns to where the reader was in the section.
        if (id && performance.getEntriesByType?.('navigation')[0]?.type !== 'back_forward') {
            // Again once the cards and fonts have laid out, which moves the target; stop as soon as the
            // reader scrolls on their own, so the page never pulls them back.
            const timers = [60, 400, 1200].map(ms => setTimeout(() => this.scrollToGroup(id, 'auto'), ms));
            const stop = () => {
                timers.forEach(clearTimeout);
                ['wheel', 'touchstart', 'keydown'].forEach(t => window.removeEventListener(t, stop));
            };
            ['wheel', 'touchstart', 'keydown'].forEach(t => window.addEventListener(t, stop, { passive: true }));
            setTimeout(stop, 1500);
        }
    }

    scrollToGroup(id, behavior = 'smooth') {
        const el = id && this.renderRoot.getElementById?.(id);
        if (!el) return false;
        el.scrollIntoView({ behavior, block: 'start' });
        return true;
    }

    goGroup(e, id) {
        if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        if (this.tiled) {
            history.replaceState(history.state, '', `#${id}`);
            this.openGroup(id);
        } else if (this.scrollToGroup(id)) history.replaceState(history.state, '', `#${id}`);
    }

    hijriToday() {
        try {
            return formatHijri(this.locale(CAL), utcDay(this.now));
        } catch {
            return '';
        }
    }

    // Uses the timings cached by the prayer app for today, if any.
    nextPrayer() {
        const cache = store.get('prayer.cache');
        const today = new Date().toDateString();
        if (!cache || cache.day !== today) return null;
        const now = new Date();
        const mins = now.getHours() * 60 + now.getMinutes();
        const order = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
        for (const name of order) {
            const [h, m] = (cache.timings[name] || '').split(':').map(Number);
            if (h * 60 + m > mins) return { name, time: cache.timings[name], label: cache.labels?.[this.lang]?.[name] || name };
        }
        return null;
    }

    /** What fits this moment, in order: the coming prayer, then the moments of lib/now.js that are on now. */
    nowItems() {
        const now = this.now;
        const items = [], seen = new Set();
        const add = (id, label, path) => {
            const app = appById(id);
            path = path || app?.path;
            if (!isShown(app) || seen.has(path)) return;
            seen.add(path);
            items.push({ app, label, path });
        };
        // The coming prayer, in the hour before it.
        const next = this.nextPrayer();
        if (next) {
            const [h, m] = next.time.split(':').map(Number);
            const mins = h * 60 + m - (now.getHours() * 60 + now.getMinutes());
            if (mins <= 60) add('prayer', this.t('prayerIn', { p: next.label, n: this.num(mins) }));
        }
        const span = x => { const m = Math.max(0, Math.round(x * 60)); return this.digitsIn(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`); };
        for (const m of moments(now, span)) if (m.active) add(m.app, m.label, m.path);
        return items;
    }

    /** The seasons of today, with the apps they bring forward (only apps that exist). */
    featured() {
        const h = hijriParts(this.now);
        const seasons = SEASONS.filter(x => x.when(h, this.now.getDay()));
        const seen = new Set();
        const items = [];
        for (const season of seasons) {
            for (const f of season.apps) {
                const app = appById(f.id);
                const key = f.path || f.id;
                if (!isShown(app) || seen.has(key)) continue;
                seen.add(key);
                items.push({ app, path: f.path || app.path, label: f.label, season: season.name });
            }
        }
        return { seasons, items };
    }

    /** The sections that have an app to show; in kids mode the kids' own sections come first. */
    shownGroups() {
        const groups = GROUPS.filter(g => !(kidsMode() && KIDS_HIDDEN_GROUPS.has(g.id)) && groupApps(g.id).some(isShown));
        const first = kidsMode() ? ['family', 'arabic'] : [];
        return [...groups.filter(g => first.includes(g.id)), ...groups.filter(g => !first.includes(g.id))];
    }

    /** A section takes the colour of its first app: its apps are shades of one hue (lib/apps.js). */
    groupColor(g) {
        return APPS.find(a => a.group === g.id)?.color || 'var(--bb-primary)';
    }

    toggleFavorite(e, id) {
        e.preventDefault();
        e.stopPropagation();
        const list = [...this.favorites];
        const i = list.indexOf(id);
        if (i >= 0) list.splice(i, 1);
        else if (list.length >= MAX_FAVORITES) return toast(this.t('favFull'), 'star');
        else list.push(id);
        this.favorites = list;
        store.set('favorites', list);
    }

    card(app, { path = app.path, label = null, delay = 0 } = {}) {
        const fav = this.favorites.includes(app.id);
        return html`
            <a class="app card" href=${path} style="--c:${app.color}; animation-delay:${Math.min(delay, 12) * 40}ms">
                ${app.locked ? '' : html`<button class="icon-btn fav ${fav ? 'on' : ''}" @click=${e => this.toggleFavorite(e, app.id)}
                        aria-pressed=${fav} title=${this.t(fav ? 'removeFav' : 'addFav')} aria-label=${this.t(fav ? 'removeFav' : 'addFav')}>${icon('star', fav ? 'fill' : '')}</button>`}
                <span class="logo">${icon(app.icon)}</span>
                <h3>${label ? pick(label, this.lang) : pick(app.name, this.lang)}</h3>
                <p>${label && pick(label, this.lang) !== pick(app.name, this.lang) ? pick(app.name, this.lang) : pick(app.desc, this.lang)}</p>
            </a>`;
    }

    ago(at) {
        const ago = this.t('ago');
        const m = Math.round((Date.now() - at) / 60000);
        if (m < 1) return ago.now;
        const say = (v, n) => (typeof v === 'object' ? v[pluralForm(n, this.lang)] ?? v.many : v).replace('{n}', this.num(n));
        if (m < 60) return say(ago.m, m);
        if (m < 1440) return say(ago.h, Math.round(m / 60));
        return say(ago.d, Math.round(m / 1440));
    }

    render() {
        const hijri = this.hijriToday();
        const gregorian = new Intl.DateTimeFormat(this.locale('gregory'), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(this.now);
        const time = new Intl.DateTimeFormat(this.locale('gregory'), { hour: 'numeric', minute: '2-digit' }).format(this.now);
        const prayer = this.nextPrayer();
        const salat = salatNow(this.now).app;
        const nowItems = this.nowItems().filter(x => x.app.id !== salat);
        const inNow = new Set(nowItems.map(x => x.app.id));
        const { seasons } = this.featured();
        const items = this.featured().items.filter(x => !inNow.has(x.app.id));

        return html`
            <bb-app-bar></bb-app-bar>
            <main>
                <section class="hero">
                    <span class="greet">${this.t(kidsMode() ? 'kidsGreeting' : 'greeting')}</span>
                    <h1>${this.lang === 'ar' ? html`<span class="ar">${BRAND.ar}</span>` : html`${BRAND.en} <span class="ar">· ${BRAND.ar}</span>`}</h1>
                    <p>${this.t(kidsMode() ? 'kidsTagline' : simpleMode() ? 'simpleTagline' : 'tagline')}</p>
                    <div class="facts">
                        <span class="chip" aria-live="off">${icon('schedule')}<time>${time}</time></span>
                        <span class="chip">${icon('today')}${gregorian}</span>
                        ${hijri ? html`<a class="chip" href="/at-taqwim-al-hijri/">${icon('calendar_month')}${hijri}</a>` : ''}
                        ${prayer ? html`<a class="chip" href="/mawaqit-as-salat/">${icon('mosque')}${this.t('nextPrayer')} · ${prayer.label} ${this.digitsIn(prayer.time)}</a>` : ''}
                    </div>
                    <form class="find" role="search" @submit=${e => this.searchAll(e)}>
                        ${icon('search')}
                        <input type="search" .value=${this.find} placeholder=${this.t('findPh')} aria-label=${this.t('findPh')} enterkeyhint="search"
                            @input=${e => { this.find = e.target.value; }} @keydown=${e => { if (e.key === 'Escape') this.find = ''; }}>
                        ${this.find ? html`<button type="button" @click=${() => { this.find = ''; this.renderRoot.querySelector('.find input').focus(); }} aria-label=${this.t('clear')} title=${this.t('clear')}>${icon('close')}</button>` : ''}
                    </form>
                </section>

                ${this.find.trim() ? this.renderFound() : this.renderSections(nowItems, items, seasons)}
            </main>
            <bb-activity></bb-activity>
            <footer>
                <p>${this.t('footer')}</p>
                <p><a class="credits" href="/credits/">${this.t('credits')}</a> · <a class="credits" href="/api/">API</a></p>
                <p>© ${new Date().getFullYear()} ${this.t('brand')}</p>
            </footer>
        `;
    }

    /** While typing in the search box: the apps that match, and the way on to the whole site's search. */
    renderFound() {
        const q = this.find.trim(), apps = this.foundApps(q);
        return html`<section class="found" aria-live="polite">
            <a class="card everywhere" href="/al-bahth-ash-shamil/?q=${encodeURIComponent(q)}">${icon('travel_explore')}<span>${this.t('findAll', { q })}</span></a>
            <h2>${icon('apps')}${this.t('findApps')}</h2>
            ${apps.length ? html`<div class="grid">${apps.map((a, i) => this.card(a, { delay: i }))}</div>` : html`<p class="none">${this.t('findNone')}</p>`}
        </section>`;
    }

    renderSections(nowItems, items, seasons) {
        let delay = 0;
        const events = html`<section class="events card"><bb-events compact></bb-events></section>`;
        return html`
                ${this.renderOccasion()}

                <section class="now">
                    <h2>${icon('schedule')}${this.t('nowTitle')}</h2>
                    <bb-salat-now></bb-salat-now>
                    ${nowItems.length ? html`<div class="grid">${nowItems.map(f => this.card(f.app, { path: f.path, label: f.label, delay: delay++ }))}</div>` : ''}
                    <a class="chip all-now" href="/al-an/">${icon('view_timeline')}${this.t('allNow')}</a>
                </section>

                ${items.length ? html`
                    <section>
                        <h2>${icon('auto_awesome')}${this.t('featured')}${seasons.map(x => html`<span class="season">${pick(x.name, this.lang)}</span>`)}</h2>
                        <div class="grid">${items.map(f => this.card(f.app, { path: f.path, label: f.label, delay: delay++ }))}</div>
                    </section>` : ''}

                ${this.favorites.length ? html`
                    <section>
                        <h2>${icon('star')}${this.t('favorites')}</h2>
                        <div class="favs">${this.favorites.map(id => {
                            const app = appById(id);
                            return html`<a class="card" href=${app.path} style="--c:${app.color}">
                                <span class="logo">${icon(app.icon)}</span><strong>${pick(app.name, this.lang)}</strong></a>`;
                        })}</div>
                    </section>` : ''}

                ${this.tiled ? '' : events}

                ${this.progress.length ? html`
                    <section>
                        <h2>${icon('bookmark')}${this.t('continue')}</h2>
                        <div class="continue">
                            ${this.progress.map(p => {
                                const app = appById(p.app);
                                const name = pick(app.name, this.lang), label = pick(p.label, this.lang) || name;
                                return html`
                                    <a class="card" href=${freshUrl(app.id, p.url)} style="--c:${app.color}">
                                        <span class="logo">${icon(app.icon)}</span>
                                        <span class="txt">
                                            <strong>${label}</strong>
                                            <small>${label === name ? '' : `${name} · `}${this.ago(p.at)}</small>
                                        </span>
                                    </a>`;
                            })}
                        </div>
                    </section>` : ''}

                ${this.renderGroups()}
                ${this.tiled ? events : ''}
                ${simpleMode() ? html`
                    <p class="show-all"><button class="btn ghost" @click=${() => { setMode('adult'); location.reload(); }}>${icon('apps')}${this.t('showAll')}</button></p>` : ''}`;
    }
}

customElements.get('home-app') || customElements.define('home-app', HomeApp);
