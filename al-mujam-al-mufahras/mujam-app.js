import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';
import '../lib/verse-modal.js';
import { displayName } from '../lib/verse-links.js';

// The index of the words of the Quran (المعجم المفهرس لألفاظ القرآن الكريم), after the plan of Muhammad Fuad
// ʿAbd al-Baqi: the roots in the order of the alphabet, under each root its verbs and then its nouns, and with
// each one every verse where it occurs, the word marked. The data is api/quran/mujam.json, built by
// scripts/build_roots.py from the Quranic Arabic Corpus; the verses are api/quran/search-ar.json. A word typed
// that is not a root is looked up in api/quran/roots.json (loaded only then). The URL keeps ?r=root or ?l=letter.
const LETTERS = [...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'];
const SEAT = { 'ء': 0, 'أ': 0, 'إ': 0, 'آ': 0, 'ؤ': 0, 'ئ': 0, 'ٱ': 0 };
const letterOf = root => SEAT[root[0]] ?? LETTERS.indexOf(root[0]);
const MARKS = /[ً-ْٰـۖ-ۭ]/g;
const fold = s => s.replace(MARKS, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
const SHOWN = 12, AROUND = 4;

export class MujamApp extends I18nElement {
    static properties = {
        data: { state: true },
        error: { state: true },
        letter: { state: true },
        root: { state: true },
        query: { state: true },
        notFound: { state: true },
        open: { state: true }
    };

    static strings = {
        en: {
            intro: 'Every word of the Quran under its root, as in Muhammad Fuad ʿAbd al-Baqi’s al-Muʿjam al-Mufahras: the roots in alphabetical order, under each its verbs and then its nouns, and with each every verse where it occurs.',
            placeholder: 'A root (رحم) or a word (الرحمن)', find: 'Find', letters: 'Letters',
            roots: { one: '1 root', other: '{n} roots' }, times: { one: 'once', other: '{n} times' },
            forms: { one: '1 form', other: '{n} forms' },
            rootSummary: '{t} in {f}', notFound: 'No root found for «{w}».', back: 'All the roots of {l}',
            prev: 'Previous root', next: 'Next root', all: 'Show all {n}', less: 'Show less', unaligned: 'the word is not marked in this verse',
            k_p: 'Past verb', k_pp: 'Past verb, passive', k_i: 'Present verb', k_ip: 'Present verb, passive', k_m: 'Imperative', k_n: 'Noun', k_pn: 'Proper noun',
            search: 'Search the root in the Quran',
            source: 'Built from the Quranic Arabic Corpus (corpus.quran.com), after the plan of al-Muʿjam al-Mufahras li-Alfaz al-Quran al-Karim.'
        },
        ar: {
            intro: 'كل كلمة في القرآن الكريم تحت جذرها، على طريقة «المعجم المفهرس لألفاظ القرآن الكريم» لمحمد فؤاد عبد الباقي: الجذور على حروف المعجم، وتحت كل جذر أفعاله ثم أسماؤه، ومع كل صيغة الآيات التي وردت فيها.',
            placeholder: 'جذر (رحم) أو كلمة (الرحمن)', find: 'ابحث', letters: 'الحروف',
            roots: { one: 'جذر واحد', two: 'جذران', few: '{n} جذور', many: '{n} جذراً', other: '{n} جذر' },
            times: { one: 'مرة واحدة', two: 'مرتان', few: '{n} مرات', many: '{n} مرة', other: '{n} مرة' },
            forms: { one: 'صيغة واحدة', two: 'صيغتان', few: '{n} صيغ', many: '{n} صيغة', other: '{n} صيغة' },
            rootSummary: '{t} في {f}', notFound: 'لم يُعثر على جذر لـ«{w}».', back: 'كل جذور حرف {l}',
            prev: 'الجذر السابق', next: 'الجذر التالي', all: 'عرض الكل ({n})', less: 'عرض أقل', unaligned: 'لم تُعلَّم الكلمة في هذه الآية',
            k_p: 'فعل ماضٍ', k_pp: 'ماضٍ مبني للمجهول', k_i: 'فعل مضارع', k_ip: 'مضارع مبني للمجهول', k_m: 'فعل أمر', k_n: 'اسم', k_pn: 'اسم علم',
            search: 'ابحث عن الجذر في القرآن',
            source: 'مبني من المدوّنة القرآنية (corpus.quran.com)، على طريقة «المعجم المفهرس لألفاظ القرآن الكريم».'
        },
        fr: {
            intro: 'Chaque mot du Coran sous sa racine, comme dans al-Muʿjam al-Mufahras de Muhammad Fuad ʿAbd al-Baqi : les racines par ordre alphabétique, sous chacune ses verbes puis ses noms, et avec chacun tous les versets où il apparaît.',
            placeholder: 'Une racine (رحم) ou un mot (الرحمن)', find: 'Trouver', letters: 'Lettres',
            roots: { one: '1 racine', other: '{n} racines' }, times: { one: 'une fois', other: '{n} fois' },
            forms: { one: '1 forme', other: '{n} formes' },
            rootSummary: '{t} en {f}', notFound: 'Aucune racine trouvée pour « {w} ».', back: 'Toutes les racines de {l}',
            prev: 'Racine précédente', next: 'Racine suivante', all: 'Tout afficher ({n})', less: 'Afficher moins', unaligned: 'le mot n’est pas marqué dans ce verset',
            k_p: 'Verbe au passé', k_pp: 'Passé, passif', k_i: 'Verbe à l’inaccompli', k_ip: 'Inaccompli, passif', k_m: 'Impératif', k_n: 'Nom', k_pn: 'Nom propre',
            search: 'Chercher la racine dans le Coran',
            source: 'Construit à partir du Quranic Arabic Corpus (corpus.quran.com), sur le plan d’al-Muʿjam al-Mufahras li-Alfaz al-Quran al-Karim.'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #4d6680; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        .intro { color: var(--bb-muted); line-height: 1.7; margin: 0; }
        form { display: flex; gap: 8px; }
        form .search { flex: 1; }
        .letters { display: grid; grid-template-columns: repeat(auto-fill, minmax(42px, 1fr)); gap: 6px; direction: rtl; }
        .letters button { font-family: var(--bb-font-ar); font-size: 1.2rem; min-height: 42px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border); background: var(--bb-elevated); color: var(--bb-text); cursor: pointer; }
        .letters button[aria-pressed="true"] { border-color: var(--c); background: color-mix(in srgb, var(--c) 14%, var(--bb-elevated)); font-weight: 700; }
        .count, .hint { color: var(--bb-muted); font-size: .92rem; margin: 0; }
        .hint { text-align: center; }
        .roots { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 8px; direction: rtl; }
        .roots button { display: grid; gap: 2px; padding: 10px 6px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border); background: var(--bb-elevated); color: var(--bb-text); cursor: pointer; font: inherit; }
        .roots button:hover { border-color: var(--c); }
        .roots b { font-family: var(--bb-font-ar); font-size: 1.25rem; letter-spacing: .15em; }
        .roots small { color: var(--bb-muted); }
        .head { display: grid; gap: 8px; justify-items: center; text-align: center; padding: 6px 0; }
        .head h2 { font-family: var(--bb-font-ar); font-size: 2.4rem; letter-spacing: .25em; color: color-mix(in srgb, var(--c) 65%, var(--bb-text)); margin: 0; line-height: 1.4; }
        .nav { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
        .nav .chip b { font-family: var(--bb-font-ar); }
        section.card { padding: 0; overflow: hidden; }
        section header { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; padding: 12px 16px 6px; border-bottom: 1px solid var(--bb-border); }
        section header .lemma { font-family: var(--bb-font-quran); font-size: 1.6rem; line-height: 1.6; color: color-mix(in srgb, var(--c) 65%, var(--bb-text)); }
        section header small { color: var(--bb-muted); }
        section header .n { margin-inline-start: auto; color: var(--bb-muted); font-size: .9rem; }
        ol { list-style: none; margin: 0; padding: 0; }
        li + li { border-top: 1px dashed var(--bb-border); }
        .hit { display: flex; gap: 12px; align-items: baseline; width: 100%; padding: 8px 16px; background: none; border: 0; cursor: pointer; font: inherit; color: var(--bb-text); text-align: start; direction: rtl; }
        .hit:hover { background: color-mix(in srgb, var(--c) 6%, transparent); }
        .hit .ar { flex: 1; font-family: var(--bb-font-quran); font-size: 1.25rem; line-height: 1.9; text-align: right; }
        .hit .ref { flex: none; font-size: .8rem; color: var(--bb-muted); font-family: var(--bb-font-ar); white-space: nowrap; }
        mark { background: color-mix(in srgb, var(--c) 28%, transparent); color: inherit; border-radius: 3px; padding: 0 1px; }
        .more { display: flex; justify-content: center; padding: 6px 0 10px; }
        .links { display: flex; justify-content: center; }
        .source { color: var(--bb-muted); font-size: .8rem; text-align: center; }
    `];

    constructor() {
        super();
        this.data = null;
        this.error = false;
        this.root = getQuery('r') || null;
        const l = LETTERS.indexOf(getQuery('l') || '');
        this.letter = l >= 0 ? l : 0;
        this.query = '';
        this.notFound = '';
        this.open = new Set();
        // Back from a root returns to its letter's list, as in the other apps that open an item from a list.
        this._onPop = () => {
            this.root = getQuery('r') || null;
            const i = LETTERS.indexOf(getQuery('l') || '');
            if (i >= 0) this.letter = i;
            if (this.root && this.data && !this.data.byRoot.has(this.root)) this.root = null;
            this.pickLetter();
            this.open = new Set();
        };
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('popstate', this._onPop);
        this.load();
    }

    disconnectedCallback() {
        window.removeEventListener('popstate', this._onPop);
        super.disconnectedCallback();
    }

    async load() {
        this.error = false;
        try {
            const [mujam, { verses }, { surahs }] = await Promise.all([
                fetchJson('/api/quran/mujam.json'), fetchJson('/api/quran/search-ar.json'), fetchJson('/api/quran/surahs.json')]);
            this.surahs = surahs;
            this.starts = [];
            let k = 0;
            for (const s of surahs) { this.starts.push(k); k += s.verses; }
            this.verses = verses.map(v => v.split(' '));
            const byRoot = new Map(mujam.roots.map((r, i) => [r[0], i]));
            const byFold = new Map(mujam.roots.map((r, i) => [fold(r[0]), i]));
            this.data = { roots: mujam.roots, byRoot, byFold };
            if (this.root && !byRoot.has(this.root)) this.root = null;
            this.pickLetter();
        } catch (err) {
            console.error('Failed to load the index:', err);
            this.error = true;
        }
    }

    pickLetter() {
        if (this.root) this.letter = letterOf(this.root);
    }

    go(root) {
        // Opening a root from the list adds a step to go back to; moving between roots replaces it.
        if (root && !this.root) history.pushState(history.state, '', location.href);
        this.root = root;
        this.open = new Set();
        this.notFound = '';
        this.pickLetter();
        if (root) saveProgress('mujam', root);
        setQuery({ r: root, l: root ? null : LETTERS[this.letter] });
        scrollTo({ top: 0 });
    }

    setLetter(i) {
        this.letter = i;
        this.root = null;
        this.notFound = '';
        setQuery({ r: null, l: LETTERS[i] });
    }

    async find(e) {
        e.preventDefault();
        const q = this.query.trim().split(/\s+/)[0] || '';
        if (!q) return;
        const f = fold(q);
        let i = this.data.byFold.get(f);
        if (i === undefined) {
            try {
                this.words ||= (await fetchJson('/api/quran/roots.json')).words;
                const root = this.words[f] || this.words[f.replace(/^(و|ف)/, '')];
                i = root ? this.data.byRoot.get(root) : undefined;
            } catch (err) {
                console.error('Failed to load the words:', err);
            }
        }
        if (i === undefined) { this.notFound = q; return; }
        this.go(this.data.roots[i][0]);
    }

    ref(k) {
        let s = 0;
        while (s + 1 < this.starts.length && this.starts[s + 1] <= k) s++;
        return [this.surahs[s], k - this.starts[s] + 1];
    }

    render() {
        return html`
            <bb-app-bar app="mujam"></bb-app-bar>
            <main>
                ${this.error ? errorView(this.t.bind(this), () => this.load()) : !this.data ? loadingView(this.t.bind(this)) : html`
                    ${this.root ? '' : html`<p class="intro">${this.t('intro')}</p>`}
                    <form @submit=${this.find} role="search">
                        <label class="search">${icon('search')}
                            <input type="search" dir="rtl" lang="ar" maxlength="40" placeholder=${this.t('placeholder')} .value=${this.query}
                                   @input=${e => { this.query = e.target.value; this.notFound = ''; }} />
                        </label>
                        <button class="btn" type="submit">${this.t('find')}</button>
                    </form>
                    ${this.notFound ? html`<p class="hint">${this.t('notFound', { w: this.notFound })}</p>` : ''}
                    ${this.root ? this.renderRootPage() : this.renderLetter()}`}
                <p class="source">${this.t('source')}</p>
            </main>
            <bb-verse-modal></bb-verse-modal>`;
    }

    renderLetters() {
        return html`<div class="letters" role="group" aria-label=${this.t('letters')}>
            ${LETTERS.map((l, i) => html`<button aria-pressed=${i === this.letter} @click=${() => this.setLetter(i)}>${i ? l : 'أ'}</button>`)}
        </div>`;
    }

    renderLetter() {
        const roots = this.data.roots.filter(r => letterOf(r[0]) === this.letter);
        return html`
            ${this.renderLetters()}
            <p class="count">${this.tn('roots', roots.length)}</p>
            <div class="roots">
                ${roots.map(([root, n]) => html`<button @click=${() => this.go(root)}><b lang="ar">${root}</b><small>${this.num(n)}</small></button>`)}
            </div>`;
    }

    renderRootPage() {
        const i = this.data.byRoot.get(this.root);
        const [root, total, entries] = this.data.roots[i];
        const prev = this.data.roots[i - 1]?.[0], next = this.data.roots[i + 1]?.[0];
        const letter = this.letter ? LETTERS[this.letter] : 'أ';
        return html`
            <div class="nav">
                <button class="chip" @click=${() => this.setLetter(this.letter)}>${this.t('back', { l: letter })}</button>
                <span>
                    ${prev ? html`<button class="chip" title=${this.t('prev')} aria-label=${`${this.t('prev')}: ${prev}`} @click=${() => this.go(prev)}>‹ <b lang="ar">${prev}</b></button>` : ''}
                    ${next ? html`<button class="chip" title=${this.t('next')} aria-label=${`${this.t('next')}: ${next}`} @click=${() => this.go(next)}><b lang="ar">${next}</b> ›</button>` : ''}
                </span>
            </div>
            <div class="head">
                <h2 lang="ar">${root}</h2>
                <p class="count">${this.t('rootSummary', { t: this.tn('times', total), f: this.tn('forms', entries.length) })}</p>
            </div>
            ${entries.map((e, j) => this.renderEntry(e, j))}
            <div class="links"><a class="btn ghost" href=${`/al-bahth-al-mutaqaddim/?q=${encodeURIComponent(root)}&m=r`}>${icon('troubleshoot')}${this.t('search')}</a></div>`;
    }

    renderEntry([lemma, kind, codes], j) {
        const all = this.open.has(j);
        const shown = all ? codes : codes.slice(0, SHOWN);
        return html`<section class="card">
            <header><span class="lemma" lang="ar">${lemma}</span><small>${this.t('k_' + kind)}</small><span class="n">${this.tn('times', codes.length)}</span></header>
            <ol>${shown.map(code => this.renderHit(code))}</ol>
            ${codes.length > SHOWN ? html`<div class="more"><button class="btn ghost" @click=${() => { const o = new Set(this.open); all ? o.delete(j) : o.add(j); this.open = o; }}>
                ${all ? this.t('less') : this.t('all', { n: this.num(codes.length) })}</button></div>` : ''}
        </section>`;
    }

    renderHit(code) {
        const k = Math.floor(code / 256), w = code % 256;
        const tokens = this.verses[k];
        const [s, a] = this.ref(k);
        const known = w !== 255;
        const lo = known ? Math.max(0, w - AROUND) : 0, hi = known ? Math.min(tokens.length, w + AROUND + 1) : Math.min(tokens.length, AROUND * 2 + 1);
        const name = this.lang === 'ar' ? displayName(s.ar) : s.name;
        return html`<li><button class="hit" title=${known ? '' : this.t('unaligned')} @click=${() => this.renderRoot.querySelector('bb-verse-modal').open(s.n, a)}>
            <span class="ar" lang="ar">${lo ? '… ' : ''}${tokens.slice(lo, hi).map((tok, x) => html`${x ? ' ' : ''}${lo + x === w ? html`<mark>${tok}</mark>` : tok}`)}${hi < tokens.length ? ' …' : ''}</span>
            <span class="ref">${name} ${this.num(a)}</span>
        </button></li>`;
    }
}

customElements.get('mujam-app') || customElements.define('mujam-app', MujamApp);
