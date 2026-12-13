import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { shareContent } from '../lib/share.js';
import { BRAND } from '../lib/brand.js';
import '../lib/verse-modal.js';
import { ayahsIn, quranText, verseStyles } from '../lib/verse-links.js';

const ROUND = 10;
const SECONDS = 20;

const BOOKS = {
    bukhari: { ar: 'صحيح البخاري', en: 'Sahih al-Bukhari', fr: 'Sahih al-Boukhari' },
    muslim: { ar: 'صحيح مسلم', en: 'Sahih Muslim', fr: 'Sahih Mouslim' },
    tirmidhi: { ar: 'جامع الترمذي', en: 'Jami al-Tirmidhi', fr: 'Jami at-Tirmidhi' },
    abudawud: { ar: 'سنن أبي داود', en: 'Sunan Abi Dawud', fr: 'Sunan Abi Dawoud' },
    usul: { ar: 'الأصول الثلاثة، محمد بن عبد الوهاب', en: 'The Three Principles, Muhammad ibn Abd al-Wahhab', fr: 'Les trois fondements, Mohammed ibn Abd al-Wahhab' },
    seerah: { ar: 'سيرة ابن هشام', en: 'Ibn Hisham, al-Sira', fr: 'Ibn Hicham, as-Sira' },
    mushaf: { ar: 'المصحف', en: 'The mushaf', fr: 'Le mouchaf' },
    history: { ar: 'كتب التاريخ الإسلامي', en: 'Books of Islamic history', fr: 'Les livres d’histoire islamique' },
    fiqh: { ar: 'كتب الفقه', en: 'Books of fiqh', fr: 'Les livres de fiqh' }
};

const shuffle = list => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
};

export class QuizApp extends I18nElement {
    static properties = {
        data: { state: true },
        error: { state: true },
        imported: { state: true },
        section: { state: true },
        part: { state: true },
        round: { state: true },
        step: { state: true },
        chosen: { state: true },
        left: { state: true }
    };

    static strings = {
        en: {
            pick: 'Choose a section', questions: '{n} questions', best: 'Best: {n}/{t}', question: 'Question {a} of {b}',
            next: 'Next', finish: 'See my score', again: 'Play again', sections: 'Sections', score: 'Your score',
            timeUp: 'Time is up', source: 'Source', review: 'Your answers', quran: 'Quran {r}',
            shareText: `I scored {n}/{t} in “{s}” in ${BRAND.en}’s Test your knowledge`,
            by: 'Prepared by {name}', quizzes: '{n} quizzes'
        },
        ar: {
            pick: 'اختر قسماً', questions: { one: 'سؤال واحد', two: 'سؤالان', few: '{n} أسئلة', many: '{n} سؤالاً' }, best: 'أفضل نتيجة: {n}/{t}', question: 'السؤال {a} من {b}',
            next: 'التالي', finish: 'عرض النتيجة', again: 'العب مجدداً', sections: 'الأقسام', score: 'نتيجتك',
            timeUp: 'انتهى الوقت', source: 'المصدر', review: 'إجاباتك', quran: 'القرآن {r}',
            shareText: `حصلت على {n}/{t} في «{s}» في «اختبر معلوماتك» على ${BRAND.ar}`,
            by: 'إعداد: {name}', quizzes: { one: 'اختبار واحد', two: 'اختباران', few: '{n} اختبارات', many: '{n} اختباراً' }
        },
        fr: {
            pick: 'Choisissez une section', questions: '{n} questions', best: 'Record : {n}/{t}', question: 'Question {a} sur {b}',
            next: 'Suivant', finish: 'Voir mon score', again: 'Rejouer', sections: 'Sections', score: 'Votre score',
            timeUp: 'Temps écoulé', source: 'Source', review: 'Vos réponses', quran: 'Coran {r}',
            shareText: `J’ai obtenu {n}/{t} à « {s} » à « Testez vos connaissances » sur ${BRAND.fr}`,
            by: 'Préparé par {name}', quizzes: '{n} quiz'
        }
    };

