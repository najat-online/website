import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { shareContent } from '../lib/share.js';
import { displayName, surahName } from '../lib/verse-links.js';

// Whole-surah recitations of the reciters of mp3quran.net (list in /api/recitations/reciters.json,
// built by scripts/fetch_recitations.py; the audio streams from their servers: <server>001.mp3).
// ?r= reciter, ?m= recitation, ?s= surah. Favourites and the last surah are kept on the device.
const pad3 = n => String(n).padStart(3, '0');
const fold = s => String(s).toLowerCase().normalize('NFD')
    .replace(/[̀-ًͯ-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');

export class RecitationsApp extends I18nElement {
    static properties = {
        reciters: { state: true },
        surahs: { state: true },
        error: { state: true },
        filter: { state: true },
        reciter: { state: true },
        moshaf: { state: true },
        playing: { state: true },
        state: { state: true },
        time: { state: true },
        favourites: { state: true }
    };

    static strings = {
        en: {
            intro: 'Whole surahs recited by {n} reciters, in the different riwayat. Choose a reciter, then a surah.',
            search: 'Search a reciter', favourites: 'Favourites', all: 'All reciters', recitations: '{n} recitations',
            complete: 'Complete Quran', some: '{n} surahs', favourite: 'Add to favourites', unfavourite: 'Remove from favourites',
            verses: '{n} verses', surahFilter: 'Search a surah', none: 'No reciter matches.', loading: 'Loading…', failed: 'This recitation does not answer. Try another one.'
        },
        ar: {
            intro: 'سور كاملة بأصوات {n} قارئاً وبروايات مختلفة. اختر القارئ ثم السورة.',
            search: 'ابحث عن قارئ', favourites: 'المفضلة', all: 'جميع القرّاء',
            recitations: { one: 'تلاوة واحدة', two: 'تلاوتان', few: '{n} تلاوات', many: '{n} تلاوة' },
            complete: 'المصحف كاملاً', some: { one: 'سورة واحدة', two: 'سورتان', few: '{n} سور', many: '{n} سورة' },
            verses: { one: 'آية واحدة', two: 'آيتان', few: '{n} آيات', many: '{n} آية' },
            favourite: 'أضف إلى المفضلة', unfavourite: 'أزل من المفضلة', surahFilter: 'ابحث عن سورة',
            none: 'لا يوجد قارئ مطابق.', loading: 'جارٍ التحميل…', failed: 'هذه التلاوة لا تستجيب، جرّب تلاوة أخرى.'
        },
        fr: {
            intro: 'Des sourates entières récitées par {n} récitateurs, selon les différentes lectures. Choisissez un récitateur, puis une sourate.',
            search: 'Chercher un récitateur', favourites: 'Favoris', all: 'Tous les récitateurs', recitations: '{n} récitations',
            complete: 'Coran complet', some: '{n} sourates', favourite: 'Ajouter aux favoris', unfavourite: 'Retirer des favoris',
            verses: '{n} versets', surahFilter: 'Chercher une sourate', none: 'Aucun récitateur ne correspond.', loading: 'Chargement…', failed: 'Cette récitation ne répond pas. Essayez-en une autre.'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #3e91a8; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) 130px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        h2 { font-size: var(--bb-h2, 1.05rem); display: flex; justify-content: space-between; align-items: baseline; margin-top: 6px; }
        h2 small { color: var(--bb-muted); font-weight: 500; }
        .list { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 8px; }
        .row { display: flex; align-items: center; gap: 8px; padding: 6px; padding-inline: 14px 6px; transition: border-color .2s; }
        .row:hover { border-color: var(--c); }
        .row a, .row .go { flex: 1; min-width: 0; display: flex; flex-direction: column; padding: 6px 0; text-align: start; color: var(--bb-text); }
        .row strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .row small { color: var(--bb-muted); font-size: .8rem; }
        .star { color: var(--bb-muted); }
        .star[aria-pressed="true"] { color: var(--bb-accent); }
        .head { display: grid; gap: 10px; justify-items: center; text-align: center; padding: 6px 0; }
        .head h1 { font-size: var(--bb-h1-sm, 1.5rem); }
        .moshafs { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
        .moshafs button[aria-pressed="true"] { background: var(--c); color: #fff; border-color: var(--c); }
        .surahs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr)); gap: 6px; }
        .surah { display: flex; align-items: center; gap: 12px; padding: 10px 14px; text-align: start; color: var(--bb-text); }
        .surah.on { border-color: var(--c); background: color-mix(in srgb, var(--c) 8%, var(--bb-elevated)); }
        .surah .n { min-width: 32px; height: 32px; border-radius: var(--bb-radius-sm); display: grid; place-items: center; background: var(--bb-surface-2); font-size: .8rem; font-weight: 700; }
        .surah .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; }
        .surah .txt small { color: var(--bb-muted); font-size: .78rem; }
        .surah .icon { color: var(--ct); }
        .empty { color: var(--bb-muted); text-align: center; padding: 12px; }

        .player {
            position: fixed; z-index: 40; inset-inline: 0; bottom: calc(14px + env(safe-area-inset-bottom)); margin: 0 auto;
            width: min(calc(100% - 2 * var(--bb-gutter)), 600px); display: grid; gap: 6px;
            padding: 10px 14px 12px; border-radius: var(--bb-radius-lg); background: var(--bb-text); color: var(--bb-bg); box-shadow: var(--bb-shadow-lg);
        }
        .player .top { display: flex; align-items: center; gap: 8px; }
        .player .now { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.3; }
        .player .now strong, .player .now small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .player .now small { opacity: .75; font-size: .78rem; }
        .player .icon-btn { color: var(--bb-bg); }
        .player .icon-btn.main { background: var(--c); color: #fff; width: 44px; height: 44px; }
        .player .seek { display: flex; align-items: center; gap: 10px; font-size: .75rem; opacity: .85; font-variant-numeric: tabular-nums; }
        .player input[type="range"] { flex: 1; accent-color: var(--c); }
    `];

    constructor() {
        super();
        this.reciters = null;
        this.error = false;
        this.filter = '';
        this.reciter = null;
        this.moshaf = null;
        this.playing = 0;
        this.state = 'idle'; // idle | loading | playing | paused | failed
        this.time = [0, 0];
        this.favourites = store.get('recitations.favourites', []);
        this.audio = new Audio();
        this.audio.preload = 'none';
        this.audio.addEventListener('playing', () => (this.state = 'playing'));
        this.audio.addEventListener('waiting', () => (this.state = 'loading'));
        this.audio.addEventListener('pause', () => this.state !== 'failed' && !this.audio.ended && (this.state = 'paused'));
        this.audio.addEventListener('error', () => this.playing && (this.state = 'failed'));
        this.audio.addEventListener('timeupdate', () => (this.time = [this.audio.currentTime, this.audio.duration || 0]));
        this.audio.addEventListener('ended', () => this.next());
        this._onPop = () => this.fromUrl();
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('popstate', this._onPop);
        this.load();
    }

    disconnectedCallback() {
        window.removeEventListener('popstate', this._onPop);
        this.audio.pause();
        super.disconnectedCallback();
    }

    async load() {
        this.error = false;
        try {
            const [data, meta] = await Promise.all([fetchJson('/api/recitations/reciters.json'), fetchJson('/api/quran/surahs.json')]);
            for (const r of data.reciters) r.key = fold(Object.values(r.name).join(' '));
            this.reciters = data.reciters;
            this.surahs = meta.surahs;
            this.fromUrl();
        } catch (err) {
            console.error('Failed to load the reciters:', err);
            this.error = true;
        }
    }

    fromUrl() {
        if (!this.reciters) return;
        const r = this.reciters.find(x => x.id === parseInt(getQuery('r'), 10)) || null;
        this.reciter = r;
        this.moshaf = r ? r.moshaf.find(m => m.id === parseInt(getQuery('m'), 10)) || r.moshaf[0] : null;
    }

    openReciter(r) {
        this.reciter = r;
        this.moshaf = r.moshaf[0];
        this.filter = '';
        history.pushState(null, '', `?r=${r.id}&m=${this.moshaf.id}`);
        scrollTo(0, 0);
    }

    available(m) {
        return m.surahs === 'all' ? this.surahs : this.surahs.filter(s => m.surahs.includes(s.n));
    }

    surahName(n) {
        return surahName(this.surahs[n - 1], this.lang);
    }

    play(n) {
        if (this.playing === n && this.current === this.moshaf) return this.toggle();
        this.current = this.moshaf;
        this.currentReciter = this.reciter;
        this.playing = n;
        this.state = 'loading';
        this.audio.src = `${this.current.server}${pad3(n)}.mp3`;
        this.audio.play().catch(() => (this.state = 'failed'));
        setQuery({ r: this.reciter.id, m: this.moshaf.id, s: n });
        store.set('recitations.last', { r: this.reciter.id, m: this.moshaf.id, s: n });
        saveProgress('recitations', `${pick(this.reciter.name, this.lang)} · ${this.surahName(n)}`);
        this.mediaSession();
    }

    toggle() {
        if (this.audio.paused) this.audio.play().catch(() => (this.state = 'failed'));
        else this.audio.pause();
    }

    step(dir) {
        if (!this.current) return;
        const list = this.available(this.current).map(s => s.n);
        const i = list.indexOf(this.playing) + dir;
        if (i >= 0 && i < list.length) {
            const keep = this.moshaf;
            this.moshaf = this.current;
            this.play(list[i]);
            this.moshaf = keep;
        } else if (dir > 0) {
            this.state = 'paused';
        }
    }

    next() {
        this.step(1);
    }

    seek(v) {
        if (this.audio.duration) this.audio.currentTime = Number(v);
    }

    toggleFavourite(r) {
        const set = new Set(this.favourites);
        set.has(r.id) ? set.delete(r.id) : set.add(r.id);
        this.favourites = [...set];
        store.set('recitations.favourites', this.favourites);
    }

    mediaSession() {
        if (!('mediaSession' in navigator)) return;
        navigator.mediaSession.metadata = new MediaMetadata({
            title: this.surahName(this.playing), artist: pick(this.currentReciter.name, this.lang), album: pick(this.current.name, this.lang)
        });
        const on = (a, fn) => { try { navigator.mediaSession.setActionHandler(a, fn); } catch { /* unsupported */ } };
        on('play', () => this.toggle());
        on('pause', () => this.toggle());
        on('nexttrack', () => this.step(1));
        on('previoustrack', () => this.step(-1));
    }

    clock(s) {
        if (!isFinite(s)) return '--:--';
        const t = Math.floor(s), h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), sec = t % 60;
        const two = n => String(n).padStart(2, '0');
        return this.digitsIn(h ? `${h}:${two(m)}:${two(sec)}` : `${m}:${two(sec)}`);
    }

    render() {
        const r = this.reciter;
        return html`
            <bb-app-bar app="recitations" home-link=${r ? './' : '/'}
                        subheading=${r ? pick(r.name, this.lang) : this.reciters ? this.tn('recitations', this.reciters.reduce((n, x) => n + x.moshaf.length, 0)) : ''}>
                ${r ? html`<button slot="actions" class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')}
                    @click=${() => shareContent({ title: pick(r.name, this.lang), url: location.href })}>${icon('share')}</button>` : ''}
            </bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.load())
                : !this.reciters ? loadingView(this.t.bind(this))
                : r ? this.renderReciter(r) : this.renderList()}
            ${this.playing ? this.renderPlayer() : ''}
        `;
    }

    renderList() {
        const q = fold(this.filter.trim());
        const list = (q ? this.reciters.filter(r => r.key.includes(q)) : this.reciters)
            .slice().sort((a, b) => pick(a.name, this.lang).localeCompare(pick(b.name, this.lang), this.lang));
        const favs = this.reciters.filter(r => this.favourites.includes(r.id));
        const rows = rs => html`<div class="list">${rs.map(x => this.renderRow(x))}</div>`;
        return html`
            <main>
                <p class="intro">${this.t('intro', { n: this.num(this.reciters.length) })}</p>
                <label class="search">${icon('search')}
                    <input type="search" placeholder=${this.t('search')} .value=${this.filter} @input=${e => (this.filter = e.target.value)} />
                </label>
                ${!q && favs.length ? html`<h2>${this.t('favourites')} <small>${this.num(favs.length)}</small></h2>${rows(favs)}` : ''}
                <h2>${this.t('all')} <small>${this.num(list.length)}</small></h2>
                ${list.length ? rows(list) : html`<p class="empty">${this.t('none')}</p>`}
            </main>`;
    }

    renderRow(r) {
        const fav = this.favourites.includes(r.id);
        const complete = r.moshaf.some(m => m.surahs === 'all');
        return html`
            <div class="row card">
                <a href=${`?r=${r.id}`} @click=${e => { e.preventDefault(); this.openReciter(r); }}>
                    <strong dir="auto">${pick(r.name, this.lang)}</strong>
                    <small>${this.tn('recitations', r.moshaf.length)}${complete ? ` · ${this.t('complete')}` : ''}</small>
                </a>
                <button class="icon-btn star" aria-pressed=${fav} @click=${() => this.toggleFavourite(r)}
                        title=${fav ? this.t('unfavourite') : this.t('favourite')} aria-label=${fav ? this.t('unfavourite') : this.t('favourite')}>
                    ${icon('star', fav ? 'fill' : '')}</button>
            </div>`;
    }

    renderReciter(r) {
        const m = this.moshaf;
        const q = fold(this.filter.trim());
        const surahs = this.available(m).filter(s => !q || String(s.n) === q || [s.name, s.en, s.fr, s.ar].some(x => fold(x).includes(q)));
        return html`
            <main>
                <header class="head">
                    <h1 dir="auto">${pick(r.name, this.lang)}</h1>
                    <div class="moshafs" role="group">
                        ${r.moshaf.map(x => html`
                            <button class="chip" aria-pressed=${x === m} dir="auto"
                                    @click=${() => { this.moshaf = x; setQuery({ r: r.id, m: x.id, s: null }); }}>${pick(x.name, this.lang)}</button>`)}
                    </div>
                    <small style="color:var(--bb-muted)">${m.surahs === 'all' ? this.t('complete') : this.tn('some', m.surahs.length)}</small>
                </header>
                <label class="search">${icon('search')}
                    <input type="search" placeholder=${this.t('surahFilter')} .value=${this.filter} @input=${e => (this.filter = e.target.value)} />
                </label>
                <div class="surahs">
                    ${surahs.map(s => {
                        const on = this.playing === s.n && this.current === m;
                        return html`
                            <button class="surah card ${on ? 'on' : ''}" @click=${() => this.play(s.n)}>
                                <span class="n">${this.num(s.n)}</span>
                                <span class="txt"><strong>${this.lang === 'ar' ? displayName(s.ar) : s.name}</strong>
                                    <small>${this.tn('verses', s.verses)}</small></span>
                                ${icon(on && this.state !== 'paused' && this.state !== 'failed' ? 'pause_circle' : 'play_circle', 'fill')}
                            </button>`;
                    })}
                </div>
            </main>`;
    }

    renderPlayer() {
        const busy = this.state === 'playing' || this.state === 'loading';
        const [t, d] = this.time;
        return html`
            <div class="player" role="region" aria-label=${this.t('play')}>
                <div class="top">
                    <span class="now">
                        <strong>${this.surahName(this.playing)}</strong>
                        <small dir="auto">${this.state === 'failed' ? this.t('failed') : this.state === 'loading' ? this.t('loading')
                            : `${pick(this.currentReciter.name, this.lang)} · ${pick(this.current.name, this.lang)}`}</small>
                    </span>
                    <button class="icon-btn" @click=${() => this.step(-1)} aria-label=${this.t('previous')} title=${this.t('previous')}>${icon('skip_previous', 'flip')}</button>
                    <button class="icon-btn main" @click=${() => this.toggle()} aria-label=${busy ? this.t('pause') : this.t('play')} title=${busy ? this.t('pause') : this.t('play')}>
                        ${icon(busy ? 'pause' : 'play_arrow', 'fill')}</button>
                    <button class="icon-btn" @click=${() => this.step(1)} aria-label=${this.t('next')} title=${this.t('next')}>${icon('skip_next', 'flip')}</button>
                </div>
                <div class="seek" dir="ltr">
                    <span>${this.clock(t)}</span>
                    <input type="range" min="0" max=${d || 0} step="1" .value=${String(Math.floor(t))} @change=${e => this.seek(e.target.value)} aria-label="seek" />
                    <span>${this.clock(d)}</span>
                </div>
            </div>`;
    }
}

customElements.get('recitations-app') || customElements.define('recitations-app', RecitationsApp);
