import { html, css } from '../lib/lit.js';
import { I18nElement, num } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import '../lib/reel.js';
import { fetchJson } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';

const API = '/api/fawaid';
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const toInt = s => parseInt(String(s).replace(/[٠-٩]/g, d => AR_DIGITS.indexOf(d)), 10);

/**
 * Sections of a book. Most books end each benefit with the work it comes from
 * ("فوائد من كتاب الفوائد"): each run of the same work is a section. Fath al-Bari
 * cites "(الفتح ١/٢١)" inside the text instead: one section per volume.
 */
function sectionsOf(items, volumeLabel) {
    const volumes = items.map(x => x.t.match(/\(الفتح\s*([٠-٩\d]+)\s*‏?\//)?.[1]);
    if (volumes.filter(Boolean).length > items.length / 2) {
        const out = [];
        volumes.forEach((v, index) => {
            const n = v && toInt(v);
            if (n && n !== out[out.length - 1]?.n) out.push({ index, n, label: volumeLabel(n) });
        });
        return out;
    }
    const runs = [];
    items.forEach((x, index) => {
        if (x.r && x.r !== runs[runs.length - 1]?.label) runs.push({ index, label: x.r });
    });
    // References that change at every benefit are citations, not chapters.
    return runs.length && items.length / runs.length >= 8 ? runs : [];
}

export class FawaidApp extends I18nElement {
    static properties = {
        books: { state: true },
        book: { state: true },
        items: { state: true },
        sections: { state: true },
        index: { state: true },
        error: { state: true }
    };

    static strings = {
        en: {
            title: 'Selected benefits', intro: 'Short benefits gathered from the books of the scholars, one at a time.',
            count: '{n} benefits', volume: 'Volume {n}'
        },
        ar: {
            title: 'فوائد منتقاة', intro: 'فوائد قصيرة منتقاة من كتب أهل العلم، فائدةً فائدة.',
            count: { one: 'فائدة واحدة', two: 'فائدتان', few: '{n} فوائد', many: '{n} فائدة' }, volume: 'المجلد {n}'
        },
        fr: {
            title: 'Perles choisies', intro: 'De courtes perles tirées des livres des savants, une à la fois.',
            count: '{n} perles', volume: 'Tome {n}'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; }
        main { max-width: var(--bb-page-wide); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; gap: 18px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 10px; }
        .book {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 16px;
            transition: border-color .2s, transform .2s;
        }
        .book:hover { border-color: var(--accent); transform: translateY(-1px); }
        .book .mark {
            width: 44px;
            height: 44px;
            border-radius: var(--bb-radius);
            display: grid;
            place-items: center;
            background: color-mix(in srgb, var(--accent) 14%, transparent);
            color: var(--accent);
            flex: none;
        }
        .book .txt { display: flex; flex-direction: column; line-height: 1.5; min-width: 0; font-family: var(--bb-font-ar); }
        .book small { color: var(--bb-muted); }
    `];

    constructor() {
        super();
        this.books = null;
        this.book = null;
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
            this.books = await fetchJson(`${API}/books.json`);
            this.book = this.books.find(b => b.id === getQuery('b')) || null;
            if (!this.book) return;
            this.raw = await fetchJson(`${API}/${this.book.id}.json`);
            this.build();
            const n = parseInt(getQuery('n'), 10);
            this.index = n >= 1 && n <= this.raw.length ? n - 1 : 0;
        } catch (err) {
            console.error('Failed to load the benefits:', err);
            this.error = true;
        }
    }

    willUpdate(changed) {
        if (changed.has('lang') && this.raw) this.build();
    }

    build() {
        this.items = this.raw.map(x => ({ text: x.t, ref: x.r || '' }));
        this.sections = sectionsOf(this.raw, n => this.t('volume', { n: this.num(n) }));
    }

    updated(changed) {
        if (changed.has('index') && this.items) this.persist();
    }

    persist() {
        const n = this.index + 1;
        setQuery({ b: this.book.id, n });
        saveProgress('fawaid', {
            ar: `${this.book.title} · ${num(n, 'ar')}`,
            en: `${this.book.title} · ${n}`,
            fr: `${this.book.title} · ${n}`
        });
    }

    render() {
        const b = this.book;
        return html`
            <bb-app-bar app="fawaid" home-link=${b ? './' : '/'}
                        heading=${b ? b.title : this.t('title')}
                        subheading=${b ? b.author : ''}></bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.load())
                : !this.books ? loadingView(this.t.bind(this))
                : !b ? this.renderBooks()
                : !this.items ? loadingView(this.t.bind(this))
                : html`
                    <bb-reel key="fawaid"
                             share-title=${b.title}
                             .items=${this.items}
                             .index=${this.index}
                             .sections=${this.sections}
                             @reel-change=${e => (this.index = e.detail.index)}>
                    </bb-reel>`}
        `;
    }

    renderBooks() {
        return html`
            <main style="--accent:#993ea8">
                <p class="intro">${this.t('intro')}</p>
                <div class="grid">
                    ${this.books.map(b => html`
                        <a class="book card" href="?b=${b.id}">
                            <span class="mark">${icon('menu_book')}</span>
                            <span class="txt" dir="rtl" lang="ar">
                                <strong>${b.title}</strong>
                                <small>${b.author} · <span dir="auto">${this.tn('count', b.count)}</span></small>
                            </span>
                        </a>`)}
                </div>
            </main>`;
    }
}

customElements.get('fawaid-app') || customElements.define('fawaid-app', FawaidApp);
