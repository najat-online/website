import { LitElement } from './lit.js';
import { store } from './store.js';
import { BRAND } from './brand.js';

export const LANGS = [
    { code: 'ar', label: 'العربية', short: 'ع', dir: 'rtl' },
    { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
    { code: 'fr', label: 'Français', short: 'FR', dir: 'ltr' }
];

export const THEMES = ['light', 'sepia', 'dark'];

// Strings shared by every app. Each app adds its own with `static strings`.
export const common = {
    en: {
        brand: BRAND.en,
        home: 'Home',
        back: 'Back',
        toTop: 'Back to the top',
        copy: 'Copy',
        copied: 'Copied',
        share: 'Share',
        linkCopied: 'Link copied',
        copyLink: 'Copy link',
        swipe: 'Swipe: read anything, at random',
        readTime: { one: '1 min', other: '{n} min' },
        save: 'Save', saved: 'Saved to your profile', unsaved: 'Removed from your profile', image: 'Image',
        shareImage: 'Share as image', download: 'Download', style: 'Style', withTranslation: 'With the translation', favorite: 'Favourite',
        settings: 'Settings', menu: 'Menu', searchSite: 'Search the whole site', reloadApp: 'Reload the app',
        language: 'Language',
        theme: 'Theme',
        mode: 'Show', adultMode: 'All apps', simpleMode: 'Essentials', kidsMode: 'Kids', kidsOn: 'Kids mode is on: tap to leave it', kidsOff: 'Kids mode (8–12)', simpleOn: 'Essentials is on: tap to show every app', simpleOff: 'Essentials: only the everyday apps',
        grownupsTitle: 'This page is for grown-ups', grownupsText: 'Kids mode shows the apps for children of 8 to 12. Ask a grown-up if you need this page.', toAdult: 'Leave kids mode',
        light: 'Light',
        sepia: 'Sepia',
        dark: 'Dark',
        loading: 'Loading…',
        error: 'Could not load the content. Check your connection.',
        retry: 'Retry',
        next: 'Next',
        previous: 'Previous',
        pause: 'Pause',
        play: 'Play',
        speed: 'Reading speed',
        fontSize: 'Text size',
        translation: 'Translation',
        contents: 'Contents',
        search: 'Search',
        close: 'Close',
        restart: 'Start again',
        finished: 'May Allah accept it from you',
        finishedSub: 'You reached the end.',
        repeat: 'Repeat {n}×',
        of: '{a} of {b}',
        holdHint: 'Hold to pause · swipe or tap the sides to move',
        reel: 'Reel', readingView: 'Reading', reelView: 'Reel',
        list: 'List',
        apps: 'Apps', allSections: 'All sections', recentApps: 'Recently used', favoriteApps: 'My favourites',
        credits: 'Sources and credits',
        install: 'Install the app', installHint: 'On your home screen, and it works offline',
        backup: 'Save a copy of your data', backupHint: 'Your trackers and lists live only on this device',
        profile: 'My profile',
        report: 'Report an error',
        reportHint: 'Help us improve the content: report any mistake or incorrect source.',
        textsShown: 'Texts shown',
        textsHint: 'Choose one language or several: Arabic only, or Arabic with French and/or English.',
        lang_ar: 'العربية',
        lang_en: 'English',
        lang_fr: 'Français',
        notAvailable: 'not available here',
        digits: 'Numbers', months: 'Month names',
        textSize: 'Text size'
    },
    ar: {
        brand: BRAND.ar,
        home: 'الرئيسية',
        back: 'رجوع',
        toTop: 'العودة إلى الأعلى',
        copy: 'نسخ',
        copied: 'تم النسخ',
        share: 'مشاركة',
        linkCopied: 'تم نسخ الرابط',
        copyLink: 'نسخ الرابط',
        swipe: 'تصفّح: اقرأ أي شيء عشوائيًا',
        readTime: { one: 'دقيقة', two: 'دقيقتان', few: '{n} دقائق', many: '{n} دقيقة', other: '{n} دقيقة' },
        save: 'حفظ', saved: 'حُفظ في ملفك', unsaved: 'أُزيل من ملفك', image: 'صورة',
        shareImage: 'مشاركة كصورة', download: 'تنزيل', style: 'النمط', withTranslation: 'مع الترجمة', favorite: 'المفضلة',
        settings: 'الإعدادات', menu: 'القائمة', searchSite: 'البحث في الموقع كله', reloadApp: 'إعادة تحميل التطبيق',
        language: 'اللغة',
        theme: 'المظهر',
        mode: 'عرض', adultMode: 'كل التطبيقات', simpleMode: 'الأساسيات', kidsMode: 'الصغار', kidsOn: 'وضع الصغار مفعّل: اضغط للخروج منه', kidsOff: 'وضع الصغار (٨–١٢)', simpleOn: 'الأساسيات مفعّلة: اضغط لعرض كل التطبيقات', simpleOff: 'الأساسيات: تطبيقات كل يوم فقط',
        grownupsTitle: 'هذه الصفحة للكبار', grownupsText: 'وضع الصغار يعرض تطبيقات الأطفال من ٨ إلى ١٢ سنة. اطلب من أحد الكبار إن احتجت هذه الصفحة.', toAdult: 'الخروج من وضع الصغار',
        light: 'فاتح',
        sepia: 'ورقي',
        dark: 'داكن',
        loading: 'جارٍ التحميل…',
        error: 'تعذّر تحميل المحتوى. تحقّق من الاتصال.',
        retry: 'إعادة المحاولة',
        next: 'التالي',
        previous: 'السابق',
        pause: 'إيقاف مؤقت',
        play: 'تشغيل',
        speed: 'سرعة القراءة',
        fontSize: 'حجم الخط',
        translation: 'الترجمة',
        contents: 'الفهرس',
        search: 'بحث',
        close: 'إغلاق',
        restart: 'ابدأ من جديد',
        finished: 'تقبّل الله منا ومنكم',
        finishedSub: 'وصلت إلى النهاية.',
        repeat: { one: 'مرة واحدة', two: 'مرتان', few: 'يُكرَّر {n} مرات', many: 'يُكرَّر {n} مرة' },
        of: '{a} من {b}',
        holdHint: 'اضغط مطولاً للإيقاف · اسحب أو اضغط على الجانبين للتنقل',
        reel: 'عرض متتابع', readingView: 'قراءة', reelView: 'متتابع',
        list: 'قائمة',
        apps: 'التطبيقات', allSections: 'كل الأقسام', recentApps: 'المستخدمة مؤخرًا', favoriteApps: 'مفضّلتي',
        credits: 'المصادر والشكر',
        install: 'ثبّت التطبيق', installHint: 'على شاشتك الرئيسية، ويعمل دون اتصال',
        backup: 'احفظ نسخة من بياناتك', backupHint: 'متابعاتك وقوائمك على هذا الجهاز وحده',
        profile: 'ملفّي',
        report: 'الإبلاغ عن خطأ',
        reportHint: 'ساعدنا في تحسين المحتوى والإبلاغ عن أي خطأ أو مصدر غير صحيح.',
        textsShown: 'النصوص المعروضة',
        textsHint: 'اختر لغة واحدة أو أكثر: العربية فقط، أو العربية مع الفرنسية و/أو الإنجليزية.',
        lang_ar: 'العربية',
        lang_en: 'English',
        lang_fr: 'Français',
        notAvailable: 'غير متوفر هنا',
        digits: 'الأرقام', months: 'أسماء الشهور',
        textSize: 'حجم الخط'
    },
    fr: {
        brand: BRAND.fr,
        home: 'Accueil',
        back: 'Retour',
        toTop: 'Revenir en haut',
        copy: 'Copier',
        copied: 'Copié',
        share: 'Partager',
        linkCopied: 'Lien copié',
        copyLink: 'Copier le lien',
        swipe: 'Swipe : lire au hasard',
        readTime: { one: '1 min', other: '{n} min' },
        save: 'Enregistrer', saved: 'Enregistré dans votre profil', unsaved: 'Retiré de votre profil', image: 'Image',
        shareImage: 'Partager en image', download: 'Télécharger', style: 'Style', withTranslation: 'Avec la traduction', favorite: 'Favori',
        settings: 'Réglages', menu: 'Menu', searchSite: 'Chercher dans tout le site', reloadApp: 'Recharger l’application',
        language: 'Langue',
        theme: 'Thème',
        mode: 'Afficher', adultMode: 'Toutes les applis', simpleMode: 'L’essentiel', kidsMode: 'Les enfants', kidsOn: 'Mode enfants activé : touchez pour le quitter', kidsOff: 'Mode enfants (8–12 ans)', simpleOn: 'L’essentiel est activé : touchez pour tout afficher', simpleOff: 'L’essentiel : les applis de chaque jour',
        grownupsTitle: 'Cette page est pour les grands', grownupsText: 'Le mode enfants montre les applications pour les 8 à 12 ans. Demande à un adulte si tu as besoin de cette page.', toAdult: 'Quitter le mode enfants',
        light: 'Clair',
        sepia: 'Sépia',
        dark: 'Sombre',
        loading: 'Chargement…',
        error: 'Impossible de charger le contenu. Vérifiez votre connexion.',
        retry: 'Réessayer',
        next: 'Suivant',
        previous: 'Précédent',
        pause: 'Pause',
        play: 'Lecture',
        speed: 'Vitesse de lecture',
        fontSize: 'Taille du texte',
        translation: 'Traduction',
        contents: 'Sommaire',
        search: 'Rechercher',
        close: 'Fermer',
        restart: 'Recommencer',
        finished: "Qu'Allah l'accepte de vous",
        finishedSub: 'Vous êtes arrivé à la fin.',
        repeat: 'Répéter {n}×',
        of: '{a} sur {b}',
        holdHint: 'Maintenez pour mettre en pause · glissez ou touchez les côtés',
        reel: 'Défilement', readingView: 'Lecture', reelView: 'Défilement',
        list: 'Liste',
        apps: 'Applications', allSections: 'Toutes les sections', recentApps: 'Utilisées récemment', favoriteApps: 'Mes favoris',
        credits: 'Sources et remerciements',
        install: 'Installer l’application', installHint: 'Sur ton écran d’accueil, et elle marche hors ligne',
        backup: 'Enregistre une copie de tes données', backupHint: 'Tes suivis et tes listes ne sont que sur cet appareil',
        profile: 'Mon profil',
        report: 'Signaler une erreur',
        reportHint: 'Aidez-nous à améliorer le contenu : signalez toute erreur ou source incorrecte.',
        textsShown: 'Textes affichés',
        textsHint: "Choisissez une ou plusieurs langues : l'arabe seul, ou l'arabe avec le français et/ou l'anglais.",
        lang_ar: 'العربية',
        lang_en: 'English',
        lang_fr: 'Français',
        notAvailable: 'non disponible ici',
        digits: 'Chiffres', months: 'Noms des mois',
        textSize: 'Taille du texte'
    }
};

function detectLang() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (LANGS.some(l => l.code === fromUrl)) return fromUrl;
    const saved = store.get('lang');
    if (LANGS.some(l => l.code === saved)) return saved;
    return 'ar'; // Arabic by default, whatever the browser's language
}

