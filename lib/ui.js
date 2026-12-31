import { LitElement, html, css } from './lit.js';
import { I18nElement, LANGS, THEMES, DIGITS, MONTH_NAMES, TEXT_SIZES, CONTENT_LANGS, settings, pick } from './i18n.js';
import { APPS, GROUPS, appById, isShown, isRemembered, groupApps, kidsMode, simpleMode, setKidsMode, forKids, currentMode, setMode, KIDS_HIDDEN_GROUPS } from './apps.js';
import { store, backupInfo } from './store.js';
import { VERSION } from './version.js';
import { BRAND, REPORT_EMAIL, reportMail } from './brand.js';
import './activity.js';
import './related.js';
import { canInstall, installApp, installed } from './pwa.js';
import { markBack, toTop } from './scroll.js';

/** Material Symbols icon. Add `flip` for arrows that should mirror in RTL. */
/**
 * Reading time. Arabic is read slowly, as a dhikr is said (0.65 s a word, as the reels do), other text
 * at 0.28 s a word. A page with repeated adhkar announces its own total with announceReadTime(ms), the
 * repetitions counted; otherwise the bar estimates it from the words on the page.
 */
export const MS_AR_WORD = 650, MS_WORD = 280;
const ARABIC = /[\u0600-\u06FF]/;
export function textMs(text = '', times = 1) {
    let ms = 0;
    for (const w of String(text).replace(/<[^>]+>/g, ' ').split(/\s+/)) if (w) ms += ARABIC.test(w) ? MS_AR_WORD * times : MS_WORD;
    return ms;
}
export function announceReadTime(ms) {
    document.dispatchEvent(new CustomEvent('bb-read-time', { detail: { ms } }));
}

/** Scrolls `root` (a shadow root) to the section with this id and puts it in the address, so the bar's
 *  copy-link and share carry it. Returns the element, or null when there is none. */
export function jumpTo(root, id, smooth = true) {
    const el = root?.getElementById(id);
    if (!el) return null;
    el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    if (location.hash !== `#${id}`) history.replaceState(history.state, '', `#${id}`);
    return el;
}

export const icon = (name, cls = '') => html`<span class="icon ${cls}" aria-hidden="true">${name}</span>`;

export const scrollbar = css`
    ::-webkit-scrollbar { width: 10px; height: 10px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb {
        background-color: var(--bb-scroll-thumb);
        border-radius: 999px;
        border: 3px solid transparent;
        background-clip: content-box;
        min-height: 40px;
    }
    ::-webkit-scrollbar-thumb:hover { background-color: var(--bb-scroll-thumb-hover); }
    @supports not selector(::-webkit-scrollbar) {
        * { scrollbar-width: thin; scrollbar-color: var(--bb-scroll-thumb) transparent; }
    }
`;

/**
 * A row of chips to a page's sections, kept under the top bar while reading (<nav class="pinned">), its chips lit
 * (class "on") for the section in view. The row's style, and SectionSpy, the controller that follows the sections.
 */
export const pinnedRow = css`
    nav.pinned { position: sticky; top: var(--bb-bar-h); z-index: 4; display: flex; flex-wrap: nowrap; justify-content: flex-start; gap: 8px;
        overflow-x: auto; scrollbar-width: none; margin: 0 calc(-1 * var(--bb-gutter)) 14px; padding: 8px var(--bb-gutter);
        background: color-mix(in srgb, var(--bb-bg) 90%, transparent); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        /* A wide fade at the end shows that the row scrolls on; it follows the reading direction. */
        --fade: linear-gradient(var(--fade-dir, to right), transparent, #000 var(--bb-gutter), #000 calc(100% - 48px), transparent);
        mask-image: var(--fade); -webkit-mask-image: var(--fade); }
    nav.pinned:dir(rtl) { --fade-dir: to left; }
    nav.pinned::-webkit-scrollbar { display: none; }
    nav.pinned .chip { flex: none; white-space: nowrap; max-width: none; }
    nav.pinned .chip.on { border-color: var(--c, var(--bb-primary)); background: color-mix(in srgb, var(--c, var(--bb-primary)) 16%, var(--bb-elevated)); font-weight: 700; }
`;

/**
 * Follows which section of `host` is being read: `new SectionSpy(host, 'section.card')` (a selector in the host's
 * shadow root, or a function giving the sections in page order, wherever they are), then in render
 * `spy.active === id` lights its chip. The section read is the last whose top has passed the upper third of the
 * screen; its chip is scrolled into the middle of nav.pinned.
 */
export class SectionSpy {
    constructor(host, targets, line = 0.3) {
        this.host = host;
        this.targets = targets;
        this.line = line;
        this.active = '';
        this.onScroll = () => {
            if (this.raf) return;
            this.raf = requestAnimationFrame(() => { this.raf = 0; this.measure(); });
        };
        host.addController(this);
    }

    hostConnected() {
        window.addEventListener('scroll', this.onScroll, { passive: true });
        window.addEventListener('resize', this.onScroll, { passive: true });
    }

    hostDisconnected() {
        window.removeEventListener('scroll', this.onScroll);
        window.removeEventListener('resize', this.onScroll);
        cancelAnimationFrame(this.raf);
        this.raf = 0;
    }

    hostUpdated() {
        if (!this.measured) { this.measured = true; this.onScroll(); }
        if (!this.center) return;
        this.center = false;
        const nav = this.host.renderRoot.querySelector('nav.pinned'), chip = nav?.querySelector('.chip.on');
        if (chip) {
            const n = nav.getBoundingClientRect(), c = chip.getBoundingClientRect();
            nav.scrollBy({ left: c.left + c.width / 2 - (n.left + n.width / 2), behavior: 'smooth' });
        }
    }

