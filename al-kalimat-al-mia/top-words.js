import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store, logActivity } from '../lib/store.js';
import { fetchJson } from '../lib/net.js';
import { loadSurahs, refByNumber } from '../lib/verse-links.js';

// <top-words>: the 100 most frequent words of the Quran (words.json, built by scripts/build_top_words.py from the
// word index): flashcards — the word, tap to see its meaning, then «I know it» or «Again» — and the whole list with
// how often each occurs and the first verse where it does. The words known are kept on the device: "bb.topwords.known".
const KEY = 'topwords.known';

export class TopWords extends I18nElement {
    static properties = { data: { state: true }, view: { state: true }, known: { state: true }, cardIndex: { state: true }, flipped: { state: true }, failed: { state: true } };

    static strings = {
        en: { cards: 'Cards', list: 'All 100', know: 'I know it', again: 'Again', tap: 'Tap to see the meaning', times: '×{n} in the Quran', first: 'First in {r}',
            known: '{a} of 100 known', cover: 'These 100 words make up {p}% of the Quran’s words (particles and pronouns aside).', allKnown: 'You know all 100 — well done!', reset: 'Start again',
            error: 'Could not load. Check your connection.', retry: 'Retry', source: 'Counted from the Quranic Arabic Corpus (corpus.quran.com).' },
        ar: { cards: 'بطاقات', list: 'الكلمات المئة', know: 'أعرفها', again: 'مرة أخرى', tap: 'اضغط لترى المعنى', times: '{n} مرة في القرآن', first: 'أول مرة في {r}',
            known: 'عرفتَ {a} من ١٠٠', cover: 'هذه الكلمات المئة تشكّل {p}٪ من كلمات القرآن (سوى الحروف والضمائر).', allKnown: 'عرفت الكلمات المئة كلها — أحسنت!', reset: 'من جديد',
            error: 'تعذّر التحميل. تحقّق من الاتصال.', retry: 'إعادة المحاولة', source: 'محسوبة من المدوّنة القرآنية العربية (corpus.quran.com).' },
        fr: { cards: 'Cartes', list: 'Les 100', know: 'Je le connais', again: 'Encore', tap: 'Touchez pour voir le sens', times: '×{n} dans le Coran', first: 'D’abord en {r}',
            known: '{a} sur 100 connus', cover: 'Ces 100 mots forment {p} % des mots du Coran (hors particules et pronoms).', allKnown: 'Vous connaissez les 100 — bravo !', reset: 'Recommencer',
            error: 'Chargement impossible. Vérifiez votre connexion.', retry: 'Réessayer', source: 'Comptés d’après le Quranic Arabic Corpus (corpus.quran.com).' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #56708a); }
        .flash { min-height: 260px; display: grid; place-items: center; gap: 10px; padding: 24px 16px; border-radius: var(--bb-radius-lg, 22px); border: 0; width: 100%;
            cursor: pointer; font: inherit; color: inherit; text-align: center; background: linear-gradient(160deg, color-mix(in srgb, var(--c) 16%, var(--bb-surface)), var(--bb-surface));
            box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 25%, var(--bb-border)); }
        .word { font-family: var(--bb-font-quran); font-size: clamp(2.6rem, 2rem + 4vw, 3.6rem); line-height: 1.6; direction: rtl; }
        .gloss { font-size: 1.3rem; font-weight: 700; color: var(--ct); }
        .sub { color: var(--bb-muted); line-height: 1.7; }
        .first { justify-self: center; display: inline-flex; align-items: center; gap: 6px; color: var(--bb-primary-strong); font-weight: 600; text-decoration: none; }
        .first:hover { text-decoration: underline; }
        .meta { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; }
        .acts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .acts .btn { justify-content: center; min-height: 48px; }
        .rows { display: grid; gap: 6px; }
        .row { display: grid; grid-template-columns: 2.4em minmax(0, auto) minmax(0, 1fr) auto; gap: 10px; align-items: center; padding: 8px 12px; border-radius: 12px; background: var(--bb-surface-2); }
        .row .n { color: var(--bb-muted); font-variant-numeric: tabular-nums; font-size: .85rem; }
        .row b { font-family: var(--bb-font-quran); font-size: 1.35rem; font-weight: 500; direction: rtl; }
        .row .g { line-height: 1.5; }
        .row .g small { display: block; color: var(--bb-muted); }
        .row a { color: var(--bb-muted); font-size: .8rem; text-decoration: none; white-space: nowrap; font-variant-numeric: tabular-nums; }
        .row.k { opacity: .6; }
        .state { min-height: 20vh; display: grid; place-items: center; gap: 10px; }
    `];

    constructor() {
        super();
        this.view = 'cards';
        this.known = new Set(store.get(KEY, []));
        this.cardIndex = 0;
        this.flipped = false;
    }

    connectedCallback() {
        super.connectedCallback();
        loadSurahs().then(() => this.requestUpdate());
        this.load();
    }

    async load() {
        this.failed = false;
        try { this.data = await fetchJson('/al-kalimat-al-mia/words.json'); this.next(true); } catch { this.failed = true; }
    }

    /** The next word not yet known, in order of frequency. */
    next(stay = false) {
        const words = this.data.words;
        for (let k = stay ? 0 : 1; k <= words.length; k++) {
            const i = (this.cardIndex + k) % words.length;
            if (!this.known.has(words[i].n)) { this.cardIndex = i; this.flipped = false; return; }
        }
        this.cardIndex = -1;
    }

    mark(knows) {
        const w = this.data.words[this.cardIndex];
        if (knows) {
            this.known = new Set([...this.known, w.n]);
            store.set(KEY, [...this.known]);
            if (this.known.size % 10 === 0) logActivity('kalimat', 1, { label: { en: 'Quran words learned', ar: 'كلمات القرآن', fr: 'Mots du Coran appris' } });
        }
        this.next();
    }

    meaning(w) {
        return this.lang === 'ar' ? w.ar : w[this.lang];
    }

    ref(w) {
        return refByNumber(w.s, w.a, w.a, this.lang);
    }

    renderCards() {
        const w = this.data.words[this.cardIndex];
        if (!w) return html`<p class="note">${this.t('allKnown')}</p>
            <button class="btn ghost" @click=${() => { this.known = new Set(); store.set(KEY, []); this.cardIndex = 0; this.flipped = false; }}>${icon('restart_alt')}${this.t('reset')}</button>`;
        return html`
            <button class="flash" @click=${() => { this.flipped = !this.flipped; }} aria-live="polite">
                <span class="word" lang="ar">${w.w}</span>
                ${this.flipped ? html`
                    <span class="gloss">${this.meaning(w)}</span>
                    ${this.lang !== 'ar' ? html`<span class="sub" lang="ar">${w.ar}</span>` : ''}
                    <span class="meta"><span class="chip">${this.t('times', { n: this.num(w.count) })}</span><span class="chip" lang="ar">${w.root}</span></span>`
                    : html`<span class="sub">${this.t('tap')}</span>`}
            </button>
            ${this.flipped ? html`<a class="first" href="/al-quran-al-karim/?chapter=${w.s}&verse=${w.a}">${icon('menu_book')}${this.t('first', { r: this.ref(w) })}</a>` : ''}
            <div class="acts">
                <button class="btn ghost" @click=${() => this.mark(false)}>${icon('replay')}${this.t('again')}</button>
                <button class="btn" @click=${() => this.mark(true)}>${icon('check')}${this.t('know')}</button>
            </div>`;
    }

    renderList() {
        return html`<div class="rows">${this.data.words.map(w => html`<div class="row ${this.known.has(w.n) ? 'k' : ''}">
            <span class="n">${this.num(w.n)}</span>
            <b lang="ar">${w.w}</b>
            <span class="g">${this.meaning(w)}<small>${this.t('times', { n: this.num(w.count) })}</small></span>
            <a href="/al-quran-al-karim/?chapter=${w.s}&verse=${w.a}" title=${this.t('first', { r: this.ref(w) })}>${this.ref(w)}</a>
        </div>`)}</div>`;
    }

    render() {
        if (this.failed) return html`<div class="card panel state"><span>${this.t('error')}</span><button class="btn" @click=${() => this.load()}>${this.t('retry')}</button></div>`;
        if (!this.data) return html`<div class="card panel state"><div class="spinner"></div></div>`;
        const p = Math.round((this.data.covered / this.data.total) * 100);
        return html`<div class="card panel">
            <p class="note">${this.t('cover', { p: this.num(p) })}</p>
            <div class="bar"><i style="width:${this.known.size}%"></i></div>
            <div class="line"><span>${this.t('known', { a: this.num(this.known.size) })}</span>
                <div class="seg" role="group">
                    <button aria-pressed=${this.view === 'cards'} @click=${() => { this.view = 'cards'; }}>${this.t('cards')}</button>
                    <button aria-pressed=${this.view === 'list'} @click=${() => { this.view = 'list'; }}>${this.t('list')}</button>
                </div></div>
            ${this.view === 'cards' ? this.renderCards() : this.renderList()}
            <p class="note">${this.t('source')}</p>
        </div>`;
    }
}

customElements.get('top-words') || customElements.define('top-words', TopWords);
