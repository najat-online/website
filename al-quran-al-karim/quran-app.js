import { html, css, repeat } from '../lib/lit.js';
import { freshUrl } from '../lib/apps.js';
import { I18nElement, pick, num, settings, viewPref, preferReel } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import '../lib/reel.js';
import { fetchJson } from '../lib/net.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import { shareImage } from '../lib/share-image.js';
import { toggleSaved, isSaved } from '../lib/saved.js';
import { getNote, setNote } from '../lib/notes.js';
import { displayName, surahName, verseRef } from '../lib/verse-links.js';

const API = '/api/quran';
const BISMILLAH = 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';

const SCRIPTS = [
    { id: 'ara-quranuthmanihaf', name: { en: 'Uthmani · Hafs', ar: 'الرسم العثماني · حفص', fr: 'Ottoman · Hafs' } },
    { id: 'ara-quransimple', name: { en: 'Simple · Hafs', ar: 'إملائي · حفص', fr: 'Simple · Hafs' } },
    { id: 'ara-quranindopak', name: { en: 'IndoPak · Hafs', ar: 'هندي باكستاني · حفص', fr: 'IndoPak · Hafs' } },
    { id: 'ara-quranwarsh', name: { en: 'Warsh', ar: 'ورش عن نافع', fr: 'Warsh' } },
    { id: 'ara-quranqaloon', name: { en: 'Qaloon', ar: 'قالون عن نافع', fr: 'Qaloun' } }
];

const RECITERS = [
    { id: 'Alafasy_128kbps', name: { en: 'Mishary Alafasy', ar: 'مشاري العفاسي', fr: 'Mishary Alafasy' } },
    { id: 'Abdul_Basit_Murattal_192kbps', name: { en: 'Abdul Basit (Murattal)', ar: 'عبد الباسط عبد الصمد (مرتل)', fr: 'Abdul Basit (Murattal)' } },
    { id: 'Husary_128kbps', name: { en: 'Mahmoud Al-Husary', ar: 'محمود خليل الحصري', fr: 'Mahmoud Al-Husary' } },
    { id: 'Minshawy_Murattal_128kbps', name: { en: 'Al-Minshawi (Murattal)', ar: 'محمد صديق المنشاوي (مرتل)', fr: 'Al-Minshawi (Murattal)' } },
    { id: 'Abdurrahmaan_As-Sudais_192kbps', name: { en: 'Abdurrahman As-Sudais', ar: 'عبد الرحمن السديس', fr: 'Abdurrahman As-Sudais' } },
    { id: 'Ghamadi_40kbps', name: { en: 'Saad Al-Ghamdi', ar: 'سعد الغامدي', fr: 'Saad Al-Ghamdi' } },
    { id: 'Muhammad_Ayyoub_128kbps', name: { en: 'Muhammad Ayyub', ar: 'محمد أيوب', fr: 'Muhammad Ayyoub' } },
    { id: 'Fares_Abbad_64kbps', name: { en: 'Fares Abbad', ar: 'فارس عباد', fr: 'Fares Abbad' } },
    { id: 'Husary_Muallim_128kbps', name: { en: 'Al-Husary (teaching)', ar: 'الحصري (المعلم)', fr: 'Al-Husary (enseignement)' } }
];

// Listening session choices (Muqri-style memorisation).
const VERSE_REPEATS = [1, 2, 3, 5, 10];
const RANGE_REPEATS = [1, 2, 3, 5, 10, 0]; // 0 = forever
const PAUSES = [0, 0.5, 1, 1.5, 2]; // silence after a verse, as a share of its duration

const DEFAULT_ED = { en: 'eng-ummmuhammad', fr: 'fra-muhammadhamidul' };

// Which translation slot an edition name belongs to.
const slotOf = name => (name.startsWith('eng-') ? 'enEd' : name.startsWith('fra-') ? 'frEd' : 'otherEd');
const MODES = ['translation', 'reading', 'reel'];

