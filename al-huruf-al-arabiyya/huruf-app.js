import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, saveProgress } from '../lib/store.js';

// Arabic letters for children: the 28 letters, each with its name, its four shapes (alone, at the start, in the
// middle, at the end; ا د ذ ر ز و never join the next letter), a word that starts with it and its picture; then a
// little game: which letter is this? The letters a child has met are kept on the device ("bb.huruf.seen").
const T = (en, ar, fr) => ({ en, ar, fr });
const L = (ch, ar, lat, word, emoji, en, fr, joins = true) => ({ ch, ar, lat, word, emoji, en, fr, joins });

const LETTERS = [
    L('ا', 'ألف', 'alif', 'أرنب', '🐇', 'rabbit', 'lapin', false), L('ب', 'باء', 'ba', 'بطة', '🦆', 'duck', 'canard'),
    L('ت', 'تاء', 'ta', 'تفاحة', '🍎', 'apple', 'pomme'), L('ث', 'ثاء', 'tha', 'ثعلب', '🦊', 'fox', 'renard'),
    L('ج', 'جيم', 'jim', 'جمل', '🐫', 'camel', 'chameau'), L('ح', 'حاء', 'ḥa', 'حصان', '🐎', 'horse', 'cheval'),
    L('خ', 'خاء', 'kha', 'خروف', '🐑', 'sheep', 'mouton'), L('د', 'دال', 'dal', 'دب', '🐻', 'bear', 'ours', false),
    L('ذ', 'ذال', 'dhal', 'ذرة', '🌽', 'corn', 'maïs', false), L('ر', 'راء', 'ra', 'ريشة', '🪶', 'feather', 'plume', false),
    L('ز', 'زاي', 'zay', 'زرافة', '🦒', 'giraffe', 'girafe', false), L('س', 'سين', 'sin', 'سمكة', '🐟', 'fish', 'poisson'),
    L('ش', 'شين', 'shin', 'شمس', '☀️', 'sun', 'soleil'), L('ص', 'صاد', 'ṣad', 'صقر', '🦅', 'falcon', 'faucon'),
    L('ض', 'ضاد', 'ḍad', 'ضفدع', '🐸', 'frog', 'grenouille'), L('ط', 'طاء', 'ṭa', 'طائرة', '✈️', 'plane', 'avion'),
    L('ظ', 'ظاء', 'ẓa', 'ظرف', '✉️', 'envelope', 'enveloppe'), L('ع', 'عين', 'ʿayn', 'عين', '👁️', 'eye', 'œil'),
    L('غ', 'غين', 'ghayn', 'غيمة', '☁️', 'cloud', 'nuage'), L('ف', 'فاء', 'fa', 'فيل', '🐘', 'elephant', 'éléphant'),
    L('ق', 'قاف', 'qaf', 'قمر', '🌙', 'moon', 'lune'), L('ك', 'كاف', 'kaf', 'كتاب', '📖', 'book', 'livre'),
    L('ل', 'لام', 'lam', 'ليمون', '🍋', 'lemon', 'citron'), L('م', 'ميم', 'mim', 'مسجد', '🕌', 'mosque', 'mosquée'),
    L('ن', 'نون', 'nun', 'نحلة', '🐝', 'bee', 'abeille'), L('ه', 'هاء', 'ha', 'هدية', '🎁', 'gift', 'cadeau'),
    L('و', 'واو', 'waw', 'وردة', '🌹', 'rose', 'rose', false), L('ي', 'ياء', 'ya', 'يد', '✋', 'hand', 'main')
];
const ZWJ = '‍';
const forms = l => l.joins
    ? [l.ch, l.ch + ZWJ, ZWJ + l.ch + ZWJ, ZWJ + l.ch]
    : [l.ch, l.ch, ZWJ + l.ch, ZWJ + l.ch];
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

export class HurufApp extends I18nElement {
    static properties = { cur: { state: true }, tab: { state: true }, quiz: { state: true }, chosen: { state: true }, tally: { state: true }, met: { state: true } };

