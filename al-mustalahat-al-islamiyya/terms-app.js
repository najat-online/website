import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { saveProgress, setQuery, getQuery } from '../lib/store.js';
import { copyText } from '../lib/share.js';
import { TERMS } from './terms-data.js';
import { richText, loadSurahs, verseStyles } from '../lib/verse-links.js';

// Islamic terms A to Z: search by the word, its Arabic or its meaning; jump by letter.
// In Arabic the list follows the Arabic alphabet and shows the Arabic definition.
const plain = s => s.normalize('NFD').replace(/[̀-ͯ‘’ʿʾ']/g, '').replace(/[ً-ْٰ]/g, '').toLowerCase();
const AR_ORDER = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
const arKey = w => plain(w.replace(/^ال/, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه'));

export class TermsApp extends I18nElement {
    static properties = { q: { state: true } };

    static strings = {
        en: { lead: 'Common Islamic words, from A to Z.', search: 'Search a word or a meaning', count: '{n} terms', none: 'No term found.' },
        ar: { lead: 'مصطلحات إسلامية شائعة، مرتبة على حروف الهجاء.', search: 'ابحث عن كلمة أو معنى', count: '{n} مصطلحاً', none: 'لا نتيجة.' },
        fr: { lead: 'Les mots islamiques courants, de A à Z.', search: 'Chercher un mot ou un sens', count: '{n} termes', none: 'Aucun terme trouvé.' }
    };

    static styles = [base, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #4d6680; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        .letters { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; position: sticky; top: calc(var(--bb-bar-h) + 4px); z-index: 2;
            padding: 6px; border-radius: var(--bb-radius); background: color-mix(in srgb, var(--bb-bg) 88%, transparent); backdrop-filter: blur(8px); }
        .letters button { min-width: 36px; height: 36px; border-radius: var(--bb-radius-sm); font-weight: 700; font-size: .85rem; color: var(--ct); }
        .letters button:hover { background: var(--bb-surface); }
        h2 { font-size: 1.3rem; color: var(--ct); scroll-margin-top: calc(var(--bb-bar-h) + 60px); margin-top: 6px; }
        dl { display: grid; gap: 8px; }
        .term { padding: 12px 14px; display: grid; gap: 4px; position: relative; }
        .term dt { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; padding-inline-end: 36px; }
        .term dt b { font-size: 1.05rem; }
        .term dt .ar { font-size: 1.15rem; color: var(--ct); }
        .term dd { color: var(--bb-text); opacity: .9; line-height: 1.7; }
        .term .icon-btn { position: absolute; top: 6px; inset-inline-end: 6px; width: 34px; height: 34px; }
        .count, .none { color: var(--bb-muted); font-size: .88rem; text-align: center; }
    `];

    constructor() {
        super();
        this.q = getQuery('q') || '';
    }

    connectedCallback() {
        super.connectedCallback();
        loadSurahs().then(() => this.requestUpdate(), () => {});
        saveProgress('terms', { ar: 'المصطلحات الإسلامية', en: 'Islamic terms', fr: 'Termes islamiques' });
    }

    /** Entries in the order and with the letter of the reader's language. */
    get entries() {
        const ar = this.lang === 'ar';
        const list = TERMS.map(([tr, word, en, fr, def]) => ({
            tr, word, text: ar ? def : this.lang === 'fr' ? fr : en,
            letter: ar ? arKey(word)[0] : plain(tr)[0].toUpperCase()
        }));
        if (ar) list.sort((a, b) => AR_ORDER.indexOf(a.letter) - AR_ORDER.indexOf(b.letter) || arKey(a.word).localeCompare(arKey(b.word), 'ar'));
        else list.sort((a, b) => plain(a.tr).localeCompare(plain(b.tr)));
        const q = plain(this.q.trim());
        return q ? list.filter(e => [e.tr, e.word, e.text].some(s => plain(s).includes(q))) : list;
    }

    search(e) {
        this.q = e.target.value;
        setQuery({ q: this.q || null });
    }

    render() {
        const list = this.entries;
        const letters = [...new Set(list.map(e => e.letter))];
        return html`
            <bb-app-bar app="terms"></bb-app-bar>
            <main>
                <p class="lead">${this.t('lead')}</p>
                <label class="search">${icon('search')}
                    <input type="search" .value=${this.q} placeholder=${this.t('search')} @input=${this.search} aria-label=${this.t('search')}></label>
                ${this.q ? '' : html`<nav class="letters">${letters.map(l => html`
                    <button @click=${() => this.renderRoot.getElementById(`l-${l}`)?.scrollIntoView({ behavior: 'smooth' })}>${l}</button>`)}</nav>`}
                <p class="count">${this.tn('count', list.length)}</p>
                ${list.length ? letters.map(l => html`
                    <h2 id=${`l-${l}`}>${l}</h2>
                    <dl>${list.filter(e => e.letter === l).map(e => html`
                        <div class="term card">
                            <dt>${this.lang === 'ar' ? html`<b class="ar">${e.word}</b><small dir="ltr">${e.tr}</small>` : html`<b>${e.tr}</b><span class="ar" lang="ar">${e.word}</span>`}</dt>
                            <dd dir="auto">${richText(e.text)}</dd>
                            <button class="icon-btn" @click=${() => copyText(`${e.tr} · ${e.word}\n${e.text}`)} title=${this.t('copy')} aria-label=${this.t('copy')}>${icon('content_copy')}</button>
                        </div>`)}</dl>`) : html`<p class="none">${this.t('none')}</p>`}
            </main>`;
    }
}

customElements.get('terms-app') || customElements.define('terms-app', TermsApp);
