import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import '../lib/verse-modal.js';
import { copyText, shareContent } from '../lib/share.js';
import { verseRef, displayName } from '../lib/verse-links.js';

// Advanced Quran search, after holyquran.net's search: a word inside a longer one, a word on its own, or its
// root; all the words or any of them; a range of surahs and verses. The text is api/quran/search-ar.json; the
// roots are api/quran/roots.json (built by scripts/build_roots.py from the Quranic Arabic Corpus), loaded only
// for a root search. The URL keeps everything: ?q=&m=p|w|r&c=all|any&from=2:1&to=2:286.
const MODES = ['p', 'w', 'r'];
const LIMIT = 50;
const MARKS = /[ً-ْٰـۖ-ۭ]/g;
const fold = s => s.replace(MARKS, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
const HAS_LETTER = /[ء-يٱ]/;

export class NewSearchApp extends I18nElement {
    static properties = {
        query: { state: true },
        mode: { state: true },
        combine: { state: true },
        from: { state: true },
        to: { state: true },
        verses: { state: true },
        roots: { state: true },
        error: { state: true },
        more: { state: true },
        surahFilter: { state: true },
        recent: { state: true }
    };

    static strings = {
        en: {
            intro: 'Search the Quran by word or by root, and limit the search to some surahs and verses. Diacritics are ignored and the forms of alef are one.',
            placeholder: 'One or more words, or a root (رحم)', search: 'Search',
            how: 'Matching', p: 'Part of a word', pHint: 'Finds the word inside a longer word',
            w: 'Whole word', wHint: 'Finds the word exactly as written', r: 'By root', rHint: 'Widens the search to the root',
            all: 'All, in any order', any: 'Any of them', allR: 'All the roots', anyR: 'Any root',
            range: 'Range', fromS: 'From surah', toS: 'To surah', verse: 'verse', whole: 'The whole Quran',
            verses: { one: '1 verse', other: '{n} verses' }, times: { one: 'once', other: '{n} times' },
            summary: '{v}, {w}', none: 'No verse found.', more: 'Show more', type: 'Type a word.',
            root: 'Root', noRoot: 'No root found for «{w}».', forms: 'Forms in the Quran', bySurah: 'By surah', allSurahs: 'All',
            recent: 'Recent searches', clear: 'Clear', loadingRoots: 'Loading the roots…',
            source: 'Roots from the Quranic Arabic Corpus (corpus.quran.com).', inMujam: 'Open the root in the Index of the Quran’s words'
        },
        ar: {
            intro: 'ابحث في القرآن الكريم بالكلمة أو بالجذر، وحدّد مجال البحث بين السور والآيات. التشكيل لا يُعتبر، وأشكال الألف موحّدة.',
            placeholder: 'كلمة أو أكثر، أو جذر (رحم)', search: 'ابحث',
            how: 'طريقة المطابقة', p: 'جزء من غيرها', pHint: 'يطابق الكلمة داخل كلمة أطول',
            w: 'كلمة مستقلة', wHint: 'يطابق الكلمة كما هي', r: 'على مستوى الجذر', rHint: 'يوسّع البحث إلى الجذر',
            all: 'كل الكلمات بأي ترتيب', any: 'أي كلمة', allR: 'كل الجذور', anyR: 'أي جذر',
            range: 'نطاق البحث', fromS: 'من سورة', toS: 'إلى سورة', verse: 'آية', whole: 'القرآن كله',
            verses: { one: 'آية واحدة', two: 'آيتان', few: '{n} آيات', many: '{n} آية' },
            times: { one: 'مرة واحدة', two: 'مرتان', few: '{n} مرات', many: '{n} مرة' },
            summary: '{v}، {w}', none: 'لا توجد آية مطابقة.', more: 'عرض المزيد', type: 'اكتب كلمة.',
            root: 'الجذر', noRoot: 'لم يُعثر على جذر لـ«{w}».', forms: 'صيغه في القرآن', bySurah: 'حسب السورة', allSurahs: 'الكل',
            recent: 'عمليات البحث الأخيرة', clear: 'مسح', loadingRoots: 'تحميل الجذور…',
            source: 'الجذور من المدوّنة القرآنية (corpus.quran.com).', inMujam: 'افتح الجذر في المعجم المفهرس'
        },
        fr: {
            intro: 'Cherchez dans le Coran par mot ou par racine, et limitez la recherche à des sourates et versets. Les voyelles sont ignorées et les formes de l’alif confondues.',
            placeholder: 'Un ou plusieurs mots, ou une racine (رحم)', search: 'Chercher',
            how: 'Correspondance', p: 'Partie d’un mot', pHint: 'Trouve le mot à l’intérieur d’un mot plus long',
            w: 'Mot entier', wHint: 'Trouve le mot tel qu’il est écrit', r: 'Par racine', rHint: 'Élargit la recherche à la racine',
            all: 'Tous, dans n’importe quel ordre', any: 'L’un d’eux', allR: 'Toutes les racines', anyR: 'Une des racines',
            range: 'Étendue', fromS: 'De la sourate', toS: 'À la sourate', verse: 'verset', whole: 'Tout le Coran',
            verses: { one: '1 verset', other: '{n} versets' }, times: { one: 'une fois', other: '{n} fois' },
            summary: '{v}, {w}', none: 'Aucun verset trouvé.', more: 'Afficher plus', type: 'Tapez un mot.',
            root: 'Racine', noRoot: 'Aucune racine trouvée pour « {w} ».', forms: 'Ses formes dans le Coran', bySurah: 'Par sourate', allSurahs: 'Toutes',
            recent: 'Recherches récentes', clear: 'Effacer', loadingRoots: 'Chargement des racines…',
            source: 'Racines du Quranic Arabic Corpus (corpus.quran.com).', inMujam: 'Ouvrir la racine dans l’index des mots du Coran'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #2f6a86; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        .intro { color: var(--bb-muted); line-height: 1.7; margin: 0; }
        form { display: grid; gap: 12px; }
        .bar { display: flex; gap: 8px; }
        .bar .search { flex: 1; }
        fieldset { border: 1px solid var(--bb-border); border-radius: var(--bb-radius); padding: 10px 12px 12px; margin: 0; display: grid; gap: 10px; }
        legend { padding: 0 6px; color: var(--bb-muted); font-size: .85rem; }
        .modes { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr)); gap: 8px; }
        .mode { display: grid; gap: 2px; padding: 10px 12px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border); background: var(--bb-elevated); cursor: pointer; text-align: start; font: inherit; color: inherit; }
        .mode[aria-pressed="true"] { border-color: var(--c); background: color-mix(in srgb, var(--c) 10%, var(--bb-elevated)); }
        .mode b { display: flex; align-items: center; gap: 6px; }
        .mode small { color: var(--bb-muted); }
        .combine { display: flex; flex-wrap: wrap; gap: 6px; }
        .range { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 8px; align-items: center; }
        .range label { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: .9rem; color: var(--bb-muted); }
        select, input[type="number"] { font: inherit; color: var(--bb-text); background: var(--bb-elevated); border: 1px solid var(--bb-border); border-radius: var(--bb-radius-sm); padding: 6px 8px; min-height: 38px; }
        select { flex: 1; min-width: 0; }
        input[type="number"] { width: 5.5em; }
        .count { color: var(--bb-muted); font-size: .92rem; margin: 0; }
        .roots { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .roots .chip b { font-family: var(--bb-font-ar); letter-spacing: .12em; }
        .forms { display: flex; flex-wrap: wrap; gap: 6px; }
        .forms button { font-family: var(--bb-font-ar); }
        details summary { cursor: pointer; color: var(--bb-muted); font-size: .9rem; }
        details > div { margin-top: 8px; }
        .surahs { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: thin; }
        .surahs .chip { flex: none; }
        .surahs .chip small { opacity: .7; }
        ol { list-style: none; display: grid; gap: 8px; margin: 0; padding: 0; }
        li.card { padding: 0; overflow: hidden; }
        li.card:hover { border-color: var(--c); }
        .hit { display: grid; gap: 6px; padding: 12px 16px; text-align: start; color: var(--bb-text); width: 100%; background: none; border: 0; cursor: pointer; font: inherit; }
        .hit small { color: var(--ct); font-weight: 600; }
        .hit .ar { font-family: var(--bb-font-quran); font-size: 1.45rem; line-height: 2; direction: rtl; text-align: right; }
        .tools { display: flex; justify-content: flex-end; gap: 2px; padding: 0 8px 4px; }
        mark { background: color-mix(in srgb, var(--c) 28%, transparent); color: inherit; border-radius: 3px; padding: 0 1px; }
        .recent { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
        .recent .label { color: var(--bb-muted); font-size: .85rem; }
        .hint { color: var(--bb-muted); text-align: center; }
        .source { color: var(--bb-muted); font-size: .8rem; text-align: center; }
    `];

    constructor() {
        super();
        this.query = getQuery('q') || '';
        const m = getQuery('m');
        this.mode = MODES.includes(m) ? m : 'w';
        this.combine = getQuery('c') === 'any' ? 'any' : 'all';
        this.from = (getQuery('from') || '1:1').split(':').map(Number);
        this.to = (getQuery('to') || '114:6').split(':').map(Number);
        this.verses = null;
        this.roots = null;
        this.error = false;
        this.more = 1;
        this.surahFilter = 0;
        this.recent = store.get('newsearch.recent', []);
        this.submitted = this.query;
    }

    connectedCallback() {
        super.connectedCallback();
        this.load();
    }

    async load() {
        this.error = false;
        try {
            const [{ verses }, { surahs }] = await Promise.all([fetchJson('/api/quran/search-ar.json'), fetchJson('/api/quran/surahs.json')]);
            this.surahs = surahs;
            this.starts = [];
            let k = 0;
            for (const s of surahs) { this.starts.push(k); k += s.verses; }
            this.verses = verses.map(v => { const tokens = v.split(' '); return { text: v, tokens, folded: tokens.map(fold) }; });
            if (this.mode === 'r') this.loadRoots();
        } catch (err) {
            console.error('Failed to load the search index:', err);
            this.error = true;
        }
    }

    async loadRoots() {
        if (this.roots || this._rootsLoading) return;
        this._rootsLoading = true;
        try {
            const data = await fetchJson('/api/quran/roots.json');
            const byFold = new Map(Object.keys(data.roots).map(r => [fold(r), r]));
            this.roots = { ...data, byFold };
        } catch (err) {
            console.error('Failed to load the roots:', err);
            this.error = true;
        } finally {
            this._rootsLoading = false;
        }
    }

    setMode(m) {
        this.mode = m;
        this.more = 1;
        this.surahFilter = 0;
        if (m === 'r') this.loadRoots();
        this.sync();
    }

    submit(e) {
        e?.preventDefault();
        this.submitted = this.query.trim();
        this.more = 1;
        this.surahFilter = 0;
        if (this.submitted) {
            this.recent = [{ q: this.submitted, m: this.mode }, ...this.recent.filter(r => r.q !== this.submitted || r.m !== this.mode)].slice(0, 8);
            store.set('newsearch.recent', this.recent);
            saveProgress('newsearch', this.submitted);
        }
        this.sync();
    }

    sync() {
        const whole = this.from[0] === 1 && this.from[1] === 1 && this.to[0] === 114 && this.to[1] === 6;
        setQuery({
            q: this.submitted || null, m: this.mode === 'w' ? null : this.mode, c: this.combine === 'all' ? null : 'any',
            from: whole ? null : this.from.join(':'), to: whole ? null : this.to.join(':')
        });
    }

    /** Index of a verse in the Quran, within the surah's verses. */
    at([s, v]) {
        const surah = this.surahs[Math.min(Math.max(s, 1), 114) - 1];
        return this.starts[surah.n - 1] + Math.min(Math.max(v, 1), surah.verses) - 1;
    }

    ref(k) {
        let s = 0;
        while (s + 1 < this.starts.length && this.starts[s + 1] <= k) s++;
        return [this.surahs[s], k - this.starts[s] + 1];
    }

    /** The root a term stands for: itself when it is a root, else the root of the word as it occurs in the Quran. */
    rootOf(term) {
        const f = fold(term);
        return this.roots.byFold.get(f) || this.roots.words[f] || null;
    }

    /** For each term: the verses it matches, with the token positions to highlight. */
    results() {
        const terms = this.submitted.split(/\s+/).filter(t => HAS_LETTER.test(t));
        if (!terms.length || !this.verses) return null;
        const lo = this.at(this.from), hi = this.at(this.to);
        let sets, found = [];
        if (this.mode === 'r') {
            if (!this.roots) return { loading: true };
            sets = terms.map(term => {
                const root = this.rootOf(term);
                found.push({ term, root, count: root ? this.roots.roots[root].length : 0 });
                const m = new Map();
                for (const code of root ? this.roots.roots[root] : []) {
                    const k = Math.floor(code / 256), w = code % 256;
                    if (k < lo || k > hi) continue;
                    if (!m.has(k)) m.set(k, new Set());
                    if (w !== 255) m.get(k).add(w);
                }
                return m;
            });
        } else {
            sets = terms.map(term => {
                const f = fold(term);
                const m = new Map();
                for (let k = lo; k <= hi; k++) {
                    const toks = this.verses[k].folded;
                    for (let w = 0; w < toks.length; w++) {
                        if (this.mode === 'w' ? toks[w] === f : toks[w].includes(f)) {
                            if (!m.has(k)) m.set(k, new Set());
                            m.get(k).add(w);
                        }
                    }
                }
                return m;
            });
        }
        let keys = [...sets[0].keys()];
        if (sets.length > 1) {
            const all = new Set(sets.flatMap(m => [...m.keys()]));
            keys = this.combine === 'all' ? keys.filter(k => sets.every(m => m.has(k))) : [...all];
        }
        keys.sort((a, b) => a - b);
        const hits = keys.map(k => {
            const marks = new Set();
            for (const m of sets) for (const w of m.get(k) || []) marks.add(w);
            return { k, marks };
        });
        const words = hits.reduce((n, h) => n + h.marks.size, 0);
        return { hits, words, found };
    }

    /** The word forms a root search found, most frequent first. */
    forms(hits) {
        const c = new Map();
        for (const { k, marks } of hits) for (const w of marks) {
            const f = this.verses[k].folded[w];
            c.set(f, (c.get(f) || 0) + 1);
        }
        return [...c].sort((a, b) => b[1] - a[1]);
    }

    render() {
        return html`
            <bb-app-bar app="newsearch"></bb-app-bar>
            <main>
                <p class="intro">${this.t('intro')}</p>
                ${this.renderForm()}
                ${this.error ? errorView(this.t.bind(this), () => this.load()) : !this.verses ? loadingView(this.t.bind(this)) : this.renderResults()}
                <p class="source">${this.t('source')}</p>
            </main>
            <bb-verse-modal></bb-verse-modal>`;
    }

    renderForm() {
        const modeIcons = { p: 'text_select_move_forward_word', w: 'match_word', r: 'account_tree' };
        const surahSelect = (val, set) => html`
            <select @change=${e => { set(Number(e.target.value)); this.sync(); }}>
                ${(this.surahs || []).map(s => html`<option value=${s.n} ?selected=${s.n === val}>${this.num(String(s.n).padStart(3, '0'))} - ${this.lang === 'ar' ? displayName(s.ar) : s.name}</option>`)}
            </select>`;
        return html`
            <form @submit=${this.submit}>
                <div class="bar">
                    <label class="search">${icon('search')}
                        <input type="search" dir="rtl" lang="ar" maxlength="120" placeholder=${this.t('placeholder')} .value=${this.query}
                               @input=${e => (this.query = e.target.value)} />
                    </label>
                    <button class="btn" type="submit">${this.t('search')}</button>
                </div>
                <fieldset>
                    <legend>${this.t('how')}</legend>
                    <div class="modes">
                        ${MODES.map(m => html`<button type="button" class="mode" aria-pressed=${this.mode === m} @click=${() => this.setMode(m)}>
                            <b>${icon(modeIcons[m])}${this.t(m)}</b><small>${this.t(m + 'Hint')}</small></button>`)}
                    </div>
                    <div class="combine">
                        ${['all', 'any'].map(c => html`<button type="button" class="chip ${this.combine === c ? 'active' : ''}"
                            @click=${() => { this.combine = c; this.sync(); }}>${this.t(this.mode === 'r' ? c + 'R' : c)}</button>`)}
                    </div>
                </fieldset>
                <fieldset>
                    <legend>${this.t('range')}</legend>
                    <div class="range">
                        <label>${this.t('fromS')} ${surahSelect(this.from[0], n => (this.from = [n, 1]))}
                            ${this.t('verse')} <input type="number" min="1" max=${this.surahs?.[this.from[0] - 1]?.verses || 286} .value=${String(this.from[1])}
                                                       @change=${e => { this.from = [this.from[0], Number(e.target.value) || 1]; this.sync(); }} /></label>
                        <label>${this.t('toS')} ${surahSelect(this.to[0], n => (this.to = [n, this.surahs[n - 1].verses]))}
                            ${this.t('verse')} <input type="number" min="1" max=${this.surahs?.[this.to[0] - 1]?.verses || 286} .value=${String(this.to[1])}
                                                       @change=${e => { this.to = [this.to[0], Number(e.target.value) || 1]; this.sync(); }} /></label>
                    </div>
                    <button type="button" class="chip" style="justify-self:start" @click=${() => { this.from = [1, 1]; this.to = [114, 6]; this.sync(); }}>${icon('public')}${this.t('whole')}</button>
                </fieldset>
            </form>
            ${this.recent.length ? html`
                <div class="recent">
                    <span class="label">${this.t('recent')}</span>
                    ${this.recent.map(r => html`<button class="chip" @click=${() => { this.query = r.q; this.setMode(r.m); this.submit(); }}>${r.q}<small>· ${this.t(r.m)}</small></button>`)}
                    <button class="icon-btn" title=${this.t('clear')} aria-label=${this.t('clear')} @click=${() => { this.recent = []; store.set('newsearch.recent', []); }}>${icon('delete_sweep')}</button>
                </div>` : ''}`;
    }

    renderResults() {
        if (!this.submitted) return html`<p class="hint">${this.t('type')}</p>`;
        const r = this.results();
        if (!r) return html`<p class="hint">${this.t('type')}</p>`;
        if (r.loading) return html`<p class="hint">${this.t('loadingRoots')}</p>`;
        const bySurah = new Map();
        for (const h of r.hits) { const s = this.ref(h.k)[0].n; bySurah.set(s, (bySurah.get(s) || 0) + 1); }
        const list = this.surahFilter ? r.hits.filter(h => this.ref(h.k)[0].n === this.surahFilter) : r.hits;
        const shown = list.slice(0, LIMIT * this.more);
        return html`
            ${this.mode === 'r' ? html`
                <div class="roots">
                    ${r.found.map(f => f.root
                        ? html`<a class="chip" href=${`/al-mujam-al-mufahras/?r=${encodeURIComponent(f.root)}`} title=${this.t('inMujam')}>${this.t('root')}: <b>${f.root}</b> · ${this.tn('times', f.count)}</a>`
                        : html`<span class="chip">${this.t('noRoot', { w: f.term })}</span>`)}
                </div>` : ''}
            ${!r.hits.length ? html`<p class="hint">${this.t('none')}</p>` : html`
                <p class="count">${this.t('summary', { v: this.tn('verses', r.hits.length), w: this.tn('times', r.words) })}</p>
                ${this.mode === 'r' ? html`
                    <details>
                        <summary>${this.t('forms')}</summary>
                        <div class="forms">${this.forms(r.hits).map(([f, n]) => html`<button class="chip" title=${this.tn('times', n)}
                            @click=${() => { this.query = f; this.setMode('w'); this.submit(); }}>${f} <small>${this.num(n)}</small></button>`)}</div>
                    </details>` : ''}
                ${bySurah.size > 1 ? html`
                    <div class="surahs" role="group" aria-label=${this.t('bySurah')}>
                        <button class="chip ${!this.surahFilter ? 'active' : ''}" @click=${() => { this.surahFilter = 0; this.more = 1; }}>${this.t('allSurahs')}</button>
                        ${[...bySurah].map(([n, c]) => html`<button class="chip ${this.surahFilter === n ? 'active' : ''}" @click=${() => { this.surahFilter = n; this.more = 1; }}>
                            ${this.lang === 'ar' ? displayName(this.surahs[n - 1].ar) : this.surahs[n - 1].name} <small>${this.num(c)}</small></button>`)}
                    </div>` : ''}
                <ol>${shown.map(h => this.renderHit(h))}</ol>
                ${list.length > shown.length ? html`<button class="btn ghost" style="justify-self:center" @click=${() => this.more++}>${this.t('more')}</button>` : ''}`}`;
    }

    renderHit({ k, marks }) {
        const v = this.verses[k];
        const [s, a] = this.ref(k);
        const ref = verseRef(s, a, a, this.lang);
        const url = new URL(`/al-quran-al-karim/?chapter=${s.n}&verse=${a}&mode=translation`, location.href).href;
        const copy = `${v.text}\n\n[${ref}]`;
        return html`<li class="card"><button class="hit" @click=${() => this.renderRoot.querySelector('bb-verse-modal').open(s.n, a)}>
                <small>${ref}</small>
                <span class="ar" lang="ar">${v.tokens.map((tok, w) => html`${w ? ' ' : ''}${marks.has(w) ? html`<mark>${tok}</mark>` : tok}`)}</span>
            </button>
            <div class="tools">
                <button class="icon-btn" @click=${() => copyText(copy)} title=${this.t('copy')} aria-label=${this.t('copy')}>${icon('content_copy')}</button>
                <button class="icon-btn" @click=${() => copyText(url, this.t('linkCopied'))} title=${this.t('copyLink')} aria-label=${this.t('copyLink')}>${icon('link')}</button>
                <button class="icon-btn" @click=${() => shareContent({ title: ref, text: copy, url })} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
            </div></li>`;
    }
}

customElements.get('new-search-app') || customElements.define('new-search-app', NewSearchApp);