    static strings = {
        en: { title: 'Arabic letters', all: 'All letters', game: 'Game', alone: 'Alone', start: 'Start', middle: 'Middle', end: 'End', word: 'starts with', which: 'Which letter is this?', next: 'Next', score: 'Score {a} / {b}', seen: '{a} of 28 letters met', noJoin: 'This letter never joins the letter after it.', listen: 'Listen', prev: 'Previous', back: 'All letters', bravo: 'Well done!', again: 'Try again' },
        ar: { title: 'الحروف العربية', all: 'كل الحروف', game: 'لعبة', alone: 'منفرد', start: 'أول الكلمة', middle: 'وسطها', end: 'آخرها', word: 'تبدأ به', which: 'ما هذا الحرف؟', next: 'التالي', score: 'النتيجة {a} / {b}', seen: 'تعرّفت على {a} من ٢٨ حرفًا', noJoin: 'هذا الحرف لا يتّصل بما بعده.', listen: 'استمع', prev: 'السابق', back: 'كل الحروف', bravo: 'أحسنت!', again: 'حاول مرة أخرى' },
        fr: { title: 'Les lettres arabes', all: 'Toutes les lettres', game: 'Jeu', alone: 'Seule', start: 'Début', middle: 'Milieu', end: 'Fin', word: 'commence par', which: 'Quelle est cette lettre ?', next: 'Suivante', score: 'Score {a} / {b}', seen: '{a} lettres sur 28 découvertes', noJoin: 'Cette lettre ne se lie jamais à la suivante.', listen: 'Écouter', prev: 'Précédente', back: 'Toutes les lettres', bravo: 'Bravo !', again: 'Essaie encore' }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #d0702a; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) 64px; display: grid; gap: 14px; }
        .ar { font-family: var(--bb-font-quran, inherit); direction: rtl; }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); gap: 8px; direction: rtl; }
        .grid button { aspect-ratio: 1; border-radius: 16px; border: 2px solid transparent; background: var(--bb-surface); font-size: 2rem; cursor: pointer; color: inherit; display: grid; place-items: center; }
        .grid button.seen { border-color: color-mix(in srgb, var(--c) 45%, transparent); }
        .grid button:hover { background: color-mix(in srgb, var(--c) 12%, var(--bb-surface)); }
        .card { padding: 18px; display: grid; gap: 14px; justify-items: center; text-align: center; }
        .big { font-size: 7rem; line-height: 1.2; color: var(--c); }
        .name { font-size: 1.4rem; }
        .forms { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; width: 100%; direction: rtl; }
        .forms div { background: var(--bb-surface-2); border-radius: 12px; padding: 8px 4px; display: grid; gap: 4px; }
        .forms b { font-size: 2.2rem; }
        .forms small { color: var(--bb-muted); font-size: .75rem; }
        .word { display: flex; align-items: center; gap: 14px; font-size: 1.6rem; }
        .word .e { font-size: 3rem; }
        .muted { color: var(--bb-muted); font-size: .86rem; margin: 0; }
        .row { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
        .choices { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; width: 100%; }
        .choices button { padding: 14px; border-radius: 14px; border: 2px solid var(--bb-surface-2); background: var(--bb-surface); font: inherit; font-size: 1.3rem; cursor: pointer; color: inherit; }
        .choices button.ok { border-color: #2f8a5a; background: color-mix(in srgb, #2f8a5a 15%, var(--bb-surface)); }
        .choices button.no { border-color: #b5484f; background: color-mix(in srgb, #b5484f 12%, var(--bb-surface)); }
    `];

    constructor() {
        super();
        this.cur = -1; this.tab = 'all'; this.tally = [0, 0]; this.met = store.get('huruf.seen', []);
        this.canSpeak = 'speechSynthesis' in window;
    }

    connectedCallback() {
        super.connectedCallback();
        saveProgress('huruf', { ar: 'الحروف العربية', en: 'Arabic letters', fr: 'Les lettres arabes' });
    }

    open(i) {
        this.cur = i;
        if (!this.met.includes(i)) { this.met = [...this.met, i]; store.set('huruf.seen', this.met); }
    }

    speak(text) {
        try {
            const u = new SpeechSynthesisUtterance(text); u.lang = 'ar-SA'; u.rate = .8;
            speechSynthesis.cancel(); speechSynthesis.speak(u);
        } catch { /* no voice */ }
    }

    newQ() {
        const a = Math.floor(Math.random() * 28);
        const others = shuffle(LETTERS.map((_, k) => k).filter(k => k !== a)).slice(0, 3);
        this.quiz = { a, opts: shuffle([a, ...others]) };
        this.chosen = null;
    }

    pick(k) {
        if (this.chosen != null) return;
        this.chosen = k;
        this.tally = [this.tally[0] + (k === this.quiz.a ? 1 : 0), this.tally[1] + 1];
    }

    nameOf(l) { return this.lang === 'ar' ? l.ar : `${l.ar} · ${l.lat}`; }

    renderOne() {
        const l = LETTERS[this.cur], f = forms(l), rtl = this.uiDir === 'rtl';
        const labels = ['alone', 'start', 'middle', 'end'];
        return html`
            <div class="row" style="justify-content:space-between">
                <button class="btn ghost" @click=${() => (this.cur = -1)}>${icon('apps')}${this.t('back')}</button>
            </div>
            <section class="card">
                <span class="big ar" lang="ar">${l.ch}</span>
                <b class="name"><span class="ar" lang="ar">${l.ar}</span>${this.lang !== 'ar' ? html` · ${l.lat}` : ''}</b>
                ${this.canSpeak ? html`<button class="btn ghost" @click=${() => this.speak(l.ar)}>${icon('volume_up')}${this.t('listen')}</button>` : ''}
                <div class="forms">${f.map((x, k) => html`<div><b class="ar" lang="ar">${x}</b><small>${this.t(labels[k])}</small></div>`)}</div>
                ${l.joins ? '' : html`<p class="muted">${this.t('noJoin')}</p>`}
                <div class="word"><span class="e" aria-hidden="true">${l.emoji}</span>
                    <span><b class="ar" lang="ar" @click=${() => this.canSpeak && this.speak(l.word)}>${l.word}</b>${this.lang !== 'ar' ? html`<br><small class="muted">${this.lang === 'fr' ? l.fr : l.en}</small>` : ''}</span></div>
            </section>
            <div class="row" style="justify-content:space-between">
                <button class="btn ghost" ?disabled=${this.cur <= 0} @click=${() => this.open(this.cur - 1)}>${icon(rtl ? 'chevron_right' : 'chevron_left')}${this.t('prev')}</button>
                <button class="btn ghost" ?disabled=${this.cur >= 27} @click=${() => this.open(this.cur + 1)}>${this.t('next')}${icon(rtl ? 'chevron_left' : 'chevron_right')}</button>
            </div>`;
    }

    renderGame() {
        if (!this.quiz) this.newQ();
        const { a, opts } = this.quiz, l = LETTERS[a];
        return html`
            <section class="card">
                <b>${this.t('which')}</b>
                <span class="big ar" lang="ar">${l.ch}</span>
                <div class="choices">${opts.map(k => html`<button class=${this.chosen == null ? '' : k === a ? 'ok' : k === this.chosen ? 'no' : ''}
                    @click=${() => this.pick(k)}>${this.nameOf(LETTERS[k])}</button>`)}</div>
                ${this.chosen != null ? html`<b>${this.chosen === a ? this.t('bravo') + ' 🌟' : this.t('again')}</b>
                    <button class="btn" @click=${() => this.newQ()}>${this.t('next')}</button>` : ''}
                <p class="muted">${this.t('score', { a: this.num(this.tally[0]), b: this.num(this.tally[1]) })}</p>
            </section>`;
    }

    render() {
        return html`
            <bb-app-bar app="huruf"></bb-app-bar>
            <main>
                <div class="seg" role="group">
                    <button aria-pressed=${this.tab === 'all'} @click=${() => (this.tab = 'all')}>${icon('grid_view')}<span>${this.t('all')}</span></button>
                    <button aria-pressed=${this.tab === 'game'} @click=${() => { this.tab = 'game'; this.cur = -1; }}>${icon('sports_esports')}<span>${this.t('game')}</span></button>
                </div>
                ${this.tab === 'game' ? this.renderGame() : this.cur >= 0 ? this.renderOne() : html`
                    <p class="muted">${this.t('seen', { a: this.num(this.met.length) })}</p>
                    <div class="grid">${LETTERS.map((l, k) => html`<button class="ar ${this.met.includes(k) ? 'seen' : ''}" lang="ar" aria-label=${l.ar} @click=${() => this.open(k)}>${l.ch}</button>`)}</div>`}
            </main>`;
    }
}

customElements.get('huruf-app') || customElements.define('huruf-app', HurufApp);
