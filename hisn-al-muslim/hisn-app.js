import { html, css } from '../lib/lit.js';
import { I18nElement, pick, preferReel } from '../lib/i18n.js';
import { base, icon, contentPicker, loadingView, errorView, pinnedRow, SectionSpy } from '../lib/ui.js';
import '../lib/reel.js';
import '../lib/verse-modal.js';
import { fetchJson } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';
import { copyText, shareContent, plain } from '../lib/share.js';
import { shareImage } from '../lib/share-image.js';
import { toggleSaved, isSaved } from '../lib/saved.js';
import { linkVerses, loadSurahs, verseStyles } from '../lib/verse-links.js';
import { linkHadith, hadithStyles } from '../lib/hadith-links.js';

/*
 * Hisn al-Muslim with its explanation (the former /sharh-hisn-al-muslim/ app), in three levels:
 * - the index: the 132 chapters grouped by moment of life, with a search; #t-day (a theme) and #c27 (a chapter)
 *   scroll to it;
 * - a chapter, ?ch=27: its supplications to read (one card each, &d=58 scrolls to the 58th of the list and the
 *   address follows the reader), as a reel (&view=reel), or its explanation (&view=sharh, &e=3: the 3rd part);
 * - ?ch=0: the explanation's introduction on the virtue of remembrance.
 * Every card, part and chapter can be saved to the profile, copied and shared with its own link.
 * api/hisn/sharh-map.json (scripts/build_hisn_sharh.py) says where each chapter's explanation begins.
 * Old links still open where they pointed: ?n= / ?story= (the reel), and /sharh-hisn-al-muslim/?c=&n= (redirected here).
 */

// Each chapter (0-based, in the book's order) under one moment of life.
const THEMES = [
    { id: 'day', icon: 'bedtime', name: { en: 'Morning, evening & sleep', ar: 'الصباح والمساء والنوم', fr: 'Matin, soir et sommeil' },
        chapters: [0, 26, 27, 28, 29, 30] },
    { id: 'home', icon: 'home', name: { en: 'Clothes, purity & home', ar: 'اللباس والطهارة والبيت', fr: 'Vêtements, purification et maison' },
        chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    { id: 'prayer', icon: 'mosque', name: { en: 'Mosque & prayer', ar: 'المسجد والصلاة', fr: 'Mosquée et prière' },
        chapters: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 31, 32] },
    { id: 'hardship', icon: 'shield', name: { en: 'Worry, fear & protection', ar: 'الهم والخوف والتحصين', fr: 'Soucis, peur et protection' },
        chapters: [33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 44, 45, 81, 87, 91, 93, 124, 125, 127] },
    { id: 'illness', icon: 'healing', name: { en: 'Illness, calamity & death', ar: 'المرض والمصيبة والموت', fr: 'Maladie, épreuve et décès' },
        chapters: [48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 123] },
    { id: 'nature', icon: 'thunderstorm', name: { en: 'Wind, rain & nature', ar: 'الريح والمطر والطبيعة', fr: 'Vent, pluie et nature' },
        chapters: [60, 61, 62, 63, 64, 65, 66, 75, 109, 110] },
    { id: 'food', icon: 'restaurant', name: { en: 'Food, fasting & guests', ar: 'الطعام والصيام والضيافة', fr: 'Repas, jeûne et invités' },
        chapters: [67, 68, 69, 70, 71, 72, 73, 74] },
    { id: 'family', icon: 'family_restroom', name: { en: 'Marriage & children', ar: 'الزواج والأولاد', fr: 'Mariage et enfants' },
        chapters: [46, 47, 78, 79, 80] },
    { id: 'people', icon: 'groups', name: { en: 'With people', ar: 'مع الناس', fr: 'Avec les gens' },
        chapters: [76, 77, 82, 83, 84, 85, 86, 88, 89, 90, 92, 105, 107, 108, 111, 112, 113, 121, 122] },
    { id: 'travel', icon: 'flight', name: { en: 'Travel & the market', ar: 'السفر والسوق', fr: 'Voyage et marché' },
        chapters: [94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104] },
    { id: 'hajj', icon: 'tour', name: { en: 'Hajj, ʿUmrah & sacrifice', ar: 'الحج والعمرة والأضحية', fr: 'Hajj, ʿOmra et sacrifice' },
        chapters: [114, 115, 116, 117, 118, 119, 120, 126] },
    { id: 'dhikr', icon: 'auto_awesome', name: { en: 'Forgiveness & the virtue of dhikr', ar: 'الاستغفار وفضل الذكر', fr: 'Repentir et mérite du dhikr' },
        chapters: [43, 106, 128, 129, 130, 131] }
];

