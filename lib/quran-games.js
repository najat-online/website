import { html, css } from './lit.js';
import { I18nElement } from './i18n.js';
import { base, icon } from './ui.js';
import { kit } from './kit.js';
import { store, logActivity } from './store.js';
import { fetchJson } from './net.js';

// Two games to test what you have memorised, on the Uthmani text (Hafs):
// <next-verse>   «Complete the verse»: a verse is shown, pick the one that follows among four.
// <order-verses> «Put the verses in order»: the verses of a short surah, shuffled; tap them in their order.
// The surah chosen is kept on the device ("bb.games.surah"); "random" draws one each round.
const SURAHS = [1, 67, ...Array.from({ length: 37 }, (_, k) => 78 + k)];
const SHORT = [1, 97, ...Array.from({ length: 16 }, (_, k) => 99 + k)];   // al-Fatiha, al-Qadr, 99–114: up to 11 verses
const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const pick = a => a[Math.floor(Math.random() * a.length)];
let names = null;
const loadNames = () => (names ||= fetchJson('/api/quran/surahs.json').then(d => d.surahs));
const loadSurah = n => fetchJson(`/api/quran/editions/ara-quranuthmanihaf/${n}.json`).then(d => d.chapter);

const STRINGS = {
    en: { surah: 'Surah', surahOf: 'Surah', random: 'Any', next: 'Next', loading: 'Loading…', error: 'Could not load. Check your connection.', retry: 'Retry', score: '{a} right of {b}', streak: 'Streak {n}',
        which: 'Which verse comes next?', right: 'Right!', wrong: 'Not this one — the right one is highlighted.', lastOf: 'This was the last verse of the surah.',
        tapOrder: 'Tap the verses in their order', mistakes: '{n} mistakes', solved: 'Well done! In order with {n} mistakes.', again: 'Another surah' },
    ar: { surah: 'السورة', surahOf: 'سورة', random: 'أيّها', next: 'التالي', loading: 'جارٍ التحميل…', error: 'تعذّر التحميل. تحقّق من الاتصال.', retry: 'إعادة المحاولة', score: 'صحيح {a} من {b}', streak: 'متتالية {n}',
        which: 'أيّ آية تأتي بعدها؟', right: 'صحيح!', wrong: 'ليست هذه — الصحيحة مظلَّلة.', lastOf: 'كانت هذه آخر آية في السورة.',
        tapOrder: 'اضغط على الآيات بترتيبها', mistakes: '{n} أخطاء', solved: 'أحسنت! رتّبتها بـ{n} أخطاء.', again: 'سورة أخرى' },
    fr: { surah: 'Sourate', surahOf: 'Sourate', random: 'N’importe', next: 'Suivant', loading: 'Chargement…', error: 'Chargement impossible. Vérifiez votre connexion.', retry: 'Réessayer', score: '{a} justes sur {b}', streak: 'Série {n}',
        which: 'Quel verset vient ensuite ?', right: 'Juste !', wrong: 'Pas celui-ci — le bon est surligné.', lastOf: 'C’était le dernier verset de la sourate.',
        tapOrder: 'Touchez les versets dans leur ordre', mistakes: '{n} erreurs', solved: 'Bravo ! Dans l’ordre avec {n} erreurs.', again: 'Une autre sourate' }
};

const STYLES = css`
    :host { --c: var(--app-color, #5a7a3a); }
    .surahs { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: thin; }
    .surahs .chip { flex: none; cursor: pointer; }
    .surahs .chip[aria-pressed="true"] { background: var(--c); border-color: var(--c); color: #fff; }
    .ayah { font-family: var(--bb-font-quran); font-size: 1.45rem; line-height: 2.1; direction: rtl; text-align: right; }
    .q { padding: 14px 16px; border-radius: var(--bb-radius); background: color-mix(in srgb, var(--c) 10%, var(--bb-surface)); }
    .opts { display: grid; gap: 8px; }
    .opt { font: inherit; color: inherit; text-align: right; padding: 10px 14px; border-radius: var(--bb-radius); border: 1px solid var(--bb-border); background: var(--bb-surface); cursor: pointer; }
    .opt:hover { border-color: var(--c); }
    .optw { display: grid; gap: 4px; }
    .opt { width: 100%; }
    .mark { font-family: var(--bb-font-quran); color: var(--c); white-space: nowrap; }
    .src { display: inline-flex; align-items: center; gap: 4px; justify-self: start; font-size: .82rem; font-weight: 600; color: var(--c); text-decoration: none; }
    .src:hover { text-decoration: underline; }
    .src .icon { font-size: 16px; }
    .q .src { margin-top: 4px; }
    .opt.right { border-color: var(--bb-success, #2e7d4f); background: color-mix(in srgb, var(--bb-success, #2e7d4f) 14%, var(--bb-surface)); }
    .opt.wrong { border-color: var(--bb-danger, #b3261e); background: color-mix(in srgb, var(--bb-danger, #b3261e) 12%, var(--bb-surface)); }
    .opt:disabled { cursor: default; }
    .msg { font-weight: 600; }
    .msg.ok { color: var(--bb-success, #2e7d4f); }
    .msg.no { color: var(--bb-danger, #b3261e); }
    .placed { display: grid; gap: 6px; }
    .placed .ayah { font-size: 1.25rem; padding: 6px 12px; border-radius: 12px; background: var(--bb-surface-2); }
    .placed .n, .opt .n { font-family: inherit; font-size: .8rem; color: var(--bb-muted); margin-inline-start: 6px; }
    .opt.shake { animation: shake .3s; }
    @keyframes shake { 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
    .state { min-height: 20vh; display: grid; place-items: center; gap: 10px; }
`;

