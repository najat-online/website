import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { richText, loadSurahs, verseStyles } from '../lib/verse-links.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import '../lib/verse-modal.js';
import '../lib/verse-quote.js';
import { STEPS } from './discover-content.js';

// Discover Islam: a calm path of eleven questions for someone who is not Muslim, one question per
// screen, each answered in a few lines with its verses. ?q=<id> keeps the question; the last one
// read is remembered so the reader can continue. Any question can be shared with a friend.
export class DiscoverApp extends I18nElement {
    static properties = { step: { state: true } };

    static strings = {
        en: {
            title: 'Discover Islam', lead: 'Eleven questions, one at a time. Read at your own pace.',
            begin: 'Begin', resume: 'Continue: {q}', of: 'Question {n} of {total}', next: 'Next', prev: 'Previous',
            restart: 'Back to the questions', forFriend: 'Know someone curious about Islam? Share a question with them.',
            shareAll: 'Share this path', testimony: 'The testimony of faith', meaning: 'Meaning', after: 'Then',
            discover: 'Discover Islam — eleven simple questions'
        },
        ar: {
            title: 'تعرّف على الإسلام', lead: 'أحد عشر سؤالاً، سؤالاً بعد سؤال. اقرأ على مهل.',
            begin: 'ابدأ', resume: 'تابع: {q}', of: 'السؤال {n} من {total}', next: 'التالي', prev: 'السابق',
            restart: 'العودة إلى الأسئلة', forFriend: 'تعرف من يسأل عن الإسلام؟ شارك معه سؤالاً.',
            shareAll: 'شارك هذا الطريق', testimony: 'الشهادتان', meaning: 'المعنى', after: 'ثم',
            discover: 'تعرّف على الإسلام — أحد عشر سؤالاً بسيطاً'
        },
        fr: {
            title: 'Découvrir l’islam', lead: 'Onze questions, une à la fois. Lisez à votre rythme.',
            begin: 'Commencer', resume: 'Continuer : {q}', of: 'Question {n} sur {total}', next: 'Suivante', prev: 'Précédente',
            restart: 'Retour aux questions', forFriend: 'Vous connaissez quelqu’un de curieux de l’islam ? Partagez-lui une question.',
            shareAll: 'Partager ce parcours', testimony: 'L’attestation de foi', meaning: 'Sens', after: 'Ensuite',
            discover: 'Découvrir l’islam — onze questions simples'
        }
    };