const VIEWS = [['read', 'format_list_bulleted'], ['reel', 'view_carousel'], ['sharh', 'school']];
const LAST_SHARH = 119;   // the explanation's last chapter (120, on the bearer of the Quran, is another subject)

// Folded text for the search: no vowels or accents, one form of alif, ya and ta marbuta, lower case.
const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ْٰـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[ʿʾ'’`]/g, '');

// Split the English field into transliteration / translation / reference.
function parseEnglish(english = '') {
    const blocks = english.trim().split(/\n\s*\n/).map(b => b.trim()).filter(Boolean);
    const refAt = blocks.findIndex(b => /^Reference:/i.test(b));
    const body = refAt === -1 ? blocks : blocks.slice(0, refAt);
    const reference = refAt === -1 ? '' : blocks.slice(refAt).join('\n').replace(/^Reference:\s*/i, '');
    const [translit = '', ...translation] = body.length > 1 ? body : ['', ...body];
    return {
        translit: translit.replace(/\s*\n\s*/g, ' '),
        translation: translation.join('\n\n').replace(/[ \t]*\n[ \t]*/g, ' ').replace(/ {2,}/g, ' '),
        reference: reference.replace(/\s*\n\s*/g, ' ')
    };
}

export class HisnApp extends I18nElement {
    static properties = {
        duas: { state: true },
        chapters: { state: true },
        ch: { state: true },
        view: { state: true },
        d: { state: true },
        e: { state: true },
        q: { state: true },
        sharh: { state: true },
        error: { state: true }
    };

    static strings = {
        en: {
            lead: 'The supplications of Hisn al-Muslim for every moment of the day, each with its source, and the explanation of every chapter.',
            find: 'Find a chapter: sleep, rain, travel…', none: 'No chapter matches.', chapter: 'Chapter {n}', of: 'Chapter {a} of {b}',
            duas: { one: '{n} supplication', many: '{n} supplications' }, read: 'Read', reel: 'Reel', sharh: 'Explanation',
            source: 'Hisn al-Muslim {n}', intro: 'The virtue of remembrance', introLead: 'Verses and hadiths on the virtue of dhikr, explained: read it first.', introKicker: 'Start here', introGo: 'Read',
            inArabic: 'The explanation is in Arabic.', part: 'Part {n}', prev: 'Previous chapter', next: 'Next chapter', all: 'All chapters',
            link: 'Copy the link', saveChapter: 'Save this chapter'
        },
        ar: {
            lead: 'أدعية حصن المسلم لكل لحظة من اليوم، كلٌّ بمصدره، مع شرح كل باب.',
            find: 'ابحث عن باب: النوم، المطر، السفر…', none: 'لا باب يطابق البحث.', chapter: 'الباب {n}', of: 'الباب {a} من {b}',
            duas: { one: 'دعاء واحد', two: 'دعاءان', few: '{n} أدعية', many: '{n} دعاءً' }, read: 'قراءة', reel: 'متتابع', sharh: 'الشرح',
            source: 'حصن المسلم {n}', intro: 'فضل الذكر', introLead: 'آيات وأحاديث في فضل الذكر مع شرحها: ابدأ بها.', introKicker: 'ابدأ من هنا', introGo: 'اقرأ',
            inArabic: '', part: 'الفقرة {n}', prev: 'الباب السابق', next: 'الباب التالي', all: 'كل الأبواب',
            link: 'نسخ الرابط', saveChapter: 'احفظ هذا الباب'
        },
        fr: {
            lead: 'Les invocations de la Citadelle du musulman pour chaque moment de la journée, avec leur source, et l’explication de chaque chapitre.',
            find: 'Chercher un chapitre : sommeil, pluie, voyage…', none: 'Aucun chapitre ne correspond.', chapter: 'Chapitre {n}', of: 'Chapitre {a} sur {b}',
            duas: { one: '{n} invocation', many: '{n} invocations' }, read: 'Lecture', reel: 'Défilement', sharh: 'Explication',
            source: 'Citadelle du musulman {n}', intro: 'Le mérite du rappel', introLead: 'Versets et hadiths sur le mérite du dhikr, expliqués : à lire en premier.', introKicker: 'Commencer ici', introGo: 'Lire',
            inArabic: 'L’explication est en arabe.', part: 'Partie {n}', prev: 'Chapitre précédent', next: 'Chapitre suivant', all: 'Tous les chapitres',
            link: 'Copier le lien', saveChapter: 'Enregistrer ce chapitre'
        }
    };

    static styles = [base, pinnedRow, verseStyles, hadithStyles, css`
        :host { display: block; min-height: 100vh; --c: var(--app-color, var(--bb-primary)); }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) 96px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        [id] { scroll-margin-top: calc(var(--bb-bar-h) + 14px); }
        section[id^='t-'] { scroll-margin-top: calc(var(--bb-bar-h) + 62px); }
        .center { display: flex; justify-content: center; }
        .center .seg { width: min(100%, 460px); }
        a.chip:hover { border-color: var(--c); }
        /* The way in: a full-width card with the verse of dhikr, before the chapters. */
        .intro { width: 100%; display: flex; align-items: center; gap: 14px; padding: 18px; color: inherit; text-decoration: none;
            border-inline-start: 4px solid var(--c); position: relative; overflow: hidden;
            background: linear-gradient(135deg, color-mix(in srgb, var(--c) 16%, var(--bb-elevated)), var(--bb-elevated) 70%); }
        .intro:hover { border-color: var(--c); box-shadow: var(--bb-shadow); }
        .intro .bg { position: absolute; inset-inline-end: -10px; bottom: -22px; font-size: 110px; opacity: .07; color: var(--ct); pointer-events: none; }
        .intro .txt { flex: 1; display: grid; gap: 4px; text-align: start; }
        .intro .aya small { font-family: var(--bb-font-ar); font-size: .7rem; }
        .intro .kicker { color: var(--ct); font-size: .75rem; font-weight: 700; letter-spacing: .02em; }
        .intro strong { font-size: 1.15rem; }
        .intro .aya { font-family: var(--bb-font-quran); font-size: 1.25rem; line-height: 1.9; color: var(--bb-text); }
        .intro small { color: var(--bb-muted); line-height: 1.6; }
        .intro .go { flex: none; display: inline-flex; align-items: center; gap: 4px; padding: 8px 14px; border-radius: 999px;
            background: var(--c); color: #fff; font-weight: 700; font-size: .9rem; }
        .intro .badge { width: 52px; height: 52px; }
        .intro .badge .icon { font-size: 28px; }
        @media (max-width: 520px) { .intro { flex-wrap: wrap; } .intro .go { margin-inline-start: auto; } .intro .badge { display: none; } }
        .badge { width: 40px; height: 40px; border-radius: 50%; flex: none; display: grid; place-items: center; font-weight: 700; font-size: .85rem;
            color: var(--ct); background: color-mix(in srgb, var(--c) 14%, transparent); }
        h2 { display: flex; align-items: center; gap: 8px; font-size: var(--bb-h2, 1.05rem); margin: 8px 0 10px; }
        h2 .icon { color: var(--ct); }
        .list { list-style: none; display: grid; gap: 8px; }
        .row { display: flex; align-items: center; gap: 4px; padding-inline-end: 6px; }
        .row a { flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px; padding: 12px 6px 12px 14px; }
        .row a:dir(rtl) { padding: 12px 14px 12px 6px; }
        .row .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.4; }
        .row .txt small { color: var(--bb-muted); font-size: .8rem; }
        .row.target { border-color: var(--c); }
        .empty { text-align: center; color: var(--bb-muted); padding: 24px; }

        .head { text-align: center; display: grid; gap: 6px; justify-items: center; }
        .head .kicker { color: var(--ct); font-weight: 700; font-size: .85rem; }
        .head h1 { font-size: var(--bb-h1-sm, 1.5rem); line-height: 1.5; }
        .head .ar-title { font-family: var(--bb-font-ar); font-size: 1.35rem; color: var(--bb-muted); }
        .tools { display: flex; justify-content: center; gap: 4px; flex-wrap: wrap; }

        .dua { padding: 16px 16px 10px; display: grid; gap: 10px; transition: border-color .3s, box-shadow .3s; }
        .dua.target, .part.target { border-color: var(--c); box-shadow: 0 0 0 3px color-mix(in srgb, var(--c) 18%, transparent); }
        .dua header { display: flex; align-items: center; gap: 8px; }
        .dua header .badge { width: 34px; height: 34px; font-size: .8rem; }
        .dua header small { flex: 1; color: var(--bb-muted); font-size: .8rem; }
        .dua .ar { font-family: var(--bb-font-ar); font-size: 1.45rem; line-height: 2.1; white-space: pre-line; text-align: center; }
        .dua .translit { color: var(--bb-muted); font-style: italic; line-height: 1.7; }
        .dua .tr { line-height: 1.75; }
        .dua .src { color: var(--bb-muted); font-size: .85rem; }
        .dua footer, .part footer { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 2px; border-top: 1px solid var(--bb-border); padding-top: 4px; }

        .part { padding: 16px; display: grid; gap: 10px; }
        .part .text { font-family: var(--bb-font-ar); line-height: 2; white-space: pre-line; font-size: 1.08rem; }
        .part small { color: var(--ct); font-weight: 600; font-size: .8rem; }
        .note { text-align: center; color: var(--bb-muted); font-size: .9rem; }
        .nav { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
        .nav .btn { flex: 1 1 160px; min-width: 0; }
        .nav .btn > span:not(.icon) { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        bb-reel { height: calc(100dvh - var(--bb-bar-h) - 210px); min-height: 420px; }
    `];

    constructor() {
        super();
        this.spy = new SectionSpy(this, "section[id^='t-']");
        this.duas = null;
        this.chapters = [];
        this.sharh = null;
        this.error = false;
        this.q = '';
        this.readUrl();
        this._pop = () => { this.readUrl(); this.ready(); };
        this._scroll = () => this.follow();
        this._saved = () => this.requestUpdate();
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('popstate', this._pop);
        window.addEventListener('scroll', this._scroll, { passive: true });
        window.addEventListener('bb-saved', this._saved);
        loadSurahs().then(() => this.requestUpdate(), () => {});
        this.load();
    }

    disconnectedCallback() {
        window.removeEventListener('popstate', this._pop);
        window.removeEventListener('scroll', this._scroll);
        window.removeEventListener('bb-saved', this._saved);
        super.disconnectedCallback();
    }

    /** ?ch= (1-based, 0: the introduction), &view=, &d= (1-based in the list of supplications), &e= (1-based part). */
    readUrl() {
        const int = k => { const n = parseInt(getQuery(k), 10); return isNaN(n) ? null : n; };
        this.ch = int('ch');
        this.view = ['read', 'reel', 'sharh'].includes(getQuery('view')) ? getQuery('view') : preferReel() ? 'reel' : 'read';
        this.d = int('d');
        this.e = int('e');
        this.legacy = int('n') ?? (int('story') !== null ? int('story') + 1 : null);
        if (this.ch === 0) this.view = 'sharh';
    }

    async load() {
        this.error = false;
        try {
            const [data, chapters, map] = await Promise.all([
                fetchJson('/api/hisn/hisnulmuslim.json'),
                fetchJson('/api/hisn/chapters.json'),
                fetchJson('/api/hisn/sharh-map.json')
            ]);
            this.map = map;
            this.chapters = chapters.map((c, i) => ({ ...c, n: i + 1, end: chapters[i + 1]?.start ?? data.length }));
            this.duas = data.map((x, i) => ({ i: i + 1, num: Number(/(\d+)/.exec(x.reference)?.[1]) || i + 1, ar: (x.arabic || '').trim(), ...parseEnglish(x.english) }));
            // A link from the old reel (?n=) opens the same supplication in its chapter, as a reel.
            if (this.legacy !== null && this.ch === null && this.legacy >= 1 && this.legacy <= data.length) {
                this.ch = this.chapterOfDua(this.legacy).n;
                this.d = this.legacy;
                this.view = 'reel';
                history.replaceState(history.state, '', this.url());
            }
            if (this.ch !== null && (this.ch < 0 || this.ch > this.chapters.length)) this.ch = null;
            await this.ready();
        } catch (err) {
            console.error('Failed to load Hisn al-Muslim:', err);
            this.error = true;
        }
    }

    async loadSharh() {
        if (this.sharh) return;
        const data = await fetchJson('/api/sharh/sharh.json');
        // Every screen of the explanation in order, and where each chapter's part begins in it.
        const flat = [];
        for (const c of data.chapters) {
            if (c.n > LAST_SHARH) break;
            c.slides.forEach((text, i) => flat.push({ c: c.n, i, text }));
        }
        const starts = this.map.map(([c, i]) => flat.findIndex(x => x.c === c && x.i === i));
        const intro = flat.findIndex(x => x.c > 1);
        this.sharh = {
            // Chapter k's parts: from its start to the next chapter that starts further on (0: the introduction).
            of: k => {
                if (k === 0) return flat.slice(0, intro);
                const a = starts[k - 1];
                const b = starts.slice(k).find(s => s > a) ?? flat.length;
                return a < 0 ? [] : flat.slice(a, b);
            },
            // Where a screen of the old /sharh-hisn-al-muslim/ app now is: [chapter, part].
            find: (c, i) => {
                const at = flat.findIndex(x => x.c === c && x.i === i);
                if (at < 0 || at < intro) return [0, Math.max(at, 0) + 1];
                let k = 0;
                starts.forEach((s, j) => { if (s >= 0 && s <= at) k = j; });
                return [k + 1, at - starts[k] + 1];
            }
        };
    }

    chapterOfDua(i) {
        return this.chapters.find(c => c.start < i && i <= c.end);
    }

    get chapter() {
        return this.ch > 0 ? this.chapters[this.ch - 1] : null;
    }

    duasOf(c) {
        return this.duas.slice(c.start, c.end);
    }

    title(c, lang = this.lang) {
        return c ? pick(c, lang) : this.constructor.strings[lang].intro;
    }

    /* ---------- navigation and addresses ---------- */

    /** Go to a chapter (null: the index, at the chapter left) or another view of it, as a new history entry. */
    async go(ch, view = 'read', { d = null, e = null, replace = false } = {}) {
        const left = this.ch;
        this.ch = ch;
        this.view = ch === 0 ? 'sharh' : view;
        this.d = d;
        this.e = e;
        // A chapter opened from the index remembers it, so the arrow can go back instead of adding the index
        // again (which made Back return into the chapter, a loop).
        const state = left === null && ch !== null ? { fromIndex: true } : null;
        history[replace ? 'replaceState' : 'pushState'](state, '', this.url() + (ch === null && left ? `#c${left}` : ''));
        if (!d && !e && (ch !== null || !left)) window.scrollTo(0, 0);
        await this.ready();
    }

    /** Back to the index: through history when the chapter was opened from it, else in place of the chapter. */
    toIndex() {
        if (history.state?.fromIndex) history.back();
        else this.go(null, 'read', { replace: true });
    }

    /** The app bar's arrow, in a chapter: back to the index here, at that chapter, without reloading. */
    onBar(e) {
        if (this.ch === null || !e.composedPath().some(el => el.tagName === 'A' && el.getAttribute('href') === './')) return;
        e.preventDefault();
        e.stopPropagation();   // before the bar's own handler, which would leave the page
        this.toIndex();
    }

    url({ d = this.d, e = this.e, view = this.view, ch = this.ch } = {}) {
        if (ch === null) return location.pathname;
        const q = new URLSearchParams({ ch });
        if (ch !== 0) q.set('view', view);
        if (view === 'sharh' && e) q.set('e', e);
        if (view !== 'sharh' && d) q.set('d', d);
        return `${location.pathname}?${q}`;
    }

    absolute(params) {
        return new URL(this.url(params), location.href).href;
    }

    /** Once drawn: scroll to the card, part or chapter the address names, and remember the place. */
    async ready() {
        if (this.view === 'sharh' && this.ch !== null) await this.loadSharh();
        const c = this.chapter;
        if (this.d && (!c || this.d <= c.start || this.d > c.end)) {   // a supplication of another chapter
            this.d = null;
            history.replaceState(history.state, '', this.url());
        }
        await this.updateComplete;
        const target = this.ch === null ? location.hash.slice(1)
            : this.view === 'read' && this.d ? `d${this.d}` : this.view === 'sharh' && this.e ? `e${this.e}` : '';
        this._following = false;
        if (target) await this.scrollToId(target);
        setTimeout(() => (this._following = true), 300);
        this.persist();
    }

    /**
     * Bring a card to the top, and keep it there while the page settles (fonts, the bar, long texts above
     * it): checked for a moment and scrolled again if it moved, until the reader touches the page.
     */
    async scrollToId(id) {
        await document.fonts?.ready;
        let touched = false;
        const stop = () => (touched = true);
        const events = ['wheel', 'touchstart', 'keydown'];
        events.forEach(ev => addEventListener(ev, stop, { once: true, passive: true }));
        for (let k = 0; k < 8 && !touched; k++) {
            const el = this.renderRoot.getElementById(id);
            if (!el) break;
            const bar = this.renderRoot.querySelector('bb-app-bar')?.getBoundingClientRect().bottom || 60;
            if (Math.abs(el.getBoundingClientRect().top - bar - 14) > 24) el.scrollIntoView({ block: 'start' });
            await new Promise(r => setTimeout(r, 200));
        }
        events.forEach(ev => removeEventListener(ev, stop));
    }

    /** While reading, the address follows the card or part at the top of the screen. */
    follow() {
        if (!this._following || this.ch === null || this.view === 'reel') return;
        clearTimeout(this._followTimer);
        this._followTimer = setTimeout(() => {
            const top = this.renderRoot.querySelector('bb-app-bar')?.getBoundingClientRect().bottom || 60;
            const cards = [...this.renderRoot.querySelectorAll(this.view === 'sharh' ? '.part' : '.dua')];
            // The card under a line a little below the bar: the one being read.
            const line = top + 100;
            const card = cards.find(el => el.getBoundingClientRect().bottom > line);
            if (!card) return;
            const n = Number(card.id.slice(1));
            const first = card === cards[0] && scrollY < 80;
            const value = first ? null : n;
            if (this.view === 'sharh' ? value === this.e : value === this.d) return;
            if (this.view === 'sharh') this.e = value; else this.d = value;
            history.replaceState(history.state, '', this.url());
            this.persist();
        }, 150);
    }

    persist() {
        if (!this.duas) return;
        if (this.ch === null) {
            saveProgress('hisn', { en: 'Hisn al-Muslim', ar: 'حصن المسلم', fr: 'Citadelle du musulman' });
            return;
        }
        const label = l => `${this.title(this.chapter, l)}${this.view === 'sharh' && this.ch ? ` · ${this.constructor.strings[l].sharh}` : ''}`;
        saveProgress('hisn', { en: label('en'), ar: label('ar'), fr: label('fr') });
    }

    /* ---------- actions ---------- */

    duaText(x) {
        const shown = this.shown(['ar', 'en']);
        return [shown.includes('ar') ? x.ar : '', shown.includes('en') ? [x.translit, x.translation].filter(Boolean).join('\n\n') : '',
            x.reference, this.t('source', { n: this.digitsIn(x.num) })].filter(Boolean).join('\n\n');
    }

    /** Save, copy, image, link, share: the same actions on a chapter, a supplication and a part of the explanation. */
    tools({ url, title, text, ref, image }) {
        const path = new URL(url).pathname + new URL(url).search;
        const saved = isSaved(path);
        return html`
            <button class="icon-btn ${saved ? 'active' : ''}" title=${this.t('save')} aria-label=${this.t('save')} aria-pressed=${saved}
                    @click=${() => toggleSaved({ url: path, app: 'hisn', title, text, ref })}>${icon(saved ? 'bookmark_added' : 'bookmark', saved ? 'fill' : '')}</button>
            <button class="icon-btn" title=${this.t('copy')} aria-label=${this.t('copy')} @click=${() => copyText(`${text}\n\n${url}`)}>${icon('content_copy')}</button>
            ${image ? html`<button class="icon-btn" title=${this.t('shareImage')} aria-label=${this.t('shareImage')} @click=${image}>${icon('image')}</button>` : ''}
            <button class="icon-btn" title=${this.t('link')} aria-label=${this.t('link')} @click=${() => copyText(url, this.t('linkCopied'))}>${icon('link')}</button>
            <button class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')}
                    @click=${() => shareContent({ title, text: text.length > 280 ? `${text.slice(0, 277)}…` : text, url })}>${icon('share')}</button>`;
    }

    /* ---------- views ---------- */

    renderIndex() {
        const q = fold(this.q.trim());
        // A word that starts with the search («rain», not «craint»), with or without «ال»; a phrase anywhere.
        const words = x => fold(x).split(/[\s,،.()؟?«»:;-]+/).flatMap(w => [w, w.replace(/^(?:و|ب|ف|ل)?(?:ال|لل)/, '')]);
        const match = c => !q || String(c.n) === q || (q.includes(' ')
            ? [c.ar, c.en, c.fr].some(x => fold(x).includes(q))
            : [c.ar, c.en, c.fr].some(x => words(x).some(w => w.startsWith(q))));
        const themes = THEMES.map(th => ({ ...th, list: th.chapters.map(i => this.chapters[i]).filter(match) })).filter(th => th.list.length);
        const jump = (e, id) => {
            e.preventDefault();
            history.replaceState(history.state, '', `${location.pathname}#${id}`);
            this.renderRoot.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        };
        return html`
            <p class="lead">${this.t('lead')}</p>
            <label class="search">${icon('search')}
                <input type="search" .value=${this.q} placeholder=${this.t('find')} aria-label=${this.t('find')} @input=${e => (this.q = e.target.value)}></label>
            ${q ? '' : html`
                <nav class="chips pinned" aria-label=${this.t('all')}>${THEMES.map(th => html`
                    <a class="chip ${this.spy.active === `t-${th.id}` ? 'on' : ''}" href="#t-${th.id}" @click=${e => jump(e, `t-${th.id}`)}>${icon(th.icon)}${pick(th.name, this.lang)}</a>`)}</nav>
                <a class="intro card" href="?ch=0" @click=${e => { e.preventDefault(); this.go(0); }}>
                    <span class="icon bg" aria-hidden="true">auto_awesome</span>
                    <span class="badge">${icon('auto_awesome')}</span>
                    <span class="txt">
                        <span class="kicker">${this.t('introKicker')}</span>
                        <strong>${this.t('intro')}</strong>
                        <span class="aya" lang="ar" dir="rtl">﴿فَاذْكُرُونِي أَذْكُرْكُمْ﴾ <small>[البقرة: ١٥٢]</small></span>
                        <small>${this.t('introLead')}</small>
                    </span>
                    <span class="go">${this.t('introGo')}${icon('chevron_right', 'flip')}</span></a>`}
            ${themes.length ? themes.map(th => html`
                <section id="t-${th.id}">
                    <h2>${icon(th.icon)}${pick(th.name, this.lang)}</h2>
                    <ol class="list">${th.list.map(c => this.renderRow(c))}</ol>
                </section>`) : html`<p class="empty">${this.t('none')}</p>`}`;
    }

    renderRow(c) {
        const path = `${location.pathname}?ch=${c.n}`;
        const saved = isSaved(path);
        return html`
            <li class="row card ${location.hash === `#c${c.n}` ? 'target' : ''}" id="c${c.n}">
                <a href="?ch=${c.n}" @click=${e => {
                    e.preventDefault();
                    // The index remembers the chapter left, so Back returns to it.
                    history.replaceState(history.state, '', `${location.pathname}#c${c.n}`);
                    this.go(c.n);
                }}>
                    <span class="badge">${this.num(c.n)}</span>
                    <span class="txt"><strong>${pick(c, this.lang)}</strong>
                        <small>${this.tn('duas', c.end - c.start)}${this.lang === 'ar' ? '' : html` · <bdi lang="ar">${c.ar}</bdi>`}</small></span>
                </a>
                <button class="icon-btn ${saved ? 'active' : ''}" aria-pressed=${saved} title=${this.t('saveChapter')} aria-label=${this.t('saveChapter')}
                        @click=${() => toggleSaved({ url: path, app: 'hisn', title: pick(c, this.lang), text: c.ar, ref: this.t('chapter', { n: this.num(c.n) }) })}>
                    ${icon(saved ? 'bookmark_added' : 'bookmark', saved ? 'fill' : '')}</button>
            </li>`;
    }

    renderChapter() {
        const c = this.chapter;
        const url = this.absolute({ d: null, e: null, view: this.view === 'sharh' ? 'sharh' : 'read' });
        return html`
            <header class="head">
                <span class="kicker">${c ? this.t('of', { a: this.num(c.n), b: this.num(this.chapters.length) }) : this.t('sharh')}</span>
                <h1>${this.title(c)}</h1>
                ${c && this.lang !== 'ar' ? html`<span class="ar-title" lang="ar">${c.ar}</span>` : ''}
                ${c ? html`<small style="color:var(--bb-muted)">${this.tn('duas', c.end - c.start)}</small>` : ''}
                <div class="tools">${this.tools({ url, title: this.title(c), text: c ? c.ar : this.t('intro'), ref: c ? this.t('chapter', { n: this.num(c.n) }) : this.t('sharh') })}</div>
            </header>
            ${c ? html`
                <div class="center"><div class="seg" role="group">${VIEWS.map(([v, ic]) => html`
                    <button aria-pressed=${this.view === v} @click=${() => this.view !== v && this.go(this.ch, v)}>${icon(ic)}<span>${this.t(v)}</span></button>`)}
                </div></div>` : ''}
            ${this.view === 'sharh' ? this.renderSharh() : this.view === 'reel' ? this.renderReel() : this.renderDuas()}
            ${this.renderNav()}
            <bb-verse-modal></bb-verse-modal>`;
    }

    renderDuas() {
        const shown = this.shown(['ar', 'en']);
        const open = (s, f, t) => this.renderRoot.querySelector('bb-verse-modal')?.open(s, f, t);
        return html`
            ${contentPicker(this, ['ar', 'en'])}
            ${this.duasOf(this.chapter).map(x => {
                const src = this.t('source', { n: this.digitsIn(x.num) });
                const title = `${pick(this.chapter, this.lang)} · ${src}`;
                return html`
                    <article class="dua card ${x.i === this.d ? 'target' : ''}" id="d${x.i}">
                        <header><span class="badge">${this.digitsIn(x.num)}</span><small>${src}</small></header>
                        ${shown.includes('ar') ? html`<p class="ar" lang="ar" dir="rtl">${linkHadith(linkVerses(x.ar, open))}</p>` : ''}
                        ${shown.includes('en') && x.translit ? html`<p class="translit" lang="en" dir="ltr">${x.translit}</p>` : ''}
                        ${shown.includes('en') ? html`<p class="tr" lang="en" dir="ltr">${linkHadith(linkVerses(x.translation, open))}</p>` : ''}
                        ${x.reference ? html`<p class="src" dir="auto">${x.reference}</p>` : ''}
                        <footer>${this.tools({ url: this.absolute({ d: x.i, view: 'read' }), title, text: this.duaText(x), ref: src,
                            image: () => shareImage({ text: x.ar, sub: this.lang === 'ar' ? '' : x.translation, ref: title }) })}</footer>
                    </article>`;
            })}`;
    }

    renderReel() {
        const list = this.duasOf(this.chapter);
        const at = Math.max(0, list.findIndex(x => x.i === this.d));
        return html`
            <bb-reel key="hisn" no-reading .langs=${['ar', 'en']}
                     share-title=${pick(this.chapter, this.lang)}
                     .items=${list.map(x => ({ text: x.ar, subs: { en: [x.translation, x.reference].filter(Boolean).join('\n\n') },
                         title: pick(this.chapter, this.lang), ref: this.t('source', { n: this.digitsIn(x.num) }) }))}
                     .index=${at}
                     @reel-change=${e => { this.d = list[e.detail.index]?.i ?? null; history.replaceState(history.state, '', this.url()); this.persist(); }}>
            </bb-reel>`;
    }

    renderSharh() {
        if (!this.sharh) return loadingView(this.t.bind(this));
        const open = (s, f, t) => this.renderRoot.querySelector('bb-verse-modal')?.open(s, f, t);
        return html`
            ${this.lang === 'ar' ? '' : html`<p class="note">${this.t('inArabic')}</p>`}
            ${this.sharh.of(this.ch).map((p, k) => {
                const n = k + 1;
                const part = this.t('part', { n: this.num(n) });
                return html`
                    <article class="part card ${n === this.e ? 'target' : ''}" id="e${n}">
                        <small>${part}</small>
                        <div class="text" lang="ar" dir="rtl">${linkHadith(linkVerses(p.text, open))}</div>
                        <footer>${this.tools({ url: this.absolute({ e: n, view: 'sharh' }), title: `${this.title(this.chapter)} · ${this.t('sharh')} · ${part}`,
                            text: plain(p.text), ref: this.t('sharh') })}</footer>
                    </article>`;
            })}`;
    }

    renderNav() {
        const n = this.ch;
        const prev = n > 0 ? n - 1 : null;
        const next = n < this.chapters.length ? n + 1 : null;
        const label = k => this.title(k ? this.chapters[k - 1] : null);
        const to = (k, e) => { e.preventDefault(); this.go(k, this.view); };
        return html`
            <nav class="nav">
                ${prev !== null ? html`<a class="btn ghost" href=${this.url({ ch: prev, d: null, e: null })} title=${label(prev)}
                    @click=${e => to(prev, e)}>${icon('arrow_back', 'flip')}<span>${label(prev)}</span></a>` : ''}
                <a class="btn ghost" href="./#c${n}" @click=${e => { e.preventDefault(); this.toIndex(); }}>${icon('format_list_numbered')}${this.t('all')}</a>
                ${next !== null ? html`<a class="btn ghost" href=${this.url({ ch: next, d: null, e: null })} title=${label(next)}
                    @click=${e => to(next, e)}><span>${label(next)}</span>${icon('arrow_forward', 'flip')}</a>` : ''}
            </nav>`;
    }

    render() {
        const inChapter = this.duas && this.ch !== null;
        // The back link is set from the address at once: the bar scrolls to the top when it changes.
        return html`
            <bb-app-bar app="hisn" home-link=${this.ch !== null ? './' : '/'} @click=${{ handleEvent: e => this.onBar(e), capture: true }} langs=${inChapter && this.view !== 'sharh' ? 'ar,en' : ''}
                        subheading=${inChapter ? this.title(this.chapter) : ''}></bb-app-bar>
            <main>
                ${this.error ? errorView(this.t.bind(this), () => this.load())
                    : !this.duas ? loadingView(this.t.bind(this))
                    : inChapter ? this.renderChapter() : this.renderIndex()}
            </main>`;
    }
}

customElements.get('hisn-app') || customElements.define('hisn-app', HisnApp);