const pad3 = n => String(n).padStart(3, '0');
const arDigits = n => num(n, 'ar');
const fold = s => String(s).toLowerCase().normalize('NFD')
    .replace(/[ً-ٰٟۖ-ۭ̀-ͯ]/g, '')
    .replace(/[-'’`ʿʾ\s]/g, '');

export class QuranApp extends I18nElement {
    static properties = {
        meta: { state: true },
        editions: { state: true },
        chapter: { state: true },
        verses: { state: true },
        loading: { state: true },
        error: { state: true },
        prefs: { state: true },
        tab: { state: true },
        filter: { state: true },
        current: { state: true },
        playing: { state: true },
        selected: { state: true },
        session: { state: true },
        paused: { state: true },
        gapping: { state: true },
        listenOpen: { state: true },
        range: { state: true },
        noteFor: { state: true }
    };

    static strings = {
        en: {
            note: 'My reflection', notePh: 'What does this verse say to you? What will you do with it?', noteSave: 'Save', noteDel: 'Delete', noteAll: 'All my reflections', noteCancel: 'Cancel',
            title: 'The Holy Quran', surahs: 'Surahs', juz: 'Juz', searchSurah: 'Search a surah by name or number',
            makkah: 'Meccan', madinah: 'Medinan', verses: '{n} verses', verse: 'Verse',
            translationMode: 'Translation', readingMode: 'Reading', reelMode: 'Reel',
            script: 'Arabic script', enEd: 'English translation', frEd: 'French translation', otherEd: 'Another language', none: 'None', reciter: 'Reciter',
            arSize: 'Arabic text size', trSize: 'Translation size',
            prev: 'Previous surah', next: 'Next surah', playFrom: 'Play from here', stop: 'Stop',
            juzN: 'Juz {n}', startsAt: 'Starts at {s}', continue: 'Continue reading',
            hafsNote: 'Recitation follows the Hafs reading.',
            listen: 'Listen', muqri: 'Muqri', listening: 'Listening', from: 'From verse', to: 'To verse',
            repeatVerse: 'Repeat each verse', repeatRange: 'Repeat the passage', pause: 'Pause after each verse',
            pauseHint: 'A silence as long as a share of the verse, to repeat it after the reciter.', off: 'Off',
            start: 'Start listening', shareSettings: 'Share with these settings', linkCopied: 'Link copied',
            round: 'Round {a}/{b}', rep: 'Repeat {a}/{b}',
            paused: 'Paused', yourTurn: 'Your turn…', resume: 'Resume'
        },
        ar: {
            note: 'تدبّري', notePh: 'ماذا تقول لك هذه الآية؟ وماذا ستفعل بها؟', noteSave: 'احفظ', noteDel: 'احذف', noteAll: 'كل تدبّراتي', noteCancel: 'إلغاء',
            title: 'القرآن الكريم', surahs: 'السور', juz: 'الأجزاء', searchSurah: 'ابحث عن سورة بالاسم أو الرقم',
            makkah: 'مكية', madinah: 'مدنية', verses: { one: 'آية واحدة', two: 'آيتان', few: '{n} آيات', many: '{n} آية' }, verse: 'آية',
            translationMode: 'مع الترجمة', readingMode: 'قراءة', reelMode: 'متتابع',
            script: 'الرواية والرسم', enEd: 'الترجمة الإنجليزية', frEd: 'الترجمة الفرنسية', otherEd: 'لغة أخرى', none: 'بدون', reciter: 'القارئ',
            arSize: 'حجم النص العربي', trSize: 'حجم الترجمة',
            prev: 'السورة السابقة', next: 'السورة التالية', playFrom: 'استمع من هنا', stop: 'إيقاف',
            juzN: 'الجزء {n}', startsAt: 'يبدأ من {s}', continue: 'تابع القراءة',
            hafsNote: 'التلاوة برواية حفص.',
            listen: 'استماع', muqri: 'المقرئ', listening: 'الاستماع', from: 'من الآية', to: 'إلى الآية',
            repeatVerse: 'تكرار كل آية', repeatRange: 'تكرار المقطع', pause: 'مهلة بعد كل آية',
            pauseHint: 'صمت بقدر طول الآية لترديدها بعد القارئ.', off: 'بدون',
            start: 'ابدأ الاستماع', shareSettings: 'نشر مع الاختيارات', linkCopied: 'تم نسخ الرابط',
            round: 'الجولة {a}/{b}', rep: 'التكرار {a}/{b}',
            paused: 'متوقف', yourTurn: 'دورك…', resume: 'متابعة'
        },
        fr: {
            note: 'Ma méditation', notePh: 'Que te dit ce verset ? Qu’en feras-tu ?', noteSave: 'Enregistrer', noteDel: 'Supprimer', noteAll: 'Toutes mes méditations', noteCancel: 'Annuler',
            title: 'Le Saint Coran', surahs: 'Sourates', juz: 'Juz', searchSurah: 'Chercher une sourate par nom ou numéro',
            makkah: 'Mecquoise', madinah: 'Médinoise', verses: '{n} versets', verse: 'Verset',
            translationMode: 'Traduction', readingMode: 'Lecture', reelMode: 'Défilement',
            script: 'Écriture arabe', enEd: 'Traduction anglaise', frEd: 'Traduction française', otherEd: 'Autre langue', none: 'Aucune', reciter: 'Récitateur',
            arSize: 'Taille du texte arabe', trSize: 'Taille de la traduction',
            prev: 'Sourate précédente', next: 'Sourate suivante', playFrom: 'Écouter à partir d’ici', stop: 'Arrêter',
            juzN: 'Juz {n}', startsAt: 'Commence à {s}', continue: 'Reprendre la lecture',
            hafsNote: 'La récitation suit la lecture Hafs.',
            listen: 'Écouter', muqri: 'Muqri', listening: 'Écoute', from: 'Du verset', to: 'Au verset',
            repeatVerse: 'Répéter chaque verset', repeatRange: 'Répéter le passage', pause: 'Pause après chaque verset',
            pauseHint: 'Un silence proportionnel à la longueur du verset, pour le répéter après le récitateur.', off: 'Aucune',
            start: "Lancer l'écoute", shareSettings: 'Partager avec ces réglages', linkCopied: 'Lien copié',
            round: 'Tour {a}/{b}', rep: 'Répétition {a}/{b}',
            paused: 'En pause', yourTurn: 'À vous…', resume: 'Reprendre'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --ar-size: 1.9rem; --tr-size: 1.05rem; }
        main { max-width: var(--bb-page-wide); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); }

        /* ---------- index ---------- */
        .intro { text-align: center; padding: 18px 0 22px; display: grid; gap: 8px; }
        .intro .quran { font-size: 2.6rem; color: var(--bb-primary); line-height: 1.6; }
        .intro p { color: var(--bb-muted); }
        .search { margin-bottom: 14px; }
        .tabs { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px; flex-wrap: wrap; }
        .tabs .seg { width: 240px; }
        .resume { display: inline-flex; align-items: center; gap: 6px; color: var(--bb-primary); font-weight: 600; font-size: .92rem; }

        .surahs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 10px; }
        .surah {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 14px;
            transition: border-color .2s, transform .2s;
        }
        .surah:hover { border-color: var(--bb-primary); transform: translateY(-1px); }
        .surah:hover .badge { background: var(--bb-primary); color: var(--bb-on-primary); }
        .badge {
            width: 40px;
            height: 40px;
            flex: none;
            display: grid;
            place-items: center;
            border-radius: var(--bb-radius-sm);
            transform: rotate(45deg);
            background: var(--bb-surface-2);
            font-weight: 700;
            font-size: .85rem;
            transition: background-color .2s, color .2s;
        }
        .badge span { transform: rotate(-45deg); }
        .surah .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.35; }
        .surah .txt strong { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .surah .txt small { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .surah .txt small, .surah .end small { color: var(--bb-muted); font-size: .8rem; }
        .surah .end { flex: none; text-align: end; display: flex; flex-direction: column; line-height: 1.3; }
        .surah .end .quran { font-size: 1.35rem; line-height: 2; margin-top: -6px; }

        /* ---------- reader ---------- */
        .surah-head { text-align: center; padding: 8px 0 18px; display: grid; gap: 6px; justify-items: center; }
        .surah-head .name { font-size: clamp(2.2rem, 1.6rem + 3vw, 3.4rem); line-height: 1.6; }
        .surah-head h1 { font-size: var(--bb-h1-sm, 1.5rem); }
        .surah-head .chips { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
        .surah-head .chip.muqri .icon + .icon { margin-inline-start: -4px; }
        .bismillah { font-family: var(--bb-font-quran); font-size: calc(var(--ar-size) * 1.05); text-align: center; padding: 10px 0 18px; }
        .modes { display: flex; justify-content: center; margin: 4px 0 18px; }
        .modes .seg { flex: 0 1 440px; min-width: 0; }

        .verse {
            display: grid;
            grid-template-columns: 52px 1fr;
            gap: 12px;
            padding: 22px 0;
            border-bottom: 1px solid var(--bb-border);
            scroll-margin-top: calc(var(--bb-bar-h) + 12px);
        }
        .verse.active .key { background: var(--bb-primary); color: var(--bb-on-primary); }
        .verse.playing .ar { color: var(--bb-primary); }
        .side { display: flex; flex-direction: column; align-items: center; gap: 2px; }
        .note-scrim { position: fixed; inset: 0; z-index: 80; background: rgba(0, 0, 0, .35); }
        .note-box { position: fixed; z-index: 81; inset-inline: 12px; bottom: calc(12px + env(safe-area-inset-bottom)); max-width: 560px; margin: 0 auto;
            padding: 16px; display: grid; gap: 10px; }
        .note-box textarea { width: 100%; font: inherit; line-height: 1.7; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--bb-border);
            background: var(--bb-surface); color: var(--bb-text); resize: vertical; }
        .note-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .note-row .all { margin-inline-start: auto; font-size: .85rem; color: var(--bb-primary); }
        .note-text { margin: 8px 0 0; padding: 8px 12px; border-inline-start: 3px solid var(--bb-primary); background: var(--bb-surface-2);
            border-radius: 8px; font-size: .9rem; line-height: 1.7; white-space: pre-wrap; cursor: pointer; }
        .key {
            font-size: .78rem;
            font-weight: 700;
            padding: 3px 8px;
            border-radius: 999px;
            background: var(--bb-surface-2);
            color: var(--bb-muted);
            margin-bottom: 4px;
            font-variant-numeric: tabular-nums;
            transition: background-color .2s, color .2s;
        }
        .side .icon-btn { width: 36px; height: 36px; }
        .side .icon { font-size: 20px; }
        .body { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
        .ar {
            font-family: var(--bb-font-quran);
            font-size: var(--ar-size);
            line-height: 2.2;
            text-align: right;
            direction: rtl;
            transition: color .3s;
        }
        .tr { font-size: var(--tr-size); line-height: 1.75; color: var(--bb-text); opacity: .86; }
        .tr[dir="rtl"] { font-family: var(--bb-font-ar); }
        .tr.lead { font-size: calc(var(--tr-size) * 1.2); opacity: 1; }
        .tr .num { color: var(--bb-primary); font-size: .85em; }
        .tr .tag {
            display: inline-block;
            margin-inline-end: 8px;
            padding: 0 6px;
            border-radius: var(--bb-radius-sm);
            font-size: .7rem;
            font-weight: 700;
            letter-spacing: .04em;
            vertical-align: middle;
            color: var(--bb-primary-strong);
            background: var(--bb-primary-soft);
        }
        /* Verse end: the font's ۝ ornament with the number centred on it, drawn by CSS so it stays
           inside whichever digits are chosen (the font only encloses Arabic-Indic digits by itself). */
        .end-mark {
            display: inline-grid; place-items: center; margin: 0 .12em; white-space: nowrap;
            font-family: var(--bb-font-quran); color: var(--bb-primary);
        }
        .end-mark::before { content: '۝'; grid-area: 1 / 1; }
        .end-mark .n {
            grid-area: 1 / 1; font-family: var(--bb-font-ui); font-size: .55em; font-weight: 700; line-height: 1;
            transform: translateY(0.5em);
        }

        .mushaf {
            font-family: var(--bb-font-quran);
            font-size: var(--ar-size);
            line-height: 2.5;
            text-align: justify;
            text-align-last: center;
            direction: rtl;
            padding: clamp(16px, 4vw, 36px);
        }
        .mushaf .v { scroll-margin-top: calc(var(--bb-bar-h) + 40px); border-radius: var(--bb-radius-sm); cursor: pointer; transition: background-color .2s, color .2s; }
        .mushaf .v:hover { background: var(--bb-primary-soft); }
        .mushaf .v.playing { color: var(--bb-primary); }
        .mushaf .v.selected { background: var(--bb-primary-soft); }

        .pager { display: flex; gap: 10px; justify-content: space-between; margin-top: 28px; }
        .pager a { flex: 1; justify-content: center; }
        .pager a:only-child { flex: none; margin-inline-start: auto; }

        .player {
            position: fixed;
            bottom: calc(16px + env(safe-area-inset-bottom));
            inset-inline: 0;
            margin: 0 auto;
            width: fit-content;
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 6px 6px 16px;
            border-radius: 999px;
            background: var(--bb-text);
            color: var(--bb-bg);
            box-shadow: var(--bb-shadow-lg);
            z-index: 40;
            animation: up .25s var(--bb-ease);
        }
        .player .icon-btn { color: var(--bb-bg); }
        .player .icon-btn:hover { background: rgba(127, 127, 127, .25); color: var(--bb-bg); }
        .player .now { display: flex; flex-direction: column; line-height: 1.25; min-width: 0; }
        .player .now small { opacity: .7; font-size: .75rem; }
        .player .gap { animation: blink 1.2s ease-in-out infinite; }
        @keyframes blink { 50% { opacity: .35; } }

        .listen-btns { display: flex; gap: 8px; flex: none; }
        .modes { align-items: center; flex-wrap: wrap; gap: 8px; }

        .sheet-scrim { position: fixed; inset: 0; background: rgba(0, 0, 0, .35); z-index: 60; animation: fade .2s; }
        @keyframes fade { from { opacity: 0; } }
        .listen {
            position: fixed;
            inset-inline: 0;
            bottom: 0;
            margin: 0 auto;
            width: min(100%, 560px);
            max-height: 88dvh;
            overflow-y: auto;
            z-index: 61;
            display: grid;
            gap: 16px;
            padding: 18px var(--bb-gutter) calc(20px + env(safe-area-inset-bottom));
            background: var(--bb-elevated);
            border-radius: var(--bb-radius-lg) var(--bb-radius-lg) 0 0;
            box-shadow: var(--bb-shadow-lg);
            animation: up .25s var(--bb-ease);
        }
        .listen header { display: flex; align-items: center; justify-content: space-between; }
        .listen h2 { font-size: var(--bb-h2, 1.05rem); display: flex; align-items: center; gap: 8px; }
        .listen .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .listen .seg button { padding-inline: 6px; }
        .listen small.hint { color: var(--bb-muted); font-size: .82rem; line-height: 1.5; }
        .listen .actions { display: flex; flex-wrap: wrap; gap: 10px; }
        .listen .actions .btn { flex: 1; justify-content: center; }
        @keyframes up { from { transform: translateY(20px); opacity: 0; } }

        .field { display: flex; flex-direction: column; gap: 8px; }
        .field > span { font-size: .8rem; font-weight: 600; color: var(--bb-muted); text-transform: uppercase; letter-spacing: .04em; }
        select {
            width: 100%;
            min-height: 42px;
            padding: 0 12px;
            border-radius: var(--bb-radius-sm);
            border: 1px solid var(--bb-border);
            background: var(--bb-surface);
            color: var(--bb-text);
        }
        input[type="range"] { width: 100%; accent-color: var(--bb-primary); }

        .juz { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; }
        .juz a { padding: 14px 16px; display: flex; flex-direction: column; gap: 2px; transition: border-color .2s; }
        .juz a:hover { border-color: var(--bb-primary); }
        .juz small { color: var(--bb-muted); }

        @media (max-width: 600px) {
            .mushaf { text-align: right; text-align-last: auto; line-height: 2.3; }
        }
        @media (max-width: 520px) {
            .verse { grid-template-columns: 1fr; }
            .side { flex-direction: row; justify-content: flex-start; order: 2; }
            .key { margin: 0 4px 0 0; }
        }
    `];

    constructor() {
        super();
        this.meta = null;
        this.editions = [];
        this.verses = null;
        this.loading = false;
        this.error = false;
        this.tab = 'surah';
        this.filter = '';
        this.playing = 0;
        this.selected = 0;
        this.audio = new Audio();
        this.audio.preload = 'auto';
        this.audio.addEventListener('ended', () => this.onAudioEnded());
        this.audio.addEventListener('error', () => this.session && this.stop());

        const saved = store.get('quran.prefs', {});
        this.prefs = {
            script: 'ara-quranuthmanihaf', mode: 'reel', arSize: 1.9, trSize: 1.05, reciter: RECITERS[0].id,
            enEd: DEFAULT_ED.en, frEd: DEFAULT_ED.fr, otherEd: '', ...saved
        };
        // Older versions kept a single translation in `tr`.
        if (this.prefs.tr) this.prefs[slotOf(this.prefs.tr)] = this.prefs.tr;
        delete this.prefs.tr;
        // The profile's default view wins (a chosen translation mode stays a reading view); otherwise a saved
        // mode counts only if the reader picked it, and the screen decides: sequential on a phone.
        if (viewPref() === 'reel') this.prefs.mode = 'reel';
        else if (viewPref() === 'read') this.prefs.mode = saved.modeChosen && this.prefs.mode === 'translation' ? 'translation' : 'reading';
        else if (!saved.modeChosen) this.prefs.mode = preferReel() ? 'reel' : 'reading';

        const ch = parseInt(getQuery('chapter'), 10);
        this.chapter = ch >= 1 && ch <= 114 ? ch : 0;
        this.current = parseInt(getQuery('verse'), 10) || 1;
        this.target = getQuery('verse') ? this.current : 0;

        // ?edition= used to hold either the Arabic script or a translation.
        const edition = getQuery('edition');
        if (edition?.startsWith('ara-')) this.prefs.script = edition;
        else if (edition) this.prefs[slotOf(edition)] = edition;
        for (const [param, slot] of [['en', 'enEd'], ['fr', 'frEd']]) {
            const v = getQuery(param);
            if (v) this.prefs[slot] = v;
        }
        const tr = getQuery('tr');
        if (tr && tr !== 'none') this.prefs[slotOf(tr)] = tr;
        const mode = getQuery('mode');
        if (MODES.includes(mode)) this.prefs.mode = mode;

        // Listening session: repeat settings are remembered; a shared link can carry them.
        this.prefs.listen = { verse: 1, range: 1, pause: 0, ...this.prefs.listen };
        const rv = Number(getQuery('rv')), rr = getQuery('rr'), pz = getQuery('pause');
        if (VERSE_REPEATS.includes(rv)) this.prefs.listen.verse = rv;
        if (rr !== null && RANGE_REPEATS.includes(Number(rr))) this.prefs.listen.range = Number(rr);
        if (pz !== null && PAUSES.includes(Number(pz))) this.prefs.listen.pause = Number(pz);
        const reciter = getQuery('reciter');
        if (RECITERS.some(r => r.id === reciter)) this.prefs.reciter = reciter;
        const from = parseInt(getQuery('from'), 10), to = parseInt(getQuery('to'), 10);
        this.range = from >= 1 ? { from, to: to >= from ? to : 0 } : null;
        this.listenOpen = !!this.range; // a shared listening link opens the panel, ready to start
        this.session = null;
        this.paused = false;
        this.gapping = false;

        this._onScroll = this._onScroll.bind(this);
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('scroll', this._onScroll, { passive: true });
        this._onSaved = () => this.requestUpdate();
        window.addEventListener('bb-saved', this._onSaved);
        this.loadMeta();
        fetchJson(`${API}/editions.json`).then(d => (this.editions = Object.values(d))).catch(() => {});
    }

    disconnectedCallback() {
        window.removeEventListener('scroll', this._onScroll);
        window.removeEventListener('bb-saved', this._onSaved);
        this.observer?.disconnect();
        this.stop();
        super.disconnectedCallback();
    }

    /** Texts to display for a verse: Arabic and/or English and/or French. */
    get visible() {
        return this.shown(['ar', 'en', 'fr']);
    }

    /** Edition names to fetch for the translations currently displayed. */
    get translationEds() {
        const v = this.visible;
        return {
            en: v.includes('en') ? this.prefs.enEd : '',
            fr: v.includes('fr') ? this.prefs.frEd : '',
            other: this.prefs.otherEd || ''
        };
    }

    /** Parts of a verse to show (Arabic is kept when no translation is available). */
    partsOf(v) {
        const vis = this.visible;
        const subs = [['en', v.en], ['fr', v.fr]].filter(([l, t]) => t && vis.includes(l));
        if (v.other) subs.push(['other', v.other]);
        return { ar: vis.includes('ar') || !subs.length, subs };
    }

    get surah() {
        return this.meta?.surahs[this.chapter - 1];
    }

    setPref(key, value) {
        this.prefs = { ...this.prefs, [key]: value };
        store.set('quran.prefs', this.prefs);
        if (['script', 'enEd', 'frEd', 'otherEd'].includes(key)) {
            this.target = this.current;
            this.loadVerses();
        }
    }

    async loadMeta() {
        this.error = false;
        try {
            this.meta = await fetchJson('/api/quran/surahs.json');
            if (this.chapter) this.loadVerses();
        } catch (err) {
            console.error('Failed to load surahs:', err);
            this.error = true;
        }
    }

    async loadVerses() {
        const chapter = this.chapter;
        const script = this.prefs.script;
        const eds = this.translationEds;
        const key = `${chapter}|${script}|${eds.en}|${eds.fr}|${eds.other}`;
        this._wantKey = key;
        if (!this.verses) this.loading = true;
        this.error = false;
        // An edition saved or linked before it was hosted here falls back to the default one.
        const get = (name, fallback) => fetchJson(`${API}/editions/${name}/${chapter}.json`)
            .catch(err => (fallback && fallback !== name ? get(fallback) : Promise.reject(err)));
        const fetchTr = (name, fallback) => (name ? get(name, fallback).catch(() => null) : null);
        try {
            const [ar, en, fr, other] = await Promise.all([
                get(script, SCRIPTS[0].id),
                fetchTr(eds.en, DEFAULT_ED.en), fetchTr(eds.fr, DEFAULT_ED.fr), fetchTr(eds.other)
            ]);
            if (this._wantKey !== key) return;
            const map = d => new Map((d?.chapter || []).map(v => [v.verse, v.text]));
            const [mEn, mFr, mOther] = [map(en), map(fr), map(other)];
            const o = eds.other;
            this.otherDir = this.editions.find(e => e.name === o)?.direction || (/^(ara|urd|fas|per|heb)-/.test(o) ? 'rtl' : 'ltr');
            this.verses = ar.chapter.map(v => ({
                n: v.verse, ar: v.text,
                en: mEn.get(v.verse) || '', fr: mFr.get(v.verse) || '', other: mOther.get(v.verse) || ''
            }));
            if (this.current > this.verses.length) this.current = 1;
        } catch (err) {
            console.error('Failed to load verses:', err);
            this.error = true;
        } finally {
            this.loading = false;
        }
    }

    willUpdate(changed) {
        // Showing another language may need a translation that is not loaded yet.
        if (changed.has('content') && changed.get('content') && this.chapter && this.meta) {
            this.target = this.current;
            this.loadVerses();
        }
    }

    updated(changed) {
        if (changed.has('verses') && this.verses) {
            this.observe();
            if (this.target) {
                const n = this.target;
                this.target = 0;
                requestAnimationFrame(() => this.scrollToVerse(n, 'auto'));
            }
        }
        if ((changed.has('current') || changed.has('verses')) && this.verses && this.surah) this.persist();
        if (changed.has('prefs') && changed.get('prefs')?.mode !== this.prefs.mode && this.verses) {
            this.observe();
            requestAnimationFrame(() => this.scrollToVerse(this.current, 'auto'));
        }
    }

    persist() {
        clearTimeout(this._persistT);
        this._persistT = setTimeout(() => {
            setQuery({
                chapter: this.chapter,
                verse: this.current > 1 ? this.current : null,
                edition: this.prefs.script === 'ara-quranuthmanihaf' ? null : this.prefs.script,
                en: this.visible.includes('en') && this.prefs.enEd !== DEFAULT_ED.en ? this.prefs.enEd : null,
                fr: this.visible.includes('fr') && this.prefs.frEd !== DEFAULT_ED.fr ? this.prefs.frEd : null,
                tr: this.prefs.otherEd || null,
                show: this.visible.join(','),
                mode: this.prefs.mode === 'reel' ? null : this.prefs.mode
            });
            const s = this.surah;
            saveProgress('quran', {
                ar: verseRef(s, this.current, this.current, 'ar'),
                en: verseRef(s, this.current, this.current, 'en'),
                fr: verseRef(s, this.current, this.current, 'fr')
            });
        }, 250);
    }

    observe() {
        this.observer?.disconnect();
        this.observer = new IntersectionObserver(entries => {
            const hit = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
            if (hit) this.current = Number(hit.target.dataset.n);
        }, { rootMargin: `-${80}px 0px -65% 0px` });
        requestAnimationFrame(() => this.renderRoot.querySelectorAll('[data-n]').forEach(el => this.observer.observe(el)));
    }

    scrollToVerse(n, behavior = 'smooth') {
        this.renderRoot.querySelector(`#v${n}`)?.scrollIntoView({ behavior, block: 'start' });
    }

    // Painted straight onto the app bar so scrolling never re-renders the verse list.
    _onScroll() {
        if (!this.chapter || this.prefs.mode === 'reel') return;
        const max = document.documentElement.scrollHeight - innerHeight;
        const bar = this.renderRoot.querySelector('bb-app-bar');
        if (bar) bar.progress = max > 0 ? Math.min(scrollY / max, 1) : 0;
    }

    /* ---------- audio ---------- */

    audioUrl(n) {
        return `https://everyayah.com/data/${this.prefs.reciter}/${pad3(this.chapter)}${pad3(n)}.mp3`;
    }

    get listen() {
        return this.prefs.listen;
    }

    setListen(key, value) {
        this.setPref('listen', { ...this.listen, [key]: value });
    }

    /** Verse button: start from this verse to the end, or pause/resume the verse playing. */
    play(n) {
        if (this.session && this.playing === n) return this.paused ? this.resume() : this.pause();
        this.startSession(n, this.verses.length);
    }

    startSession(from, to) {
        const last = this.verses?.length || 1;
        from = Math.min(Math.max(1, from), last);
        to = Math.min(Math.max(from, to || last), last);
        this.listenOpen = false;
        this.session = { from, to, rep: 1, round: 1 };
        this.playVerse(from);
    }

    playVerse(n) {
        clearTimeout(this._gap);
        this._pending = null;
        this.gapping = false;
        this.paused = false;
        this.playing = n;
        this.audio.src = this.audioUrl(n);
        this.audio.play().catch(() => this.stop());
        this.follow(n);
        const next = this.nextStep();
        if (next && next.n !== n) new Audio().src = this.audioUrl(next.n); // warm the cache
        this.mediaSession(n);
    }

    /** Where the session goes after the current recitation, or null at the end. */
    nextStep() {
        const s = this.session;
        if (!s) return null;
        const { verse, range } = this.listen;
        if (s.rep < verse) return { n: this.playing, rep: s.rep + 1, round: s.round };
        if (this.playing < s.to) return { n: this.playing + 1, rep: 1, round: s.round };
        if (!range || s.round < range) return { n: s.from, rep: 1, round: s.round + 1 };
        return null;
    }

    onAudioEnded() {
        const next = this.nextStep();
        if (!next) return this.stop();
        // Muqri-style pause: silence in proportion to the verse just heard.
        const wait = this.listen.pause * (this.audio.duration || 0) * 1000;
        this._pending = next;
        if (wait > 0) {
            this.gapping = true;
            this._gap = setTimeout(() => this.advance(), wait);
        } else {
            this.advance();
        }
    }

    advance() {
        const next = this._pending;
        if (!next || !this.session) return;
        this.session = { ...this.session, rep: next.rep, round: next.round };
        this.playVerse(next.n);
    }

    pause() {
        if (this.gapping) clearTimeout(this._gap);
        else this.audio.pause();
        this.paused = true;
        if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
    }

    resume() {
        this.paused = false;
        if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
        if (this.gapping) this.advance();
        else this.audio.play().catch(() => this.stop());
    }

    stop() {
        clearTimeout(this._gap);
        this._pending = null;
        this.audio.pause();
        this.session = null;
        this.playing = 0;
        this.paused = false;
        this.gapping = false;
        if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'none';
    }

    /** Keep the verse being recited in view (scroll, or move the reel). */
    follow(n) {
        this.current = n;
        if (this.prefs.mode !== 'reel') this.scrollToVerse(n);
    }

    // Reel swiped by hand during a session: continue from that verse.
    onReelChange(index) {
        const n = index + 1;
        this.current = n;
        if (this.session && n !== this.playing) {
            this.session = { ...this.session, from: Math.min(this.session.from, n), to: Math.max(this.session.to, n), rep: 1 };
            this.playVerse(n);
        }
    }

    // Lock-screen and headset controls on phones.
    mediaSession(n) {
        if (!('mediaSession' in navigator)) return;
        const reciter = RECITERS.find(r => r.id === this.prefs.reciter);
        navigator.mediaSession.metadata = new MediaMetadata({
            title: this.verseRef({ n }),
            artist: reciter ? pick(reciter.name, this.lang) : '',
            album: this.t('title')
        });
        navigator.mediaSession.playbackState = 'playing';
        if (this._mediaReady) return;
        this._mediaReady = true;
        const on = (action, fn) => {
            try { navigator.mediaSession.setActionHandler(action, fn); } catch { /* unsupported action */ }
        };
        on('play', () => this.resume());
        on('pause', () => this.pause());
        on('stop', () => this.stop());
        on('nexttrack', () => this.session && this.playing < this.verses.length && this.playVerse(this.playing + 1));
        on('previoustrack', () => this.session && this.playing > 1 && this.playVerse(this.playing - 1));
    }

    shareListening() {
        const r = this.range || { from: this.current, to: this.verses?.length };
        const url = new URL(location.href);
        const set = (k, v) => (v === null || v === undefined ? url.searchParams.delete(k) : url.searchParams.set(k, v));
        set('chapter', this.chapter);
        set('verse', null);
        set('from', r.from);
        set('to', r.to);
        set('rv', this.listen.verse > 1 ? this.listen.verse : null);
        set('rr', this.listen.range !== 1 ? this.listen.range : null);
        set('pause', this.listen.pause || null);
        set('reciter', this.prefs.reciter);
        const s = this.surah;
        return shareContent({ title: surahName(s, this.lang), text: this.t('listening'), url: url.href });
    }

    /* ---------- actions ---------- */

    verseRef(v) {
        return verseRef(this.surah, v.n, v.n, this.lang);
    }

    copy(v) {
        const { ar, subs } = this.partsOf(v);
        return copyText([ar ? v.ar : '', ...subs.map(([, t]) => t), this.verseRef(v)].filter(Boolean).join('\n\n'));
    }

    share(v) {
        this.current = v.n;
        setQuery({ chapter: this.chapter, verse: v.n });
        const { ar, subs } = this.partsOf(v);
        return shareContent({ title: this.verseRef(v), text: [ar ? v.ar : '', ...subs.map(([, t]) => t)].filter(Boolean).join('\n\n') });
    }

    verseLink(v) {
        return `/al-quran-al-karim/?chapter=${this.chapter}&verse=${v.n}&mode=translation`;
    }

    image(v) {
        const { ar, subs } = this.partsOf(v);
        shareImage({ text: ar ? v.ar : subs[0]?.[1] || '', sub: ar && subs[0] ? subs[0][1] : '', ref: this.verseRef(v), quran: ar });
    }

    save(v) {
        const { ar, subs } = this.partsOf(v);
        toggleSaved({ url: this.verseLink(v), app: 'quran', title: this.verseRef(v), text: ar ? v.ar : subs[0]?.[1] || '', ref: `${this.chapter}:${v.n}` });
    }

    /** Save, copy, image, share: the same four actions on every verse. */
    verseActions(v) {
        const on = isSaved(this.verseLink(v));
        return html`
            <button class="icon-btn ${on ? 'active' : ''}" @click=${() => this.save(v)} aria-label=${this.t('save')} title=${this.t('save')} aria-pressed=${on}>${icon(on ? 'bookmark_added' : 'bookmark', on ? 'fill' : '')}</button>
            <button class="icon-btn" @click=${() => this.copy(v)} aria-label=${this.t('copy')} title=${this.t('copy')}>${icon('content_copy')}</button>
            <button class="icon-btn" @click=${() => this.image(v)} aria-label=${this.t('shareImage')} title=${this.t('shareImage')}>${icon('image')}</button>
            <button class="icon-btn" @click=${() => this.share(v)} aria-label=${this.t('share')} title=${this.t('share')}>${icon('share')}</button>
            <button class="icon-btn ${getNote(this.chapter, v.n) ? 'active' : ''}" @click=${() => { this.noteFor = v.n; }} aria-label=${this.t('note')} title=${this.t('note')}>${icon('edit_note')}</button>`;
    }

    /** The reflection on a verse (lib/notes.js): written here, listed in /daftar-at-tadabbur/. */
    renderNote() {
        const n = this.noteFor, note = getNote(this.chapter, n);
        const close = () => { this.noteFor = 0; };
        const save = () => { setNote(this.chapter, n, this.renderRoot.querySelector('.note-box textarea').value); close(); };
        return html`<div class="note-scrim" @click=${close}></div>
            <section class="note-box card" role="dialog" aria-label=${this.t('note')}>
                <b>${icon('edit_note')} ${this.t('note')} · ${this.verseRef({ n })}</b>
                <textarea rows="6" placeholder=${this.t('notePh')} .value=${note?.text || ''}></textarea>
                <div class="note-row">
                    <button class="btn" @click=${save}>${icon('check')}${this.t('noteSave')}</button>
                    ${note ? html`<button class="btn ghost" @click=${() => { setNote(this.chapter, n, ''); close(); }}>${icon('delete')}${this.t('noteDel')}</button>` : ''}
                    <button class="btn ghost" @click=${close}>${this.t('noteCancel')}</button>
                    <a class="all" href="/daftar-at-tadabbur/">${this.t('noteAll')}</a>
                </div>
            </section>`;
    }

    /* ---------- render ---------- */

    render() {
        const s = this.surah;
        return html`
            ${this.renderAppBar()}
            ${this.error ? errorView(this.t.bind(this), () => (this.meta ? this.loadVerses() : this.loadMeta()))
                : !this.meta ? loadingView(this.t.bind(this))
                : this.chapter ? this.renderReader() : this.renderIndex()}
            ${this.selected && !this.playing && this.prefs.mode === 'reading' && this.verses ? this.renderSelection() : ''}
            ${this.session ? this.renderPlayer() : ''}
            ${this.listenOpen && this.verses ? this.renderListen() : ''}
            ${this.noteFor ? this.renderNote() : ''}
        `;
    }

    renderPlayer() {
        const s = this.surah;
        const { verse, range } = this.listen;
        const info = [
            verse > 1 ? this.t('rep', { a: this.num(this.session.rep), b: this.num(verse) }) : '',
            range !== 1 ? this.t('round', { a: this.num(this.session.round), b: range ? this.num(range) : '∞' }) : ''
        ].filter(Boolean).join(' · ');
        return html`
            <div class="player" role="status">
                <span class=${this.gapping && !this.paused ? 'gap' : ''}>${icon(this.gapping ? 'hourglass_top' : 'graphic_eq')}</span>
                <span class="now">
                    <span>${s ? this.verseRef({ n: this.playing }) : ''}</span>
                    ${this.paused ? html`<small>${this.t('paused')}</small>`
                        : this.gapping ? html`<small>${this.t('yourTurn')}</small>`
                        : info ? html`<small>${info}</small>` : ''}
                </span>
                <button class="icon-btn" @click=${() => (this.paused ? this.resume() : this.pause())}
                        aria-label=${this.paused ? this.t('resume') : this.t('pause')} title=${this.paused ? this.t('resume') : this.t('pause')}>
                    ${icon(this.paused ? 'play_arrow' : 'pause', 'fill')}</button>
                <button class="icon-btn" @click=${() => (this.listenOpen = true)} aria-label=${this.t('listening')} title=${this.t('listening')}>${icon('tune')}</button>
                <button class="icon-btn" @click=${() => this.stop()} aria-label=${this.t('stop')} title=${this.t('stop')}>${icon('stop', 'fill')}</button>
            </div>`;
    }

    renderListen() {
        const last = this.verses.length;
        const r = this.range || { from: this.session?.from || this.current || 1, to: this.session?.to || last };
        const to = Math.max(r.to || last, r.from);
        const verseOptions = sel => Array.from({ length: last }, (_, i) => html`<option value=${i + 1} ?selected=${i + 1 === sel}>${this.num(i + 1)}</option>`);
        const setRange = (k, v) => {
            const next = { from: r.from, to, [k]: Number(v) };
            if (next.to < next.from) next[k === 'from' ? 'to' : 'from'] = next[k];
            this.range = next;
        };
        const choice = (key, values, label) => html`
            <div class="seg" role="group">
                ${values.map(v => html`<button aria-pressed=${this.listen[key] === v} @click=${() => this.setListen(key, v)}>${label(v)}</button>`)}
            </div>`;
        return html`
            <div class="sheet-scrim" @click=${() => (this.listenOpen = false)}></div>
            <section class="listen" role="dialog" aria-label=${this.t('listening')}>
                <header>
                    <h2>${icon('headphones')}${icon('repeat')}${this.t('muqri')}</h2>
                    <button class="icon-btn" @click=${() => (this.listenOpen = false)} aria-label=${this.t('close')}>${icon('close')}</button>
                </header>
                <div class="pair">
                    <label class="field"><span>${this.t('from')}</span>
                        <select @change=${e => setRange('from', e.target.value)}>${verseOptions(r.from)}</select></label>
                    <label class="field"><span>${this.t('to')}</span>
                        <select @change=${e => setRange('to', e.target.value)}>${verseOptions(to)}</select></label>
                </div>
                <div class="field"><span>${this.t('repeatVerse')}</span>
                    ${choice('verse', VERSE_REPEATS, v => `${this.num(v)}×`)}</div>
                <div class="field"><span>${this.t('repeatRange')}</span>
                    ${choice('range', RANGE_REPEATS, v => (v ? `${this.num(v)}×` : '∞'))}</div>
                <div class="field"><span>${this.t('pause')}</span>
                    ${choice('pause', PAUSES, v => (v ? `${this.num(v)}×` : this.t('off')))}
                    <small class="hint">${this.t('pauseHint')}</small></div>
                <label class="field"><span>${this.t('reciter')}</span>
                    <select @change=${e => this.setPref('reciter', e.target.value)}>
                        ${RECITERS.map(x => html`<option value=${x.id} ?selected=${x.id === this.prefs.reciter}>${pick(x.name, this.lang)}</option>`)}
                    </select></label>
                <div class="actions">
                    <button class="btn" @click=${() => this.startSession(r.from, to)}>${icon('play_arrow', 'fill')}${this.t('start')}</button>
                    <button class="btn ghost" @click=${() => { this.range = { from: r.from, to }; this.shareListening(); }}>${icon('share')}${this.t('shareSettings')}</button>
                </div>
            </section>`;
    }

    renderAppBar() {
        const s = this.surah;
        return html`
            <bb-app-bar app="quran" langs=${this.chapter ? 'ar,en,fr' : ''}
                        home-link=${this.chapter ? './' : '/'}
                        heading=${s ? surahName(s, this.lang) : this.t('title')}
                        subheading=${s ? verseRef(s, this.current, this.current, this.lang) : ''}
                        .progress=${this.chapter && this.prefs.mode !== 'reel' ? 0 : -1}>
                ${this.chapter ? this.renderSettings() : ''}
            </bb-app-bar>`;
    }

    renderSettings() {
        const langOrder = { en: ['English', 'French'], fr: ['French', 'English'], ar: ['Arabic', 'English', 'French'] }[this.lang];
        const translations = this.editions
            .filter(e => !SCRIPTS.some(s => s.id === e.name))
            .sort((a, b) => {
                const ra = langOrder.indexOf(a.language), rb = langOrder.indexOf(b.language);
                return (ra === -1 ? 99 : ra) - (rb === -1 ? 99 : rb) || a.language.localeCompare(b.language) || a.author.localeCompare(b.author);
            });
        return html`
            <div slot="settings">
                <label class="field">
                    <span>${this.t('script')}</span>
                    <select @change=${e => this.setPref('script', e.target.value)}>
                        ${SCRIPTS.map(s => html`<option value=${s.id} ?selected=${s.id === this.prefs.script}>${pick(s.name, this.lang)}</option>`)}
                    </select>
                </label>
                ${[['enEd', 'English'], ['frEd', 'French']].map(([slot, language]) => {
                    const list = translations.filter(e => e.language === language);
                    const current = this.prefs[slot];
                    return html`
                        <label class="field">
                            <span>${this.t(slot)}</span>
                            <select @change=${e => this.setPref(slot, e.target.value)}>
                                ${list.length ? '' : html`<option value=${current} selected>${current}</option>`}
                                ${list.map(e => html`<option value=${e.name} ?selected=${e.name === current}>${e.author}</option>`)}
                            </select>
                        </label>`;
                })}
                <label class="field">
                    <span>${this.t('otherEd')}</span>
                    <select @change=${e => this.setPref('otherEd', e.target.value)}>
                        <option value="" ?selected=${!this.prefs.otherEd}>${this.t('none')}</option>
                        ${translations.length || !this.prefs.otherEd ? '' : html`<option value=${this.prefs.otherEd} selected>${this.prefs.otherEd}</option>`}
                        ${translations.filter(e => e.language !== 'English' && e.language !== 'French').map(e => html`
                            <option value=${e.name} ?selected=${e.name === this.prefs.otherEd}>${e.language} — ${e.author}</option>`)}
                    </select>
                </label>
                <label class="field">
                    <span>${this.t('reciter')}</span>
                    <select @change=${e => this.setPref('reciter', e.target.value)}>
                        ${RECITERS.map(r => html`<option value=${r.id} ?selected=${r.id === this.prefs.reciter}>${pick(r.name, this.lang)}</option>`)}
                    </select>
                </label>
                <label class="field">
                    <span>${this.t('arSize')}</span>
                    <input type="range" min="1.4" max="3.2" step="0.1" .value=${String(this.prefs.arSize)}
                           @input=${e => this.setPref('arSize', Number(e.target.value))} />
                </label>
                <label class="field">
                    <span>${this.t('trSize')}</span>
                    <input type="range" min="0.85" max="1.6" step="0.05" .value=${String(this.prefs.trSize)}
                           @input=${e => this.setPref('trSize', Number(e.target.value))} />
                </label>
            </div>
        `;
    }

    renderIndex() {
        const q = fold(this.filter.trim());
        const list = this.meta.surahs.filter(s => !q || String(s.n) === q
            || [s.name, s.en, s.fr, s.ar].some(x => fold(x).includes(q)));
        const last = store.get('progress', {}).quran;
        return html`
            <main>
                <div class="intro">
                    <div class="quran">القرآن الكريم</div>
                </div>
                <label class="search">
                    ${icon('search')}
                    <input type="search" placeholder=${this.t('searchSurah')} .value=${this.filter}
                           @input=${e => { this.filter = e.target.value; this.tab = 'surah'; }} />
                </label>
                <div class="tabs">
                    <div class="seg" role="group">
                        <button aria-pressed=${this.tab === 'surah'} @click=${() => (this.tab = 'surah')}>${this.t('surahs')}</button>
                        <button aria-pressed=${this.tab === 'juz'} @click=${() => (this.tab = 'juz')}>${this.t('juz')}</button>
                    </div>
                    ${last ? html`<a class="resume" href=${freshUrl('quran', last.url)}>${icon('bookmark', 'fill')}${this.t('continue')} · ${pick(last.label, this.lang)}</a>` : ''}
                </div>
                ${this.tab === 'surah' ? html`
                    <div class="surahs">
                        ${list.map(s => html`
                            <a class="surah card" href="?chapter=${s.n}">
                                <span class="badge"><span>${this.num(s.n)}</span></span>
                                <span class="txt">
                                    <strong>${this.lang === 'ar' ? displayName(s.ar) : s.name}</strong>
                                    <small>${this.lang === 'ar' ? s.name : pick(s, this.lang)}</small>
                                </span>
                                <span class="end">
                                    ${this.lang === 'ar' ? '' : html`<span class="quran">${s.ar}</span>`}
                                    <small>${this.tn('verses', s.verses)}</small>
                                </span>
                            </a>`)}
                    </div>` : html`
                    <div class="juz">
                        ${this.meta.juz.map(([c, v], i) => {
                            const s = this.meta.surahs[c - 1];
                            return html`
                                <a class="card" href="?chapter=${c}&verse=${v}">
                                    <strong>${this.t('juzN', { n: this.num(i + 1) })}</strong>
                                    <small>${this.t('startsAt', { s: verseRef(s, v, v, this.lang) })}</small>
                                </a>`;
                        })}
                    </div>`}
            </main>
        `;
    }

    renderReader() {
        const s = this.surah;
        const mode = this.prefs.mode;
        const style = `--ar-size:${this.prefs.arSize}rem; --tr-size:${this.prefs.trSize}rem`;

        if (mode === 'reel' && this.verses) {
            return html`
                <div style="max-width:760px;margin:12px auto 0;padding:0 var(--bb-gutter)">${this.renderModes()}</div>
                <bb-reel key="quran" no-reading font="quran" style="${style}; height:calc(100dvh - var(--bb-bar-h) - ${this.session ? 140 : 64}px)"
                         share-title=${surahName(s, this.lang)}
                         .langs=${['ar', 'en', 'fr']}
                         .items=${this.verses.map(v => ({ text: v.ar, subs: { en: v.en, fr: v.fr }, note: v.other, ref: this.verseRef(v) }))}
                         .index=${this.current - 1}
                         ?driven=${!!this.session}
                         @reel-change=${e => this.onReelChange(e.detail.index)}>
                </bb-reel>`;
        }

        return html`
            <main style=${style}>
                <header class="surah-head">
                    <span class="name quran">سورة ${s.ar}</span>
                    <h1 dir="ltr">${s.n}. ${s.name}</h1>
                    <div class="chips">
                        <span class="chip">${icon(s.place === 'makkah' ? 'mosque' : 'location_city')}${this.t(s.place)}</span>
                        <span class="chip">${this.tn('verses', s.verses)}</span>
                        ${this.lang === 'ar' ? '' : html`<span class="chip">${pick(s, this.lang)}</span>`}
                        <button class="chip" @click=${() => this.play(this.current || 1)}>${icon('play_arrow', 'fill')}${this.t('playFrom')}</button>
                        <button class="chip muqri" @click=${() => (this.listenOpen = true)} title=${this.t('listening')}>${icon('headphones')}${icon('repeat')}${this.t('muqri')}</button>
                    </div>
                </header>
                ${this.renderModes()}
                ${s.n !== 1 && s.n !== 9 ? html`<div class="bismillah">${BISMILLAH}</div>` : ''}
                ${this.loading || !this.verses ? loadingView(this.t.bind(this))
                    : mode === 'reading' ? this.renderMushaf() : this.renderVerses()}
                <nav class="pager">
                    ${s.n > 1 ? html`<a class="btn ghost" href="?chapter=${s.n - 1}">${icon('arrow_back', 'flip')}${this.t('prev')}</a>` : ''}
                    ${s.n < 114 ? html`<a class="btn ghost" href="?chapter=${s.n + 1}">${this.t('next')}${icon('arrow_forward', 'flip')}</a>` : ''}
                </nav>
            </main>
        `;
    }

    /** "With translation" on Arabic alone would look like the plain text: switch a translation on too. */
    chooseMode(m) {
        this.prefs.modeChosen = true;
        if (m === 'translation' && !this.visible.some(l => l !== 'ar')) {
            settings.setContent([...this.visible, this.lang === 'fr' ? 'fr' : 'en']);
        }
        this.setPref('mode', m);
    }

    renderModes() {
        const icons = { translation: 'translate', reading: 'menu_book', reel: 'view_carousel' };
        return html`
            <div class="modes">
                <div class="seg" role="group">
                    ${MODES.map(m => html`
                        <button aria-pressed=${this.prefs.mode === m} @click=${() => this.chooseMode(m)}>
                            ${icon(icons[m])}<span>${this.t(`${m}Mode`)}</span>
                        </button>`)}
                </div>
                <div class="listen-btns">
                    <button class="chip" @click=${() => (this.session ? this.stop() : this.startSession(this.current || 1, this.verses?.length))}
                            title=${this.session ? this.t('stop') : this.t('listen')}>
                        ${icon(this.session ? 'stop_circle' : 'play_circle', 'fill')}${this.session ? this.t('stop') : this.t('listen')}</button>
                    <button class="chip" @click=${() => (this.listenOpen = true)} title=${this.t('listening')}>${icon('headphones')}${this.t('muqri')}</button>
                </div>
            </div>`;
    }

    renderVerses() {
        return repeat(this.verses, v => v.n, v => html`
            <article class="verse ${v.n === this.current ? 'active' : ''} ${v.n === this.playing ? 'playing' : ''}" id="v${v.n}" data-n=${v.n}>
                <div class="side">
                    <span class="key">${this.chapter}:${v.n}</span>
                    <button class="icon-btn" @click=${() => this.play(v.n)} aria-label=${this.t('play')} title=${this.t('play')}>
                        ${icon(v.n === this.playing && !this.paused ? 'pause' : 'play_arrow', 'fill')}
                    </button>
                    ${this.verseActions(v)}
                </div>
                <div class="body">
                    ${this.renderVerseBody(v)}
                    ${getNote(this.chapter, v.n) ? html`<p class="note-text" dir="auto" @click=${() => { this.noteFor = v.n; }}>${getNote(this.chapter, v.n).text}</p>` : ''}
                </div>
            </article>
        `);
    }

    endMark(n) {
        return html`<span class="end-mark" role="img" aria-label=${`${this.t('verse')} ${arDigits(n)}`}><span class="n">${arDigits(n)}</span></span>`;
    }

    renderVerseBody(v) {
        const { ar, subs } = this.partsOf(v);
        const tagged = subs.length + (ar ? 1 : 0) > 1;
        const label = l => (l === 'other' ? (this.editions.find(e => e.name === this.prefs.otherEd)?.language || '').slice(0, 3) : l).toUpperCase();
        return html`
            ${ar ? html`<p class="ar" lang="ar">${v.ar} ${this.endMark(v.n)}</p>` : ''}
            ${subs.map(([l, text], k) => html`
                <p class="tr ${!ar && k === 0 ? 'lead' : ''}" lang=${l === 'other' ? '' : l} dir=${l === 'other' ? this.otherDir : 'ltr'}>
                    ${tagged ? html`<span class="tag">${label(l)}</span>` : ''}${text}${!ar && k === 0 ? html` <span class="num">(${v.n})</span>` : ''}
                </p>`)}`;
    }

    renderSelection() {
        const v = this.verses[this.selected - 1];
        if (!v) return '';
        return html`
            <div class="player" role="toolbar">
                <span>${this.verseRef(v)}</span>
                <button class="icon-btn" @click=${() => this.play(v.n)} aria-label=${this.t('play')} title=${this.t('play')}>${icon('play_arrow', 'fill')}</button>
                ${this.verseActions(v)}
                <button class="icon-btn" @click=${() => (this.selected = 0)} aria-label=${this.t('close')} title=${this.t('close')}>${icon('close')}</button>
            </div>`;
    }

    renderMushaf() {
        return html`
            <div class="mushaf card" lang="ar" @mouseup=${e => {
                // selecting words with the mouse selects their verse: its actions appear below
                const el = e.composedPath().find(n => n.classList?.contains('v'));
                if (el && String(window.getSelection?.() || '').trim()) this.selected = Number(el.dataset.n);
            }}>
                ${this.verses.map(v => html`<span class="v ${v.n === this.playing ? 'playing' : ''} ${v.n === this.selected ? 'selected' : ''}" id="v${v.n}" data-n=${v.n}
                    @click=${() => { if (!String(window.getSelection?.() || '').trim()) this.selected = this.selected === v.n ? 0 : v.n; }}>${v.ar} ${this.endMark(v.n)} </span>`)}
            </div>
        `;
    }
}

customElements.get('quran-app') || customElements.define('quran-app', QuranApp);
