import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { setQuery, getQuery, saveProgress } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import '../lib/verse-modal.js';
import { displayName } from '../lib/verse-links.js';

// A guide to «موسوعة التفسير الموضوعي للقرآن الكريم» (modoee.com): browse and search its
// catalogue here; each paper is read on modoee.com, where it is published (all rights reserved).
const TABS = ['volumes', 'topics', 'letters', 'verses'];
const VOLUME_NAMES = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر',
    'الحادي عشر', 'الثاني عشر', 'الثالث عشر', 'الرابع عشر', 'الخامس عشر', 'السادس عشر', 'السابع عشر', 'الثامن عشر'];

const EDITION = 'ara-quranuthmanihaf';

const fold = s => String(s).toLowerCase().normalize('NFD')
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim();

export class EncyclopediaApp extends I18nElement {
    static properties = {
        data: { state: true },
        surahs: { state: true },
        tab: { state: true },
        filter: { state: true },
        paperId: { state: true },
        range: { state: true },
        ayat: { state: true },
        error: { state: true }
    };

    static strings = {
        en: {
            intro: 'The first peer-reviewed encyclopedia of the Quran\'s themes, by the Tafsir Center for Quranic Studies. Browse its papers here and read them on its website.',
            papers: '{n} papers', volumes: 'Volumes', topics: 'Topics', letters: 'A–Z', verses: 'By verse',
            volume: 'Volume {n}', all: 'Whole encyclopedia', search: 'Search a paper, a subject…', outline: 'Contents',
            related: 'Related subjects', cited: 'Verses studied', read: 'Read the paper', pdf: 'PDF',
            surah: 'Surah', from: 'From verse', to: 'To verse', hits: '{n} verses cited', none: 'No paper matches.',
            pickVerse: 'Choose a surah and verses to find the papers that study them.', copyLink: 'Copy link',
            sameVerses: 'Papers studying the same verses', shared: '{n} verses in common', prev: 'Previous paper', next: 'Next paper',
            versesCount: '{n} verses', tapVerse: 'Tap a verse to read it with its translation.'
        },
        ar: {
            intro: 'أول موسوعة علمية محكّمة لدراسة موضوعات القرآن الكريم، من إصدارات مركز تفسير للدراسات القرآنية. تصفّح أبحاثها هنا واقرأها في موقعها.',
            papers: { one: 'بحث واحد', two: 'بحثان', few: '{n} أبحاث', many: '{n} بحثاً' }, volumes: 'المجلدات', topics: 'الموضوعات', letters: 'الحروف', verses: 'بالآية',
            volume: 'المجلد {n}', all: 'الموسوعة كاملة', search: 'ابحث عن بحث أو موضوع…', outline: 'فهرس البحث',
            related: 'مواضيع مترابطة', cited: 'الآيات المدروسة', read: 'اقرأ البحث في موقع الموسوعة', pdf: 'PDF',
            surah: 'السورة', from: 'من الآية', to: 'إلى الآية', hits: 'الآيات المذكورة: {n}', none: 'لا يوجد بحث مطابق.',
            pickVerse: 'اختر السورة والآيات لتصل إلى الأبحاث التي تناولتها.', copyLink: 'نسخ الرابط',
            sameVerses: 'أبحاث تناولت الآيات نفسها', shared: 'الآيات المشتركة: {n}', prev: 'البحث السابق', next: 'البحث التالي',
            versesCount: 'عدد الآيات: {n}', tapVerse: 'اضغط على الآية لقراءتها مع ترجمتها.'
        },
        fr: {
            intro: 'La première encyclopédie scientifique évaluée par des pairs sur les thèmes du Coran, du Centre Tafsir. Parcourez ses articles ici et lisez-les sur son site.',
            papers: '{n} études', volumes: 'Volumes', topics: 'Thèmes', letters: 'A–Z', verses: 'Par verset',
            volume: 'Volume {n}', all: 'Toute l’encyclopédie', search: 'Chercher une étude, un sujet…', outline: 'Sommaire',
            related: 'Sujets liés', cited: 'Versets étudiés', read: 'Lire l’étude', pdf: 'PDF',
            surah: 'Sourate', from: 'Du verset', to: 'Au verset', hits: '{n} versets cités', none: 'Aucune étude ne correspond.',
            pickVerse: 'Choisissez une sourate et des versets pour trouver les études qui les traitent.', copyLink: 'Copier le lien',
            sameVerses: 'Études sur les mêmes versets', shared: '{n} versets en commun', prev: 'Étude précédente', next: 'Étude suivante',
            versesCount: '{n} versets', tapVerse: 'Touchez un verset pour le lire avec sa traduction.'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #813ea8; }
        main { max-width: var(--bb-page-wide); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .intro { color: var(--bb-muted); text-align: center; line-height: 1.7; padding-top: 4px; }
        h2 { font-size: var(--bb-h2, 1.05rem); display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 6px 0 8px; }
        h2 small { color: var(--bb-muted); font-weight: 500; }
        .group { display: grid; gap: 8px; scroll-margin-top: calc(var(--bb-bar-h) + 10px); }
        .list { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 8px; }
        .paper { display: flex; align-items: center; gap: 12px; padding: 12px 14px; text-align: start; transition: border-color .2s; }
        .paper:hover { border-color: var(--c); }
        .paper .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
        .paper strong { font-family: var(--bb-font-ar); font-size: 1.05rem; }
        .paper small { color: var(--bb-muted); font-size: .8rem; }
        .paper .n { min-width: 34px; height: 34px; border-radius: var(--bb-radius-sm); display: grid; place-items: center; background: var(--bb-surface-2); font-weight: 700; font-size: .8rem; }
        .letters { display: flex; flex-wrap: wrap; gap: 6px; }
        .letters a { min-width: 40px; height: 40px; display: grid; place-items: center; border-radius: var(--bb-radius-sm); background: var(--bb-surface); border: 1px solid var(--bb-border); font-family: var(--bb-font-ar); font-size: 1.1rem; }
        .letters a:hover { border-color: var(--c); }
        .verse-form { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 8px; }
        .field { display: flex; flex-direction: column; gap: 6px; }
        .field > span { font-size: .8rem; font-weight: 600; color: var(--bb-muted); }
        select { width: 100%; min-height: 42px; padding: 0 10px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border); background: var(--bb-surface); color: var(--bb-text); }
        .hint, .empty { color: var(--bb-muted); text-align: center; padding: 12px; }

        /* paper page */
        .head { display: grid; gap: 10px; justify-items: center; text-align: center; padding: 8px 0; }
        .head h1 { font-family: var(--bb-font-ar); font-size: clamp(1.5rem, 1.2rem + 1.6vw, 2.2rem); line-height: 1.6; }
        .chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
        .actions { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
        .actions .btn { background: var(--c); }
        .card-pad { padding: 16px 18px; display: grid; gap: 10px; }
        .card-pad h3 { font-size: .95rem; }
        ol.outline { padding-inline-start: 22px; display: grid; gap: 6px; font-family: var(--bb-font-ar); line-height: 1.7; }
        .vs { display: flex; flex-wrap: wrap; gap: 6px; }
        .vs button { font-size: .85rem; padding: 5px 11px; border-radius: 999px; background: var(--bb-surface-2); color: var(--bb-text); }
        .vs button:hover, .vs button:focus-visible { color: var(--ct); background: color-mix(in srgb, var(--c) 12%, transparent); }
        .vs-line { display: grid; gap: 6px; }
        .ayat { display: grid; gap: 4px; }
        .ayat button { display: block; width: 100%; text-align: right; direction: rtl; padding: 6px 10px; border-radius: var(--bb-radius-sm);
            font-family: var(--bb-font-quran); font-size: 1.35rem; line-height: 2.1; color: var(--bb-text); transition: background-color .2s; }
        .ayat button:hover, .ayat button:focus-visible { background: color-mix(in srgb, var(--c) 10%, transparent); }
        .ayat .gap { color: var(--bb-muted); text-align: center; font-size: .9rem; line-height: 1; }
        .end-mark { display: inline-grid; place-items: center; margin: 0 .15em; white-space: nowrap; color: var(--ct); }
        .end-mark::before { content: '۝'; grid-area: 1 / 1; }
        .end-mark .n { grid-area: 1 / 1; font-family: var(--bb-font-ui); font-size: .55em; font-weight: 700; line-height: 1; transform: translateY(.5em); }
        .vs-line b { font-family: var(--bb-font-ar); font-size: .95rem; }
        .vs-line b small { color: var(--bb-muted); font-weight: 400; font-family: var(--bb-font-ui); }
        .card-pad h3 small { color: var(--bb-muted); font-weight: 400; }
        .pager { display: flex; gap: 10px; }
        .pager a { flex: 1; justify-content: center; min-width: 0; }
        .pager a span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        @media (max-width: 520px) { .verse-form { grid-template-columns: 1fr 1fr; } .verse-form .field:first-child { grid-column: 1 / -1; } }
    `];

    constructor() {
        super();
        this.data = null;
        this.surahs = [];
        this.tab = TABS.includes(getQuery('tab')) ? getQuery('tab') : 'volumes';
        this.filter = getQuery('q') || '';
        this.paperId = parseInt(getQuery('p'), 10) || 0;
        const s = parseInt(getQuery('s'), 10);
        this.range = s >= 1 && s <= 114 ? { s, from: parseInt(getQuery('from'), 10) || 1, to: parseInt(getQuery('to'), 10) || 0 } : { s: 0, from: 1, to: 0 };
        this.error = false;
    }

    connectedCallback() {
        super.connectedCallback();
        this.load();
        this._onPop = () => {
            this.paperId = parseInt(getQuery('p'), 10) || 0;
        };
        window.addEventListener('popstate', this._onPop);
    }

    disconnectedCallback() {
        window.removeEventListener('popstate', this._onPop);
        super.disconnectedCallback();
    }

    async load() {
        this.error = false;
        try {
            const [data, meta] = await Promise.all([fetchJson('/api/modoee/catalog.json'), fetchJson('/api/quran/surahs.json')]);
            for (const p of data.papers) p.key = fold([p.title, p.topic, ...p.outline, ...p.related].join(' '));
            this.data = data;
            this.surahs = meta.surahs;
        } catch (err) {
            console.error('Failed to load the encyclopedia catalogue:', err);
            this.error = true;
        }
    }

    /** The Arabic text of the surahs a paper cites, fetched once each: { surah: [verse texts] }. */
    async loadAyat(p) {
        const missing = Object.keys(p.verses).filter(s => !this.ayat?.[s]);
        if (!missing.length) return;
        const got = await Promise.all(missing.map(s => fetchJson(`/api/quran/editions/${EDITION}/${s}.json`)
            .then(d => [s, d.chapter.map(v => v.text)]).catch(() => [s, null])));
        this.ayat = { ...this.ayat, ...Object.fromEntries(got.filter(([, v]) => v)) };
    }

    endMark(n) {
        const d = String(n).replace(/\d/g, x => '٠١٢٣٤٥٦٧٨٩'[x]);
        return html`<span class="end-mark" role="img" aria-label=${d}><span class="n">${d}</span></span>`;
    }

    get paper() {
        return this.data?.papers.find(p => p.id === this.paperId);
    }

    updated(changed) {
        if (!this.data) return;
        if (['tab', 'filter', 'paperId', 'range'].some(k => changed.has(k))) this.persist();
        if ((changed.has('paperId') || changed.has('data')) && this.paper) this.loadAyat(this.paper);
    }

    persist() {
        const verse = this.tab === 'verses' && this.range.s;
        setQuery({
            p: this.paperId || null,
            tab: this.paperId || this.tab === 'volumes' ? null : this.tab,
            q: this.paperId ? null : this.filter.trim() || null,
            s: !this.paperId && verse ? this.range.s : null,
            from: !this.paperId && verse ? this.range.from : null,
            to: !this.paperId && verse && this.range.to ? this.range.to : null
        });
        if (this.paper) saveProgress('encyclopedia', this.paper.title);
    }

    open(p) {
        this.paperId = p.id;
        history.pushState(null, '', `?p=${p.id}`);
        scrollTo(0, 0);
    }

    /** Quran verses open over the page (<bb-verse-modal>) instead of leaving it. */
    showVerses(s, from, to) {
        this.renderRoot.querySelector('bb-verse-modal').open(Number(s), from, to);
    }

    /** Consecutive verses as runs: [30, 31, 32, 35] -> [[30, 32], [35, 35]]. */
    runs(ayahs) {
        const out = [];
        for (const a of ayahs) {
            const last = out[out.length - 1];
            if (last && a === last[1] + 1) last[1] = a;
            else out.push([a, a]);
        }
        return out;
    }

    /** Other papers that cite the most verses of this one. */
    sameVerses(p) {
        const mine = new Set(Object.entries(p.verses).flatMap(([s, a]) => a.map(n => `${s}:${n}`)));
        if (!mine.size) return [];
        return this.data.papers
            .filter(o => o.id !== p.id)
            .map(o => [o, Object.entries(o.verses).reduce((n, [s, a]) => n + a.filter(x => mine.has(`${s}:${x}`)).length, 0)])
            .filter(([, n]) => n >= 3)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 6);
    }

    volumeLabel(n) {
        return n ? (this.lang === 'ar' ? `المجلد ${VOLUME_NAMES[n]}` : this.t('volume', { n: this.num(n) })) : this.t('all');
    }

    surahName(n) {
        const s = this.surahs[n - 1];
        return s ? (this.lang === 'ar' ? displayName(s.ar) : s.name) : String(n);
    }

    render() {
        const p = this.paper;
        return html`
            <bb-app-bar app="encyclopedia" home-link=${p ? './' : '/'}
                        subheading=${p ? p.title : this.data ? this.tn('papers', this.data.papers.length) : ''}></bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.load())
                : !this.data ? loadingView(this.t.bind(this))
                : p ? this.renderPaper(p) : this.renderIndex()}
            <bb-verse-modal></bb-verse-modal>
        `;
    }

    renderIndex() {
        const q = fold(this.filter);
        const papers = q ? this.data.papers.filter(p => p.key.includes(q)) : null;
        return html`
            <main>
                <p class="intro">${this.t('intro')}</p>
                <label class="search">${icon('search')}
                    <input type="search" placeholder=${this.t('search')} .value=${this.filter} @input=${e => (this.filter = e.target.value)} />
                </label>
                ${papers ? this.renderList(papers) : html`
                    <div class="seg" role="group">
                        ${TABS.map(t => html`<button aria-pressed=${this.tab === t} @click=${() => (this.tab = t)}>${this.t(t)}</button>`)}
                    </div>
                    ${this.tab === 'volumes' ? this.renderGroups(p => p.volume, v => this.volumeLabel(v), (a, b) => (a || 99) - (b || 99))
                        : this.tab === 'topics' ? this.renderGroups(p => p.topic || '—', t => t, (a, b) => a.localeCompare(b, 'ar'))
                        : this.tab === 'letters' ? this.renderLetters()
                        : this.renderVerseSearch()}`}
            </main>`;
    }

    renderGroups(keyOf, label, order) {
        const groups = new Map();
        for (const p of this.data.papers) {
            const k = keyOf(p);
            if (!groups.has(k)) groups.set(k, []);
            groups.get(k).push(p);
        }
        return [...groups.keys()].sort(order).map(k => html`
            <section class="group" id=${`g-${k}`}>
                <h2>${label(k)} <small>${this.tn('papers', groups.get(k).length)}</small></h2>
                ${this.renderList(groups.get(k))}
            </section>`);
    }

    renderLetters() {
        const letters = [...new Set(this.data.papers.map(p => p.letter).filter(Boolean))];
        return html`
            <nav class="letters">${letters.map(l => html`<a href=${`#g-${l}`} @click=${e => { e.preventDefault(); this.renderRoot.getElementById(`g-${l}`)?.scrollIntoView({ behavior: 'smooth' }); }}>${l}</a>`)}</nav>
            ${this.renderGroups(p => p.letter || '—', l => l, (a, b) => letters.indexOf(a) - letters.indexOf(b))}`;
    }

    renderList(papers, hits) {
        if (!papers.length) return html`<p class="empty">${this.t('none')}</p>`;
        return html`
            <div class="list">
                ${papers.map(p => html`
                    <a class="paper card" href=${`?p=${p.id}`} @click=${e => { e.preventDefault(); this.open(p); }}>
                        <span class="txt">
                            <strong>${p.title}</strong>
                            <small>${[p.topic, this.volumeLabel(p.volume), hits ? hits.get(p.id) : ''].filter(Boolean).join(' · ')}</small>
                        </span>
                        ${icon('chevron_right', 'flip')}
                    </a>`)}
            </div>`;
    }

    renderVerseSearch() {
        const { s, from } = this.range;
        const count = s ? this.surahs[s - 1]?.verses || 1 : 1;
        const to = Math.min(Math.max(this.range.to || count, from), count);
        const set = (k, v) => {
            const next = { ...this.range, [k]: Number(v) };
            if (k === 's') Object.assign(next, { from: 1, to: 0 });
            if (k === 'from' && next.to && next.to < next.from) next.to = next.from;
            this.range = next;
        };
        let results = [];
        const hits = new Map();
        if (s) {
            for (const p of this.data.papers) {
                const n = (p.verses[s] || []).filter(a => a >= from && a <= to).length;
                if (n) hits.set(p.id, this.t('hits', { n: this.num(n) }));
            }
            const count = id => (this.data.papers.find(x => x.id === id).verses[s] || []).filter(a => a >= from && a <= to).length;
            results = this.data.papers.filter(p => hits.has(p.id)).sort((a, b) => count(b.id) - count(a.id));
        }
        const opts = (n, sel) => Array.from({ length: n }, (_, i) => html`<option value=${i + 1} ?selected=${i + 1 === sel}>${this.num(i + 1)}</option>`);
        return html`
            <div class="verse-form">
                <label class="field"><span>${this.t('surah')}</span>
                    <select @change=${e => set('s', e.target.value)}>
                        <option value="0" ?selected=${!s}>—</option>
                        ${this.surahs.map(x => html`<option value=${x.n} ?selected=${x.n === s}>${this.num(x.n)}. ${this.surahName(x.n)}</option>`)}
                    </select></label>
                <label class="field"><span>${this.t('from')}</span>
                    <select ?disabled=${!s} @change=${e => set('from', e.target.value)}>${opts(count, from)}</select></label>
                <label class="field"><span>${this.t('to')}</span>
                    <select ?disabled=${!s} @change=${e => set('to', e.target.value)}>${opts(count, to)}</select></label>
            </div>
            ${s ? this.renderList(results, hits) : html`<p class="hint">${this.t('pickVerse')}</p>`}`;
    }

    renderPaper(p) {
        const link = `${location.origin}${location.pathname}?p=${p.id}`;
        const inVolume = this.data.papers.filter(x => x.volume === p.volume);
        const at = inVolume.indexOf(p);
        const [prev, next] = [inVolume[at - 1], inVolume[at + 1]];
        const same = this.sameVerses(p);
        const total = Object.values(p.verses).reduce((n, a) => n + a.length, 0);
        return html`
            <main>
                <header class="head">
                    <h1>${p.title}</h1>
                    <div class="chips">
                        <span class="chip">${icon('menu_book')}${this.volumeLabel(p.volume)}</span>
                        ${p.topic ? html`<button class="chip" @click=${() => { this.filter = p.topic; this.paperId = 0; }}>${p.topic}</button>` : ''}
                        ${p.letter ? html`<span class="chip">${p.letter}</span>` : ''}
                    </div>
                    <div class="actions">
                        <a class="btn" href=${p.url} target="_blank" rel="noopener">${this.t('read')}${icon('chevron_right', 'flip')}</a>
                        ${p.pdf ? html`<a class="btn ghost" href=${p.pdf} target="_blank" rel="noopener">${icon('download')}${this.t('pdf')}</a>` : ''}
                        <button class="btn ghost" @click=${() => shareContent({ title: p.title, text: `${p.title} — ${this.data.title}`, url: link })}>${icon('share')}${this.t('share')}</button>
                        <button class="btn ghost" @click=${() => copyText(`${p.title}\n${link}`)}>${icon('content_copy')}${this.t('copyLink')}</button>
                    </div>
                </header>
                ${p.outline.length ? html`
                    <section class="card card-pad">
                        <h3>${this.t('outline')}</h3>
                        <ol class="outline">${p.outline.map(x => html`<li>${x}</li>`)}</ol>
                    </section>` : ''}
                ${total ? html`
                    <section class="card card-pad">
                        <h3>${this.t('cited')} <small>· ${this.t('versesCount', { n: this.num(total) })} · ${this.t('tapVerse')}</small></h3>
                        ${Object.entries(p.verses).map(([s, ayahs]) => html`
                            <div class="vs-line">
                                <b>${this.surahName(Number(s))} <small>(${this.num(Number(s))})</small></b>
                                ${this.ayat?.[s] ? html`<div class="ayat" lang="ar">${this.runs(ayahs).map(([lo, hi], k) => html`
                                    ${k ? html`<span class="gap" aria-hidden="true">…</span>` : ''}
                                    <button @click=${() => this.showVerses(s, lo, hi)}>${Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)
                                        .map(n => html`${this.ayat[s][n - 1]} ${this.endMark(n)} `)}</button>`)}</div>`
                                : html`<div class="vs">${this.runs(ayahs).map(([lo, hi]) => html`
                                    <button @click=${() => this.showVerses(s, lo, hi)}>${lo === hi ? this.num(lo) : `${this.num(lo)}–${this.num(hi)}`}</button>`)}</div>`}
                            </div>`)}
                    </section>` : ''}
                ${p.related.length ? html`
                    <section class="card card-pad">
                        <h3>${this.t('related')}</h3>
                        <div class="chips" style="justify-content:flex-start">
                            ${p.related.map(r => html`<button class="chip" @click=${() => { this.filter = r; this.paperId = 0; }}>${r}</button>`)}
                        </div>
                    </section>` : ''}
                ${same.length ? html`
                    <section class="group">
                        <h2>${this.t('sameVerses')}</h2>
                        ${this.renderList(same.map(([o]) => o), new Map(same.map(([o, n]) => [o.id, this.t('shared', { n: this.num(n) })])))}
                    </section>` : ''}
                <nav class="pager">
                    ${prev ? html`<a class="btn ghost" href=${`?p=${prev.id}`} @click=${e => { e.preventDefault(); this.open(prev); }}>${icon('arrow_back', 'flip')}<span>${prev.title}</span></a>` : ''}
                    ${next ? html`<a class="btn ghost" href=${`?p=${next.id}`} @click=${e => { e.preventDefault(); this.open(next); }}><span>${next.title}</span>${icon('arrow_forward', 'flip')}</a>` : ''}
                </nav>
            </main>`;
    }
}

customElements.get('encyclopedia-app') || customElements.define('encyclopedia-app', EncyclopediaApp);
