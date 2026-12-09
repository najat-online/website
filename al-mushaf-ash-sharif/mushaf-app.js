import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { displayName } from '../lib/verse-links.js';

/*
 * The Quran as a book (/al-mushaf-ash-sharif/): two facing pages of the Madani mushaf (604 pages, from
 * /api/quran/pages.json), the right-hand page first as in a printed mushaf; one page on narrow screens.
 * Turn with the arrows, a swipe or the keyboard; jump by surah, juz or page. ?page= is the bookmark.
 */
const API = '/api/quran';
const EDITION = 'ara-quranuthmanihaf';
const BISMILLAH = 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';
const LAST = 604;
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

export class MushafApp extends I18nElement {
    static properties = {
        page: { state: true },
        content: { state: true },
        wide: { state: true },
        drawer: { state: true },
        tab: { state: true },
        error: { state: true },
        turn: { state: true }
    };

    static strings = {
        en: { surahs: 'Surahs', juz: 'Juz', page: 'Page', go: 'Go', prev: 'Previous', next: 'Next', index: 'Contents', juzN: 'Juz {n}', open: 'Open with translation', of: 'of {n}' },
        ar: { surahs: 'السور', juz: 'الأجزاء', page: 'صفحة', go: 'اذهب', prev: 'السابقة', next: 'التالية', index: 'الفهرس', juzN: 'الجزء {n}', open: 'افتح مع الترجمة', of: 'من {n}' },
        fr: { surahs: 'Sourates', juz: 'Juz', page: 'Page', go: 'Aller', prev: 'Précédente', next: 'Suivante', index: 'Sommaire', juzN: 'Juz {n}', open: 'Ouvrir avec la traduction', of: 'sur {n}' }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --paper: #fbf6e9; --ink: #1d1a14; --frame: #b98f3e; --frame-soft: #e8d6ac; }
        :host-context([data-theme="dark"]) { --paper: #1f1d18; --ink: #ece4d0; --frame: #a8823c; --frame-soft: #3a3324; }
        :host-context([data-theme="sepia"]) { --paper: #f4e8cc; --frame-soft: #e2cc9c; }
        main { max-width: 1180px; margin: 0 auto; padding: 14px var(--bb-gutter) 40px; display: grid; gap: 12px; }
        .bar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: center; }
        .bar .where { display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 999px; background: var(--bb-surface);
            font-weight: 600; color: var(--bb-text); font-size: .9rem; }
        .bar .where small { color: var(--bb-muted); font-weight: 500; }
        .book { display: grid; grid-template-columns: 1fr; gap: 0; direction: rtl; touch-action: pan-y; perspective: 1600px; }
        .book.two { grid-template-columns: 1fr 1fr; box-shadow: var(--bb-shadow-lg); border-radius: 10px; }
        .sheet { background: var(--paper); color: var(--ink); padding: 16px 14px 12px; position: relative; min-height: min(78vh, 820px);
            background-image: radial-gradient(ellipse at 50% 40%, transparent 55%, color-mix(in srgb, var(--frame-soft) 45%, transparent));
            display: flex; flex-direction: column; border: 1px solid var(--frame-soft); border-radius: 10px; }
        .two .sheet:first-child { border-radius: 0 10px 10px 0; box-shadow: inset 14px 0 18px -14px rgba(0,0,0,.35); }
        .two .sheet:last-child { border-radius: 10px 0 0 10px; box-shadow: inset -14px 0 18px -14px rgba(0,0,0,.35); }
        /* Two gold rules with a soft band between them, as in a printed mushaf. */
        .frame { flex: 1; position: relative; border: 1.5px solid var(--frame); border-radius: 8px; padding: 10px;
            box-shadow: inset 0 0 0 5px var(--frame-soft), inset 0 0 0 6.5px var(--frame); }
        .inner { height: 100%; padding: 10px 12px 6px; display: flex; flex-direction: column; gap: 6px; }
        .frame::before, .frame::after { content: '۞'; position: absolute; top: -.62em; color: var(--frame); background: var(--paper);
            padding: 0 4px; font-size: 1rem; line-height: 1; }
        .frame::before { inset-inline-start: 18px; }
        .frame::after { inset-inline-end: 18px; }
        .head { display: flex; justify-content: space-between; font-size: .8rem; color: var(--frame); font-family: var(--bb-font-ar); }
        /* The text block sits in the middle of the page: full pages fill it, short ones do not leave a gap below. */
        .text { flex: 1; display: flex; flex-direction: column; justify-content: center; font-family: var(--bb-font-quran);
            font-size: clamp(1.15rem, 1rem + .9vw, 1.6rem); line-height: 2.25; }
        .flow { text-align: justify; text-align-last: center; }
        /* The first two pages: the text in a medallion, larger, as printed. */
        .opening .flow { margin: auto; max-width: 30em; padding: 18px 16px; border: 1.5px solid var(--frame); border-radius: 40% / 18%;
            box-shadow: inset 0 0 0 5px var(--frame-soft), inset 0 0 0 6.5px var(--frame); line-height: 2.5; }
        .opening .surah { margin-inline: 7%; }
        .two .text { font-size: clamp(1.05rem, .7rem + .9vw, 1.45rem); }
        .mark { color: var(--frame); font-size: .9em; white-space: nowrap; }
        .surah { margin: 8px 0 4px; padding: 4px 10px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px;
            border: 1.5px solid var(--frame); border-radius: 999px; box-shadow: inset 0 0 0 3px var(--frame-soft);
            background: linear-gradient(90deg, var(--frame-soft), transparent 28%, transparent 72%, var(--frame-soft)); text-align-last: auto; }
        .surah b { font-family: var(--bb-font-quran); font-weight: 400; font-size: 1.15em; white-space: nowrap; }
        .surah small { font-family: var(--bb-font-ar); font-size: .5em; line-height: 1.4; color: var(--frame); }
        .surah small:last-child { text-align: end; }
        .bism { text-align: center; text-align-last: center; display: block; }
        .num { align-self: center; min-width: 2.4em; padding: 1px 8px; border: 1px solid var(--frame); border-radius: 999px;
            text-align: center; font-size: .82rem; color: var(--frame); font-family: var(--bb-font-ar); margin-top: 4px; }
        /* Tap the outer edge of a page to turn it. */
        .edge { position: absolute; inset-block: 0; width: 14%; z-index: 1; border: 0; background: none; cursor: pointer; }
        .edge:hover { background: linear-gradient(var(--edge-dir, 90deg), transparent, color-mix(in srgb, var(--frame) 12%, transparent)); }
        .edge.left { left: 0; --edge-dir: 270deg; }
        .edge.right { right: 0; }
        .sheet.flip { animation: turn .35s var(--bb-ease); }
        .sheet.flip.back { animation-name: turn-back; }
        @keyframes turn { from { transform: rotateY(-12deg); opacity: .4; } }
        @keyframes turn-back { from { transform: rotateY(12deg); opacity: .4; } }
        .nav { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 10px; max-width: 560px; width: 100%; margin: 0 auto; }
        .nav .btn { min-height: 42px; }
        .nav .btn > .icon { display: inline-block; }  /* the arrows say which way the page turns */
        .nav .btn:first-child { justify-self: start; }
        .nav .btn:last-child { justify-self: end; }
        .nav .pg { display: grid; justify-items: center; gap: 2px; }
        .nav input { width: 84px; text-align: center; min-height: 40px; border-radius: 999px; border: 1.5px solid var(--frame);
            background: var(--paper); color: var(--ink); font-weight: 700; font-size: 1rem; }
        .nav .pg small { color: var(--bb-muted); font-size: .78rem; }
        .progress { height: 4px; border-radius: 999px; background: var(--bb-surface); max-width: 560px; width: 100%; margin: 0 auto; overflow: hidden; direction: rtl; }
        .progress i { display: block; height: 100%; background: var(--frame); border-radius: inherit; transition: width .3s var(--bb-ease); }
        .scrim { position: fixed; inset: 0; background: rgba(0,0,0,.3); z-index: 60; }
        .drawer { position: fixed; z-index: 61; inset-block: 0; inset-inline-start: 0; width: min(360px, 90vw); background: var(--bb-elevated);
            display: flex; flex-direction: column; box-shadow: var(--bb-shadow-lg); }
        .drawer header { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-bottom: 1px solid var(--bb-border); }
        .drawer header .seg { flex: 1; }
        .drawer ol { list-style: none; overflow-y: auto; padding: 6px; }
        .drawer li button { width: 100%; display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: 10px; text-align: start; }
        .drawer li button:hover, .drawer li button[aria-current="true"] { background: var(--bb-surface); }
        .drawer li small { color: var(--bb-muted); min-width: 2.2em; }
        .drawer li .ar { margin-inline-start: auto; font-family: var(--bb-font-quran); }
    `];

    constructor() {
        super();
        const p = parseInt(getQuery('page'), 10);
        this.page = p >= 1 && p <= LAST ? p : store.get('mushaf.page', 1);
        this.wide = matchMedia('(min-width: 900px)').matches;
        this.content = null;
        this.drawer = false;
        this.tab = 'surah';
        this.error = false;
        this.turn = '';
        this._mq = matchMedia('(min-width: 900px)');
        this._onMq = e => { this.wide = e.matches; this.loadSpread(); };
        this._onKey = e => {
            if (e.target.closest?.('input')) return;
            // In the book, the next page is on the left.
            if (e.key === 'ArrowLeft') this.step(1);
            else if (e.key === 'ArrowRight') this.step(-1);
        };
    }

    connectedCallback() {
        super.connectedCallback();
        this._mq.addEventListener('change', this._onMq);
        addEventListener('keydown', this._onKey);
        this.load();
    }

    disconnectedCallback() {
        this._mq.removeEventListener('change', this._onMq);
        removeEventListener('keydown', this._onKey);
        super.disconnectedCallback();
    }

    async load() {
        this.error = false;
        try {
            const [pages, meta] = await Promise.all([fetchJson(`${API}/pages.json`), fetchJson(`${API}/surahs.json`)]);
            this.pages = pages.pages;
            this.juz = pages.juz;
            this.surahs = meta.surahs;
            await this.loadSpread();
        } catch (err) {
            console.error('Failed to load the mushaf:', err);
            this.error = true;
        }
    }

    /** The pages shown: an odd page on the right with the next on the left (one page on phones). */
    get shown() {
        if (!this.wide) return [this.page];
        const right = this.page % 2 ? this.page : this.page - 1;
        return right + 1 <= LAST ? [right, right + 1] : [right];
    }

    async pageContent(n) {
        const [sc, sv, ec, ev] = this.pages[n - 1];
        const chapters = await Promise.all(Array.from({ length: ec - sc + 1 }, (_, i) => fetchJson(`${API}/editions/${EDITION}/${sc + i}.json`)));
        const verses = [];
        chapters.forEach((d, i) => {
            const c = sc + i;
            for (const v of d.chapter) if (!((c === sc && v.verse < sv) || (c === ec && v.verse > ev))) verses.push({ c, v: v.verse, text: v.text });
        });
        return { n, verses };
    }

    async loadSpread() {
        if (!this.pages) return;
        const want = this.shown.join(',');
        this._want = want;
        const content = await Promise.all(this.shown.map(n => this.pageContent(n)));
        if (this._want !== want) return;
        this.content = content;
        setQuery({ page: this.page === 1 ? null : this.page });
        store.set('mushaf.page', this.page);
        const s = this.surahs[content[0].verses[0].c - 1];
        saveProgress('mushaf', { ar: `صفحة ${ar(this.page)} · ${displayName(s.ar)}`, en: `Page ${this.page} · ${s.name}`, fr: `Page ${this.page} · ${s.name}` });
    }

    goTo(page, dir = '') {
        const p = Math.min(LAST, Math.max(1, page));
        if (p === this.page && this.content) return;
        this.turn = dir;
        this.page = p;
        this.drawer = false;
        this.loadSpread();
    }

    step(d) {
        const span = this.shown.length;
        const base = d > 0 ? this.shown[this.shown.length - 1] : this.shown[0];
        this.goTo(d > 0 ? base + 1 : base - span, d > 0 ? 'fwd' : 'back');
    }

    _touchStart(e) {
        this._x = e.touches[0].clientX;
        this._y = e.touches[0].clientY;
    }

    _touchEnd(e) {
        const dx = e.changedTouches[0].clientX - this._x, dy = e.changedTouches[0].clientY - this._y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) this.step(dx > 0 ? 1 : -1);   // a swipe to the right turns forward, as in an Arabic book
    }

    // pages.json gives each juz as [number, first page].
    juzOf(page) {
        let j = 1;
        for (const [n, start] of this.juz || []) if (start <= page) j = n;
        return j;
    }

    renderPage(pg, k) {
        const first = pg.verses[0];
        const surah = this.surahs[first.c - 1];
        const parts = [];
        for (const v of pg.verses) {
            if (v.v === 1) {
                const su = this.surahs[v.c - 1];
                parts.push(html`<div class="surah"><small>${su.place === 'madinah' ? 'مدنية' : 'مكية'}</small><b>سورة ${displayName(su.ar)}</b><small>آياتها ${ar(su.verses)}</small></div>`);
                if (v.c !== 1 && v.c !== 9) parts.push(html`<span class="bism">${BISMILLAH}</span>`);
            }
            const text = v.c !== 1 && v.v === 1 && v.text.startsWith(BISMILLAH) ? v.text.slice(BISMILLAH.length).trim() : v.text;
            parts.push(html`${text} <span class="mark">﴿${ar(v.v)}﴾</span> `);
        }
        return html`
            <article class="sheet ${pg.n <= 2 ? 'opening' : ''} ${this.turn ? `flip ${this.turn === 'back' ? 'back' : ''}` : ''}" lang="ar" dir="rtl" key=${`${pg.n}-${k}`}>
                ${this.edge(pg.n)}
                <div class="frame"><div class="inner">
                    <div class="head"><span>سورة ${displayName(surah.ar)}</span><span>الجزء ${ar(this.juzOf(pg.n))}</span></div>
                    <div class="text"><div class="flow">${parts}</div></div>
                    <div class="num">${ar(pg.n)}</div>
                </div></div>
            </article>`;
    }

    /** The outer edge of a page turns it: the left edge forward (the next page is on the left), the right edge back. */
    edge(n) {
        const shown = this.shown, one = shown.length === 1;
        const fwd = n < LAST && (one || n === shown.at(-1)), back = n > 1 && (one || n === shown[0]);
        return html`${fwd ? html`<button class="edge left" tabindex="-1" aria-hidden="true" @click=${() => this.step(1)}></button>` : ''}
            ${back ? html`<button class="edge right" tabindex="-1" aria-hidden="true" @click=${() => this.step(-1)}></button>` : ''}`;
    }

    renderDrawer() {
        const current = this.content?.[0].verses[0].c;
        return html`
            <div class="scrim" @click=${() => (this.drawer = false)}></div>
            <aside class="drawer" role="dialog" aria-label=${this.t('index')}>
                <header>
                    <div class="seg" role="group">
                        <button aria-pressed=${this.tab === 'surah'} @click=${() => (this.tab = 'surah')}>${this.t('surahs')}</button>
                        <button aria-pressed=${this.tab === 'juz'} @click=${() => (this.tab = 'juz')}>${this.t('juz')}</button>
                    </div>
                    <button class="icon-btn" @click=${() => (this.drawer = false)} aria-label=${this.t('close')}>${icon('close')}</button>
                </header>
                <ol>
                    ${this.tab === 'surah'
                        ? this.surahs.map(s => html`<li><button aria-current=${s.n === current} @click=${() => this.goTo(s.page)}>
                            <small>${this.num(s.n)}</small><span>${s.name}</span><span class="ar">${displayName(s.ar)}</span></button></li>`)
                        : Array.from({ length: 30 }, (_, i) => {
                            const page = this.juz?.[i]?.[1] || 1;
                            return html`<li><button @click=${() => this.goTo(page)}><small>${this.num(i + 1)}</small><span>${this.t('juzN', { n: this.num(i + 1) })}</span>
                                <span class="ar">${this.t('page')} ${this.num(page)}</span></button></li>`;
                        })}
                </ol>
            </aside>`;
    }

    render() {
        const shown = this.content;
        const s = shown && this.surahs[shown[0].verses[0].c - 1];
        return html`
            <bb-app-bar app="mushaf"></bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.load()) : !shown ? loadingView(this.t.bind(this)) : html`
                <main>
                    <div class="bar">
                        <button class="btn ghost" @click=${() => (this.drawer = true)}>${icon('toc')}${this.t('index')}</button>
                        <span class="where">${this.lang === 'ar' ? `سورة ${displayName(s.ar)}` : s.name}<small>· ${this.t('juzN', { n: this.num(this.juzOf(this.shown[0])) })}</small></span>
                        <a class="icon-btn" href=${`/al-quran-al-karim/?chapter=${shown[0].verses[0].c}&verse=${shown[0].verses[0].v}&mode=translation`} title=${this.t('open')} aria-label=${this.t('open')}>${icon('translate')}</a>
                    </div>
                    <div class="book ${shown.length > 1 ? 'two' : ''}" @touchstart=${this._touchStart} @touchend=${this._touchEnd}>
                        ${shown.map((pg, k) => this.renderPage(pg, k))}
                    </div>
                    <div class="progress" role="progressbar" aria-valuemin="1" aria-valuemax=${LAST} aria-valuenow=${this.page}><i style="width:${(this.shown.at(-1) / LAST) * 100}%"></i></div>
                    <nav class="nav" dir="ltr">
                        <button class="btn ghost" @click=${() => this.step(1)} ?disabled=${this.shown.at(-1) >= LAST} aria-label=${this.t('next')}>${icon('chevron_left')}${this.t('next')}</button>
                        <span class="pg">
                            <input type="number" min="1" max=${LAST} .value=${String(this.page)} aria-label=${this.t('page')}
                                   @change=${e => this.goTo(parseInt(e.target.value, 10) || 1)}>
                            <small>${this.t('of', { n: this.num(LAST) })}</small>
                        </span>
                        <button class="btn ghost" @click=${() => this.step(-1)} ?disabled=${this.shown[0] <= 1} aria-label=${this.t('prev')}>${this.t('prev')}${icon('chevron_right')}</button>
                    </nav>
                </main>`}
            ${this.drawer ? this.renderDrawer() : ''}`;
    }

    updated(changed) {
        if (changed.has('content') && this.turn) setTimeout(() => (this.turn = ''), 400);
    }
}

customElements.get('mushaf-app') || customElements.define('mushaf-app', MushafApp);
