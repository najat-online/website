import { html, css } from '../lib/lit.js';
import { linkHadith, hadithStyles } from '../lib/hadith-links.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import '../lib/verse-modal.js';
import '../lib/verse-quote.js';
import { TALBIYA, UMRAH, HAJJ, TYPES, IHRAM, CHECKLIST } from './hajj-content.js';
import { ABOUT, RITES } from './hajj-about.js';
import { UMRAH_MORE, HAJJ_MORE } from './hajj-more.js';
import '../lib/guide.js';

// Hajj: what Hajj is and teaches, the days of Hajj, what ihram forbids, and a checklist to prepare (ticks kept
// on this device). ?tab= keeps the part shown. Umrah (/al-umra/) is its own app: a subclass with its own tabs.
const TAB_ICONS = { about: 'info', umrah: 'autorenew', hajj: 'landscape', ihram: 'checkroom', check: 'checklist' };

export class HajjApp extends I18nElement {
    // The app's id in lib/apps.js, its tabs (the first is the default) and its name in the saved position.
    static app = 'hajj';
    static tabs = ['hajj', 'about', 'ihram', 'check'];
    static title = { ar: 'الحج', en: 'Hajj', fr: 'Hajj' };

    static properties = { tab: { state: true }, done: { state: true } };

    static strings = {
        en: {
            about: 'What is Hajj', umrah: 'Umrah', hajj: 'Hajj', ihram: 'Ihram', check: 'Checklist', prep: 'Prepare the journey',
            lead: 'The rites step by step, what ihram forbids, and a list to prepare the journey.', leadUmrah: 'The Umrah step by step, with the talbiya and what ihram forbids.',
            talbiya: 'The talbiya', step: 'Step {n}', forbidden: 'Forbidden in ihram', ihramNote: 'Whoever does one of these by forgetfulness or ignorance has no sin; for some of them a compensation is due if done on purpose — ask a scholar.',
            progress: '{a} of {b} ready', reset: 'Untick all', verse: 'Verse', note: 'This guide follows the most common positions. Follow the instructions of your group’s scholar for the details of your own Hajj.'
        },
        ar: {
            about: 'ما الحج', umrah: 'العمرة', hajj: 'الحج', ihram: 'الإحرام', check: 'القوائم', prep: 'تجهيز الرحلة',
            lead: 'المناسك خطوة خطوة، ومحظورات الإحرام، وقائمة للاستعداد للرحلة.', leadUmrah: 'العمرة خطوة خطوة، مع التلبية ومحظورات الإحرام.',
            talbiya: 'التلبية', step: 'الخطوة {n}', forbidden: 'محظورات الإحرام', ihramNote: 'من فعل شيئًا منها ناسيًا أو جاهلًا فلا إثم عليه، وفي بعضها فدية لمن تعمّد — فاسأل أهل العلم.',
            progress: '{a} من {b} جاهز', reset: 'إلغاء التحديد', verse: 'آية', note: 'يتبع هذا الدليل الأقوال المشهورة، واتبع إرشادات عالم حملتك في تفاصيل حجّك.'
        },
        fr: {
            about: 'Le Hajj', umrah: 'ʿOmra', hajj: 'Hajj', ihram: 'Ihram', check: 'Listes', prep: 'Préparer le voyage',
            lead: 'Les rites pas à pas, ce que l’ihram interdit, et une liste pour préparer le voyage.', leadUmrah: 'La ʿOmra pas à pas, avec la talbiya et les interdits de l’ihram.',
            talbiya: 'La talbiya', step: 'Étape {n}', forbidden: 'Interdits de l’ihram', ihramNote: 'Qui en commet un par oubli ou ignorance n’a pas de péché ; pour certains, une compensation est due s’ils sont commis exprès — demandez à un savant.',
            progress: '{a} sur {b} prêts', reset: 'Tout décocher', verse: 'Verset', note: 'Ce guide suit les avis les plus répandus. Suivez les consignes du savant de votre groupe pour les détails de votre Hajj.'
        }
    };

