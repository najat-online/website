import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { fetchJson } from '../lib/net.js';

// <quran-words>: the whole Quran explained word by word with Tafsir al-Jalalayn, a juz at a time (like
// <amma-words> for Juz ʿAmma). Pick a juz, then a surah in it: each verse of that surah inside the juz, in the
// Uthmani text, then its phrases with Jalalayn's explanation (juz/{n}.json, built by scripts/build_quran_words.py),
// and in English or French the verse's translation. “Test myself” hides the explanations until tapped.
// The place is remembered on the device: "bb.quranwords.at" = { juz, surah }.
const KEY = 'quranwords.at';
const TRANS = { en: 'eng-ummmuhammad', fr: 'fra-muhammadhamidul' };
const JUZS = Array.from({ length: 30 }, (_, k) => k + 1);

export class QuranWords extends I18nElement {
    static properties = { juz: { state: true }, surah: { state: true }, gloss: { state: true }, meta: { state: true }, verseList: { state: true },
        transList: { state: true }, testMode: { state: true }, shown: { state: true }, loadState: { state: true } };

    static strings = {
        en: { juz: 'Juz', surah: 'Surah', test: 'Test myself', read: 'Read', tap: 'Tap to see', loading: 'Loading…', error: 'Could not load. Check your connection.', retry: 'Retry',
            next: 'Next surah', prev: 'Previous surah', verses: 'Verses {a}–{b}',
            source: 'Explanations from Tafsir al-Jalalayn (al-Mahalli and al-Suyuti), in Arabic; translation: Umm Muhammad (Saheeh International).', count: { one: '1 word explained', other: '{n} words explained' } },
        ar: { juz: 'الجزء', surah: 'السورة', test: 'اختبر نفسي', read: 'اقرأ', tap: 'اضغط لترى', loading: 'جارٍ التحميل…', error: 'تعذّر التحميل. تحقّق من الاتصال.', retry: 'إعادة المحاولة',
            next: 'السورة التالية', prev: 'السورة السابقة', verses: 'الآيات {a}–{b}',
            source: 'المعاني من تفسير الجلالين (المحلّي والسيوطي).', count: { one: 'كلمة واحدة مشروحة', two: 'كلمتان مشروحتان', few: '{n} كلمات مشروحة', many: '{n} كلمة مشروحة' } },
        fr: { juz: 'Juz', surah: 'Sourate', test: 'Me tester', read: 'Lire', tap: 'Touche pour voir', loading: 'Chargement…', error: 'Chargement impossible. Vérifie ta connexion.', retry: 'Réessayer',
            next: 'Sourate suivante', prev: 'Sourate précédente', verses: 'Versets {a}–{b}',
            source: 'Explications du Tafsir al-Jalalayn (al-Mahalli et as-Suyuti), en arabe ; traduction : Muhammad Hamidullah.', count: { one: '1 mot expliqué', other: '{n} mots expliqués' } }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #3b8fa1); }
        .row { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: thin; }
        .row .chip { flex: none; }
        .chip.active { background: var(--c); border-color: var(--c); color: #fff; }
        .label { font-size: .85rem; color: var(--bb-muted); font-weight: 600; }
        .verse { padding: 14px 0; border-top: 1px solid var(--bb-border); display: grid; gap: 8px; }
        .verse:first-of-type { border-top: 0; }
        .ayah { font-family: var(--bb-font-quran, inherit); font-size: 1.55rem; line-height: 2.1; direction: rtl; text-align: right; margin: 0; }
        .num { display: inline-grid; place-items: center; min-width: 30px; height: 30px; padding: 0 6px; margin-inline-start: 6px; border-radius: 999px;
            font-size: .85rem; background: color-mix(in srgb, var(--c) 14%, transparent); color: var(--ct); font-family: inherit; vertical-align: middle; }
        .trans { color: var(--bb-muted); line-height: 1.7; margin: 0; }
        .words { display: grid; gap: 6px; direction: rtl; }
        .word { display: grid; grid-template-columns: minmax(0, auto) minmax(0, 1fr); gap: 10px; align-items: baseline; padding: 8px 12px;
            border-radius: 12px; background: var(--bb-surface-2); }
        .word b { font-family: var(--bb-font-quran, inherit); font-size: 1.2rem; color: var(--ct); font-weight: 500; }
        .word span { line-height: 1.8; }
        .word button { justify-self: start; font: inherit; font-size: .85rem; color: var(--bb-muted); border: 1px dashed var(--bb-border); border-radius: 999px;
            padding: 4px 12px; min-height: 32px; background: none; cursor: pointer; }
        .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
        .top .seg { flex: none; }
        .top .seg button { white-space: nowrap; }
        .nav { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
        .state { min-height: 20vh; display: grid; place-content: center; gap: 10px; justify-items: center; }
    `];

    constructor() {
        super();
        const at = store.get(KEY, { juz: 1, surah: 1 });
        this.juz = at.juz; this.surah = at.surah;
        // ?s=18 (from the surah goals and other pages): open that surah, in the juz where it starts.
        this.wantS = parseInt(new URLSearchParams(location.search).get('s'), 10) || 0;
        this.testMode = false; this.shown = {}; this.loadState = 'loading';
    }

    connectedCallback() {
        super.connectedCallback();
        this.load();
    }

    updated(changed) {
        if (changed.has('lang') && changed.get('lang') !== undefined) this.loadSurah();
    }

    async load() {
        this.loadState = 'loading';
        try {
            if (this.wantS) {
                this.meta ||= await fetchJson('/api/quran/surahs.json');
                const m = this.meta.surahs[this.wantS - 1];
                if (m) { this.juz = m.juz; this.surah = this.wantS; this.save(); }
                this.wantS = 0;
            }
            const [g, meta] = await Promise.all([fetchJson(`/maani-kalimat-al-quran/juz/${this.juz}.json`), this.meta || fetchJson('/api/quran/surahs.json')]);
            this.gloss = g.surahs; this.meta = meta;
            if (!this.surahsInJuz().includes(this.surah)) this.surah = this.surahsInJuz()[0];
            await this.loadSurah();
        } catch { this.loadState = 'error'; }
    }

    /** The verses [from, to] of surah s inside juz j. */
    range(s, j = this.juz) {
        const st = this.meta.juz, len = this.meta.surahs[s - 1].verses;
        const [s0, a0] = st[j - 1], [s1, a1] = st[j] || [115, 1];
        return [s === s0 ? a0 : 1, s === s1 ? a1 - 1 : len];
    }

    surahsInJuz(j = this.juz) {
        const st = this.meta.juz, [s0] = st[j - 1], [s1, a1] = st[j] || [115, 1];
        const out = [];
        for (let s = s0; s <= (a1 === 1 ? s1 - 1 : s1); s++) out.push(s);
        return out;
    }

    async loadSurah() {
        this.loadState = 'loading';
        try {
            const n = this.surah, ed = TRANS[this.lang];
            const [ar, tr] = await Promise.all([fetchJson(`/api/quran/editions/ara-quranuthmanihaf/${n}.json`), ed ? fetchJson(`/api/quran/editions/${ed}/${n}.json`) : null]);
            if (n !== this.surah) return;
            const [a, b] = this.range(n);
            this.verseList = ar.chapter.filter(v => v.verse >= a && v.verse <= b);
            this.transList = tr ? Object.fromEntries(tr.chapter.map(v => [v.verse, v.text])) : null;
            this.shown = {};
            this.loadState = 'ready';
        } catch { this.loadState = 'error'; }
    }

    save() { store.set(KEY, { juz: this.juz, surah: this.surah }); }

    chooseJuz(j) {
        this.juz = j; this.surah = 0; this.save();
        this.load().then(() => this.save());
    }

    chooseSurah(s, scroll = true) {
        if (!this.surahsInJuz().includes(s)) {   // the next or previous surah lies in another juz
            const j = this.meta.surahs[s - 1].juz;
            this.juz = s < this.surah ? this.lastJuzOf(s) : j; this.surah = s; this.save(); this.load();
        } else { this.surah = s; this.save(); this.loadSurah(); }
        if (scroll) this.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }

    lastJuzOf(s) { let j = 1; this.meta.juz.forEach(([s0], k) => { if (s0 <= s) j = k + 1; }); return j; }

    name(s) { const x = this.meta?.surahs[s - 1]; return !x ? this.num(s) : this.lang === 'ar' ? x.ar : x.name; }

    render() {
        if (!this.meta) return html`<div class="state" role="status">${this.loadState === 'error'
            ? html`<span>${this.t('error')}</span><button class="btn" @click=${() => this.load()}>${this.t('retry')}</button>` : html`<div class="spinner"></div>${this.t('loading')}`}</div>`;
        const words = this.gloss?.[this.surah] || {};
        const shownVerses = this.verseList || [];
        const count = shownVerses.reduce((a, v) => a + (words[v.verse]?.length || 0), 0);
        const [a, b] = this.surah ? this.range(this.surah) : [1, 1];
        return html`<div class="card panel">
            <span class="label">${this.t('juz')}</span>
            <nav class="row" aria-label=${this.t('juz')}>
                ${JUZS.map(j => html`<button class="chip ${j === this.juz ? 'active' : ''}" aria-current=${j === this.juz ? 'true' : 'false'} @click=${() => this.chooseJuz(j)}>${this.num(j)}</button>`)}
            </nav>
            <span class="label">${this.t('surah')}</span>
            <nav class="row" aria-label=${this.t('surah')}>
                ${this.surahsInJuz().map(s => html`<button class="chip ${s === this.surah ? 'active' : ''}" aria-current=${s === this.surah ? 'true' : 'false'} @click=${() => this.chooseSurah(s, false)}>${this.num(s)} · ${this.name(s)}</button>`)}
            </nav>
            <div class="top">
                <span class="chip">${this.name(this.surah)} · ${this.t('verses', { a: this.num(a), b: this.num(b) })}</span>
                <div class="seg" role="group">
                    <button aria-pressed=${!this.testMode} @click=${() => { this.testMode = false; }}>${this.t('read')}</button>
                    <button aria-pressed=${this.testMode} @click=${() => { this.testMode = true; this.shown = {}; }}>${this.t('test')}</button>
                </div>
            </div>
            ${this.loadState === 'loading' ? html`<div class="state" role="status"><div class="spinner"></div>${this.t('loading')}</div>`
                : this.loadState === 'error' ? html`<div class="state"><span>${this.t('error')}</span><button class="btn" @click=${() => this.load()}>${this.t('retry')}</button></div>`
                : html`<span class="chip" style="justify-self:start">${this.tn('count', count)}</span>
                ${shownVerses.map(v => {
                    const w = words[v.verse] || [];
                    return html`<section class="verse">
                        <p class="ayah">${v.text}<span class="num">${this.num(v.verse)}</span></p>
                        ${this.transList ? html`<p class="trans">${this.transList[v.verse]}</p>` : ''}
                        ${w.length ? html`<div class="words">${w.map(([phrase, gloss], k) => {
                            const id = `${v.verse}.${k}`, open = !this.testMode || this.shown[id];
                            return html`<div class="word"><b>${phrase}</b>${open ? html`<span>${gloss}</span>`
                                : html`<button @click=${() => { this.shown = { ...this.shown, [id]: true }; }}>${this.t('tap')}</button>`}</div>`;
                        })}</div>` : ''}
                    </section>`;
                })}
                <div class="nav">
                    ${this.surah > 1 ? html`<button class="btn ghost" @click=${() => this.chooseSurah(this.surah - 1)}>${icon('chevron_left', 'flip')}${this.t('prev')}</button>` : html`<span></span>`}
                    ${this.surah < 114 ? html`<button class="btn ghost" @click=${() => this.chooseSurah(this.surah + 1)}>${this.t('next')}${icon('chevron_right', 'flip')}</button>` : ''}
                </div>`}
            <p class="note">${icon('menu_book')} ${this.t('source')}</p>
        </div>`;
    }
}

customElements.get('quran-words') || customElements.define('quran-words', QuranWords);
