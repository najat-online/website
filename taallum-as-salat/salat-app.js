import { html, svg, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { richText, loadSurahs, verseStyles } from '../lib/verse-links.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import '../lib/verse-modal.js';
import '../lib/verse-quote.js';
import { PARTS } from './salat-content.js';

// Learn the prayer step by step. Five parts (salat-content.js): two are read as pages, wudu and the
// prayer are walked through one step per screen, each prayer step with a drawing of the posture.
// ?p=<part>&s=<step> keeps the place; the last place is remembered for "Continue".

// Postures, drawn as a line figure facing the qibla (to the right). viewBox 0 0 120 120, ground at 110.
const POSES = {
    stand: svg`<circle class="head" cx="60" cy="18" r="10"/><path d="M60 36v34M60 70l-3 40M60 70l4 40M60 42l-3 17 13-8"/>`,
    takbir: svg`<circle class="head" cx="60" cy="18" r="10"/><path d="M60 36v34M60 70l-3 40M60 70l4 40M60 42l9 4 1-22"/>`,
    ruku: svg`<circle class="head" cx="97" cy="66" r="10"/><path d="M50 72h33M50 72l-1 38M50 72l3 38M80 74l-27 18"/>`,
    sujud: svg`<circle class="head" cx="93" cy="101" r="9"/><path d="M42 78l38 18M42 78l8 32M50 110H22M76 96l10 14"/>`,
    sit: svg`<circle class="head" cx="44" cy="42" r="10"/><path d="M42 60l-4 36M38 96l26 12M64 110H30M41 66l7 18 14 16"/>`,
    salam: svg`<circle class="head" cx="44" cy="42" r="10"/><path d="M42 60l-4 36M38 96l26 12M64 110H30M41 66l7 18 14 16"/><path class="turn" d="M58 30a16 16 0 0 1 0 24M66 26a24 24 0 0 1 0 32"/>`
};

export class SalatApp extends I18nElement {
    static properties = { part: { state: true }, step: { state: true } };

    static strings = {
        en: {
            title: 'Learn the prayer', lead: 'Step by step, from wudu to the last salam: what to do, and what to say in Arabic with its meaning.',
            begin: 'Begin', resume: 'Continue: {p}', of: 'Step {n} of {total}', next: 'Next', prev: 'Previous', done: 'Back to the parts',
            times: '× {n}', say: 'Say', then: 'Then', copy: 'Copy', steps: '{n} steps', intro: 'Before starting', notes: 'Good to know',
            rakas: 'Rakʿas', recitation: 'Recitation', start: 'Start the steps'
        },
        ar: {
            title: 'تعلّم الصلاة', lead: 'خطوة خطوة، من الوضوء إلى التسليم: ماذا تفعل، وماذا تقول بالعربية مع معناه.',
            begin: 'ابدأ', resume: 'تابع: {p}', of: 'الخطوة {n} من {total}', next: 'التالي', prev: 'السابق', done: 'العودة إلى الأجزاء',
            times: '× {n}', say: 'قل', then: 'ثم', copy: 'نسخ',
            steps: { one: 'خطوة واحدة', two: 'خطوتان', few: '{n} خطوات', many: '{n} خطوة' }, intro: 'قبل أن تبدأ', notes: 'فوائد',
            rakas: 'الركعات', recitation: 'القراءة', start: 'ابدأ الخطوات'
        },
        fr: {
            title: 'Apprendre la prière', lead: 'Pas à pas, des ablutions au dernier salam : ce qu’il faut faire, et ce qu’il faut dire en arabe avec son sens.',
            begin: 'Commencer', resume: 'Continuer : {p}', of: 'Étape {n} sur {total}', next: 'Suivante', prev: 'Précédente', done: 'Retour aux parties',
            times: '× {n}', say: 'Dites', then: 'Puis', copy: 'Copier', steps: '{n} étapes', intro: 'Avant de commencer', notes: 'Bon à savoir',
            rakas: 'Rakʿas', recitation: 'Récitation', start: 'Commencer les étapes'
        }
    };

    static styles = [base, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #33917f;
            background: radial-gradient(120% 50% at 50% 0%, color-mix(in srgb, var(--c) 13%, transparent), transparent 70%); }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .hero { text-align: center; display: grid; gap: 12px; justify-items: center; padding: 24px 8px 4px; }
        .hero .fig { width: 92px; height: 92px; }
        .hero h1 { font-size: var(--bb-h1, 1.9rem); line-height: 1.2; }
        .hero p { color: var(--bb-muted); line-height: 1.7; max-width: 30em; }
        .hero .btn { min-width: 220px; justify-content: center; }
        .parts { list-style: none; display: grid; gap: 10px; }
        .parts a { display: flex; align-items: center; gap: 14px; padding: 14px 16px; color: inherit; text-decoration: none; }
        .parts .num { width: 44px; height: 44px; flex: none; border-radius: 50%; display: grid; place-items: center;
            color: var(--ct); background: color-mix(in srgb, var(--c) 14%, transparent); }
        .parts .txt { flex: 1; min-width: 0; display: grid; gap: 2px; }
        .parts .txt small { color: var(--bb-muted); }
        .parts > li > a > .icon:last-child { color: var(--bb-muted); }

        .fig { color: var(--ct); }
        .fig svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 9; stroke-linecap: round; stroke-linejoin: round; }
        .fig .head { fill: currentColor; stroke: none; }
        .fig .turn { stroke-width: 3; opacity: .6; }
        .fig .ground { stroke: var(--bb-border); stroke-width: 3; }
        .progress { display: grid; grid-auto-flow: column; gap: 3px; }
        .progress i { height: 4px; border-radius: 2px; background: var(--bb-border); }
        .progress i.on { background: var(--c); }
        .step-no { color: var(--bb-muted); font-size: .9rem; text-align: center; }
        .stage { display: grid; justify-items: center; gap: 10px; text-align: center; }
        .stage .fig { width: 132px; height: 132px; }
        .stage .badge { width: 72px; height: 72px; border-radius: 50%; display: grid; place-items: center; color: var(--ct);
            background: color-mix(in srgb, var(--c) 14%, transparent); }
        .stage .badge .icon { font-size: 36px; }
        .stage h1 { font-size: var(--bb-h1-sm, 1.5rem); line-height: 1.3; }
        .times { display: inline-block; padding: 2px 12px; border-radius: 999px; font-weight: 700; color: #fff; background: var(--c); font-variant-numeric: tabular-nums; }
        .do { font-size: 1.08rem; line-height: 1.9; text-align: center; }
        .say { padding: 16px; display: grid; gap: 8px; text-align: center; border-top: 4px solid var(--c); }
        .say .ar { font-family: var(--bb-font-quran); font-size: clamp(1.45rem, 6vw, 1.9rem); line-height: 2; direction: rtl; }
        .say .latin { font-style: italic; line-height: 1.7; }
        .say .meaning { color: var(--bb-muted); line-height: 1.7; }
        .say .row { display: flex; justify-content: center; align-items: center; gap: 8px; }
        .hadith { margin: 0; padding: 12px 16px; border-inline-start: 4px solid var(--c); border-radius: var(--bb-radius-sm);
            background: color-mix(in srgb, var(--c) 8%, transparent); display: grid; gap: 6px; line-height: 1.9; }
        .hadith cite, .ref { font-style: normal; font-size: .85rem; color: var(--bb-muted); }
        .ref { text-align: center; }
        .diff { padding: 10px 14px; border-radius: var(--bb-radius-sm); border: 1px dashed var(--bb-border); color: var(--bb-muted);
            font-size: .92rem; line-height: 1.8; display: flex; gap: 8px; }
        .diff .icon { font-size: 20px; color: var(--ct); flex: none; }
        h2 { font-size: var(--bb-h2, 1.05rem); }
        .page-head { display: grid; justify-items: center; gap: 8px; text-align: center; padding-top: 6px; }
        .page-head .badge { width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center; color: var(--ct);
            background: color-mix(in srgb, var(--c) 14%, transparent); }
        .page-head h1 { font-size: var(--bb-h1-sm, 1.5rem); }
        .page-head small { color: var(--bb-muted); }
        p { line-height: 1.9; }
        ul { padding-inline-start: 22px; display: grid; gap: 6px; line-height: 1.85; }
        .items { display: grid; gap: 10px; }
        .item { display: flex; gap: 12px; padding: 14px; }
        .item > .icon { color: var(--ct); flex: none; }
        .item div { display: grid; gap: 4px; min-width: 0; }
        .item p { color: var(--bb-muted); line-height: 1.75; }
        .item a { justify-self: start; }
        table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
        th, td { padding: 10px 8px; text-align: start; border-bottom: 1px solid var(--bb-border); }
        th { color: var(--bb-muted); font-size: .85rem; font-weight: 600; }
        td.n { font-weight: 700; color: var(--ct); text-align: center; }
        th.n { text-align: center; }
        .links { justify-content: center; }
        .tools { display: flex; justify-content: center; gap: 6px; }
        .pager { display: flex; gap: 10px; }
        .pager .btn { flex: 1; min-width: 0; justify-content: center; min-height: 52px; }
        .pager .btn span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .pager .icon-btn { flex: none; width: 52px; height: 52px; border: 1px solid var(--bb-border); }
    `];

    constructor() {
        super();
        this.read();
        this._onPop = () => this.read();
    }

    read() {
        const p = PARTS.find(x => x.id === getQuery('p'));
        this.part = p ? p.id : '';
        this.step = p?.kind === 'steps' ? Math.min(Math.max(parseInt(getQuery('s'), 10) || 0, 0), p.steps.length) : 0;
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

    get current() {
        return PARTS.find(x => x.id === this.part);
    }

    remember() {
        const p = this.current;
        if (!p) return;
        store.set('salat.last', { p: p.id, s: this.step });
        const st = p.kind === 'steps' && this.step > 0 ? p.steps[this.step - 1] : null;
        const label = {};
        for (const l of ['en', 'ar', 'fr']) label[l] = st ? `${pick(p.title, l)} · ${pick(st.title, l)}` : pick(p.title, l);
        saveProgress('salat', label);
    }

    /** Step 0 of a steps part is its introduction; steps 1…n are the steps. */
    go(part, step = 0) {
        this.part = part;
        this.step = step;
        setQuery({ p: part || null, s: step || null });
        this.remember();
        window.scrollTo(0, 0);
    }

    link(p, s) {
        return `${location.origin}/taallum-as-salat/${p ? `?p=${p}${s ? `&s=${s}` : ''}` : ''}`;
    }

    plainSay(list) {
        return list.map(x => [x.ar, this.lang === 'ar' ? '' : x.latin, pick(x.meaning, this.lang)].filter(Boolean).join('\n')).join('\n\n');
    }

    figure(pose) {
        return html`<span class="fig" aria-hidden="true"><svg viewBox="0 0 120 120"><path class="ground" d="M8 112h104"/>${POSES[pose]}</svg></span>`;
    }

    render() {
        const p = this.current;
        return html`
            <bb-app-bar app="salat" home-link=${p ? './' : '/'}></bb-app-bar>
            <main @open-verse=${e => this.renderRoot.querySelector('bb-verse-modal').open(e.detail.s, e.detail.from, e.detail.to)}>
                ${!p ? this.renderHome() : p.kind === 'steps' ? this.renderSteps(p) : this.renderPage(p)}
            </main>
            <bb-verse-modal></bb-verse-modal>
        `;
    }

    renderHome() {
        const last = store.get('salat.last', null);
        const lastPart = PARTS.find(x => x.id === last?.p);
        return html`
            <section class="hero">
                ${this.figure('takbir')}
                <p>${this.t('lead')}</p>
                <button class="btn" @click=${() => lastPart ? this.go(lastPart.id, last.s || 0) : this.go(PARTS[0].id)}>
                    ${lastPart ? this.t('resume', { p: pick(lastPart.title, this.lang) }) : this.t('begin')}${icon('arrow_forward', 'flip')}</button>
            </section>
            <ol class="parts">
                ${PARTS.filter(x => !x.hidden).map(x => html`<li><a class="card" href=${`?p=${x.id}`} @click=${e => { e.preventDefault(); this.go(x.id); }}>
                    <span class="num">${icon(x.icon)}</span>
                    <span class="txt"><b>${pick(x.title, this.lang)}</b><small>${x.kind === 'steps' ? this.tn('steps', x.steps.length) : pick(x.sub, this.lang)}</small></span>
                    ${icon('chevron_right', 'flip')}</a></li>`)}
            </ol>`;
    }

    sayCard(x, times) {
        const n = x.times || times;
        return html`<section class="say card">
            <p class="ar" lang="ar">${x.ar}</p>
            ${this.lang === 'ar' ? '' : html`<p class="latin">${x.latin}</p>`}
            <p class="meaning">${richText(pick(x.meaning, this.lang))}</p>
            <div class="row">
                ${n > 1 ? html`<span class="times">${this.t('times', { n: this.num(n) })}</span>` : ''}
                <button class="icon-btn" title=${this.t('copy')} aria-label=${this.t('copy')} @click=${() => copyText(this.plainSay([x]))}>${icon('content_copy')}</button>
            </div>
        </section>`;
    }

    hadith(text, ref) {
        return html`<blockquote class="hadith"><span>${richText(pick(text, this.lang))}</span><cite>${richText(this.digitsIn(pick(ref, this.lang)))}</cite></blockquote>`;
    }

    block(b) {
        if (b.p) return html`<p>${richText(this.digitsIn(pick(b.p, this.lang)))}</p>`;
        if (b.verse) return html`<bb-verse-quote s=${b.verse[0]} from=${b.verse[1]} to=${b.verse[2] || b.verse[1]}></bb-verse-quote>`;
        if (b.hadith) return this.hadith(b.hadith, b.ref);
        if (b.note) return html`<p class="diff">${icon('info')}<span>${richText(this.digitsIn(pick(b.note, this.lang)))}</span></p>`;
        if (b.list) return html`<ul>${b.list.map(i => html`<li>${richText(pick(i, this.lang))}</li>`)}</ul>`;
        if (b.say) return b.say.map(x => this.sayCard(x));
        if (b.links) return html`<div class="links">${b.links.map(l => html`<a class="btn ghost" href=${l.href}>${icon(l.icon)}${pick(l.label, this.lang)}</a>`)}</div>`;
        if (b.items) return html`<div class="items">${b.items.map(i => html`<div class="item card">${icon(i.icon)}<div>
            <b>${pick(i.title, this.lang)}</b><p>${richText(pick(i.text, this.lang))}</p>
            ${i.link ? html`<a class="chip" href=${i.link.href}>${pick(i.link.label, this.lang)}${icon('chevron_right', 'flip')}</a>` : ''}</div></div>`)}</div>`;
        if (b.table) return html`<div class="card" style="padding:4px 12px"><table>
            <thead><tr><th></th><th class="n">${this.t('rakas')}</th><th>${this.t('recitation')}</th></tr></thead>
            <tbody>${b.table.map(r => html`<tr><td>${pick(r.name, this.lang)}</td><td class="n">${this.num(r.n)}</td><td>${pick(r.loud, this.lang)}</td></tr>`)}</tbody>
        </table></div>`;
        return '';
    }

    pageHead(p) {
        return html`<header class="page-head"><span class="badge">${icon(p.icon)}</span><h1>${pick(p.title, this.lang)}</h1><small>${pick(p.sub, this.lang)}</small></header>`;
    }

    nextPart(p) {
        return p.hidden ? null : PARTS[PARTS.indexOf(p) + 1];
    }

    pager(prev, next, nextLabel) {
        return html`<nav class="pager">
            ${prev ? html`<button class="icon-btn" aria-label=${this.t('prev')} title=${this.t('prev')} @click=${prev}>${icon('chevron_left', 'flip')}</button>` : ''}
            ${next
                ? html`<button class="btn" @click=${next}><span>${this.t('next')}: ${nextLabel}</span>${icon('chevron_right', 'flip')}</button>`
                : html`<button class="btn" @click=${() => this.go('')}>${icon('list')}<span>${this.t('done')}</span></button>`}
        </nav>`;
    }

    renderPage(p) {
        const i = PARTS.indexOf(p), np = this.nextPart(p), pp = p.hidden ? null : PARTS[i - 1];
        return html`
            ${this.pageHead(p)}
            ${p.blocks.map(b => this.block(b))}
            <div class="tools"><button class="btn ghost" @click=${() => shareContent({ title: pick(p.title, this.lang), text: `${pick(p.title, this.lang)} — ${this.t('title')}`, url: this.link(p.id) })}>${icon('share')}${this.t('share')}</button></div>
            ${this.pager(pp ? () => this.go(pp.id) : null, np ? () => this.go(np.id) : null, np ? pick(np.title, this.lang) : '')}`;
    }

    renderSteps(p) {
        const total = p.steps.length, k = this.step;
        if (k === 0) {
            const pp = p.hidden ? null : PARTS[PARTS.indexOf(p) - 1];
            return html`
                ${this.pageHead(p)}
                <h2>${this.t('intro')}</h2>
                ${p.intro.map(b => this.block(b))}
                <button class="btn" style="justify-self:center;min-width:220px;justify-content:center" @click=${() => this.go(p.id, 1)}>${this.t('start')}${icon('arrow_forward', 'flip')}</button>
                ${this.pager(pp ? () => this.go(pp.id) : null, () => this.go(p.id, 1), pick(p.steps[0].title, this.lang))}`;
        }
        const st = p.steps[k - 1], next = p.steps[k], np = this.nextPart(p);
        const L = this.lang;
        return html`
            <div class="progress" aria-hidden="true">${p.steps.map((_, j) => html`<i class=${j < k ? 'on' : ''}></i>`)}</div>
            <p class="step-no">${pick(p.title, L)} · ${this.t('of', { n: this.num(k), total: this.num(total) })}</p>
            <header class="stage">
                ${st.pose ? this.figure(st.pose) : html`<span class="badge">${icon(st.icon)}</span>`}
                <h1>${pick(st.title, L)}</h1>
                ${st.times && !st.say ? html`<span class="times">${this.t('times', { n: this.num(st.times) })}</span>` : ''}
            </header>
            <p class="do">${richText(pick(st.do, L))}</p>
            ${(st.say || []).map(x => this.sayCard(x, st.times))}
            ${st.verse ? html`<bb-verse-quote s=${st.verse[0]} from=${st.verse[1]} to=${st.verse[2] || st.verse[1]}></bb-verse-quote>` : ''}
            ${(st.after || []).map(x => this.sayCard(x))}
            ${st.note ? html`<p class="diff">${icon('info')}<span>${pick(st.note, L)}</span></p>` : ''}
            ${st.hadith ? this.hadith(st.hadith, st.ref) : st.ref ? html`<p class="ref">${this.digitsIn(pick(st.ref, L))}</p>` : ''}
            ${k === total ? html`<h2>${this.t('notes')}</h2>${p.outro.map(b => this.block(b))}` : ''}
            <div class="tools">
                ${st.say ? html`<button class="btn ghost" @click=${() => copyText(`${pick(st.title, L)}\n\n${this.plainSay(st.say)}\n\n${this.link(p.id, k)}`)}>${icon('content_copy')}${this.t('copy')}</button>` : ''}
                <button class="btn ghost" @click=${() => shareContent({ title: pick(st.title, L), text: `${pick(st.title, L)} — ${this.t('title')}`, url: this.link(p.id, k) })}>${icon('share')}${this.t('share')}</button>
            </div>
            ${this.pager(() => this.go(p.id, k - 1),
                next ? () => this.go(p.id, k + 1) : np ? () => this.go(np.id) : null,
                next ? pick(next.title, L) : np ? pick(np.title, L) : '')}`;
    }
}

customElements.get('salat-app') || customElements.define('salat-app', SalatApp);
