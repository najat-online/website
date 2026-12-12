import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';

// <arqam-alwan>: numbers 0–10 and colours in Arabic for children: cards to tap and hear (the device's Arabic
// voice, when it has one), then a quiz: hear or read a word, pick the right number or colour. The best quiz score is
// kept on the device: "bb.arqam.best".
const KEY = 'arqam.best';
const NUMBERS = [
    ['صِفْر', 'sifr'], ['وَاحِد', 'wāḥid'], ['اثْنَان', 'ithnān'], ['ثَلَاثَة', 'thalātha'], ['أَرْبَعَة', 'arbaʿa'], ['خَمْسَة', 'khamsa'],
    ['سِتَّة', 'sitta'], ['سَبْعَة', 'sabʿa'], ['ثَمَانِيَة', 'thamāniya'], ['تِسْعَة', 'tisʿa'], ['عَشَرَة', 'ʿashara']
].map(([ar, lat], n) => ({ n, ar, lat }));
const COLOURS = [
    { ar: 'أَحْمَر', lat: 'aḥmar', hex: '#d64541', en: 'red', fr: 'rouge' },
    { ar: 'أَزْرَق', lat: 'azraq', hex: '#2f6fd0', en: 'blue', fr: 'bleu' },
    { ar: 'أَخْضَر', lat: 'akhḍar', hex: '#2f9a4a', en: 'green', fr: 'vert' },
    { ar: 'أَصْفَر', lat: 'aṣfar', hex: '#f2c230', en: 'yellow', fr: 'jaune' },
    { ar: 'أَبْيَض', lat: 'abyaḍ', hex: '#ffffff', en: 'white', fr: 'blanc' },
    { ar: 'أَسْوَد', lat: 'aswad', hex: '#1d1d1d', en: 'black', fr: 'noir' },
    { ar: 'بُرْتُقَالِيّ', lat: 'burtuqālī', hex: '#ef8a2a', en: 'orange', fr: 'orange' },
    { ar: 'بُنِّيّ', lat: 'bunnī', hex: '#7a4a2a', en: 'brown', fr: 'marron' },
    { ar: 'وَرْدِيّ', lat: 'wardī', hex: '#f08cb4', en: 'pink', fr: 'rose' },
    { ar: 'بَنَفْسَجِيّ', lat: 'banafsajī', hex: '#7a4ab0', en: 'purple', fr: 'violet' },
    { ar: 'رَمَادِيّ', lat: 'ramādī', hex: '#8a8f96', en: 'grey', fr: 'gris' }
];
const IND = '٠١٢٣٤٥٦٧٨٩';
const indic = n => String(n).replace(/\d/g, d => IND[d]);
const shuffle = arr => { const a = [...arr]; for (let k = a.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [a[k], a[r]] = [a[r], a[k]]; } return a; };

export class ArqamAlwan extends I18nElement {
    static properties = { tab: { state: true }, question: { state: true }, picked: { state: true }, score: { state: true }, asked: { state: true }, bestScore: { state: true } };

