import { html, css } from './lit.js';
import { I18nElement } from './i18n.js';
import { base, icon } from './ui.js';
import { store } from './store.js';
import { BRAND } from './brand.js';

/*
 * Share as image: a square card (1080 × 1080) drawn on a canvas from a passage — the Arabic text, an
 * optional translation, its reference — with "albayanbook.com" at the bottom centre. The reader sees a
 * preview, picks a style, then shares the image (where the browser can) or downloads it.
 *   shareImage({ text, sub, ref, quran })   — text: Arabic (or the main text), sub: a translation.
 * The Arabic can be drawn in several calligraphy styles (FONTS), each offered only when it can draw the text.
 */
const SIZE = 1080;
const STYLES = {
    emerald: { bg: ['#0e3b32', '#1c6b58'], ink: '#fdfaf2', soft: 'rgba(253,250,242,.82)', accent: '#e2c67e' },
    night: { bg: ['#141831', '#2f2c5c'], ink: '#f5f3ff', soft: 'rgba(245,243,255,.82)', accent: '#c9b6ff' },
    paper: { bg: ['#f7f0e1', '#ecdfc2'], ink: '#2b2418', soft: 'rgba(43,36,24,.78)', accent: '#8a6b3f' }
};
const isArabic = s => /[؀-ۿ]/.test(s);

/**
 * Arabic styles to draw the passage in: the family, a scale (some scripts are smaller at the same size) and a
 * line height. `lacks` lists the combining marks a font does not have (read from its files): a passage using one
 * of them is not offered that font, as the mark would break the shaping. The Quran's Uthmani signs are among
 * them, so a verse only gets the scripts that draw the mushaf fully.
 */
export const FONTS = [
    { id: 'naskh', family: 'Noto Naskh Arabic', name: { en: 'Naskh', ar: 'نسخ', fr: 'Naskh' }, scale: 1, line: 1.75 },
    { id: 'mushaf', family: 'Amiri Quran', name: { en: 'Mushaf', ar: 'مصحف', fr: 'Mushaf' }, scale: 1, line: 1.9,
      lacks: /[ؐ-ؔؖٙ-ٛٝ-ٟ࣓-ࣣ࣡-࣯ࣴ-ࣿ]/ },
    { id: 'amiri', family: 'Amiri', name: { en: 'Amiri', ar: 'أميري', fr: 'Amiri' }, scale: 1.05, line: 1.85, lacks: /[࣓-ࣣ࣡ࣿ]/ },
    { id: 'scheherazade', family: 'Scheherazade New', name: { en: 'Scheherazade', ar: 'شهرزاد', fr: 'Scheherazade' }, scale: 1.1, line: 1.9 },
    { id: 'ruqaa', family: 'Aref Ruqaa', name: { en: 'Ruqʿa', ar: 'رقعة', fr: 'Ruqʿa' }, scale: 1.05, line: 1.9,
      lacks: /[ؐ-ؚٙٛ-ٟۖ-ۜ۟-۠ۢ-ۤۧ-۪ۨ-ۭ࣓-ࣣ࣡-ࣰࣲ-ࣿ]/ },
    { id: 'kufi', family: 'Reem Kufi', name: { en: 'Kufi', ar: 'كوفي', fr: 'Coufique' }, scale: .95, line: 1.7,
      lacks: /[ؐ-ؔؖ-ؚٗ-ٙٛ-ٟۖ-ۜ۟-۠ۢ-ۣۧ-۪ۨ-ۭ࣓-ࣣ࣡-ࣿ]/ },
    { id: 'nastaliq', family: 'Noto Nastaliq Urdu', name: { en: 'Nastaʿliq', ar: 'نستعليق', fr: 'Nastaʿliq' }, scale: .85, line: 2.3,
      lacks: /[ؖ-ؚٜۖ-ۜ۟ۢ-ۤۧ-۪ۨ-ۭ࣓-࣡]/ }
];
/** The fonts that can draw this text, and the one to draw it in (the reader's choice when it can; else Mushaf for a verse, Naskh otherwise). */
export const fontsFor = text => FONTS.filter(f => !f.lacks || !f.lacks.test(text));
const fontFor = (id, text, quran) => {
    const ok = fontsFor(text);
    return ok.find(f => f.id === id) || (quran && ok.find(f => f.id === 'mushaf')) || FONTS[0];
};

