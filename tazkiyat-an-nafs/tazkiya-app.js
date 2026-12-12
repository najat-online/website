import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, loadingView, errorView } from '../lib/ui.js';
import '../lib/reel.js';
import { fetchJson, countWords } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';

// A book is read, not recited: faster than the reel's default pace.
const MS_BASE = 2500;
const MS_PER_WORD = 380;

export class TazkiyaApp extends I18nElement {
    static properties = {
        items: { state: true },
        sections: { state: true },
        index: { state: true },
        error: { state: true }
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
            this.raw = await fetchJson('/api/tazkiya/tazkiya.json');
            this.build();
            this.index = this.readIndex();
        } catch (err) {
            console.error('Failed to load «تزكية النفس»:', err);
            this.error = true;
        }
    }

    // ?c= is the chapter (the rules come after the book's chapters), ?n= the 1-based screen inside it.
    readIndex() {
        const c = parseInt(getQuery('c'), 10);
        const n = parseInt(getQuery('n'), 10);
        const section = this.sections.find(x => x.chapter === c);
        if (!section) return 0;
        const i = section.index + (isNaN(n) ? 0 : n - 1);
        return i >= section.index && i < section.index + section.count ? i : section.index;
    }

    willUpdate(changed) {
        if (changed.has('lang') && this.raw) this.build();
    }

    // The book chapter by chapter, then the short rules, one per screen, as a last section.
    build() {
        const { book, rules } = this.raw;
        const items = [];
        const sections = [];
        const add = (chapter, label, texts, extra) => {
            sections.push({ index: items.length, count: texts.length, chapter, label });
            for (const text of texts) {
                items.push({ text, title: label, ...extra, duration: MS_BASE + countWords(text) * MS_PER_WORD });
            }
        };
        for (const c of book.chapters) add(c.n, c.title, c.slides, { ref: `${book.title} · ${book.author}` });
        add(book.chapters.length + 1, rules.title, rules.items, { ref: rules.author });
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
        setQuery({ c: section.chapter, n: this.index - section.index + 1 });
        saveProgress('tazkiya', section.label);
    }

    render() {
        const section = this.items && this.sectionOf(this.index);
        return html`
            <bb-app-bar app="tazkiya" subheading=${section ? section.label : ''}></bb-app-bar>
            ${this.error
                ? errorView(this.t.bind(this), () => this.load())
                : !this.items
                    ? loadingView(this.t.bind(this))
                    : html`
                        <bb-reel key="tazkiya"
                                 share-title=${section ? section.label : ''}
                                 .items=${this.items}
                                 .index=${this.index}
                                 .sections=${this.sections}
                                 @reel-change=${e => (this.index = e.detail.index)}>
                        </bb-reel>`}
        `;
    }
}

customElements.get('tazkiya-app') || customElements.define('tazkiya-app', TazkiyaApp);