    static strings = {
        en: { numbers: 'Numbers', colours: 'Colours', quiz: 'Quiz', listen: 'Listen', which: 'Which one is it?', next: 'Next', score: '{a} / {b}', best: 'Best: {n} in a row', right: 'Yes! Well done.', wrong: 'Not quite: it is the one in green.', noVoice: 'Tap a card to see its word.' },
        ar: { numbers: 'الأرقام', colours: 'الألوان', quiz: 'اختبار', listen: 'استمع', which: 'أيّها هو؟', next: 'التالي', score: '{a} / {b}', best: 'أفضل نتيجة: {n} متتالية', right: 'نعم! أحسنت.', wrong: 'ليس تمامًا: الجواب باللون الأخضر.', noVoice: 'اضغط على البطاقة لترى كلمتها.' },
        fr: { numbers: 'Nombres', colours: 'Couleurs', quiz: 'Quiz', listen: 'Écouter', which: 'Lequel est-ce ?', next: 'Suivant', score: '{a} / {b}', best: 'Record : {n} d’affilée', right: 'Oui ! Bravo.', wrong: 'Pas tout à fait : c’est celui en vert.', noVoice: 'Touche une carte pour voir son mot.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #d0702a); }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 8px; }
        .tile { border-radius: 16px; border: 1px solid var(--bb-border); background: var(--bb-surface); color: inherit; font: inherit; cursor: pointer;
            padding: 10px 6px; display: grid; gap: 2px; justify-items: center; text-align: center; }
        .tile:hover { border-color: var(--c); }
        .digit { font-size: 2.2rem; font-weight: 700; line-height: 1.1; color: var(--ct); font-variant-numeric: tabular-nums; }
        .digit small { font-size: 1rem; color: var(--bb-muted); font-weight: 400; margin-inline-start: 6px; }
        .word { font-family: var(--bb-font-quran, inherit); font-size: 1.35rem; direction: rtl; }
        .lat { font-size: .78rem; color: var(--bb-muted); }
        .dots { display: flex; flex-wrap: wrap; gap: 3px; justify-content: center; min-height: 10px; max-width: 70px; }
        .dots i { width: 8px; height: 8px; border-radius: 50%; background: var(--c); }
        .sw { width: 54px; height: 54px; border-radius: 50%; border: 2px solid var(--bb-border); }
        .ask { text-align: center; display: grid; gap: 8px; justify-items: center; }
        .ask .word { font-size: 2.4rem; }
        .choices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .choices .tile { min-height: 84px; align-content: center; }
        .choices .tile.ok { border: 3px solid #2f8a5a; background: color-mix(in srgb, #2f8a5a 12%, var(--bb-surface)); }
        .choices .tile.no { border: 3px solid #b5484f; }
        .msg { text-align: center; font-weight: 600; }
    `];

    constructor() {
        super();
        this.tab = 'numbers';
        this.score = 0;
        this.asked = 0;
        this.bestScore = store.get(KEY, 0);
        this.newQuestion();
    }

    connectedCallback() {
        super.connectedCallback();
        // Voices arrive after the page loads in most browsers: show the listen button once they do.
        this._voices = () => this.requestUpdate();
        if ('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', this._voices);
    }

    disconnectedCallback() {
        if ('speechSynthesis' in window) { speechSynthesis.removeEventListener?.('voiceschanged', this._voices); speechSynthesis.cancel(); }
        super.disconnectedCallback();
    }

    get canSpeak() { return 'speechSynthesis' in window && speechSynthesis.getVoices().some(v => v.lang?.startsWith('ar')); }

    say(text) {
        if (!('speechSynthesis' in window)) return;
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'ar-SA'; u.rate = .8;
        const v = speechSynthesis.getVoices().find(x => x.lang?.startsWith('ar'));
        if (v) u.voice = v;
        speechSynthesis.speak(u);
    }

    newQuestion() {
        const kind = Math.random() < .5 ? 'n' : 'c';
        const pool = kind === 'n' ? NUMBERS : COLOURS;
        const options = shuffle(pool).slice(0, 4);
        this.question = { kind, options, answer: options[Math.floor(Math.random() * 4)] };
        this.picked = null;
    }

    pick(opt) {
        if (this.picked) return;
        this.picked = opt;
        this.asked++;
        if (opt === this.question.answer) {
            this.score++;
            if (this.score > this.bestScore) { this.bestScore = this.score; store.set(KEY, this.score); }
        } else this.score = 0;
    }

    numTile(x) {
        return html`<button class="tile" @click=${() => this.say(x.ar)} aria-label=${x.ar}>
            <span class="digit">${indic(x.n)}<small>${x.n}</small></span>
            <span class="dots" aria-hidden="true">${Array.from({ length: x.n }, () => html`<i></i>`)}</span>
            <span class="word">${x.ar}</span><span class="lat">${x.lat}</span></button>`;
    }

    colTile(x) {
        return html`<button class="tile" @click=${() => this.say(x.ar)} aria-label=${x.ar}>
            <span class="sw" style="background:${x.hex}"></span>
            <span class="word">${x.ar}</span><span class="lat">${x.lat}${this.lang !== 'ar' ? ` · ${x[this.lang] || x.en}` : ''}</span></button>`;
    }

    quiz() {
        const q = this.question, ok = this.picked === q.answer;
        return html`
            <div class="ask">
                <p>${this.t('which')}</p>
                <span class="word">${q.answer.ar}</span>
                ${this.canSpeak ? html`<button class="btn ghost" @click=${() => this.say(q.answer.ar)}>${this.t('listen')}</button>` : ''}
            </div>
            <div class="choices">${q.options.map(o => html`<button class="tile ${this.picked ? (o === q.answer ? 'ok' : o === this.picked ? 'no' : '') : ''}" @click=${() => this.pick(o)}>
                ${q.kind === 'n' ? html`<span class="digit">${indic(o.n)}<small>${o.n}</small></span>` : html`<span class="sw" style="background:${o.hex}"></span>`}
            </button>`)}</div>
            ${this.picked ? html`<p class="msg">${ok ? '⭐ ' + this.t('right') : this.t('wrong')}</p>
                <button class="btn" @click=${() => this.newQuestion()}>${this.t('next')}</button>` : ''}
            <div class="chips"><span class="chip">${icon('local_fire_department')}${this.num(this.score)}</span>
                ${this.bestScore ? html`<span class="chip">${icon('emoji_events')}${this.t('best', { n: this.num(this.bestScore) })}</span>` : ''}</div>`;
    }

    render() {
        return html`<div class="card panel">
            <div class="seg" role="group">${['numbers', 'colours', 'quiz'].map(k => html`<button aria-pressed=${this.tab === k} @click=${() => { this.tab = k; }}>${this.t(k)}</button>`)}</div>
            ${this.tab === 'numbers' ? html`<div class="grid">${NUMBERS.map(x => this.numTile(x))}</div>`
                : this.tab === 'colours' ? html`<div class="grid">${COLOURS.map(x => this.colTile(x))}</div>`
                : this.quiz()}
            ${this.tab !== 'quiz' && !this.canSpeak ? html`<p class="note">${this.t('noVoice')}</p>` : ''}
        </div>`;
    }
}

customElements.get('arqam-alwan') || customElements.define('arqam-alwan', ArqamAlwan);
