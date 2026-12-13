import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store, dayKey } from '../lib/store.js';
import { SILA_KEY, silaWait, daysSince } from '../lib/personal.js';

// <sila-log>: the relatives to keep in touch with, each with how often, and the last visit, call or message. The ones
// whose time has come are on top; «Now» shows a reminder while one is waiting (lib/now.js). On this device only:
// "bb.sila" = [{ id, name, rel, every: days, last: 'YYYY-MM-DD' | null, how: 'visit' | 'call' | 'message' }].
const EVERY = [7, 14, 30, 90];
const HOW = { visit: 'home', call: 'call', message: 'chat' };
const wait = silaWait;

export class SilaLog extends I18nElement {
    static properties = { list: { state: true }, name: { state: true }, rel: { state: true }, every: { state: true }, adding: { state: true } };

    static strings = {
        en: { name: 'Name', rel: 'Relation (optional)', relHint: 'My aunt, my cousin…', every: 'Keep in touch', add: 'Add', addOne: 'Add a relative',
            e7: 'Every week', e14: 'Every two weeks', e30: 'Every month', e90: 'Every three months',
            waiting: { one: '1 relative is waiting to hear from you', other: '{n} relatives are waiting to hear from you' }, allGood: 'Everyone has heard from you recently, al-hamdu lillah.',
            never: 'Not yet', ago: { one: 'yesterday', other: '{n} days ago' }, todayW: 'today', inN: { one: 'in 1 day', other: 'in {n} days' }, late: { one: '1 day late', other: '{n} days late' }, due: 'Now',
            visit: 'Visited', call: 'Called', message: 'Messaged', del: 'Remove', last: 'Last: {w}',
            empty: 'Add your parents, brothers and sisters, grandparents, uncles and aunts, cousins: the site tells you whose turn it is.', privacy: 'Only on this device.' },
        ar: { name: 'الاسم', rel: 'القرابة (اختيارية)', relHint: 'خالتي، ابن عمي…', every: 'أتواصل معه', add: 'أضف', addOne: 'أضف قريبًا',
            e7: 'كل أسبوع', e14: 'كل أسبوعين', e30: 'كل شهر', e90: 'كل ثلاثة أشهر',
            waiting: { one: 'قريب واحد ينتظر أن تتواصل معه', two: 'قريبان ينتظران أن تتواصل معهما', few: '{n} أقارب ينتظرون أن تتواصل معهم', many: '{n} قريبًا ينتظرون أن تتواصل معهم' }, allGood: 'تواصلت مع الجميع مؤخرًا، الحمد لله.',
            never: 'لم تتواصل بعد', ago: { one: 'أمس', two: 'قبل يومين', few: 'قبل {n} أيام', many: 'قبل {n} يومًا' }, todayW: 'اليوم', inN: { one: 'بعد يوم', two: 'بعد يومين', few: 'بعد {n} أيام', many: 'بعد {n} يومًا' }, late: { one: 'متأخر يومًا', two: 'متأخر يومين', few: 'متأخر {n} أيام', many: 'متأخر {n} يومًا' }, due: 'الآن',
            visit: 'زرته', call: 'اتصلت', message: 'راسلته', del: 'احذف', last: 'آخر تواصل: {w}',
            empty: 'أضف والديك وإخوتك وأجدادك وأعمامك وأخوالك وأبناءهم: يخبرك الموقع بمن حان دوره.', privacy: 'على هذا الجهاز فقط.' },
        fr: { name: 'Nom', rel: 'Lien (facultatif)', relHint: 'Ma tante, mon cousin…', every: 'Garder le contact', add: 'Ajouter', addOne: 'Ajouter un proche',
            e7: 'Chaque semaine', e14: 'Toutes les deux semaines', e30: 'Chaque mois', e90: 'Tous les trois mois',
            waiting: { one: '1 proche attend de tes nouvelles', other: '{n} proches attendent de tes nouvelles' }, allGood: 'Tout le monde a eu de tes nouvelles récemment, al-hamdou lillah.',
            never: 'Pas encore', ago: { one: 'hier', other: 'il y a {n} jours' }, todayW: 'aujourd’hui', inN: { one: 'dans 1 jour', other: 'dans {n} jours' }, late: { one: '1 jour de retard', other: '{n} jours de retard' }, due: 'Maintenant',
            visit: 'Visité', call: 'Appelé', message: 'Écrit', del: 'Retirer', last: 'Dernier contact : {w}',
            empty: 'Ajoute tes parents, frères et sœurs, grands-parents, oncles et tantes, cousins : le site te dit à qui c’est le tour.', privacy: 'Seulement sur cet appareil.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #a0522d); }
        form { display: grid; gap: 10px; }
        .head { display: flex; gap: 8px; align-items: center; font-weight: 700; }
        .head .icon { color: var(--ct); }
        ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
        li { display: grid; gap: 6px; padding: 12px; border-radius: 12px; background: var(--bb-surface-2); }
        li.now { background: color-mix(in srgb, var(--c) 12%, var(--bb-surface-2)); }
        .top { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-items: start; }
        .top b { overflow-wrap: anywhere; }
        .top small { display: block; color: var(--bb-muted); font-size: .8rem; }
        .when { font-size: .78rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: var(--bb-elevated); color: var(--bb-muted); white-space: nowrap; }
        li.now .when { background: var(--c); color: #fff; }
        .acts { display: flex; flex-wrap: wrap; gap: 6px; }
        .acts button { font: inherit; font-size: .82rem; min-height: 34px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--bb-border);
            background: var(--bb-elevated); color: var(--bb-text); cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }
        .acts .icon { font-size: 18px; }
        .acts .x { margin-inline-start: auto; padding: 0 8px; color: var(--bb-muted); }
    `];

    constructor() {
        super();
        this.list = store.get(SILA_KEY, []);
        this.name = ''; this.rel = ''; this.every = 30; this.adding = !this.list.length;
    }

    save(l) { this.list = l; store.set(SILA_KEY, l); }

    add(e) {
        e.preventDefault();
        if (!this.name.trim()) return;
        this.save([...this.list, { id: Date.now().toString(36), name: this.name.trim(), rel: this.rel.trim(), every: this.every, last: null, how: null }]);
        this.name = ''; this.rel = '';
    }

    contact(id, how) { this.save(this.list.map(p => (p.id === id ? { ...p, last: dayKey(), how } : p))); }

    when(p) {
        const w = wait(p);
        if (!p.last || w === 0) return this.t('due');
        return w > 0 ? this.tn('inN', w) : this.tn('late', -w);
    }

    lastText(p) {
        if (!p.last) return this.t('never');
        const n = daysSince(p.last);
        return `${p.how ? `${this.t(p.how)} · ` : ''}${n === 0 ? this.t('todayW') : this.tn('ago', n)}`;
    }

    render() {
        const sorted = [...this.list].sort((a, b) => wait(a) - wait(b));
        const waiting = sorted.filter(p => wait(p) <= 0).length;
        return html`<div class="card panel">
            ${this.list.length ? html`<p class="head">${icon(waiting ? 'diversity_1' : 'check_circle')}${waiting ? this.tn('waiting', waiting) : this.t('allGood')}</p>` : ''}
            ${sorted.length ? html`<ol>${sorted.map(p => html`<li class=${wait(p) <= 0 ? 'now' : ''}>
                <div class="top"><span><b>${p.name}</b>${p.rel ? html` <small style="display:inline">· ${p.rel}</small>` : ''}
                    <small>${this.t('last', { w: this.lastText(p) })} · ${this.t(`e${p.every}`)}</small></span>
                    <span class="when">${this.when(p)}</span></div>
                <div class="acts">
                    ${Object.entries(HOW).map(([k, ic]) => html`<button @click=${() => this.contact(p.id, k)}>${icon(ic)}${this.t(k)}</button>`)}
                    <button class="x" @click=${() => this.save(this.list.filter(x => x.id !== p.id))} aria-label=${this.t('del')} title=${this.t('del')}>${icon('close')}</button>
                </div>
            </li>`)}</ol>` : html`<p class="note">${this.t('empty')}</p>`}
            ${this.adding ? html`<form @submit=${this.add}>
                <div class="pair">
                    <label class="field"><span>${this.t('name')}</span><input .value=${this.name} @input=${e => { this.name = e.target.value; }}></label>
                    <label class="field"><span>${this.t('rel')}</span><input .value=${this.rel} placeholder=${this.t('relHint')} @input=${e => { this.rel = e.target.value; }}></label>
                </div>
                <label class="field"><span>${this.t('every')}</span>
                    <select @change=${e => { this.every = Number(e.target.value); }}>${EVERY.map(n => html`<option value=${n} ?selected=${this.every === n}>${this.t(`e${n}`)}</option>`)}</select></label>
                <button class="btn" style="justify-self:start" ?disabled=${!this.name.trim()}>${icon('person_add')}${this.t('add')}</button>
            </form>` : html`<button class="btn ghost" style="justify-self:start" @click=${() => { this.adding = true; }}>${icon('person_add')}${this.t('addOne')}</button>`}
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('sila-log') || customElements.define('sila-log', SilaLog);