    measure() {
        // Nothing to light on a page without the row (a guide of one or two sections).
        if (!this.host.renderRoot?.querySelector('nav.pinned')) return;
        const els = typeof this.targets === 'function' ? this.targets() : [...this.host.renderRoot.querySelectorAll(this.targets)];
        const y = innerHeight * this.line;
        let id = '';
        for (const el of els) if (el?.id && el.getBoundingClientRect().top <= y) id = el.id;
        if (id !== this.active) { this.active = id; this.center = true; this.host.requestUpdate(); }
    }
}

export const base = css`
    :host { box-sizing: border-box; }
    /* --ct: the app colour as text. In the dark theme it is mixed toward the text colour so it stays readable on a
       dark card; on every element, so a card that sets its own --c gets its own --ct. Fills keep --c. */
    :host, * { --ct: color-mix(in srgb, var(--c, var(--bb-primary)), var(--bb-text) var(--bb-ink-mix, 0%)); }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    button, input, select { font: inherit; color: inherit; }
    button { background: none; border: 0; cursor: pointer; }
    a { color: inherit; text-decoration: none; }
    [hidden] { display: none !important; }

    .icon {
        font-family: 'Material Symbols Rounded';
        font-weight: normal;
        font-style: normal;
        font-size: 22px;
        line-height: 1;
        letter-spacing: normal;
        text-transform: none;
        display: inline-block;
        white-space: nowrap;
        direction: ltr;
        font-feature-settings: 'liga';
        -webkit-font-smoothing: antialiased;
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        user-select: none;
        flex: none;
    }
    .icon.fill { font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
    .flip:dir(rtl) { transform: scaleX(-1); }

    :focus-visible { outline: 2px solid var(--bb-primary); outline-offset: 2px; border-radius: 6px; }

    .icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 999px;
        color: var(--bb-muted);
        transition: background-color .2s, color .2s, transform .1s;
    }
    .icon-btn:hover { background: var(--bb-surface-2); color: var(--bb-text); }
    .icon-btn:active { transform: scale(.94); }
    .icon-btn.active { color: var(--bb-primary); background: var(--bb-primary-soft); }

    .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 42px;
        padding: 6px 18px;
        line-height: 1.4;
        border-radius: 999px;
        background: var(--bb-primary);
        color: var(--bb-on-primary);
        font-weight: 600;
        transition: background-color .2s, transform .1s;
    }
    .btn:hover { background: var(--bb-primary-strong); }
    .btn:active { transform: scale(.97); }
    .btn.ghost {
        background: var(--bb-surface);
        color: var(--bb-text);
        border: 1px solid var(--bb-border);
    }
    .btn.ghost:hover { background: var(--bb-surface-2); }

    .chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 12px;
        min-height: 32px;
        border-radius: 999px;
        background: var(--bb-surface);
        border: 1px solid var(--bb-border);
        color: var(--bb-text);
        font-size: .875rem;
        white-space: nowrap;
        transition: background-color .2s, border-color .2s, color .2s;
    }
    :is(button, a).chip:hover { border-color: var(--bb-primary); }
    a.chip, a.btn { text-decoration: none; }
    /* The search bar, the same in every app and every theme: the white one of the Hadith banner.
       <label class="search">icon<input type="search"></label> */
    .search {
        display: flex; align-items: center; gap: 10px; padding: 0 16px; min-height: 48px;
        border-radius: 999px; background: rgba(255, 255, 255, .95); border: 1px solid rgba(0, 0, 0, .08); color: #5f6368;
        box-shadow: 0 1px 3px rgba(0, 0, 0, .08);
        transition: border-color .2s, box-shadow .2s;
    }
    .search:focus-within {
        border-color: var(--c, var(--bb-primary));
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--c, var(--bb-primary)) 22%, transparent);
    }
    /* min-width 0 and width 100%: the bar and its input may shrink on a phone instead of pushing the page sideways. */
    .search { min-width: 0; }
    .search input { width: 100%; }
    /* A fieldset is as wide as its content by default; let it shrink like any box. */
    fieldset { min-inline-size: 0; }
    .search input { flex: 1; min-width: 0; height: 46px; padding: 0; border: 0; outline: 0; background: none; color: #222; caret-color: #222; font-size: 1rem; }
    .search input::placeholder { color: #6b7075; opacity: 1; }
    /* A row of links to other apps (guides, Discover, New Muslim, Prayer): outlined buttons. */
    .links { display: flex; flex-wrap: wrap; gap: 8px; }
    .chip.active { background: var(--bb-primary); border-color: var(--bb-primary); color: var(--bb-on-primary); }
    .chip:disabled { opacity: .45; cursor: not-allowed; }
    .chip .icon { font-size: 18px; }
    /* A button with words shows the words alone; icons stay on the round icon buttons (.icon-btn). */
    .btn > .icon, button.chip > .icon, a.chip > .icon, .seg button:has(> span:not(.icon)) > .icon { display: none; }
    /* …except the section chips at the top of a page: each carries its section's icon, in the app's colour. */
    nav.toc .chip > .icon, nav.chips .chip > .icon { display: inline-block; color: color-mix(in srgb, var(--c, var(--bb-primary)), var(--bb-text) var(--bb-ink-mix, 0%)); }
    /* The row of section chips at the top of a page: centred, and a long title (French, English) wraps
       inside its chip instead of pushing the page wider than the screen. */
    nav.toc, nav.chips { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
    nav.toc .chip, nav.chips .chip { max-width: 100%; white-space: normal; text-align: start; line-height: 1.35; }
    .langs { display: flex; flex-wrap: wrap; gap: 8px; }

    .seg {
        display: flex;
        max-width: 100%;
        padding: 4px;
        gap: 4px;
        border-radius: 999px;
        background: var(--bb-surface);
        border: 1px solid var(--bb-border);
    }
    .seg button {
        flex: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-width: 0;
        min-height: 36px;
        padding: 4px 12px;
        border-radius: 999px;
        font-size: .9rem;
        color: var(--bb-muted);
        transition: background-color .2s, color .2s;
    }
    /* On narrow screens long labels shrink instead of pushing the page wider. */
    .seg button > span:not(.icon) { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    @media (max-width: 400px) {
        .seg button { padding-inline: 8px; gap: 4px; }
        .seg button:has(> span:not(.icon)) > .icon { display: none; }
    }
    .seg button[aria-pressed="true"] {
        background: var(--bb-elevated);
        color: var(--bb-text);
        font-weight: 600;
        box-shadow: var(--bb-shadow);
    }

    .card {
        background: var(--bb-elevated);
        border: 1px solid var(--bb-border);
        border-radius: var(--bb-radius);
    }
    /* An element embedded in a guide's section (lib/guide.js): its outer card is the section's own. */
    :host([embedded]) .card.panel:not(.card .card) { background: none; border-color: transparent; box-shadow: none; padding: 0; }

    .state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 16px;
        min-height: 40vh;
        padding: 32px var(--bb-gutter);
        color: var(--bb-muted);
        text-align: center;
    }
    .spinner {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 3px solid var(--bb-primary-soft);
        border-top-color: var(--bb-primary);
        animation: bb-spin .8s linear infinite;
    }
    @keyframes bb-spin { to { transform: rotate(360deg); } }

    .sr-only {
        position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
        overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
    }

    /* The paragraph that opens a page: the same in every app. */
    .intro, .lead:not(.sub) { color: var(--bb-muted); text-align: center; line-height: 1.8; max-width: 62ch; margin-inline: auto; }
    .ar { font-family: var(--bb-font-ar); }
    .quran { font-family: var(--bb-font-quran); }

    ${scrollbar}

    /* A press is felt: cards, buttons and chips give a little under the finger. */
    a.card:active, button.card:active, .btn:active, .chip:active, .icon-btn:active { transform: scale(.97); transition: transform .08s; }

    @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
    }
`;

