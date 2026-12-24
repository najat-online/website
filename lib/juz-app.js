import { html, css } from './lit.js';
import { I18nElement, pick, viewPref, preferReel } from './i18n.js';
import { base, icon, contentPicker, loadingView, errorView } from './ui.js';
import { fetchJson } from './net.js';
import { store, setQuery, getQuery, saveProgress } from './store.js';
import { copyText, shareContent } from './share.js';
import { displayName, surahName, verseRef } from './verse-links.js';
import { appById } from './apps.js';
import './reel.js';

// One juz of whole surahs to learn (Juz ʿAmma, Tabārak, Qad Samiʿa). Each app subclasses JuzApp with
// `static juz = { id, first, last, order }` and its title, lead and fromEnd strings (see juzStrings); its
// colour is the registry's. The three are one card on the home page: a row of chips switches between them.
// The list shows which surahs are memorised (ticks kept on this device) in mushaf order or from the
// last surah up; ?s= opens a surah: Quran script, translations, recitation verse by verse from
// everyayah.com, and links to the same surah in the Quran reader, Muqri (listen and repeat) and Hifz.
const API = '/api/quran';
const EDITIONS = { ar: 'ara-quranuthmanihaf', en: 'eng-ummmuhammad', fr: 'fra-muhammadhamidul' };
const BISMILLAH = 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';
// The teaching recitation first: each verse slowly, easy to repeat.
const RECITERS = [
    { id: 'Husary_Muallim_128kbps', name: { en: 'Al-Husary (teaching)', ar: 'الحصري (المعلم)', fr: 'Al-Husary (enseignement)' } },
    { id: 'Alafasy_128kbps', name: { en: 'Mishary Alafasy', ar: 'مشاري العفاسي', fr: 'Mishary Alafasy' } },
    { id: 'Husary_128kbps', name: { en: 'Mahmoud Al-Husary', ar: 'محمود خليل الحصري', fr: 'Mahmoud Al-Husary' } },
    { id: 'Minshawy_Murattal_128kbps', name: { en: 'Al-Minshawi (Murattal)', ar: 'محمد صديق المنشاوي (مرتل)', fr: 'Al-Minshawi (Murattal)' } },
    { id: 'Abdul_Basit_Murattal_192kbps', name: { en: 'Abdul Basit (Murattal)', ar: 'عبد الباسط عبد الصمد (مرتل)', fr: 'Abdul Basit (Murattal)' } },
    { id: 'Muhammad_Ayyoub_128kbps', name: { en: 'Muhammad Ayyub', ar: 'محمد أيوب', fr: 'Muhammad Ayyoub' } }
];
const pad3 = n => String(n).padStart(3, '0');
// The juz that share this page, in mushaf order: the 28th, 29th and 30th.
const JUZ = [
    { id: 'qadsamia', n: 28, name: { en: 'Qad Samiʿa', ar: 'قد سمع', fr: 'Qad Samiʿa' } },
    { id: 'tabarak', n: 29, name: { en: 'Tabārak', ar: 'تبارك', fr: 'Tabārak' } },
    { id: 'juzamma', n: 30, name: { en: 'ʿAmma', ar: 'عمّ', fr: 'ʿAmma' } }
];

