import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon, loadingView } from '../lib/ui.js';
import { store, setQuery, saveProgress } from '../lib/store.js';
import { shareContent } from '../lib/share.js';
import { currentPosition, savedLocation, rememberLocation } from '../lib/geo.js';
import { METHODS, methodFor, prayerTimes, dateIn, clock } from '../lib/praytimes.js';
import { searchCities, nearestCity, cityName, cityLabel, countryName } from '../lib/cities.js';
import { formatHijri, CAL } from '../lib/hijri.js';
import { t } from '../lib/guide.js';

const PRAYERS = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
const ICONS = { Fajr: 'wb_twilight', Sunrise: 'wb_sunny', Dhuhr: 'light_mode', Asr: 'partly_cloudy_day', Maghrib: 'wb_twilight', Isha: 'dark_mode' };

// Under the times: the times in the Quran and the Sunnah, each prayer's window, the forbidden times, how the
// times are calculated (the settings above), and a missed prayer. Hadith numbers checked in /api/hadith.
const INFO = { sections: [
    {
        id: 'sunnah', icon: 'schedule', title: t('Times set by Allah', 'مواقيت فرضها الله', 'Des heures fixées par Allah'),
        blocks: [
            { verse: [4, 103] },
            { hadith: { text: t('Ibn Masʿud asked which deed is dearest to Allah. He ﷺ said: “The prayer at its time.”', 'سأل ابن مسعود: أيّ العمل أحب إلى الله؟ قال ﷺ: «الصَّلَاةُ عَلَى وَقْتِهَا».', 'Ibn Masʿoud demanda quelle action est la plus aimée d’Allah. Il ﷺ dit : « La prière à son heure. »'), ref: t('Bukhari 527, Muslim 85', 'البخاري ٥٢٧، مسلم ٨٥', 'Boukhari 527, Mouslim 85') } },
            { p: t('Jibril came twice and led the Prophet ﷺ in each prayer, once at the start of its time and once at its end, then said: “The time is between these two” (Abu Dawud 393, Tirmidhi 149).', 'جاء جبريل مرتين فأمّ النبي ﷺ في كل صلاة، مرة في أول وقتها ومرة في آخره، ثم قال: «الْوَقْتُ مَا بَيْنَ هَذَيْنِ» (أبو داود ٣٩٣، الترمذي ١٤٩).', 'Jibril vint deux fois et dirigea le Prophète ﷺ dans chaque prière, une fois au début de son heure et une fois à la fin, puis dit : « L’heure est entre les deux » (Abou Daoud 393, Tirmidhi 149).') }
        ]
    },
    {
        id: 'windows', icon: 'event_repeat', title: t('Each prayer’s window', 'وقت كل صلاة', 'La plage de chaque prière'),
        blocks: [
            { cards: [
                { icon: 'wb_twilight', title: t('Fajr', 'الفجر', 'Fajr'), text: t('From true dawn, the light spreading across the horizon, until sunrise (Muslim 612).', 'من طلوع الفجر الصادق، البياض المعترض في الأفق، إلى طلوع الشمس (مسلم ٦١٢).', 'De l’aube vraie, la clarté étalée sur l’horizon, jusqu’au lever du soleil (Mouslim 612).'), go: [{ href: '/salat-al-fajr/', label: t('Fajr', 'الفجر', 'Fajr') }] },
                { icon: 'light_mode', title: t('Dhuhr', 'الظهر', 'Dhouhr'), text: t('From just after noon, when the sun passes its highest point, until a thing’s shadow equals its length. In great heat, wait until it cools a little (Bukhari 533).', 'من زوال الشمس عن وسط السماء إلى أن يصير ظل الشيء مثله، وفي شدة الحر يُبرَد بها (البخاري ٥٣٣).', 'De juste après midi, quand le soleil passe son zénith, jusqu’à ce que l’ombre d’une chose égale sa longueur. Par forte chaleur, attends qu’il fasse un peu plus frais (Boukhari 533).'), go: [{ href: '/salat-adh-dhuhr/', label: t('Dhuhr', 'الظهر', 'Dhouhr') }] },
                { icon: 'wb_sunny', title: t('ʿAsr', 'العصر', 'ʿAsr'), text: t('From the end of Dhuhr until sunset; do not delay it until the sun turns yellow (Muslim 612). “Whoever misses ʿAsr, his deeds are lost” (Bukhari 553).', 'من خروج وقت الظهر إلى الغروب، ولا تؤخّرها حتى تصفرّ الشمس (مسلم ٦١٢). «مَنْ تَرَكَ صَلَاةَ الْعَصْرِ فَقَدْ حَبِطَ عَمَلُهُ» (البخاري ٥٥٣).', 'De la fin du Dhouhr jusqu’au coucher ; ne la retarde pas jusqu’à ce que le soleil jaunisse (Mouslim 612). « Qui délaisse le ʿAsr, ses œuvres sont perdues » (Boukhari 553).'), go: [{ href: '/salat-al-asr/', label: t('ʿAsr', 'العصر', 'ʿAsr') }] },
                { icon: 'wb_twilight', title: t('Maghrib', 'المغرب', 'Maghrib'), text: t('From sunset until the red twilight has gone; the shortest window, so pray it early (Muslim 612).', 'من غروب الشمس إلى مغيب الشفق الأحمر، وهو أقصر الأوقات فبادر بها (مسلم ٦١٢).', 'Du coucher du soleil jusqu’à la disparition du crépuscule rouge ; la plage la plus courte, alors prie-la tôt (Mouslim 612).'), go: [{ href: '/salat-al-maghrib/', label: t('Maghrib', 'المغرب', 'Maghrib') }] },
                { icon: 'bedtime', title: t('ʿIsha', 'العشاء', 'ʿIcha'), text: t('From the end of the twilight until the middle of the night (Muslim 612); in need, until dawn. With Fajr, the heaviest prayer for the hypocrites (Bukhari 657).', 'من مغيب الشفق إلى نصف الليل (مسلم ٦١٢)، وللضرورة إلى الفجر. وهي مع الفجر أثقل الصلاة على المنافقين (البخاري ٦٥٧).', 'De la fin du crépuscule jusqu’au milieu de la nuit (Mouslim 612) ; en cas de besoin, jusqu’à l’aube. Avec le Fajr, la prière la plus lourde pour les hypocrites (Boukhari 657).'), go: [{ href: '/salat-al-isha/', label: t('ʿIsha', 'العشاء', 'ʿIcha') }] }] },
            { tip: t('“Whoever prays the two cool prayers, Fajr and ʿAsr, will enter Paradise” (Bukhari 574).', '«مَنْ صَلَّى الْبَرْدَيْنِ دَخَلَ الْجَنَّةَ»: الفجر والعصر (البخاري ٥٧٤).', '« Qui prie les deux prières fraîches, Fajr et ʿAsr, entrera au Paradis » (Boukhari 574).'), icon: 'workspace_premium' }
        ]
    },
    {
        id: 'forbidden', icon: 'block', title: t('When not to pray', 'أوقات النهي', 'Quand ne pas prier'),
        blocks: [
            { list: [
                t('From after Fajr until the sun has risen a spear’s height (about 15 minutes after sunrise).', 'من بعد صلاة الفجر حتى ترتفع الشمس قيد رمح (نحو ربع ساعة بعد الشروق).', 'Après le Fajr jusqu’à ce que le soleil soit monté de la hauteur d’une lance (environ 15 minutes après le lever).'),
                t('When the sun stands at its highest, a few minutes before Dhuhr.', 'حين تقوم الشمس في وسط السماء، دقائق قبل الظهر.', 'Quand le soleil est au plus haut, quelques minutes avant le Dhouhr.'),
                t('From after ʿAsr until the sun has set.', 'من بعد صلاة العصر حتى تغرب الشمس.', 'Après le ʿAsr jusqu’au coucher du soleil.')] },
            { p: t('These are for voluntary prayers without a reason (Muslim 831, Bukhari 586). A missed obligatory prayer is made up at any time, and many scholars allow prayers with a cause, such as greeting the mosque or the two rakʿas after wudu.', 'وهذا في النافلة المطلقة (مسلم ٨٣١، البخاري ٥٨٦). أما الفريضة الفائتة فتُقضى في كل وقت، وأجاز كثير من العلماء ذوات الأسباب كتحية المسجد وركعتي الوضوء.', 'Cela concerne la prière surérogatoire sans raison (Mouslim 831, Boukhari 586). Une prière obligatoire manquée se rattrape à toute heure, et beaucoup de savants permettent les prières liées à une cause, comme le salut de la mosquée ou les deux rakʿas après les ablutions.') }
        ]
    },
    {
        id: 'calc', icon: 'calculate', title: t('How the times are calculated', 'كيف تُحسب المواقيت', 'Comment les heures sont calculées'),
        blocks: [
            { list: [
                t('Dhuhr, Maghrib and sunrise come straight from the sun’s position; some authorities add a few minutes of caution (Morocco, Turkey).', 'الظهر والمغرب والشروق تُحسب من موضع الشمس مباشرة، وتزيد بعض الجهات دقائق احتياطًا (المغرب، تركيا).', 'Le Dhouhr, le Maghrib et le lever viennent directement de la position du soleil ; certaines autorités ajoutent quelques minutes de précaution (Maroc, Turquie).'),
                t('Fajr and ʿIsha depend on how far the sun is below the horizon when dawn appears and twilight ends: each authority uses its own angle, between about 12° and 20°, so they differ by a few minutes. Umm al-Qura puts ʿIsha 90 minutes after Maghrib (120 in Ramadan).', 'الفجر والعشاء يتوقفان على انخفاض الشمس تحت الأفق عند طلوع الفجر ومغيب الشفق، ولكل جهة زاويتها بين ١٢° و٢٠° تقريبًا، فتختلف بدقائق. وتجعل أم القرى العشاء بعد المغرب بتسعين دقيقة (وبمئة وعشرين في رمضان).', 'Le Fajr et le ʿIcha dépendent de l’abaissement du soleil sous l’horizon à l’aube et à la fin du crépuscule : chaque autorité a son angle, entre environ 12° et 20°, d’où quelques minutes d’écart. Oumm al-Qoura place le ʿIcha 90 minutes après le Maghrib (120 en Ramadan).'),
                t('ʿAsr: most scholars start it when a thing’s shadow equals its length (plus its noon shadow), the Hanafis at twice its length.', 'العصر: يبدأ عند الجمهور إذا صار ظل الشيء مثله (بعد ظل الزوال)، وعند الحنفية إذا صار مثليه.', 'ʿAsr : la plupart des savants le font commencer quand l’ombre égale la longueur de l’objet (plus l’ombre de midi), les hanafites au double.'),
                t('By default the page uses the usual authority of your country; both choices are in the settings (⚙). Where your mosque announces different times, follow your mosque.', 'تعتمد الصفحة افتراضيًا الجهة المعتمدة في بلدك، والخياران في الإعدادات (⚙). وإن أعلن مسجدك أوقاتًا أخرى فاتبع مسجدك.', 'Par défaut, la page suit l’autorité habituelle de ton pays ; les deux choix sont dans les réglages (⚙). Si ta mosquée annonce d’autres heures, suis ta mosquée.')] }
        ]
    },
    {
        id: 'missed', icon: 'restore', title: t('A missed prayer, a journey', 'صلاة فاتت، وسفر', 'Une prière manquée, un voyage'),
        blocks: [
            { hadith: { text: t('“Whoever forgets a prayer or sleeps through it, let him pray it when he remembers; there is no expiation for it but that.”', '«مَنْ نَسِيَ صَلَاةً فَلْيُصَلِّ إِذَا ذَكَرَهَا، لَا كَفَّارَةَ لَهَا إِلَّا ذَلِكَ».', '« Celui qui oublie une prière, qu’il la prie quand il s’en souvient ; elle n’a pas d’autre expiation. »'), ref: t('Bukhari 597, Muslim 684 (Anas)', 'البخاري ٥٩٧، مسلم ٦٨٤ (أنس)', 'Boukhari 597, Mouslim 684 (Anas)') } },
            { p: t('On a journey, the four-rakʿa prayers are shortened to two, and Dhuhr with ʿAsr, Maghrib with ʿIsha may be joined (Bukhari 1109); the Prophet ﷺ also joined them once in Medina, so that his nation would not be put to hardship (Muslim 705).', 'وفي السفر تُقصر الرباعية ركعتين، ويُجمع بين الظهر والعصر والمغرب والعشاء (البخاري ١١٠٩)، وقد جمع النبي ﷺ بالمدينة مرة لئلا يُحرج أمته (مسلم ٧٠٥).', 'En voyage, les prières de quatre rakʿas se réduisent à deux, et l’on peut joindre Dhouhr et ʿAsr, Maghrib et ʿIcha (Boukhari 1109) ; le Prophète ﷺ les joignit aussi une fois à Médine, pour ne pas mettre sa communauté dans la gêne (Mouslim 705).') },
            { links: [{ href: '/jadwal-al-mawaqit/', icon: 'calendar_month', label: t('The month’s timetable, to print', 'جدول الشهر للطباعة', 'Le calendrier du mois, à imprimer') }, { href: '/hasibat-qada-as-salawat/', icon: 'calculate', label: t('Make up missed prayers', 'حاسبة قضاء الصلوات', 'Rattraper les prières') }, { href: '/salat-al-musafir/', icon: 'flight', label: t('The traveller’s prayer', 'صلاة المسافر', 'La prière du voyageur') }, { href: '/ittijah-al-qibla/', icon: 'explore', label: t('The qibla', 'اتجاه القبلة', 'La qibla') }, { href: '/as-sunan-ar-rawatib/', icon: 'event_repeat', label: t('The Sunnah prayers', 'السنن الرواتب', 'Les sunnas') }] }
        ]
    }
] };