/**
 * Toggle chips for the texts to display (Arabic / English / French).
 * `available` lists what the current content offers; the last visible
 * language cannot be switched off.
 */
export function contentPicker(host, available = CONTENT_LANGS) {
    const visible = host.shown(available);
    return html`
        <div class="langs" role="group" aria-label=${host.t('textsShown')}>
            ${CONTENT_LANGS.map(l => {
                const ok = available.includes(l);
                const on = ok && visible.includes(l);
                return html`
                    <button class="chip ${on ? 'active' : ''}" lang=${l} ?disabled=${!ok} aria-pressed=${on}
                            title=${ok ? host.t(`lang_${l}`) : host.t('notAvailable')}
                            @click=${() => {
                                if (on && visible.length === 1) return;
                                if (on) settings.toggleContent(l);
                                else settings.setContent([...host.content, ...visible, l]);
                            }}>
                        ${icon(on ? 'check' : 'add')}${host.t(`lang_${l}`)}
                    </button>`;
            })}
        </div>`;
}

export const loadingView = t => html`<div class="state" role="status"><div class="spinner"></div>${t('loading')}</div>`;

export const errorView = (t, retry) => html`
    <div class="state" role="alert">
        ${icon('cloud_off')}
        <p>${t('error')}</p>
        ${retry ? html`<button class="btn" @click=${retry}>${icon('refresh')}${t('retry')}</button>` : ''}
    </div>`;

/* ------------------------------------------------------------------ */
/* Top app bar with menu (where to go) and settings sheets.           */
/* ------------------------------------------------------------------ */
// Apps with a player bar at the bottom of the screen: no «back to the top» button over it.
const NO_TOP = new Set(['quran', 'mushaf', 'hifz', 'muqri', 'radio', 'recitations']);

export class BbAppBar extends I18nElement {
    static properties = {
        heading: { type: String },
        subheading: { type: String },
        app: { type: String },
        homeLink: { type: String, attribute: 'home-link' },
        progress: { type: Number },
        langs: { type: String },
        open: { state: true },   // the sheet shown: '' (none), 'menu' or 'settings'
        own: { state: true },
        readMs: { state: true },
        scrollP: { state: true },
        showTop: { state: true }
    };