    static styles = [base, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: var(--bb-danger); }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; gap: 14px; }
        .sections { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; }
        .sections button { display: flex; gap: 12px; align-items: center; padding: 16px; text-align: start; color: inherit; }
        .sections button:hover { border-color: var(--c); }
        .sections .icon { color: var(--ct); font-size: 28px; }
        .sections span.txt { display: flex; flex-direction: column; }
        small, .muted { color: var(--bb-muted); }
        .bar { height: 6px; border-radius: 3px; background: var(--bb-surface-2); overflow: hidden; }
        .bar i { display: block; height: 100%; background: var(--c); transition: width 1s linear; }
        .head { display: flex; justify-content: space-between; align-items: center; font-size: .9rem; color: var(--bb-muted); }
        .q { padding: 20px; font-size: 1.2rem; font-weight: 600; line-height: 1.6; white-space: pre-line; }
        .opts { display: grid; gap: 8px; }
        .opt { padding: 14px 16px; text-align: start; color: inherit; font-size: 1rem; line-height: 1.5; }
        .opt:not(:disabled):hover { border-color: var(--c); }
        .opt.right { border-color: var(--bb-success); background: color-mix(in srgb, var(--bb-success) 14%, var(--bb-elevated)); }
        .opt.wrong { border-color: var(--bb-danger); background: color-mix(in srgb, var(--bb-danger) 14%, var(--bb-elevated)); }
        .src { font-size: .88rem; color: var(--bb-muted); }
        .src a { color: var(--bb-primary); }
        .actions { display: flex; gap: 8px; flex-wrap: wrap; }
        .score { padding: 24px; text-align: center; display: grid; gap: 6px; }
        .score strong { font-size: 2.6rem; color: var(--ct); }
        .review { list-style: none; display: grid; gap: 8px; }
        .review li { padding: 12px 14px; display: flex; gap: 10px; }
        .review .ok { color: var(--bb-success); }
        .review .ko { color: var(--bb-danger); }
        .review span.txt { display: flex; flex-direction: column; gap: 2px; }
        h3 small { display: block; font-weight: 500; font-size: .82rem; margin-top: 2px; }
        .parts { list-style: none; display: grid; gap: 8px; }
        .parts button { width: 100%; display: flex; gap: 12px; align-items: center; padding: 12px 14px; text-align: start; color: inherit; }
        .parts button:hover { border-color: var(--c); }
        .parts .num { min-width: 2em; font-weight: 700; color: var(--ct); text-align: center; }
        .parts span.txt { flex: 1; display: flex; flex-direction: column; }
        h4 { font-size: .9rem; color: var(--bb-muted); margin-top: 8px; }
    `];

    constructor() {
        super();
        this.quran = quranText(this);
        this.data = null;
        this.imported = [];
        this.error = false;
        this.section = null;
        this.part = null;
        this.round = null;
        this.step = 0;
        this.chosen = null;
        this.left = SECONDS;
    }

    connectedCallback() {
        super.connectedCallback();
        this.load();
        this._timer = setInterval(() => this.tick(), 1000);
    }

    disconnectedCallback() {
        clearInterval(this._timer);
        super.disconnectedCallback();
    }

    async load() {
        this.error = false;
        try {
            // The quizzer.one sets are a bonus: the quiz still works without them.
            const [own, imported] = await Promise.all([
                fetchJson('/api/quiz/quiz.json'),
                fetchJson('/api/quiz/quizzer.json').catch(err => (console.error('Failed to load quizzer.one sets:', err), []))
            ]);
            this.data = own;
            this.imported = imported;
            const s = [...own, ...imported].find(x => x.id === getQuery('s'));
            const p = parseInt(getQuery('p'), 10) - 1;
            if (s?.parts?.[p]) this.play(s, p);
            else if (s) this.choose(s);
        } catch (err) {
            console.error('Failed to load the quiz:', err);
            this.error = true;
        }
    }

    text(v) {
        return typeof v === 'string' ? this.digitsIn(v) : pick(v, this.lang);
    }

    /** Own sections are a round of random questions; an imported set first lists its quizzes. */
    choose(s) {
        if (!s.parts) return this.start(s);
        if (s.parts.length === 1) return this.play(s, 0);
        this.section = s;
        this.part = null;
        this.round = null;
        setQuery({ s: s.id, p: null });
    }

    begin(s, items, part = null) {
        this.section = s;
        this.part = part;
        this.round = items.map(q => ({ q, opts: shuffle([q.a, ...q.w]), answer: null }));
        this.step = 0;
        this.chosen = null;
        this.left = SECONDS;
        setQuery({ s: s.id, p: part === null ? null : part + 1 });
        saveProgress('quiz', part === null ? s.name : `${pick(s.name, this.lang)} · ${s.parts[part].title}`);
    }

    start(s) {
        this.begin(s, shuffle(s.items).slice(0, ROUND));
    }

    // Imported quizzes keep their questions in order, as on quizzer.one.
    play(s, part) {
        this.begin(s, s.parts[part].items, part);
    }

    again() {
        if (this.part === null) this.start(this.section);
        else this.play(this.section, this.part);
    }

    home() {
        this.section = null;
        this.part = null;
        this.round = null;
        setQuery({ s: null, p: null });
    }

    back() {
        if (this.section?.parts?.length > 1) this.choose(this.section);
        else this.home();
    }

    get timed() {
        return !this.section?.parts;
    }

    bestKey(s, part) {
        return part === null || part === undefined ? `quiz.best.${s.id}` : `quiz.best.${s.id}.${part + 1}`;
    }

    get current() {
        return this.round?.[this.step];
    }

    get done() {
        return this.round && this.step >= this.round.length;
    }

    tick() {
        if (!this.timed || !this.current || this.chosen !== null || document.hidden) return;
        this.left -= 1;
        if (this.left <= 0) this.answer(-1);
    }

    answer(i) {
        if (this.chosen !== null) return;
        this.chosen = i;
        this.current.answer = i;
    }

    next() {
        this.step += 1;
        this.chosen = null;
        this.left = SECONDS;
        if (this.done) {
            const key = this.bestKey(this.section, this.part);
            store.set(key, Math.max(store.get(key, 0), this.points));
        }
    }

    get points() {
        return this.round.filter(r => r.answer >= 0 && r.opts[r.answer] === r.q.a).length;
    }

    renderRef(ref) {
        const [kind, a, b] = ref.split(':');
        if (kind === 'q') {
            // The verse opens over the quiz (the link still works without the modal).
            return html`<a href="/al-quran-al-karim/?chapter=${a}&verse=${b}" @click=${e => {
                e.preventDefault();
                this.renderRoot.querySelector('bb-verse-modal').open(Number(a), Number(b));
            }}>${this.t('quran', { r: this.digitsIn(`${a}:${b}`) })}</a>`;
        }
        const book = pick(BOOKS[kind], this.lang);
        return a ? `${book} ${this.num(Number(a))}` : book;
    }

    /** Who prepared an imported set, with a link back to it on quizzer.one. */
    renderCredit(s) {
        return html`${this.t('by', { name: '' })}<a href=${s.by.url} target="_blank" rel="noopener">${s.by.name}</a>
            · <a href=${s.source} target="_blank" rel="noopener">quizzer.one</a>`;
    }

    renderCard(s, onClick) {
        const best = s.parts ? null : store.get(this.bestKey(s), null);
        const count = !s.parts
            ? this.tn('questions', s.items.length)
            : s.parts.length > 1
                ? this.tn('quizzes', s.parts.length)
                : this.tn('questions', s.parts[0].items.length);
        return html`
            <button class="card" @click=${onClick}>
                ${icon(s.icon)}
                <span class="txt">
                    <strong dir="auto">${pick(s.name, this.lang)}</strong>
                    <small>${count}</small>
                    ${s.by ? html`<small>${this.t('by', { name: s.by.name })}</small>` : ''}
                    ${best !== null ? html`<small>${this.t('best', { n: this.num(best), t: this.num(ROUND) })}</small>` : ''}
                </span>
            </button>`;
    }

    renderHome() {
        return html`
            <h3>${this.t('pick')}</h3>
            <div class="sections">
                ${this.data.map(s => this.renderCard(s, () => this.start(s)))}
                ${this.imported.map(s => this.renderCard(s, () => this.choose(s)))}
            </div>`;
    }

    renderParts() {
        const s = this.section;
        let group = null;
        return html`
            <h3 dir="auto">${pick(s.name, this.lang)}<small>${this.renderCredit(s)}</small></h3>
            <ul class="parts">
                ${s.parts.map((p, i) => {
                    const heading = p.group && p.group !== group ? html`<li><h4 dir="auto">${p.group}</h4></li>` : '';
                    group = p.group;
                    const best = store.get(this.bestKey(s, i), null);
                    return html`${heading}
                        <li><button class="card" @click=${() => this.play(s, i)}>
                            <span class="num">${this.num(i + 1)}</span>
                            <span class="txt">
                                <strong dir="auto">${p.title}</strong>
                                ${p.sub ? html`<small dir="auto">${p.sub}</small>` : ''}
                                <small>${this.tn('questions', p.items.length)}${best !== null
                                    ? html` · ${this.t('best', { n: this.num(best), t: this.num(p.items.length) })}` : ''}</small>
                            </span>
                        </button></li>`;
                })}
            </ul>
            <div class="actions"><button class="btn ghost" @click=${this.home}>${this.t('sections')}</button></div>`;
    }

    renderQuestion() {
        const r = this.current;
        const answered = this.chosen !== null;
        // Timed rounds show the time left; imported quizzes show how far along they are.
        const bar = this.timed ? this.left / SECONDS : (this.step + (answered ? 1 : 0)) / this.round.length;
        return html`
            <div class="head">
                <span>${this.t('question', { a: this.num(this.step + 1), b: this.num(this.round.length) })}</span>
                ${this.timed ? html`<span>${answered && this.chosen < 0 ? this.t('timeUp') : html`${icon('timer')} ${this.num(this.left)}`}</span>` : ''}
            </div>
            <div class="bar"><i style="width:${bar * 100}%"></i></div>
            <div class="card q" dir="auto">${this.quran(this.text(r.q.q))}</div>
            <div class="opts">
                ${r.opts.map((o, i) => {
                    const cls = !answered ? '' : o === r.q.a ? 'right' : i === this.chosen ? 'wrong' : '';
                    return html`<button class="card opt ${cls}" dir="auto" ?disabled=${answered} @click=${() => this.answer(i)}>${ayahsIn(this.text(o))}</button>`;
                })}
            </div>
            ${answered ? html`
                ${r.q.ref ? html`<p class="src">${this.t('source')}: ${this.renderRef(r.q.ref)}</p>` : ''}
                <div class="actions">
                    <button class="btn" @click=${this.next}>${this.step + 1 < this.round.length ? this.t('next') : this.t('finish')}</button>
                </div>` : ''}`;
    }

    renderScore() {
        const s = this.section;
        const name = this.part === null ? pick(s.name, this.lang) : `${pick(s.name, this.lang)} · ${s.parts[this.part].title}`;
        const n = this.points, t = this.round.length;
        return html`
            <section class="card score">
                <small dir="auto">${this.t('score')} · ${name}</small>
                <strong>${this.num(n)} / ${this.num(t)}</strong>
                <div class="actions" style="justify-content:center">
                    <button class="btn" @click=${this.again}>${icon('replay')} ${this.t('again')}</button>
                    <button class="btn ghost" @click=${this.back}>${this.t('sections')}</button>
                    <button class="btn ghost" @click=${() => shareContent({ text: this.t('shareText', { n, t, s: name }) })}>${icon('share')}</button>
                </div>
            </section>
            <h3>${this.t('review')}</h3>
            <ul class="review">
                ${this.round.map(r => {
                    const ok = r.answer >= 0 && r.opts[r.answer] === r.q.a;
                    return html`
                        <li class="card">
                            <span class=${ok ? 'ok' : 'ko'}>${icon(ok ? 'check_circle' : 'cancel')}</span>
                            <span class="txt" dir="auto">
                                <strong>${this.quran(this.text(r.q.q))}</strong>
                                <span>${ayahsIn(this.text(r.q.a))}</span>
                                ${r.q.ref ? html`<small class="src">${this.renderRef(r.q.ref)}</small>` : ''}
                            </span>
                        </li>`;
                })}
            </ul>`;
    }

    render() {
        return html`
            <bb-app-bar app="quiz" subheading=${this.section ? pick(this.section.name, this.lang) : ''}
                        home-link=${this.round && this.section.parts ? `./?s=${this.section.id}` : this.section ? './' : '/'}></bb-app-bar>
            ${this.error
                ? errorView(this.t.bind(this), () => this.load())
                : !this.data
                    ? loadingView(this.t.bind(this))
                    : html`<main>${this.round
                        ? (this.done ? this.renderScore() : this.renderQuestion())
                        : this.section ? this.renderParts() : this.renderHome()}</main>`}
            <bb-verse-modal></bb-verse-modal>
        `;
    }
}

customElements.get('quiz-app') || customElements.define('quiz-app', QuizApp);
