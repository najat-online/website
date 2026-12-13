import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, jumpTo, loadingView, errorView, pinnedRow, SectionSpy } from '../lib/ui.js';
import { coverControls } from '../lib/cover.js';
import '../lib/reel.js';
import { fetchJson } from '../lib/net.js';
import { ALIAS } from '../lib/hadith-modal.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';
import { GROUPS, META, FAQ } from './hadith-meta.js';

const API = '/api/hadith/editions';
// Lower case without accents or Arabic diacritics, for the book search.
// The collections page groups them as falah.io/en/hadith does: the six books, then the earlier and shorter ones.
const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ٰٟ]/g, '').trim();

export class HadithApp extends I18nElement {
    static properties = {
        collections: { state: true },
        cid: { state: true },
        book: { state: true },
        index: { state: true },
        items: { state: true },
        filter: { state: true },
        query: { state: true },
        error: { state: true }
    };

    static strings = {
        en: {
            title: 'Hadith',
            hadiths: '{n} hadiths', books_: '{n} books', book: 'Book {n}', searchBook: 'Search a book',
            intro: 'Words of the Prophet ﷺ, one at a time. Hold to pause, swipe to move on.',
            trNote: 'No French edition for this collection.',
            sacred: 'The noble hadith', lead: 'The sayings and practice of the Prophet ﷺ, in Arabic with English and French translations, and the grades given by scholars where recorded.',
            counter: '{h} across {c}', searchAll: 'Search a collection, a book of hadith or a subject',
            read: 'Read this collection', died: 'd. {ah} AH / {ce} CE', noResult: 'Nothing found.',
            faq: 'About the hadith collections', inBook: 'Book {n}', collections: '{n} collections'
        },
        ar: {
            title: 'الحديث النبوي',
            hadiths: { one: 'حديث واحد', two: 'حديثان', few: '{n} أحاديث', many: '{n} حديثاً' }, books_: { one: 'كتاب واحد', two: 'كتابان', few: '{n} كتب', many: '{n} كتاباً' }, book: 'الكتاب {n}', searchBook: 'ابحث عن كتاب',
            intro: 'من كلام النبي ﷺ، حديثاً بعد حديث. اضغط مطولاً للإيقاف واسحب للتنقل.',
            trNote: 'لا توجد ترجمة فرنسية لهذا الكتاب.',
            sacred: 'الحديث الشريف', lead: 'أقوال النبي ﷺ وأفعاله، بالعربية مع الترجمة الإنجليزية والفرنسية، ودرجة الحديث عند العلماء حيث وُجدت.',
            counter: '{h} في {c}', searchAll: 'ابحث عن كتاب أو باب أو موضوع',
            read: 'اقرأ هذا الكتاب', died: 'ت {ah} هـ / {ce} م', noResult: 'لا نتائج.',
            faq: 'عن كتب الحديث', inBook: 'الكتاب {n}',
            collections: { one: 'كتاب واحد', two: 'كتابين', few: '{n} كتب', many: '{n} كتاباً' }
        },
        fr: {
            title: 'Hadith',
            hadiths: '{n} hadiths', books_: '{n} livres', book: 'Livre {n}', searchBook: 'Chercher un livre',
            intro: 'Les paroles du Prophète ﷺ, une à la fois. Maintenez pour pause, glissez pour avancer.',
            trNote: 'Pas d’édition française pour ce recueil.',
            sacred: 'Le noble hadith', lead: 'Les paroles et la pratique du Prophète ﷺ, en arabe avec les traductions anglaise et française, et les degrés donnés par les savants quand ils existent.',
            counter: '{h} dans {c}', searchAll: 'Chercher un recueil, un livre de hadith ou un sujet',
            read: 'Lire ce recueil', died: 'm. {ah} H / {ce}', noResult: 'Aucun résultat.',
            faq: 'À propos des recueils de hadith', inBook: 'Livre {n}', collections: '{n} recueils'
        }
    };