    static styles = [base, css`
        :host {
            display: block;
            position: sticky;
            top: 0;
            z-index: 50;
        }
        .grownups {
            position: fixed; inset: var(--bb-bar-h) 0 0 0; z-index: 40;
            display: grid; place-items: center; padding: 24px var(--bb-gutter);
            background: var(--bb-bg);
        }
        .grownups section { max-width: 420px; display: grid; justify-items: center; gap: 12px; text-align: center; }
        .grownups section > .icon { font-size: 48px; color: var(--bb-primary); }
        .grownups h2 { margin: 0; font-size: 1.25rem; }
        .grownups p { margin: 0; color: var(--bb-muted); line-height: 1.7; }
        .bar {
            height: var(--bb-bar-h);
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 0 calc(var(--bb-gutter) - 6px);
            background: color-mix(in srgb, var(--bb-bg) 86%, transparent);
            backdrop-filter: saturate(1.4) blur(14px);
            -webkit-backdrop-filter: saturate(1.4) blur(14px);
            border-bottom: 1px solid var(--bb-border);
            position: relative;
        }
        .titles {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            line-height: 1.2;
        }
        .titles strong {
            font-size: 1.05rem;
            font-weight: 700;
            letter-spacing: -.005em;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        /* A long name with nothing under it may take two lines rather than be cut. */
        .titles strong:only-child {
            white-space: normal;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            line-height: 1.25;
        }
        :host(:lang(ar)) .titles { line-height: 1.35; }
        :host(:lang(ar)) .titles strong { font-weight: 700; }
        .titles small {
            color: var(--bb-muted);
            font-size: .8rem;
            display: flex;
            min-width: 0;
            white-space: pre;
        }
        /* The section shortens first; the reading time always shows whole. */
        .titles small .where { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
        /* The section under the title opens it on the home page. */
        .titles small a.where { padding-block: 8px; margin-block: -8px; color: inherit; text-decoration: none; white-space: nowrap; }
        .titles small a.where:hover { color: var(--bb-text); text-decoration: underline; text-underline-offset: 2px; }
        .titles small .time { flex: none; }
        .logo {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 36px;
            height: 36px;
            border-radius: 11px;
            color: var(--bb-text);
            background: var(--bb-surface-2);
            flex: none;
        }
        a.logo { transition: background-color .2s, transform .1s; }
        a.logo:hover { background: var(--bb-border); }
        a.logo:active { transform: scale(.94); }
        a.logo.busy .icon { animation: turn .8s linear infinite; }
        @keyframes turn { to { transform: rotate(360deg); } }
        .actions { display: flex; align-items: center; gap: 2px; }
        .bar .icon-btn, .bar ::slotted(.icon-btn) { color: var(--bb-muted); background: transparent; }
        .bar .icon-btn:hover, .bar ::slotted(.icon-btn:hover) { color: var(--bb-text); background: var(--bb-surface-2); }
        .bar .icon-btn.active, .bar ::slotted(.icon-btn.active) { color: var(--bb-text); background: var(--bb-surface-2); box-shadow: inset 0 0 0 1px var(--bb-border); }
        .sep { width: 1px; height: 22px; margin-inline: 4px; background: var(--bb-border); flex: none; }
        /* Phones (an S26 Ultra is 412px wide): smaller buttons and no logo, so the title keeps its room. The «wide» buttons
           (copy link, the two modes, the profile, report an error) are in the menu or the settings there; the title never shrinks below 7em. */
        @media (max-width: 520px) {
            .bar { gap: 4px; padding-inline: 4px; }
            .icon-btn + .logo { display: none; }   /* the home page has no back button: it keeps its logo */
            .actions { gap: 0; }
            .bar .icon-btn, ::slotted(.icon-btn) { width: 36px; height: 36px; }
            .titles strong { font-size: 1rem; }
            .titles strong:only-child { font-size: .95rem; }
            .titles { min-width: 7em; }
            .bar .wide { display: none; }
        }
        /* «Back to the top»: on a long page, once the reader is far down and turns back up. */
        .to-top {
            position: fixed;
            inset-inline-end: 16px;
            bottom: calc(16px + var(--lift, 0px) + env(safe-area-inset-bottom));
            z-index: 45;
            width: 46px;
            height: 46px;
            border-radius: 50%;
            border: 1px solid var(--bb-border);
            background: var(--bb-elevated);
            color: var(--bb-text);
            box-shadow: var(--bb-shadow);
            display: grid;
            place-items: center;
            cursor: pointer;
            animation: pop .2s var(--bb-ease);
        }
        .to-top:hover { background: var(--bb-surface-2); }
        @keyframes pop { from { opacity: 0; transform: translateY(8px) scale(.9); } }
        @media print { .to-top { display: none; } }
        .progress {
            position: absolute;
            inset-inline-start: 0;
            bottom: -1px;
            height: 2px;
            background: var(--bb-text);
            opacity: .35;
            transition: width .15s linear;
        }

        .scrim {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, .28);
            z-index: 60;
            animation: fade .2s var(--bb-ease);
        }
        .sheet {
            position: fixed;
            z-index: 61;
            background: var(--bb-elevated);
            color: var(--bb-text);
            box-shadow: var(--bb-shadow-lg);
            border: 1px solid var(--bb-border);
            display: flex;
            flex-direction: column;
            gap: 18px;
            padding: 18px;
            overflow-y: auto;
            inset-inline: 0;
            bottom: 0;
            max-height: 85vh;
            border-radius: var(--bb-radius-lg) var(--bb-radius-lg) 0 0;
            animation: rise .25s var(--bb-ease);
        }
        @media (min-width: 640px) {
            .sheet {
                inset-inline: auto var(--bb-gutter);
                top: calc(var(--bb-bar-h) + 8px);
                bottom: auto;
                width: 360px;
                border-radius: var(--bb-radius-lg);
                animation: pop .18s var(--bb-ease);
            }
        }
        .sheet header { display: flex; align-items: center; justify-content: space-between; }
        .sheet h2 { font-size: var(--bb-h2, 1.05rem); }
        .row { display: flex; flex-direction: column; gap: 8px; }
        .row > label, .row > .label {
            font-size: .8rem;
            font-weight: 600;
            color: var(--bb-muted);
            text-transform: uppercase;
            letter-spacing: .04em;
        }
        .apps {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
        }
        .apps a {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 6px;
            padding: 10px 4px;
            border-radius: var(--bb-radius);
            font-size: .78rem;
            text-align: center;
            line-height: 1.2;
            transition: background-color .2s;
        }
        .apps a:hover, .apps a[aria-current="page"] { background: var(--bb-surface); }
        .apps .logo { width: 40px; height: 40px; }
        .group { display: flex; align-items: center; gap: 6px; margin-top: 6px; font-size: .82rem; font-weight: 600; color: var(--bb-muted); }
        .group .icon { font-size: 18px; }
        .credits {
            display: flex; align-items: center; gap: 10px; padding: 12px 14px;
            border-radius: var(--bb-radius); background: var(--bb-surface); font-weight: 600;
        }
        .credits span:not(.icon) { flex: 1; }
        .credits:hover { color: var(--bb-primary); }
        /* Every section of the site, from any page. */
        .all-groups { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px; padding: 6px; border-radius: var(--bb-radius); background: var(--bb-surface); }
        .all-groups a { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 4px 8px; border-radius: 10px; font-size: .85rem; line-height: 1.3; }
        .all-groups a:hover { background: var(--bb-surface-2); }
        .all-groups .icon { font-size: 20px; color: var(--bb-muted); }
        ::slotted([slot="settings"]) { display: contents; }

        @keyframes fade { from { opacity: 0; } }
        @keyframes rise { from { transform: translateY(30px); opacity: 0; } }
        @keyframes pop { from { transform: translateY(-6px) scale(.98); opacity: 0; } }
    `];

