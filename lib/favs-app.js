import { html, css } from './lit.js';
import { I18nElement } from './i18n.js';
import { base, loadingView, errorView } from './ui.js';
import './reel.js';
import { fetchJson } from './net.js';
import { setQuery, getQuery, saveProgress } from './store.js';

/**
 * A reel of entries copied from kalemtayeb.com (a member's «مفضلة», a section of «الحكم» or a series of
 * articles), as written by scripts/fetch_favs.py (and fetch_hekam.py, fetch_suwar.py, fetch_qulub.py):
 *   { title, source, entries: [{ title, ref, text, desc, source }] }.
 * One entry per screen: the verse, hadith or saying, then its explanation when there is one. Consecutive
 * entries with the same title form one section of the contents drawer.
 * The address is the section and the screen inside it, so it survives a new fetch that adds entries
 * elsewhere: ?t=أبو ذر الغفاري&n=3 (n is 1-based; a title used by two sections is «title 2» for the second).
 * A bare ?n= is the entry in the whole list (the older Patience links).
 *   makeFavsApp('sabr-app', { app: 'sabr', urls: ['/api/sabr/sabr.json', '/api/sabr/practice.json'] })
 * The first URL is required, the others are appended when they load.
 */

// Read, not recited: faster than the reel's default pace (explanation included).
const MS_BASE = 2500;
const MS_PER_WORD = 380;
// Plain text, no markup: counting the spaces is enough, and fast on 3,500 screens (countWords splits each one).
const words = text => (text.match(/\s+/g)?.length || 0) + 1;

export function makeFavsApp(tag, { app, urls }) {
    class FavsApp extends I18nElement {
        static properties = {
            items: { state: true },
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
                const [first, ...rest] = await Promise.all(urls.map((u, i) => i ? fetchJson(u).catch(() => null) : fetchJson(u)));
                this.raw = { ...first, entries: [...first.entries, ...rest.flatMap(r => r?.entries || [])] };
                this.build();
                this.index = this.readIndex();
            } catch (err) {
                console.error(`Failed to load ${urls[0]}:`, err);
                this.error = true;
            }
        }

        readIndex() {
            const n = parseInt(getQuery('n'), 10);
            const t = getQuery('t');
            if (t) {
                const s = this.sections.find(x => x.key === t) || this.sections.find(x => x.label === t);
                if (s) return n >= 1 && n <= s.count ? s.index + n - 1 : s.index;
            }
            return n >= 1 && n <= this.items.length ? n - 1 : 0;
        }

        build() {
            const entries = this.raw.entries;
            // The book's reference shows on the first screen of a section, not again on each of its screens.
            this.items = entries.map((e, i) => ({
                text: e.text,
                note: e.desc || undefined,
                title: e.title,
                ref: e.ref && !(entries[i - 1]?.title === e.title && entries[i - 1]?.ref === e.ref) ? e.ref : undefined,
                duration: MS_BASE + words(e.text) * MS_PER_WORD + (e.desc ? words(e.desc) * MS_PER_WORD : 0)
            }));
            this.sections = [];
            const seen = {};
            entries.forEach((e, i) => {
                if (e.title === entries[i - 1]?.title) return;
                seen[e.title] = (seen[e.title] || 0) + 1;
                this.sections.push({ index: i, label: e.title, key: seen[e.title] > 1 ? `${e.title} ${seen[e.title]}` : e.title });
            });
            this.sections.forEach((s, k) => (s.count = (this.sections[k + 1]?.index ?? entries.length) - s.index));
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
            // On load too: a link to the first screen is written and remembered without a swipe.
            if ((changed.has('index') || changed.has('items')) && this.items) {
                const s = this.sectionOf(this.index);
                setQuery({ t: s.key, n: this.index - s.index + 1 });
                saveProgress(app, `${this.raw.title} · ${s.label}`);
            }
        }

        render() {
            const section = this.items && this.sectionOf(this.index);
            return html`
                <bb-app-bar app=${app} subheading=${section ? section.label : ''}></bb-app-bar>
                ${this.error
                    ? errorView(this.t.bind(this), () => this.load())
                    : !this.items
                        ? loadingView(this.t.bind(this))
                        : html`
                            <bb-reel key=${app}
                                     share-title=${this.raw.title}
                                     .items=${this.items}
                                     .index=${this.index}
                                     .sections=${this.sections}
                                     @reel-change=${e => (this.index = e.detail.index)}>
                            </bb-reel>`}
            `;
        }
    }
    customElements.get(tag) || customElements.define(tag, FavsApp);
    return FavsApp;
}
