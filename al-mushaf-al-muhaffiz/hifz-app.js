import { html, css } from '../lib/lit.js';
import { I18nElement, num } from '../lib/i18n.js';
import { base, icon, loadingView, errorView, toast } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { displayName, surahName } from '../lib/verse-links.js';
import { BRAND } from '../lib/brand.js';

const API = '/api/quran';
const EDITION = 'ara-quranuthmanihaf';
const PAGES = 604;
const BISMILLAH = 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';
const SCALES = [0.85, 1, 1.15, 1.3, 1.5];
const INTERVALS = [300, 500, 800, 1200, 1800, 2500, 4000];
const MARK_COLORS = ['#e5484d', '#f08c00', '#2f9e44', '#3b6fd8'];
const LETTER = /[ء-يٱ-ۓ]/;
const arDigits = n => num(n, 'ar');

// Pause and section marks are separate tokens in the text: keep them on the word before.
// The text also has a space between an open tanween and its alif or alif maqsura
// (هُدࣰ ى): glue that letter back to its word.
function words(text) {
    const out = [];
    for (const token of text.split(/\s+/).filter(Boolean)) {
        if (out.length && (token === 'ا' || token === 'ى')) out[out.length - 1] += token;
        else if (out.length && !LETTER.test(token)) out[out.length - 1] += ` ${token}`;
        else out.push(token);
    }
    return out;
}

/**
 * <hifz-app> — memorise the Quran page by page: every word of the Madani page
 * is hidden; slide a finger along a line (or drag the mouse) to reveal the
 * words, tap a word or a verse number to show or hide it, or let the words
 * appear one by one. Words you got wrong can be marked in colour.
 */
export class HifzApp extends I18nElement {
    static properties = {
        page: { state: true },
        verses: { state: true },
        error: { state: true },
        playing: { state: true },
        marking: { state: true },
        panel: { state: true },
        prefs: { state: true },
        marks: { state: true }
    };

