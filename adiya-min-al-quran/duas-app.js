import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, loadingView, errorView } from '../lib/ui.js';
import '../lib/reel.js';
import { fetchJson } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';
import { verseRef } from '../lib/verse-links.js';

// The supplications of the Quran (/api/duas/duas.json, built by scripts/build_duas.py),
// one per screen in Quran script with the chosen translations. The reference under each one
// opens the verses in a modal, with a link to the whole surah in the Quran reader.
export class DuasApp extends I18nElement {
    static properties = {
        items: { state: true },
        sections: { state: true },
        index: { state: true },
        error: { state: true }
    };

    static strings = {
        en: { title: 'Quran duas', dua: 'Supplication {n}' },
        ar: { title: 'أدعية من القرآن', dua: 'الدعاء {n}' },
        fr: { title: 'Douas du Coran', dua: 'Invocation {n}' }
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
            const [duas, meta] = await Promise.all([fetchJson('/api/duas/duas.json'), fetchJson('/api/quran/surahs.json')]);
            this.raw = duas;
            this.surahs = meta.surahs;
            this.build();
            const n = parseInt(getQuery('n'), 10); // ?n= is the 1-based supplication
            this.index = n >= 1 && n <= this.items.length ? n - 1 : 0;
        } catch (err) {
            console.error('Failed to load the Quran duas:', err);
            this.error = true;
        }
    }

    willUpdate(changed) {
        if (changed.has('lang') && this.raw) this.build();
    }

    build() {
        this.items = this.raw.map(d => {
            const s = this.surahs[d.surah - 1];
            return {
                text: d.ar,
                subs: { en: d.en, fr: d.fr },
                title: pick(d.who, this.lang),
                // In Arabic so the reel turns it into a link to the verses (and from there, the surah).
                note: `[${verseRef(s, d.from, d.to, 'ar')}]`,
                surah: d.surah
            };
        });
        this.sections = this.raw.map((d, i) => {
            const s = this.surahs[d.surah - 1];
            return { index: i, label: `${verseRef(s, d.from, d.to, this.lang)} · ${pick(d.who, this.lang)}` };
        });
    }

    updated(changed) {
        if (changed.has('index') && this.items) this.persist();
    }

    persist() {
        setQuery({ n: this.index + 1 });
        const d = this.raw[this.index];
        if (d) saveProgress('duas', { ar: `${this.t('dua', { n: this.num(this.index + 1) })} · ${d.who.ar}`, en: `Supplication ${this.index + 1}`, fr: `Invocation ${this.index + 1}` });
    }

    render() {
        const section = this.sections[this.index];
        return html`
            <bb-app-bar app="duas" langs="ar,en,fr" subheading=${section ? section.label : ''}></bb-app-bar>
            ${this.error
                ? errorView(this.t.bind(this), () => this.load())
                : !this.items
                    ? loadingView(this.t.bind(this))
                    : html`
                        <bb-reel key="duas" font="quran"
                                 share-title=${this.t('title')}
                                 .langs=${['ar', 'en', 'fr']}
                                 .items=${this.items}
                                 .index=${this.index}
                                 .sections=${this.sections}
                                 @reel-change=${e => (this.index = e.detail.index)}>
                        </bb-reel>`}
        `;
    }
}

customElements.get('duas-app') || customElements.define('duas-app', DuasApp);
