import { html, css } from '../lib/lit.js';
import { I18nElement, pick, arabicDigits } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';

// Every benefit of «تفسير الزهراوين» (3,984, Arabic), from /api/zahrawayn/zahrawayn.json: by surah, by verse, or by a word.
const SURAHS = {
    1: { en: 'Al-Fatiha', ar: 'الفاتحة', fr: 'Al-Fatiha' },
    2: { en: 'Al-Baqara', ar: 'البقرة', fr: 'Al-Baqara' },
    3: { en: 'Al ʿImran', ar: 'آل عمران', fr: 'Al ʿImran' }
};
const STEP = 30;
const fold = s => s.replace(/[ً-ْٰـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');

class ZahrawaynAll extends I18nElement {
    static properties = {
        data: { state: true },
        surah: { state: true },
        ayah: { state: true },
        q: { state: true },
        shown: { state: true },
        error: { state: true }
    };

    static strings = {
        en: { all: 'All', verse: 'Verse', search: 'Search the benefits', count: '{n} benefits', more: 'Show more', none: 'No benefit matches.', loading: 'Loading the benefits…', failed: 'The benefits could not be loaded.', retry: 'Try again', page: 'PDF p. {p}', note: 'In Arabic, recovered from the book’s PDF: a word may still be misspelt — the page number leads to the source.' },
        ar: { all: 'الكل', verse: 'الآية', search: 'ابحث في الفوائد', count: '{n} فائدة', more: 'المزيد', none: 'لا فائدة توافق البحث.', loading: 'تحميل الفوائد…', failed: 'تعذّر تحميل الفوائد.', retry: 'أعد المحاولة', page: 'ص {p}', note: 'النص مستخرج من ملف الكتاب، وقد تبقى كلمة فيها خطأ؛ ورقم الصفحة يدل على الأصل.' },
        fr: { all: 'Tout', verse: 'Verset', search: 'Chercher dans les bienfaits', count: '{n} bienfaits', more: 'Afficher plus', none: 'Aucun bienfait ne correspond.', loading: 'Chargement des bienfaits…', failed: 'Les bienfaits n’ont pas pu être chargés.', retry: 'Réessayer', page: 'PDF p. {p}', note: 'En arabe, extrait du PDF du livre : un mot peut rester mal orthographié — le numéro de page renvoie à la source.' }
    };

    static styles = [base, css`
        :host { display: grid; gap: 12px; }
        .filters { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
        .chip[aria-pressed="true"] { background: var(--app-color, var(--bb-primary)); border-color: transparent; color: #fff; }
        input { font: inherit; color: var(--bb-text); background: var(--bb-surface); border: 1px solid var(--bb-border); border-radius: 999px; padding: 6px 14px; min-height: 36px; }
        input.ayah { width: 6.5em; }
        input.q { flex: 1; min-width: 12em; }
        .meta { font-size: .85rem; color: var(--bb-muted); line-height: 1.6; }
        ol { list-style: none; display: grid; gap: 8px; padding: 0; margin: 0; }
        li { padding: 10px 12px; border-radius: 12px; background: var(--bb-surface-2); display: grid; gap: 4px; }
        li p { line-height: 1.9; font-size: 1.02rem; }
        li .ref { font-size: .8rem; color: var(--bb-muted); display: flex; gap: 10px; flex-wrap: wrap; }
        li .ref a { color: inherit; }
        .more { justify-self: center; }
    `];

    constructor() {
        super();
        this.data = null;
        this.surah = 0;
        this.ayah = '';
        this.q = '';
        this.shown = STEP;
        this.error = false;
    }

    connectedCallback() {
        super.connectedCallback();
        this.load();
    }

    async load() {
        this.error = false;
        try {
            const d = await fetchJson('/api/zahrawayn/zahrawayn.json');
            d.benefits.forEach(b => (b.folded = fold(b.text)));
            this.data = d;
        } catch (err) {
            console.error('Failed to load /api/zahrawayn/zahrawayn.json:', err);
            this.error = true;
        }
    }

    get matches() {
        const a = parseInt(String(this.ayah).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)), 10);
        const words = fold(this.q.trim()).split(/\s+/).filter(Boolean);
        return this.data.benefits.filter(b =>
            (!this.surah || b.surah === this.surah)
            && (!a || b.verses.some(v => v === `${this.surah || b.surah}:${a}`))
            && words.every(w => b.folded.includes(w)));
    }

    set(k, v) {
        this[k] = v;
        this.shown = STEP;
    }

    ref(b) {
        const [s] = b.verses[0].split(':');
        const ayat = b.verses.map(v => v.split(':')[1]);
        const range = ayat.length > 1 ? `${ayat[0]}–${ayat[ayat.length - 1]}` : ayat[0];
        return arabicDigits(`${pick(SURAHS[s], this.lang)} ${range}`, this.lang);
    }

    render() {
        if (this.error) return html`<p class="meta">${this.t('failed')}</p><button class="btn ghost more" @click=${() => this.load()}>${this.t('retry')}</button>`;
        if (!this.data) return html`<p class="meta">${this.t('loading')}</p>`;
        const m = this.matches;
        return html`
            <div class="filters">
                ${[0, 1, 2, 3].map(s => html`<button class="chip" aria-pressed=${this.surah === s} @click=${() => this.set('surah', s)}>${s ? pick(SURAHS[s], this.lang) : this.t('all')}</button>`)}
                <input class="ayah" type="text" inputmode="numeric" placeholder=${this.t('verse')} .value=${this.ayah} @input=${e => this.set('ayah', e.target.value)} aria-label=${this.t('verse')}>
            </div>
            <input class="q" type="search" dir="auto" placeholder=${this.t('search')} .value=${this.q} @input=${e => this.set('q', e.target.value)} aria-label=${this.t('search')}>
            <p class="meta">${this.t('count', { n: m.length })} · ${this.t('note')}</p>
            ${m.length ? html`
                <ol>
                    ${m.slice(0, this.shown).map(b => html`
                        <li>
                            <p lang="ar" dir="rtl">${b.text}</p>
                            <span class="ref">${icon('bookmark')}<span>${this.ref(b)}</span><a href=${`${this.data.source}#page=${b.page}`} target="_blank" rel="noopener">${this.t('page', { p: b.page })}</a></span>
                        </li>`)}
                </ol>
                ${m.length > this.shown ? html`<button class="btn ghost more" @click=${() => (this.shown += STEP)}>${this.t('more')}</button>` : ''}`
                : html`<p class="meta">${this.t('none')}</p>`}
        `;
    }
}

customElements.get('zahrawayn-all') || customElements.define('zahrawayn-all', ZahrawaynAll);