function detectTheme() {
    const saved = store.get('theme');
    if (THEMES.includes(saved)) return saved;
    return 'sepia'; // «ورقي» by default
}

export const CONTENT_LANGS = ['ar', 'en', 'fr'];

// Digits used in Arabic: 'arab' (١٢٣, Arabic-Indic) or 'latn' (123, as in French).
export const DIGITS = ['arab', 'latn'];
// The names of the Gregorian months in Arabic, by region: «يناير» (the default), «جانفي» (Tunisia, Algeria),
// «يوليوز، غشت» (Morocco), «كانون الثاني» (the Levant, Iraq). The key is the Intl region it asks for; Hijri dates do not change.
export const MONTH_NAMES = { '': 'يناير', TN: 'جانفي', MA: 'يوليوز', LB: 'كانون الثاني' };

// Text size, one for the whole site: every page, guide and reel scales with it (html font-size × the factor).
export const TEXT_SIZES = [0.9, 1, 1.12, 1.25, 1.4];

// Which texts to display: any non-empty subset of Arabic, English, French.
// ?show=ar,fr in a link overrides the saved choice.
function detectContent(lang) {
    const clean = list => CONTENT_LANGS.filter(l => list?.includes(l));
    const fromUrl = clean(new URLSearchParams(location.search).get('show')?.split(','));
    if (fromUrl.length) return fromUrl;
    const saved = clean(store.get('content'));
    if (saved.length) return saved;
    return lang === 'ar' ? ['ar'] : ['ar', lang];
}

