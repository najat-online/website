import { html, css, keyed } from './lit.js';
import { I18nElement, viewPref, preferReel, settings, TEXT_SIZES } from './i18n.js';
import { base, icon, contentPicker, announceReadTime } from './ui.js';
import { store, setQuery, getQuery } from './store.js';
import { countWords } from './net.js';
import { copyText, shareContent, plain } from './share.js';
import { linkVerses, loadSurahs, verseStyles } from './verse-links.js';
import { linkHadith, hadithStyles } from './hadith-links.js';
import './verse-modal.js';
import { shareImage } from './share-image.js';
import { toggleSaved, isSaved, here } from './saved.js';

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const SCALES = [0.85, 1, 1.15, 1.3, 1.5];

// Reading pace. Arabic supplications are usually recited, so they get more
// time per word than a translation that is only read with the eyes.
const MS_BASE = 2500;
const MS_PER_WORD = 650;
const MS_PER_SUB_WORD = 280;
const MAX_REPEAT_FACTOR = 3;
const LONG_WORDS = 70;

// Reading mode draws a window of passages around the current one and widens it
// while the reader scrolls, so books of thousands of passages open at once.
const WIN_BEFORE = 15;
const WIN_AFTER = 35;
const WIN_STEP = 40;
const WIN_EDGE = 900;

