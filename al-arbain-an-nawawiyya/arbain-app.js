import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, saveProgress, getQuery } from '../lib/store.js';

// Memorize al-Nawawi's Forty (42 hadiths): the list with each one's state (new, learning, memorized) and the
// progress, then each hadith in Arabic with its translation, and a self-test that hides the text and gives it
// back a few words at a time. The texts come from /api/hadith (ara-, eng-, fra-nawawi); the states stay on the device.

const KEY = 'arbain.state';             // { "1": "learning" | "done" }
const STATES = ['new', 'learning', 'done'];
// A memorized hadith comes back for review 1, 2, 4, 7, 15, then every 30 days; one said with mistakes comes back tomorrow
// (the same schedule as the hifz review). "bb.arbain.review" = { "1": { step, due: 'YYYY-MM-DD', last } }.
const RKEY = 'arbain.review';
const STEPS = [1, 2, 4, 7, 15, 30];
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return dayKey(d); };
const daysTo = k => Math.round((new Date(`${k}T12:00:00`) - new Date(`${dayKey()}T12:00:00`)) / 86400000);

// The text to learn is the first paragraph; what follows («رواه البخاري…») is its source.
const body = t => t.split('\n')[0].trim();
const source = t => t.split('\n').slice(1).join(' ').trim();
// For the list: the Prophet's words ﷺ, after the narrator's chain, without «يقول:» and the like.
const SAW = /صلى الله عليه و ?سلم\s*/g;
const words = t => {
    const b = body(t);
    // The last mention of the Prophet ﷺ in the opening (the narrator's chain), then his words.
    const ms = [...b.slice(0, 260).matchAll(SAW)];
    // No mention in the opening: the words start after the narrator's «قلت:» or «قال:».
    if (!ms.length) { const c = b.slice(0, 200).lastIndexOf(':'); return c > 0 ? b.slice(c + 1).replace(/^[\s"«“]+/, '') : b; }
    const m = ms[ms.length - 1];
    return b.slice(m.index + m[0].length)
        .replace(/^(?:-[^-]*-\s*)?(?:[ء-يً-ْ]+\s*)?:\s*/, '').replace(/^[:"«“\s]+/, '').trim() || b;
};
const short = (t, n = 9) => { const w = words(t).split(/\s+/); return w.slice(0, n).join(' ') + (w.length > n ? '…' : ''); };

export class ArbainApp extends I18nElement {
    static properties = { list: { state: true }, tr: { state: true }, n: { state: true }, test: { state: true }, shown: { state: true }, state: { state: true }, filter: { state: true } };

    static strings = {
        en: { title: 'Memorize the Forty', progress: 'memorized', of: 'of', new: 'New', learning: 'Learning', done: 'Memorized', all: 'All', next: 'Next to learn', test: 'Test myself', read: 'Read', more: 'More words', reveal: 'Show all', again: 'Start again', prev: 'Previous', nextH: 'Next', back: 'All hadiths', loading: 'Loading…', error: 'Could not load the hadiths. Check your connection.', tip: 'One hadith a week: read it each day, then test yourself until you say it without looking.', source: 'Source', mark: 'My progress', allDone: 'You have memorized all forty-two. May Allah accept it.',
            dueN: { one: '1 hadith to review today', other: '{n} hadiths to review today' }, review: 'Review', reviewQ: 'Time to review it: test yourself, then say how it went.', good: 'I said it well', weak: 'I stumbled', inN: { one: 'Next review tomorrow', other: 'Next review in {n} days' }, reviewTip: 'A memorized hadith comes back after 1, 2, 4, 7, 15, then 30 days; one you stumble on comes back tomorrow.' },
        ar: { title: 'حفظ الأربعين النووية', progress: 'محفوظ', of: 'من', new: 'جديد', learning: 'أحفظه', done: 'حفظته', all: 'الكل', next: 'التالي للحفظ', test: 'اختبر نفسك', read: 'القراءة', more: 'كلمات أخرى', reveal: 'أظهر الكل', again: 'من جديد', prev: 'السابق', nextH: 'التالي', back: 'كل الأحاديث', loading: 'جارٍ التحميل…', error: 'تعذّر تحميل الأحاديث. تحقق من الاتصال.', tip: 'حديث كل أسبوع: اقرأه كل يوم، ثم اختبر نفسك حتى تقوله دون أن تنظر.', source: 'المصدر', mark: 'تقدّمي', allDone: 'حفظت الأحاديث الاثنين والأربعين كلها، تقبّل الله منك.',
            dueN: { one: 'حديث واحد للمراجعة اليوم', two: 'حديثان للمراجعة اليوم', few: '{n} أحاديث للمراجعة اليوم', many: '{n} حديثًا للمراجعة اليوم' }, review: 'راجِع', reviewQ: 'حان وقت مراجعته: اختبر نفسك، ثم قل كيف كان.', good: 'قلته متقنًا', weak: 'تعثّرت', inN: { one: 'المراجعة القادمة غدًا', two: 'المراجعة القادمة بعد يومين', few: 'المراجعة القادمة بعد {n} أيام', many: 'المراجعة القادمة بعد {n} يومًا' }, reviewTip: 'يعود الحديث المحفوظ للمراجعة بعد يوم، ثم يومين، ثم ٤ و٧ و١٥، ثم كل ٣٠ يومًا؛ وما تعثّرت فيه يعود غدًا.' },
        fr: { title: 'Mémoriser les Quarante', progress: 'mémorisés', of: 'sur', new: 'Nouveau', learning: 'En cours', done: 'Mémorisé', all: 'Tous', next: 'Le prochain à apprendre', test: 'Me tester', read: 'Lire', more: 'Plus de mots', reveal: 'Tout afficher', again: 'Recommencer', prev: 'Précédent', nextH: 'Suivant', back: 'Tous les hadiths', loading: 'Chargement…', error: 'Impossible de charger les hadiths. Vérifie ta connexion.', tip: 'Un hadith par semaine : lis-le chaque jour, puis teste-toi jusqu’à le dire sans regarder.', source: 'Source', mark: 'Mes progrès', allDone: 'Tu as mémorisé les quarante-deux. Qu’Allah l’accepte.',
            dueN: { one: '1 hadith à réviser aujourd’hui', other: '{n} hadiths à réviser aujourd’hui' }, review: 'Réviser', reviewQ: 'C’est le moment de le réviser : teste-toi, puis dis comment ça s’est passé.', good: 'Je l’ai bien dit', weak: 'J’ai hésité', inN: { one: 'Prochaine révision demain', other: 'Prochaine révision dans {n} jours' }, reviewTip: 'Un hadith mémorisé revient après 1, 2, 4, 7, 15, puis 30 jours ; celui où tu hésites revient demain.' }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #5f7a3a; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        .card { padding: 14px 16px; display: grid; gap: 10px; }
        .head { display: grid; gap: 8px; }
        .head b { font-size: 1.6rem; color: var(--c); }
        .bar { height: 8px; border-radius: 999px; background: var(--bb-surface-2); overflow: hidden; }
        .bar i { display: block; height: 100%; background: var(--c); transition: width .3s; }
        .muted { color: var(--bb-muted); font-size: .88rem; line-height: 1.7; margin: 0; }
        .filters { display: flex; flex-wrap: wrap; gap: 6px; }
        ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        li a { display: grid; grid-template-columns: 36px 1fr auto; gap: 10px; align-items: center; padding: 10px 12px; border-radius: var(--bb-radius); background: var(--bb-surface); color: inherit; text-decoration: none; }
        li a:hover { background: color-mix(in srgb, var(--c) 10%, var(--bb-surface)); }
        .num { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; background: color-mix(in srgb, var(--c) 14%, transparent); color: var(--c); font-size: .85rem; }
        .ar { font-family: var(--bb-font-quran, inherit); direction: rtl; text-align: right; }
        li .ar { font-size: 1rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .tag { font-size: .72rem; padding: 2px 8px; border-radius: 999px; background: var(--bb-surface-2); color: var(--bb-muted); white-space: nowrap; }
        .tag.learning { background: color-mix(in srgb, #c08a2a 18%, transparent); color: #9a6a12; }
        .tag.due { background: color-mix(in srgb, #b4532a 16%, transparent); color: #9a4220; }
        .review { display: grid; gap: 8px; padding: 12px; border-radius: var(--bb-radius); background: color-mix(in srgb, var(--c) 10%, transparent); }
        .tag.done { background: color-mix(in srgb, var(--c) 18%, transparent); color: var(--c); }
        .text.ar { font-size: 1.35rem; line-height: 2.2; }
        .text .chain { color: var(--bb-muted); }
        .text .hid { color: transparent; background: var(--bb-surface-2); border-radius: 6px; -webkit-user-select: none; user-select: none; }
        .tr { line-height: 1.8; margin: 0; }
        .row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .row.spread { justify-content: space-between; }
        cite { font-style: normal; color: var(--bb-muted); font-size: .85rem; }
    `];

    constructor() {
        super();
        this.list = null; this.tr = null; this.test = false; this.shown = 0;
        this.state = store.get(KEY, {});
        this.rev = store.get(RKEY, {});
        // Memorized before the schedule existed: they join it, the first review tomorrow.
        const missing = Object.keys(this.state).filter(k => this.state[k] === 'done' && !this.rev[k]);
        if (missing.length) this.saveRev({ ...this.rev, ...Object.fromEntries(missing.map(k => [k, { step: 0, due: addDays(1), last: dayKey() }])) });
        this.filter = 'all';
        const n = Number(getQuery('h'));
        this.n = n >= 1 && n <= 42 ? n : 0;
        this._pop = () => { const v = Number(getQuery('h')); this.n = v >= 1 && v <= 42 ? v : 0; this.test = false; };
    }

    connectedCallback() {
        super.connectedCallback();
        saveProgress('arbain', { ar: 'حفظ الأربعين النووية', en: 'Memorize the Forty', fr: 'Mémoriser les Quarante' });
        addEventListener('popstate', this._pop);
        this.load();
    }

    disconnectedCallback() { removeEventListener('popstate', this._pop); super.disconnectedCallback(); }

    async load() {
        const get = async e => (await (await fetch(`/api/hadith/editions/${e}-nawawi.json`)).json()).hadiths;
        try {
            this.list = await get('ara');
            this._trLang = this.lang;
            if (this.lang !== 'ar') this.tr = await get(this.lang === 'fr' ? 'fra' : 'eng');
        } catch { this.list = []; }
    }

    updated() {
        // The interface language changed: fetch the matching translation.
        if (this.list?.length && this._trLang !== this.lang) {
            this._trLang = this.lang; this.tr = null;
            if (this.lang !== 'ar') fetch(`/api/hadith/editions/${this.lang === 'fr' ? 'fra' : 'eng'}-nawawi.json`).then(r => r.json()).then(d => (this.tr = d.hadiths), () => {});
        }
    }

    go(n) {
        this.test = false; this.shown = 0;
        const q = new URLSearchParams(location.search);
        if (n) q.set('h', n); else q.delete('h');
        const url = location.pathname + (q.toString() ? `?${q}` : '');
        if (n && this.n !== n && !getQuery('h')) history.pushState(null, '', url); else history.replaceState(null, '', url);
        this.n = n;
        scrollTo(0, 0);
    }

    setState(n, s) {
        const all = { ...this.state };
        if (s === 'new') delete all[n]; else all[n] = s;
        this.state = all; store.set(KEY, all);
        // Memorized: it enters the review schedule (first review tomorrow); otherwise it leaves it.
        const rev = { ...this.rev };
        if (s === 'done') rev[n] ||= { step: 0, due: addDays(1), last: dayKey() }; else delete rev[n];
        this.saveRev(rev);
    }

    saveRev(rev) { this.rev = rev; store.set(RKEY, rev); }

    reviewed(n, good) {
        const cur = this.rev[n] || { step: 0 }, step = good ? Math.min(STEPS.length - 1, cur.step + 1) : 0;
        this.saveRev({ ...this.rev, [n]: { step, due: addDays(good ? STEPS[step] : 1), last: dayKey() } });
        this.test = false;
    }

    /** The memorized hadiths whose review is due, in order. */
    get dueList() {
        return Object.keys(this.rev).map(Number).filter(n => this.state[n] === 'done' && daysTo(this.rev[n].due) <= 0).sort((a, b) => a - b);
    }

    get doneCount() { return Object.values(this.state).filter(s => s === 'done').length; }
    get nextToLearn() {
        const learning = Object.keys(this.state).filter(k => this.state[k] === 'learning').map(Number).sort((a, b) => a - b)[0];
        if (learning) return learning;
        for (let i = 1; i <= 42; i++) if (!this.state[i]) return i;
        return 0;
    }

    renderList() {
        const done = this.doneCount, nx = this.nextToLearn, due = this.dueList;
        const items = this.list.filter(h => this.filter === 'all' || (this.state[h.hadithnumber] || 'new') === this.filter);
        return html`
            <section class="card head">
                <b>${this.digitsIn(String(done))} <small class="muted">${this.t('of')} ${this.digitsIn('42')} ${this.t('progress')}</small></b>
                <div class="bar"><i style="width:${done / 42 * 100}%"></i></div>
                <p class="muted">${done === 42 ? this.t('allDone') : this.t('tip')}</p>
                ${nx || due.length ? html`<div class="row">
                    ${due.length ? html`<button class="btn" @click=${() => this.go(due[0])}>${icon('replay')}${this.tn('dueN', due.length)}</button>` : ''}
                    ${nx ? html`<button class=${due.length ? 'btn ghost' : 'btn'} @click=${() => this.go(nx)}>${icon('school')}${this.t('next')} · ${this.digitsIn(String(nx))}</button>` : ''}
                </div>` : ''}
                ${done ? html`<p class="muted">${this.t('reviewTip')}</p>` : ''}
            </section>
            <div class="filters seg" role="group">
                ${['all', ...STATES].map(f => html`<button aria-pressed=${this.filter === f} @click=${() => (this.filter = f)}><span>${this.t(f)}</span></button>`)}
            </div>
            <ol>
                ${items.map(h => {
                    const s = this.state[h.hadithnumber] || 'new';
                    return html`<li><a href="?h=${h.hadithnumber}" @click=${e => { e.preventDefault(); this.go(h.hadithnumber); }}>
                        <span class="num">${this.digitsIn(String(h.hadithnumber))}</span>
                        <span class="ar" lang="ar">${short(h.text)}</span>
                        ${due.includes(h.hadithnumber) ? html`<span class="tag due">${this.t('review')}</span>` : html`<span class="tag ${s}">${this.t(s)}</span>`}
                    </a></li>`;
                })}
            </ol>`;
    }

    renderOne() {
        const h = this.list.find(x => x.hadithnumber === this.n);
        if (!h) return '';
        const tr = this.tr?.find(x => x.hadithnumber === this.n);
        const s = this.state[this.n] || 'new';
        const main = body(h.text), src = source(h.text);
        // The test hides the Prophet's words ﷺ only; the narrator's chain before them stays in view.
        const said = words(h.text), at = Math.max(0, main.indexOf(said.slice(0, 24)));
        const chain = main.slice(0, at), all = main.slice(at).split(/\s+/).filter(Boolean);
        const text = this.test
            ? html`<span class="chain">${chain}</span>${all.map((w, i) => html`<span class=${i < this.shown ? '' : 'hid'}>${w}</span> `)}`
            : main;
        return html`
            <div class="row spread">
                <button class="btn ghost" @click=${() => this.go(0)}>${icon('list')}${this.t('back')}</button>
                <span class="num">${this.digitsIn(String(this.n))}</span>
            </div>
            <section class="card">
                <div class="seg" role="group">
                    <button aria-pressed=${!this.test} @click=${() => (this.test = false)}>${icon('menu_book')}<span>${this.t('read')}</span></button>
                    <button aria-pressed=${this.test} @click=${() => { this.test = true; this.shown = 3; if (s === 'new') this.setState(this.n, 'learning'); }}>${icon('quiz')}<span>${this.t('test')}</span></button>
                </div>
                <p class="text ar" lang="ar" dir="rtl">${text}</p>
                ${this.test ? html`<div class="row">
                    <button class="btn" ?disabled=${this.shown >= all.length} @click=${() => (this.shown = Math.min(all.length, this.shown + 4))}>${icon('visibility')}${this.t('more')}</button>
                    <button class="btn ghost" @click=${() => (this.shown = all.length)}>${this.t('reveal')}</button>
                    <button class="btn ghost" @click=${() => (this.shown = 3)}>${icon('replay')}${this.t('again')}</button>
                </div>` : ''}
                ${src ? html`<p class="muted ar" lang="ar" dir="rtl">${src}</p>` : ''}
                ${!this.test && tr ? html`<p class="tr">${tr.text}</p>` : ''}
                <cite><a href="/al-hadith-an-nabawi/?c=nawawi&h=${this.n}">${this.lang === 'ar' ? 'الأربعون النووية' : this.lang === 'fr' ? 'Les Quarante d’an-Nawawi' : 'al-Nawawi’s Forty'} ${this.digitsIn(String(this.n))}</a></cite>
            </section>
            ${s === 'done' && this.rev[this.n] ? (daysTo(this.rev[this.n].due) <= 0 ? html`<section class="review" role="status">
                <b>${this.t('reviewQ')}</b>
                <div class="row">
                    <button class="btn" @click=${() => this.reviewed(this.n, true)}>${icon('check')}${this.t('good')}</button>
                    <button class="btn ghost" @click=${() => this.reviewed(this.n, false)}>${icon('replay')}${this.t('weak')}</button>
                </div>
            </section>` : html`<p class="muted">${icon('event')} ${this.tn('inN', daysTo(this.rev[this.n].due))}</p>`) : ''}
            <section class="card">
                <b>${this.t('mark')}</b>
                <div class="seg" role="group">
                    ${STATES.map(x => html`<button aria-pressed=${s === x} @click=${() => this.setState(this.n, x)}><span>${this.t(x)}</span></button>`)}
                </div>
            </section>
            <div class="row spread">
                <button class="btn ghost" ?disabled=${this.n <= 1} @click=${() => this.go(this.n - 1)}>${icon(document.documentElement.dir === 'rtl' ? 'chevron_right' : 'chevron_left')}${this.t('prev')}</button>
                <button class="btn ghost" ?disabled=${this.n >= 42} @click=${() => this.go(this.n + 1)}>${this.t('nextH')}${icon(document.documentElement.dir === 'rtl' ? 'chevron_left' : 'chevron_right')}</button>
            </div>`;
    }

    render() {
        return html`
            <bb-app-bar app="arbain"></bb-app-bar>
            <main>
                ${!this.list ? html`<p class="muted">${this.t('loading')}</p>`
                    : !this.list.length ? html`<p class="muted">${this.t('error')}</p>`
                    : this.n ? this.renderOne() : this.renderList()}
            </main>`;
    }
}

customElements.get('arbain-app') || customElements.define('arbain-app', ArbainApp);