// Order of the calculation methods in settings (-1 = the country's usual authority).
const METHOD_ORDER = [-1, 3, 2, 4, 5, 12, 19, 21, 18, 1, 13, 8, 9, 10, 16, 11, 20, 15, 7];
const AUTO = { en: 'Automatic (local authority)', ar: 'تلقائي (هيئة البلد)', fr: 'Automatique (autorité locale)' };

export class PrayerApp extends I18nElement {
    static properties = {
        loc: { state: true },
        data: { state: true },
        busy: { state: true },
        problem: { state: true },
        query: { state: true },
        now: { state: true },
        prefs: { state: true },
        changing: { state: true },
        results: { state: true }
    };

    static strings = {
        en: {
            Fajr: 'Fajr', Sunrise: 'Sunrise', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Isha',
            next: 'Next prayer', in: 'in', useLocation: 'Use my location', orCity: 'or search a city',
            cityPlaceholder: 'City, country — e.g. Paris, France', find: 'Find',
            intro: 'Prayer times are calculated on this device for your location. Your position never leaves it.',
            denied: 'Location access was refused. Search for your city instead.', notFound: 'City not found.',
            method: 'Calculation method', school: 'Asr time', shafi: 'Standard (Shafi‘i, Maliki, Hanbali)', hanafi: 'Hanafi',
            change: 'Change', tomorrow: 'tomorrow', morningAdhkar: 'Morning adhkar', eveningAdhkar: 'Evening adhkar'
        },
        ar: {
            Fajr: 'الفجر', Sunrise: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء',
            next: 'الصلاة القادمة', in: 'بعد', useLocation: 'استخدم موقعي', orCity: 'أو ابحث عن مدينة',
            cityPlaceholder: 'المدينة، الدولة — مثال: الجزائر', find: 'بحث',
            intro: 'تُحسب المواقيت على جهازك حسب موقعك، ولا يغادره موقعك أبداً.',
            denied: 'تم رفض الوصول إلى الموقع. ابحث عن مدينتك بدلاً من ذلك.', notFound: 'لم يتم العثور على المدينة.',
            method: 'طريقة الحساب', school: 'وقت العصر', shafi: 'الجمهور (شافعي، مالكي، حنبلي)', hanafi: 'حنفي',
            change: 'تغيير', tomorrow: 'غداً', morningAdhkar: 'أذكار الصباح', eveningAdhkar: 'أذكار المساء'
        },
        fr: {
            Fajr: 'Fajr', Sunrise: 'Lever du soleil', Dhuhr: 'Dhohr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Icha',
            next: 'Prochaine prière', in: 'dans', useLocation: 'Utiliser ma position', orCity: 'ou chercher une ville',
            cityPlaceholder: 'Ville, pays — ex. Lyon, France', find: 'Chercher',
            intro: 'Les horaires sont calculés sur cet appareil pour votre position, qui ne le quitte jamais.',
            denied: "L'accès à la position a été refusé. Cherchez votre ville.", notFound: 'Ville introuvable.',
            method: 'Méthode de calcul', school: "Heure d'Asr", shafi: 'Standard (chaféite, malikite, hanbalite)', hanafi: 'Hanafite',
            change: 'Changer', tomorrow: 'demain', morningAdhkar: 'Adhkar du matin', eveningAdhkar: 'Adhkar du soir'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #36917a; }
        .info { max-width: 720px; margin: 0 auto; padding: 0 var(--bb-gutter) 48px; }
        /* The guide follows the tool: no end-of-page space between them. */
        main:has(+ .info) { padding-bottom: 8px; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }

        .hero {
            border-radius: var(--bb-radius-lg);
            padding: 24px;
            color: #fff;
            background: linear-gradient(150deg, color-mix(in srgb, var(--c) 62%, #000), var(--c) 58%, color-mix(in srgb, var(--c) 72%, #fff));
            display: grid;
            gap: 6px;
            position: relative;
            overflow: hidden;
        }
        .hero .bg-icon { position: absolute; inset-inline-end: -12px; bottom: -24px; font-size: 150px; opacity: .14; }
        .hero small { opacity: .85; font-weight: 600; }
        .hero h1 { font-size: 2.2rem; line-height: 1.1; }
        .hero .cd { font-size: 1.05rem; font-variant-numeric: tabular-nums; opacity: .95; }
        .hero .place { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
        .hero .chip { background: rgba(255, 255, 255, .16); border-color: rgba(255, 255, 255, .25); color: #fff; }

        .times { list-style: none; padding: 6px; }
        .times li {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 14px 14px;
            border-radius: var(--bb-radius);
            font-size: 1.05rem;
        }
        .times li + li { border-top: 1px solid var(--bb-border); }
        .times li.next { background: color-mix(in srgb, var(--c) 12%, transparent); border-color: transparent; font-weight: 700; }
        .times li.next + li { border-color: transparent; }
        .times li.past { color: var(--bb-muted); }
        .times .icon { color: var(--ct); }
        .times .name { flex: 1; }
        .times time { font-variant-numeric: tabular-nums; }

        .setup { padding: 24px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; text-align: center; }
        .setup p { color: var(--bb-muted); }
        .or { color: var(--bb-muted); font-size: .9rem; }
        form { display: flex; gap: 8px; }
        form { align-items: center; }
        form .search { flex: 1; min-width: 0; }
        .problem { color: var(--bb-danger); font-size: .9rem; }
        .results { list-style: none; display: grid; gap: 4px; text-align: start; }
        .results button {
            width: 100%; display: flex; align-items: center; gap: 12px; padding: 10px 12px;
            border-radius: var(--bb-radius-sm); color: var(--bb-text);
        }
        .results button:hover, .results button:focus-visible { background: color-mix(in srgb, var(--c) 10%, transparent); }
        .results .icon { color: var(--ct); }
        .results span { display: flex; flex-direction: column; align-items: flex-start; text-align: start; }
        .results small { color: var(--bb-muted); }
        .dates { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
        .field { display: flex; flex-direction: column; gap: 8px; }
        .field > span { font-size: .8rem; font-weight: 600; color: var(--bb-muted); text-transform: uppercase; letter-spacing: .04em; }
        select {
            width: 100%; min-height: 42px; padding: 0 12px; border-radius: var(--bb-radius-sm);
            border: 1px solid var(--bb-border); background: var(--bb-surface); color: var(--bb-text);
        }
    `];

    constructor() {
        super();
        this.prefs = { method: -1, school: 0, ...store.get('prayer.prefs', {}) };
        this.loc = savedLocation();
        this.data = null;
        this.busy = false;
        this.problem = '';
        this.query = '';
        this.now = new Date();
        this.changing = false;
        this.results = [];
    }

    connectedCallback() {
        super.connectedCallback();
        this._tick = setInterval(() => {
            this.now = new Date();
            if (this.data && this.dayKey(dateIn(this.data.zone)) !== this.data.day) this.compute();
        }, 1000);
        if (this.loc) this.compute();
    }

    disconnectedCallback() {
        clearInterval(this._tick);
        super.disconnectedCallback();
    }

    dayKey({ y, m, d }) {
        return `${y}-${m}-${d}`;
    }

    // Time zone, country and name of a position from the nearest known city.
    async resolvePlace() {
        const city = await nearestCity(this.loc.lat, this.loc.lng);
        const near = city && city.km < 150;
        this.loc = {
            ...this.loc,
            zone: near ? city.zone : Intl.DateTimeFormat().resolvedOptions().timeZone,
            country: city?.country || '',
            label: this.loc.label || (near ? cityLabel(city, this.lang) : '')
        };
    }

    async compute() {
        this.problem = '';
        try {
            if (!this.loc.zone || this.loc.country === undefined) await this.resolvePlace();
            const zone = this.loc.zone;
            const date = dateIn(zone);
            const auto = this.prefs.method < 0;
            const method = auto ? methodFor(this.loc.country) : this.prefs.method;
            const at = prayerTimes(date, this.loc.lat, this.loc.lng, method, this.prefs.school + 1);
            this.data = {
                zone, method, auto, day: this.dayKey(date),
                timings: Object.fromEntries(PRAYERS.map(p => [p, clock(at[p], zone)]))
            };
            rememberLocation(this.loc);
            this.changing = false;
            this.persist();
        } catch (err) {
            console.error('Prayer times failed:', err);
            this.problem = this.t('error');
        }
    }

    persist() {
        setQuery({ lat: this.loc.lat.toFixed(3), lng: this.loc.lng.toFixed(3), place: this.loc.label || null });
        const labels = {};
        for (const l of ['ar', 'en', 'fr']) labels[l] = Object.fromEntries(PRAYERS.map(p => [p, this.constructor.strings[l][p]]));
        store.set('prayer.cache', { day: new Date().toDateString(), timings: this.data.timings, labels });
        saveProgress('prayer', this.loc.label || '');
    }

    async locate() {
        this.problem = '';
        this.busy = true;
        try {
            const pos = await currentPosition();
            this.loc = { ...pos, label: '' };
            await this.compute();
        } catch {
            this.problem = this.t('denied');
        } finally {
            this.busy = false;
        }
    }

    // Search the offline list of cities; a single match is picked directly.
    async search(e) {
        e?.preventDefault();
        const q = this.query.trim();
        if (q.length < 2) {
            this.results = [];
            return;
        }
        this.busy = true;
        this.problem = '';
        try {
            const found = await searchCities(q);
            if (q !== this.query.trim()) return;
            this.results = found;
            if (!found.length && e) this.problem = this.t('notFound');
            else if (found.length === 1 && e) this.pick(found[0]);
        } catch {
            this.problem = this.t('error');
        } finally {
            this.busy = false;
        }
    }

    typed(value) {
        this.query = value;
        clearTimeout(this._typing);
        this._typing = setTimeout(() => this.search(), 250);
    }

    pick(c) {
        this.results = [];
        this.query = '';
        this.loc = { lat: c.lat, lng: c.lng, label: cityLabel(c, this.lang), zone: c.zone, country: c.country };
        this.compute();
    }

    setPref(k, v) {
        this.prefs = { ...this.prefs, [k]: Number(v) };
        store.set('prayer.prefs', this.prefs);
        if (this.loc) this.compute();
    }

    // Seconds since midnight in the location's time zone.
    secondsIn(zone) {
        const parts = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })
            .formatToParts(this.now);
        const v = k => Number(parts.find(p => p.type === k).value);
        return v('hour') * 3600 + v('minute') * 60 + v('second');
    }

    nextPrayer() {
        const tm = this.data.timings;
        const now = this.secondsIn(this.data.zone);
        const at = name => { const [h, m] = tm[name].split(':').map(Number); return h * 3600 + m * 60; };
        for (const name of PRAYERS) {
            if (name === 'Sunrise') continue;
            if (at(name) > now) return { name, left: at(name) - now, tomorrow: false };
        }
        return { name: 'Fajr', left: at('Fajr') + 86400 - now, tomorrow: true };
    }

    fmtLeft(s) {
        const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
        const two = n => this.num(n).padStart(2, this.num(0));
        return `${two(h)}:${two(m)}:${two(sec)}`;
    }

    render() {
        return html`
            <bb-app-bar app="prayer" subheading=${this.loc?.label || ''}>
                ${this.data ? html`<button slot="actions" class="icon-btn" @click=${() => shareContent({ text: this.shareText() })}
                    title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>` : ''}
                ${this.renderSettings()}
            </bb-app-bar>
            <main>
                ${!this.loc || this.changing ? this.renderSetup()
                    : !this.data ? (this.problem ? this.renderSetup() : loadingView(this.t.bind(this)))
                    : this.renderTimes()}
            </main>
            <div class="info"><bb-guide .doc=${INFO} key="prayer.info"></bb-guide></div>
        `;
    }

    shareText() {
        const tm = this.data.timings;
        const day = this.now.toLocaleDateString(this.locale('gregory'), { timeZone: this.data.zone, day: 'numeric', month: 'long', year: 'numeric' });
        return `${this.loc.label} — ${day}\n` + PRAYERS.map(p => `${this.t(p)}: ${tm[p]}`).join('\n');
    }

    methodName() {
        const name = METHODS[this.data.method].name;
        return this.data.auto ? `${AUTO[this.lang]} · ${name}` : name;
    }

    renderSettings() {
        return html`
            <div slot="settings">
                <label class="field"><span>${this.t('method')}</span>
                    <select @change=${e => this.setPref('method', e.target.value)}>
                        ${METHOD_ORDER.map(id => html`<option value=${id} ?selected=${id === this.prefs.method}>${id < 0 ? AUTO[this.lang] : METHODS[id].name}</option>`)}
                    </select>
                </label>
                <label class="field"><span>${this.t('school')}</span>
                    <select @change=${e => this.setPref('school', e.target.value)}>
                        <option value="0" ?selected=${this.prefs.school === 0}>${this.t('shafi')}</option>
                        <option value="1" ?selected=${this.prefs.school === 1}>${this.t('hanafi')}</option>
                    </select>
                </label>
            </div>`;
    }

    renderSetup() {
        return html`
            <section class="card setup">
                <span class="icon" style="font-size:44px;color:var(--c);justify-self:center">location_on</span>
                <p>${this.t('intro')}</p>
                <button class="btn" style="justify-self:center;background:var(--c)" @click=${() => this.locate()} ?disabled=${this.busy}>
                    ${icon('my_location')}${this.t('useLocation')}
                </button>
                <span class="or">${this.t('orCity')}</span>
                <form @submit=${this.search}>
                    <label class="search">${icon('location_city')}<input type="search" placeholder=${this.t('cityPlaceholder')} .value=${this.query}
                           @input=${e => this.typed(e.target.value)} autocomplete="address-level2" aria-label=${this.t('cityPlaceholder')} /></label>
                    <button class="btn ghost" type="submit" ?disabled=${this.busy}>${icon('search')}${this.t('find')}</button>
                </form>
                ${this.results.length ? html`
                    <ul class="results">
                        ${this.results.map(c => html`
                            <li><button @click=${() => this.pick(c)}>
                                ${icon('location_city')}
                                <span><strong>${cityName(c, this.lang)}</strong>
                                <small>${countryName(c.country, this.lang)}</small></span>
                            </button></li>`)}
                    </ul>` : ''}
                ${this.busy ? html`<div class="spinner" style="justify-self:center"></div>` : ''}
                ${this.changing && this.data ? html`<button class="btn ghost" style="justify-self:center" @click=${() => (this.changing = false)}>${icon('close')}${this.t('close')}</button>` : ''}
                ${this.problem ? html`<p class="problem">${this.problem}</p>` : ''}
            </section>`;
    }

    // The adhkar of the moment: morning ones until Dhuhr, evening ones from Asr through the night.
    renderAdhkarLink(next) {
        const time = next.name === 'Dhuhr' ? 'morning' : next.name === 'Asr' ? '' : 'evening';
        if (!time) return '';
        return html`<a class="chip" href=${time === 'morning' ? '/adhkar-as-sabah/' : '/adhkar-al-masa/'}>${icon(time === 'morning' ? 'wb_sunny' : 'bedtime')}${this.t(`${time}Adhkar`)}</a>`;
    }

    renderTimes() {
        const tm = this.data.timings;
        const next = this.nextPrayer();
        const now = this.secondsIn(this.data.zone);
        const at = n => { const [h, m] = tm[n].split(':').map(Number); return h * 3600 + m * 60; };
        // The day in the city's time zone, then its Hijri date as announced.
        const day = new Intl.DateTimeFormat('en-CA', { timeZone: this.data.zone }).format(this.now);
        const hijriText = formatHijri(this.locale(CAL), new Date(`${day}T00:00:00Z`));
        return html`
            <section class="hero">
                <span class="icon bg-icon fill">${ICONS[next.name]}</span>
                <small>${this.t('next')}${next.tomorrow ? ` · ${this.t('tomorrow')}` : ''}</small>
                <h1>${this.t(next.name)} · ${this.digitsIn(tm[next.name])}</h1>
                <span class="cd">${this.t('in')} ${this.fmtLeft(next.left)}</span>
                <div class="place">
                    <button class="chip" @click=${() => (this.changing = true)}>${icon('location_on')}${this.loc.label || this.data.zone.split('/').pop().replace(/_/g, ' ')} · ${this.t('change')}</button>
                </div>
            </section>
            <div class="dates">
                <a class="chip" href="/at-taqwim-al-hijri/">${icon('calendar_month')}${hijriText}</a>
                <a class="chip" href="/at-taqwim-al-hijri/">${icon('event')}${this.now.toLocaleDateString(this.locale('gregory'), { timeZone: this.data.zone, weekday: 'long', day: 'numeric', month: 'long' })}</a>
                ${this.renderAdhkarLink(next)}
            </div>
            <ol class="times card">
                ${PRAYERS.map(p => html`
                    <li class="${p === next.name && !next.tomorrow ? 'next' : ''} ${!next.tomorrow && at(p) < now && p !== next.name ? 'past' : next.tomorrow ? 'past' : ''}">
                        <span class="icon">${ICONS[p]}</span>
                        <span class="name">${this.t(p)}</span>
                        <time>${this.digitsIn(tm[p])}</time>
                    </li>`)}
            </ol>
            <p class="or" style="text-align:center">${this.methodName()}</p>
        `;
    }
}

customElements.get('prayer-app') || customElements.define('prayer-app', PrayerApp);