    constructor() {
        super();
        this.heading = '';
        this.subheading = '';
        this.app = '';
        this.homeLink = '/';
        this.progress = -1;
        this.langs = '';
        this.open = '';
        this.scrollP = -1;
        this.showTop = false;
        this._onKey = e => { if (e.key === 'Escape') this.open = ''; };
        // The reading line under the bar and the «back to the top» button follow the scroll, once a frame at most.
        this._lastY = 0;
        this._onScroll = () => {
            if (this._raf) return;
            this._raf = requestAnimationFrame(() => {
                this._raf = 0;
                const y = scrollY, max = document.documentElement.scrollHeight - innerHeight, long = max > innerHeight * 1.5;
                this.scrollP = long ? Math.min(1, y / max) : -1;
                const up = y < this._lastY - 4, down = y > this._lastY + 4;
                if (!long || y < innerHeight * 1.2) this.showTop = false;
                else if (up) this.showTop = true;
                else if (down) this.showTop = false;
                if (up || down) this._lastY = y;
                // Above a banner at the bottom (the moment of duʿa), not on it.
                const banner = document.querySelector('bb-moment-banner');
                this.style.setProperty('--lift', `${banner?.shadowRoot?.firstElementChild ? banner.getBoundingClientRect().height + 8 : 0}px`);
            });
        };
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('keydown', this._onKey);
        window.addEventListener('scroll', this._onScroll, { passive: true });
        // Reading time: what the page announces (repetitions counted) wins over the estimate from its words.
        this._onRead = e => { this._announced = true; this.readMs = e.detail.ms; };
        document.addEventListener('bb-read-time', this._onRead);
        if (this.app && this.app !== 'profile') for (const wait of [1500, 5000]) setTimeout(() => this._announced || (this.readMs = this.estimate()), wait);
        // Every app ends with the rest of its section (previous, next, a few more), then its activity history
        // (the home page places its own, for all apps).
        if (this.app && !['credits', 'profile'].includes(this.app) && !document.querySelector('bb-related')) {
            const related = document.createElement('bb-related');
            related.app = this.app;
            const activity = document.querySelector('bb-activity');
            activity ? activity.before(related) : document.body.append(related);
        }
        if (this.app && !['credits', 'profile'].includes(this.app) && !document.querySelector('bb-activity')) {
            const card = document.createElement('bb-activity');
            card.app = this.app;
            document.body.append(card);
        }
    }

    /** Words on the page, through every shadow root, leaving out the bars, buttons and menus. */
    estimate() {
        let ms = 0;
        const skip = new Set(['BB-APP-BAR', 'BUTTON', 'NAV', 'SCRIPT', 'STYLE', 'BB-ACTIVITY', 'BB-VERSE-MODAL', 'BB-HADITH-MODAL', 'SELECT', 'LABEL', 'HEADER', 'FOOTER']);
        const walk = node => {
            for (const c of node.childNodes) {
                if (c.nodeType === 3) ms += textMs(c.textContent);
                else if (c.nodeType === 1 && !skip.has(c.tagName) && !c.classList?.contains('icon')) {
                    walk(c);
                    if (c.shadowRoot) walk(c.shadowRoot);
                }
            }
        };
        walk(document.body);
        return ms;
    }

    disconnectedCallback() {
        document.removeEventListener('bb-read-time', this._onRead);
        window.removeEventListener('keydown', this._onKey);
        window.removeEventListener('scroll', this._onScroll);
        super.disconnectedCallback();
    }

    // The arrow goes one level up. When that is the page the reader came from, go back in history so
    // it opens where they left it; otherwise lib/scroll.js restores the position it kept for it.
    goBack(e, link = this.homeLink) {
        const target = new URL(link, location.href);
        let from = null;
        try { from = document.referrer ? new URL(document.referrer) : null; } catch { /* ignore */ }
        if (from && from.origin === target.origin && from.pathname + from.search === target.pathname + target.search && history.length > 1) {
            e.preventDefault();
            history.back();
            return;
        }
        // Home from an app reached another way (a related app, a search, a shared link): open at the app's section.
        const group = target.pathname === '/' && !target.hash && this.groupOf(appById(this.app));
        if (group) e.currentTarget.href = `/#${group.id}`;
        else markBack(target.href);
    }

    /** The logo: the whole app again, from the top of the home page, with the files of the latest release (the browser may
     *  keep its own for some minutes). Without a connection, or past 5 seconds, it opens with the files it has. */
    async reloadApp(e) {
        if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        if (this._reloading) return;
        this._reloading = true;
        this.renderRoot.querySelector('.logo').classList.add('busy');
        const files = performance.getEntriesByType('resource').map(r => r.name.split('#')[0])
            .filter(u => u.startsWith(location.origin) && /\.(js|css)(\?|$)/.test(u));
        const all = [...new Set([...files, new URL('/home-app.js', location.href).href])];
        await Promise.race([Promise.all(all.map(u => fetch(u, { cache: 'reload' }).catch(() => {}))), new Promise(r => setTimeout(r, 5000))]);
        location.replace('/');
        // The page may come back from the browser's memory: ready for another tap.
        this._reloading = false;
    }

    // A new back link means the app moved to another level (a list → one of its items): start at the top.
    updated(changed) {
        // The keyboard goes into the sheet that opens, and back to its button when it closes.
        if (changed.has('open') && (this.open || changed.get('open')))
            this.renderRoot.querySelector(this.open ? '.sheet header .icon-btn' : `[data-sheet="${changed.get('open')}"]`)?.focus({ preventScroll: true });
        if (changed.has('homeLink') && changed.get('homeLink') !== undefined) toTop();
    }

