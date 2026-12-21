import { html, css } from './lit.js';
import { I18nElement, pick } from './i18n.js';
import { base, icon, jumpTo, pinnedRow, SectionSpy } from './ui.js';
import { GROUPS, appById, isUnlocked, isRemembered, unlockedUntil, kidsMode } from './apps.js';
import { store } from './store.js';
import { copyText, shareContent } from './share.js';
import { linkVerses, loadSurahs, verseStyles } from './verse-links.js';
import { linkHadith, hadithStyles } from './hadith-links.js';
import { openHadith } from './hadith-modal.js';
import { appByHref } from './related.js';
import { toggleSaved, isSaved } from './saved.js';
import './verse-quote.js';
import './verse-modal.js';

/**
 * <bb-guide>: a guide written as data, for the apps that explain a subject (Ayat al-Kursi, halal food,
 * lost property, women in Islam…). `.doc` = { lead, sections: [{ id, icon, title, blocks }] }, every
 * text being { en, ar, fr }. Blocks:
 *   { p }                          a paragraph
 *   { verse: [s, from, to?] }      a verse, from /api/quran (<bb-verse-quote>)
 *   { hadith: { text, ref } }      a hadith with its reference
 *   { list: [...] }                bullet points        { steps: [{ title, text }] }  numbered steps
 *   { cards: [{ icon, title, text, go? }] }             { qa: [{ q, a }] }            questions
 *     (go: [{ href, label }], small links at the foot of the card, e.g. «the full story»)
 *   { tip }                        a highlighted note   { links: [{ href, icon, label }] }  links to apps
 *   { check: { id, items: [{ text, note?, tag? }] } }   a checklist kept on the device
 *   { h }                          a subheading inside a section
 *   { modes: { id, items: [{ label, blocks }] } }       a switch between ways of showing (short / in full),
 *                                  the choice kept on the device
 * A section with `kids: false` is not shown in kids mode (lib/apps.js).
 * The sections are listed at the top; each can be copied or shared. The Quran quoted in any text,
 * «﴿…﴾» or «“…” (4:19)», is drawn as Quran and its reference opens the verse; a hadith reference
 * («Bukhari 1936», «مسلم ٤٨٣») opens the hadith (lib/hadith-links.js).
 */
export const t = (en, ar, fr) => ({ en, ar, fr });

const TAGS = {
    rite: t('Rite', 'منسك', 'Rite'),
    sunnah: t('Sunnah', 'سنة', 'Sunna'),
    practical: t('Practical', 'عملي', 'Pratique')
};

export class BbGuide extends I18nElement {
    static properties = { doc: { type: Object }, key: { type: String }, checks: { state: true }, modes: { state: true } };

    static strings = {
        en: { inThis: 'In this guide', done: '{a} of {b} done', reset: 'Reset', copySection: 'Copy this section' },
        ar: { inThis: 'في هذا الدليل', done: 'أتممت {a} من {b}', reset: 'إعادة', copySection: 'نسخ هذا القسم' },
        fr: { inThis: 'Dans ce guide', done: '{a} sur {b} faits', reset: 'Recommencer', copySection: 'Copier cette section' }
    };

