import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, loadingView, errorView } from '../lib/ui.js';
import '../lib/reel.js';
import { fetchJson, countWords } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';

// These passages are read, not recited: faster than the reel's default pace.
const MS_BASE = 2500;
const MS_PER_WORD = 380;

export class TartibApp extends I18nElement {
    static properties = {
        items: { state: true },
        sections: { state: true },
        index: { state: true },
        error: { state: true }
    };

    static strings = {
        en: { source: 'Asrar tartib al-Quran' },
        ar: { source: 'أسرار ترتيب القرآن' },
        fr: { source: 'Asrar tartib al-Quran' }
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
            this.raw = await fetchJson('/api/tartib/tartib.json');
            this.build();
            this.index = this.readIndex();
        } catch (err) {
            console.error('Failed to load the order of the surahs:', err);
            this.error = true;
        }
    }

    // ?s= is a surah number (any surah of a page that covers several), ?n= the 1-based screen.
    readIndex() {
        const s = parseInt(getQuery('s'), 10);
        const n = parseInt(getQuery('n'), 10);
        const section = this.sections.find(x => x.surahs.includes(s));
        if (!section) return 0;
        const i = section.index + (isNaN(n) ? 0 : n - 1);
        return i >= section.index && i < section.index + section.count ? i : section.index;
    }

    willUpdate(changed) {
        if (changed.has('lang') && this.raw) this.build();
    }

    // The texts are in Arabic only; the titles name the surahs as the source does.
    build() {
        const items = [];
        const sections = [];
        for (const page of this.raw) {
            sections.push({ index: items.length, count: page.slides.length, surahs: page.surahs, label: page.title });
            for (const text of page.slides) {
                items.push({ text, title: page.title, ref: this.t('source'), surah: page.surahs?.[0], duration: MS_BASE + countWords(text) * MS_PER_WORD });
            }
        }
        this.items = items;
        this.sections = sections;
    }

    sectionOf(index) {
        let current = null;
        for (const s of this.sections) {
            if (s.index <= index) current = s;
            else break;
        }
        return current;
    }

    updated(changed) {
        if (changed.has('index') && this.items) this.persist();
    }

    persist() {
        const section = this.sectionOf(this.index);
        if (!section) return;
        setQuery({ s: section.surahs[0], n: this.index - section.index + 1 });
        saveProgress('tartib', section.label);
    }

    render() {
        const section = this.items && this.sectionOf(this.index);
        return html`
            <bb-app-bar app="tartib" subheading=${section ? section.label : ''}></bb-app-bar>
            ${this.error
                ? errorView(this.t.bind(this), () => this.load())
                : !this.items
                    ? loadingView(this.t.bind(this))
                    : html`
                        <bb-reel key="tartib"
                                 share-title=${section ? section.label : ''}
                                 .items=${this.items}
                                 .index=${this.index}
                                 .sections=${this.sections}
                                 @reel-change=${e => (this.index = e.detail.index)}>
                        </bb-reel>`}
        `;
    }
}

customElements.get('tartib-app') || customElements.define('tartib-app', TartibApp);
