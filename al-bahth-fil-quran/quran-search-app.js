import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';
import '../lib/verse-modal.js';
import { copyText, shareContent } from '../lib/share.js';
import { verseRef } from '../lib/verse-links.js';

// Search the 6,236 verses in Arabic (ignoring diacritics), English or French, from the
// files built by scripts/build_search.py. A result opens in <bb-verse-modal>. ?q= keeps the query.
const LANGS = ['ar', 'en', 'fr'];
const LIMIT = 100;
const MARKS = /[ً-ْٰـۖ-ۭ]/g;

/** Arabic without diacritics, one alef, ya and ha; Latin without accents, in lower case. */
function fold(s, lang) {
    if (lang === 'ar') return s.replace(MARKS, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
    return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'");
}

export class QuranSearchApp extends I18nElement {
    static properties = {
        query: { state: true },
        lang_: { state: true },
        index: { state: true },
        loading: { state: true },
        error: { state: true },
        more: { state: true }
    };

    static strings = {
        en: {
            placeholder: 'A word or a phrase, in Arabic, English or French',
            intro: 'Search the Quran in Arabic (diacritics are ignored), or in the English (Umm Muhammad) and French (Hamidullah) translations.',
            results: '{n} verses', none: 'No verse found.', more: 'Show more', in: 'Search in', type: 'Type at least two letters.'
        },
        ar: {
            placeholder: 'كلمة أو عبارة، بالعربية أو الإنجليزية أو الفرنسية',
            intro: 'ابحث في القرآن الكريم بالعربية (دون اعتبار للتشكيل)، أو في الترجمتين الإنجليزية (أم محمد) والفرنسية (حميد الله).',
            results: { one: 'آية واحدة', two: 'آيتان', few: '{n} آيات', many: '{n} آية' }, none: 'لا توجد آية مطابقة.', more: 'عرض المزيد',
            in: 'البحث في', type: 'اكتب حرفين على الأقل.'
        },
        fr: {
            placeholder: 'Un mot ou une expression, en arabe, anglais ou français',
            intro: 'Cherchez dans le Coran en arabe (sans tenir compte des voyelles), ou dans les traductions anglaise (Umm Muhammad) et française (Hamidullah).',
            results: '{n} versets', none: 'Aucun verset trouvé.', more: 'Afficher plus', in: 'Chercher en', type: 'Tapez au moins deux lettres.'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #367391; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        .hint { color: var(--bb-muted); text-align: center; line-height: 1.7; }
        .langs { display: flex; align-items: center; gap: 10px; justify-content: center; color: var(--bb-muted); font-size: .9rem; }
        .count { color: var(--bb-muted); font-size: .9rem; }
        ol { list-style: none; display: grid; gap: 8px; }
        .hit { display: grid; gap: 6px; padding: 12px 16px; text-align: start; color: var(--bb-text); width: 100%; transition: border-color .2s; }
        .hit:hover { border-color: var(--c); }
        .hit small { color: var(--ct); font-weight: 600; }
        .hit .ar { font-family: var(--bb-font-quran); font-size: 1.45rem; line-height: 2; direction: rtl; text-align: right; }
        .hit .tr { line-height: 1.7; }
        li.card { padding: 0; overflow: hidden; }
        li.card .hit { border: 0; border-radius: 0; box-shadow: none; background: none; }
        li.card:hover { border-color: var(--c); }
        .tools { display: flex; justify-content: flex-end; gap: 2px; padding: 0 8px 4px; }
        mark { background: color-mix(in srgb, var(--c) 28%, transparent); color: inherit; border-radius: 3px; padding: 0 1px; }
    `];

    constructor() {
        super();
        this.query = getQuery('q') || '';
        this.lang_ = /[؀-ۿ]/.test(this.query) ? 'ar' : LANGS.includes(getQuery('in')) ? getQuery('in') : this.lang;
        this.index = {};
        this.loading = false;
        this.error = false;
        this.more = 1;
    }

    connectedCallback() {
        super.connectedCallback();
        this.load(this.lang_);
        fetchJson('/api/quran/surahs.json').then(m => { this.surahs = m.surahs; this.requestUpdate(); }).catch(() => {});
    }

    async load(lang) {
        if (this.index[lang]) return;
        this.loading = true;
        this.error = false;
        try {
            const { verses } = await fetchJson(`/api/quran/search-${lang}.json`);
            this.index = { ...this.index, [lang]: verses.map(v => [v, fold(v, lang)]) };
        } catch (err) {
            console.error('Failed to load the search index:', err);
            this.error = true;
        } finally {
            this.loading = false;
        }
    }

    typed(value) {
        this.query = value;
        this.more = 1;
        if (/[؀-ۿ]/.test(value) && this.lang_ !== 'ar') this.pick('ar');
        else if (/[a-zA-Z]/.test(value) && this.lang_ === 'ar') this.pick(this.lang === 'fr' ? 'fr' : 'en');
        clearTimeout(this._t);
        this._t = setTimeout(() => {
            setQuery({ q: value.trim() || null, in: value.trim() ? this.lang_ : null });
            if (value.trim()) saveProgress('qsearch', value.trim());
        }, 400);
    }

    pick(lang) {
        this.lang_ = lang;
        this.load(lang);
    }

    /** Surah and verse of the k-th verse of the Quran. */
    ref(k) {
        let n = k;
        for (const s of this.surahs) {
            if (n < s.verses) return [s, n + 1];
            n -= s.verses;
        }
        return [null, 0];
    }

    results() {
        const q = fold(this.query.trim(), this.lang_);
        const idx = this.index[this.lang_];
        if (q.length < 2 || !idx || !this.surahs) return null;
        const hits = [];
        idx.forEach(([text, folded], k) => folded.includes(q) && hits.push([k, text]));
        return hits;
    }

    // The match highlighted. Folding keeps Latin text the same length; for Arabic the original
    // characters are walked, skipping the diacritics the search ignored.
    highlight(text) {
        const q = fold(this.query.trim(), this.lang_);
        if (this.lang_ !== 'ar') {
            const i = fold(text, this.lang_).indexOf(q);
            return i < 0 ? text : html`${text.slice(0, i)}<mark>${text.slice(i, i + q.length)}</mark>${text.slice(i + q.length)}`;
        }
        const map = [];
        let plain = '';
        [...text].forEach((ch, i) => {
            const f = fold(ch, 'ar');
            if (f) { plain += f; map.push(i); }
        });
        const chars = [...text];
        const at = plain.indexOf(q);
        if (at < 0) return text;
        const start = map[at], end = map[at + q.length - 1] + 1;
        let stop = end;
        while (stop < chars.length && !fold(chars[stop], 'ar')) stop++; // keep the last letter's diacritics
        return html`${chars.slice(0, start).join('')}<mark>${chars.slice(start, stop).join('')}</mark>${chars.slice(stop).join('')}`;
    }

    open(k) {
        const [s, v] = this.ref(k);
        if (s) this.renderRoot.querySelector('bb-verse-modal').open(s.n, v);
    }

    render() {
        const hits = this.results();
        const shown = hits ? hits.slice(0, LIMIT * this.more) : [];
        return html`
            <bb-app-bar app="qsearch"></bb-app-bar>
            <main>
                <p class="intro">${this.t('intro')}</p>
                <label class="search">${icon('search')}
                    <input type="search" autofocus placeholder=${this.t('placeholder')} .value=${this.query} @input=${e => this.typed(e.target.value)}
                           dir="auto" lang=${this.lang_} />
                </label>
                <div class="langs">${this.t('in')}
                    <span class="seg" role="group">
                        ${LANGS.map(l => html`<button aria-pressed=${this.lang_ === l} @click=${() => this.pick(l)}>${this.t(`lang_${l}`)}</button>`)}
                    </span>
                </div>
                ${this.error ? errorView(this.t.bind(this), () => this.load(this.lang_))
                    : this.loading || !this.surahs ? loadingView(this.t.bind(this))
                    : !hits ? html`<p class="hint">${this.query.trim() ? this.t('type') : ''}</p>`
                    : !hits.length ? html`<p class="hint">${this.t('none')}</p>`
                    : html`
                        <p class="count">${this.tn('results', hits.length)}</p>
                        <ol>
                            ${shown.map(([k, text]) => {
                                const [s, v] = this.ref(k);
                                const ref = verseRef(s, v, v, this.lang);
                                const url = new URL(`/al-quran-al-karim/?chapter=${s}&verse=${v}&mode=translation`, location.href).href;
                                const copy = `${text}

[${ref}]`;
                                return html`<li class="card"><button class="hit" @click=${() => this.open(k)}>
                                    <small>${ref}</small>
                                    <span class=${this.lang_ === 'ar' ? 'ar' : 'tr'} lang=${this.lang_}>${this.highlight(text)}</span>
                                </button>
                                <div class="tools">
                                    <button class="icon-btn" @click=${() => copyText(copy)} title=${this.t('copy')} aria-label=${this.t('copy')}>${icon('content_copy')}</button>
                                    <button class="icon-btn" @click=${() => copyText(url, this.t('linkCopied'))} title=${this.t('copyLink')} aria-label=${this.t('copyLink')}>${icon('link')}</button>
                                    <button class="icon-btn" @click=${() => shareContent({ title: ref, text: copy, url })} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
                                </div></li>`;
                            })}
                        </ol>
                        ${hits.length > shown.length ? html`<button class="btn ghost" style="justify-self:center" @click=${() => this.more++}>${this.t('more')}</button>` : ''}`}
            </main>
            <bb-verse-modal></bb-verse-modal>
        `;
    }
}

customElements.get('quran-search-app') || customElements.define('quran-search-app', QuranSearchApp);
