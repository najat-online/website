import { html, css, unsafeCSS } from './lit.js';
import { I18nElement } from './i18n.js';
import { base, icon } from './ui.js';
import { store } from './store.js';

/**
 * <bb-cover>: the coloured cover at the top of a page (first seen in the azkar list view).
 *
 * - The chevron folds it to its title and last line; the choice is remembered per page (key).
 * - On scroll it slides up under the app bar but its last line (slot "peek") stays stuck there,
 *   with a small button that drops the whole cover back down over the page.
 *
 * Slots: default = what shows when open (controls), "peek" = the line that always stays visible.
 * Attributes: heading, hint, kicker (Arabic line above the title), glyph (Material icon),
 * tone (teal, gold, violet, amber, dawn, night), key (remembers open/closed as bb.cover.<key>).
 */

// An eight-pointed star tile, drawn in white and laid over the gradient.
const STAR = `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><g fill='none' stroke='white' stroke-width='1.1'><rect x='19' y='19' width='26' height='26'/><rect x='19' y='19' width='26' height='26' transform='rotate(45 32 32)'/><circle cx='32' cy='32' r='6'/><path d='M0 0l10 10M64 0L54 10M0 64l10-10M64 64L54 54'/></g></svg>`;
const PATTERN = unsafeCSS(`url("data:image/svg+xml,${encodeURIComponent(STAR)}")`);

const TONES = {
    teal: ['#155f63', '#2ca4ab', '#9fe0d0'],
    gold: ['#5c3e10', '#a8813e', '#f2cf7a'],
    violet: ['#2d1748', '#763ea8', '#e3a3e0'],
    amber: ['#3f2812', '#916536', '#f0b878'],
    dawn: ['#5aa6d6', '#e9805a', '#f6b25a'],
    night: ['#1d2a4d', '#3c426b', '#8a6fb0']
};

/** Styles for controls placed inside a cover (they live in the page's shadow root, not the cover's). */
export const coverControls = css`
    bb-cover .seg { background: rgba(255, 255, 255, .16); border-color: rgba(255, 255, 255, .25); }
    bb-cover .seg button { color: rgba(255, 255, 255, .88); }
    bb-cover .seg button[aria-pressed="true"] { background: #fff; color: #222; }
    bb-cover .chip { background: rgba(255, 255, 255, .14); border-color: rgba(255, 255, 255, .28); color: #fff; }
    bb-cover .chip.active { background: #fff; border-color: #fff; color: #222; }
    bb-cover .search { background: rgba(255, 255, 255, .95); border-color: transparent; color: #555; }
    bb-cover .search input { color: #222; }
    bb-cover .meter { display: flex; align-items: center; gap: 12px; font-size: .88rem; color: #fff; }
    bb-cover .meter .track { flex: 1; height: 6px; border-radius: 999px; background: rgba(255, 255, 255, .25); overflow: hidden; }
    bb-cover .meter .track span { display: block; height: 100%; background: #fff; border-radius: inherit; transition: width .4s var(--bb-ease); }
    bb-cover .icon-btn { color: #fff; }
    bb-cover .icon-btn:hover { background: rgba(255, 255, 255, .16); color: #fff; }
`;

export class BbCover extends I18nElement {
    static properties = {
        heading: { type: String },
        hint: { type: String },
        kicker: { type: String },
        glyph: { type: String },
        tone: { type: String },
        key: { type: String },
        open: { type: Boolean, reflect: true },
        stuck: { type: Boolean, reflect: true },
        dropped: { type: Boolean, reflect: true }
    };

    static strings = {
        en: { fold: 'Fold the cover', unfold: 'Open the cover', show: 'Show the cover' },
        ar: { fold: 'طيّ الغلاف', unfold: 'فتح الغلاف', show: 'إظهار الغلاف' },
        fr: { fold: 'Replier la couverture', unfold: 'Ouvrir la couverture', show: 'Afficher la couverture' }
    };