    static styles = [base, pinnedRow, coverControls, css`
        :host { display: block; min-height: 100vh; --c: #763ea8; }
        main { max-width: var(--bb-page-wide); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; }
        h2 { font-size: var(--bb-h2, 1.05rem); margin-bottom: 12px; }
        .head { display: grid; gap: 6px; text-align: center; }
        .head h1 { font-size: var(--bb-h1-sm, 1.5rem); }
        .books { list-style: none; display: grid; gap: 8px; }
        .books a {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 12px 16px;
            transition: border-color .2s;
        }
        .books a:hover { border-color: #763ea8; }
        .books .n {
            min-width: 36px; height: 36px; border-radius: var(--bb-radius-sm); display: grid; place-items: center;
            background: var(--bb-surface-2); font-weight: 700; font-size: .85rem;
        }
        .books .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; }
        .books small { color: var(--bb-muted); }
        .note { text-align: center; font-size: .8rem; color: var(--bb-muted); padding: 6px var(--bb-gutter) 0; }

        .hero { display: grid; gap: 10px; justify-items: center; text-align: center; padding-top: 10px; }
        .hero h1 { font-size: var(--bb-h1, 1.9rem); line-height: 1.2; }
        .hero .sacred { font-family: var(--bb-font-quran); font-size: 1.5rem; color: #763ea8; }
        .hero p { color: var(--bb-muted); line-height: 1.7; max-width: 36em; }
        .counter { font-weight: 700; color: #763ea8; font-variant-numeric: tabular-nums; }
        .group { display: grid; gap: 12px; scroll-margin-top: calc(var(--bb-bar-h) + 62px); }
        .group header { display: grid; gap: 4px; }
        .group header h2 { margin: 0; font-size: var(--bb-h2, 1.05rem); }
        .group header small { color: #763ea8; font-weight: 600; }
        .group header p { color: var(--bb-muted); line-height: 1.7; }
        .colls { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 12px; }
        .coll { display: grid; gap: 8px; padding: 16px; transition: border-color .2s, transform .2s; color: inherit; text-decoration: none; }
        .coll:hover { border-color: #763ea8; transform: translateY(-1px); }
        .coll .top { display: flex; align-items: center; gap: 12px; }
        .coll .mark { width: 44px; height: 44px; border-radius: var(--bb-radius); display: grid; place-items: center; flex: none;
            background: color-mix(in srgb, #763ea8 14%, transparent); color: #763ea8; }
        .coll .names { display: grid; min-width: 0; }
        .coll .names .ar { font-family: var(--bb-font-ar); font-size: 1.1rem; }
        .coll .by { color: var(--bb-muted); font-size: .9rem; line-height: 1.5; }
        .coll .about { font-size: .92rem; line-height: 1.7; }
        .coll .stats { display: flex; flex-wrap: wrap; gap: 6px; }
        .coll .stats span { font-size: .78rem; padding: 2px 10px; border-radius: 999px; background: var(--bb-surface-2); color: var(--bb-muted); font-variant-numeric: tabular-nums; }
        .coll .go { display: flex; align-items: center; gap: 4px; color: color-mix(in srgb, #763ea8, var(--bb-text) var(--bb-ink-mix, 0%)); font-weight: 600; font-size: .9rem; }
        .results { list-style: none; display: grid; gap: 8px; }
        .results a { display: flex; align-items: center; gap: 12px; padding: 12px 16px; color: inherit; text-decoration: none; }
        .results .txt { flex: 1; min-width: 0; display: grid; }
        .results small { color: var(--bb-muted); }
        .faq { display: grid; gap: 8px; }
        .faq details { padding: 14px 16px; }
        .faq summary { cursor: pointer; font-weight: 600; }
        .faq p { margin-top: 8px; color: var(--bb-muted); line-height: 1.8; }
        .head .by { color: var(--bb-muted); }
        .head .about { line-height: 1.7; max-width: 36em; justify-self: center; }
    `];

    constructor() {
        super();
        this.spy = new SectionSpy(this, 'section.group');
        this.collections = null;
        this.items = null;
        this.filter = '';
        this.query = '';
        this.error = false;
        this.cid = getQuery('c') || '';
        this.book = getQuery('b') ?? '';
        this.index = Math.max((parseInt(getQuery('n'), 10) || 1) - 1, 0);
        // ?h= is a hadith by its usual number (as cited in books); Muslim's go by its Arabic numbering.
        this.h = parseInt(getQuery('h'), 10) || 0;
    }