    static styles = [base, pinnedRow, verseStyles, hadithStyles, css`
        :host { display: block; --c: var(--app-color, var(--bb-primary)); --ct: color-mix(in srgb, var(--c), var(--bb-text) var(--bb-ink-mix, 0%)); }
        .lead { margin-bottom: 14px; }
        nav.toc.pinned .chip .icon { color: var(--ct); }
        section { padding: 18px 18px 14px; display: grid; gap: 12px; margin-bottom: 14px; scroll-margin-top: calc(var(--bb-bar-h) + 62px); }
        section > header { display: flex; align-items: center; gap: 10px; }
        section > header .badge { width: 36px; height: 36px; border-radius: 11px; display: grid; place-items: center; flex: none;
            color: var(--ct); background: color-mix(in srgb, var(--c) 14%, transparent); }
        section > header h2 { flex: 1; font-size: var(--bb-h2, 1.05rem); line-height: 1.4; }
        p { line-height: 1.85; }
        /* «See also» links: a tile per app, in its colour. */
        nav.links { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 8px; }
        nav.links .tile { display: flex; align-items: center; gap: 10px; min-height: 52px; padding: 8px 10px; border-radius: 12px;
            color: var(--bb-text); text-decoration: none; background: var(--bb-surface); border: 1px solid var(--bb-border);
            transition: background-color .2s, border-color .2s; }
        nav.links .tile:hover { background: var(--bb-surface-2); border-color: var(--a, var(--c)); }
        nav.links .ti { width: 32px; height: 32px; border-radius: 9px; display: grid; place-items: center; flex: none;
            color: var(--a, var(--ct)); background: color-mix(in srgb, var(--a, var(--c)) 14%, transparent); }
        nav.links .ti .icon { font-size: 20px; }
        nav.links .tt { flex: 1; min-width: 0; display: grid; line-height: 1.35; }
        nav.links .tt b { font-weight: 600; font-size: .92rem; }
        nav.links .tt small { color: var(--bb-muted); font-size: .75rem; }
        nav.links .go { color: var(--bb-muted); font-size: 18px; }
        :host(:dir(rtl)) nav.links .go { transform: scaleX(-1); }
        ul.list { padding-inline-start: 1.2em; display: grid; gap: 6px; line-height: 1.85; }
        ol.steps { list-style: none; display: grid; gap: 10px; counter-reset: s; }
        ol.steps li { display: grid; grid-template-columns: 30px 1fr; gap: 10px; align-items: start; counter-increment: s; }
        ol.steps li::before { content: counter(s); width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center;
            font-weight: 700; font-size: .85rem; color: var(--bb-on-primary); background: var(--c); }
        ol.steps b { display: block; }
        ol.steps span { color: var(--bb-muted); line-height: 1.7; }
        .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); gap: 8px; }
        .cards .item { padding: 12px 14px; border-radius: var(--bb-radius); background: var(--bb-surface); display: grid; gap: 4px; }
        .cards .item .icon { color: var(--ct); }
        .cards .item > span { color: var(--bb-muted); font-size: .9rem; line-height: 1.6; }
        .cards .item .go { display: flex; flex-wrap: wrap; gap: 4px 12px; margin-top: 2px; }
        .cards .item .go a { color: var(--ct); font-size: .85rem; font-weight: 600; text-decoration: none; display: inline-flex; align-items: center; min-height: 32px; }
        .cards .item .go a:hover { text-decoration: underline; }
        blockquote.hadith { padding: 12px 16px; border-radius: var(--bb-radius); background: var(--bb-surface);
            border-inline-start: 4px solid var(--bb-accent); display: grid; gap: 6px; line-height: 1.85; }
        blockquote.hadith cite { font-style: normal; font-size: .85rem; color: var(--bb-muted); font-weight: 600; }
        details { border-radius: var(--bb-radius); background: var(--bb-surface); padding: 10px 14px; }
        details + details { margin-top: 6px; }
        details summary { cursor: pointer; font-weight: 600; line-height: 1.6; }
        details p { margin-top: 6px; color: var(--bb-text); opacity: .9; }
        .tip { display: flex; gap: 10px; padding: 12px 14px; border-radius: var(--bb-radius); line-height: 1.85;
            background: color-mix(in srgb, var(--c) 10%, transparent); }
        .tip .icon { color: var(--ct); }
        .check { display: grid; gap: 6px; }
        .check .bar { height: 6px; border-radius: 999px; background: var(--bb-surface-2); overflow: hidden; }
        .check .bar i { display: block; height: 100%; background: var(--c); transition: width .3s; }
        .check .head { display: flex; justify-content: space-between; align-items: center; color: var(--bb-muted); font-size: .88rem; }
        .check label { display: grid; grid-template-columns: 24px 1fr; gap: 10px; padding: 10px 12px; border-radius: var(--bb-radius);
            background: var(--bb-surface); cursor: pointer; align-items: start; }
        .check input { width: 20px; height: 20px; margin-top: 3px; accent-color: var(--c); }
        .check label.on b { text-decoration: line-through; opacity: .65; }
        .check small { color: var(--bb-muted); display: block; line-height: 1.6; }
        .check .opens { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
        .check .opens .chip { font-size: .82rem; min-height: 32px; }
        .check .tag { display: inline-block; margin-inline-start: 6px; font-size: .72rem; font-weight: 700; padding: 0 8px; border-radius: 999px;
            color: var(--ct); border: 1px solid currentColor; vertical-align: middle; }
        section.card { scroll-margin-top: calc(var(--bb-bar-h) + 62px); }
        section.card.target { animation: target 1.6s var(--bb-ease); }
        @keyframes target { 0%, 40% { box-shadow: 0 0 0 3px var(--c, var(--bb-primary)); } }
        .tools { display: flex; justify-content: flex-end; gap: 2px; border-top: 1px solid var(--bb-border); padding-top: 4px; }
        .modes { display: flex; justify-content: center; min-width: 0; }
        /* Many choices (e.g. the seven dhikr forms of Rajab) wrap onto lines instead of widening the page on a phone. */
        .modes .seg.many { flex-wrap: wrap; justify-content: center; border-radius: 18px; }
        .modes .seg.many button { flex: 0 1 auto; }
        section > * { min-width: 0; }
        h3.sub { font-size: .95rem; color: var(--ct); margin-top: 6px; padding-bottom: 4px; border-bottom: 1px solid var(--bb-border); }
    `];