    static strings = {
        en: {
            page: 'Page', of: 'of {n}', surah: 'Surah', juz: 'Juz {n}', juzLabel: 'Juz',
            showAll: 'Show the page', hideAll: 'Hide the page',
            auto: 'Reveal word by word', stop: 'Stop', slower: 'Slower', faster: 'Faster', seconds: '{n} s',
            mark: 'Mark mistakes', markHint: 'Tap the words you got wrong to mark them.',
            options: 'Options', textSize: 'Text size', autoNext: 'Go on to the next page',
            wake: 'Keep the screen on', fullscreen: 'Full screen', markColor: 'Mark colour',
            marks: 'Marks', marksCount: '{n} marked words', export: 'Export', import: 'Import', clear: 'Clear',
            imported: 'Marks imported', badFile: `This file is not a marks file from ${BRAND.en}`,
            cleared: 'Marks cleared', done: 'Page revealed',
            help: 'How to use',
            help1: 'Every word is hidden. Recite from memory, then slide your finger along a line (or drag the mouse) to check.',
            help2: 'Tap a word to show or hide it; tap a verse number to show or hide the whole verse.',
            help3: 'Turn on "Mark mistakes" and tap the words you forgot: they stay coloured, even hidden, for your next review.'
        },
        ar: {
            page: 'صفحة', of: 'من {n}', surah: 'السورة', juz: 'الجزء {n}', juzLabel: 'الجزء',
            showAll: 'إظهار الصفحة', hideAll: 'إخفاء الصفحة',
            auto: 'الإظهار التلقائي', stop: 'إيقاف', slower: 'زيادة المدة بين الكلمات', faster: 'تقليل المدة بين الكلمات', seconds: '{n} ث',
            mark: 'تعليم الأخطاء', markHint: 'اضغط على الكلمات التي أخطأت فيها لتعليمها.',
            options: 'الإعدادات', textSize: 'حجم الخط', autoNext: 'الانتقال التلقائي إلى الصفحة التالية',
            wake: 'إبقاء الشاشة مضاءة', fullscreen: 'ملء الشاشة', markColor: 'لون العلامة',
            marks: 'العلامات', marksCount: { one: 'كلمة واحدة معلّمة', two: 'كلمتان معلّمتان', few: '{n} كلمات معلّمة', many: '{n} كلمة معلّمة' }, export: 'تصدير', import: 'استيراد', clear: 'مسح',
            imported: 'تم استيراد العلامات', badFile: `هذا الملف ليس ملف علامات من ${BRAND.ar}`,
            cleared: 'تم مسح العلامات', done: 'اكتملت الصفحة',
            help: 'كيفية الاستخدام',
            help1: 'كل الكلمات مخفية. اقرأ من حفظك، ثم مرّر إصبعك على السطر (أو اسحب بالفأرة) لتظهر الكلمات وتتحقق.',
            help2: 'اضغط على كلمة لإظهارها أو إخفائها، وعلى رقم الآية لإظهار الآية كلها أو إخفائها.',
            help3: 'فعّل «تعليم الأخطاء» واضغط على الكلمات التي نسيتها: تبقى ملوّنة، ولو مخفية، لمراجعتك القادمة.'
        },
        fr: {
            page: 'Page', of: 'sur {n}', surah: 'Sourate', juz: 'Juz {n}', juzLabel: 'Juz',
            showAll: 'Afficher la page', hideAll: 'Masquer la page',
            auto: 'Révéler mot par mot', stop: 'Arrêter', slower: 'Plus lent', faster: 'Plus rapide', seconds: '{n} s',
            mark: 'Marquer les erreurs', markHint: 'Touchez les mots où vous vous êtes trompé pour les marquer.',
            options: 'Options', textSize: 'Taille du texte', autoNext: 'Passer à la page suivante',
            wake: "Garder l'écran allumé", fullscreen: 'Plein écran', markColor: 'Couleur des marques',
            marks: 'Marques', marksCount: '{n} mots marqués', export: 'Exporter', import: 'Importer', clear: 'Effacer',
            imported: 'Marques importées', badFile: `Ce fichier n'est pas un fichier de marques ${BRAND.en}`,
            cleared: 'Marques effacées', done: 'Page révélée',
            help: 'Mode d’emploi',
            help1: 'Tous les mots sont masqués. Récitez de mémoire, puis glissez le doigt le long d’une ligne (ou faites glisser la souris) pour vérifier.',
            help2: 'Touchez un mot pour l’afficher ou le masquer ; touchez un numéro de verset pour tout le verset.',
            help3: 'Activez « Marquer les erreurs » et touchez les mots oubliés : ils restent colorés, même masqués, pour la prochaine révision.'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --size: 1.55rem; }
        main {
            max-width: 760px;
            margin: 0 auto;
            padding: 12px var(--bb-gutter) calc(96px + env(safe-area-inset-bottom));
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .nav { display: flex; align-items: center; gap: 6px; }
        .nav select, .nav input {
            min-width: 0;
            min-height: 40px;
            padding: 6px 10px;
            border-radius: 999px;
            border: 1px solid var(--bb-border);
            background: var(--bb-surface);
        }
        .nav select { flex: 1; }
        .nav .juz { flex: 0 1 110px; }
        .nav input { width: 76px; text-align: center; }

        .sheet { padding: 18px 18px 14px; }
        .head, .foot {
            display: flex;
            justify-content: space-between;
            color: var(--bb-muted);
            font-size: .85rem;
            font-family: var(--bb-font-ar);
        }
        .foot { justify-content: center; margin-top: 10px; }
        .text {
            font-family: var(--bb-font-quran);
            font-size: var(--size);
            line-height: 2.25;
            text-align: justify;
            text-align-last: center;
            user-select: none;
            -webkit-user-select: none;
            touch-action: pan-y;
            -webkit-touch-callout: none;
            margin-top: 6px;
        }
        .banner {
            margin: 14px 0 4px;
            padding: 4px 0;
            text-align: center;
            font-family: var(--bb-font-ar);
            font-size: 1.05rem;
            color: var(--bb-primary);
            border: 1px solid var(--bb-primary-soft);
            background: var(--bb-primary-soft);
            border-radius: var(--bb-radius-sm);
        }
        .bismillah { text-align: center; font-family: var(--bb-font-quran); font-size: var(--size); line-height: 2; }

        .w {
            border-radius: var(--bb-radius-sm);
            cursor: pointer;
            transition: color .15s, background-color .15s;
            padding: 0 .04em;
        }
        /* A short bar in place of the word, so the lines stay apart. */
        .w.hide {
            --bar: var(--bb-surface-2);
            color: transparent;
            background: linear-gradient(var(--bar), var(--bar)) center 62% / calc(100% - .12em) 46% no-repeat;
        }
        .w.hide.marked { --bar: color-mix(in srgb, var(--mark) 35%, transparent); }
        .w.marked:not(.hide) { color: var(--mark); text-decoration: underline 2px var(--mark); text-underline-offset: .35em; }
        .end {
            color: var(--bb-primary);
            cursor: pointer;
            white-space: nowrap;
            padding: 0 .1em;
            border-radius: var(--bb-radius-sm);
        }
        .end:hover { background: var(--bb-primary-soft); }
        .marking .w { cursor: crosshair; }

        .hint { color: var(--bb-muted); font-size: .85rem; text-align: center; }

        .bar {
            position: fixed;
            inset-inline: 0;
            bottom: 0;
            z-index: 5;
            padding: 8px var(--bb-gutter) calc(8px + env(safe-area-inset-bottom));
            background: color-mix(in srgb, var(--bb-bg) 92%, transparent);
            backdrop-filter: blur(8px);
            border-top: 1px solid var(--bb-border);
        }
        .bar-in {
            max-width: 760px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 4px;
        }
        .group { display: flex; align-items: center; gap: 2px; }
        .speed { min-width: 44px; text-align: center; font-size: .85rem; color: var(--bb-muted); }
        .icon-btn.play { background: var(--bb-primary); color: var(--bb-on-primary); }
        .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--mark); position: absolute; margin: 22px 0 0 22px; }
        .icon-btn { position: relative; }

