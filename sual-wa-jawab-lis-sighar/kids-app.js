import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, loadingView, errorView } from '../lib/ui.js';
import '../lib/reel.js';
import { fetchJson } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';

// One question and its answer per screen.
const card = (q, a) => `❓ ${q}\n\n${a}`;

export class KidsApp extends I18nElement {
    static properties = {
        items: { state: true },
        sections: { state: true },
        index: { state: true },
        error: { state: true }
    };

    static strings = {
        en: { question: 'Question {n}' },
        ar: { question: 'السؤال {n}' },
        fr: { question: 'Question {n}' }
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
            this.raw = await fetchJson('/api/kids/kids.json');
            this.build();
            this.index = this.readIndex();
        } catch (err) {
            console.error('Failed to load the kids questions:', err);
            this.error = true;
        }
    }

    // ?c= is the category id (10, 20 … 90), ?n= the 1-based question inside it.
    readIndex() {
        const c = parseInt(getQuery('c'), 10);
        const n = parseInt(getQuery('n'), 10);
        const section = this.sections.find(x => x.id === c);
        if (!section) return 0;
        const i = section.index + (isNaN(n) ? 0 : n - 1);
        return i >= section.index && i < section.index + section.count ? i : section.index;
    }

    willUpdate(changed) {
        if (changed.has('lang') && this.raw) this.build();
    }

    build() {
        const items = [];
        const sections = [];
        for (const s of this.raw) {
            const label = pick(s.name, this.lang);
            sections.push({ index: items.length, count: s.items.length, id: s.id, label });
            s.items.forEach((x, i) => items.push({
                text: card(x.q.ar, x.a.ar),
                subs: { en: card(x.q.en, x.a.en), fr: card(x.q.fr, x.a.fr) },
                title: label,
                ref: this.t('question', { n: this.num(i + 1) })
            }));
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
        setQuery({ c: section.id, n: this.index - section.index + 1 });
        saveProgress('kids', this.raw.find(s => s.id === section.id).name);
    }

    render() {
        const section = this.items && this.sectionOf(this.index);
        return html`
            <bb-app-bar app="kids" langs="ar,en,fr" subheading=${section ? section.label : ''}></bb-app-bar>
            ${this.error
                ? errorView(this.t.bind(this), () => this.load())
                : !this.items
                    ? loadingView(this.t.bind(this))
                    : html`
                        <bb-reel key="kids"
                                 share-title=${section ? section.label : ''}
                                 .items=${this.items}
                                 .index=${this.index}
                                 .sections=${this.sections}
                                 @reel-change=${e => (this.index = e.detail.index)}>
                        </bb-reel>`}
        `;
    }
}

customElements.get('kids-app') || customElements.define('kids-app', KidsApp);