    constructor() {
        super();
        this.doc = null;
        this.key = 'guide';
        this.checks = {};
        this.modes = {};
        this.spy = new SectionSpy(this, 'section.card');
    }

    connectedCallback() {
        super.connectedCallback();
        this.checks = store.get(`${this.key}.checks`, {});
        this.modes = store.get(`${this.key}.modes`, {});
        loadSurahs().then(() => this.requestUpdate(), () => {});
        this._onSaved = () => this.requestUpdate();
        window.addEventListener('bb-saved', this._onSaved);
    }

    disconnectedCallback() {
        window.removeEventListener('bb-saved', this._onSaved);
        super.disconnectedCallback();
    }

    /** Where a section is saved: this page at that section, as the profile opens it again. */
    savedUrl(s) {
        return `${location.pathname}#${s.id}`;
    }

    /** Save a section to the profile, like a verse or a hadith: its title, the app's name and its text. */
    save(s) {
        const app = (this.key || '').split('.')[0];
        const name = appById(app)?.name;
        toggleSaved({ url: this.savedUrl(s), app, title: [name && pick(name, this.lang), pick(s.title, this.lang)].filter(Boolean).join(' · '), text: this.plain(s) });
    }

    /** A text in the reader's language, with its Quran drawn as Quran. */
    rich(x) {
        return linkHadith(linkVerses(pick(x, this.lang), (s, from, to) => this.renderRoot.querySelector('bb-verse-modal').open(s, from, to)));
    }

    toggle(id) {
        this.checks = { ...this.checks, [id]: !this.checks[id] };
        store.set(`${this.key}.checks`, this.checks);
        this.dispatchEvent(new CustomEvent('guide-check', { bubbles: true, composed: true }));
    }

    resetCheck(c) {
        const next = { ...this.checks };
        c.items.forEach((_, i) => delete next[`${c.id}.${i}`]);
        this.checks = next;
        store.set(`${this.key}.checks`, next);
    }

    setMode(id, i) {
        this.modes = { ...this.modes, [id]: i };
        store.set(`${this.key}.modes`, this.modes);
    }

    /** The blocks of a modes block now shown. */
    modeBlocks(m) {
        return (m.items[this.modes[m.id]] || m.items[0]).blocks;
    }

    /** A section as plain text, for copying and sharing. */
    plain(s) {
        const L = this.lang, out = [pick(s.title, L)];
        const walk = blocks => { for (const b of blocks) {
            if (b.modes) { walk(this.modeBlocks(b.modes)); continue; }
            if (b.h) out.push(pick(b.h, L));
            if (b.p) out.push(pick(b.p, L));
            if (b.tip) out.push(pick(b.tip, L));
            if (b.list) out.push(...b.list.map(x => `• ${pick(x, L)}`));
            if (b.steps) out.push(...b.steps.map((x, i) => `${i + 1}. ${pick(x.title, L)}${x.text ? ` — ${pick(x.text, L)}` : ''}`));
            if (b.cards) out.push(...b.cards.map(x => `• ${pick(x.title, L)}: ${pick(x.text, L)}`));
            if (b.qa) out.push(...b.qa.map(x => `${pick(x.q, L)}\n${pick(x.a, L)}`));
            if (b.hadith) out.push(`${pick(b.hadith.text, L)} (${pick(b.hadith.ref, L)})`);
            if (b.verse) out.push(`[${b.verse[0]}:${b.verse[1]}${b.verse[2] ? `–${b.verse[2]}` : ''}]`);
        } };
        walk(s.blocks);
        return out.join('\n\n');
    }

