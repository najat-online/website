import { html, css, repeat } from '../lib/lit.js';
import { I18nElement, pick, num } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { displayName, verseRef } from '../lib/verse-links.js';

const API = '/api/quran';
const EDITION = 'ara-quranuthmanihaf';

// Same reciters as the Quran reader, the teaching recitation first.
const RECITERS = [
    { id: 'Husary_Muallim_128kbps', name: { en: 'Al-Husary (teaching)', ar: 'الحصري (المعلم)', fr: 'Al-Husary (enseignement)' } },
    { id: 'Husary_128kbps', name: { en: 'Mahmoud Al-Husary', ar: 'محمود خليل الحصري', fr: 'Mahmoud Al-Husary' } },
    { id: 'Minshawy_Murattal_128kbps', name: { en: 'Al-Minshawi (Murattal)', ar: 'محمد صديق المنشاوي (مرتل)', fr: 'Al-Minshawi (Murattal)' } },
    { id: 'Alafasy_128kbps', name: { en: 'Mishary Alafasy', ar: 'مشاري العفاسي', fr: 'Mishary Alafasy' } },
    { id: 'Abdul_Basit_Murattal_192kbps', name: { en: 'Abdul Basit (Murattal)', ar: 'عبد الباسط عبد الصمد (مرتل)', fr: 'Abdul Basit (Murattal)' } },
    { id: 'Abdurrahmaan_As-Sudais_192kbps', name: { en: 'Abdurrahman As-Sudais', ar: 'عبد الرحمن السديس', fr: 'Abdurrahman As-Sudais' } },
    { id: 'Ghamadi_40kbps', name: { en: 'Saad Al-Ghamdi', ar: 'سعد الغامدي', fr: 'Saad Al-Ghamdi' } },
    { id: 'Muhammad_Ayyoub_128kbps', name: { en: 'Muhammad Ayyub', ar: 'محمد أيوب', fr: 'Muhammad Ayyoub' } },
    { id: 'Fares_Abbad_64kbps', name: { en: 'Fares Abbad', ar: 'فارس عباد', fr: 'Fares Abbad' } }
];

const VERSE_REPEATS = [1, 2, 3, 5, 7, 10, 20];
const RANGE_REPEATS = [1, 2, 3, 5, 0]; // 0 = forever
const PAUSES = [0, 0.5, 1, 1.5, 2]; // silence after a verse, as a share of its duration
const SIZES = [0.8, 1, 1.25, 1.5];
const DEFAULTS = { chapter: 1, from: 1, to: 7, verse: 3, range: 1, pause: 1, reciter: RECITERS[0].id, hide: false, size: 1 };

const pad3 = n => String(n).padStart(3, '0');
const arDigits = n => num(n, 'ar');
// The Uthmani text has a space between an open tanween and its alif (هُدࣰ ى): glue it back.
const glue = text => text.replace(/\s+([اى])(?=\s|$)/g, '$1');

/**
 * <muqri-app> — listen and repeat one ayah at a time: the ayah fills the screen,
 * the reciter reads it as many times as chosen, then leaves a silence for the
 * listener to repeat it, before going on to the next ayah of the passage.
 * The settings are remembered on the device; the URL keeps the ayah.
 */
export class MuqriApp extends I18nElement {
    static properties = {
        surahs: { state: true },
        verses: { state: true },
        settings: { state: true },
        current: { state: true },
        session: { state: true },
        paused: { state: true },
        gapping: { state: true },
        done: { state: true },
        sheetOpen: { state: true },
        error: { state: true }
    };

