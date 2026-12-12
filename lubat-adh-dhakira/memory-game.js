import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';

// <memory-game>: a matching game for children. Each pair is a picture and its Arabic word (with the meaning in
// the reader's language), or two identical pictures for the little ones. Three sizes; the best score (fewest
// moves) per size is kept on the device: "bb.memory.best".
const KEY = 'memory.best';
const WORDS = [
    { pic: '🕌', ar: 'مَسْجِد', en: 'mosque', fr: 'mosquée' },
    { pic: '📖', ar: 'كِتَاب', en: 'book', fr: 'livre' },
    { pic: '🌙', ar: 'قَمَر', en: 'moon', fr: 'lune' },
    { pic: '☀️', ar: 'شَمْس', en: 'sun', fr: 'soleil' },
    { pic: '⭐', ar: 'نَجْمَة', en: 'star', fr: 'étoile' },
    { pic: '🐪', ar: 'جَمَل', en: 'camel', fr: 'chameau' },
    { pic: '🌴', ar: 'نَخْلَة', en: 'palm tree', fr: 'palmier' },
    { pic: '💧', ar: 'مَاء', en: 'water', fr: 'eau' },
    { pic: '🍎', ar: 'تُفَّاحَة', en: 'apple', fr: 'pomme' },
    { pic: '🐱', ar: 'قِطَّة', en: 'cat', fr: 'chat' },
    { pic: '🐟', ar: 'سَمَكَة', en: 'fish', fr: 'poisson' },
    { pic: '🐝', ar: 'نَحْلَة', en: 'bee', fr: 'abeille' },
    { pic: '🏠', ar: 'بَيْت', en: 'house', fr: 'maison' },
    { pic: '🌳', ar: 'شَجَرَة', en: 'tree', fr: 'arbre' },
    { pic: '🐜', ar: 'نَمْلَة', en: 'ant', fr: 'fourmi' }
];
const SIZES = { small: 6, medium: 8, large: 12 };

const shuffle = arr => { const a = [...arr]; for (let k = a.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [a[k], a[r]] = [a[r], a[k]]; } return a; };

export class MemoryGame extends I18nElement {
    static properties = { cards: { state: true }, openCards: { state: true }, foundPairs: { state: true }, moves: { state: true }, size: { state: true }, withWords: { state: true }, bestScores: { state: true } };