function wrap(ctx, text, width) {
    const lines = [];
    for (const para of String(text).split(/\n+/)) {
        let line = '';
        for (const word of para.split(/\s+/).filter(Boolean)) {
            const next = line ? `${line} ${word}` : word;
            if (line && ctx.measureText(next).width > width) { lines.push(line); line = word; }
            else line = next;
        }
        if (line) lines.push(line);
    }
    return lines;
}

/** Draws the card; returns the canvas. */
export async function drawCard({ text = '', sub = '', ref = '', quran = false, style = 'emerald', font = '' }) {
    const st = STYLES[style] || STYLES.emerald;
    const ar = fontFor(font, text, quran);
    const arFont = `'${ar.family}', 'Noto Naskh Arabic', serif`;
    const px = size => Math.round(size * (isArabic(text) ? ar.scale : 1));
    const mainFont = isArabic(text) ? arFont : "'Figtree', sans-serif";
    const subFont = isArabic(sub) ? "'Noto Naskh Arabic', serif" : "'Figtree', sans-serif";
    try {
        await Promise.all([document.fonts.load(`48px ${mainFont}`, text), document.fonts.load(`32px ${subFont}`, sub || 'a'), document.fonts.load("28px 'Figtree'", BRAND.domain)]);
    } catch { /* draw with what is there */ }

    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = SIZE;
    const ctx = canvas.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, SIZE, SIZE);
    g.addColorStop(0, st.bg[0]);
    g.addColorStop(1, st.bg[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, SIZE, SIZE);

    // frame and corner stars
    ctx.strokeStyle = st.accent;
    ctx.globalAlpha = .55;
    ctx.lineWidth = 3;
    ctx.strokeRect(44, 44, SIZE - 88, SIZE - 88);
    ctx.globalAlpha = .3;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(60, 60, SIZE - 120, SIZE - 120);
    ctx.globalAlpha = .8;
    ctx.fillStyle = st.accent;
    for (const [x, y] of [[52, 52], [SIZE - 52, 52], [52, SIZE - 52], [SIZE - 52, SIZE - 52]]) {
        for (const a of [0, Math.PI / 4]) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(a);
            ctx.fillRect(-11, -11, 22, 22);
            ctx.restore();
        }
    }
    ctx.globalAlpha = 1;

    // fit the text: the largest size whose lines fit the box
    const W = 820, TOP = 140, BOTTOM = 880;
    let lay;
    for (let size = 76; size >= 22; size -= 2) {
        ctx.font = `${px(size)}px ${mainFont}`;
        const main = wrap(ctx, text, W);
        const lhMain = size * (isArabic(text) ? ar.line : 1.45);
        const subSize = Math.max(22, Math.min(36, Math.round(size * .5)));
        ctx.font = `${subSize}px ${subFont}`;
        const subs = sub ? wrap(ctx, sub, W) : [];
        const lhSub = subSize * 1.5;
        const h = main.length * lhMain + (subs.length ? 34 + subs.length * lhSub : 0) + (ref ? 70 : 0);
        lay = { size, main, lhMain, subSize, subs, lhSub, h };
        if (h <= BOTTOM - TOP) break;
    }
    // still too long at the smallest size: cut, and say so with an ellipsis
    const room = BOTTOM - TOP - (ref ? 70 : 0);
    while (lay.main.length * lay.lhMain + (lay.subs.length ? 34 + lay.subs.length * lay.lhSub : 0) > room && lay.subs.length) lay.subs.pop();
    while (lay.main.length * lay.lhMain > room && lay.main.length > 1) { lay.main.pop(); lay.cut = true; }
    if (lay.cut) lay.main[lay.main.length - 1] += ' …';
    const total = lay.main.length * lay.lhMain + (lay.subs.length ? 34 + lay.subs.length * lay.lhSub : 0) + (ref ? 70 : 0);
    let y = TOP + (BOTTOM - TOP - total) / 2;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = st.ink;
    ctx.font = `${px(lay.size)}px ${mainFont}`;
    ctx.direction = isArabic(text) ? 'rtl' : 'ltr';
    for (const line of lay.main) { ctx.fillText(line, SIZE / 2, y + lay.lhMain / 2); y += lay.lhMain; }
    if (lay.subs.length) {
        y += 34;
        ctx.fillStyle = st.soft;
        ctx.font = `${lay.subSize}px ${subFont}`;
        ctx.direction = isArabic(sub) ? 'rtl' : 'ltr';
        for (const line of lay.subs) { ctx.fillText(line, SIZE / 2, y + lay.lhSub / 2); y += lay.lhSub; }
    }
    if (ref) {
        ctx.fillStyle = st.accent;
        ctx.font = `600 30px ${isArabic(ref) ? "'Noto Naskh Arabic', serif" : "'Figtree', sans-serif"}`;
        ctx.direction = isArabic(ref) ? 'rtl' : 'ltr';
        ctx.fillText(ref, SIZE / 2, y + 44);
    }
    // the source, bottom centre
    ctx.direction = 'ltr';
    ctx.fillStyle = st.accent;
    ctx.globalAlpha = .9;
    ctx.font = "600 28px 'Figtree', sans-serif";
    ctx.fillText(BRAND.domain, SIZE / 2, SIZE - 98);
    ctx.globalAlpha = 1;
    return canvas;
}

