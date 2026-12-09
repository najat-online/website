import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, loadingView, errorView } from '../lib/ui.js';
import '../lib/reel.js';
import { fetchJson } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';

export class IbnKathirApp extends I18nElement {
    static properties = {
        items: { state: true },
        sections: { state: true },
        index: { state: true },
        error: { state: true }
    };

    static strings = {
        en: { entry: 'Insight {n}', source: 'Tafsir Ibn Kathir' },
        ar: { entry: 'الفائدة {n}', source: 'تفسير ابن كثير' },
        fr: { entry: 'Perle {n}', source: 'Tafsir Ibn Kathir' }
    };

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
            this.raw = await fetchJson('/api/ibnkathir/ibnkathir.json');
            this.build();
            const n = parseInt(getQuery('n'), 10);
            this.index = n >= 1 && n <= this.raw.length ? n - 1 : 0;
        } catch (err) {
            console.error('Failed to load the Ibn Kathir insights:', err);
            this.error = true;
        }
    }

    willUpdate(changed) {
        if (changed.has('lang') && this.raw) this.build();
    }

    // One insight per screen, titled with the words of the verse it explains.
    build() {
        const label = (x, i) => x.title || this.t('entry', { n: this.num(i + 1) });
        this.items = this.raw.map((x, i) => ({ text: x.text, title: label(x, i), ref: this.t('source') }));
        this.sections = this.raw.map((x, i) => ({ index: i, label: label(x, i) }));
    }

    updated(changed) {
        if (changed.has('index') && this.items) this.persist();
    }

    persist() {
        const x = this.raw[this.index];
        if (!x) return;
        const n = this.index + 1;
        setQuery({ n });
        saveProgress('ibnkathir', { ar: `الفائدة ${n}${x.title ? `: ${x.title}` : ''}`, en: `Insight ${n}`, fr: `Perle ${n}` });
    }

    render() {
        // The contents drawer numbers the insights itself; the bar and the shared title carry the number.
        const section = this.items && this.sections[this.index];
        const heading = section ? `${this.num(this.index + 1)}. ${section.label}` : '';
        return html`
            <bb-app-bar app="ibnkathir" subheading=${heading}></bb-app-bar>
            ${this.error
                ? errorView(this.t.bind(this), () => this.load())
                : !this.items
                    ? loadingView(this.t.bind(this))
                    : html`
                        <bb-reel key="ibnkathir" quotes
                                 share-title=${heading}
                                 .items=${this.items}
                                 .index=${this.index}
                                 .sections=${this.sections}
                                 @reel-change=${e => (this.index = e.detail.index)}>
                        </bb-reel>`}
        `;
    }
}

customElements.get('ibnkathir-app') || customElements.define('ibnkathir-app', IbnKathirApp);