    block(b) {
        const L = this.lang;
        if (b.html) return html`<div class="embed">${b.html}</div>`;  // a page's own element, e.g. one that loads its data
        if (b.p) return html`<p>${this.rich(b.p)}</p>`;
        if (b.verse) return html`<bb-verse-quote s=${b.verse[0]} from=${b.verse[1]} to=${b.verse[2] || b.verse[1]}></bb-verse-quote>`;
        if (b.hadith) return html`<blockquote class="hadith"><span>${this.rich(b.hadith.text)}</span><cite>${linkHadith(this.digitsIn(pick(b.hadith.ref, L)))}</cite></blockquote>`;
        if (b.list) return html`<ul class="list">${b.list.map(x => html`<li>${this.rich(x)}</li>`)}</ul>`;
        if (b.steps) return html`<ol class="steps">${b.steps.map(x => html`<li><div><b>${this.rich(x.title)}</b>${x.text ? html`<span>${this.rich(x.text)}</span>` : ''}</div></li>`)}</ol>`;
        if (b.cards) return html`<div class="cards">${b.cards.map(x => html`<div class="item">${x.icon ? icon(x.icon) : ''}<b>${this.rich(x.title)}</b><span>${this.rich(x.text)}</span>${x.go?.length ? html`<nav class="go">${x.go.map(g => html`<a href=${g.href}>${pick(g.label, this.lang)} ›</a>`)}</nav>` : ''}</div>`)}</div>`;
        if (b.qa) return html`<div>${b.qa.map(x => html`<details><summary>${this.rich(x.q)}</summary><p>${this.rich(x.a)}</p></details>`)}</div>`;
        if (b.tip) return html`<p class="tip">${icon(b.icon || 'lightbulb')}<span>${this.rich(b.tip)}</span></p>`;
        if (b.links) return this.links(b.links);
        if (b.check) return this.renderCheck(b.check);
        if (b.h) return html`<h3 class="sub">${this.rich(b.h)}</h3>`;
        if (b.modes) {
            const m = b.modes, cur = Math.min(this.modes[m.id] || 0, m.items.length - 1);
            return html`<div class="modes"><div class="seg ${m.items.length > 3 ? 'many' : ''}" role="group">${m.items.map((x, i) => html`<button aria-pressed=${i === cur} @click=${() => this.setMode(m.id, i)}>${pick(x.label, L)}</button>`)}</div></div>
                ${m.items[cur].blocks.map(x => this.block(x))}`;
        }
        return '';
    }

    renderCheck(c) {
        const L = this.lang;
        const done = c.items.filter((_, i) => this.checks[`${c.id}.${i}`]).length;
        return html`
            <div class="check">
                <div class="head"><span>${this.t('done', { a: this.num(done), b: this.num(c.items.length) })}</span>
                    ${done ? html`<button class="chip" @click=${() => this.resetCheck(c)}>${icon('restart_alt')}${this.t('reset')}</button>` : ''}</div>
                <div class="bar"><i style="width:${(done / c.items.length) * 100}%"></i></div>
                ${c.items.map((x, i) => {
                    const id = `${c.id}.${i}`, on = !!this.checks[id];
                    return html`<label class=${on ? 'on' : ''}><input type="checkbox" .checked=${on} @change=${() => this.toggle(id)}>
                        <span><b>${this.rich(x.text)}</b>${x.tag ? html`<span class="tag">${pick(TAGS[x.tag], L)}</span>` : ''}
                        ${x.note ? html`<small>${this.rich(x.note)}</small>` : ''}
                        ${x.opens?.length ? html`<span class="opens">${x.opens.map(o => o.href
                            ? html`<a class="chip" href=${o.href} @click=${e => e.stopPropagation()}>${icon(o.icon || 'arrow_outward')}${pick(o.label, L)}</a>`
                            : html`<button class="chip" @click=${e => this.openItem(e, o)}>${icon(o.icon || (o.hadith ? 'format_quote' : 'menu_book'))}${pick(o.label, L)}</button>`)}</span>` : ''}</span></label>`;
                })}
            </div>`;
    }