    static styles = [base, css`
        :host {
            display: block;
            position: sticky;
            top: calc(var(--bb-bar-h) - var(--hide, 0px));
            z-index: 20;
            --a: #155f63; --b: #2ca4ab; --c: #9fe0d0;
        }
        :host([dropped]) { top: var(--bb-bar-h); }
        .cover {
            position: relative;
            overflow: hidden;
            isolation: isolate;
            border-radius: var(--bb-radius-lg);
            color: #fff;
            background:
                radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, var(--c) 70%, transparent) 0%, transparent 55%),
                linear-gradient(160deg, var(--b) 0%, var(--a) 100%);
            box-shadow: 0 10px 30px -12px color-mix(in srgb, var(--a) 70%, transparent);
            transition: border-radius .35s var(--bb-ease), box-shadow .3s;
        }
        :host([stuck]) .cover { border-start-start-radius: 0; border-start-end-radius: 0; }
        :host([dropped]) .cover { animation: drop .45s var(--bb-ease); box-shadow: var(--bb-shadow-lg); }
        @keyframes drop { from { transform: translateY(calc(-1 * var(--hide, 0px))); } }
        .pattern {
            position: absolute;
            inset: 0;
            z-index: -1;
            background-image: ${PATTERN};
            background-size: 64px 64px;
            opacity: .13;
            mask-image: linear-gradient(200deg, #000 10%, transparent 75%);
            -webkit-mask-image: linear-gradient(200deg, #000 10%, transparent 75%);
            animation: drift 90s linear infinite;
        }
        @keyframes drift { to { background-position: 640px 320px; } }
        .orb {
            position: absolute;
            z-index: -1;
            top: -26px;
            inset-inline-end: -12px;
            font-size: 150px;
            opacity: .22;
            pointer-events: none;
            transition: font-size .4s var(--bb-ease), top .4s var(--bb-ease), opacity .4s;
        }

        .top { display: flex; align-items: center; gap: 12px; padding: 22px 22px 0; cursor: pointer; }
        .titles { flex: 1; min-width: 0; display: grid; gap: 2px; }
        .kicker { font-family: var(--bb-font-quran); font-size: 1.15rem; line-height: 1.6; opacity: .9; }
        h1 {
            font-size: var(--bb-h1, 1.9rem);
            font-weight: 700;
            line-height: 1.2;
            transition: font-size .35s var(--bb-ease);
        }
        .toggle {
            flex: none;
            width: 40px;
            height: 40px;
            border-radius: 999px;
            display: grid;
            place-items: center;
            background: rgba(255, 255, 255, .16);
            color: #fff;
            transition: background-color .2s;
        }
        .toggle:hover { background: rgba(255, 255, 255, .26); }
        .toggle .icon { transition: transform .35s var(--bb-ease); }
        :host([open]) .top .toggle .icon, :host([dropped]) .mini .icon.chev { transform: rotate(180deg); }

        .body { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .4s var(--bb-ease), opacity .3s; }
        .body > div { min-height: 0; overflow: hidden; }
        .inner { display: grid; gap: 14px; padding: 10px 22px 0; }
        .inner ::slotted(.chip) { justify-self: start; }
        .hint { opacity: .92; font-size: .94rem; line-height: 1.7; }
        .strip { display: flex; align-items: center; gap: 10px; padding: 14px 22px 18px; }
        .strip ::slotted(*) { flex: 1; min-width: 0; }
        .mini { display: none; align-items: center; gap: 4px; width: auto; padding: 0 8px 0 10px; }
        :host([stuck]) .mini { display: inline-flex; }

        /* Folded: the body goes and the title shrinks to one line. */
        :host(:not([open])) .body { grid-template-rows: 0fr; opacity: 0; }
        :host(:not([open])) .top { padding-top: 14px; }
        :host(:not([open])) h1 { font-size: 1.1rem; }
        :host(:not([open])) .kicker { display: none; }
        :host(:not([open])) .orb { font-size: 84px; top: -14px; opacity: .18; }
        :host(:not([open])) .strip { padding-top: 10px; padding-bottom: 14px; }

        @media (prefers-reduced-motion: reduce) {
            .pattern, :host([dropped]) .cover { animation: none; }
            .cover, .body, .orb, h1, .toggle .icon { transition: none; }
        }
    `];