export class BbShareImage extends I18nElement {
    static properties = { data: { state: true }, style: { state: true }, font: { state: true }, withSub: { state: true }, url: { state: true } };

    static strings = {
        en: { styles: { emerald: 'Emerald', night: 'Night', paper: 'Paper' }, calligraphy: 'Calligraphy', quranFonts: 'For the Quran, only the scripts that draw every sign of the mushaf.', someFonts: 'Only the scripts that draw every mark of this text.' },
        ar: { styles: { emerald: 'زمردي', night: 'ليلي', paper: 'ورقي' }, calligraphy: 'الخط', quranFonts: 'للقرآن الكريم: الخطوط التي ترسم كل علامات المصحف فقط.', someFonts: 'الخطوط التي ترسم كل علامات هذا النص فقط.' },
        fr: { styles: { emerald: 'Émeraude', night: 'Nuit', paper: 'Papier' }, calligraphy: 'Calligraphie', quranFonts: 'Pour le Coran, seulement les écritures qui tracent tous les signes du mushaf.', someFonts: 'Seulement les écritures qui tracent tous les signes de ce texte.' }
    };

    static styles = [base, css`
        :host { display: contents; }
        .scrim { position: fixed; inset: 0; z-index: 90; background: rgba(0, 0, 0, .5); }
        .modal { position: fixed; z-index: 91; inset-inline: 0; bottom: 0; margin: 0 auto; width: min(100%, 520px); max-height: 94dvh; overflow-y: auto;
            background: var(--bb-elevated); border-radius: var(--bb-radius-lg) var(--bb-radius-lg) 0 0; box-shadow: var(--bb-shadow-lg);
            padding: 14px 16px calc(14px + env(safe-area-inset-bottom)); display: grid; gap: 12px; }
        @media (min-width: 700px) { .modal { bottom: auto; top: 4dvh; border-radius: var(--bb-radius-lg); } }
        header { display: flex; align-items: center; gap: 8px; }
        header h2 { flex: 1; font-size: var(--bb-h2, 1.05rem); }
        .preview { width: 100%; aspect-ratio: 1; border-radius: var(--bb-radius); background: var(--bb-surface-2); display: grid; place-items: center; overflow: hidden; }
        .preview img { width: 100%; height: 100%; display: block; }
        .styles { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
        .swatch { width: 18px; height: 18px; border-radius: 50%; display: inline-block; border: 1px solid var(--bb-border); }
        .fonts { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: thin; }
        .fonts button { flex: none; display: grid; gap: 2px; justify-items: center; min-width: 74px; padding: 6px 10px;
            border-radius: var(--bb-radius); border: 1px solid var(--bb-border); background: var(--bb-surface); color: var(--bb-text); }
        .fonts button[aria-pressed="true"] { border-color: var(--bb-primary); box-shadow: 0 0 0 2px var(--bb-primary-soft); }
        .fonts .sample { font-size: 1.35rem; line-height: 1.6; direction: rtl; }
        .fonts small { font-size: .75rem; color: var(--bb-muted); }
        .hint { font-size: .8rem; color: var(--bb-muted); }
        label.check { display: flex; align-items: center; gap: 8px; font-size: .92rem; }
        .actions { display: flex; gap: 10px; }
        .actions .btn { flex: 1; justify-content: center; }
    `];

