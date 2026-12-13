import { html, css } from './lit.js';
import { linkHadith, hadithStyles } from './hadith-links.js';
import { I18nElement, pick } from './i18n.js';
import { base, icon } from './ui.js';
import { fetchJson } from './net.js';
import { store, setQuery, getQuery, saveProgress } from './store.js';
import { shareImage } from './share-image.js';
import { copyText, shareContent } from './share.js';
import { appById } from './apps.js';
import './verse-modal.js';

// Flashcards for children (more duas, short surahs, manners, the pillars): the topic on the front, the text
// on the back (Arabic, transliteration, meaning, a tip for the family, source). Each app subclasses KidsCards
// with `static app` (its registry id), `static cards` and its title and lead strings (see kidsStrings).
// A card with `quran: [surah, from, to]` loads its verses from /api/quran and can be listened to verse by
// verse (everyayah.com, al-Husary's teaching recitation). ?n= keeps the card; learnt cards are remembered.
const API = '/api/quran';
const EDITIONS = { ar: 'ara-quranuthmanihaf', en: 'eng-ummmuhammad', fr: 'fra-muhammadhamidul' };
const RECITER = 'Husary_Muallim_128kbps';
const pad3 = n => String(n).padStart(3, '0');
const arDigits = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

/** The card decks, in the order a child learns them, with a short label for the row of chips. */
export const DECKS = [
    { id: 'kidspillars', short: { en: 'Pillars', ar: 'الأركان', fr: 'Piliers' } },
    { id: 'kidsurahs', short: { en: 'Surahs', ar: 'السور', fr: 'Sourates' } },
    { id: 'duakids', short: { en: 'Daily duas', ar: 'أدعية اليوم', fr: 'Douas du jour' } },
    { id: 'kidsduas', short: { en: 'More duas', ar: 'أدعية أخرى', fr: 'Autres douas' } },
    { id: 'kidsadab', short: { en: 'Manners', ar: 'الآداب', fr: 'Manières' } },
    { id: 'wildaniyya', short: { en: '40 hadiths', ar: 'الأربعون', fr: '40 hadiths' } }
];

export const deckStyles = css`
    .decks { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
    .decks .chip .icon { color: var(--deck); }
    .decks .chip.on { background: var(--deck); border-color: var(--deck); color: #fff; }
    .decks .chip.on .icon { color: #fff; }
`;

/** The row of chips to go from one deck to another (the current one highlighted). */
export function deckNav(current, lang) {
    return html`<nav class="decks" aria-label="Decks">${DECKS.map(d => {
        const a = appById(d.id);
        return html`<a class="chip ${d.id === current ? 'on' : ''}" style="--deck:${a.color}" href=${a.path}
                       aria-current=${d.id === current ? 'page' : 'false'}>${icon(a.icon)}${pick(d.short, lang)}</a>`;
    })}</nav>`;
}

/** The strings every kids cards app shares, merged with the app's own title and lead. */
export function kidsStrings(own) {
    const shared = {
        en: { tapToFlip: 'Tap to see the back', learnt: 'I know it!', learntN: '{a} of {b} learnt', prev: 'Previous', next: 'Next', image: 'Image', open: 'See the verse', listen: 'Listen', stop: 'Stop', loading: 'Loading…', tip: 'For the family' },
        ar: { tapToFlip: 'اضغط لترى الوجه الآخر', learnt: 'حفظته!', learntN: 'حفظت {a} من {b}', prev: 'السابق', next: 'التالي', image: 'صورة', open: 'عرض الآية', listen: 'استمع', stop: 'إيقاف', loading: 'جارٍ التحميل…', tip: 'للأهل' },
        fr: { tapToFlip: 'Touche pour voir le verso', learnt: 'Je la connais !', learntN: '{a} sur {b} apprises', prev: 'Précédente', next: 'Suivante', image: 'Image', open: 'Voir le verset', listen: 'Écouter', stop: 'Arrêter', loading: 'Chargement…', tip: 'Pour la famille' }
    };
    return Object.fromEntries(Object.entries(shared).map(([l, v]) => [l, { ...v, ...own[l] }]));
}