    static styles = [base, hadithStyles, css`
        :host { display: block; min-height: 100vh; --c: #a83e5e; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .tabs { display: flex; justify-content: center; }
        .tabs .seg { width: min(100%, 680px); }
        .tabs .seg button { flex: 1; justify-content: center; }
        .talbiya { padding: 18px; display: grid; gap: 8px; text-align: center; border-top: 4px solid var(--c); }
        .talbiya small { color: var(--bb-muted); font-weight: 600; }
        .talbiya .ar, .say .ar { font-family: var(--bb-font-quran); font-size: clamp(1.3rem, 5.5vw, 1.7rem); line-height: 2; direction: rtl; }
        .latin { font-style: italic; line-height: 1.7; }
        .meaning, .ref { color: var(--bb-muted); line-height: 1.7; }
        .ref { font-size: .85rem; }
        .steps { list-style: none; display: grid; gap: 12px; }
        .step { padding: 16px; display: grid; gap: 10px; }
        .step header { display: flex; align-items: center; gap: 12px; }
        .badge { width: 44px; height: 44px; border-radius: 50%; flex: none; display: grid; place-items: center; color: var(--ct);
            background: color-mix(in srgb, var(--c) 14%, transparent); }
        .step header small { color: var(--bb-muted); font-size: .8rem; display: block; }
        .step header b { font-size: 1.05rem; }
        .step p { line-height: 1.85; }
        .say { padding: 12px 14px; border-radius: var(--bb-radius-sm); background: color-mix(in srgb, var(--c) 8%, transparent); display: grid; gap: 4px; text-align: center; }
        .hadith { margin: 0; padding: 10px 14px; border-inline-start: 4px solid var(--c); border-radius: var(--bb-radius-sm);
            background: color-mix(in srgb, var(--c) 8%, transparent); display: grid; gap: 4px; }
        .hadith cite { font-style: normal; font-size: .85rem; color: var(--bb-muted); }
        .types, .note { padding: 12px 16px; line-height: 1.8; color: var(--bb-muted); }
        .note { font-size: .9rem; border: 1px dashed var(--bb-border); border-radius: var(--bb-radius-sm); }
        .rules { padding: 16px; }
        .rules ul { padding-inline-start: 22px; display: grid; gap: 6px; line-height: 1.8; }
        .meter { display: flex; align-items: center; gap: 10px; }
        .meter .track { flex: 1; height: 8px; border-radius: 4px; background: var(--bb-surface-2); overflow: hidden; }
        .meter .track span { display: block; height: 100%; background: var(--c); }
        .group { padding: 14px 16px; display: grid; gap: 4px; }
        .group h3 { font-size: .95rem; margin-bottom: 4px; }
        .group label { display: flex; gap: 10px; align-items: flex-start; padding: 6px 0; line-height: 1.6; cursor: pointer; }
        .group input { width: 20px; height: 20px; accent-color: var(--c); flex: none; margin-top: 2px; }
        .group label.on span { text-decoration: line-through; color: var(--bb-muted); }
        .tools { display: flex; justify-content: center; gap: 6px; }
    `];

    constructor() {
        super();
        const tab = getQuery('tab');
        const tabs = this.constructor.tabs;
        // The Umrah steps moved to their own app: old links (/al-hajj/?tab=umrah) follow them.
        if (this.constructor.app === 'hajj' && tab === 'umrah') location.replace('/al-umra/');
        this.tab = tabs.includes(tab) ? tab : tabs[0];
        this.done = store.get('hajj.check', []);
    }

    connectedCallback() {
        super.connectedCallback();
        this.remember();
    }

    setTab(tab) {
        this.tab = tab;
        setQuery({ tab: tab === this.constructor.tabs[0] ? null : tab });
        this.remember();
    }

    remember() {
        const { app, title } = this.constructor;
        saveProgress(app, Object.fromEntries(['ar', 'en', 'fr'].map(l => [l, `${title[l]} · ${this.strings(l, this.tab)}`])));
    }

    strings(lang, key) {
        return this.constructor.strings[lang][key];
    }

    toggle(key) {
        const set = new Set(this.done);
        set.has(key) ? set.delete(key) : set.add(key);
        this.done = [...set];
        store.set('hajj.check', this.done);
    }

    say(x, ref) {
        return html`<div class="say">
            <p class="ar" lang="ar">${x.ar}</p>
            ${this.lang === 'ar' ? '' : html`<p class="latin">${x.latin}</p>`}
            <p class="meaning">${pick(x.meaning, this.lang)}</p>
            ${ref ? html`<small class="ref">${linkHadith(this.digitsIn(pick(ref, this.lang)))}</small>` : ''}
        </div>`;
    }

    renderTalbiya() {
        const L = this.lang;
        return html`<section class="talbiya card">
            <small>${this.t('talbiya')}</small>
            <p class="ar" lang="ar">${TALBIYA.ar}</p>
            ${L === 'ar' ? '' : html`<p class="latin">${TALBIYA.latin}</p>`}
            <p class="meaning">${pick(TALBIYA.meaning, L)}</p>
            <small class="ref">${linkHadith(this.digitsIn(pick(TALBIYA.ref, L)))}</small>
            <div class="tools">
                <button class="icon-btn" title=${this.t('copy')} aria-label=${this.t('copy')} @click=${() => copyText([TALBIYA.ar, L === 'ar' ? '' : TALBIYA.latin, pick(TALBIYA.meaning, L)].filter(Boolean).join('\n'))}>${icon('content_copy')}</button>
                <button class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')} @click=${() => shareContent({ title: this.t('talbiya'), text: TALBIYA.ar })}>${icon('share')}</button>
            </div>
        </section>`;
    }