class GameBase extends I18nElement {
    static strings = STRINGS;
    static styles = [base, kit, STYLES];

    constructor(list) {
        super();
        this.list = list;
        const saved = store.get('games.surah', 0);
        this.surahNum = list.includes(saved) ? saved : 0;
        this.names = [];
        this.verses = null;
        this.failed = false;
    }

    connectedCallback() {
        super.connectedCallback();
        loadNames().then(n => { this.names = n; this.requestUpdate(); }, () => {});
        this.newRound();
    }

    choose(n) {
        this.surahNum = n; store.set('games.surah', n);
        this.newRound();
    }

    nameOf(n) {
        const s = this.names.find(x => x.n === n);
        return s ? (this.lang === 'ar' ? s.ar : s.name) : this.num(n);
    }

    picker() {
        return html`<div class="surahs" role="group" aria-label=${this.t('surah')}>
            <button class="chip" aria-pressed=${this.surahNum === 0} @click=${() => this.choose(0)}>${icon('shuffle')}${this.t('random')}</button>
            ${this.list.map(n => html`<button class="chip" aria-pressed=${this.surahNum === n} @click=${() => this.choose(n)}>${this.num(n)} · ${this.nameOf(n)}</button>`)}
        </div>`;
    }

    async loadRound() {
        this.failed = false;
        this.verses = null;
        this.current = this.surahNum || pick(this.list);
        try { this.verses = await loadSurah(this.current); } catch { this.failed = true; }
    }

    /** The verse-end mark of the mushaf, with its number: ﴿٥﴾. */
    mark(v) {
        return html`<span class="mark" aria-hidden="true">﴿${this.num(v.verse)}﴾</span>`;
    }

    /** Where a verse is, as a link that opens it in the Quran. */
    source(v) {
        return html`<a class="src" href="/al-quran-al-karim/?chapter=${v.chapter}&verse=${v.verse}">${icon('menu_book')}${this.t('surahOf')} ${this.nameOf(v.chapter)} · ${this.num(v.verse)}</a>`;
    }

    waiting() {
        if (this.failed) return html`<div class="state"><span>${this.t('error')}</span><button class="btn" @click=${() => this.newRound()}>${this.t('retry')}</button></div>`;
        if (!this.verses) return html`<div class="state" role="status"><div class="spinner"></div></div>`;
        return null;
    }
}

export class NextVerse extends GameBase {
    static properties = { surahNum: { state: true }, verses: { state: true }, failed: { state: true }, q: { state: true }, answer: { state: true }, score: { state: true }, asked: { state: true }, streak: { state: true } };

    constructor() {
        super(SURAHS);
        this.score = 0; this.asked = 0; this.streak = 0;
    }

    async newRound() {
        this.answer = null;
        if (!this.verses || this.surahNum === 0 || this.verses[0]?.chapter !== (this.surahNum || this.current)) await this.loadRound();
        if (!this.verses) return;
        const vs = this.verses;
        const i = Math.floor(Math.random() * (vs.length - 1));
        const right = vs[i + 1];
        let others = shuffle(vs.filter((v, k) => k !== i && k !== i + 1 && v.text !== right.text)).slice(0, 3);
        if (others.length < 3) {   // a surah of three verses: take the others from the surah after it
            const more = await loadSurah(Math.min(114, this.current + 1)).catch(() => []);
            others = [...others, ...shuffle(more.filter(v => v.text !== right.text))].slice(0, 3);
        }
        this.q = { verse: vs[i], right, opts: shuffle([right, ...others]) };
    }

