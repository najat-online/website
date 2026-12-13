import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { fetchJson } from '../lib/net.js';

// <amma-words>: Juz ʿAmma explained word by word with Tafsir al-Jalalayn. Pick a surah (78–114): each verse in the
// Uthmani text, then its phrases with Jalalayn's explanation (amma-words.json, built by scripts/build_amma_words.py),
// and in English or French the verse's translation. “Test myself” hides the explanations until tapped.
// The last surah is remembered on the device: "bb.amma.surah".
const KEY = 'amma.surah';
const TRANS = { en: 'eng-ummmuhammad', fr: 'fra-muhammadhamidul' };
const SURAHS = Array.from({ length: 37 }, (_, k) => 78 + k);

export class AmmaWords extends I18nElement {
    static properties = { surahNum: { state: true }, glossData: { state: true }, surahNames: { state: true }, verseList: { state: true }, transList: { state: true },
        testMode: { state: true }, shown: { state: true }, loadState: { state: true } };

    static strings = {
        en: { pick: 'Surah', test: 'Test myself', read: 'Read', tap: 'Tap to see', loading: 'Loading…', error: 'Could not load. Check your connection.', retry: 'Retry',
            source: 'Explanations from Tafsir al-Jalalayn (al-Mahalli and al-Suyuti), in Arabic; translation: Umm Muhammad (Saheeh International).', count: { one: '1 word explained', other: '{n} words explained' } },
        ar: { pick: 'السورة', test: 'اختبر نفسي', read: 'اقرأ', tap: 'اضغط لترى', loading: 'جارٍ التحميل…', error: 'تعذّر التحميل. تحقّق من الاتصال.', retry: 'إعادة المحاولة',
            source: 'المعاني من تفسير الجلالين (المحلّي والسيوطي).', count: { one: 'كلمة واحدة مشروحة', two: 'كلمتان مشروحتان', few: '{n} كلمات مشروحة', many: '{n} كلمة مشروحة' } },
        fr: { pick: 'Sourate', test: 'Me tester', read: 'Lire', tap: 'Touche pour voir', loading: 'Chargement…', error: 'Chargement impossible. Vérifie ta connexion.', retry: 'Réessayer',
            source: 'Explications du Tafsir al-Jalalayn (al-Mahalli et as-Suyuti), en arabe ; traduction : Muhammad Hamidullah.', count: { one: '1 mot expliqué', other: '{n} mots expliqués' } }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #3b8fa1); }
        .surahs { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
        .surahs .chip.active { background: var(--c); border-color: var(--c); color: #fff; }
        .verse { padding: 14px 0; border-top: 1px solid var(--bb-border); display: grid; gap: 8px; }
        .verse:first-of-type { border-top: 0; }
        .ayah { font-family: var(--bb-font-quran, inherit); font-size: 1.55rem; line-height: 2.1; direction: rtl; text-align: right; }
        .num { display: inline-grid; place-items: center; min-width: 30px; height: 30px; padding: 0 6px; margin-inline-start: 6px; border-radius: 999px;
            font-size: .85rem; background: color-mix(in srgb, var(--c) 14%, transparent); color: var(--ct); font-family: inherit; vertical-align: middle; }
        .trans { color: var(--bb-muted); line-height: 1.7; }
        .words { display: grid; gap: 6px; direction: rtl; }
        .word { display: grid; grid-template-columns: minmax(0, auto) minmax(0, 1fr); gap: 10px; align-items: baseline; padding: 8px 12px;
            border-radius: 12px; background: var(--bb-surface-2); }
        .word b { font-family: var(--bb-font-quran, inherit); font-size: 1.2rem; color: var(--ct); font-weight: 500; }
        .word span { line-height: 1.8; }
        .word button { justify-self: start; font: inherit; font-size: .85rem; color: var(--bb-muted); border: 1px dashed var(--bb-border); border-radius: 999px; padding: 2px 12px; background: none; cursor: pointer; }
        .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
        .state { min-height: 20vh; }
    `];

    constructor() {
        super();
        this.surahNum = store.get(KEY, 78);
        this.testMode = false;
        this.shown = {};
        this.loadState = 'loading';
        this.surahNames = [];
    }

    connectedCallback() {
        super.connectedCallback();
        this.load();
    }

    updated(changed) {
        if (changed.has('lang') && changed.get('lang') !== undefined) this.loadSurah();
    }

    async load() {
        try {
            const [words, surahs] = await Promise.all([fetchJson('/maani-kalimat-amma/amma-words.json'), fetchJson('/api/quran/surahs.json')]);
            this.glossData = words.surahs;
            this.surahNames = surahs.surahs;
            await this.loadSurah();
        } catch { this.loadState = 'error'; }
    }

    async loadSurah() {
        this.loadState = 'loading';
        try {
            const n = this.surahNum, ed = TRANS[this.lang];
            const [ar, tr] = await Promise.all([fetchJson(`/api/quran/editions/ara-quranuthmanihaf/${n}.json`), ed ? fetchJson(`/api/quran/editions/${ed}/${n}.json`) : null]);
            if (n !== this.surahNum) return;
            this.verseList = ar.chapter;
            this.transList = tr ? Object.fromEntries(tr.chapter.map(v => [v.verse, v.text])) : null;
            this.shown = {};
            this.loadState = 'ready';
        } catch { this.loadState = 'error'; }
    }

    choose(n) {
        this.surahNum = n; store.set(KEY, n);
        this.loadSurah();
        this.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }

    nameOf(n) {
        const s = this.surahNames.find(x => x.n === n);
        if (!s) return this.num(n);
        return this.lang === 'ar' ? s.ar : s.name;
    }

    render() {
        const words = this.glossData?.[this.surahNum] || {};
        const count = Object.values(words).reduce((a, w) => a + w.length, 0);
        return html`<div class="card panel">
            <nav class="surahs" aria-label=${this.t('pick')}>
                ${SURAHS.map(n => html`<button class="chip ${n === this.surahNum ? 'active' : ''}" aria-current=${n === this.surahNum ? 'true' : 'false'} @click=${() => this.choose(n)}>${this.num(n)} · ${this.nameOf(n)}</button>`)}
            </nav>
            <div class="top">
                <span class="chip">${this.tn('count', count)}</span>
                <div class="seg" role="group">
                    <button aria-pressed=${!this.testMode} @click=${() => { this.testMode = false; }}>${this.t('read')}</button>
                    <button aria-pressed=${this.testMode} @click=${() => { this.testMode = true; this.shown = {}; }}>${this.t('test')}</button>
                </div>
            </div>
            ${this.loadState === 'loading' ? html`<div class="state" role="status"><div class="spinner"></div>${this.t('loading')}</div>`
                : this.loadState === 'error' ? html`<div class="state"><span>${this.t('error')}</span><button class="btn" @click=${() => this.load()}>${this.t('retry')}</button></div>`
                : this.verseList.map(v => {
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
            <p class="note">${icon('menu_book')} ${this.t('source')}</p>
        </div>`;
    }
}

customElements.get('amma-words') || customElements.define('amma-words', AmmaWords);