    static strings = {
        en: { small: '6 pairs', medium: '8 pairs', large: '12 pairs', words: 'Picture + Arabic word', pictures: 'Two pictures', moves: { one: '1 move', other: '{n} moves' }, best: 'Best: {n}', won: 'Well done! All pairs found.', again: 'Play again', found: '{a} of {b} pairs' },
        ar: { small: '٦ أزواج', medium: '٨ أزواج', large: '١٢ زوجًا', words: 'صورة + كلمة', pictures: 'صورتان', moves: { one: 'محاولة واحدة', two: 'محاولتان', few: '{n} محاولات', many: '{n} محاولة' }, best: 'أفضل نتيجة: {n}', won: 'أحسنت! وجدت كل الأزواج.', again: 'العب من جديد', found: '{a} من {b}' },
        fr: { small: '6 paires', medium: '8 paires', large: '12 paires', words: 'Image + mot arabe', pictures: 'Deux images', moves: { one: '1 coup', other: '{n} coups' }, best: 'Record : {n}', won: 'Bravo ! Toutes les paires sont trouvées.', again: 'Rejouer', found: '{a} sur {b} paires' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #c07a3a); }
        .seg { flex-wrap: wrap; border-radius: 18px; }
        .board { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; max-width: 460px; width: 100%; margin-inline: auto; }
        .board.wide { max-width: 620px; }
        .board.wide { grid-template-columns: repeat(6, minmax(0, 1fr)); }
        @media (max-width: 520px) { .board.wide { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
        .tile { aspect-ratio: 3 / 4; border-radius: 14px; border: 0; cursor: pointer; padding: 4px; display: grid; place-items: center; align-content: center; gap: 2px;
            background: var(--c); color: #fff; font: inherit; transition: transform .25s, background-color .25s; }
        .tile .back { font-size: 1.6rem; opacity: .9; }
        .tile.open, .tile.found { background: var(--bb-surface); color: var(--bb-text); border: 2px solid color-mix(in srgb, var(--c) 45%, transparent); transform: rotateY(0); }
        .tile.found { border-color: #2f8a5a; background: color-mix(in srgb, #2f8a5a 12%, var(--bb-surface)); cursor: default; }
        .tile .pic { font-size: 2.2rem; line-height: 1; }
        .tile .word { font-family: var(--bb-font-quran, inherit); font-size: 1.35rem; direction: rtl; }
        .tile small { font-size: .7rem; color: var(--bb-muted); }
        .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
        .won { text-align: center; font-weight: 700; color: var(--ct); }
    `];

    constructor() {
        super();
        this.size = 'small';
        this.withWords = true;
        this.bestScores = store.get(KEY, {});
        this.deal();
    }

    deal() {
        const pairs = shuffle(WORDS).slice(0, SIZES[this.size]);
        this.cards = shuffle(pairs.flatMap((w, k) => [{ pair: k, w, side: 'pic' }, { pair: k, w, side: this.withWords ? 'word' : 'pic' }]));
        this.openCards = [];
        this.foundPairs = [];
        this.moves = 0;
    }

    flip(idx) {
        const c = this.cards[idx];
        if (this.openCards.length === 2 || this.openCards.includes(idx) || this.foundPairs.includes(c.pair)) return;
        const open = [...this.openCards, idx];
        this.openCards = open;
        if (open.length < 2) return;
        this.moves++;
        const [a, b] = open.map(k => this.cards[k]);
        if (a.pair === b.pair) {
            this.foundPairs = [...this.foundPairs, a.pair];
            this.openCards = [];
            if (this.foundPairs.length === SIZES[this.size]) {
                const key = `${this.size}.${this.withWords ? 'w' : 'p'}`, best = this.bestScores[key];
                if (!best || this.moves < best) { this.bestScores = { ...this.bestScores, [key]: this.moves }; store.set(KEY, this.bestScores); }
            }
        } else setTimeout(() => { this.openCards = []; }, 900);
    }

    tile(c, idx) {
        const shown = this.openCards.includes(idx) || this.foundPairs.includes(c.pair);
        const meaning = c.w[this.lang] || c.w.en;
        return html`<button class="tile ${shown ? (this.foundPairs.includes(c.pair) ? 'found' : 'open') : ''}" @click=${() => this.flip(idx)}
            aria-label=${shown ? (c.side === 'word' ? c.w.ar : meaning) : '?'}>
            ${!shown ? html`<span class="back" aria-hidden="true">✦</span>` : c.side === 'pic'
                ? html`<span class="pic" aria-hidden="true">${c.w.pic}</span>`
                : html`<span class="word">${c.w.ar}</span>${this.lang !== 'ar' ? html`<small>${meaning}</small>` : ''}`}
        </button>`;
    }

    render() {
        const total = SIZES[this.size], won = this.foundPairs.length === total;
        const best = this.bestScores[`${this.size}.${this.withWords ? 'w' : 'p'}`];
        return html`<div class="card panel">
            <div class="seg" role="group">${Object.keys(SIZES).map(k => html`<button aria-pressed=${this.size === k} @click=${() => { this.size = k; this.deal(); }}>${this.t(k)}</button>`)}</div>
            <div class="seg" role="group">${[true, false].map(v => html`<button aria-pressed=${this.withWords === v} @click=${() => { this.withWords = v; this.deal(); }}>${this.t(v ? 'words' : 'pictures')}</button>`)}</div>
            <div class="top">
                <span class="chip">${this.t('found', { a: this.num(this.foundPairs.length), b: this.num(total) })}</span>
                <span class="chip">${this.tn('moves', this.moves)}</span>
                ${best ? html`<span class="chip">${icon('emoji_events')}${this.t('best', { n: this.num(best) })}</span>` : ''}
            </div>
            ${won ? html`<p class="won">⭐ ${this.t('won')}</p>` : ''}
            <div class="board ${total > 8 ? 'wide' : ''}">${this.cards.map((c, idx) => this.tile(c, idx))}</div>
            <button class="btn" @click=${() => this.deal()}>${this.t('again')}</button>
        </div>`;
    }
}

customElements.get('memory-game') || customElements.define('memory-game', MemoryGame);