    connectedCallback() {
        super.connectedCallback();
        this.load();
    }

    get collection() {
        return this.collections?.find(c => c.id === this.cid);
    }

    // A book is [number, English title, first hadith, last hadith, Arabic title, French title].
    bookTitle(s) {
        return (this.lang === 'ar' && s[4]) || (this.lang === 'fr' && s[5]) || s[1];
    }

    get section() {
        return this.collection?.sections.find(s => String(s[0]) === String(this.book));
    }

    /** Languages this collection offers (not every book has a French edition). */
    get langs() {
        return this.collection?.fr ? ['ar', 'en', 'fr'] : ['ar', 'en'];
    }

    /** Translations to fetch for the texts the reader chose to see. */
    get wanted() {
        return this.shown(this.langs).filter(l => l !== 'ar');
    }

    get reading() {
        const c = this.collection;
        return c && (c.whole || this.section);
    }

    async load() {
        this.error = false;
        try {
            this.collections = await fetchJson('/api/hadith/collections.json');
            const c = this.collection;
            if (this.h && c && !c.whole) {
                // Some books' ranges overlap (al-Tirmidhi, Ibn Majah): take the narrowest that holds h.
                const [lo, hi] = c.arabic ? [1, 2] : [2, 3];
                const s = (c.arabic || c.sections).filter(x => x[lo] <= this.h && this.h <= x[hi]).sort((x, y) => (x[hi] - x[lo]) - (y[hi] - y[lo]))[0];
                if (s) this.book = String(s[0]);
            }
            if (this.reading) await this.loadHadiths();
            // #six, #more, #faq open at that part of the library.
            const id = location.hash.slice(1);
            if (id && !this.reading) { await this.updateComplete; this.renderRoot.getElementById(id)?.scrollIntoView({ block: 'start' }); }
        } catch (err) {
            console.error('Failed to load hadith:', err);
            this.error = true;
        }
    }

    async loadHadiths() {
        const c = this.collection;
        const path = c.whole ? '' : `/sections/${this.book}`;
        const wanted = this.wanted;
        const want = `${c.id}|${this.book}|${wanted}|${this.lang}`;
        if (this._loaded === want) return;
        this._loaded = want;
        const code = { en: 'eng', fr: 'fra' };
        const [ar, ...trs] = await Promise.all([
            fetchJson(`${API}/ara-${c.id}${path}.json`),
            ...wanted.map(l => fetchJson(`${API}/${code[l]}-${c.id}${path}.json`).catch(() => null))
        ]);
        if (this._loaded !== want) return;
        const byLang = wanted.map((l, k) => [l, new Map((trs[k]?.hadiths || []).map(h => [h.hadithnumber, h]))]);
        const name = pick(c.name, this.lang);
        this.raw = ar.hadiths
            .filter(h => h.text?.trim())
            .map(h => {
                const subs = {};
                let grade = h.grades?.[0];
                for (const [l, map] of byLang) {
                    const t = map.get(h.hadithnumber);
                    if (t?.text?.trim()) subs[l] = t.text.trim();
                    grade = grade || t?.grades?.[0];
                }
                return {
                    n: h.hadithnumber,
                    a: h.arabicnumber,
                    text: h.text.trim(),
                    subs,
                    ref: `${name} ${this.digitsIn(c.arabic && h.arabicnumber ? h.arabicnumber : h.hadithnumber)}${grade ? ` · ${grade.grade}${grade.name ? ` (${grade.name})` : ''}` : ''}`
                };
            });
        this.items = this.raw;
        if (this.h) {
            const alias = ALIAS[`${c.id}:${this.h}`];
            const k = this.items.findIndex(x => alias ? x.n === alias : Math.floor(Number(c.arabic ? x.a : x.n)) === this.h);
            if (k >= 0) this.index = k;
            this.h = 0;
        }
        if (this.index >= this.items.length) this.index = 0;
        this.persist();
    }