// Contents search: «الاخلاص» finds «الإخلاص», «صلاة» finds «صلاه»; harakat and tatweel are ignored.
const fold = text => text.toLowerCase().replace(/[ً-ْـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');


/**
 * <bb-reel> — story-style reader: one passage per screen, auto-advancing
 * after a reading time computed from its word count.
 *
 * items:    [{ text, subs?: { en?, fr? }, title?, ref?, times?, note?, dir? }]
 *           `text` is the Arabic; `subs` are translations. Which of them are
 *           displayed follows the global "texts shown" setting (lib/i18n.js).
 * index:    current item (host keeps it in the URL via the `reel-change` event)
 * sections: [{ label, index }] for the contents drawer
 * font:     'ar' | 'quran' — family for the main text
 * (item.extra: a second note under the passage, with the same verse links)
 * key:      storage namespace for this reel's preferences
 * langs:    languages the content offers (when translations are loaded on demand)
 * driven:   the host moves the reel (e.g. with recitation audio); the reading timer waits
 *
 * Quran references in an item's text or note («[البقرة: 255]») open the verses in a modal;
 * item.surah (a number) also links «(آية 5)» to that surah.
 * no-reading: hide the reading mode (for hosts that have their own reading view)
 * quotes:   every Arabic «(…)» in the texts is a quote of the Quran (tafsir), drawn between ornaments
 * Long texts (over LONG_WORDS words) are set at a reading size instead of the large recitation size.
 *
 * Reading mode shows every passage on one scrolling page. The passage at the
 * top of the screen is the current one, so `reel-change` keeps firing and the
 * host's URL and "continue" bookmark follow the reader. `?read=1` opens it.
 * Only a window of passages around the current one is drawn; it grows while
 * the reader scrolls towards either end.
 */
export class BbReel extends I18nElement {
    static properties = {
        expanded: { state: true },
        items: { type: Array },
        index: { type: Number },
        sections: { type: Array },
        font: { type: String },
        storeKey: { type: String, attribute: 'key' },
        shareTitle: { type: String, attribute: 'share-title' },
        langs: { type: Array },
        driven: { type: Boolean },
        noReading: { type: Boolean, attribute: 'no-reading' },
        quotes: { type: Boolean },
        view: { state: true },
        readWin: { state: true },
        playing: { state: true },
        speed: { state: true },
        scale: { state: true },
        langMenu: { state: true },
        drawer: { state: true },
        filter: { state: true },
        finished: { state: true },
        held: { state: true },
        dirAnim: { state: true }
    };

    static strings = {
        en: { holdHint: 'Swipe up or left for next, down or right for previous · hold to pause', readMode: 'Reading mode', reelMode: 'Reel mode' },
        ar: { holdHint: 'اسحب للأعلى أو لليسار للتالي، وللأسفل أو لليمين للسابق · اضغط مطولاً للإيقاف', readMode: 'وضع القراءة', reelMode: 'العرض المتتابع' },
        fr: { holdHint: 'Glissez vers le haut ou la gauche pour suivant, vers le bas ou la droite pour précédent · maintenez pour pause', readMode: 'Mode lecture', reelMode: 'Mode défilement' }
    };

    static styles = [base, css`
        :host {
            display: block;
            height: calc(100dvh - var(--bb-bar-h));
            --reel-max: 760px;
        }
        .reel {
            height: 100%;
            display: flex;
            flex-direction: column;
            max-width: var(--reel-max);
            margin: 0 auto;
            padding: 12px var(--bb-gutter) calc(12px + env(safe-area-inset-bottom));
            gap: 12px;
        }

        .top { display: flex; flex-direction: column; gap: 10px; }
        .track {
            height: 4px;
            border-radius: 999px;
            background: var(--bb-surface-2);
            overflow: hidden;
        }
        .track-fill {
            height: 100%;
            background: var(--bb-primary);
            border-radius: inherit;
            width: 0;
        }
        .meta { display: flex; align-items: center; gap: 8px; min-height: 36px; }
        .section {
            flex: 1;
            min-width: 0;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 6px 12px 6px 8px;
            border-radius: 999px;
            text-align: start;
            color: var(--bb-text);
            font-weight: 600;
            font-size: .92rem;
            transition: background-color .2s;
        }
        .section:hover { background: var(--bb-surface); }
        .section span:last-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .count {
            font-variant-numeric: tabular-nums;
            color: var(--bb-muted);
            font-size: .85rem;
            padding: 4px 10px;
            border-radius: 999px;
            background: var(--bb-surface);
            white-space: nowrap;
        }

        .stage {
            position: relative;
            flex: 1;
            min-height: 0;
            border-radius: var(--bb-radius-lg);
            background: var(--bb-elevated);
            border: 1px solid var(--bb-border);
            box-shadow: var(--bb-shadow);
            overflow: hidden;
            touch-action: pan-y;
            overscroll-behavior: contain;
            user-select: none;
            -webkit-user-select: none;
            -webkit-touch-callout: none;
        }
        .stage::before {
            /* subtle geometric watermark */
            content: '';
            position: absolute;
            inset: 0;
            pointer-events: none;
            opacity: .5;
            background:
                radial-gradient(circle at 100% 0, var(--bb-primary-soft), transparent 40%),
                radial-gradient(circle at 0 100%, var(--bb-primary-soft), transparent 35%);
        }
        .slide {
            position: absolute;
            inset: 0;
            overflow-y: auto;
            overscroll-behavior: contain;
            touch-action: pan-y;
            display: flex;
            flex-direction: column;
            padding: clamp(20px, 5vw, 44px) clamp(18px, 5vw, 48px);
            animation: in-next .35s var(--bb-ease);
        }
        .slide.prev { animation-name: in-prev; }
        .slide.up { animation-name: in-up; }
        .slide.down { animation-name: in-down; }
        .slide-inner {
            margin: auto 0;
            display: flex;
            flex-direction: column;
            gap: 18px;
            text-align: center;
        }
        .title {
            align-self: center;
            font-size: .8rem;
            font-weight: 600;
            letter-spacing: .02em;
            color: var(--bb-primary);
            background: var(--bb-primary-soft);
            padding: 4px 12px;
            border-radius: 999px;
        }
        .text {
            font-family: var(--bb-font-ar);
            font-size: calc(clamp(1.45rem, 1.05rem + 1.6vw, 2.1rem) * var(--scale, 1));
            line-height: 2;
            white-space: pre-line;
            overflow-wrap: break-word;
        }
        .text.quran { font-family: var(--bb-font-quran); line-height: 2.3; }
        .text[dir="ltr"] { font-family: var(--bb-font); line-height: 1.6; }
        .sub {
            font-family: var(--bb-font);
            font-size: calc(1.02rem * var(--scale, 1));
            line-height: 1.7;
            color: var(--bb-muted);
            white-space: pre-line;
            border-top: 1px dashed var(--bb-border);
            padding-top: 16px;
        }
        .sub.lead { font-size: calc(clamp(1.15rem, 1rem + .8vw, 1.45rem) * var(--scale, 1)); color: var(--bb-text); border-top: 0; padding-top: 0; }
        .sub .tag {
            display: inline-block;
            margin-inline-end: 8px;
            padding: 0 6px;
            border-radius: 6px;
            font-size: .7rem;
            font-weight: 700;
            letter-spacing: .04em;
            vertical-align: middle;
            color: var(--bb-primary-strong);
            background: var(--bb-primary-soft);
        }
        .transport { display: inline-flex; align-items: center; gap: 4px; }
        .reel { position: relative; }
        .lang-menu {
            position: absolute;
            inset-inline: var(--bb-gutter);
            bottom: calc(76px + env(safe-area-inset-bottom));
            z-index: 5;
            display: grid;
            gap: 10px;
            padding: 14px 16px;
            border-radius: var(--bb-radius);
            background: var(--bb-elevated);
            border: 1px solid var(--bb-border);
            box-shadow: var(--bb-shadow-lg);
            animation: in-next .2s var(--bb-ease);
        }
        .lang-menu strong { font-size: .85rem; color: var(--bb-muted); }
        .foot {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 8px;
            color: var(--bb-muted);
            font-size: .85rem;
        }
        /* A long reference («الخلاصة البهية فى ترتيب أحداث السيرة النبوية…») wraps instead of pushing the buttons out. */
        .foot .chip { background: transparent; white-space: normal; min-width: 0; max-width: 100%; overflow-wrap: anywhere; text-align: start; }
        .repeat { color: var(--bb-accent); border-color: currentColor; }
        /* Long passages (tafsir, explanations) are read, not recited: a book size, aligned to the start. */
        .text.long {
            font-size: calc(clamp(1.08rem, 1rem + .35vw, 1.25rem) * var(--scale, 1));
            line-height: 2.05;
            text-align: justify;
        }
        .more-link { border: 0; background: none; padding: 0; font: inherit; color: var(--bb-primary-strong); font-weight: 600; text-decoration: underline; cursor: pointer; }
        .note {
            font-size: calc(.95rem * var(--scale, 1));
            line-height: 1.8;
            color: var(--bb-muted);
            background: var(--bb-surface);
            border-radius: var(--bb-radius);
            padding: 12px 16px;
        }

        .paused-badge {
            position: absolute;
            top: 12px;
            inset-inline-end: 12px;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            padding: 4px 10px;
            border-radius: 999px;
            font-size: .78rem;
            background: var(--bb-text);
            color: var(--bb-bg);
            z-index: 2;
            animation: in-next .2s;
        }

        .done {
            position: absolute;
            inset: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 14px;
            padding: 24px;
            text-align: center;
            background: color-mix(in srgb, var(--bb-elevated) 94%, transparent);
            z-index: 3;
            animation: in-next .3s var(--bb-ease);
        }
        .done .icon { font-size: 48px; color: var(--bb-primary); }
        .done h3 { font-size: 1.4rem; }
        .done p { color: var(--bb-muted); }

        .dock {
            display: flex;
            align-items: center;
            gap: 4px;
            padding: 6px;
            border-radius: 999px;
            background: var(--bb-surface);
            border: 1px solid var(--bb-border);
        }
        .dock .spacer { flex: 1; }
        .dock .play {
            width: 46px;
            height: 46px;
            background: var(--bb-primary);
            color: var(--bb-on-primary);
        }
        .dock .play:hover { background: var(--bb-primary-strong); color: var(--bb-on-primary); }
        .dock .speed {
            min-width: 48px;
            height: 36px;
            padding: 0 8px;
            border-radius: 999px;
            font-size: .82rem;
            font-weight: 700;
            font-variant-numeric: tabular-nums;
            color: var(--bb-muted);
        }
        .dock .speed:hover { background: var(--bb-surface-2); color: var(--bb-text); }
        .hint { text-align: center; font-size: .75rem; color: var(--bb-muted); }
        .views { align-self: center; width: min(100%, 320px); flex: none; }
    `, verseStyles, hadithStyles, css`

        .drawer {
            position: fixed;
            inset-block: 0;
            inset-inline-start: 0;
            width: min(380px, 88vw);
            z-index: 70;
            display: flex;
            flex-direction: column;
            background: var(--bb-elevated);
            border-inline-end: 1px solid var(--bb-border);
            box-shadow: var(--bb-shadow-lg);
            animation: in-side .25s var(--bb-ease);
        }
        .drawer header {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px 12px 8px 16px;
        }
        .drawer header h2 { flex: 1; font-size: var(--bb-h2, 1.05rem); }
        .search { margin: 0 16px 8px; }
        .drawer ol { list-style: none; overflow-y: auto; padding: 4px 8px 16px; }
        .drawer li button {
            width: 100%;
            display: flex;
            gap: 12px;
            align-items: baseline;
            padding: 10px 12px;
            border-radius: var(--bb-radius-sm);
            text-align: start;
            line-height: 1.5;
        }
        .drawer li button:hover { background: var(--bb-surface); }
        .drawer li button[aria-current="true"] { background: var(--bb-primary-soft); color: var(--bb-primary-strong); font-weight: 600; }
        .drawer li small { color: var(--bb-muted); font-variant-numeric: tabular-nums; min-width: 2.5em; }
        .scrim { position: fixed; inset: 0; z-index: 69; background: rgba(0, 0, 0, .3); animation: fade .2s; }

        /* ---------- reading mode ---------- */
        .reading {
            position: relative;
            overflow-anchor: none;
            flex: 1;
            min-height: 0;
            overflow-y: auto;
            overscroll-behavior: contain;
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding: 2px 2px 24px;
            margin: 0 -2px;
        }
        .reading h2 {
            position: sticky;
            top: 0;
            z-index: 1;
            margin-top: 10px;
            padding: 8px 4px;
            font-size: .95rem;
            /* A touch of the text colour: about 5.2:1 on white (AA), and still the theme's teal. */
            color: color-mix(in srgb, var(--bb-primary-strong) 82%, var(--bb-text));
            background: var(--bb-bg);
        }
        .reading h2:first-child { margin-top: 0; }
        .passage {
            display: flex;
            flex-direction: column;
            gap: 14px;
            padding: 18px clamp(16px, 4vw, 28px) 12px;
            border-radius: var(--bb-radius);
            background: var(--bb-elevated);
            border: 1px solid var(--bb-border);
            scroll-margin-top: 48px;
        }
        .passage.current { border-color: var(--bb-primary); }
        .passage .title { align-self: flex-start; }
        .passage .text { font-size: calc(clamp(1.25rem, 1rem + 1vw, 1.7rem) * var(--scale, 1)); }
        .passage .sub.lead { font-size: calc(1.1rem * var(--scale, 1)); }
        .passage .foot { justify-content: flex-start; align-items: center; }
        .passage .foot .spacer { flex: 1; }
        .passage .foot .icon-btn { width: 34px; height: 34px; }
        .passage .foot .icon-btn .icon { font-size: 19px; }
        .passage .num { font-variant-numeric: tabular-nums; font-size: .78rem; color: var(--bb-muted); }

        @keyframes in-next { from { opacity: 0; transform: translateX(24px); } }
        @keyframes in-prev { from { opacity: 0; transform: translateX(-24px); } }
        @keyframes in-up { from { opacity: 0; transform: translateY(40px); } }
        @keyframes in-down { from { opacity: 0; transform: translateY(-40px); } }
        @keyframes in-side { from { transform: translateX(-30px); opacity: 0; } }
        @keyframes fade { from { opacity: 0; } }
        :host(:dir(rtl)) .drawer { animation-name: in-side-rtl; }
        @keyframes in-side-rtl { from { transform: translateX(30px); opacity: 0; } }

        @media (max-width: 420px) {
            .dock, .transport { gap: 0; }
            .dock .icon-btn { width: 36px; height: 36px; }
            .dock .play { width: 42px; height: 42px; }
            .hint { display: none; }
        }
    `];

    constructor() {
        super();
        this.items = [];
        this.index = 0;
        this.sections = [];
        this.font = 'ar';
        this.storeKey = 'reel';
        this.shareTitle = '';
        this.playing = true;
        this.progress = 0;
        this.speed = 1;
        this.scale = 1;
        this.langMenu = false;
        this.drawer = false;
        this.filter = '';
        this.finished = false;
        this.held = false;
        this.dirAnim = 'next';
        this.view = 'reel';
        this._elapsed = 0;
        this._last = 0;
        this._raf = 0;
        this._tick = this._tick.bind(this);
        this._onKey = this._onKey.bind(this);
    }

    connectedCallback() {
        super.connectedCallback();
        loadSurahs().then(() => this.requestUpdate(), () => {});
        const prefs = store.get(`${this.storeKey}.prefs`, {});
        this.speed = SPEEDS.includes(prefs.speed) ? prefs.speed : 1;
        // The text size is the site's own now (settings); a size chosen here before is carried over once.
        if (SCALES.includes(prefs.scale) && prefs.scale !== 1 && store.get('textSize') == null) {
            settings.setTextSize(TEXT_SIZES.reduce((a, b) => Math.abs(b - prefs.scale) < Math.abs(a - prefs.scale) ? b : a));
        }
        this.scale = 1;
        this.playing = prefs.playing ?? true;
        // A link's ?read= wins, then the profile's default view, then the last choice here, then the screen.
        const q = getQuery('read');
        if (!this.noReading) this.view = q === '1' ? 'read' : q === '0' ? 'reel' : viewPref() === 'auto' && (prefs.view === 'read' || prefs.view === 'reel') ? prefs.view : preferReel() ? 'reel' : 'read';
        window.addEventListener('keydown', this._onKey);
        this._onSaved = () => this.requestUpdate();
        window.addEventListener('bb-saved', this._onSaved);
        this._last = performance.now();
        this._raf = requestAnimationFrame(this._tick);
    }

    disconnectedCallback() {
        cancelAnimationFrame(this._raf);
        window.removeEventListener('keydown', this._onKey);
        window.removeEventListener('bb-saved', this._onSaved);
        super.disconnectedCallback();
    }

    willUpdate(changed) {
        if (changed.has('items') && this.index >= this.items.length) this.index = 0;
        if (changed.has('index') || changed.has('items')) {
            this._g = null;
            this._elapsed = 0;
            this._manual = false;
            this._setFill(0);
        }
        // Keep the current passage inside the drawn window (new items, a host moving the index).
        const [from, to] = this.readWin || [0, 0];
        if (this.view === 'read' && !changed.has('readWin')
            && (changed.has('items') || !this.readWin || this.index < from || this.index >= to)) {
            this._openWindow(this.index);
        }
    }

    _savePrefs() {
        store.set(`${this.storeKey}.prefs`, {
            speed: this.speed, scale: this.scale, playing: this.playing, view: this.view
        });
    }

    get item() {
        return this.items[this.index];
    }

    /** Languages this reel's content offers: Arabic plus any translation present. */
    get available() {
        if (this.langs?.length) return this.langs;
        const subs = ['en', 'fr'].filter(l => this.items.some(x => x.subs?.[l]));
        return ['ar', ...subs];
    }

    /** What to display for one item, following the "texts shown" setting. */
    partsOf(item) {
        const shown = this.shown(this.available);
        const subs = ['en', 'fr'].filter(l => shown.includes(l) && item.subs?.[l]).map(l => [l, item.subs[l]]);
        // Never leave a slide empty: fall back to the Arabic.
        const ar = shown.includes('ar') || !subs.length;
        return { ar, subs };
    }

    /** Reading time in ms for an item, based on its number of words. */
    durationFor(item) {
        if (!item) return 0;
        if (item.duration) return item.duration / this.speed;
        const { ar, subs } = this.partsOf(item);
        const words = ar ? countWords(item.text) : 0;
        const subWords = subs.reduce((n, [, text]) => n + countWords(text), 0);
        const noteWords = item.note ? countWords(item.note) : 0;
        const repeat = Math.min(Math.max(item.times || 1, 1), MAX_REPEAT_FACTOR);
        // A translation read on its own (no Arabic) is still repeated like the dhikr.
        const subRepeat = ar ? 1 : repeat;
        return (MS_BASE + words * MS_PER_WORD * repeat + subWords * MS_PER_SUB_WORD * subRepeat + noteWords * MS_PER_SUB_WORD) / this.speed;
    }

    _tick(now) {
        const dt = now - this._last;
        this._last = now;
        if (this.view === 'reel' && this.playing && !this.driven && !this.held && !this.drawer && !this.langMenu
            && !this.renderRoot.querySelector('bb-verse-modal')?.isOpen && !this.finished && !document.hidden && this.item) {
            this._elapsed += dt;
            const duration = this.durationFor(this.item);
            const p = Math.min(this._elapsed / duration, 1);
            this._setFill(p);
            this._autoScroll(p);
            if (p >= 1) this.next(true);
        }
        this._raf = requestAnimationFrame(this._tick);
    }

    // Progress is painted directly to avoid a Lit render on every frame.
    _setFill(p) {
        this.progress = p;
        const fill = this.renderRoot.querySelector('.track-fill');
        if (fill) fill.style.width = `${p * 100}%`;
        const track = this.renderRoot.querySelector('.track');
        if (track) track.setAttribute('aria-valuenow', Math.round(p * 100));
    }

    // Long passages scroll themselves gently while the timer runs,
    // unless the reader has started scrolling by hand.
    _autoScroll(p) {
        if (this._manual) return;
        const slide = this.renderRoot.querySelector('.slide');
        if (!slide) return;
        const max = slide.scrollHeight - slide.clientHeight;
        if (max <= 4) return;
        const eased = Math.min(Math.max((p - 0.12) / 0.8, 0), 1);
        slide.scrollTop = eased * max;
    }

    go(index, dir = index > this.index ? 'next' : 'prev') {
        if (index < 0 || index >= this.items.length) return;
        if (this.view === 'read') {
            const [from, to] = this.readWin || [0, 0];
            if (index < from || index >= to) {
                this._openWindow(index);
                this._pendingScroll = index;
            } else {
                this._scrollTo(index, 'smooth');
            }
            return this._setIndex(index);
        }
        this.finished = false;
        this.dirAnim = dir;
        this.index = index;
        this.dispatchEvent(new CustomEvent('reel-change', { detail: { index }, bubbles: true, composed: true }));
    }

    next(auto = false, dir = 'next') {
        if (this.index < this.items.length - 1) this.go(this.index + 1, dir);
        else if (auto) this.finished = true;
    }

    prev(dir = 'prev') {
        this.go(this.index - 1, dir);
    }

    togglePlay() {
        if (this.finished) return this.restart();
        this.playing = !this.playing;
        this._savePrefs();
    }

    restart() {
        this.finished = false;
        this.playing = true;
        this.go(0, 'prev');
    }

    cycleSpeed() {
        this.speed = SPEEDS[(SPEEDS.indexOf(this.speed) + 1) % SPEEDS.length];
        this._savePrefs();
    }

    cycleScale() {
        settings.cycleTextSize();
    }

    async copy(it = this.item) {
        if (!it) return;
        const { ar, subs } = this.partsOf(it);
        const parts = [ar ? plain(it.text) : '', ...subs.map(([, t]) => plain(t)), it.ref || ''].filter(Boolean);
        await copyText(parts.join('\n\n'));
    }

    async share(it = this.item) {
        if (!it) return;
        const { ar, subs } = this.partsOf(it);
        const text = plain(ar ? it.text : subs[0][1]);
        await shareContent({
            title: this.shareTitle || document.title,
            text: text.length > 280 ? `${text.slice(0, 277)}…` : text
        });
    }

    /** The passage becomes the current one first, so the page's URL points at it. */
    async _focus(it) {
        const i = this.items.indexOf(it);
        if (i >= 0 && i !== this.index) {
            this._setIndex(i);
            await this.updateComplete;
        }
    }

    image(it = this.item) {
        if (!it) return;
        const { ar, subs } = this.partsOf(it);
        shareImage({
            text: plain(ar ? it.text : subs[0]?.[1] || ''),
            sub: ar && subs[0] ? plain(subs[0][1]) : '',
            ref: plain(it.ref || this.shareTitle || ''),
            quran: this.font === 'quran'
        });
    }

    async save(it = this.item) {
        if (!it) return;
        await this._focus(it);
        const { ar, subs } = this.partsOf(it);
        toggleSaved({
            app: this.storeKey,
            title: plain(it.title || this.shareTitle || document.title),
            text: plain(ar ? it.text : subs[0]?.[1] || ''),
            ref: plain(it.ref || '')
        });
    }

    saveButton(it = this.item) {
        const on = it && it === this.item && isSaved(here());
        return html`<button class="icon-btn ${on ? 'active' : ''}" @click=${() => this.save(it)} title=${this.t('save')} aria-label=${this.t('save')} aria-pressed=${on}>${icon(on ? 'bookmark_added' : 'bookmark', on ? 'fill' : '')}</button>`;
    }

    /* ---------- gestures ----------
     * Same rules in every language, like stories and reels:
     *   swipe left or up (or tap the right side)   = next
     *   swipe right or down (or tap the left side) = previous
     * A vertical swipe only changes passage when the text cannot scroll further
     * that way, so long passages still scroll normally first.
     * The slide follows the finger while dragging. Touch uses touch events,
     * mouse/pen use pointer events, so a gesture is never handled twice. */

    _slide() {
        return this.renderRoot.querySelector('.slide');
    }

    /** Can the current slide still scroll in the direction of a finger moving by dy? */
    _canScroll(dy) {
        const el = this._slide();
        if (!el) return false;
        if (dy < 0) return el.scrollTop + el.clientHeight < el.scrollHeight - 2;
        return el.scrollTop > 1;
    }

    _gStart(x, y, target, touch) {
        if (target?.closest?.('button, a, input')) return;
        this._g = { x, y, t: performance.now(), axis: null, d: 0, touch };
        clearTimeout(this._holdTimer);
        this._holdTimer = setTimeout(() => {
            if (this._g && !this._g.axis) this.held = true;
        }, 220);
    }

    _gMove(x, y) {
        const g = this._g;
        if (!g) return;
        const dx = x - g.x;
        const dy = y - g.y;
        if (!g.axis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
            clearTimeout(this._holdTimer);
            this.held = false;
            if (Math.abs(dx) > Math.abs(dy)) g.axis = 'x';
            // Vertical: let the text scroll if it can, otherwise the reel takes over.
            else g.axis = g.touch && this._canScroll(dy) ? 'scroll' : 'y';
        }
        if (g.axis !== 'x' && g.axis !== 'y') return;
        const d = g.axis === 'x' ? dx : dy;
        const blocked = d < 0 ? this.index >= this.items.length - 1 : this.index <= 0;
        g.d = blocked ? d * 0.25 : d;
        this._drag(g.axis, g.d);
    }

    _gEnd(x) {
        clearTimeout(this._holdTimer);
        const g = this._g;
        this._g = null;
        const wasHeld = this.held;
        this.held = false;
        if (!g) return;

        if (g.axis === 'x' || g.axis === 'y') {
            const speed = Math.abs(g.d) / (performance.now() - g.t);
            const far = Math.abs(g.d) > 60 || (speed > 0.45 && Math.abs(g.d) > 24);
            const forward = g.d < 0;
            const canMove = forward ? this.index < this.items.length - 1 : this.index > 0;
            if (far && canMove) {
                this._drag(g.axis, 0);
                const vertical = g.axis === 'y';
                forward ? this.next(false, vertical ? 'up' : 'next') : this.prev(vertical ? 'down' : 'prev');
            } else {
                this._drag(g.axis, 0, true);
            }
            return;
        }
        if (wasHeld || g.axis) return;
        if (window.getSelection()?.toString()) return;

        const rect = this.renderRoot.querySelector('.stage').getBoundingClientRect();
        const ratio = (x - rect.left) / rect.width;
        if (ratio < 0.28) this.prev();
        else if (ratio > 0.72) this.next();
        else this.togglePlay();
    }

    _drag(axis, d, animate = false) {
        const slide = this._slide();
        if (!slide) return;
        slide.style.transition = animate ? 'transform .25s var(--bb-ease), opacity .25s' : 'none';
        slide.style.transform = d ? `translate${axis === 'y' ? 'Y' : 'X'}(${d}px)` : '';
        slide.style.opacity = d ? String(1 - Math.min(Math.abs(d) / 500, 0.45)) : '';
    }

    _touchStart(e) {
        if (e.touches.length !== 1) return this._gCancel();
        const t = e.touches[0];
        this._gStart(t.clientX, t.clientY, e.composedPath()[0], true);
    }

    _touchMove(e) {
        const t = e.touches[0];
        this._gMove(t.clientX, t.clientY);
        const axis = this._g?.axis;
        if (axis === 'scroll') this._manual = true;
        // A drag the reel owns must not scroll the page, pull to refresh, or go back.
        if ((axis === 'x' || axis === 'y') && e.cancelable) e.preventDefault();
    }

    _touchEnd(e) {
        this._gEnd(e.changedTouches[0].clientX);
    }

    _pointerDown(e) {
        if (e.pointerType === 'touch' || e.button > 0) return;
        this._gStart(e.clientX, e.clientY, e.composedPath()[0], false);
    }

    _pointerMove(e) {
        if (e.pointerType === 'touch') return;
        this._gMove(e.clientX, e.clientY);
    }

    _pointerUp(e) {
        if (e.pointerType === 'touch') return;
        this._gEnd(e.clientX);
    }

    _gCancel() {
        clearTimeout(this._holdTimer);
        const axis = this._g?.axis;
        if (axis === 'x' || axis === 'y') this._drag(axis, 0, true);
        this._g = null;
        this.held = false;
    }

    // Mouse wheel / trackpad: scroll the text first, then move between passages.
    _wheel(e) {
        const vertical = Math.abs(e.deltaY) >= Math.abs(e.deltaX);
        const delta = vertical ? e.deltaY : e.deltaX;
        if (vertical && this._canScroll(-delta)) {
            this._manual = true;
            return;
        }
        e.preventDefault();
        const now = performance.now();
        if (Math.abs(delta) < 20 || now - (this._lastWheel || 0) < 700) return;
        this._lastWheel = now;
        if (delta > 0) this.next(false, vertical ? 'up' : 'next');
        else this.prev(vertical ? 'down' : 'prev');
    }

    _onKey(e) {
        // Focused controls handle their own keys (Space on a button already clicks it).
        if (e.composedPath()[0]?.closest?.('input, textarea, select, button, a')) return;
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === 'Escape') { this.drawer = false; this.langMenu = false; return; }
        // In reading mode the keys scroll the page as usual.
        if (this.view === 'read') return;
        if (e.key === 'ArrowRight') { e.preventDefault(); this.next(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); this.prev(); }
        else if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); this.next(false, 'up'); }
        else if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); this.prev('down'); }
        else if (e.key === ' ' || e.key === 'k') { e.preventDefault(); this.togglePlay(); }
    }

    /* ---------- sections ---------- */

    get currentSection() {
        let current = null;
        for (const s of this.sections || []) {
            if (s.index <= this.index) current = s;
            else break;
        }
        return current;
    }

    /* ---------- reading mode ---------- */

    _openWindow(index) {
        this.readWin = [Math.max(0, index - WIN_BEFORE), Math.min(this.items.length, index + WIN_AFTER)];
    }

    toggleView() {
        this.view = this.view === 'read' ? 'reel' : 'read';
        if (this.view === 'read') this._openWindow(this.index);
        this.finished = false;
        this.langMenu = false;
        setQuery({ read: this.view === 'read' ? 1 : null });
        this._savePrefs();
    }

    _setIndex(index) {
        if (index === this.index) return;
        this.index = index;
        this.dispatchEvent(new CustomEvent('reel-change', { detail: { index }, bubbles: true, composed: true }));
    }

    // Scroll again once fonts and layout have settled, and ignore the
    // observer meanwhile so the jump itself does not move the bookmark.
    _scrollTo(index, behavior = 'auto') {
        this._scrolling = true;
        // Scroll the reading pane only: scrollIntoView would also move the page and hide the switch above.
        const go = b => {
            const list = this.renderRoot.querySelector('.reading');
            const el = this.renderRoot.querySelector(`.passage[data-i="${index}"]`);
            if (!list || !el) return;
            const top = list.scrollTop + el.getBoundingClientRect().top - list.getBoundingClientRect().top;
            list.scrollTo({ top, behavior: b === 'smooth' ? 'smooth' : 'instant' });
        };
        go(behavior);
        clearTimeout(this._scrollTimer);
        if (behavior === 'auto') {
            requestAnimationFrame(() => go('auto'));
            document.fonts?.ready.then(() => this._scrolling && go('auto'));
        }
        // A long list (2,000+ passages) may still be laying out: align once more before listening again,
        // or the end of the passage above would be taken for the current one.
        this._scrollTimer = setTimeout(() => {
            if (behavior === 'auto') go('auto');
            requestAnimationFrame(() => (this._scrolling = false));
        }, behavior === 'smooth' ? 800 : 600);
    }

    // The current passage is the last one starting above a line just under
    // the sticky section heading.
    _onReadScroll(e) {
        if (this._scrolling || this._readFrame) return;
        const list = e.currentTarget;
        this._readFrame = requestAnimationFrame(() => {
            this._readFrame = 0;
            this._growWindow(list);
            const line = list.scrollTop + 64;
            const passages = list.querySelectorAll('.passage');
            let lo = 0, hi = passages.length - 1, at = 0;
            while (lo <= hi) {
                const mid = (lo + hi) >> 1;
                if (passages[mid].offsetTop <= line) { at = mid; lo = mid + 1; } else hi = mid - 1;
            }
            if (passages[at]) this._setIndex(+passages[at].dataset.i);
        });
    }

    // Near an end of the drawn passages, draw more. Passages added above would push
    // the text down: the scroll position is moved by the same height in updated().
    _growWindow(list) {
        const [from, to] = this.readWin || [0, 0];
        if (from > 0 && list.scrollTop < WIN_EDGE) {
            this._anchor = { height: list.scrollHeight, top: list.scrollTop };
            this.readWin = [Math.max(0, from - WIN_STEP), to];
        } else if (to < this.items.length && list.scrollTop + list.clientHeight > list.scrollHeight - WIN_EDGE) {
            this.readWin = [from, Math.min(this.items.length, to + WIN_STEP)];
        }
    }

    renderPassage(it, i) {
        const { ar, subs } = this.partsOf(it);
        return html`
            <article class="passage ${i === this.index ? 'current' : ''}" data-i=${i}>
                ${it.title ? html`<span class="title">${it.title}</span>` : ''}
                ${ar ? html`<p class="text ${this.font === 'quran' ? 'quran' : ''} ${this.isLong(it) ? 'long' : ''}" dir=${it.dir || 'rtl'} lang=${it.dir === 'ltr' ? '' : 'ar'}>${this.links(it.text, it)}</p>` : ''}
                ${subs.map(([l, text], k) => html`
                    <p class="sub ${!ar && k === 0 ? 'lead' : ''}" lang=${l} dir="ltr">${subs.length + (ar ? 1 : 0) > 1 ? html`<span class="tag">${l.toUpperCase()}</span>` : ''}${this.links(text, it)}</p>`)}
                ${it.note ? html`<p class="note" dir="auto">${this.links(it.note, it)}</p>` : ''}
                ${this.renderExtra(it)}
                <div class="foot">
                    <span class="num">${this.num(i + 1)}</span>
                    ${it.times > 1 ? html`<span class="chip repeat">${icon('repeat')}${this.tn('repeat', it.times)}</span>` : ''}
                    ${it.ref ? html`<span class="chip" dir="auto">${linkHadith(it.ref)}</span>` : ''}
                    <span class="spacer"></span>
                    ${this.saveButton(it)}
                    <button class="icon-btn" @click=${() => this.copy(it)} title=${this.t('copy')} aria-label=${this.t('copy')}>${icon('content_copy')}</button>
                    <button class="icon-btn" @click=${() => this.image(it)} title=${this.t('shareImage')} aria-label=${this.t('shareImage')}>${icon('image')}</button>
                    <button class="icon-btn" @click=${() => this.share(it)} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
                </div>
            </article>`;
    }

    // Reading (every passage on one page) or reel (one per screen): the same switch in every app.
    renderViewToggle() {
        if (this.noReading) return '';
        return html`
            <div class="views seg" role="group">
                ${[['read', 'menu_book', 'readingView'], ['reel', 'view_carousel', 'reelView']].map(([v, ic, label]) => html`
                    <button aria-pressed=${this.view === v} @click=${() => this.view !== v && this.toggleView()}>
                        ${icon(ic)}<span>${this.t(label)}</span>
                    </button>`)}
            </div>`;
    }

    renderReadView() {
        const section = this.currentSection;
        const multi = this.available.length > 1;
        const starts = new Map((this.sections || []).map(s => [s.index, s.label]));
        const [from, to] = this.readWin || [0, 0];
        return html`
            <div class="reel" style="--scale:${this.scale}">
                ${this.renderViewToggle()}
                <div class="meta">
                    ${this.sections?.length
                        ? html`<button class="section" @click=${() => (this.drawer = true)} aria-label=${this.t('contents')}>
                                ${icon('toc')}<span>${section?.label || this.t('contents')}</span>
                            </button>`
                        : html`<span style="flex:1"></span>`}
                    <span class="count">${this.t('of', { a: this.num(this.index + 1), b: this.num(this.items.length) })}</span>
                </div>
                <div class="reading" @scroll=${this._onReadScroll}>
                    ${this.items.slice(from, to).map((it, k) => html`
                        ${starts.has(from + k) ? html`<h2 dir="auto">${starts.get(from + k)}</h2>` : ''}
                        ${this.renderPassage(it, from + k)}`)}
                </div>
                <div class="dock">
                    <span class="spacer"></span>
                    <button class="icon-btn" @click=${this.cycleScale} title=${this.t('fontSize')} aria-label=${this.t('fontSize')}>${icon('format_size')}</button>
                    ${multi ? html`
                        <button class="icon-btn ${this.langMenu ? 'active' : ''}" @click=${() => (this.langMenu = !this.langMenu)}
                                title=${this.t('textsShown')} aria-label=${this.t('textsShown')} aria-expanded=${this.langMenu}>${icon('translate')}</button>` : ''}
                </div>
                ${this.langMenu && multi ? html`
                    <div class="lang-menu" role="dialog" aria-label=${this.t('textsShown')}>
                        <strong>${this.t('textsShown')}</strong>
                        ${contentPicker(this, this.available)}
                    </div>` : ''}
            </div>
            ${this.drawer ? this.renderDrawer() : ''}
            <bb-verse-modal></bb-verse-modal>
        `;
    }

    render() {
        const it = this.item;
        if (!it) return html``;
        if (this.view === 'read') return this.renderReadView();
        const section = this.currentSection;
        const { ar, subs } = this.partsOf(it);
        const multi = this.available.length > 1;

        return html`
            <div class="reel" style="--scale:${this.scale}">
                ${this.renderViewToggle()}
                <div class="top">
                    <div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(this.progress * 100)}>
                        <div class="track-fill" style="width:${this.progress * 100}%"></div>
                    </div>
                    <div class="meta">
                        ${this.sections?.length
                            ? html`<button class="section" @click=${() => (this.drawer = true)} aria-label=${this.t('contents')}>
                                    ${icon('toc')}<span>${section?.label || this.t('contents')}</span>
                                </button>`
                            : html`<span style="flex:1"></span>`}
                        <span class="count">${this.t('of', { a: this.num(this.index + 1), b: this.num(this.items.length) })}</span>
                    </div>
                </div>

                <div class="stage"
                     @touchstart=${this._touchStart}
                     @touchmove=${this._touchMove}
                     @touchend=${this._touchEnd}
                     @touchcancel=${this._gCancel}
                     @pointerdown=${this._pointerDown}
                     @pointermove=${this._pointerMove}
                     @pointerup=${this._pointerUp}
                     @pointercancel=${e => e.pointerType !== 'touch' && this._gCancel()}
                     @contextmenu=${e => e.preventDefault()}>
                    ${keyed(this.index, html`
                        <article class="slide ${this.dirAnim}"
                                 @wheel=${this._wheel}>
                            <div class="slide-inner">
                                ${it.title ? html`<span class="title">${it.title}</span>` : ''}
                                ${ar ? html`<p class="text ${this.font === 'quran' ? 'quran' : ''} ${this.isLong(it) ? 'long' : ''}" dir=${it.dir || 'rtl'} lang=${it.dir === 'ltr' ? '' : 'ar'}>${this.links(it.text, it)}</p>` : ''}
                                ${subs.map(([l, text], k) => html`
                                    <p class="sub ${!ar && k === 0 ? 'lead' : ''}" lang=${l} dir="ltr">${subs.length + (ar ? 1 : 0) > 1 ? html`<span class="tag">${l.toUpperCase()}</span>` : ''}${this.links(text, it)}</p>`)}
                                ${it.note ? html`<p class="note" dir="auto">${this.links(it.note, it)}</p>` : ''}
                                ${this.renderExtra(it)}
                                <div class="foot">
                                    ${it.times > 1 ? html`<span class="chip repeat">${icon('repeat')}${this.tn('repeat', it.times)}</span>` : ''}
                                    ${it.ref ? html`<span class="chip" dir="auto">${linkHadith(it.ref)}</span>` : ''}
                                </div>
                            </div>
                        </article>
                    `)}
                    ${!this.playing || this.held
                        ? html`<span class="paused-badge">${icon('pause', 'fill')}${this.t('pause')}</span>`
                        : ''}
                    ${this.finished ? html`
                        <div class="done">
                            ${icon('task_alt')}
                            <h3>${this.t('finished')}</h3>
                            <p>${this.t('finishedSub')}</p>
                            <button class="btn" @click=${this.restart}>${icon('replay')}${this.t('restart')}</button>
                        </div>` : ''}
                </div>

                <div class="dock">
                    <span class="transport" dir="ltr">
                        <button class="icon-btn" @click=${this.prev} ?disabled=${this.index === 0} aria-label=${this.t('previous')} title=${this.t('previous')}>${icon('skip_previous')}</button>
                        <button class="icon-btn play" @click=${this.togglePlay} aria-label=${this.playing ? this.t('pause') : this.t('play')} title=${this.playing ? this.t('pause') : this.t('play')}>
                            ${icon(this.finished ? 'replay' : this.playing ? 'pause' : 'play_arrow', 'fill')}
                        </button>
                        <button class="icon-btn" @click=${() => this.next()} ?disabled=${this.index >= this.items.length - 1} aria-label=${this.t('next')} title=${this.t('next')}>${icon('skip_next')}</button>
                    </span>
                    <span class="spacer"></span>
                    <button class="speed" dir="ltr" @click=${this.cycleSpeed} title=${this.t('speed')} aria-label=${this.t('speed')}>${this.speed}×</button>
                    <button class="icon-btn" @click=${this.cycleScale} title=${this.t('fontSize')} aria-label=${this.t('fontSize')}>${icon('format_size')}</button>
                    ${multi ? html`
                        <button class="icon-btn ${this.langMenu ? 'active' : ''}" @click=${() => (this.langMenu = !this.langMenu)}
                                title=${this.t('textsShown')} aria-label=${this.t('textsShown')} aria-expanded=${this.langMenu}>${icon('translate')}</button>` : ''}
                    ${this.saveButton()}
                    <button class="icon-btn" @click=${() => this.copy()} title=${this.t('copy')} aria-label=${this.t('copy')}>${icon('content_copy')}</button>
                    <button class="icon-btn" @click=${() => this.image()} title=${this.t('shareImage')} aria-label=${this.t('shareImage')}>${icon('image')}</button>
                    <button class="icon-btn" @click=${() => this.share()} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
                </div>
                ${this.langMenu && multi ? html`
                    <div class="lang-menu" role="dialog" aria-label=${this.t('textsShown')}>
                        <strong>${this.t('textsShown')}</strong>
                        ${contentPicker(this, this.available)}
                    </div>` : ''}
                <p class="hint">${this.t('holdHint')}</p>
            </div>
            ${this.drawer ? this.renderDrawer() : ''}
            <bb-verse-modal></bb-verse-modal>
        `;
    }

    /** Quran references in a text as buttons opening the verse modal. */
    /** item.extra, a second note; with item.extraAll and item.extraMore, a button that shows the whole of it. */
    renderExtra(it) {
        if (!it.extra) return '';
        const all = it.extraAll && this.expanded?.has(it);
        return html`<p class="note" dir="auto">${this.links(all ? it.extraAll : it.extra, it)}${it.extraAll && !all
            ? html` <button class="more-link" @click=${e => { e.stopPropagation(); this.expanded = new Set([...(this.expanded || []), it]); }}>${it.extraMore}</button>` : ''}</p>`;
    }

    links(text, it) {
        return linkHadith(linkVerses(text, (s, from, to) => this.renderRoot.querySelector('bb-verse-modal').open(s, from, to), it.surah || 0, { quotes: this.quotes }));
    }

    isLong(it) {
        return it.text.length > LONG_WORDS * 5 && countWords(it.text) > LONG_WORDS;
    }

    renderDrawer() {
        const q = fold(this.filter.trim());
        const current = this.currentSection;
        const list = (this.sections || []).filter(s => !q || fold(s.label).includes(q));
        return html`
            <div class="scrim" @click=${() => (this.drawer = false)}></div>
            <aside class="drawer" role="dialog" aria-label=${this.t('contents')}>
                <header>
                    <h2>${this.t('contents')}</h2>
                    <button class="icon-btn" @click=${() => (this.drawer = false)} aria-label=${this.t('close')}>${icon('close')}</button>
                </header>
                <label class="search">
                    ${icon('search')}
                    <input type="search" placeholder=${this.t('search')} .value=${this.filter}
                           @input=${e => (this.filter = e.target.value)} />
                </label>
                <ol>
                    ${list.map(s => html`
                        <li><button aria-current=${s === current} @click=${() => { this.drawer = false; this.go(s.index); }}>
                            <small>${this.num(this.sections.indexOf(s) + 1)}</small><span dir="auto">${s.label}</span>
                        </button></li>
                    `)}
                </ol>
            </aside>
        `;
    }

    updated(changed) {
        if (this.view === 'read' && (changed.has('view') || changed.has('items'))) this._scrollTo(this.index);
        // The whole reel's reading time, at normal speed and with each dhikr's repetitions, for the bar.
        if (this.items?.length && (changed.has('items') || changed.has('lang'))) announceReadTime(this.items.reduce((n, it) => n + this.durationFor(it) * this.speed, 0));
        if (this._pendingScroll !== undefined && changed.has('readWin')) {
            this._scrollTo(this._pendingScroll);
            this._pendingScroll = undefined;
        }
        if (this._anchor && changed.has('readWin')) {
            const list = this.renderRoot.querySelector('.reading');
            if (list) list.scrollTop = this._anchor.top + (list.scrollHeight - this._anchor.height);
            this._anchor = null;
        }
        if (changed.has('drawer') && this.drawer) {
            this.renderRoot.querySelector('.drawer [aria-current="true"]')?.scrollIntoView({ block: 'center' });
        }
    }
}
customElements.get('bb-reel') || customElements.define('bb-reel', BbReel);