export class KidsCards extends I18nElement {
    static properties = { i: { state: true }, flipped: { state: true }, learnt: { state: true }, verses: { state: true }, playing: { state: true } };

    static styles = [base, deckStyles, hadithStyles, css`
        :host { display: block; min-height: 100vh; }
        main { max-width: 560px; margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .dots { display: flex; flex-wrap: wrap; justify-content: center; gap: 0; }
        /* a 12px dot in a 32px target, easy to tap on a phone */
        .dots button { width: 32px; height: 32px; border-radius: 50%; border: 10px solid transparent; padding: 0; background: var(--bb-border); background-clip: padding-box; cursor: pointer; }
        .dots button.on { background: var(--k); transform: scale(1.3); }
        .dots button.learnt { box-shadow: inset 0 0 0 2px var(--bb-success); }
        .flash { perspective: 1200px; cursor: pointer; }
        .inner { position: relative; min-height: 400px; transition: transform .5s var(--bb-ease); transform-style: preserve-3d; }
        .flash.flipped .inner { transform: rotateY(180deg); }
        .face { position: absolute; inset: 0; backface-visibility: hidden; border-radius: 28px; padding: 24px 20px; display: grid; place-items: center;
            align-content: center; gap: 14px; text-align: center; box-shadow: var(--bb-shadow); }
        .front { color: #fff; background: linear-gradient(150deg, var(--k), color-mix(in srgb, var(--k) 55%, #1d2a4d)); }
        .front .icon { font-size: 84px; }
        .front .tag { font-size: .85rem; letter-spacing: .04em; opacity: .9; text-transform: uppercase; }
        .front b { font-size: clamp(1.6rem, 7vw, 2.1rem); line-height: 1.3; }
        .front small { opacity: .85; display: inline-flex; align-items: center; gap: 4px; }
        .back { transform: rotateY(180deg); background: var(--bb-elevated); border: 3px solid var(--k); overflow-y: auto; align-content: start; }
        .back .ar { font-family: var(--bb-font-quran); font-size: clamp(1.5rem, 6.5vw, 2rem); line-height: 2; direction: rtl; color: var(--bb-text); margin: auto 0 0; }
        .back .ar .num { color: var(--k); font-size: .8em; }
        .back .latin { font-style: italic; line-height: 1.6; }
        .back .meaning { color: var(--bb-muted); line-height: 1.7; }
        .back .tip { line-height: 1.7; text-align: start; background: color-mix(in srgb, var(--k) 10%, transparent); border-radius: 14px; padding: 10px 14px; }
        .back .tip b { color: var(--k); display: block; font-size: .85rem; }
        .back small { color: var(--k); font-weight: 700; margin-bottom: auto; }
        .bar { display: flex; gap: 10px; align-items: center; }
        .bar .btn.main { flex: 1; justify-content: center; min-height: 52px; font-size: 1.05rem; }
        .bar .icon-btn { width: 52px; height: 52px; border: 1px solid var(--bb-border); flex: none; }
        .count { text-align: center; color: var(--bb-muted); }
        .tools { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 6px; }
    `];

    get cards() { return this.constructor.cards; }
    get key() { return `${this.constructor.app}.learnt`; }

    constructor() {
        super();
        this.i = Math.min(Math.max((parseInt(getQuery('n'), 10) || 1) - 1, 0), this.cards.length - 1);
        this.flipped = false;
        this.learnt = store.get(this.key, []);
        this.verses = null;
        this.playing = 0;
        this.audio = new Audio();
        this.audio.addEventListener('ended', () => this.play(this.playing + 1));
        this.audio.addEventListener('error', () => this.stop());
    }