    willUpdate(changed) {
        const switched = (changed.has('lang') && changed.get('lang')) || (changed.has('content') && changed.get('content'));
        if (switched && this.reading && this.collections) {
            this.loadHadiths().catch(() => (this.error = true));
        }
    }

    persist() {
        const c = this.collection;
        if (!c || !this.items) return;
        setQuery({ c: c.id, b: c.whole ? null : this.book, n: this.index + 1, h: null });
        const h = this.items[this.index];
        saveProgress('hadith', {
            ar: `${c.name.ar} · ${(c.arabic && h?.a) || (h?.n ?? '')}`,
            en: `${c.name.en} · ${(c.arabic && h?.a) || (h?.n ?? '')}`,
            fr: `${c.name.fr} · ${(c.arabic && h?.a) || (h?.n ?? '')}`
        });
    }

    render() {
        const c = this.collection;
        const s = this.section;
        const back = c && !c.whole && s ? `?c=${c.id}` : c ? './' : '/';
        return html`
            <bb-app-bar app="hadith" home-link=${back} langs=${this.reading ? this.langs.join(',') : 'ar,en,fr'}
                        heading=${c ? pick(c.name, this.lang) : this.t('title')}
                        subheading=${s ? `${this.t('book', { n: this.num(s[0]) })} · ${this.bookTitle(s)}` : ''}></bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.load())
                : !this.collections ? loadingView(this.t.bind(this))
                : !c ? this.renderIndex()
                : !this.reading ? this.renderBooks(c)
                : !this.items ? loadingView(this.t.bind(this))
                : this.renderReel(c)}
        `;
    }

    died(m) {
        return m?.died ? this.t('died', { ah: this.num(m.died[0]), ce: this.num(m.died[1]) }) : '';
    }

    card(c) {
        const m = META[c.id] || {};
        return html`
            <a class="coll card" href="?c=${c.id}">
                <span class="top">
                    <span class="mark">${icon(c.whole ? 'format_quote' : 'library_books')}</span>
                    <span class="names">
                        <strong>${pick(c.name, this.lang)}</strong>
                        ${this.lang === 'ar' ? '' : html`<span class="ar" lang="ar">${c.name.ar}</span>`}
                    </span>
                </span>
                ${m.author ? html`<span class="by">${pick(m.author, this.lang)}${m.died ? html` · ${this.died(m)}` : ''}</span>` : ''}
                ${m.about ? html`<span class="about">${pick(m.about, this.lang)}</span>` : ''}
                <span class="stats">
                    <span>${this.tn('hadiths', c.count ?? c.total)}</span>
                    ${c.whole ? '' : html`<span>${this.tn('books_', c.sections.length)}</span>`}
                </span>
                <span class="go">${this.t('read')}${icon('chevron_right', 'flip')}</span>
            </a>`;
    }

    /** Collections and books whose names (in any language) or compiler match the search. */
    search(q) {
        const cols = this.collections.filter(c => [...Object.values(c.name), ...Object.values(META[c.id]?.author || {})].some(x => fold(x).includes(q)));
        const books = [];
        for (const c of this.collections) {
            for (const s of c.sections) {
                if ([s[1], s[4], s[5]].some(x => x && fold(x).includes(q))) books.push([c, s]);
            }
        }
        return { cols, books: books.slice(0, 80) };
    }

