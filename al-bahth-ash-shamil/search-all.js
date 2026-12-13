import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { getQuery, setQuery } from '../lib/store.js';
import { fetchJson } from '../lib/net.js';
import { APPS, isShown } from '../lib/apps.js';

// <search-all>: one search over the site — the pages (lib/apps.js), the names of Allah, the Quran (api/quran/search-*.json,
// in the language of the query), Hisn al-Muslim, and the Forty (al-Nawawi, Qudsi, al-Dehlawi). The big hadith collections
// are too large to load whole: a link opens their own search. Arabic is matched without harakat and with the forms of
// alif, ya, ta marbuta folded; Latin without accents. The query is kept in the address (?q=).
const MAX = 8;

// Fold one character for matching ('' drops it): harakat and Quranic marks, tatweel, alif/ya/ta marbuta forms, accents.
const foldChar = c => {
    if (/[ً-ٰٟۖ-ۭـ]/.test(c)) return '';
    if (/[أإآٱ]/.test(c)) return 'ا';
    if (c === 'ى' || c === 'ئ') return 'ي';
    if (c === 'ة') return 'ه';
    if (c === 'ؤ') return 'و';
    return c.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
};
/** The folded text, and for each of its characters the index in the original. */
function folded(s) {
    let f = '';
    const at = [];
    for (let i = 0; i < s.length; i++) { const x = foldChar(s[i]); for (const ch of x) { f += ch; at.push(i); } }
    return { f, at };
}
// Folded texts are kept: the Quran's 6,236 verses are folded once, not at every search.
const memo = new Map();
const fold = s => { let f = memo.get(s); if (f === undefined) { f = folded(s).f; memo.set(s, f); } return f; };

export class SearchAll extends I18nElement {
    static properties = { q: { state: true }, term: { state: true }, data: { state: true }, busy: { state: true } };