const listeners = new Set();
const initialLang = detectLang();
const state = {
    lang: initialLang,
    theme: detectTheme(),
    content: detectContent(initialLang),
    digits: store.get('digits') === 'arab' ? 'arab' : 'latn',
    months: store.get('months', '') in MONTH_NAMES ? store.get('months', '') : '',
    textSize: TEXT_SIZES.includes(store.get('textSize')) ? store.get('textSize') : 1
};

function apply() {
    const root = document.documentElement;
    root.lang = state.lang;
    root.dir = langDir(state.lang);
    root.dataset.theme = state.theme;
    root.style.setProperty('--bb-text-scale', state.textSize);
    const bg = getComputedStyle(root).getPropertyValue('--bb-bg').trim();
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'theme-color';
        document.head.appendChild(meta);
    }
    if (bg) meta.content = bg;
}
apply();

export function langDir(code) {
    return LANGS.find(l => l.code === code)?.dir || 'ltr';
}

export const settings = {
    get lang() { return state.lang; },
    get theme() { return state.theme; },
    get content() { return state.content; },
    get digits() { return state.digits; },
    get months() { return state.months; },
    get textSize() { return state.textSize; },
    setTextSize(v) {
        state.textSize = TEXT_SIZES.includes(v) ? v : 1;
        store.set('textSize', state.textSize);
        apply();
        listeners.forEach(fn => fn(state));
    },
    /** The next size, back to the smallest after the largest (the reel's «Tт» button). */
    cycleTextSize() {
        settings.setTextSize(TEXT_SIZES[(TEXT_SIZES.indexOf(state.textSize) + 1) % TEXT_SIZES.length]);
    },
    setDigits(digits) {
        state.digits = DIGITS.includes(digits) ? digits : 'arab';
        store.set('digits', state.digits);
        listeners.forEach(fn => fn(state));
    },
    setMonths(region) {
        state.months = region in MONTH_NAMES ? region : '';
        store.set('months', state.months);
        listeners.forEach(fn => fn(state));
    },
    setContent(list) {
        const next = CONTENT_LANGS.filter(l => list.includes(l));
        if (!next.length) return;
        state.content = next;
        store.set('content', next);
        listeners.forEach(fn => fn(state));
    },
    toggleContent(code) {
        const has = state.content.includes(code);
        settings.setContent(has ? state.content.filter(l => l !== code) : [...state.content, code]);
    },
    setLang(lang) {
        state.lang = lang;
        store.set('lang', lang);
        apply();
        listeners.forEach(fn => fn(state));
    },
    setTheme(theme) {
        state.theme = theme;
        store.set('theme', theme);
        apply();
        listeners.forEach(fn => fn(state));
    },
    subscribe(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
    }
};