    constructor() {
        super();
        this.data = null;
        this.style = store.get('shareImage.style', 'emerald');
        this.font = store.get('shareImage.font', '');
        this.withSub = true;
        this._onKey = e => e.key === 'Escape' && this.close();
    }

    open(data) {
        this.data = data;
        this.withSub = true;
        document.addEventListener('keydown', this._onKey);
        this.draw();
    }

    close() {
        this.data = null;
        if (this.url) URL.revokeObjectURL(this.url);
        this.url = null;
        document.removeEventListener('keydown', this._onKey);
    }

    async draw() {
        const d = this.data;
        if (!d) return;
        const canvas = await drawCard({ ...d, sub: this.withSub ? d.sub : '', style: this.style, font: this.font });
        const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
        if (this.url) URL.revokeObjectURL(this.url);
        this.blob = blob;
        this.url = URL.createObjectURL(blob);
    }

    setStyle(s) {
        this.style = s;
        store.set('shareImage.style', s);
        this.draw();
    }

    setFont(f) {
        this.font = f;
        store.set('shareImage.font', f);
        this.draw();
    }

    get fileName() {
        return `${BRAND.id}-${(this.data?.ref || 'card').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 40) || 'card'}.png`;
    }

    async share() {
        const file = new File([this.blob], this.fileName, { type: 'image/png' });
        if (navigator.canShare?.({ files: [file] })) {
            try { await navigator.share({ files: [file], title: this.data.ref || BRAND.en }); return; }
            catch (err) { if (err?.name === 'AbortError') return; }
        }
        this.download();
    }

    download() {
        const a = document.createElement('a');
        a.href = this.url;
        a.download = this.fileName;
        a.click();
    }

    render() {
        if (!this.data) return '';
        return html`
            <div class="scrim" @click=${() => this.close()}></div>
            <section class="modal" role="dialog" aria-modal="true" aria-label=${this.t('shareImage')} dir=${this.uiDir}>
                <header><h2>${this.t('shareImage')}</h2>
                    <button class="icon-btn" @click=${() => this.close()} aria-label=${this.t('close')} title=${this.t('close')}>${icon('close')}</button></header>
                <div class="preview">${this.url ? html`<img src=${this.url} alt=${this.data.ref || ''}>` : html`<div class="spinner"></div>`}</div>
                <div class="styles" role="group" aria-label=${this.t('style')}>
                    ${Object.entries(STYLES).map(([k, s]) => html`
                        <button class="chip" aria-pressed=${this.style === k} @click=${() => this.setStyle(k)}>
                            <span class="swatch" style=${`background:linear-gradient(135deg,${s.bg[0]},${s.bg[1]})`}></span>${this.t('styles')[k]}</button>`)}
                </div>
                ${isArabic(this.data.text) ? this.renderFonts() : ''}
                ${this.data.sub ? html`<label class="check"><input type="checkbox" .checked=${this.withSub}
                    @change=${e => { this.withSub = e.target.checked; this.draw(); }}>${this.t('withTranslation')}</label>` : ''}
                <div class="actions">
                    <button class="btn" ?disabled=${!this.url} @click=${() => this.share()}>${icon('share')}${this.t('share')}</button>
                    <button class="btn ghost" ?disabled=${!this.url} @click=${() => this.download()}>${icon('download')}${this.t('download')}</button>
                </div>
            </section>`;
    }
    renderFonts() {
        const { text, quran } = this.data, fonts = fontsFor(text), current = fontFor(this.font, text, quran).id;
        return html`
            <div class="fonts" role="group" aria-label=${this.t('calligraphy')}>
                ${fonts.map(f => html`
                    <button aria-pressed=${f.id === current} @click=${() => this.setFont(f.id)}>
                        <span class="sample" lang="ar" style=${`font-family:'${f.family}',serif`}>بسم الله</span>
                        <small>${f.name[this.lang] || f.name.en}</small>
                    </button>`)}
            </div>
            ${fonts.length < FONTS.length ? html`<small class="hint">${this.t(quran ? 'quranFonts' : 'someFonts')}</small>` : ''}`;
    }
}

customElements.get('bb-share-image') || customElements.define('bb-share-image', BbShareImage);

/** Opens the share-as-image sheet (one per page, added to <body> the first time). */
export function shareImage(data) {
    let el = document.querySelector('bb-share-image');
    if (!el) {
        el = document.createElement('bb-share-image');
        document.body.appendChild(el);
    }
    el.open(data);
}