/** The strings every juz app shares, merged with the app's own title, lead and fromEnd. */
export function juzStrings(own) {
    const shared = {
        en: {
            memorised: '{a} of {b} surahs memorised', mark: 'Memorised', unmark: 'Not memorised yet', reset: 'Untick all',
            mushaf: 'Mushaf order',
            verses: { one: '{n} verse', many: '{n} verses' }, makkah: 'Meccan', madinah: 'Medinan',
            playAll: 'Listen to the surah', reciter: 'Reciter', tapHint: 'Tap a verse to hear it.',
            reader: 'Quran reader', muqri: 'Listen & repeat', hifz: 'Memorise the page', all: 'All surahs', juz: 'Juz', versesView: 'Translation', reelView: 'Reel',
            surah: 'Surah {n}'
        },
        ar: {
            memorised: 'حفظت {a} من {b} سورة', mark: 'محفوظة', unmark: 'لم أحفظها بعد', reset: 'إلغاء التحديد',
            mushaf: 'ترتيب المصحف',
            verses: { one: 'آية واحدة', two: 'آيتان', few: '{n} آيات', many: '{n} آية' }, makkah: 'مكية', madinah: 'مدنية',
            playAll: 'استمع إلى السورة', reciter: 'القارئ', tapHint: 'اضغط على آية لتسمعها.',
            reader: 'المصحف', muqri: 'استمع وردّد', hifz: 'احفظ الصفحة', all: 'كل السور', juz: 'الجزء', versesView: 'مع الترجمة', reelView: 'متتابع',
            surah: 'السورة {n}'
        },
        fr: {
            memorised: '{a} sourates sur {b} mémorisées', mark: 'Mémorisée', unmark: 'Pas encore mémorisée', reset: 'Tout décocher',
            mushaf: 'Ordre du mushaf',
            verses: { one: '{n} verset', many: '{n} versets' }, makkah: 'Mecquoise', madinah: 'Médinoise',
            playAll: 'Écouter la sourate', reciter: 'Récitateur', tapHint: 'Touchez un verset pour l’entendre.',
            reader: 'Lecteur du Coran', muqri: 'Écouter et répéter', hifz: 'Mémoriser la page', all: 'Toutes les sourates', juz: 'Juz', versesView: 'Traduction', reelView: 'Défilement',
            surah: 'Sourate {n}'
        }
    };
    return Object.fromEntries(Object.entries(shared).map(([l, v]) => [l, { ...v, ...own[l] }]));
}

export class JuzApp extends I18nElement {
    static properties = {
        surahs: { state: true },
        s: { state: true },
        verses: { state: true },
        done: { state: true },
        prefs: { state: true },
        playing: { state: true },
        paused: { state: true },
        error: { state: true }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) 96px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .meter { display: flex; align-items: center; gap: 10px; }
        .meter .track { flex: 1; height: 8px; border-radius: 4px; background: var(--bb-surface-2); overflow: hidden; }
        .meter .track span { display: block; height: 100%; background: var(--c); transition: width .3s; }
        .center { display: flex; justify-content: center; }
        .center .seg { width: min(100%, 420px); }