export function format(str, vars) {
    if (!vars) return str;
    return str.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

/**
 * An Arabic text typed with Arabic-Indic digits, in Western digits when the reader chose them
 * («البخاري ٩٣٥» reads «البخاري 935»). Western digits are left as typed (versions, licences, links).
 */
export function arabicDigits(text, lang = state.lang) {
    if (lang !== 'ar' || state.digits !== 'latn' || typeof text !== 'string') return text;
    return text.replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x660);
}

/** Pick a value for the current language from {ar, en, fr} with English fallback. */
export function pick(obj, lang = state.lang) {
    if (obj == null || typeof obj !== 'object') return obj;
    return obj[lang] != null ? arabicDigits(obj[lang], lang) : obj.en ?? Object.values(obj)[0];
}

/**
 * Intl locale for a language, optionally with a calendar (e.g. 'islamic-umalqura').
 * Arabic follows the digits setting (Arabic-Indic or Western).
 */
export function intlLocale(lang = state.lang, calendar) {
    const ca = calendar ? `ca-${calendar}` : '';
    // The month names follow the region chosen for Gregorian dates only.
    const region = state.months && (!calendar || calendar === 'gregory') ? `-${state.months}` : '';
    if (lang === 'ar') return `ar${region}-u-${ca ? `${ca}-` : ''}nu-${state.digits}`;
    return ca ? `${lang}-u-${ca}` : lang;
}