    render() {
        const current = APPS.find(a => a.id === this.app);
        // Apps merged into (or linked from) this one are reached from its bar; a merged app goes back to the one it lives in.
        const inside = APPS.filter(a => !a.tab && (a.merged || a.linked) === this.app);
        const parent = current?.merged && !current.tab ? APPS.find(a => a.id === current.merged) : null;
        const home = parent && this.homeLink === '/' ? parent.path : this.homeLink;
        return html`
            <div class="bar" style=${current ? `--app-color:${current.color}` : ''}>
                ${this.app
                    ? html`<a class="icon-btn" href=${home} @click=${e => this.goBack(e, home)} aria-label=${this.t('back')} title=${this.t('back')}>${icon('arrow_back', 'flip')}</a>`
                    : ''}
                <a class="logo" href="/" @click=${this.reloadApp} aria-label=${this.t('reloadApp')} title=${this.t('reloadApp')}>${icon(current ? current.icon : 'mosque')}</a>
                <div class="titles">
                    <strong>${this.app || this.heading ? this.heading || (current ? pick(current.name, this.lang) : this.t('brand'))
                        : html`<a href="/" @click=${this.reloadApp}>${this.t('brand')}</a>`}</strong>
                    ${this.context(current) || this.readMs >= 30000 ? html`<small>${this.context(current) ? (this.groupOf(current) && !this.subheading
                        ? html`<a class="where" href="/#${this.groupOf(current).id}"><bdi>${this.context(current)}</bdi></a>`
                        : html`<bdi class="where">${this.context(current)}</bdi>`) : ''}${
                        this.readMs >= 30000 ? html`<bdi class="time">${this.context(current) ? ' · ' : ''}⏱ ${this.tn('readTime', Math.round(this.readMs / 60000) || 1)}</bdi>` : ''}</small>` : ''}
                </div>
                <div class="actions">
                    <button class="icon-btn" @click=${() => import('./swipe.js').then(m => m.openSwipe())} aria-label=${this.t('swipe')} title=${this.t('swipe')}>${icon('swipe_vertical')}</button>
                    <slot name="actions" @slotchange=${this.onActions}></slot>
                    ${inside.map(a => html`<a class="icon-btn" href=${a.path} aria-label=${pick(a.name, this.lang)} title=${pick(a.name, this.lang)}>${icon(a.icon)}</a>`)}
                    ${this.app === 'profile' ? '' : html`
                        ${this.own?.share ? '' : html`<button class="icon-btn" @click=${this.share} aria-label=${this.t('share')} title=${this.t('share')}>${icon('share')}</button>`}
                        ${this.own?.copy ? '' : html`<button class="icon-btn wide" @click=${this.copyLink} aria-label=${this.t('copyLink')} title=${this.t('copyLink')}>${icon('link')}</button>`}`}
                    <span class="sep wide" aria-hidden="true"></span>
                    <button class="icon-btn wide ${simpleMode() ? 'active' : ''}" @click=${() => this.switchMode(simpleMode() ? 'adult' : 'simple')} aria-pressed=${simpleMode()}
                            aria-label=${this.t(simpleMode() ? 'simpleOn' : 'simpleOff')} title=${this.t(simpleMode() ? 'simpleOn' : 'simpleOff')}>${icon('electric_bolt')}</button>
                    <button class="icon-btn wide ${kidsMode() ? 'active' : ''}" @click=${() => this.setMode(!kidsMode())} aria-pressed=${kidsMode()}
                            aria-label=${this.t(kidsMode() ? 'kidsOn' : 'kidsOff')} title=${this.t(kidsMode() ? 'kidsOn' : 'kidsOff')}>${icon('child_care')}</button>
                    ${this.app === 'profile' ? '' : html`<a class="icon-btn wide" href="/profile/" aria-label=${this.t('profile')} title=${this.t('profile')}>${icon('account_circle')}</a>`}
                    <a class="icon-btn wide" href=${this.reportHref(current)} @click=${e => (e.currentTarget.href = this.reportHref(current))} aria-label=${this.t('report')} title=${this.t('report')}>${icon('mail')}</a>
                    ${[['settings', 'tune'], ['menu', 'apps']].map(([id, ic]) => html`
                        <button class="icon-btn ${this.open === id ? 'active' : ''}" data-sheet=${id} @click=${() => (this.open = this.open === id ? '' : id)}
                                aria-label=${this.t(id)} title=${this.t(id)} aria-haspopup="dialog" aria-expanded=${this.open === id}>${icon(ic)}</button>`)}
                </div>
                ${this.progress >= 0 || this.scrollP >= 0 ? html`<div class="progress" style="width:${Math.min(100, (this.progress >= 0 ? this.progress : this.scrollP) * 100)}%"></div>` : ''}
            </div>
            ${this.showTop && !NO_TOP.has(this.app) ? html`<button class="to-top" @click=${() => { scrollTo({ top: 0, behavior: 'smooth' }); this.showTop = false; }}
                aria-label=${this.t('toTop')} title=${this.t('toTop')}>${icon('arrow_upward')}</button>` : ''}
            ${this.open === 'menu' ? this.renderMenu() : this.open === 'settings' ? this.renderSettings() : ''}
            ${current && kidsMode() && !forKids(current) ? html`
                <div class="grownups"><section>
                    ${icon('family_restroom')}<h2>${this.t('grownupsTitle')}</h2><p>${this.t('grownupsText')}</p>
                    <a class="btn" href="/">${icon('home')}${this.t('home')}</a>
                    <button class="btn ghost" @click=${() => this.setMode(false)}>${this.t('toAdult')}</button>
                </section></div>` : ''}
        `;
    }

    /** «Report an error» by email, with the page's name and address filled in. */
    reportHref(current) {
        return reportMail(this.lang, this.heading || (current ? pick(current.name, this.lang) : ''));
    }

    /** Kids mode on or off: the page reloads so the home page, the lists and this page follow. */
    setMode(on) {
        setKidsMode(on);
        location.reload();
    }

    /** The small line under the title: the page's own subheading, else the app's section (or, on the home page,
     *  the mode when it is not every app), so the bar says where you are. */
    context(current) {
        if (this.subheading) return this.subheading;
        if (current) {
            const g = this.groupOf(current);
            return g ? pick(g.name, this.lang) : '';
        }
        return currentMode() === 'adult' ? '' : this.t(simpleMode() ? 'simpleMode' : 'kidsMode');
    }