    choose(n) { this.verses = null; super.choose(n); }

    pickOpt(o) {
        if (this.answer) return;
        this.answer = o;
        this.asked++;
        if (o === this.q.right) { this.score++; this.streak++; if (this.streak % 10 === 0) logActivity('akmil', 1, { label: { en: 'Complete the verse', ar: 'أكمل الآية', fr: 'Complétez le verset' } }); }
        else this.streak = 0;
    }

    render() {
        const wait = this.waiting();
        const q = this.q;
        return html`<div class="card panel">
            ${this.picker()}
            <div class="line"><span>${this.t('score', { a: this.num(this.score), b: this.num(this.asked) })}</span>${this.streak > 1 ? html`<span class="chip">${icon('local_fire_department')}${this.t('streak', { n: this.num(this.streak) })}</span>` : ''}</div>
            ${wait || !q ? wait : html`
                <div class="q"><div class="ayah" lang="ar">${q.verse.text} ${this.mark(q.verse)}</div>${this.source(q.verse)}</div>
                <p class="note">${this.t('which')}</p>
                <div class="opts">${q.opts.map(o => html`<div class="optw">
                    <button class="opt ayah ${this.answer && o === q.right ? 'right' : ''} ${this.answer === o && o !== q.right ? 'wrong' : ''}"
                        ?disabled=${!!this.answer} @click=${() => this.pickOpt(o)} lang="ar">${o.text}${this.answer ? html` ${this.mark(o)}` : ''}</button>
                    ${this.answer ? this.source(o) : ''}</div>`)}</div>
                ${this.answer ? html`<p class="msg ${this.answer === q.right ? 'ok' : 'no'}">${this.t(this.answer === q.right ? 'right' : 'wrong')}</p>
                    <button class="btn" @click=${() => this.newRound()}>${this.t('next')}</button>` : ''}`}
        </div>`;
    }
}

export class OrderVerses extends GameBase {
    static properties = { surahNum: { state: true }, verses: { state: true }, failed: { state: true }, pool: { state: true }, placed: { state: true }, mistakes: { state: true }, shaking: { state: true } };

    constructor() {
        super(SHORT);
        this.pool = []; this.placed = []; this.mistakes = 0;
    }

    async newRound() {
        await this.loadRound();
        if (!this.verses) return;
        this.placed = []; this.mistakes = 0;
        let pool = shuffle(this.verses);
        if (pool.length > 1 && pool.every((v, k) => v === this.verses[k])) pool = [...pool.slice(1), pool[0]];
        this.pool = pool;
    }

    tap(v) {
        const want = this.verses[this.placed.length];
        if (v.text === want.text) {
            this.placed = [...this.placed, want];
            this.pool = this.pool.filter(x => x !== v);
            if (!this.pool.length) logActivity('rattib', 1, { label: { en: 'Put the verses in order', ar: 'رتّب الآيات', fr: 'Remettez les versets en ordre' } });
        } else {
            this.mistakes++;
            this.shaking = v;
            setTimeout(() => { this.shaking = null; }, 320);
        }
    }

    render() {
        const wait = this.waiting();
        const done = this.verses && !this.pool.length;
        return html`<div class="card panel">
            ${this.picker()}
            ${wait || html`
                <div class="line"><span>${this.nameOf(this.current)}</span><span>${this.t('mistakes', { n: this.num(this.mistakes) })}</span></div>
                ${this.placed.length ? html`<div class="placed">${this.placed.map(v => html`<div class="ayah" lang="ar">${v.text}<span class="n">${this.num(v.verse)}</span></div>`)}</div>` : ''}
                ${done ? html`<p class="msg ok">${this.t('solved', { n: this.num(this.mistakes) })}</p>
                    <button class="btn" @click=${() => this.newRound()}>${icon('shuffle')}${this.t('again')}</button>`
                    : html`<p class="note">${this.t('tapOrder')}</p>
                    <div class="opts">${this.pool.map(v => html`<button class="opt ayah ${this.shaking === v ? 'shake wrong' : ''}" @click=${() => this.tap(v)} lang="ar">${v.text}</button>`)}</div>`}`}
        </div>`;
    }
}

customElements.get('next-verse') || customElements.define('next-verse', NextVerse);
customElements.get('order-verses') || customElements.define('order-verses', OrderVerses);