    static strings = {
        en: {
            surah: 'Surah', from: 'From verse', to: 'To verse', reciter: 'Reciter',
            repeatVerse: 'Repeat each verse', repeatRange: 'Repeat the passage', pause: 'Your turn after each verse',
            pauseHint: 'A silence as long as a share of the verse, to repeat it after the reciter.', off: 'Off',
            hide: 'Hide the verse during your turn', size: 'Text size', settings: 'Settings',
            start: 'Start', play: 'Play', resume: 'Resume', pauseBtn: 'Pause', stop: 'Stop', prev: 'Previous verse', next: 'Next verse',
            again: 'Listen again', yourTurn: 'Your turn…', paused: 'Paused', ready: 'Press play to listen',
            finished: 'Passage complete', rep: 'Repeat {a}/{b}', round: 'Round {a}/{b}', verseOf: 'Verse {a} · {b}–{c}',
            saved: 'Settings are saved on this device.'
        },
        ar: {
            surah: 'السورة', from: 'من الآية', to: 'إلى الآية', reciter: 'القارئ',
            repeatVerse: 'تكرار كل آية', repeatRange: 'تكرار المقطع', pause: 'دورك بعد كل آية',
            pauseHint: 'صمت بقدر طول الآية لترديدها بعد القارئ.', off: 'بدون',
            hide: 'إخفاء الآية في دورك', size: 'حجم الخط', settings: 'الإعدادات',
            start: 'ابدأ', play: 'تشغيل', resume: 'متابعة', pauseBtn: 'إيقاف مؤقت', stop: 'إيقاف', prev: 'الآية السابقة', next: 'الآية التالية',
            again: 'استمع مرة أخرى', yourTurn: 'دورك…', paused: 'متوقف', ready: 'اضغط تشغيل للاستماع',
            finished: 'انتهى المقطع', rep: 'التكرار {a}/{b}', round: 'الجولة {a}/{b}', verseOf: 'الآية {a} · {b}–{c}',
            saved: 'تُحفظ الإعدادات على هذا الجهاز.'
        },
        fr: {
            surah: 'Sourate', from: 'Du verset', to: 'Au verset', reciter: 'Récitateur',
            repeatVerse: 'Répéter chaque verset', repeatRange: 'Répéter le passage', pause: 'À vous après chaque verset',
            pauseHint: 'Un silence proportionnel à la longueur du verset, pour le répéter après le récitateur.', off: 'Aucune',
            hide: 'Masquer le verset pendant votre tour', size: 'Taille du texte', settings: 'Réglages',
            start: 'Commencer', play: 'Écouter', resume: 'Reprendre', pauseBtn: 'Pause', stop: 'Arrêter', prev: 'Verset précédent', next: 'Verset suivant',
            again: 'Réécouter', yourTurn: 'À vous…', paused: 'En pause', ready: 'Appuyez sur lecture pour écouter',
            finished: 'Passage terminé', rep: 'Répétition {a}/{b}', round: 'Tour {a}/{b}', verseOf: 'Verset {a} · {b}–{c}',
            saved: 'Les réglages sont enregistrés sur cet appareil.'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --size: 1; }
        main {
            max-width: 760px;
            margin: 0 auto;
            padding: 18px var(--bb-gutter) calc(24px + env(safe-area-inset-bottom));
            min-height: calc(100dvh - 64px);
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        .stage {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 22px;
            padding: 28px 20px;
            text-align: center;
        }
        .where { color: var(--bb-muted); font-size: .9rem; }
        .ayah {
            font-family: var(--bb-font-quran);
            font-size: calc(2.1rem * var(--size));
            line-height: 2.1;
            color: var(--bb-text);
            transition: filter .35s, opacity .35s, color .3s;
        }
        .ayah.live { color: var(--bb-primary); }
        .ayah.hidden { filter: blur(14px); opacity: .5; user-select: none; }
        .ayah .end { color: var(--bb-primary); font-size: .8em; white-space: nowrap; }

        .dots { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; max-width: 320px; }
        .dots span {
            width: 12px; height: 12px; border-radius: 50%;
            background: var(--bb-surface-2);
            border: 1px solid var(--bb-border);
            transition: background-color .25s, transform .25s;
        }
        .dots span.on { background: var(--bb-primary); border-color: var(--bb-primary); }
        .dots span.now { transform: scale(1.35); }

        .status { min-height: 46px; display: grid; justify-items: center; gap: 8px; color: var(--bb-muted); font-size: .95rem; }
        .status strong { color: var(--bb-text); font-weight: 600; }
        .turn { width: min(260px, 70vw); height: 6px; border-radius: 999px; background: var(--bb-surface-2); overflow: hidden; }
        .turn > i {
            display: block; height: 100%; background: var(--bb-primary); border-radius: inherit;
            transform-origin: left; animation: drain var(--wait) linear forwards;
        }
        .turn > i:dir(rtl) { transform-origin: right; }
        .turn.paused > i { animation-play-state: paused; }
        @keyframes drain { from { transform: scaleX(1); } to { transform: scaleX(0); } }

        .progress { display: flex; gap: 3px; height: 4px; }
        .progress span { flex: 1; border-radius: 999px; background: var(--bb-surface-2); }
        .progress span.on { background: var(--bb-primary-soft); }
        .progress span.now { background: var(--bb-primary); }

        .controls {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 14px;
            padding: 10px;
            border-radius: 999px;
            background: var(--bb-elevated);
            border: 1px solid var(--bb-border);
            box-shadow: var(--bb-shadow);
            align-self: center;
        }
        .controls .main {
            width: 64px; height: 64px; border-radius: 50%;
            background: var(--bb-primary); color: var(--bb-on-primary);
        }
        .controls .main:hover { background: var(--bb-primary-strong); color: var(--bb-on-primary); }
        .controls .main .icon { font-size: 34px; }
        .controls .icon-btn:disabled { opacity: .35; cursor: default; }

        .sheet-scrim { position: fixed; inset: 0; background: rgba(0, 0, 0, .35); z-index: 60; animation: fade .2s; }
        @keyframes fade { from { opacity: 0; } }
        .sheet {
            position: fixed;
            inset-inline: 0;
            bottom: 0;
            margin: 0 auto;
            width: min(100%, 560px);
            max-height: 88dvh;
            overflow-y: auto;
            z-index: 61;
            display: grid;
            gap: 16px;
            padding: 18px var(--bb-gutter) calc(20px + env(safe-area-inset-bottom));
            background: var(--bb-elevated);
            border-radius: var(--bb-radius-lg) var(--bb-radius-lg) 0 0;
            box-shadow: var(--bb-shadow-lg);
            animation: up .25s var(--bb-ease);
        }
        @keyframes up { from { transform: translateY(20px); opacity: 0; } }
        .sheet header { display: flex; align-items: center; justify-content: space-between; }
        .sheet h2 { font-size: var(--bb-h2, 1.05rem); display: flex; align-items: center; gap: 8px; }
        .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .sheet .seg button { padding-inline: 6px; }
        small.hint { color: var(--bb-muted); font-size: .82rem; line-height: 1.5; }
        .sheet .btn { width: 100%; }
        .field { display: flex; flex-direction: column; gap: 8px; }
        .field > span { font-size: .8rem; font-weight: 600; color: var(--bb-muted); text-transform: uppercase; letter-spacing: .04em; }
        .check { display: flex; align-items: center; gap: 10px; cursor: pointer; }
        .check input { width: 20px; height: 20px; accent-color: var(--bb-primary); }
        select {
            width: 100%;
            min-height: 42px;
            padding: 0 12px;
            border-radius: var(--bb-radius-sm);
            border: 1px solid var(--bb-border);
            background: var(--bb-surface);
        }
    `];

    constructor() {
        super();
        this.surahs = null;
        this.verses = null;
        this.session = null;
        this.paused = false;
        this.gapping = false;
        this.done = false;
        this.sheetOpen = false;
        this.error = false;
        this.wait = 0;
        this.gapId = 0;
        this.audio = new Audio();
        this.audio.preload = 'auto';
        this.audio.addEventListener('ended', () => this.onAudioEnded());
        this.audio.addEventListener('error', () => this.session && this.stop());

        const saved = { ...DEFAULTS, ...store.get('muqri.settings', {}) };
        if (!RECITERS.some(r => r.id === saved.reciter)) saved.reciter = DEFAULTS.reciter;
        // A link to another surah opens it as a whole passage; ?verse= is the ayah on screen.
        const ch = parseInt(getQuery('chapter'), 10);
        if (ch >= 1 && ch <= 114 && ch !== saved.chapter) Object.assign(saved, { chapter: ch, from: 1, to: 0 });
        this.settings = saved;
        this.current = parseInt(getQuery('verse'), 10) || saved.from;

        this._onKey = this._onKey.bind(this);
    }

    connectedCallback() {
        super.connectedCallback();
        document.addEventListener('keydown', this._onKey);
        this.load();
    }

    disconnectedCallback() {
        document.removeEventListener('keydown', this._onKey);
        this.stop();
        super.disconnectedCallback();
    }

    async load() {
        this.error = false;
        try {
            this.surahs = (await fetchJson(`${API}/surahs.json`)).surahs;
            await this.loadVerses();
        } catch (err) {
            console.error('Failed to load the Quran text:', err);
            this.error = true;
        }
    }

    async loadVerses() {
        const chapter = this.settings.chapter;
        this.verses = null;
        const data = await fetchJson(`${API}/editions/${EDITION}/${chapter}.json`);
        if (chapter !== this.settings.chapter) return;
        this.verses = data.chapter.map(v => ({ n: v.verse, ar: glue(v.text) }));
        // Keep the passage and the ayah on screen inside the surah.
        const last = this.verses.length;
        const from = Math.min(Math.max(1, this.settings.from), last);
        const to = Math.min(Math.max(from, this.settings.to || last), last);
        if (from !== this.settings.from || to !== this.settings.to) this.save({ from, to });
        if (this.current < 1 || this.current > last) this.current = from;
    }

    get surah() {
        return this.surahs?.find(s => s.n === this.settings.chapter);
    }

    save(changes) {
        this.settings = { ...this.settings, ...changes };
        store.set('muqri.settings', this.settings);
    }

    setChapter(chapter) {
        this.stop();
        this.done = false;
        this.current = 1;
        this.save({ chapter, from: 1, to: 0 });
        this.loadVerses().catch(() => (this.error = true));
    }

    setRange(key, value) {
        const r = { from: this.settings.from, to: this.settings.to, [key]: value };
        if (r.to < r.from) r[key === 'from' ? 'to' : 'from'] = value;
        this.save(r);
        if (!this.session) this.current = r.from;
    }

    updated(changed) {
        if ((changed.has('current') || changed.has('verses')) && this.verses) {
            setQuery({ chapter: this.settings.chapter, verse: this.current });
            const s = this.surah;
            if (s) saveProgress('muqri', Object.fromEntries(['ar', 'en', 'fr'].map(l => [l, verseRef(s, this.current, this.current, l)])));
        }
    }

    /* ---------- audio ---------- */

    audioUrl(n) {
        return `https://everyayah.com/data/${this.settings.reciter}/${pad3(this.settings.chapter)}${pad3(n)}.mp3`;
    }

    /** Play from the ayah on screen (or the start of the passage) to the end of the passage. */
    start() {
        const { from, to } = this.settings;
        const first = this.current >= from && this.current <= to && !this.done ? this.current : from;
        this.sheetOpen = false;
        this.done = false;
        this.session = { from, to, rep: 1, round: 1 };
        this.playVerse(first);
    }

    toggle() {
        if (!this.session) return this.start();
        return this.paused ? this.resume() : this.pause();
    }

    playVerse(n) {
        clearTimeout(this._gap);
        this._pending = null;
        this.gapping = false;
        this.paused = false;
        this.current = n;
        this.audio.src = this.audioUrl(n);
        this.audio.play().catch(() => this.stop());
        const next = this.nextStep();
        if (next && next.n !== n) new Audio().src = this.audioUrl(next.n); // warm the cache
        this.mediaSession(n);
    }

    /** Where the session goes after the current recitation, or null at the end. */
    nextStep() {
        const s = this.session;
        if (!s) return null;
        const { verse, range } = this.settings;
        if (s.rep < verse) return { n: this.current, rep: s.rep + 1, round: s.round };
        if (this.current < s.to) return { n: this.current + 1, rep: 1, round: s.round };
        if (!range || s.round < range) return { n: s.from, rep: 1, round: s.round + 1 };
        return null;
    }

    onAudioEnded() {
        const next = this.nextStep();
        // The last recitation still leaves the listener a turn before the passage ends.
        const wait = this.settings.pause * (this.audio.duration || 0) * 1000;
        this._pending = next || { end: true };
        if (wait > 0) {
            this.wait = wait;
            this.gapId++;
            this.gapping = true;
            this._gap = setTimeout(() => this.advance(), wait);
        } else {
            this.advance();
        }
    }

    advance() {
        const next = this._pending;
        if (!next || !this.session) return;
        if (next.end) {
            this.stop();
            this.done = true;
            return;
        }
        this.session = { ...this.session, rep: next.rep, round: next.round };
        this.playVerse(next.n);
    }

    pause() {
        if (this.gapping) clearTimeout(this._gap);
        else this.audio.pause();
        this.paused = true;
        if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
    }

    resume() {
        this.paused = false;
        if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
        if (this.gapping) this.advance();
        else this.audio.play().catch(() => this.stop());
    }

    stop() {
        clearTimeout(this._gap);
        this._pending = null;
        this.audio.pause();
        this.session = null;
        this.paused = false;
        this.gapping = false;
        if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'none';
    }

    /** Previous / next ayah: during a session it is recited from its first repeat. */
    step(delta) {
        if (!this.verses) return;
        const n = this.current + delta;
        if (n < 1 || n > this.verses.length) return;
        this.done = false;
        if (!this.session) {
            this.current = n;
            return;
        }
        // Stepping outside the passage widens it, like swiping the Quran reel.
        this.session = { ...this.session, from: Math.min(this.session.from, n), to: Math.max(this.session.to, n), rep: 1 };
        this.playVerse(n);
    }

    _onKey(e) {
        if (this.sheetOpen || e.composedPath().some(el => ['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'].includes(el.tagName))) return;
        const rtl = document.documentElement.dir === 'rtl';
        if (e.key === ' ') {
            e.preventDefault();
            this.toggle();
        } else if (e.key === 'ArrowLeft') this.step(rtl ? 1 : -1);
        else if (e.key === 'ArrowRight') this.step(rtl ? -1 : 1);
    }

    // Lock-screen and headset controls on phones.
    mediaSession(n) {
        if (!('mediaSession' in navigator)) return;
        const reciter = RECITERS.find(r => r.id === this.settings.reciter);
        navigator.mediaSession.metadata = new MediaMetadata({
            title: this.verseRef(n),
            artist: reciter ? pick(reciter.name, this.lang) : '',
            album: 'Muqri'
        });
        navigator.mediaSession.playbackState = 'playing';
        if (this._mediaReady) return;
        this._mediaReady = true;
        const on = (action, fn) => {
            try { navigator.mediaSession.setActionHandler(action, fn); } catch { /* unsupported action */ }
        };
        on('play', () => this.resume());
        on('pause', () => this.pause());
        on('stop', () => this.stop());
        on('nexttrack', () => this.step(1));
        on('previoustrack', () => this.step(-1));
    }

    verseRef(n) {
        const s = this.surah;
        if (!s) return '';
        return verseRef(s, n, n, this.lang);
    }

    /* ---------- render ---------- */

    render() {
        const s = this.surah;
        const { from, to } = this.settings;
        const sub = s ? verseRef(s, from, to, this.lang) : '';
        return html`
            <bb-app-bar app="muqri" subheading=${sub}></bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.load())
                : !this.verses ? loadingView(this.t.bind(this))
                : this.renderStage()}
            ${this.sheetOpen && this.verses ? this.renderSheet() : ''}
        `;
    }

    renderStage() {
        const v = this.verses[this.current - 1];
        const { from, to, verse, hide, size } = this.settings;
        const s = this.session;
        const playing = s && !this.paused;
        const live = playing && !this.gapping;
        const reps = s ? s.rep : 0;
        const span = s ? [s.from, s.to] : [from, to];
        return html`
            <main style="--size: ${size}">
                <div class="progress" aria-hidden="true">
                    ${Array.from({ length: Math.min(span[1] - span[0] + 1, 60) }, (_, i) => {
                        const n = span[0] + i;
                        return html`<span class=${n === this.current ? 'now' : n < this.current ? 'on' : ''}></span>`;
                    })}
                </div>
                <section class="stage" aria-live="polite">
                    <div class="where">${this.t('verseOf', { a: this.num(this.current), b: this.num(span[0]), c: this.num(span[1]) })}</div>
                    <p class="ayah ${live ? 'live' : ''} ${hide && this.gapping ? 'hidden' : ''}" lang="ar" dir="rtl">
                        ${v.ar} <span class="end">﴿${arDigits(v.n)}﴾</span>
                    </p>
                    ${verse > 1 ? html`
                        <div class="dots" role="img" aria-label=${this.t('rep', { a: this.num(reps || 0), b: this.num(verse) })}>
                            ${Array.from({ length: verse }, (_, i) => html`<span class="${i < reps ? 'on' : ''} ${s && i === reps - 1 ? 'now' : ''}"></span>`)}
                        </div>` : ''}
                    ${this.renderStatus()}
                </section>
                <div class="controls">
                    <button class="icon-btn" @click=${() => (this.sheetOpen = true)} aria-label=${this.t('settings')} title=${this.t('settings')}>${icon('tune')}</button>
                    <button class="icon-btn" ?disabled=${this.current <= 1} @click=${() => this.step(-1)}
                            aria-label=${this.t('prev')} title=${this.t('prev')}>${icon('skip_previous', 'fill flip')}</button>
                    <button class="icon-btn main" @click=${() => this.toggle()}
                            aria-label=${playing ? this.t('pauseBtn') : this.t('play')} title=${playing ? this.t('pauseBtn') : this.t('play')}>
                        ${icon(playing ? 'pause' : this.done ? 'replay' : 'play_arrow', 'fill')}</button>
                    <button class="icon-btn" ?disabled=${this.current >= this.verses.length} @click=${() => this.step(1)}
                            aria-label=${this.t('next')} title=${this.t('next')}>${icon('skip_next', 'fill flip')}</button>
                    <button class="icon-btn" ?disabled=${!s} @click=${() => this.stop()} aria-label=${this.t('stop')} title=${this.t('stop')}>${icon('stop', 'fill')}</button>
                </div>
            </main>`;
    }

    renderStatus() {
        const s = this.session;
        const { verse, range } = this.settings;
        if (this.done) return html`<div class="status"><strong>${icon('check_circle', 'fill')} ${this.t('finished')}</strong></div>`;
        if (!s) return html`<div class="status">${this.t('ready')}</div>`;
        const info = [
            verse > 1 ? this.t('rep', { a: this.num(s.rep), b: this.num(verse) }) : '',
            range !== 1 ? this.t('round', { a: this.num(s.round), b: range ? this.num(range) : '∞' }) : ''
        ].filter(Boolean).join(' · ');
        return html`
            <div class="status">
                ${this.gapping
                    ? html`<strong>${this.paused ? this.t('paused') : this.t('yourTurn')}</strong>
                        ${repeat([this.gapId], k => k, () => html`
                            <div class="turn ${this.paused ? 'paused' : ''}" style="--wait: ${this.wait}ms"><i></i></div>`)}`
                    : html`<strong>${this.paused ? this.t('paused') : ''}</strong><span>${info}</span>`}
            </div>`;
    }

    renderSheet() {
        const { from, to, chapter, reciter, hide, size } = this.settings;
        const last = this.verses.length;
        const verseOptions = sel => Array.from({ length: last }, (_, i) => html`<option value=${i + 1} ?selected=${i + 1 === sel}>${this.num(i + 1)}</option>`);
        const choice = (key, values, label) => html`
            <div class="seg" role="group">
                ${values.map(v => html`<button aria-pressed=${this.settings[key] === v} @click=${() => this.save({ [key]: v })}>${label(v)}</button>`)}
            </div>`;
        return html`
            <div class="sheet-scrim" @click=${() => (this.sheetOpen = false)}></div>
            <section class="sheet" role="dialog" aria-label=${this.t('settings')}>
                <header>
                    <h2>${icon('tune')}${this.t('settings')}</h2>
                    <button class="icon-btn" @click=${() => (this.sheetOpen = false)} aria-label=${this.t('close')}>${icon('close')}</button>
                </header>
                <label class="field"><span>${this.t('surah')}</span>
                    <select @change=${e => this.setChapter(Number(e.target.value))}>
                        ${this.surahs.map(x => html`<option value=${x.n} ?selected=${x.n === chapter}>${this.num(x.n)}. ${this.lang === 'ar' ? displayName(x.ar) : `${x.name} · ${pick(x, this.lang)}`}</option>`)}
                    </select></label>
                <div class="pair">
                    <label class="field"><span>${this.t('from')}</span>
                        <select @change=${e => this.setRange('from', Number(e.target.value))}>${verseOptions(from)}</select></label>
                    <label class="field"><span>${this.t('to')}</span>
                        <select @change=${e => this.setRange('to', Number(e.target.value))}>${verseOptions(to)}</select></label>
                </div>
                <div class="field"><span>${this.t('repeatVerse')}</span>
                    ${choice('verse', VERSE_REPEATS, v => `${this.num(v)}×`)}</div>
                <div class="field"><span>${this.t('repeatRange')}</span>
                    ${choice('range', RANGE_REPEATS, v => (v ? `${this.num(v)}×` : '∞'))}</div>
                <div class="field"><span>${this.t('pause')}</span>
                    ${choice('pause', PAUSES, v => (v ? `${this.num(v)}×` : this.t('off')))}
                    <small class="hint">${this.t('pauseHint')}</small></div>
                <label class="check">
                    <input type="checkbox" .checked=${hide} @change=${e => this.save({ hide: e.target.checked })}>
                    <span>${this.t('hide')}</span></label>
                <label class="field"><span>${this.t('reciter')}</span>
                    <select @change=${e => this.save({ reciter: e.target.value })}>
                        ${RECITERS.map(x => html`<option value=${x.id} ?selected=${x.id === reciter}>${pick(x.name, this.lang)}</option>`)}
                    </select></label>
                <div class="field"><span>${this.t('size')}</span>
                    ${choice('size', SIZES, v => `${this.num(Math.round(v * 100))}%`)}</div>
                <button class="btn" @click=${() => this.start()}>${icon('play_arrow', 'fill')}${this.t('start')}</button>
                <small class="hint">${this.t('saved')}</small>
            </section>`;
    }
}

customElements.get('muqri-app') || customElements.define('muqri-app', MuqriApp);