    /**
     * A checklist item's chip: { verse: [surah, from, to] } opens the verses over the page; { hadith: ['bukhari', n] }
     * opens the hadith; { href } is a plain link to another page; { event: 'name' } is
     * for the page itself (a 'guide-open' event with detail 'name', e.g. a duʿa it shows in its own modal).
     * The click stays on the chip: it does not tick the item.
     */
    openItem(e, o) {
        e.preventDefault();
        e.stopPropagation();
        if (o.verse) this.renderRoot.querySelector('bb-verse-modal').open(...o.verse);
        else if (o.hadith) openHadith(...o.hadith);
        else this.dispatchEvent(new CustomEvent('guide-open', { detail: o.event, bubbles: true, composed: true }));
    }

    /** Links to other apps, as tiles in the colour and with the icon of the app they open, and its section
     *  under the name, so the reader knows where they are going. A link to this very page is left out. */
    links(items) {
        const L = this.lang, here = location.pathname;
        return html`<nav class="links">${items.filter(x => x.href.split(/[?#]/)[0] !== here).map(x => {
            const a = appByHref(x.href);
            const g = a && GROUPS.find(gr => gr.id === (a.merged ? appById(a.merged)?.group : a.group));
            return html`<a class="tile" href=${x.href} style=${a ? `--a:${a.color}` : ''}>
                <span class="ti">${icon(a?.icon || x.icon || 'arrow_forward')}</span>
                <span class="tt"><b>${pick(x.label, L)}</b>${g ? html`<small>${pick(g.name, L)}</small>` : ''}</span>
                ${icon('chevron_right', 'go')}</a>`;
        })}</nav>`;
    }

    /** The section's own link: the page with #section, so it opens scrolled to it. */
    link(s) {
        return `${location.origin}${location.pathname}${location.search}#${s.id}`;
    }

    /** Scroll to a section, flash it, and put it in the URL so the header's link and share carry it. */
    jump(id, smooth = true) {
        const el = jumpTo(this.renderRoot, id, smooth);
        if (!el) return;
        el.classList.remove('target');
        void el.offsetWidth;
        el.classList.add('target');
    }

    render() {
        const d = this.doc;
        if (!d) return '';
        const L = this.lang;
        // In kids mode, sections marked `kids: false` (rulings for grown-ups) are left out.
        const sections = kidsMode() ? d.sections.filter(x => x.kids !== false) : d.sections;
        return html`
            <div @open-verse=${e => this.renderRoot.querySelector('bb-verse-modal').open(e.detail.s, e.detail.from, e.detail.to)}>
                ${d.lead ? html`<p class="lead">${this.rich(d.lead)}</p>` : ''}
                ${sections.length >= 3 ? html`
                    <nav class="toc pinned" aria-label=${this.t('inThis')}>
                        ${sections.map(s => html`<button class="chip ${this.spy.active === s.id ? 'on' : ''}" aria-current=${this.spy.active === s.id ? 'true' : 'false'} @click=${() => this.jump(s.id)}>${s.icon ? icon(s.icon) : ''}${pick(s.title, L)}</button>`)}
                    </nav>` : ''}
                ${sections.map(s => html`
                    <section class="card" id=${s.id}>
                        <header>${s.icon ? html`<span class="badge">${icon(s.icon)}</span>` : ''}<h2>${this.rich(s.title)}</h2></header>
                        ${s.blocks.map(b => this.block(b))}
                        <div class="tools">
                            <button class="icon-btn" @click=${() => this.save(s)} aria-pressed=${isSaved(this.savedUrl(s))}
                                    title=${this.t('save')} aria-label=${this.t('save')}>${icon(isSaved(this.savedUrl(s)) ? 'bookmark' : 'bookmark_border', isSaved(this.savedUrl(s)) ? 'fill' : '')}</button>
                            <button class="icon-btn" @click=${() => copyText(this.link(s), this.t('linkCopied'))} title=${this.t('copyLink')} aria-label=${this.t('copyLink')}>${icon('link')}</button>
                            <button class="icon-btn" @click=${() => copyText(this.plain(s))} title=${this.t('copySection')} aria-label=${this.t('copySection')}>${icon('content_copy')}</button>
                            <button class="icon-btn" @click=${() => shareContent({ title: pick(s.title, L), text: this.plain(s), url: this.link(s) })}
                                    title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
                        </div>
                    </section>`)}
            </div>
            <bb-verse-modal></bb-verse-modal>`;
    }