/** Locale-aware number formatting (Arabic digits follow the digits setting). */
export function num(n, lang = state.lang) {
    return new Intl.NumberFormat(intlLocale(lang)).format(n);
}

/**
 * Which form of a counted noun to use. Arabic has four: «آية واحدة» (one), «آيتان» (two),
 * «٣ آيات» (few: 3–10, and 103–110…) and «١١ آية» (many: 11 and up, 100, 101…).
 * English and French: one or other.
 */
export function pluralForm(n, lang = state.lang) {
    if (lang === 'fr') return n === 0 || n === 1 ? 'one' : 'other';  // French: zero takes the singular («0 jour»)
    if (lang !== 'ar') return n === 1 ? 'one' : 'other';
    const r = n % 100;
    if (n === 1) return 'one';
    if (n === 2) return 'two';
    return r >= 3 && r <= 10 ? 'few' : 'many';
}

export class I18nElement extends LitElement {
    static properties = {
        lang: { state: true },
        theme: { state: true },
        content: { state: true },
        digits: { state: true },
        months: { state: true }
    };

    static strings = {};

    constructor() {
        super();
        this.lang = state.lang;
        this.theme = state.theme;
        this.content = state.content;
        this.digits = state.digits;
        this.months = state.months;
    }

    connectedCallback() {
        super.connectedCallback();
        this._unsub = settings.subscribe(s => {
            this.lang = s.lang;
            this.theme = s.theme;
            this.content = s.content;
            this.digits = s.digits;
            this.months = s.months;
        });
        // Announced Hijri months arrived and moved a date (lib/hijri.js): redraw.
        this._hijri = () => this.requestUpdate();
        document.addEventListener('bb-hijri', this._hijri);
    }

    disconnectedCallback() {
        this._unsub?.();
        document.removeEventListener('bb-hijri', this._hijri);
        super.disconnectedCallback();
    }

    /**
     * Content languages to display, limited to what this content offers.
     * Never empty: falls back to the first available language.
     */
    shown(available = CONTENT_LANGS) {
        const list = this.content.filter(l => available.includes(l));
        return list.length ? list : [available[0]];
    }

    get uiDir() {
        return langDir(this.lang);
    }

    t(key, vars) {
        const own = this.constructor.strings;
        const str = own[this.lang]?.[key] ?? common[this.lang]?.[key]
            ?? own.en?.[key] ?? common.en[key] ?? key;
        return format(arabicDigits(str, this.lang), vars);
    }

    num(n) {
        return num(n, this.lang);
    }

    /** A counted string: t() for a number n, with the right plural form ({n} is the number). */
    tn(key, n, vars) {
        const own = this.constructor.strings;
        const v = own[this.lang]?.[key] ?? common[this.lang]?.[key] ?? own.en?.[key] ?? common.en[key] ?? key;
        const str = typeof v === 'object' ? v[pluralForm(n, this.lang)] ?? v.many ?? v.other ?? v.one : v;
        return format(arabicDigits(str, this.lang), { n: this.num(n), ...vars });
    }

    /** Digits inside a text such as "05:37" in the reader's numerals. */
    digitsIn(text) {
        return String(text).replace(/\d/g, d => num(Number(d), this.lang));
    }

    locale(calendar) {
        return intlLocale(this.lang, calendar);
    }
}

/** A phone-sized screen: the reels default to «sequential» there, and to «reading» on a larger screen. */
export const isPhone = () => matchMedia('(max-width: 760px)').matches;

/** The reader's default view, chosen in the profile: 'auto' (by the screen), 'read' or 'reel'. */
export const viewPref = () => {
    const v = store.get('viewMode', 'auto');
    return v === 'read' || v === 'reel' ? v : 'auto';
};

/** Open in «sequential»? The profile's choice if made, otherwise the screen (sequential on a phone). */
export const preferReel = () => {
    const v = viewPref();
    return v === 'auto' ? isPhone() : v === 'reel';
};