    /** The app's section (a merged app's is the one of the app it lives in). */
    groupOf(current) {
        return current && GROUPS.find(x => x.id === (current.merged ? appById(current.merged)?.group : current.group));
    }
    /** Any mode (all apps, essentials, kids): the page reloads so every list follows. */
    switchMode(m) {
        setMode(m);
        location.reload();
    }

    /** Every app gets «copy link» and «share» in its bar (the URL is the bookmark); an app that puts its
     *  own copy or share button in the actions slot keeps it, and the default one is hidden. */
    onActions(e) {
        const text = e.target.assignedElements().map(el => el.textContent).join(' ');
        this.own = { copy: text.includes('content_copy'), share: text.includes('share') };
    }

    async copyLink() {
        const { copyText } = await import('./share.js');
        copyText(location.href, this.t('linkCopied'));
    }

    async share() {
        const { shareContent } = await import('./share.js');
        shareContent({ title: document.title });
    }

    /** The last three apps opened (from the positions they saved), newest first. */
    recentApps() {
        return Object.entries(store.get('progress', {}))
            .sort((a, b) => (b[1]?.at || 0) - (a[1]?.at || 0))
            .map(([id]) => appById(id)).filter(isRemembered).slice(0, 3);
    }

    appLink(a) {
        return html`
            <a href=${a.path} aria-current=${a.id === this.app || a.id === appById(this.app)?.merged ? 'page' : 'false'}>
                <span class="logo" style="--app-color:${a.color}">${icon(a.icon)}</span>
                ${pick(a.name, this.lang)}
            </a>`;
    }

    appGroup(iconName, title, apps) {
        return apps.length ? html`
            <span class="group">${icon(iconName)}${title}</span>
            <nav class="apps">${apps.map(a => this.appLink(a))}</nav>` : '';
    }

    sheet(title, body) {
        return html`
            <div class="scrim" @click=${() => (this.open = '')}></div>
            <section class="sheet" role="dialog" aria-modal="true" aria-label=${title}>
                <header>
                    <h2>${title}</h2>
                    <button class="icon-btn" @click=${() => (this.open = '')} aria-label=${this.t('close')}>${icon('close')}</button>
                </header>
                ${body}
            </section>`;
    }

    /** Where to go: home, the Quran, the search and the profile, the last apps, the favourites, then every section. */
    renderMenu() {
        const quick = [['/', 'home', this.t('home'), !this.app], ['/profile/', 'account_circle', this.t('profile'), this.app === 'profile']];
        const go = ([href, ic, label, here]) => html`
            <a href=${href} aria-current=${here ? 'page' : 'false'}><span class="logo" style="--app-color:var(--bb-text)">${icon(ic)}</span>${label}</a>`;
        return this.sheet(this.t('menu'), html`
            <nav class="apps">${go(quick[0])}${this.appLink(appById('quran'))}${go(quick[1])}</nav>
            <a class="credits" href="/al-bahth-ash-shamil/">${icon('search')}<span>${this.t('searchSite')}</span>${icon('chevron_right', 'flip')}</a>
            ${this.recentApps().length ? html`<div class="row">${this.appGroup('history', this.t('recentApps'), this.recentApps())}</div>` : ''}
            ${store.get('favorites', []).map(appById).some(isRemembered) ? html`<div class="row">${
                this.appGroup('star', this.t('favoriteApps'), store.get('favorites', []).map(appById).filter(isRemembered).slice(0, 3))}</div>` : ''}
            <div class="row">
                <span class="group">${icon('category')}${this.t('allSections')}</span>
                <nav class="all-groups">${GROUPS.filter(g => !(kidsMode() && KIDS_HIDDEN_GROUPS.has(g.id)) && groupApps(g.id).some(isShown)).map(g => html`
                    <a href="/#${g.id}" @click=${() => (this.open = '')}>${icon(g.icon)}<span>${pick(g.name, this.lang)}</span></a>`)}</nav>
            </div>`);
    }

