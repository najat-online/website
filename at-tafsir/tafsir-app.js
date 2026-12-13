import { html, css } from '../lib/lit.js';
import { freshUrl } from '../lib/apps.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import { linkVerses, loadSurahs, verseStyles, displayName, verseRef } from '../lib/verse-links.js';
import '../lib/verse-modal.js';

// Classical Arabic tafsirs, verse by verse (data in /api/tafsir, built by scripts/fetch_tafsir.py:
// each surah is split in small files of [from, to, text] so only the part shown is loaded).
// ?s= surah, ?v= verse, ?t= tafsir. Verse references in the commentary open <bb-verse-modal>.
const QURAN = '/api/quran/editions/ara-quranuthmanihaf';
// «الجامع لأحكام القرآن (تفسير القرطبي)» → «القرطبي», short enough for a chip
const short = name => (name.match(/\(([^)]+)\)/)?.[1] ?? name).replace(/^تفسير /, '');
const fold = s => String(s).toLowerCase().normalize('NFD')
    .replace(/[̀-ًͯ-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');

export class TafsirApp extends I18nElement {
    static properties = {
        tafsirs: { state: true },
        surahs: { state: true },
        error: { state: true },
        filter: { state: true },
        tab: { state: true },
        surah: { state: true },
        verse: { state: true },
        tafsir: { state: true },
        group: { state: true },
        verses: { state: true },
        loading: { state: true },
        size: { state: true }
    };

    static strings = {
        en: {
            intro: 'The classical tafsirs of the Quran, in Arabic, verse by verse. Choose a surah.',
            search: 'Search a surah', verse: 'Verse', prev: 'Previous verses', next: 'Next verses', died: 'd. {y} AH',
            missing: 'This tafsir has no comment on this verse.', size: 'Text size',
            note: 'The tafsirs are in Arabic. Their notes from modern printed editions are not included.',
            verses: '{n} verses', surahs: 'Surahs', juz: 'Juz', juzN: 'Juz {n}', startsAt: 'Starts at {s}', continue: 'Continue reading'
        },
        ar: {
            intro: 'كتب التفسير المعتمدة لدى أهل العلم، آيةً آية. اختر السورة.',
            search: 'ابحث عن سورة', verse: 'الآية', prev: 'الآيات السابقة', next: 'الآيات التالية', died: 'ت {y} هـ',
            missing: 'لا تعليق لهذا التفسير على هذه الآية.', size: 'حجم الخط',
            note: 'التفاسير بالعربية، دون حواشي المحققين في الطبعات الحديثة.',
            verses: { one: 'آية واحدة', two: 'آيتان', few: '{n} آيات', many: '{n} آية' },
            surahs: 'السور', juz: 'الأجزاء', juzN: 'الجزء {n}', startsAt: 'يبدأ من {s}', continue: 'تابع القراءة'
        },
        fr: {
            intro: 'Les tafsirs classiques du Coran, en arabe, verset par verset. Choisissez une sourate.',
            search: 'Chercher une sourate', verse: 'Verset', prev: 'Versets précédents', next: 'Versets suivants', died: 'm. {y} H',
            missing: 'Ce tafsir ne commente pas ce verset.', size: 'Taille du texte',
            note: 'Les tafsirs sont en arabe, sans les notes des éditions imprimées modernes.',
            verses: '{n} versets', surahs: 'Sourates', juz: 'Juz', juzN: 'Juz {n}', startsAt: 'Commence à {s}', continue: 'Reprendre la lecture'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #3e65a8; }
        main { max-width: var(--bb-page-wide); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        main.index { max-width: 900px; padding-top: 18px; }
        .head { text-align: center; padding: 18px 0 8px; display: grid; gap: 8px; }
        .head .quran { font-size: 2.6rem; color: var(--ct); line-height: 1.6; }
        .note { color: var(--bb-muted); text-align: center; line-height: 1.7; }
        .note { font-size: .85rem; }
        .list { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 10px; }
        .surah { display: flex; align-items: center; gap: 14px; padding: 14px; color: var(--bb-text); transition: border-color .2s, transform .2s; }
        .surah:hover { border-color: var(--c); transform: translateY(-1px); }
        .surah:hover .badge { background: var(--c); color: #fff; }
        .badge {
            width: 40px; height: 40px; flex: none; display: grid; place-items: center; border-radius: var(--bb-radius-sm); transform: rotate(45deg);
            background: var(--bb-surface-2); font-weight: 700; font-size: .85rem; transition: background-color .2s, color .2s;
        }
        .badge span { transform: rotate(-45deg); }
        .surah .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.35; }
        .surah .txt strong { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .surah .txt small { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .surah .txt small, .surah .end small { color: var(--bb-muted); font-size: .8rem; }
        .surah .end { flex: none; text-align: end; display: flex; flex-direction: column; line-height: 1.3; }
        .surah .end .quran { font-size: 1.35rem; line-height: 2; margin-top: -6px; }
        .tabs { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
        .tabs .seg { width: 240px; }
        .resume { display: inline-flex; align-items: center; gap: 6px; color: var(--ct); font-weight: 600; font-size: .92rem; }
        .juz { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; }
        .juz a { padding: 14px 16px; display: flex; flex-direction: column; gap: 2px; color: var(--bb-text); transition: border-color .2s; }
        .juz a:hover { border-color: var(--c); }
        .juz small { color: var(--bb-muted); }
        .tafsirs { display: flex; justify-content: center; }
        .tafsirs .seg { width: min(100%, 480px); }
        .nav { display: flex; align-items: center; gap: 8px; }
        .nav select { flex: 1; min-width: 0; min-height: 42px; padding: 0 10px; border-radius: var(--bb-radius-sm);
            border: 1px solid var(--bb-border); background: var(--bb-surface); color: var(--bb-text); }
        .verses { padding: 16px 18px; font-family: var(--bb-font-quran); font-size: 1.6rem; line-height: 2.1; text-align: right; direction: rtl; }
        .verses .mark { color: var(--ct); padding: 0 .12em; white-space: nowrap; }
        .comment { padding: 18px; display: grid; gap: 10px; }
        .comment header { display: flex; align-items: center; gap: 8px; color: var(--bb-muted); font-size: .85rem; }
        .comment header strong { flex: 1; color: var(--bb-text); font-size: .95rem; }
        .text { font-family: var(--bb-font-ar); font-size: calc(1.08rem * var(--scale, 1)); line-height: 2.05; white-space: pre-line; text-align: justify; }
        .pager { display: flex; gap: 10px; }
        .pager .btn { flex: 1; justify-content: center; }
        .empty { color: var(--bb-muted); text-align: center; padding: 12px; }
    `, verseStyles];

    constructor() {
        super();
        this.filter = '';
        this.tab = 'surah';
        this.error = false;
        this.surah = parseInt(getQuery('s'), 10) || 0;
        this.verse = parseInt(getQuery('v'), 10) || 1;
        this.tafsir = getQuery('t') || store.get('tafsir.last', null);
        this.size = store.get('tafsir.size', 1);
        this.group = null;
        this.loading = false;
        this._onPop = () => {
            this.surah = parseInt(getQuery('s'), 10) || 0;
            this.verse = parseInt(getQuery('v'), 10) || 1;
            if (this.surah) this.show();
        };
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('popstate', this._onPop);
        loadSurahs().then(() => this.requestUpdate(), () => {});
        this.load();
    }

    disconnectedCallback() {
        window.removeEventListener('popstate', this._onPop);
        super.disconnectedCallback();
    }

    async load() {
        this.error = false;
        try {
            const [list, meta] = await Promise.all([fetchJson('/api/tafsir/tafsirs.json'), fetchJson('/api/quran/surahs.json')]);
            this.tafsirs = list.tafsirs;
            this.surahs = meta.surahs;
            this.juz = meta.juz;
            if (!this.tafsirs.some(t => t.id === this.tafsir)) this.tafsir = this.tafsirs[0]?.id;
            if (this.surah) await this.show();
        } catch (err) {
            console.error('Failed to load the tafsirs:', err);
            this.error = true;
        }
    }

    get meta() {
        return this.surahs?.[this.surah - 1];
    }

    /** Load the part of the surah that holds the verse, and the verses of its group. */
    async show() {
        const s = this.surah, v = Math.min(Math.max(1, this.verse), this.meta.verses), id = this.tafsir;
        this.verse = v;
        this.loading = true;
        try {
            const index = await fetchJson(`/api/tafsir/${id}/index.json`);
            const starts = index[s] || [];
            let k = 0;
            starts.forEach((first, i) => { if (first <= v) k = i; });
            const [part, text] = await Promise.all([
                starts.length ? fetchJson(`/api/tafsir/${id}/${s}-${k + 1}.json`) : [],
                fetchJson(`${QURAN}/${s}.json`)
            ]);
            if (s !== this.surah || id !== this.tafsir) return;
            this.group = part.find(([a, b]) => a <= v && v <= b) || null;
            const [a, b] = this.group || [v, v];
            this.verses = text.chapter.slice(a - 1, b);
            setQuery({ s, v, t: id });
            store.set('tafsir.last', id);
            saveProgress('tafsir', { ar: verseRef(this.meta, a, a, 'ar'), en: verseRef(this.meta, a, a, 'en'), fr: verseRef(this.meta, a, a, 'fr') });
        } catch (err) {
            console.error('Failed to load the tafsir:', err);
            this.error = true;
        } finally {
            this.loading = false;
        }
    }

    open(s, v = 1) {
        this.surah = s;
        this.verse = v;
        this.filter = '';
        history.pushState(null, '', `?s=${s}&v=${v}&t=${this.tafsir}`);
        scrollTo(0, 0);
        this.show();
    }

    go(v) {
        this.verse = v;
        this.show();
        scrollTo({ top: 0, behavior: 'smooth' });
    }

    choose(id) {
        this.tafsir = id;
        this.show();
    }

    setSize(d) {
        this.size = Math.min(1.5, Math.max(0.85, Math.round((this.size + d) * 100) / 100));
        store.set('tafsir.size', this.size);
    }

    get current() {
        return this.tafsirs?.find(t => t.id === this.tafsir);
    }

    ref() {
        const [a, b] = this.group || [this.verse, this.verse];
        return verseRef(this.meta, a, b, this.lang);
    }

    render() {
        return html`
            <bb-app-bar app="tafsir" home-link=${this.surah ? './' : '/'}
                        subheading=${this.surah && this.meta ? this.ref() : this.current ? pick(this.current.name, this.lang) : ''}>
                ${this.surah && this.group ? html`
                    <button slot="actions" class="icon-btn" @click=${() => this.setSize(-0.1)} title=${this.t('size')} aria-label=${this.t('size')}>${icon('text_decrease')}</button>
                    <button slot="actions" class="icon-btn" @click=${() => this.setSize(0.1)} title=${this.t('size')} aria-label=${this.t('size')}>${icon('text_increase')}</button>` : ''}
            </bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.load())
                : !this.tafsirs || !this.surahs ? loadingView(this.t.bind(this))
                : this.surah ? this.renderReader() : this.renderIndex()}
            <bb-verse-modal></bb-verse-modal>
        `;
    }

    renderIndex() {
        const q = fold(this.filter.trim());
        const list = this.surahs.filter(s => !q || String(s.n) === q || [s.name, s.en, s.fr, s.ar].some(x => fold(x).includes(q)));
        const last = store.get('progress', {}).tafsir;
        return html`
            <main class="index">
                <div class="head">
                    <div class="quran">التفسير</div>
                    <p class="intro">${this.t('intro')}</p>
                </div>
                <label class="search">${icon('search')}
                    <input type="search" placeholder=${this.t('search')} .value=${this.filter} @input=${e => { this.filter = e.target.value; this.tab = 'surah'; }} />
                </label>
                ${this.renderTafsirs()}
                <div class="tabs">
                    <div class="seg" role="group">
                        <button aria-pressed=${this.tab === 'surah'} @click=${() => (this.tab = 'surah')}>${this.t('surahs')}</button>
                        <button aria-pressed=${this.tab === 'juz'} @click=${() => (this.tab = 'juz')}>${this.t('juz')}</button>
                    </div>
                    ${last ? html`<a class="resume" href=${freshUrl('tafsir', last.url)}>${icon('bookmark', 'fill')}${this.t('continue')} · ${pick(last.label, this.lang)}</a>` : ''}
                </div>
                ${this.tab === 'surah' ? html`
                    <div class="list">
                        ${list.map(s => html`
                            <a class="surah card" href=${`?s=${s.n}&v=1&t=${this.tafsir}`} @click=${e => { e.preventDefault(); this.open(s.n); }}>
                                <span class="badge"><span>${this.num(s.n)}</span></span>
                                <span class="txt">
                                    <strong>${this.lang === 'ar' ? displayName(s.ar) : s.name}</strong>
                                    <small>${this.lang === 'ar' ? s.name : pick(s, this.lang)}</small>
                                </span>
                                <span class="end">
                                    ${this.lang === 'ar' ? '' : html`<span class="quran">${s.ar}</span>`}
                                    <small>${this.tn('verses', s.verses)}</small>
                                </span>
                            </a>`)}
                    </div>` : html`
                    <div class="juz">
                        ${this.juz.map(([c, v], i) => {
                            const s = this.surahs[c - 1];
                            return html`
                                <a class="card" href=${`?s=${c}&v=${v}&t=${this.tafsir}`} @click=${e => { e.preventDefault(); this.open(c, v); }}>
                                    <strong>${this.t('juzN', { n: this.num(i + 1) })}</strong>
                                    <small>${this.t('startsAt', { s: verseRef(s, v, v, this.lang) })}</small>
                                </a>`;
                        })}
                    </div>`}
                <p class="note">${this.t('note')}</p>
            </main>`;
    }

    renderTafsirs() {
        return html`
            <div class="tafsirs"><div class="seg" role="group">
                ${this.tafsirs.map(t => html`
                    <button aria-pressed=${t.id === this.tafsir} @click=${() => this.choose(t.id)} lang="ar" title=${pick(t.name, 'ar')}><span>${short(pick(t.name, 'ar'))}</span></button>`)}
            </div></div>`;
    }

    renderReader() {
        const m = this.meta;
        const [a, b] = this.group || [this.verse, this.verse];
        const options = Array.from({ length: m.verses }, (_, i) => html`<option value=${i + 1} ?selected=${i + 1 === this.verse}>${this.t('verse')} ${this.num(i + 1)}</option>`);
        const comment = this.group?.[2];
        return html`
            <main style=${`--scale:${this.size}`}>
                ${this.renderTafsirs()}
                <div class="nav">
                    <button class="icon-btn" ?disabled=${a <= 1} @click=${() => this.go(a - 1)} aria-label=${this.t('prev')} title=${this.t('prev')}>${icon('chevron_left', 'flip')}</button>
                    <select @change=${e => this.go(Number(e.target.value))} aria-label=${this.t('verse')}>${options}</select>
                    <button class="icon-btn" ?disabled=${b >= m.verses} @click=${() => this.go(b + 1)} aria-label=${this.t('next')} title=${this.t('next')}>${icon('chevron_right', 'flip')}</button>
                </div>
                ${this.loading && !this.verses ? loadingView(this.t.bind(this)) : html`
                    <section class="verses card" lang="ar">
                        ${(this.verses || []).map(x => html`${x.text} <span class="mark">﴿${this.num(x.verse)}﴾</span> `)}
                    </section>
                    <section class="comment card">
                        <header>
                            ${icon('menu_book')}<strong lang="ar">${pick(this.current.name, 'ar')}</strong>
                            <span>${this.t('died', { y: this.num(this.current.died) })}</span>
                        </header>
                        ${comment ? html`<div class="text" lang="ar" dir="rtl">${linkVerses(comment, (s, f, t) => this.renderRoot.querySelector('bb-verse-modal').open(s, f, t), this.surah)}</div>`
                            : html`<p class="empty">${this.t('missing')}</p>`}
                        ${comment ? html`<div class="pager">
                            <button class="btn ghost" @click=${() => copyText(`${this.ref()}\n${pick(this.current.name, 'ar')}\n\n${comment}`)}>${icon('content_copy')}${this.t('copy')}</button>
                            <button class="btn ghost" @click=${() => shareContent({ title: `${pick(this.current.name, this.lang)} · ${this.ref()}`, text: comment.slice(0, 400), url: location.href })}>${icon('share')}${this.t('share')}</button>
                        </div>` : ''}
                    </section>
                    <div class="pager">
                        ${a > 1 ? html`<button class="btn ghost" @click=${() => this.go(a - 1)}>${icon('arrow_back', 'flip')}${this.t('prev')}</button>` : ''}
                        ${b < m.verses ? html`<button class="btn ghost" @click=${() => this.go(b + 1)}>${this.t('next')}${icon('arrow_forward', 'flip')}</button>` : ''}
                    </div>`}
            </main>`;
    }
}

customElements.get('tafsir-app') || customElements.define('tafsir-app', TafsirApp);