    renderIndex() {
        const byId = new Map(this.collections.map(c => [c.id, c]));
        const hadiths = this.collections.reduce((n, c) => n + (c.count ?? c.total), 0);
        const q = fold(this.query);
        const found = q.length > 1 ? this.search(q) : null;
        return html`
            <main>
                <bb-cover key="hadith" tone="violet" glyph="format_quote"
                          heading=${this.t('title')} kicker=${this.lang === 'ar' ? '' : 'الحديث الشريف'} hint=${this.t('lead')}>
                    <span class="chip">${icon('library_books')}${this.t('counter', { h: this.tn('hadiths', hadiths), c: this.tn('collections', this.collections.length) })}</span>
                    <label slot="peek" class="search">${icon('search')}
                        <input type="search" placeholder=${this.t('searchAll')} .value=${this.query} @input=${e => (this.query = e.target.value)} />
                    </label>
                </bb-cover>
                ${found ? this.renderResults(found) : html`
                    <nav class="toc pinned">
                        ${[...GROUPS.map(g => [g.id, g.id === 'six' ? 'library_books' : 'menu_book', pick(g.title, this.lang)]), ['faq', 'help', this.t('faq')]].map(([id, icn, title]) => html`
                            <button class="chip ${this.spy.active === id ? 'on' : ''}" @click=${() => jumpTo(this.renderRoot, id)}>${icon(icn)}${title}</button>`)}
                    </nav>
                    ${GROUPS.map(g => html`
                        <section class="group" id=${g.id}>
                            <header><h2>${pick(g.title, this.lang)}</h2><small>${pick(g.sub, this.lang)}</small><p>${pick(g.intro, this.lang)}</p></header>
                            <div class="colls">${g.ids.map(id => byId.get(id)).filter(Boolean).map(c => this.card(c))}</div>
                        </section>`)}
                    <section class="group" id="faq">
                        <header><h2>${this.t('faq')}</h2></header>
                        <div class="faq">${FAQ.map(f => html`<details class="card"><summary>${pick(f.q, this.lang)}</summary><p>${pick(f.a, this.lang)}</p></details>`)}</div>
                    </section>
                    <p class="intro">${this.t('intro')}</p>`}
            </main>`;
    }

    renderResults({ cols, books }) {
        if (!cols.length && !books.length) return html`<p class="intro">${this.t('noResult')}</p>`;
        return html`
            ${cols.length ? html`<div class="colls">${cols.map(c => this.card(c))}</div>` : ''}
            ${books.length ? html`<ol class="results">${books.map(([c, s]) => html`
                <li><a class="card" href="?c=${c.id}&b=${s[0]}">
                    <span class="txt"><strong dir="auto">${this.bookTitle(s)}</strong>
                        <small>${pick(c.name, this.lang)} · ${this.t('inBook', { n: this.num(s[0]) })} · ${this.num(s[2])}–${this.num(s[3])}</small></span>
                    ${icon('chevron_right', 'flip')}
                </a></li>`)}</ol>` : ''}`;
    }

    renderBooks(c) {
        const q = fold(this.filter);
        const list = c.sections.filter(s => !q || [s[1], s[4], s[5]].some(t => t && fold(t).includes(q)) || String(s[0]) === q);
        return html`
            <main>
                <div class="head">
                    <h1>${pick(c.name, this.lang)}</h1>
                    ${META[c.id] ? html`<span class="by">${pick(META[c.id].author, this.lang)} · ${this.died(META[c.id])}</span>
                        <p class="about">${pick(META[c.id].about, this.lang)}</p>` : ''}
                    <p class="intro">${this.tn('hadiths', c.count ?? c.total)} · ${this.tn('books_', c.sections.length)}</p>
                </div>
                <label class="search">${icon('search')}
                    <input type="search" placeholder=${this.t('searchBook')} .value=${this.filter} @input=${e => (this.filter = e.target.value)} />
                </label>
                <ol class="books">
                    ${list.map(s => html`
                        <li><a class="card" href="?c=${c.id}&b=${s[0]}">
                            <span class="n">${this.num(s[0])}</span>
                            <span class="txt"><strong dir="auto">${this.bookTitle(s)}</strong><small>${this.num(s[2])} – ${this.num(s[3])}</small></span>
                            ${icon('chevron_right', 'flip')}
                        </a></li>`)}
                </ol>
            </main>`;
    }

    renderReel(c) {
        return html`
            ${this.content.includes('fr') && !c.fr ? html`<p class="note">${this.t('trNote')}</p>` : ''}
            <bb-reel key="hadith"
                     share-title=${pick(c.name, this.lang)}
                     .langs=${this.langs}
                     .items=${this.items}
                     .index=${this.index}
                     @reel-change=${e => { this.index = e.detail.index; this.persist(); }}>
            </bb-reel>`;
    }
}

customElements.get('hadith-app') || customElements.define('hadith-app', HadithApp);
