import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, loadingView, errorView } from '../lib/ui.js';
import '../lib/reel.js';
import { fetchJson, countWords } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';

// These passages are read, not recited: faster than the reel's default pace.
const MS_BASE = 2500;
const MS_PER_WORD = 380;

export class GoalsApp extends I18nElement {
    static properties = {
        items: { state: true },
        sections: { state: true },
        index: { state: true },
        error: { state: true }
    };

    static strings = {
        en: { goal: 'Goal of the surah', surah: 'Surah {name}', source: 'Lamahat Quraniyya' },
        ar: { goal: 'هدف السورة', surah: 'سورة {name}', source: 'لمحات قرآنية' },
        fr: { goal: 'Objectif de la sourate', surah: 'Sourate {name}', source: 'Lamahat Quraniyya' }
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
            this.raw = await fetchJson('/api/goals/goals.json');
            this.build();
            this.index = this.readIndex();
        } catch (err) {
            console.error('Failed to load the surah goals:', err);
            this.error = true;
        }
    }

    // ?s= is the surah number, ?n= the 1-based slide inside it.
    readIndex() {
        const s = parseInt(getQuery('s'), 10);
        const n = parseInt(getQuery('n'), 10);
        const section = this.sections.find(x => x.surah === s);
        if (!section) return 0;
        const i = section.index + (isNaN(n) ? 0 : n - 1);
        return i >= section.index && i < section.index + section.count ? i : section.index;
    }

    willUpdate(changed) {
        if (changed.has('lang') && this.raw) this.build();
    }

    // One opening slide with the goal, then the article in screens.
    build() {
        const items = [];
        const sections = [];
        for (const g of this.raw) {
            const title = this.t('surah', { name: pick(g.name, this.lang) });
            const slides = [`${this.t('goal')}:\n${g.goal}`, ...g.slides];
            sections.push({ index: items.length, count: slides.length, surah: g.surah, label: `${title} · ${g.goal}` });
            for (const text of slides) {
                items.push({ text, title, ref: this.t('source'), surah: g.surah, duration: MS_BASE + countWords(text) * MS_PER_WORD });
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
        setQuery({ s: section.surah, n: this.index - section.index + 1 });
        const g = this.raw.find(x => x.surah === section.surah);
        saveProgress('goals', { ar: `سورة ${g.name.ar}`, en: `Surah ${g.name.en}`, fr: `Sourate ${g.name.fr}` });
    }

    render() {
        const section = this.items && this.sectionOf(this.index);
        return html`
            <bb-app-bar app="goals" subheading=${section ? section.label : ''}></bb-app-bar>
            ${this.error
                ? errorView(this.t.bind(this), () => this.load())
                : !this.items
                    ? loadingView(this.t.bind(this))
                    : html`
                        <bb-reel key="goals"
                                 share-title=${section ? section.label : ''}
                                 .items=${this.items}
                                 .index=${this.index}
                                 .sections=${this.sections}
                                 @reel-change=${e => (this.index = e.detail.index)}>
                        </bb-reel>`}
        `;
    }
}

customElements.get('goals-app') || customElements.define('goals-app', GoalsApp);