    renderUmrah() {
        return html`
            ${this.renderTalbiya()}
            <ol class="steps">${UMRAH.map((s, i) => html`
                <li class="step card">
                    <header><span class="badge">${icon(s.icon)}</span><span><small>${this.t('step', { n: this.num(i + 1) })}</small><b>${pick(s.title, this.lang)}</b></span></header>
                    <p>${linkHadith(this.digitsIn(pick(s.text, this.lang)))}</p>
                    ${s.say ? this.say(s.say, s.ref) : ''}
                    ${s.verse ? html`<bb-verse-quote s=${s.verse[0]} from=${s.verse[1]}></bb-verse-quote>` : ''}
                </li>`)}
            </ol>
            <bb-guide .doc=${UMRAH_MORE} key="umrah.more" style="--app-color:var(--c)"></bb-guide>`;
    }

    renderHajj() {
        return html`
            <p class="types card">${pick(TYPES, this.lang)}</p>
            <ol class="steps">${HAJJ.map(d => html`
                <li class="step card">
                    <header><span class="badge">${icon(d.icon)}</span><b>${this.digitsIn(pick(d.day, this.lang))}</b></header>
                    <p>${linkHadith(this.digitsIn(pick(d.text, this.lang)))}</p>
                    ${d.hadith ? html`<blockquote class="hadith"><span>${pick(d.hadith.text, this.lang)}</span><cite>${linkHadith(this.digitsIn(pick(d.hadith.ref, this.lang)))}</cite></blockquote>` : ''}
                    ${d.verse ? html`<bb-verse-quote s=${d.verse[0]} from=${d.verse[1]}></bb-verse-quote>` : ''}
                </li>`)}
            </ol>
            <bb-guide .doc=${HAJJ_MORE} key="hajj.more" style="--app-color:var(--c)"></bb-guide>`;
    }

    renderIhram() {
        return html`
            <section class="rules card">
                <h2 style="font-size:1rem;margin-bottom:8px">${this.t('forbidden')}</h2>
                <ul>${IHRAM.map(x => html`<li>${this.digitsIn(pick(x, this.lang))}</li>`)}</ul>
            </section>
            <bb-verse-quote s="2" from="197"></bb-verse-quote>
            <p class="note">${this.t('ihramNote')}</p>`;
    }

    renderCheck() {
        const total = CHECKLIST.reduce((n, g) => n + g.items.length, 0);
        const ready = this.done.length;
        return html`
            <bb-guide .doc=${RITES} key="hajj.rites" style="--app-color:var(--c)"></bb-guide>
            <h2 style="font-size:1rem">${this.t('prep')}</h2>
            <div class="meter"><span>${this.t('progress', { a: this.num(ready), b: this.num(total) })}</span>
                <span class="track"><span style="width:${(ready / total) * 100}%"></span></span>
                <button class="icon-btn" ?disabled=${!ready} title=${this.t('reset')} aria-label=${this.t('reset')} @click=${() => { this.done = []; store.set('hajj.check', []); }}>${icon('restart_alt')}</button></div>
            ${CHECKLIST.map((g, gi) => html`
                <section class="group card"><h3>${pick(g.group, this.lang)}</h3>
                    ${g.items.map((x, i) => {
                        const key = `${gi}.${i}`;
                        const on = this.done.includes(key);
                        return html`<label class=${on ? 'on' : ''}><input type="checkbox" .checked=${on} @change=${() => this.toggle(key)}><span>${this.digitsIn(pick(x, this.lang))}</span></label>`;
                    })}
                </section>`)}`;
    }

    render() {
        return html`
            <bb-app-bar app=${this.constructor.app}></bb-app-bar>
            <main @open-verse=${e => this.renderRoot.querySelector('bb-verse-modal').open(e.detail.s, e.detail.from, e.detail.to)}>
                <p class="lead">${this.t(this.constructor.app === 'umrah' ? 'leadUmrah' : 'lead')}</p>
                <div class="tabs"><div class="seg" role="group">
                    ${this.constructor.tabs.map(x => html`<button aria-pressed=${this.tab === x} @click=${() => this.setTab(x)}>${icon(TAB_ICONS[x])}<span>${this.t(x)}</span></button>`)}
                </div></div>
                ${this.tab === 'about' ? html`<bb-guide .doc=${ABOUT} key="hajj.about" style="--app-color:var(--c)"></bb-guide>` : this.tab === 'umrah' ? this.renderUmrah() : this.tab === 'hajj' ? this.renderHajj() : this.tab === 'ihram' ? this.renderIhram() : this.renderCheck()}
                ${this.tab !== 'check' ? html`<p class="note">${this.t('note')}</p>` : ''}
            </main>
            <bb-verse-modal></bb-verse-modal>`;
    }
}

customElements.get('hajj-app') || customElements.define('hajj-app', HajjApp);