    static styles = [base, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #3e6fa8;
            background: radial-gradient(120% 60% at 50% 0%, color-mix(in srgb, var(--c) 14%, transparent), transparent 70%); }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }

        .hero { text-align: center; display: grid; gap: 12px; justify-items: center; padding: 28px 8px 8px; }
        .hero .mark { width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center; color: #fff;
            background: linear-gradient(135deg, var(--c), color-mix(in srgb, var(--c) 55%, #1aa38a)); box-shadow: var(--bb-shadow); }
        .hero .mark .icon { font-size: 32px; }
        .hero h1 { font-size: var(--bb-h1, 1.9rem); line-height: 1.2; }
        .hero p { color: var(--bb-muted); line-height: 1.7; max-width: 32em; }
        .hero .btn { min-width: 200px; justify-content: center; }

        .path { list-style: none; position: relative; display: grid; gap: 4px; padding-inline-start: 0; }
        .path::before { content: ''; position: absolute; inset-block: 22px; inset-inline-start: 21px; width: 2px;
            background: linear-gradient(var(--c), color-mix(in srgb, var(--c) 20%, transparent)); }
        .path a { position: relative; display: flex; align-items: center; gap: 14px; padding: 8px 10px 8px 0; color: inherit; text-decoration: none; border-radius: var(--bb-radius); }
        :host([dir=rtl]) .path a { padding: 8px 0 8px 10px; }
        .path a:hover { background: var(--bb-surface); }
        .dot { width: 44px; height: 44px; flex: none; border-radius: 50%; display: grid; place-items: center; font-weight: 700;
            background: var(--bb-elevated); border: 2px solid var(--c); color: var(--ct); font-variant-numeric: tabular-nums; z-index: 1; }
        .path a.read .dot { background: var(--c); color: #fff; }
        .path .label { flex: 1; font-weight: 600; line-height: 1.5; }
        .path a .icon { color: var(--bb-muted); }
        .friend { display: flex; align-items: center; gap: 12px; padding: 14px 16px; color: var(--bb-muted); line-height: 1.6; }
        .friend .btn { flex: none; }

        .progress { display: grid; grid-auto-flow: column; gap: 4px; }
        .progress i { height: 4px; border-radius: 2px; background: var(--bb-border); }
        .progress i.on { background: var(--c); }
        .step-no { color: var(--bb-muted); font-size: .9rem; text-align: center; }
        .question { display: grid; justify-items: center; gap: 14px; text-align: center; padding: 6px 0 4px; }
        .question .mark { width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center;
            color: var(--ct); background: color-mix(in srgb, var(--c) 14%, transparent); }
        .question .mark .icon { font-size: 28px; }
        .question h1 { font-size: var(--bb-h1-sm, 1.5rem); line-height: 1.3; }
        .answer { display: grid; gap: 14px; }
        .answer p { font-size: 1.08rem; line-height: 1.95; }
        .hadith { margin: 0; padding: 12px 16px; border-inline-start: 4px solid var(--c); border-radius: var(--bb-radius-sm);
            background: color-mix(in srgb, var(--c) 8%, transparent); display: grid; gap: 6px; line-height: 1.9; }
        .hadith cite { font-style: normal; font-size: .85rem; color: var(--bb-muted); }
        .shahada { padding: 24px 18px; text-align: center; display: grid; gap: 12px; border: 1px solid color-mix(in srgb, var(--c) 40%, transparent);
            background: linear-gradient(180deg, color-mix(in srgb, var(--c) 10%, var(--bb-surface)), var(--bb-surface)); }
        .shahada small { color: var(--bb-muted); font-weight: 600; letter-spacing: .02em; }
        .shahada .ar { font-family: var(--bb-font-quran); font-size: clamp(1.5rem, 6vw, 2rem); line-height: 2; direction: rtl; }
        .shahada .latin { font-style: italic; line-height: 1.7; }
        .shahada .meaning { color: var(--bb-muted); line-height: 1.7; }
        .after { display: grid; gap: 8px; }
        .after h2 { font-size: var(--bb-h2, 1.05rem); }
        .after ul { padding-inline-start: 22px; display: grid; gap: 6px; line-height: 1.8; }
        .tools { display: flex; justify-content: center; gap: 6px; }
        .pager { display: flex; gap: 10px; align-items: stretch; }
        .pager .btn { flex: 1; min-width: 0; justify-content: center; min-height: 52px; }
        .pager .btn span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .pager .icon-btn { flex: none; width: 52px; height: 52px; border: 1px solid var(--bb-border); }
    `];

    constructor() {
        super();
        this.step = STEPS.findIndex(s => s.id === getQuery('q'));
        this._onPop = () => { this.step = STEPS.findIndex(s => s.id === getQuery('q')); };
    }

    connectedCallback() {
        super.connectedCallback();
        loadSurahs().then(() => this.requestUpdate(), () => {});
        window.addEventListener('popstate', this._onPop);
        this.remember();
    }

    disconnectedCallback() {
        window.removeEventListener('popstate', this._onPop);
        super.disconnectedCallback();
    }

    updated(changed) {
        if (changed.has('lang')) this.setAttribute('dir', this.uiDir);
    }

    get read() {
        return store.get('discover.read', []);
    }

    remember() {
        const s = STEPS[this.step];
        if (!s) return;
        const read = new Set(this.read).add(s.id);
        store.set('discover.read', [...read]);
        store.set('discover.last', s.id);
        saveProgress('discover', s.q);
    }

    go(i) {
        this.step = i;
        setQuery({ q: STEPS[i]?.id ?? null });
        this.remember();
        window.scrollTo(0, 0);
    }

    link(s) {
        return `${location.origin}/taarraf-ala-al-islam/${s ? `?q=${s.id}` : ''}`;
    }

    plain(s) {
        const L = this.lang;
        const parts = [pick(s.q, L), ...s.text.map(p => pick(p, L))];
        if (s.hadith) parts.push(`${pick(s.hadith.text, L)} — ${pick(s.hadith.ref, L)}`);
        if (s.verses) parts.push(s.verses.map(v => `[${v[0]}:${v[1]}${v[2] ? `–${v[2]}` : ''}]`).join(' '));
        if (s.shahada) parts.push(s.shahada.ar, s.shahada.latin, pick(s.shahada.meaning, L));
        parts.push(this.link(s));
        return this.digitsIn(parts.join('\n\n'));
    }

    render() {
        const s = STEPS[this.step];
        return html`
            <bb-app-bar app="discover" home-link=${s ? './' : '/'}></bb-app-bar>
            <main @open-verse=${e => this.renderRoot.querySelector('bb-verse-modal').open(e.detail.s, e.detail.from, e.detail.to)}>
                ${s ? this.renderStep(s) : this.renderPath()}
            </main>
            <bb-verse-modal></bb-verse-modal>
        `;
    }

    renderPath() {
        const read = new Set(this.read);
        const last = STEPS.findIndex(s => s.id === store.get('discover.last'));
        return html`
            <section class="hero">
                <span class="mark">${icon('explore')}</span>
                <p>${this.t('lead')}</p>
                <button class="btn" @click=${() => this.go(last > 0 && last < STEPS.length - 1 ? last : 0)}>
                    ${last > 0 && last < STEPS.length - 1 ? this.t('resume', { q: pick(STEPS[last].q, this.lang) }) : this.t('begin')}
                    ${icon('arrow_forward', 'flip')}</button>
            </section>
            <ol class="path">
                ${STEPS.map((x, i) => html`<li><a href=${`?q=${x.id}`} class=${read.has(x.id) ? 'read' : ''}
                        @click=${e => { e.preventDefault(); this.go(i); }}>
                    <span class="dot">${this.num(i + 1)}</span><span class="label">${pick(x.q, this.lang)}</span>${icon('chevron_right', 'flip')}</a></li>`)}
            </ol>
            <div class="friend card">
                ${icon('forum')}<span style="flex:1">${this.t('forFriend')}</span>
                <button class="btn ghost" @click=${() => shareContent({ title: this.t('title'), text: this.t('discover'), url: this.link() })}>${icon('share')}${this.t('share')}</button>
            </div>`;
    }

    renderStep(s) {
        const i = this.step, L = this.lang, nextStep = STEPS[i + 1];
        return html`
            <div class="progress" aria-hidden="true">${STEPS.map((_, k) => html`<i class=${k <= i ? 'on' : ''}></i>`)}</div>
            <p class="step-no">${this.t('of', { n: this.num(i + 1), total: this.num(STEPS.length) })}</p>
            <header class="question">
                <span class="mark">${icon(s.icon)}</span>
                <h1>${pick(s.q, L)}</h1>
            </header>
            <article class="answer">
                ${s.text.map(p => html`<p>${richText(this.digitsIn(pick(p, L)))}</p>`)}
                ${s.shahada ? html`
                    <section class="shahada card">
                        <small>${this.t('testimony')}</small>
                        <p class="ar" lang="ar">${s.shahada.ar}</p>
                        ${L === 'ar' ? '' : html`<p class="latin">${s.shahada.latin}</p>`}
                        <p class="meaning">${pick(s.shahada.meaning, L)}</p>
                    </section>
                    <section class="after">
                        <h2>${this.t('after')}</h2>
                        <ul>${s.next.map(n => html`<li>${richText(pick(n, L))}</li>`)}</ul>
                        <div class="links">${s.links.map(l => html`<a class="btn ghost" href=${l.href}>${icon(l.icon)}${pick(l.label, L)}</a>`)}</div>
                    </section>` : ''}
                ${s.hadith ? html`<blockquote class="hadith"><span>${richText(pick(s.hadith.text, L))}</span><cite>${richText(this.digitsIn(pick(s.hadith.ref, L)))}</cite></blockquote>` : ''}
                ${(s.verses || []).map(v => html`<bb-verse-quote s=${v[0]} from=${v[1]} to=${v[2] || v[1]}></bb-verse-quote>`)}
                ${s.link ? html`<a class="btn ghost" style="justify-self:center" href=${s.link.href}>${icon('menu_book')}${pick(s.link.label, L)}</a>` : ''}
            </article>
            <div class="tools">
                <button class="btn ghost" @click=${() => copyText(this.plain(s))}>${icon('content_copy')}${this.t('copy')}</button>
                <button class="btn ghost" @click=${() => shareContent({ title: pick(s.q, L), text: `${pick(s.q, L)} — ${this.t('title')}`, url: this.link(s) })}>${icon('share')}${this.t('share')}</button>
            </div>
            <nav class="pager">
                ${i > 0 ? html`<button class="icon-btn" aria-label=${this.t('prev')} title=${this.t('prev')} @click=${() => this.go(i - 1)}>${icon('chevron_left', 'flip')}</button>` : ''}
                ${nextStep
                    ? html`<button class="btn" @click=${() => this.go(i + 1)}><span>${this.t('next')}: ${pick(nextStep.q, L)}</span>${icon('chevron_right', 'flip')}</button>`
                    : html`<button class="btn" @click=${() => this.go(-1)}>${icon('list')}<span>${this.t('restart')}</span></button>`}
            </nav>`;
    }
}

customElements.get('discover-app') || customElements.define('discover-app', DiscoverApp);