    connectedCallback() {
        super.connectedCallback();
        this.go(this.i);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.stop();
    }

    go(i) {
        this.stop();
        this.i = (i + this.cards.length) % this.cards.length;
        this.flipped = false;
        setQuery({ n: this.i ? this.i + 1 : null });
        const c = this.cards[this.i];
        saveProgress(this.constructor.app, { ar: c.title.ar, en: c.title.en, fr: c.title.fr });
        this.verses = null;
        if (c.quran) this.loadVerses(this.i);
    }

    async loadVerses(i) {
        const [s, from = 1, to] = this.cards[i].quran;
        try {
            const [ar, en, fr] = await Promise.all(['ar', 'en', 'fr'].map(l => fetchJson(`${API}/editions/${EDITIONS[l]}/${s}.json`)));
            if (i !== this.i) return;
            const last = to || ar.chapter.length;
            this.verses = ar.chapter.slice(from - 1, last).map((v, k) => ({ n: v.verse, ar: v.text, en: en.chapter[from - 1 + k]?.text || '', fr: fr.chapter[from - 1 + k]?.text || '' }));
        } catch {
            if (i === this.i) this.verses = [];
        }
    }

    learn() {
        const set = new Set(this.learnt);
        set.add(this.i);
        this.learnt = [...set];
        store.set(this.key, this.learnt);
        this.go(this.i + 1);
    }

    /* ---------- audio: the card's verses one after the other ---------- */

    play(n) {
        const s = this.cards[this.i].quran?.[0];
        if (!s || !this.verses?.length || n > this.verses.at(-1).n) return this.stop();
        this.playing = n;
        this.audio.src = `https://everyayah.com/data/${RECITER}/${pad3(s)}${pad3(n)}.mp3`;
        this.audio.play().catch(() => this.stop());
    }

    stop() {
        this.playing = 0;
        this.audio?.pause();
    }

    toggle(e) {
        e.stopPropagation();
        this.playing ? this.stop() : this.play(this.verses[0].n);
    }

    back(c, Lg) {
        if (c.quran) {
            if (!this.verses) return html`<p class="meaning">${this.t('loading')}</p>`;
            return html`
                <p class="ar" lang="ar">${this.verses.map(v => html`<span style=${v.n === this.playing ? 'color:var(--k)' : ''}>${v.ar}</span> <span class="num">﴿${arDigits(v.n)}﴾</span> `)}</p>
                ${Lg === 'ar' ? '' : html`<p class="meaning">${this.verses.map(v => `${v[Lg]} (${v.n}) `)}</p>`}
                ${c.tip ? html`<p class="tip"><b>${this.t('tip')}</b>${linkHadith(pick(c.tip, Lg))}</p>` : ''}
                <small>${linkHadith(this.digitsIn(pick(c.ref, Lg)))}</small>`;
        }
        return html`
            <p class="ar" lang="ar">${c.ar}</p>
            ${Lg === 'ar' || !c.latin ? '' : html`<p class="latin">${c.latin}</p>`}
            ${c.meaning && pick(c.meaning, Lg) ? html`<p class="meaning">${pick(c.meaning, Lg)}</p>` : ''}
            ${c.tip && pick(c.tip, Lg) ? html`<p class="tip"><b>${this.t('tip')}</b>${linkHadith(pick(c.tip, Lg))}</p>` : ''}
            <small>${linkHadith(this.digitsIn(pick(c.ref, Lg)))}</small>`;
    }

    /** The card as text: its Arabic, reading and meaning, then its title and source. */
    cardText(c, text, Lg = this.lang) {
        return [text, Lg === 'ar' ? '' : c.latin, c.meaning ? pick(c.meaning, Lg) : '', [pick(c.title, Lg), c.ref ? this.digitsIn(pick(c.ref, Lg)) : ''].filter(Boolean).join(' · ')].filter(Boolean).join('\n\n');
    }