    // A page's own element sits in a section that is a card already: told so («embedded»), it drops its own frame
    // (see `base` in lib/ui.js) instead of drawing a card inside the card.
    updated() {
        this.renderRoot.querySelectorAll('.embed > *').forEach(e => e.hasAttribute('embedded') || e.setAttribute('embedded', ''));
    }

    // /at-taam-al-halal/#ingredients opens at that section.
    // The verses load after the first paint and push the sections down, so it scrolls again once they
    // have; a hash changed by hand scrolls too.
    firstUpdated() {
        const go = () => {
            const id = decodeURIComponent(location.hash.slice(1));
            if (!id || !this.renderRoot.getElementById(id)) return;
            setTimeout(() => this.jump(id, false), 250);
            setTimeout(() => this.jump(id, false), 1400);
        };
        go();
        window.addEventListener('hashchange', go);
    }
}

customElements.get('bb-guide') || customElements.define('bb-guide', BbGuide);

/**
 * A guide app in a few lines: <bb-app-bar> and <bb-guide> on a page of the usual width.
 * makeGuideApp('kursi', DOC, { ar, en, fr }) defines <kursi-app>.
 */
/** Removes every trace of an app from the history kept on the device (a locked app is never remembered). */
function forget(id) {
    const progress = store.get('progress', {});
    if (id in progress) { delete progress[id]; store.set('progress', progress); }
    const activity = store.get('activity', {});
    if (id in activity) { delete activity[id]; store.set('activity', activity); }
    const log = store.get('activity.log', []);
    if (log.some(e => e.app === id)) store.set('activity.log', log.filter(e => e.app !== id));
}

export function makeGuideApp(id, doc, label, { saveProgress } = {}) {
    class GuideApp extends I18nElement {
        static styles = [base, css`
            :host { display: block; min-height: 100vh; }
            main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); }
            .locked { padding: 28px 20px; display: grid; gap: 12px; justify-items: center; text-align: center; line-height: 1.8; }
            .locked > .icon { font-size: 40px; color: var(--app-color); }
        `];

        static strings = {
            en: { locked: 'This guide is shown to married adults. Enter its code in your profile to open it.', toProfile: 'Open my profile' },
            ar: { locked: 'هذا الدليل للمتزوجين البالغين. أدخل رمزه في ملفّك لتفتحه.', toProfile: 'افتح ملفّي' },
            fr: { locked: 'Ce guide s’adresse aux adultes mariés. Saisissez son code dans votre profil pour l’ouvrir.', toProfile: 'Ouvrir mon profil' }
        };

        connectedCallback() {
            super.connectedCallback();
            if (isRemembered(appById(id))) saveProgress?.(id, label);
            else if (appById(id)?.locked) forget(id);
            // An unlocked app locks again while open, when its time is up.
            const until = appById(id)?.locked && unlockedUntil(id);
            if (until) this._lock = setTimeout(() => this.requestUpdate(), Math.max(0, until - Date.now()) + 500);
        }

        disconnectedCallback() {
            clearTimeout(this._lock);
            super.disconnectedCallback();
        }

        render() {
            // A locked app (lib/apps.js) asks for its code first (in kids mode, the app bar covers what is not for kids).
            // An app missing from the list (an older lib/apps.js still cached by the browser) is shown, not locked.
            if (appById(id) && !isUnlocked(appById(id))) return html`
                <bb-app-bar app=${id}></bb-app-bar>
                <main style="--app-color:${appById(id).color}"><section class="card locked">${icon('lock')}<p>${this.t('locked')}</p>
                    <a class="btn" href="/profile/#unlock">${icon('account_circle')}${this.t('toProfile')}</a></section></main>`;
            return html`
                <bb-app-bar app=${id}></bb-app-bar>
                <main style="--app-color:${appById(id)?.color || 'var(--bb-primary)'}"><bb-guide .doc=${doc} key=${id}></bb-guide></main>`;
        }
    }
    customElements.get(`${id}-app`) || customElements.define(`${id}-app`, GuideApp);
}