    renderSettings() {
        const themeIcon = { light: 'light_mode', sepia: 'auto_stories', dark: 'dark_mode' };
        return this.sheet(this.t('settings'), html`
                <div class="row">
                    <span class="label">${this.t('mode')}</span>
                    <div class="seg" role="group">
                        ${[['adult', 'apps', 'adultMode'], ['simple', 'electric_bolt', 'simpleMode'], ['kids', 'child_care', 'kidsMode']].map(([m, ic, label]) => html`
                            <button aria-pressed=${currentMode() === m} @click=${() => currentMode() === m || this.switchMode(m)}>${icon(ic)}<span>${this.t(label)}</span></button>`)}
                    </div>
                </div>
                <div class="row">
                    <span class="label">${this.t('language')}</span>
                    <div class="seg" role="group">
                        ${LANGS.map(l => html`
                            <button aria-pressed=${this.lang === l.code} lang=${l.code} @click=${() => settings.setLang(l.code)}>${l.label}</button>
                        `)}
                    </div>
                </div>
                <div class="row">
                    <span class="label">${this.t('theme')}</span>
                    <div class="seg" role="group">
                        ${THEMES.map(th => html`
                            <button aria-pressed=${this.theme === th} @click=${() => settings.setTheme(th)}>
                                ${icon(themeIcon[th])}<span>${this.t(th)}</span>
                            </button>
                        `)}
                    </div>
                </div>
                <div class="row">
                    <span class="label">${this.t('textSize')}</span>
                    <div class="seg sizes" role="group">
                        ${TEXT_SIZES.map(z => html`
                            <button aria-pressed=${settings.textSize === z} @click=${() => { settings.setTextSize(z); this.requestUpdate(); }}
                                    aria-label=${`${this.t('textSize')} ${Math.round(z * 100)}%`}><span style="font-size:${.8 + (z - .9) * 1.4}rem">${this.lang === 'ar' ? 'أ' : 'A'}</span></button>`)}
                    </div>
                </div>
                ${this.lang === 'ar' ? html`
                    <div class="row">
                        <span class="label">${this.t('digits')}</span>
                        <div class="seg" role="group">
                            ${DIGITS.map(d => html`
                                <button aria-pressed=${this.digits === d} dir="ltr" @click=${() => settings.setDigits(d)}>${d === 'arab' ? '١٢٣' : '123'}</button>
                            `)}
                        </div>
                    </div>
                    <div class="row">
                        <span class="label">${this.t('months')}</span>
                        <div class="seg" role="group">
                            ${Object.entries(MONTH_NAMES).map(([r, name]) => html`
                                <button aria-pressed=${this.months === r} @click=${() => settings.setMonths(r)}>${name}</button>
                            `)}
                        </div>
                    </div>` : ''}
                ${this.langs ? html`
                    <div class="row">
                        <span class="label">${this.t('textsShown')}</span>
                        ${contentPicker(this, this.langs.split(','))}
                        <small style="color:var(--bb-muted)">${this.t('textsHint')}</small>
                    </div>` : ''}
                <slot name="settings"></slot>
                ${canInstall() && !installed() ? html`<a class="credits" href="/profile/#offline" @click=${async e => { e.preventDefault(); await installApp(); this.requestUpdate(); }}>
                    ${icon('install_mobile')}<span>${this.t('install')}<small style="display:block;color:var(--bb-muted);font-weight:400">${this.t('installHint')}</small></span>${icon('chevron_right', 'flip')}
                </a>` : ''}
                ${this.app !== 'profile' && backupInfo().due ? html`<a class="credits" href="/profile/#data">
                    ${icon('cloud_upload')}<span>${this.t('backup')}<small style="display:block;color:var(--bb-muted);font-weight:400">${this.t('backupHint')}</small></span>${icon('chevron_right', 'flip')}
                </a>` : ''}
                <a class="credits" href=${this.reportHref(appById(this.app))} @click=${e => (e.currentTarget.href = this.reportHref(appById(this.app)))}>
                    ${icon('mail')}<span>${this.t('report')}<small style="display:block;color:var(--bb-muted);font-weight:400">${REPORT_EMAIL}</small></span>${icon('chevron_right', 'flip')}
                </a>
                <a class="credits" href=${`/credits/${this.app ? `#${this.app}` : ''}`}>
                    ${icon('volunteer_activism')}<span>${this.t('credits')}</span>${icon('chevron_right', 'flip')}
                </a>
                <small style="color:var(--bb-muted);text-align:center" dir="ltr">${BRAND.en} v${VERSION}</small>
        `);
    }
}
customElements.get('bb-app-bar') || customElements.define('bb-app-bar', BbAppBar);

/* A page that draws nothing (a script error, or files of two releases mixed while the browser's cache catches up)
   still offers a way home and a reload, instead of a blank screen. */
const rescue = () => {
    const el = document.body?.firstElementChild;
    if (!el || el.offsetHeight > 40 || document.getElementById('bb-rescue')) return;
    const L = { ar: ['تعذّر عرض الصفحة.', 'العودة إلى الرئيسية', 'إعادة التحميل'],
        en: ['This page could not be shown.', 'Back to home', 'Reload'],
        fr: ['Cette page n’a pas pu s’afficher.', 'Retour à l’accueil', 'Recharger'] }[document.documentElement.lang] || null;
    const [msg, home, reload] = L || ['تعذّر عرض الصفحة · This page could not be shown.', 'الرئيسية · Home', 'Reload'];
    const box = document.createElement('div');
    box.id = 'bb-rescue';
    box.style.cssText = 'max-width:420px;margin:15vh auto;padding:24px;text-align:center;display:grid;gap:14px;font:1rem/1.7 system-ui,sans-serif';
    box.innerHTML = `<p></p><a href="/" style="padding:10px 16px;border-radius:999px;background:var(--bb-primary,#2b7a74);color:#fff;text-decoration:none"></a>
        <button type="button" style="padding:10px 16px;border-radius:999px;border:1px solid currentColor;background:none;color:inherit;font:inherit;cursor:pointer"></button>`;
    box.querySelector('p').textContent = msg;
    box.querySelector('a').textContent = home;
    const btn = box.querySelector('button');
    btn.textContent = reload;
    btn.onclick = () => location.reload();
    document.body.append(box);
};
if (location.pathname !== '/') {
    addEventListener('load', () => setTimeout(rescue, 3000));
    addEventListener('error', () => setTimeout(rescue, 1500));
}

/* ------------------------------------------------------------------ */
/* Toast                                                               */
/* ------------------------------------------------------------------ */
class BbToast extends LitElement {
    static properties = { message: { state: true }, iconName: { state: true }, shown: { state: true } };

    static styles = [base, css`
        :host {
            position: fixed;
            inset-inline: 0;
            bottom: calc(24px + env(safe-area-inset-bottom));
            display: flex;
            justify-content: center;
            z-index: 100;
            pointer-events: none;
        }
        div {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 10px 18px;
            border-radius: 999px;
            background: var(--bb-text);
            color: var(--bb-bg);
            font-weight: 600;
            box-shadow: var(--bb-shadow-lg);
            opacity: 0;
            transform: translateY(12px);
            transition: opacity .2s, transform .25s var(--bb-ease);
        }
        div.shown { opacity: 1; transform: none; }
    `];

    constructor() {
        super();
        this.message = '';
        this.iconName = '';
        this.shown = false;
    }

    show(message, iconName) {
        this.message = message;
        this.iconName = iconName;
        this.shown = true;
        clearTimeout(this._hideTimer);
        this._hideTimer = setTimeout(() => (this.shown = false), 1800);
    }

    render() {
        return html`<div class=${this.shown ? 'shown' : ''} role="status" aria-live="polite">
            ${this.iconName ? icon(this.iconName) : ''}${this.message}
        </div>`;
    }
}
customElements.get('bb-toast') || customElements.define('bb-toast', BbToast);

export function toast(message, iconName = '') {
    let el = document.querySelector('bb-toast');
    if (!el) {
        el = document.createElement('bb-toast');
        document.body.appendChild(el);
    }
    el.show(message, iconName);
}