        .options { padding: 16px; display: flex; flex-direction: column; gap: 14px; }
        .options h3 { font-size: .95rem; }
        .row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
        .row label { display: flex; align-items: center; gap: 10px; cursor: pointer; }
        .row input[type=checkbox] { width: 18px; height: 18px; accent-color: var(--bb-primary); }
        .colors { display: flex; gap: 8px; }
        .swatch {
            width: 30px; height: 30px; border-radius: 50%;
            background: var(--mark);
            border: 3px solid transparent;
        }
        .swatch[aria-pressed="true"] { border-color: var(--bb-text); }
        .actions { display: flex; gap: 8px; flex-wrap: wrap; }
        .help { color: var(--bb-muted); font-size: .9rem; display: flex; flex-direction: column; gap: 6px; padding-inline-start: 18px; }
    `];

    constructor() {
        super();
        this.pages = null;
        this.surahs = [];
        this.juz = [];
        this.verses = null;
        this.error = false;
        this.playing = false;
        this.marking = false;
        this.panel = false;
        this.revealed = new Set();
        this.prefs = { scale: 1, interval: 1200, autoNext: false, wake: false, markColor: 0, ...store.get('hifz.prefs', {}) };
        this.marks = store.get('hifz.marks', {});
        const p = parseInt(getQuery('page'), 10);
        this.page = p >= 1 && p <= PAGES ? p : 1;
        this._onKey = this._onKey.bind(this);
        this._onVisible = this._onVisible.bind(this);
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('keydown', this._onKey);
        document.addEventListener('visibilitychange', this._onVisible);
        this.load();
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        window.removeEventListener('keydown', this._onKey);
        document.removeEventListener('visibilitychange', this._onVisible);
        this.stop();
        this._releaseWake();
    }

    async load() {
        this.error = false;
        try {
            const [pages, surahs] = await Promise.all([fetchJson(`${API}/pages.json`), fetchJson(`${API}/surahs.json`)]);
            this.pages = pages.pages;
            this.juz = pages.juz;
            this.surahs = surahs.surahs;
            await this.loadPage();
            if (this.prefs.wake) this._requestWake();
        } catch (err) {
            console.error('Failed to load the mushaf:', err);
            this.error = true;
        }
    }

    async loadPage() {
        const [sc, sv, ec, ev] = this.pages[this.page - 1];
        const chapters = await Promise.all(
            Array.from({ length: ec - sc + 1 }, (_, i) => fetchJson(`${API}/editions/${EDITION}/${sc + i}.json`)));
        const verses = [];
        chapters.forEach((data, i) => {
            const c = sc + i;
            for (const v of data.chapter) {
                if ((c === sc && v.verse < sv) || (c === ec && v.verse > ev)) continue;
                verses.push({ c, v: v.verse, words: words(v.text) });
            }
        });
        this.revealed = new Set();
        this.verses = verses;
        this.persist();
    }

    persist() {
        setQuery({ page: this.page === 1 ? null : this.page });
        saveProgress('hifz', {
            ar: `صفحة ${arDigits(this.page)}`,
            en: `Page ${this.page}`,
            fr: `Page ${this.page}`
        });
    }

    savePrefs(change) {
        this.prefs = { ...this.prefs, ...change };
        store.set('hifz.prefs', this.prefs);
    }

    goTo(page) {
        page = Math.min(Math.max(page, 1), PAGES);
        if (page === this.page || !this.pages) return;
        this.page = page;
        this.verses = null;
        this.loadPage().catch(err => {
            console.error('Failed to load the page:', err);
            this.error = true;
        });
        window.scrollTo({ top: 0 });
    }

    // --- words -----------------------------------------------------------

    key(c, v, i) {
        return `${c}:${v}:${i}`;
    }

    allKeys() {
        return this.verses.flatMap(x => x.words.map((_, i) => this.key(x.c, x.v, i)));
    }

    reveal(k) {
        if (this.revealed.has(k)) return;
        this.revealed.add(k);
        this.requestUpdate();
    }

    toggleWord(k) {
        if (this.marking) return this.toggleMark(k);
        if (this.revealed.has(k)) this.revealed.delete(k);
        else this.revealed.add(k);
        this.requestUpdate();
    }

    toggleVerse(x) {
        const keys = x.words.map((_, i) => this.key(x.c, x.v, i));
        const show = keys.some(k => !this.revealed.has(k));
        keys.forEach(k => (show ? this.revealed.add(k) : this.revealed.delete(k)));
        this.requestUpdate();
    }

    get allShown() {
        return this.verses && this.allKeys().every(k => this.revealed.has(k));
    }

    toggleAll() {
        this.stop();
        this.revealed = this.allShown ? new Set() : new Set(this.allKeys());
        this.requestUpdate();
    }

    toggleMark(k) {
        const marks = { ...this.marks };
        if (marks[k] === this.prefs.markColor) delete marks[k];
        else marks[k] = this.prefs.markColor;
        this.marks = marks;
        store.set('hifz.marks', marks);
    }

    // Slide a finger along a line (touch-action: pan-y keeps vertical scrolling)
    // or drag the mouse: every word passed over is revealed. A tap toggles.
    _down(e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        this._drag = { x: e.clientX, y: e.clientY, moved: false, word: e.target.closest('.w') };
    }

    _move(e) {
        const d = this._drag;
        if (!d) return;
        if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) {
            d.moved = true;
            d.last = [d.x, d.y];
            if (d.word && !this.marking) this.reveal(d.word.dataset.k);
        }
        if (!d.moved || this.marking) return;
        // Pointer events are sparse in a fast swipe: check the points in between too.
        const [x0, y0] = d.last || [e.clientX, e.clientY];
        const steps = Math.max(1, Math.ceil(Math.hypot(e.clientX - x0, e.clientY - y0) / 6));
        for (let s = 1; s <= steps; s++) {
            const x = x0 + (e.clientX - x0) * s / steps;
            const y = y0 + (e.clientY - y0) * s / steps;
            const hit = this.renderRoot.elementFromPoint(x, y)?.closest('.w');
            if (hit) this.reveal(hit.dataset.k);
        }
        d.last = [e.clientX, e.clientY];
    }

    _up(e) {
        const d = this._drag;
        this._drag = null;
        if (!d || d.moved) return;
        const w = e.target.closest('.w');
        if (w && w === d.word) this.toggleWord(w.dataset.k);
    }

    // --- auto reveal -----------------------------------------------------

    togglePlay() {
        if (this.playing) return this.stop();
        if (this.marking) this.marking = false;
        if (this.allShown) this.revealed = new Set();
        this.playing = true;
        this._schedule();
    }

    _schedule() {
        clearTimeout(this._timer);
        this._timer = setTimeout(() => this._step(), this.prefs.interval);
    }

    _step() {
        if (!this.playing) return;
        if (!this.verses) return this._schedule();
        const next = this.allKeys().find(k => !this.revealed.has(k));
        if (next) {
            this.reveal(next);
            return this._schedule();
        }
        if (this.prefs.autoNext && this.page < PAGES) {
            this.goTo(this.page + 1);
            return this._schedule();
        }
        this.stop();
        toast(this.t('done'), 'task_alt');
    }

    stop() {
        this.playing = false;
        clearTimeout(this._timer);
    }

    changeSpeed(dir) {
        const i = INTERVALS.indexOf(this.prefs.interval);
        const at = Math.min(Math.max((i === -1 ? 3 : i) + dir, 0), INTERVALS.length - 1);
        this.savePrefs({ interval: INTERVALS[at] });
    }

    // --- screen ----------------------------------------------------------

    async _requestWake() {
        try {
            this._wake = await navigator.wakeLock?.request('screen');
        } catch {
            /* not allowed or not supported */
        }
    }

    _releaseWake() {
        this._wake?.release().catch(() => {});
        this._wake = null;
    }

    _onVisible() {
        if (document.visibilityState === 'visible' && this.prefs.wake) this._requestWake();
    }

    toggleWake(on) {
        this.savePrefs({ wake: on });
        if (on) this._requestWake();
        else this._releaseWake();
    }

    async togglePanel() {
        this.panel = !this.panel;
        if (!this.panel) return;
        await this.updateComplete;
        this.renderRoot.querySelector('.options')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    toggleFullscreen() {
        if (document.fullscreenElement) document.exitFullscreen?.();
        else document.documentElement.requestFullscreen?.().catch(() => {});
    }

    // In the mushaf the next page is on the left.
    _onKey(e) {
        if (e.composedPath()[0]?.matches?.('input, select, textarea, button, [role=button]')) return;
        if (e.key === 'ArrowLeft') this.goTo(this.page + 1);
        else if (e.key === 'ArrowRight') this.goTo(this.page - 1);
        else if (e.key === ' ') {
            e.preventDefault();
            this.togglePlay();
        }
    }

    // --- marks file ------------------------------------------------------

    exportMarks() {
        const blob = new Blob([JSON.stringify({ app: 'albayan-hifz', version: 1, marks: this.marks })], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${BRAND.id}-hifz-marks.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }

    async importMarks(e) {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        try {
            const data = JSON.parse(await file.text());
            if (data.app !== 'albayan-hifz' || typeof data.marks !== 'object') throw new Error('format');
            const marks = { ...this.marks };
            for (const [k, v] of Object.entries(data.marks)) {
                if (/^\d+:\d+:\d+$/.test(k) && Number.isInteger(v) && v >= 0 && v < MARK_COLORS.length) marks[k] = v;
            }
            this.marks = marks;
            store.set('hifz.marks', marks);
            toast(this.t('imported'), 'check');
        } catch {
            toast(this.t('badFile'));
        }
    }

    clearMarks() {
        this.marks = {};
        store.set('hifz.marks', {});
        toast(this.t('cleared'), 'check');
    }

    // --- view ------------------------------------------------------------

    juzOf(page) {
        let j = 1;
        for (const [n, first] of this.juz) if (first <= page) j = n;
        return j;
    }

    surahOf(page) {
        return this.pages[page - 1][0];
    }

    render() {
        const ready = this.pages && this.verses;
        const surah = this.pages ? this.surahs[this.surahOf(this.page) - 1] : null;
        const juz = this.pages ? this.juzOf(this.page) : 1;
        const sub = surah ? `${surahName(surah, this.lang)} · ${this.t('juz', { n: this.num(juz) })}` : '';
        const markCount = Object.keys(this.marks).length;
        return html`
            <bb-app-bar app="hifz" subheading=${sub}></bb-app-bar>
            ${this.error
                ? errorView(this.t.bind(this), () => this.load())
                : !this.pages ? loadingView(this.t.bind(this)) : html`
            <main style="--size:${1.55 * this.prefs.scale}rem">
                <div class="nav">
                    <button class="icon-btn" @click=${() => this.goTo(this.page - 1)} ?disabled=${this.page === 1}
                            aria-label=${this.t('previous')} title=${this.t('previous')}>${icon('chevron_left', 'flip')}</button>
                    <select aria-label=${this.t('surah')} @change=${e => this.goTo(this.surahs[e.target.value - 1].page)}>
                        ${this.surahs.map(s => html`<option value=${s.n} ?selected=${s.n === surah.n}>${this.num(s.n)}. ${this.lang === 'ar' ? displayName(s.ar) : s.name}</option>`)}
                    </select>
                    <select class="juz" aria-label=${this.t('juzLabel')} @change=${e => this.goTo(this.juz[e.target.value - 1][1])}>
                        ${this.juz.map(([n]) => html`<option value=${n} ?selected=${n === juz}>${this.t('juz', { n: this.num(n) })}</option>`)}
                    </select>
                    <input type="number" min="1" max=${PAGES} .value=${String(this.page)} aria-label=${this.t('page')}
                           @change=${e => this.goTo(parseInt(e.target.value, 10) || this.page)}>
                    <button class="icon-btn" @click=${() => this.goTo(this.page + 1)} ?disabled=${this.page === PAGES}
                            aria-label=${this.t('next')} title=${this.t('next')}>${icon('chevron_right', 'flip')}</button>
                </div>

                ${this.marking ? html`<p class="hint">${this.t('markHint')}</p>` : ''}

                <article class="card sheet">
                    <div class="head">
                        <span>${surah ? surahName(surah, 'ar') : ''}</span>
                        <span>الجزء ${arDigits(juz)}</span>
                    </div>
                    ${ready ? this.renderPage() : loadingView(this.t.bind(this))}
                    <div class="foot">${arDigits(this.page)}</div>
                </article>

                ${this.panel ? this.renderSettings(markCount) : ''}
            </main>
            <div class="bar">
                <div class="bar-in">
                    <div class="group">
                        <button class="icon-btn ${this.allShown ? 'active' : ''}" @click=${this.toggleAll}
                                aria-label=${this.allShown ? this.t('hideAll') : this.t('showAll')}
                                title=${this.allShown ? this.t('hideAll') : this.t('showAll')}>${icon(this.allShown ? 'visibility_off' : 'visibility')}</button>
                        <button class="icon-btn ${this.marking ? 'active' : ''}" style="--mark:${MARK_COLORS[this.prefs.markColor]}"
                                @click=${() => { this.stop(); this.marking = !this.marking; }}
                                aria-pressed=${this.marking} aria-label=${this.t('mark')} title=${this.t('mark')}>
                            ${icon('ink_highlighter')}<span class="dot"></span>
                        </button>
                    </div>
                    <div class="group">
                        <button class="icon-btn" @click=${() => this.changeSpeed(1)} aria-label=${this.t('slower')} title=${this.t('slower')}>${icon('remove')}</button>
                        <button class="icon-btn play" @click=${this.togglePlay}
                                aria-label=${this.playing ? this.t('stop') : this.t('auto')} title=${this.playing ? this.t('stop') : this.t('auto')}>
                            ${icon(this.playing ? 'pause' : 'play_arrow')}</button>
                        <button class="icon-btn" @click=${() => this.changeSpeed(-1)} aria-label=${this.t('faster')} title=${this.t('faster')}>${icon('add')}</button>
                        <span class="speed">${this.t('seconds', { n: this.num(this.prefs.interval / 1000) })}</span>
                    </div>
                    <button class="icon-btn ${this.panel ? 'active' : ''}" @click=${this.togglePanel}
                            aria-expanded=${this.panel} aria-label=${this.t('options')} title=${this.t('options')}>${icon('tune')}</button>
                </div>
            </div>`}
        `;
    }

    renderPage() {
        const blocks = [];
        for (const x of this.verses) {
            if (x.v === 1 || !blocks.length) blocks.push({ start: x.v === 1 ? x.c : 0, verses: [] });
            blocks[blocks.length - 1].verses.push(x);
        }
        return blocks.map(b => html`
            ${b.start ? html`
                <div class="banner">سورة ${this.surahs[b.start - 1].ar}</div>
                ${b.start !== 1 && b.start !== 9 ? html`<div class="bismillah">${BISMILLAH}</div>` : ''}` : ''}
            <p class="text ${this.marking ? 'marking' : ''}" lang="ar" dir="rtl"
               @pointerdown=${this._down} @pointermove=${this._move} @pointerup=${this._up}
               @pointercancel=${() => (this._drag = null)}
               @contextmenu=${e => e.preventDefault()}>${b.verses.map(x => this.renderWords(x))}</p>`);
    }

    renderWords(x) {
        return html`${x.words.map((w, i) => {
            const k = this.key(x.c, x.v, i);
            const mark = this.marks[k];
            return html`<span class="w ${this.revealed.has(k) ? '' : 'hide'} ${mark === undefined ? '' : 'marked'}"
                              style=${mark === undefined ? '' : `--mark:${MARK_COLORS[mark]}`}
                              data-k=${k}>${w}</span> `;
        })}<span class="end" role="button" tabindex="0" @click=${() => this.toggleVerse(x)}
                 @keydown=${e => e.key === 'Enter' && this.toggleVerse(x)}>﴿${arDigits(x.v)}﴾</span> `;
    }

    renderSettings(markCount) {
        return html`
            <section class="card options">
                <h3>${this.t('options')}</h3>
                <div class="row">
                    <span>${this.t('textSize')}</span>
                    <div class="seg" role="group" aria-label=${this.t('textSize')}>
                        ${SCALES.map(s => html`<button aria-pressed=${this.prefs.scale === s} @click=${() => this.savePrefs({ scale: s })}>${this.num(Math.round(s * 100))}%</button>`)}
                    </div>
                </div>
                <div class="row"><label><input type="checkbox" .checked=${this.prefs.autoNext}
                    @change=${e => this.savePrefs({ autoNext: e.target.checked })}>${this.t('autoNext')}</label></div>
                ${'wakeLock' in navigator ? html`
                    <div class="row"><label><input type="checkbox" .checked=${this.prefs.wake}
                        @change=${e => this.toggleWake(e.target.checked)}>${this.t('wake')}</label></div>` : ''}
                ${document.fullscreenEnabled ? html`
                    <div class="row"><button class="btn ghost" @click=${this.toggleFullscreen}>${icon('fullscreen')}${this.t('fullscreen')}</button></div>` : ''}

