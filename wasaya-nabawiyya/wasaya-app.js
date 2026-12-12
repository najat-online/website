import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, loadingView, errorView } from '../lib/ui.js';
import '../lib/reel.js';
import { fetchJson } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';

export class WasayaApp extends I18nElement {
    static properties = {
        items: { state: true },
        sections: { state: true },
        index: { state: true },
        error: { state: true }
    };

    // The texts are in Arabic only; the shared strings (loading, retry…) are enough.
    static strings = {};

    static styles = [base, css`
        :host { display: block; min-height: 100vh; }
    `];

    constructor() {
        super();
        this.items = null;
        this.sections = [];
        this.index = 0;
        this.error = false;
    }

    connectedCallback() {
        super.connectedCallback();
        this.load();
    }

    async load() {
        this.error = false;
        try {
            this.raw = await fetchJson('/api/wasaya/wasaya.json');
            this.build();
            this.index = this.readIndex();
        } catch (err) {
            console.error('Failed to load the counsels:', err);
            this.error = true;
        }
    }

    // Counsels are numbered by position, 1 to 102: the source deleted its counsel 49, and a list
    // jumping from 48 to 50 looks broken. ?c= is that position; older links used ?n=, the book's number.
    readIndex() {
        const c = parseInt(getQuery('c'), 10);
        if (c >= 1 && c <= this.raw.length) return c - 1;
        const n = parseInt(getQuery('n'), 10);
        return Math.max(0, this.raw.findIndex(w => w.n === n));
    }

    willUpdate(changed) {
        if (changed.has('lang') && this.raw) this.build();
    }

    // One counsel per screen; the contents drawer lists them all by title.
    build() {
        this.items = this.raw.map(w => ({ text: w.text, title: w.title, ref: w.ref }));
        this.sections = this.raw.map((w, i) => ({ index: i, label: w.title }));
    }

    updated(changed) {
        if (changed.has('index') && this.items) this.persist();
    }

    persist() {
        const w = this.raw[this.index];
        if (!w) return;
        const c = this.index + 1;
        setQuery({ c, n: null });
        saveProgress('wasaya', { ar: `الوصية ${c}: ${w.title}`, en: `Counsel ${c}`, fr: `Conseil ${c}` });
    }

    render() {
        // The contents drawer numbers the counsels itself; the bar and the shared title carry the number.
        const section = this.items && this.sections[this.index];
        const heading = section ? `${this.num(this.index + 1)}. ${section.label}` : '';
        return html`
            <bb-app-bar app="wasaya" subheading=${heading}></bb-app-bar>
            ${this.error
                ? errorView(this.t.bind(this), () => this.load())
                : !this.items
                    ? loadingView(this.t.bind(this))
                    : html`
                        <bb-reel key="wasaya"
                                 share-title=${heading}
                                 .items=${this.items}
                                 .index=${this.index}
                                 .sections=${this.sections}
                                 @reel-change=${e => (this.index = e.detail.index)}>
                        </bb-reel>`}
        `;
    }
}

customElements.get('wasaya-app') || customElements.define('wasaya-app', WasayaApp);