    render() {
        const cards = this.cards, c = cards[this.i], Lg = this.lang;
        const text = c.quran ? (this.verses || []).map(v => v.ar).join(' ') : c.ar;
        const verse = c.verse || (c.quran && this.verses?.length ? [c.quran[0], this.verses[0].n, this.verses.at(-1).n] : null);
        return html`
            <bb-app-bar app=${this.constructor.app} home-link="/taallum-bil-bitaqat/"></bb-app-bar>
            <main style="--k:${c.color}">
                ${deckNav(this.constructor.app, Lg)}
                <p class="lead">${this.t('lead')}</p>
                <div class="dots">${cards.map((x, k) => html`<button class="${k === this.i ? 'on' : ''} ${this.learnt.includes(k) ? 'learnt' : ''}" style="--k:${x.color}"
                    aria-label=${pick(x.title, Lg)} @click=${() => this.go(k)}></button>`)}</div>
                <div class="flash ${this.flipped ? 'flipped' : ''}" role="button" tabindex="0" aria-label=${this.t('tapToFlip')}
                     @click=${() => (this.flipped = !this.flipped)} @keydown=${e => (e.key === 'Enter' || e.key === ' ') && (this.flipped = !this.flipped)}>
                    <div class="inner">
                        <div class="face front">
                            ${icon(c.icon)}
                            ${c.tag && pick(c.tag, Lg) ? html`<span class="tag">${this.digitsIn(pick(c.tag, Lg))}</span>` : ''}
                            <b>${pick(c.title, Lg)}</b>
                            <small>${icon('touch_app')}${this.t('tapToFlip')}</small>
                        </div>
                        <div class="face back">${this.back(c, Lg)}</div>
                    </div>
                </div>
                <div class="bar">
                    <button class="icon-btn" @click=${() => this.go(this.i - 1)} title=${this.t('prev')} aria-label=${this.t('prev')}>${icon('chevron_left', 'flip')}</button>
                    <button class="btn main" @click=${() => this.learn()}>${icon('star', this.learnt.includes(this.i) ? 'fill' : '')}${this.t('learnt')}</button>
                    <button class="icon-btn" @click=${() => this.go(this.i + 1)} title=${this.t('next')} aria-label=${this.t('next')}>${icon('chevron_right', 'flip')}</button>
                </div>
                <p class="count">${this.t('learntN', { a: this.num(this.learnt.length), b: this.num(cards.length) })}</p>
                <div class="tools">
                    ${c.quran && this.verses?.length ? html`<button class="btn ghost" @click=${e => this.toggle(e)}>${icon(this.playing ? 'stop' : 'play_arrow')}${this.t(this.playing ? 'stop' : 'listen')}</button>` : ''}
                    ${text ? html`<button class="btn ghost" @click=${() => shareImage({ text, sub: Lg === 'ar' || c.quran ? '' : pick(c.meaning, Lg), ref: `${pick(c.title, Lg)} · ${this.digitsIn(pick(c.ref, Lg))}`, quran: !!verse })}>${icon('image')}${this.t('image')}</button>` : ''}
                    ${verse ? html`<button class="btn ghost" @click=${() => this.renderRoot.querySelector('bb-verse-modal').open(verse[0], verse[1], verse[2] || verse[1])}>${icon('menu_book')}${this.t('open')}</button>` : ''}
                    <button class="icon-btn" @click=${() => copyText(this.cardText(c, text))} title=${this.t('copy')} aria-label=${this.t('copy')}>${icon('content_copy')}</button>
                    <button class="icon-btn" @click=${() => copyText(location.href, this.t('linkCopied'))} title=${this.t('copyLink')} aria-label=${this.t('copyLink')}>${icon('link')}</button>
                    <button class="icon-btn" @click=${() => shareContent({ title: pick(c.title, Lg), text: this.cardText(c, text) })} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
                </div>
            </main>
            <bb-verse-modal></bb-verse-modal>`;
    }
}