        /* The surah list, as in the Quran app: a grid of cards with a diamond number. */
        .list { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 10px; }
        .row { display: flex; align-items: center; gap: 2px; padding-inline-end: 4px; transition: border-color .2s, transform .2s; }
        .row:hover { border-color: var(--c); transform: translateY(-1px); }
        .row a { flex: 1; min-width: 0; display: flex; align-items: center; gap: 14px; padding: 14px; padding-inline-end: 6px; }
        .badge { width: 40px; height: 40px; flex: none; display: grid; place-items: center; border-radius: var(--bb-radius-sm); transform: rotate(45deg);
            background: var(--bb-surface-2); font-weight: 700; font-size: .85rem; transition: background-color .2s, color .2s; }
        .badge span { transform: rotate(-45deg); }
        .row:hover .badge, .row.done .badge { color: #fff; background: var(--c); }
        .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.35; }
        .txt strong { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .txt small, .end small { color: var(--bb-muted); font-size: .8rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .end { flex: none; text-align: end; display: flex; flex-direction: column; line-height: 1.3; }
        .end .quran { font-size: 1.35rem; line-height: 2; margin-top: -6px; }
        .tick.on { color: var(--ct); }

        .head { text-align: center; display: grid; gap: 6px; justify-items: center; }
        .head .quran { font-size: clamp(2rem, 1.5rem + 3vw, 3rem); line-height: 1.6; }
        .head small { color: var(--bb-muted); }
        a.chip:hover { border-color: var(--c); }
        .chip.on { background: var(--c); border-color: var(--c); color: #fff; }
        .player { padding: 12px 14px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
        .player .btn { background: var(--c); }
        .player label { flex: 1 1 200px; display: flex; align-items: center; gap: 8px; min-width: 0; color: var(--bb-muted); font-size: .9rem; }
        .player select { flex: 1; min-width: 0; padding: 8px 10px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border); background: var(--bb-surface); }
        .hint { color: var(--bb-muted); font-size: .85rem; text-align: center; }
        .bismillah { font-family: var(--bb-font-quran); font-size: 1.6rem; text-align: center; line-height: 2; }
        .verses { display: grid; }
        .verse { padding: 16px 4px; border-bottom: 1px solid var(--bb-border); display: grid; gap: 8px; cursor: pointer; border-radius: var(--bb-radius-sm);
            transition: background-color .2s; }
        .verse:hover { background: var(--bb-surface); }
        .verse.playing { background: color-mix(in srgb, var(--c) 10%, transparent); }
        .verse .ar { font-family: var(--bb-font-quran); font-size: clamp(1.45rem, 5vw, 1.9rem); line-height: 2.1; direction: rtl; text-align: right; }
        .verse.playing .ar { color: var(--ct); }
        .verse .tr { line-height: 1.7; color: var(--bb-muted); }
        .verse .tr b { color: var(--ct); font-size: .85em; margin-inline-end: 4px; }
        .end-mark { display: inline-grid; place-items: center; margin: 0 .12em; white-space: nowrap; font-family: var(--bb-font-quran); color: var(--ct); }
        .end-mark::before { content: '۝'; grid-area: 1 / 1; }
        .end-mark .n { grid-area: 1 / 1; font-family: var(--bb-font-ui); font-size: .55em; font-weight: 700; line-height: 1; transform: translateY(.5em); }
        .tools { display: flex; justify-content: center; gap: 6px; }
        .nav { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
        .nav .btn { flex: 1 1 140px; }
    `];

    constructor() {
        super();
        this.surahs = null;
        this.verses = null;
        this.playing = 0;
        this.paused = false;
        this.error = false;
        const { id, first, last, order } = this.constructor.juz;
        this.key = id;
        this.first = first;
        this.last = last;
        this.done = store.get(`${id}.done`, []);
        const saved = store.get(`${id}.prefs`, {});
        this.prefs = {
            order: ['nas', 'mushaf'].includes(saved.order) ? saved.order : order,
            view: viewPref() === 'auto' && ['reel', 'verses'].includes(saved.view) ? saved.view : preferReel() ? 'reel' : 'verses',
            reciter: RECITERS.some(r => r.id === saved.reciter) ? saved.reciter : RECITERS[0].id
        };
        const s = parseInt(getQuery('s'), 10);
        this.s = s >= first && s <= last ? s : 0;
        this.audio = new Audio();
        this.audio.preload = 'auto';
        this.audio.addEventListener('ended', () => this.next());
        this.audio.addEventListener('error', () => this.stop());
        this._pop = () => {
            const n = parseInt(getQuery('s'), 10);
            this.open(n >= this.first && n <= this.last ? n : 0, false);
        };
    }

    connectedCallback() {
        super.connectedCallback();
        this.style.setProperty('--c', appById(this.key)?.color || 'var(--bb-primary)');
        window.addEventListener('popstate', this._pop);
        this.load();
    }

    disconnectedCallback() {
        window.removeEventListener('popstate', this._pop);
        this.stop();
        super.disconnectedCallback();
    }

    async load() {
        this.error = false;
        try {
            const meta = await fetchJson(`${API}/surahs.json`);
            this.surahs = meta.surahs.slice(this.first - 1, this.last);
            if (this.s) await this.loadSurah();
            else this.remember();
        } catch (err) {
            console.error(`Failed to load ${this.key}:`, err);
            this.error = true;
        }
    }

    async loadSurah() {
        const n = this.s;
        this.verses = null;
        const [ar, en, fr] = await Promise.all(['ar', 'en', 'fr'].map(l => fetchJson(`${API}/editions/${EDITIONS[l]}/${n}.json`)));
        if (n !== this.s) return;
        this.verses = ar.chapter.map((v, i) => ({ n: v.verse, ar: v.text, en: en.chapter[i]?.text || '', fr: fr.chapter[i]?.text || '' }));
        this.remember();
    }

    /** Open a surah (0: the list), adding a history entry so Back returns to the list. */
    async open(n, push = true) {
        this.stop();
        this.s = n;
        if (push) {
            const url = n ? `?s=${n}` : location.pathname;
            history.pushState(null, '', url);
        }
        window.scrollTo(0, 0);
        try {
            if (n) await this.loadSurah();
            else this.remember();
        } catch (err) {
            console.error('Failed to load the surah:', err);
            this.error = true;
        }
    }

    get meta() {
        return this.s ? this.surahs[this.s - this.first] : null;
    }

    name(s, lang = this.lang) {
        return surahName(s, lang);
    }

    remember() {
        const s = this.meta;
        const title = Object.fromEntries(['ar', 'en', 'fr'].map(l => [l, this.constructor.strings[l].title]));
        if (!s) {
            saveProgress(this.key, title);
            return;
        }
        saveProgress(this.key, { ar: `${title.ar} · ${this.name(s, 'ar')}`, en: `${title.en} · ${s.name}`, fr: `${title.fr} · ${s.name}` });
    }

    savePrefs(patch) {
        this.prefs = { ...this.prefs, ...patch };
        store.set(`${this.key}.prefs`, this.prefs);
    }

    toggleDone(n) {
        const set = new Set(this.done);
        set.has(n) ? set.delete(n) : set.add(n);
        this.done = [...set].sort((a, b) => a - b);
        store.set(`${this.key}.done`, this.done);
    }

    /* ---------- audio ---------- */

    play(n) {
        this.playing = n;
        this.paused = false;
        this.audio.src = `https://everyayah.com/data/${this.prefs.reciter}/${pad3(this.s)}${pad3(n)}.mp3`;
        this.audio.play().catch(() => this.stop());
        this.renderRoot.querySelector(`#v${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    next() {
        if (this.playing && this.verses && this.playing < this.verses.length) this.play(this.playing + 1);
        else this.stop();
    }

    stop() {
        this.audio.pause();
        this.playing = 0;
        this.paused = false;
    }

    togglePlay() {
        if (!this.playing) return this.play(1);
        if (this.paused) {
            this.paused = false;
            this.audio.play().catch(() => this.stop());
        } else {
            this.paused = true;
            this.audio.pause();
        }
    }

    /* ---------- copy & share ---------- */

    text() {
        const s = this.meta;
        const shown = this.shown();
        const lines = this.verses.map(v => [shown.includes('ar') ? `${v.ar} (${this.num(v.n)})` : '',
            ...['en', 'fr'].filter(l => shown.includes(l)).map(l => `${v.n}. ${v[l]}`)].filter(Boolean).join('\n'));
        return `${this.name(s)}\n\n${lines.join('\n\n')}`;
    }

    /* ---------- views ---------- */

    renderList() {
        const list = this.prefs.order === 'nas' ? [...this.surahs].reverse() : this.surahs;
        const total = this.surahs.length;
        const ready = this.done.length;
        return html`
            <nav class="chips" aria-label=${this.t('juz')}>${JUZ.map(j => html`
                <a class="chip ${j.id === this.key ? 'on' : ''}" href=${appById(j.id)?.path || `/${j.id}/`} aria-current=${j.id === this.key ? 'page' : 'false'}>
                    <b>${this.num(j.n)}</b>${pick(j.name, this.lang)}</a>`)}</nav>
            <p class="lead">${this.t('lead')}</p>
            <div class="meter"><span>${this.t('memorised', { a: this.num(ready), b: this.num(total) })}</span>
                <span class="track"><span style="width:${(ready / total) * 100}%"></span></span>
                <button class="icon-btn" ?disabled=${!ready} title=${this.t('reset')} aria-label=${this.t('reset')}
                        @click=${() => { this.done = []; store.set(`${this.key}.done`, []); }}>${icon('restart_alt')}</button></div>
            <div class="center"><div class="seg" role="group">
                ${['nas', 'mushaf'].map(o => html`<button aria-pressed=${this.prefs.order === o} @click=${() => this.savePrefs({ order: o })}>
                    ${icon(o === 'nas' ? 'arrow_upward' : 'arrow_downward')}<span>${this.t(o === 'nas' ? 'fromEnd' : 'mushaf')}</span></button>`)}
            </div></div>
            <ol class="list">${list.map(s => {
                const on = this.done.includes(s.n);
                return html`<li class="row card ${on ? 'done' : ''}">
                    <a href="?s=${s.n}" @click=${e => { e.preventDefault(); this.open(s.n); }}>
                        <span class="badge"><span>${this.num(s.n)}</span></span>
                        <span class="txt"><strong>${this.lang === 'ar' ? displayName(s.ar) : s.name}</strong>
                            <small>${this.lang === 'ar' ? s.name : pick(s, this.lang)} · ${this.t(s.place)}</small></span>
                        <span class="end">
                            ${this.lang === 'ar' ? '' : html`<span class="quran" lang="ar">${s.ar}</span>`}
                            <small>${this.tn('verses', s.verses)}</small>
                        </span>
                    </a>
                    <button class="icon-btn tick ${on ? 'on' : ''}" aria-pressed=${on} title=${this.t(on ? 'mark' : 'unmark')} aria-label=${`${this.t('mark')} · ${this.name(s)}`}
                            @click=${() => this.toggleDone(s.n)}>${icon(on ? 'check_circle' : 'radio_button_unchecked', on ? 'fill' : '')}</button>
                </li>`;
            })}</ol>`;
    }

    endMark(n) {
        const d = String(n).replace(/\d/g, x => '٠١٢٣٤٥٦٧٨٩'[x]);
        return html`<span class="end-mark" role="img" aria-label=${d}><span class="n">${d}</span></span>`;
    }

    renderSurah() {
        const s = this.meta;
        const on = this.done.includes(s.n);
        const shown = this.shown();
        const prev = s.n > this.first ? this.surahs[s.n - 1 - this.first] : null;
        const next = s.n < this.last ? this.surahs[s.n + 1 - this.first] : null;
        return html`
            <header class="head">
                <span class="quran" lang="ar">${s.ar}</span>
                ${this.lang === 'ar' ? '' : html`<h1 style="font-size:1.2rem">${s.n}. ${s.name}</h1>`}
                <small>${this.lang === 'ar' ? '' : `${pick(s, this.lang)} · `}${this.tn('verses', s.verses)} · ${this.t(s.place)}</small>
                <div class="chips">
                    <button class="chip ${on ? 'on' : ''}" aria-pressed=${on} @click=${() => this.toggleDone(s.n)}>
                        ${icon(on ? 'check_circle' : 'radio_button_unchecked')}${this.t(on ? 'mark' : 'unmark')}</button>
                    <a class="chip" href="/al-quran-al-karim/?chapter=${s.n}">${icon('menu_book')}${this.t('reader')}</a>
                    <a class="chip" href="/al-muqri/?chapter=${s.n}">${icon('record_voice_over')}${this.t('muqri')}</a>
                    <a class="chip" href="/al-mushaf-al-muhaffiz/?page=${s.page}">${icon('psychology')}${this.t('hifz')}</a>
                </div>
            </header>
            ${contentPicker(this)}
            <div class="center"><div class="seg" role="group">
                ${[['verses', 'translate'], ['reel', 'view_carousel']].map(([v, ic]) => html`
                    <button aria-pressed=${this.prefs.view === v} @click=${() => this.savePrefs({ view: v })}>${icon(ic)}<span>${this.t(`${v}View`)}</span></button>`)}
            </div></div>
            <div class="player card">
                <button class="btn" @click=${() => this.togglePlay()}>
                    ${icon(this.playing && !this.paused ? 'pause' : 'play_arrow')}${this.playing && !this.paused ? this.t('pause') : this.t('playAll')}</button>
                ${this.playing ? html`<button class="icon-btn" title=${this.t('close')} aria-label=${this.t('close')} @click=${() => this.stop()}>${icon('stop')}</button>` : ''}
                <label><span>${this.t('reciter')}</span>
                    <select @change=${e => { this.savePrefs({ reciter: e.target.value }); if (this.playing) this.play(this.playing); }}>
                        ${RECITERS.map(r => html`<option value=${r.id} ?selected=${r.id === this.prefs.reciter}>${pick(r.name, this.lang)}</option>`)}
                    </select></label>
            </div>
            ${this.prefs.view === 'reel' ? '' : html`<p class="hint">${this.t('tapHint')}</p>`}
            ${!this.verses ? loadingView(this.t.bind(this)) : this.prefs.view === 'reel' ? html`
                <bb-reel key=${this.key} no-reading font="quran" style="height:min(70vh, 640px)"
                         share-title=${this.name(s)} .langs=${['ar', 'en', 'fr']}
                         .items=${this.verses.map(v => ({ text: v.ar, subs: { en: v.en, fr: v.fr }, ref: verseRef(s, v.n, v.n, this.lang) }))}
                         .index=${Math.max(0, (this.playing || 1) - 1)} ?driven=${!!this.playing}></bb-reel>` : html`
                <div class="bismillah" lang="ar">${BISMILLAH}</div>
                <div class="verses">${this.verses.map(v => html`
                    <article id="v${v.n}" class="verse ${v.n === this.playing ? 'playing' : ''}" @click=${() => this.play(v.n)}>
                        ${shown.includes('ar') ? html`<p class="ar" lang="ar">${v.ar} ${this.endMark(v.n)}</p>` : ''}
                        ${['en', 'fr'].filter(l => shown.includes(l)).map(l => html`<p class="tr" lang=${l} dir="ltr"><b>${v.n}</b>${v[l]}</p>`)}
                    </article>`)}
                </div>
                <div class="tools">
                    <button class="icon-btn" title=${this.t('copy')} aria-label=${this.t('copy')} @click=${() => copyText(`${this.text()}\n\n${location.href}`)}>${icon('content_copy')}</button>
                    <button class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')} @click=${() => shareContent({ title: this.name(s), text: this.text() })}>${icon('share')}</button>
                </div>`}
            <nav class="nav">
                ${prev ? html`<a class="btn ghost" href="?s=${prev.n}" @click=${e => { e.preventDefault(); this.open(prev.n); }}>${icon('arrow_back', 'flip')}${this.name(prev)}</a>` : ''}
                <a class="btn ghost" href="./" @click=${e => { e.preventDefault(); this.open(0); }}>${icon('format_list_numbered')}${this.t('all')}</a>
                ${next ? html`<a class="btn ghost" href="?s=${next.n}" @click=${e => { e.preventDefault(); this.open(next.n); }}>${this.name(next)}${icon('arrow_forward', 'flip')}</a>` : ''}
            </nav>`;
    }

    render() {
        const s = this.surahs && this.meta;
        return html`
            <bb-app-bar app=${this.key} heading=${this.t('title')} home-link=${s ? './' : '/'} langs=${s ? 'ar,en,fr' : ''} subheading=${s ? this.name(s) : ''}></bb-app-bar>
            <main>
                ${this.error
                    ? errorView(this.t.bind(this), () => this.load())
                    : !this.surahs ? loadingView(this.t.bind(this)) : s ? this.renderSurah() : this.renderList()}
            </main>`;
    }
}
