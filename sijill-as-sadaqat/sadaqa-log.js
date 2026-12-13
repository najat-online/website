import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store, dayKey } from '../lib/store.js';
import { SADAQA_KEY, weekOf } from '../lib/personal.js';

// <sadaqa-log>: a private record of what the user gives, with this month's count and total, the weeks in a row with a
// sadaqa, and a regular day ("the most beloved deeds are the most regular, even if small"). On the chosen day, «Now»
// reminds until something is given (lib/now.js), and the week's harvest counts the week's sadaqat.
// "bb.sadaqa.log" = { items: [{ id, at: 'YYYY-MM-DD', kind, amount, note }], habit: null | 0–6 (weekday) | 7 (every day), cur }.
const KINDS = { money: 'payments', food: 'restaurant', clothes: 'checkroom', help: 'handshake', smile: 'sentiment_satisfied', other: 'volunteer_activism' };
const DAYS = [7, 5, 1, 4, 6, 0, 2, 3];   // every day, then Friday, Monday, Thursday and the other days
const parse = k => new Date(`${k}T12:00:00`);

export class SadaqaLog extends I18nElement {
    static properties = { data: { state: true }, kind: { state: true }, amount: { state: true }, note: { state: true }, all: { state: true } };

    static strings = {
        en: { what: 'What I gave', amount: 'Amount (optional)', note: 'Note (optional)', noteHint: 'For whom, for what…', add: 'Add',
            money: 'Money', food: 'Food', clothes: 'Clothes', help: 'Help, time', smile: 'A smile, a kind word', other: 'Other',
            month: 'This month', count: { one: '1 sadaqa', other: '{n} sadaqat' }, total: 'Total', inRow: 'weeks in a row',
            habit: 'My regular day', none: 'None', every: 'Every day', thisWeek: 'This week: given, al-hamdu lillah', notYet: 'Not yet this week', todayDone: 'Today: given', todayNot: 'Nothing yet today',
            cur: 'Currency', recent: 'Recent', showAll: 'Show all', del: 'Delete', empty: 'Nothing yet. Even half a date counts: write the first one.',
            privacy: 'Only on this device. Kept to see your own regularity, not to count it against anyone.' },
        ar: { what: 'ما تصدّقت به', amount: 'المبلغ (اختياري)', note: 'ملاحظة (اختيارية)', noteHint: 'لمن، لأي شيء…', add: 'أضف',
            money: 'مال', food: 'طعام', clothes: 'لباس', help: 'عون، وقت', smile: 'تبسّم، كلمة طيبة', other: 'غير ذلك',
            month: 'هذا الشهر', count: { one: 'صدقة واحدة', two: 'صدقتان', few: '{n} صدقات', many: '{n} صدقة' }, total: 'المجموع', inRow: 'أسابيع متتابعة',
            habit: 'يومي الثابت', none: 'لا شيء', every: 'كل يوم', thisWeek: 'هذا الأسبوع: تصدّقت، الحمد لله', notYet: 'لم تتصدّق هذا الأسبوع بعد', todayDone: 'اليوم: تصدّقت', todayNot: 'لا صدقة اليوم بعد',
            cur: 'العملة', recent: 'الأخيرة', showAll: 'أظهر الكل', del: 'احذف', empty: 'لا شيء بعد. ولو شقّ تمرة: اكتب أول صدقة.',
            privacy: 'على هذا الجهاز فقط. لترى مداومتك أنت، لا لتمنّ بها.' },
        fr: { what: 'Ce que j’ai donné', amount: 'Montant (facultatif)', note: 'Note (facultative)', noteHint: 'Pour qui, pour quoi…', add: 'Ajouter',
            money: 'Argent', food: 'Nourriture', clothes: 'Vêtements', help: 'Aide, temps', smile: 'Un sourire, un bon mot', other: 'Autre',
            month: 'Ce mois-ci', count: { one: '1 aumône', other: '{n} aumônes' }, total: 'Total', inRow: 'semaines d’affilée',
            habit: 'Mon jour régulier', none: 'Aucun', every: 'Chaque jour', thisWeek: 'Cette semaine : donné, al-hamdou lillah', notYet: 'Pas encore cette semaine', todayDone: 'Aujourd’hui : donné', todayNot: 'Rien encore aujourd’hui',
            cur: 'Devise', recent: 'Récentes', showAll: 'Tout afficher', del: 'Supprimer', empty: 'Rien encore. Même une moitié de datte compte : écris la première.',
            privacy: 'Seulement sur cet appareil. Pour voir ta propre régularité, non pour la reprocher à quiconque.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #2f7d5b); }
        form { display: grid; gap: 10px; }
        .kinds { display: flex; flex-wrap: wrap; gap: 6px; }
        .kinds button { font: inherit; font-size: .85rem; min-height: 36px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--bb-border);
            background: var(--bb-elevated); color: var(--bb-text); cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }
        .kinds button[aria-pressed="true"] { background: color-mix(in srgb, var(--c) 16%, transparent); border-color: var(--c); color: var(--ct); font-weight: 700; }
        .kinds .icon { font-size: 18px; }
        .habit { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; align-items: center; }
        .habitst { display: flex; gap: 6px; align-items: center; font-size: .9rem; }
        .habitst.ok { color: var(--ct); font-weight: 700; }
        ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        li { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 10px; align-items: center; padding: 8px 10px; border-radius: 12px; background: var(--bb-surface-2); }
        li > .icon { color: var(--ct); }
        li small { display: block; color: var(--bb-muted); font-size: .8rem; }
        li p { margin: 0; overflow-wrap: anywhere; }
        .x { width: 36px; height: 36px; border: 0; border-radius: 50%; background: none; color: var(--bb-muted); cursor: pointer; display: grid; place-items: center; }
        h3 { margin: 0; font-size: 1rem; }
    `];

    constructor() {
        super();
        this.data = { items: [], habit: null, cur: '', ...store.get(SADAQA_KEY, {}) };
        this.kind = 'money'; this.amount = ''; this.note = ''; this.all = false;
    }

    save(d) { this.data = d; store.set(SADAQA_KEY, d); }

    add(e) {
        e.preventDefault();
        const amount = parseFloat(String(this.amount).replace(',', '.'));
        const item = { id: Date.now().toString(36), at: dayKey(), kind: this.kind, amount: amount > 0 ? amount : null, note: this.note.trim() };
        this.save({ ...this.data, items: [item, ...this.data.items] });
        this.amount = ''; this.note = '';
    }

    /** Weeks in a row (Saturday to Friday) with at least one sadaqa, ending this week or last week. */
    streak() {
        const weeks = new Set(this.data.items.map(i => weekOf(i.at)));
        const d = parse(weekOf(dayKey()));
        if (!weeks.has(dayKey(d))) d.setDate(d.getDate() - 7);
        let n = 0;
        while (weeks.has(dayKey(d))) { n++; d.setDate(d.getDate() - 7); }
        return n;
    }

    money(n) { return new Intl.NumberFormat(this.locale(), { maximumFractionDigits: 2 }).format(n) + (this.data.cur ? ` ${this.data.cur}` : ''); }
    date(k) { return new Intl.DateTimeFormat(this.locale('gregory'), { day: 'numeric', month: 'short' }).format(parse(k)); }
    dayName(d) { return d === 7 ? this.t('every') : new Intl.DateTimeFormat(this.locale(), { weekday: 'long' }).format(new Date(2024, 0, 7 + d)); }

    render() {
        const d = this.data, today = dayKey(), month = today.slice(0, 7);
        const inMonth = d.items.filter(i => i.at.startsWith(month)), total = inMonth.reduce((s, i) => s + (i.amount || 0), 0);
        const streak = this.streak();
        const givenWeek = d.items.some(i => weekOf(i.at) === weekOf(today)), givenToday = d.items.some(i => i.at === today);
        const ok = d.habit === 7 ? givenToday : givenWeek;
        const list = this.all ? d.items : d.items.slice(0, 8);
        return html`<div class="card panel">
            <form @submit=${this.add}>
                <span class="note">${this.t('what')}</span>
                <div class="kinds" role="group">${Object.entries(KINDS).map(([k, ic]) => html`<button type="button" aria-pressed=${this.kind === k} @click=${() => { this.kind = k; }}>${icon(ic)}${this.t(k)}</button>`)}</div>
                <div class="pair">
                    <label class="field"><span>${this.t('amount')}</span><input inputmode="decimal" .value=${this.amount} @input=${e => { this.amount = e.target.value; }}></label>
                    <label class="field"><span>${this.t('note')}</span><input .value=${this.note} placeholder=${this.t('noteHint')} @input=${e => { this.note = e.target.value; }}></label>
                </div>
                <button class="btn" style="justify-self:start">${icon('add')}${this.t('add')}</button>
            </form>
            <div class="stats">
                <div><b>${this.num(inMonth.length)}</b><small>${this.t('month')}</small></div>
                ${total ? html`<div><b>${this.money(total)}</b><small>${this.t('total')}</small></div>` : ''}
                <div><b>${this.num(streak)}</b><small>${this.t('inRow')}</small></div>
            </div>
            <div class="habit">
                <label class="field"><span>${this.t('habit')}</span>
                    <select @change=${e => this.save({ ...d, habit: e.target.value === '' ? null : Number(e.target.value) })}>
                        <option value="" ?selected=${d.habit == null}>${this.t('none')}</option>
                        ${DAYS.map(x => html`<option value=${x} ?selected=${d.habit === x}>${this.dayName(x)}</option>`)}
                    </select></label>
                <label class="field" style="width:6em"><span>${this.t('cur')}</span><input .value=${d.cur || ''} maxlength="6" @change=${e => this.save({ ...d, cur: e.target.value.trim() })}></label>
            </div>
            ${d.habit != null ? html`<p class="habitst ${ok ? 'ok' : ''}">${icon(ok ? 'check_circle' : 'schedule')}${d.habit === 7 ? this.t(ok ? 'todayDone' : 'todayNot') : this.t(ok ? 'thisWeek' : 'notYet')}</p>` : ''}
            <h3>${this.t('recent')}</h3>
            ${d.items.length ? html`<ol>${list.map(i => html`<li>
                ${icon(KINDS[i.kind] || 'volunteer_activism')}
                <span><p>${this.t(i.kind)}${i.amount ? ` · ${this.money(i.amount)}` : ''}</p><small>${this.date(i.at)}${i.note ? ` · ${i.note}` : ''}</small></span>
                <button class="x" @click=${() => this.save({ ...d, items: d.items.filter(x => x.id !== i.id) })} aria-label=${this.t('del')} title=${this.t('del')}>${icon('close')}</button>
            </li>`)}</ol>
            ${d.items.length > 8 && !this.all ? html`<button class="btn ghost" style="justify-self:start" @click=${() => { this.all = true; }}>${this.t('showAll')} · ${this.num(d.items.length)}</button>` : ''}`
            : html`<p class="note">${this.t('empty')}</p>`}
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('sadaqa-log') || customElements.define('sadaqa-log', SadaqaLog);
