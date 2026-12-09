import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { shareContent } from '../lib/share.js';
import { BRAND } from '../lib/brand.js';

// Live Quran radio stations of mp3quran.net (list in /api/radio/radios.json, built by
// scripts/fetch_radio.py; the audio streams from their servers). The last station and
// the favourites are remembered on the device, and ?s= in a link opens a station.
const fold = s => String(s).toLowerCase().normalize('NFD')
    .replace(/[̀-ًͯ-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');

export class RadioApp extends I18nElement {
    static properties = {
        stations: { state: true },
        error: { state: true },
        filter: { state: true },
        current: { state: true },
        state: { state: true },
        favourites: { state: true }
    };

    static strings = {
        en: {
            intro: 'Live Quran radio: continuous recitation by well-known reciters, and translations of the meanings.',
            search: 'Search a reciter or a station', favourites: 'Favourites', reciters: 'Reciters', others: 'Translations and more',
            live: 'Live', loading: 'Connecting…', paused: 'Paused', failed: 'The station does not answer. Try another one.',
            favourite: 'Add to favourites', unfavourite: 'Remove from favourites', stations: '{n} stations', none: 'No station matches.'
        },
        ar: {
            intro: 'إذاعات القرآن الكريم على الهواء: تلاوات متواصلة بأصوات مشاهير القرّاء، وترجمات المعاني.',
            search: 'ابحث عن قارئ أو إذاعة', favourites: 'المفضلة', reciters: 'القرّاء', others: 'الترجمات وغيرها',
            live: 'مباشر', loading: 'جارٍ الاتصال…', paused: 'متوقف', failed: 'الإذاعة لا تستجيب، جرّب إذاعة أخرى.',
            favourite: 'أضف إلى المفضلة', unfavourite: 'أزل من المفضلة', stations: { one: 'إذاعة واحدة', two: 'إذاعتان', few: '{n} إذاعات', many: '{n} إذاعة' }, none: 'لا توجد إذاعة مطابقة.'
        },
        fr: {
            intro: 'Radios du Coran en direct : récitation continue par des récitateurs connus, et traductions des sens.',
            search: 'Chercher un récitateur ou une radio', favourites: 'Favoris', reciters: 'Récitateurs', others: 'Traductions et autres',
            live: 'En direct', loading: 'Connexion…', paused: 'En pause', failed: 'La radio ne répond pas. Essayez-en une autre.',
            favourite: 'Ajouter aux favoris', unfavourite: 'Retirer des favoris', stations: '{n} radios', none: 'Aucune radio ne correspond.'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #366e91; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) 120px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        h2 { font-size: var(--bb-h2, 1.05rem); display: flex; justify-content: space-between; align-items: baseline; margin-top: 6px; }
        h2 small { color: var(--bb-muted); font-weight: 500; }
        .list { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 8px; }
        .station { display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 12px; padding-inline: 12px 6px; transition: border-color .2s; }
        .station.on { border-color: var(--c); background: color-mix(in srgb, var(--c) 8%, var(--bb-elevated)); }
        .station .play { flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px; padding: 6px 0; text-align: start; color: var(--bb-text); }
        .station .play .icon { color: var(--ct); }
        .station .name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .station .star { color: var(--bb-muted); }
        .station .star[aria-pressed="true"] { color: var(--bb-accent); }
        .empty { color: var(--bb-muted); text-align: center; padding: 12px; }

        .player {
            position: fixed; z-index: 40; inset-inline: 0; bottom: calc(14px + env(safe-area-inset-bottom)); margin: 0 auto;
            width: min(calc(100% - 2 * var(--bb-gutter)), 560px); display: flex; align-items: center; gap: 10px;
            padding: 8px 8px 8px 16px; padding-inline: 16px 8px; border-radius: 999px;
            background: var(--bb-text); color: var(--bb-bg); box-shadow: var(--bb-shadow-lg);
        }
        .player .now { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.3; }
        .player .now strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .player .now small { opacity: .75; font-size: .78rem; display: flex; align-items: center; gap: 6px; }
        .player .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--bb-danger); }
        .player .dot.on { animation: pulse 1.4s ease-in-out infinite; }
        .player .icon-btn { color: var(--bb-bg); }
        .player .icon-btn.main { background: var(--c); color: #fff; width: 44px; height: 44px; }
        @keyframes pulse { 50% { opacity: .3; } }
    `];

    constructor() {
        super();
        this.stations = null;
        this.error = false;
        this.filter = '';
        this.current = null;
        this.state = 'idle'; // idle | loading | playing | paused | failed
        this.favourites = store.get('radio.favourites', []);
        this.audio = new Audio();
        this.audio.preload = 'none';
        this.audio.addEventListener('playing', () => (this.state = 'playing'));
        this.audio.addEventListener('waiting', () => this.state !== 'paused' && (this.state = 'loading'));
        this.audio.addEventListener('pause', () => this.state !== 'failed' && (this.state = 'paused'));
        this.audio.addEventListener('error', () => this.current && (this.state = 'failed'));
    }

    connectedCallback() {
        super.connectedCallback();
        this.load();
    }

    disconnectedCallback() {
        this.audio.pause();
        super.disconnectedCallback();
    }

    async load() {
        this.error = false;
        try {
            this.stations = (await fetchJson('/api/radio/radios.json')).stations;
            for (const s of this.stations) s.key = fold(Object.values(s.name).join(' '));
            const id = parseInt(getQuery('s'), 10) || store.get('radio.last');
            this.current = this.stations.find(s => s.id === id) || null;
        } catch (err) {
            console.error('Failed to load the radio stations:', err);
            this.error = true;
        }
    }

    // Stations that are not one reciter: translations, tafsir, ruqya, adhkar, fatwas, Sira, takbirat, themed
    // collections (a surah by several reciters, verses of tranquillity, stories of the prophets), broadcast radio.
    isOther(s) {
        return /translation|eid|tafseer|tafsir|tabri|gareeb|roqi|ruqy|athkar|adhkar|azkar|fatwa|siyra|sira|sunna|radiojar|albaqarah$|sakeenah|surah_al-mulk|alanbiya/i.test(s.url);
    }

    play(s) {
        if (this.current === s && this.state !== 'failed') return this.toggle();
        this.current = s;
        this.state = 'loading';
        this.audio.src = s.url;
        this.audio.play().catch(() => (this.state = 'failed'));
        store.set('radio.last', s.id);
        setQuery({ s: s.id });
        saveProgress('radio', pick(s.name, this.lang));
        this.mediaSession();
    }

    toggle() {
        if (!this.current) return;
        if (this.state === 'playing' || this.state === 'loading') {
            this.audio.pause();
            this.state = 'paused';
        } else {
            // A live stream restarts at the live point.
            this.audio.src = this.current.url;
            this.state = 'loading';
            this.audio.play().catch(() => (this.state = 'failed'));
        }
    }

    toggleFavourite(s) {
        const set = new Set(this.favourites);
        set.has(s.id) ? set.delete(s.id) : set.add(s.id);
        this.favourites = [...set];
        store.set('radio.favourites', this.favourites);
    }

    mediaSession() {
        if (!('mediaSession' in navigator) || !this.current) return;
        navigator.mediaSession.metadata = new MediaMetadata({ title: pick(this.current.name, this.lang), artist: this.t('live'), album: BRAND.en });
        navigator.mediaSession.setActionHandler('play', () => this.toggle());
        navigator.mediaSession.setActionHandler('pause', () => this.toggle());
    }

    render() {
        return html`
            <bb-app-bar app="radio" subheading=${this.stations ? this.tn('stations', this.stations.length) : ''}>
                ${this.current ? html`<button slot="actions" class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')}
                    @click=${() => shareContent({ title: pick(this.current.name, this.lang), text: this.t('intro'), url: `${location.origin}${location.pathname}?s=${this.current.id}` })}>${icon('share')}</button>` : ''}
            </bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.load())
                : !this.stations ? loadingView(this.t.bind(this))
                : this.renderList()}
            ${this.current ? this.renderPlayer() : ''}
        `;
    }

    renderList() {
        const q = fold(this.filter.trim());
        const shown = q ? this.stations.filter(s => s.key.includes(q)) : this.stations;
        const favs = this.stations.filter(s => this.favourites.includes(s.id));
        const reciters = shown.filter(s => !this.isOther(s)).sort((a, b) => pick(a.name, this.lang).localeCompare(pick(b.name, this.lang), this.lang));
        const others = shown.filter(s => this.isOther(s));
        const section = (title, list) => list.length ? html`
            <h2>${title} <small>${this.num(list.length)}</small></h2>
            <div class="list">${list.map(s => this.renderStation(s))}</div>` : '';
        return html`
            <main>
                <p class="intro">${this.t('intro')}</p>
                <label class="search">${icon('search')}
                    <input type="search" placeholder=${this.t('search')} .value=${this.filter} @input=${e => (this.filter = e.target.value)} />
                </label>
                ${q ? '' : section(this.t('favourites'), favs)}
                ${section(this.t('reciters'), reciters)}
                ${section(this.t('others'), others)}
                ${shown.length ? '' : html`<p class="empty">${this.t('none')}</p>`}
            </main>`;
    }

    renderStation(s) {
        const on = this.current === s;
        const playing = on && (this.state === 'playing' || this.state === 'loading');
        const fav = this.favourites.includes(s.id);
        return html`
            <div class="station card ${on ? 'on' : ''}">
                <button class="play" @click=${() => this.play(s)} aria-pressed=${playing}>
                    <span class="name" dir="auto">${pick(s.name, this.lang)}</span>
                    ${icon(playing ? 'pause_circle' : 'play_circle', 'fill')}
                </button>
                <button class="icon-btn star" aria-pressed=${fav} @click=${() => this.toggleFavourite(s)}
                        title=${fav ? this.t('unfavourite') : this.t('favourite')} aria-label=${fav ? this.t('unfavourite') : this.t('favourite')}>
                    ${icon('star', fav ? 'fill' : '')}</button>
            </div>`;
    }

    renderPlayer() {
        const s = this.current;
        const playing = this.state === 'playing' || this.state === 'loading';
        const status = { idle: this.t('live'), loading: this.t('loading'), playing: this.t('live'), paused: this.t('paused'), failed: this.t('failed') }[this.state];
        return html`
            <div class="player" role="status">
                <span class="now">
                    <strong dir="auto">${pick(s.name, this.lang)}</strong>
                    <small><span class="dot ${this.state === 'playing' ? 'on' : ''}"></span>${status}</small>
                </span>
                <button class="icon-btn main" @click=${() => (this.state === 'failed' ? this.play(s) : this.toggle())}
                        aria-label=${playing ? this.t('pause') : this.t('play')} title=${playing ? this.t('pause') : this.t('play')}>
                    ${icon(playing ? 'pause' : 'play_arrow', 'fill')}</button>
            </div>`;
    }
}

customElements.get('radio-app') || customElements.define('radio-app', RadioApp);
