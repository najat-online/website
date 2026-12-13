import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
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
        en: { goal: 'Goal of the surah', surah: 'Surah {name}', source: 'Lamahat Quraniyya', read: 'Read & listen', tafsir: 'Tafsir', words: 'Word meanings' },
        ar: { goal: 'هدف السورة', surah: 'سورة {name}', source: 'لمحات قرآنية', read: 'اقرأ واستمع', tafsir: 'التفسير', words: 'معاني الكلمات' },
        fr: { goal: 'Objectif de la sourate', surah: 'Sourate {name}', source: 'Lamahat Quraniyya', read: 'Lire et écouter', tafsir: 'Tafsir', words: 'Sens des mots' }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; }
        /* The surah on screen, in the other apps: read and listen, its tafsir, the meanings of its words. */
        nav.go { height: 48px; box-sizing: border-box; display: flex; gap: 6px; align-items: center; justify-content: center; padding: 0 var(--bb-gutter);
            overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--bb-border); }
        nav.go a { flex: none; display: inline-flex; align-items: center; gap: 4px; min-height: 34px; padding: 0 12px; border-radius: 999px; font-size: .85rem;
            background: var(--bb-surface-2); color: var(--bb-text); text-decoration: none; white-space: nowrap; }
        nav.go .icon { font-size: 18px; color: var(--app-color, var(--bb-primary)); }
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
                        ${section ? html`<nav class="go">
                            <a href="/al-quran-al-karim/?chapter=${section.surah}">${icon('menu_book')}${this.t('read')}</a>
                            <a href="/at-tafsir/?s=${section.surah}&v=1">${icon('auto_stories')}${this.t('tafsir')}</a>
                            <a href="/maani-kalimat-al-quran/?s=${section.surah}">${icon('translate')}${this.t('words')}</a>
                        </nav>` : ''}
                        <bb-reel key="goals" style="height:calc(100dvh - var(--bb-bar-h) - 48px)"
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
