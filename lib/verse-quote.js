import { html, css } from './lit.js';
import { I18nElement } from './i18n.js';
import { base } from './ui.js';
import { fetchJson } from './net.js';
import { verseRef } from './verse-links.js';

/**
 * <bb-verse-quote s="9" from="103" to="103">: a verse quoted inside a text. The Uthmani text,
 * its translation in the reader's language (none in Arabic) and its reference, from /api/quran.
 * The reference fires «open-verse» ({ s, from, to }) so the page can show it in <bb-verse-modal>.
 * `ready` resolves once the text is shown, so a page can scroll to a place below quotes.
 */
const API = '/api/quran';
const EDITIONS = { ar: 'ara-quranuthmanihaf', en: 'eng-ummmuhammad', fr: 'fra-muhammadhamidul' };

export class BbVerseQuote extends I18nElement {
    static properties = {
        s: { type: Number },
        from: { type: Number },
        to: { type: Number },
        data: { state: true }
    };

    static styles = [base, css`
        :host { display: block; }
        figure { margin: 0; padding: 14px 16px; border-radius: var(--bb-radius); background: var(--bb-primary-soft); display: grid; gap: 8px; }
        .ar { font-family: var(--bb-font-quran); font-size: 1.45rem; line-height: 2; direction: rtl; text-align: right; color: var(--bb-text); }
        .mark { color: var(--bb-primary); white-space: nowrap; }
        .tr { line-height: 1.7; color: var(--bb-text); opacity: .88; }
        figcaption { display: flex; justify-content: flex-end; }
        .ref { border: 0; background: none; padding: 2px 0; color: var(--bb-primary-strong); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; }
        .ref:hover { text-decoration: underline; }
    `];

    constructor() {
        super();
        this.ready = new Promise(resolve => { this._ready = resolve; });
    }

    updated(changed) {
        if (changed.has('s') || changed.has('from') || changed.has('to') || changed.has('lang')) this.load();
    }

    async load() {
        const key = `${this.lang}:${this.s}:${this.from}:${this.to}`;
        if (!this.s || this._key === key) return;
        this._key = key;
        const to = this.to || this.from;
        const pickVerses = d => d.chapter.filter(v => v.verse >= this.from && v.verse <= to);
        try {
            const [meta, ar, tr] = await Promise.all([
                fetchJson(`${API}/surahs.json`),
                fetchJson(`${API}/editions/${EDITIONS.ar}/${this.s}.json`),
                this.lang === 'ar' ? null : fetchJson(`${API}/editions/${EDITIONS[this.lang]}/${this.s}.json`)
            ]);
            this.data = { surah: meta.surahs[this.s - 1], ar: pickVerses(ar), tr: tr ? pickVerses(tr) : [] };
        } catch {
            this.data = null;
        }
        await this.updateComplete;
        this._ready();
    }

    open() {
        this.dispatchEvent(new CustomEvent('open-verse', { bubbles: true, composed: true, detail: { s: this.s, from: this.from, to: this.to || this.from } }));
    }

    render() {
        const ref = this.data ? verseRef(this.data.surah, this.from, this.to || this.from, this.lang) : '';
        return html`
            <figure>
                ${this.data ? html`
                    <blockquote class="ar" lang="ar">${this.data.ar.map(v => html`${v.text} <span class="mark">﴿${this.num(v.verse)}﴾</span> `)}</blockquote>
                    ${this.data.tr.length ? html`<p class="tr">${this.data.tr.map(v => `${v.text} (${this.num(v.verse)}) `)}</p>` : ''}` : ''}
                <figcaption><button class="ref" type="button" @click=${() => this.open()}>${ref}</button></figcaption>
            </figure>`;
    }
}

customElements.get('bb-verse-quote') || customElements.define('bb-verse-quote', BbVerseQuote);