                <h3>${this.t('marks')}</h3>
                <div class="row">
                    <span>${this.t('markColor')}</span>
                    <div class="colors">
                        ${MARK_COLORS.map((c, i) => html`<button class="swatch" style="--mark:${c}" aria-label="${this.t('markColor')} ${i + 1}"
                            aria-pressed=${this.prefs.markColor === i} @click=${() => this.savePrefs({ markColor: i })}></button>`)}
                    </div>
                </div>
                <div class="row">
                    <span>${this.tn('marksCount', markCount)}</span>
                    <div class="actions">
                        <button class="btn ghost" @click=${this.exportMarks} ?disabled=${!markCount}>${icon('download')}${this.t('export')}</button>
                        <button class="btn ghost" @click=${() => this.renderRoot.querySelector('#file').click()}>${icon('upload')}${this.t('import')}</button>
                        <button class="btn ghost" @click=${this.clearMarks} ?disabled=${!markCount}>${icon('delete')}${this.t('clear')}</button>
                        <input id="file" type="file" accept="application/json,.json" hidden @change=${this.importMarks}>
                    </div>
                </div>

                <h3>${this.t('help')}</h3>
                <ul class="help">
                    <li>${this.t('help1')}</li>
                    <li>${this.t('help2')}</li>
                    <li>${this.t('help3')}</li>
                </ul>
            </section>`;
    }
}

customElements.get('hifz-app') || customElements.define('hifz-app', HifzApp);