    static strings = {
        en: { ph: 'Search the Quran, adhkar, hadith, pages…', pages: 'Pages', names: 'The names of Allah', quran: 'Quran', hisn: 'Hisn al-Muslim', hadith: 'The Forty',
            more: 'All {n} results in Quran search', hadithMore: 'Search Bukhari, Muslim and the other collections by book', none: 'Nothing found. Try another word, or fewer letters.',
            hint: 'Type at least two letters. Arabic is matched with or without harakat.', loading: 'Searching…', nawawi: 'al-Nawawi’s Forty', qudsi: 'Forty Hadith Qudsi', dehlawi: 'al-Dehlawi’s Forty' },
        ar: { ph: 'ابحث في القرآن والأذكار والأحاديث والصفحات…', pages: 'الصفحات', names: 'أسماء الله الحسنى', quran: 'القرآن', hisn: 'حصن المسلم', hadith: 'الأربعينيات',
            more: 'كل النتائج ({n}) في البحث في القرآن', hadithMore: 'ابحث في البخاري ومسلم وسائر الكتب بالأبواب', none: 'لا نتيجة. جرّب كلمة أخرى أو حروفًا أقل.',
            hint: 'اكتب حرفين على الأقل. يُبحث في العربية بالتشكيل أو دونه.', loading: 'جارٍ البحث…', nawawi: 'الأربعون النووية', qudsi: 'الأربعون القدسية', dehlawi: 'أربعون الدهلوي' },
        fr: { ph: 'Chercher dans le Coran, les adhkar, les hadiths, les pages…', pages: 'Pages', names: 'Les noms d’Allah', quran: 'Coran', hisn: 'Hisn al-Mouslim', hadith: 'Les Quarante',
            more: 'Les {n} résultats dans la recherche du Coran', hadithMore: 'Chercher dans Boukhari, Mouslim et les autres recueils par livre', none: 'Aucun résultat. Essaie un autre mot, ou moins de lettres.',
            hint: 'Tape au moins deux lettres. L’arabe est trouvé avec ou sans voyelles.', loading: 'Recherche…', nawawi: 'Les Quarante d’an-Nawawi', qudsi: 'Les Quarante qudsi', dehlawi: 'Les Quarante d’ad-Dehlawi' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #3a6ea5); }
        .search input { font-size: 1.05rem; }
        h3 { margin: 8px 0 0; font-size: .95rem; display: flex; gap: 6px; align-items: center; color: var(--ct); }
        h3 small { color: var(--bb-muted); font-weight: 400; }
        ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        li a { display: grid; gap: 2px; padding: 10px 12px; border-radius: 12px; background: var(--bb-surface-2); color: inherit; text-decoration: none; }
        li a:hover { background: color-mix(in srgb, var(--c) 10%, var(--bb-surface-2)); }
        li b { font-size: .9rem; }
        li span { font-size: .88rem; line-height: 1.8; color: var(--bb-muted); overflow-wrap: anywhere; }
        li span.ar { font-family: var(--bb-font-quran, inherit); font-size: 1.05rem; color: var(--bb-text); }
        mark { background: color-mix(in srgb, #e0b13a 45%, transparent); color: inherit; border-radius: 3px; padding: 0 1px; }
        .more { font-size: .88rem; color: var(--ct); }
    `];

    constructor() {
        super();
        this.q = getQuery('q') || ''; this.term = this.q; this.data = {}; this.busy = false;
    }

    connectedCallback() { super.connectedCallback(); if (this.q.trim().length > 1) this.loadFor(this.q); }

    firstUpdated() { if (!this.q) this.renderRoot.querySelector('input')?.focus(); }

    /** The language a query is written in: Arabic letters, else the interface language (English when it is Arabic). */
    qlang(q) { return /[؀-ۿ]/.test(q) ? 'ar' : this.lang === 'fr' ? 'fr' : 'en'; }

    async loadFor(q) {
        const l = this.qlang(q), need = [];
        const get = (k, url) => { if (!this.data[k]) need.push(fetchJson(url).then(d => { this.data = { ...this.data, [k]: d }; }, () => {})); };
        get('meta', '/api/quran/surahs.json');
        get(`quran-${l}`, `/api/quran/search-${l}.json`);
        get('names', '/api/names/names.json');
        get('hisn', '/api/hisn/hisnulmuslim.json');
        get('hisnCh', '/api/hisn/chapters.json');
        const ed = l === 'ar' ? 'ara' : l === 'fr' ? 'fra' : 'eng';
        for (const c of ['nawawi', 'qudsi', 'dehlawi']) get(`${c}-${ed}`, `/api/hadith/editions/${ed}-${c}.json`);
        if (need.length) { this.busy = true; await Promise.all(need); this.busy = false; }
    }

    input(v) {
        this.q = v;
        clearTimeout(this._d);
        this._d = setTimeout(() => {
            this.term = v;
            setQuery({ q: v.trim() || null });
            if (v.trim().length > 1) this.loadFor(v.trim());
        }, 250);
    }

    /** A piece of `text` around the first match of the folded query, with the match marked. */
    snippet(text, fq, len = 140) {
        const { f, at } = folded(text), k = f.indexOf(fq);
        if (k < 0) return text.slice(0, len);
        const s = at[k], e = at[k + fq.length - 1] + 1;
        const from = Math.max(0, s - Math.floor((len - (e - s)) / 2)), to = Math.min(text.length, from + len);
        return html`${from > 0 ? '…' : ''}${text.slice(from, s)}<mark>${text.slice(s, e)}</mark>${text.slice(e, to)}${to < text.length ? '…' : ''}`;
    }

    pages(fq) {
        return APPS.filter(isShown).map(a => {
            const name = pick(a.name, this.lang), desc = pick(a.desc, this.lang);
            const hay = fold(`${name} ${a.name.ar} ${a.name.en} ${a.name.fr}`);
            const score = hay.includes(fq) ? 2 : fold(desc).includes(fq) ? 1 : 0;
            return { a, name, desc, score };
        }).filter(x => x.score).sort((x, y) => y.score - x.score).slice(0, MAX);
    }

    quran(fq, l) {
        const d = this.data[`quran-${l}`], meta = this.data.meta;
        if (!d || !meta) return null;
        const hits = [];
        let total = 0;
        d.verses.forEach((v, i) => { if (fold(v).includes(fq)) { total++; if (hits.length < MAX) hits.push(i); } });
        // Verse k of the file is a surah and verse: walk the surahs' lengths.
        const where = i => { let s = 0; while (i >= meta.surahs[s].verses) { i -= meta.surahs[s].verses; s++; } return [s + 1, i + 1]; };
        return { total, items: hits.map(i => ({ i, sa: where(i), text: d.verses[i] })) };
    }

    render() {
        const q = this.term.trim(), fq = folded(q).f, l = this.qlang(q), ed = l === 'ar' ? 'ara' : l === 'fr' ? 'fra' : 'eng';
        const ready = q.length > 1;
        const pages = ready ? this.pages(fq) : [];
        const names = ready && this.data.names ? this.data.names.filter(n => fold(`${n.ar} ${n.tr} ${n.en} ${n.fr} ${n.meaning_ar || ''}`).includes(fq)).slice(0, MAX) : [];
        const quran = ready ? this.quran(fq, l) : null;
        let hisn = [];
        if (ready && this.data.hisn && this.data.hisnCh) {
            const ch = this.data.hisnCh, chapterOf = i => ch.reduce((k, c, j) => (c.start <= i ? j : k), 0);
            const seen = new Set();
            ch.forEach((c, j) => { if (fold(`${c.ar} ${c.en} ${c.fr}`).includes(fq)) { seen.add(j); hisn.push({ j, title: pick(c, this.lang) }); } });
            this.data.hisn.forEach((d, i) => {
                const text = l === 'ar' ? d.arabic : d.english || '';
                const j = chapterOf(i);
                if (!seen.has(j) && fold(text).includes(fq)) { seen.add(j); hisn.push({ j, title: pick(ch[j], this.lang), text }); }
            });
            hisn = hisn.slice(0, MAX);
        }
        const forty = ready ? ['nawawi', 'qudsi', 'dehlawi'].flatMap(c => (this.data[`${c}-${ed}`]?.hadiths || [])
            .filter(h => fold(h.text).includes(fq)).map(h => ({ c, n: h.hadithnumber, text: h.text }))).slice(0, MAX) : [];
        const any = pages.length || names.length || quran?.total || hisn.length || forty.length;
        return html`<div class="card panel">
            <label class="search">${icon('search')}<input type="search" placeholder=${this.t('ph')} .value=${this.q} @input=${e => this.input(e.target.value)} enterkeyhint="search"></label>
            ${!ready ? html`<p class="note">${this.t('hint')}</p>` : ''}
            ${ready && this.busy ? html`<p class="note">${this.t('loading')}</p>` : ''}
            ${pages.length ? html`<h3>${icon('apps')}${this.t('pages')}</h3><ul>${pages.map(x => html`<li><a href=${x.a.path}><b>${x.name}</b><span>${this.snippet(x.desc, fq, 120)}</span></a></li>`)}</ul>` : ''}
            ${quran?.total ? html`<h3>${icon('menu_book')}${this.t('quran')} <small>${this.num(quran.total)}</small></h3>
                <ul>${quran.items.map(x => html`<li><a href="/al-quran-al-karim/?chapter=${x.sa[0]}&verse=${x.sa[1]}&mode=translation">
                    <b>${this.data.meta.surahs[x.sa[0] - 1][this.lang === 'ar' ? 'ar' : 'name']} · ${this.num(x.sa[0])}:${this.num(x.sa[1])}</b>
                    <span class=${l === 'ar' ? 'ar' : ''} dir="auto">${this.snippet(x.text, fq, l === 'ar' ? 110 : 160)}</span></a></li>`)}</ul>
                ${quran.total > MAX ? html`<a class="more" href="/al-bahth-fil-quran/?q=${encodeURIComponent(q)}&in=${l}">${this.t('more', { n: this.num(quran.total) })} ›</a>` : ''}` : ''}
            ${names.length ? html`<h3>${icon('auto_awesome')}${this.t('names')}</h3><ul>${names.map(n => html`<li><a href="/al-asma-al-husna/?n=${n.n}">
                <b>${n.ar} · ${n.tr}</b><span>${this.lang === 'ar' ? n.meaning_ar : this.lang === 'fr' ? n.fr : n.en}</span></a></li>`)}</ul>` : ''}
            ${hisn.length ? html`<h3>${icon('shield')}${this.t('hisn')}</h3><ul>${hisn.map(h => html`<li><a href="/hisn-al-muslim/?ch=${h.j + 1}">
                <b>${h.title}</b>${h.text ? html`<span class=${l === 'ar' ? 'ar' : ''} dir="auto">${this.snippet(h.text.trim(), fq, 110)}</span>` : ''}</a></li>`)}</ul>` : ''}
            ${forty.length ? html`<h3>${icon('format_quote')}${this.t('hadith')}</h3><ul>${forty.map(h => html`<li><a href="/al-hadith-an-nabawi/?c=${h.c}&h=${h.n}">
                <b>${this.t(h.c)} · ${this.num(h.n)}</b><span dir="auto">${this.snippet(h.text, fq, 150)}</span></a></li>`)}</ul>` : ''}
            ${ready && !this.busy && !any ? html`<p class="note">${this.t('none')}</p>` : ''}
            ${ready ? html`<a class="more" href="/al-hadith-an-nabawi/">${icon('library_books')} ${this.t('hadithMore')} ›</a>` : ''}
        </div>`;
    }
}

customElements.get('search-all') || customElements.define('search-all', SearchAll);