    constructor() {
        super();
        this.tone = 'teal';
        this.glyph = '';
        this.open = true;
        this.stuck = false;
        this.dropped = false;
        this._onScroll = () => {
            if (this._raf) return;
            this._raf = requestAnimationFrame(() => { this._raf = 0; this.measure(); });
        };
    }

    connectedCallback() {
        super.connectedCallback();
        if (this.key) this.open = store.get(`cover.${this.key}`, true);
        addEventListener('scroll', this._onScroll, { passive: true });
        this._ro = new ResizeObserver(() => this.measure());
    }

    disconnectedCallback() {
        removeEventListener('scroll', this._onScroll);
        this._ro.disconnect();
        super.disconnectedCallback();
    }

    firstUpdated() {
        this._ro.observe(this.renderRoot.querySelector('.cover'));
        this._ro.observe(this.renderRoot.querySelector('.strip'));
    }

    willUpdate(changed) {
        if (changed.has('tone')) {
            const [a, b, c] = TONES[this.tone] || TONES.teal;
            this.style.setProperty('--a', a);
            this.style.setProperty('--b', b);
            this.style.setProperty('--c', c);
        }
    }

    toggle(open = !this.open) {
        if (open === this.open) return;
        this.open = open;
        if (this.key) store.set(`cover.${this.key}`, open);
    }

    // How much of the cover hides above the bar once stuck (everything but the strip).
    measure() {
        const cover = this.renderRoot.querySelector('.cover');
        const strip = this.renderRoot.querySelector('.strip');
        if (!cover || !strip) return;
        const hide = Math.max(cover.offsetHeight - strip.offsetHeight, 0);
        this.style.setProperty('--hide', `${hide}px`);
        const bar = parseFloat(getComputedStyle(this).getPropertyValue('--bb-bar-h')) || 60;
        const stuck = scrollY > 4 && this.getBoundingClientRect().top <= bar - hide + 1;
        if (stuck !== this.stuck) this.stuck = stuck;
        // Scrolling on, or back to the top, folds a dropped cover back up.
        if (this.dropped && (!stuck || Math.abs(scrollY - this._dropY) > 40)) this.dropped = false;
    }

    drop() {
        this.dropped = !this.dropped;
        this._dropY = scrollY;
    }

    render() {
        const label = this.t(this.open ? 'fold' : 'unfold');
        return html`
            <section class="cover" part="cover">
                <div class="pattern"></div>
                ${this.glyph ? html`<span class="icon orb fill">${this.glyph}</span>` : ''}
                <header class="top" @click=${() => this.toggle()}>
                    <div class="titles">
                        ${this.kicker ? html`<span class="kicker" lang="ar" dir="rtl">${this.kicker}</span>` : ''}
                        <h1>${this.heading}</h1>
                    </div>
                    <button class="toggle" aria-expanded=${this.open} aria-controls="body" title=${label} aria-label=${label}
                            @click=${e => { e.stopPropagation(); this.toggle(); }}>${icon('expand_more')}</button>
                </header>
                <div class="body" id="body" ?inert=${!this.open}><div><div class="inner">
                    ${this.hint ? html`<p class="hint">${this.hint}</p>` : ''}
                    <slot></slot>
                </div></div></div>
                <div class="strip">
                    <button class="toggle mini" @click=${() => this.drop()} aria-expanded=${this.dropped}
                            title=${this.t('show')} aria-label=${this.t('show')}>
                        ${this.glyph ? icon(this.glyph, 'fill') : ''}${icon('expand_more', 'chev')}
                    </button>
                    <slot name="peek"></slot>
                </div>
            </section>
        `;
    }
}

customElements.get('bb-cover') || customElements.define('bb-cover', BbCover);
