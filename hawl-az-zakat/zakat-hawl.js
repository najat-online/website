import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { CAL, formatHijri, utcDay } from '../lib/hijri.js';
import { HAWL_KEY, hawlState, iso } from '../lib/hawl.js';

// <zakat-hawl>: the user's zakat year. Give the day the wealth reached the nisab; it shows the Hijri day zakat falls
// due each year, the days left and how far the year has gone, a reminder on the day (also in «Now»), and the years
// marked paid. If the wealth fell below the nisab, the year starts again. All on this device (lib/hawl.js).
export class ZakatHawl extends I18nElement {
    static properties = { data: { state: true }, editing: { state: true }, draft: { state: true }, restart: { state: true } };

    static strings = {
        en: { startQ: 'The day my wealth reached the nisab', startHint: 'Not sure of the exact day? Take the closest one you know, or a day you will remember (1 Ramadan, for instance), and keep to it every year.',
            set: 'Start my zakat year', today: 'From today', left: { one: '1 day left', other: '{n} days left' }, dueOn: 'Zakat falls due on', began: 'This year began on',
            dueNow: 'Your zakat year is complete today', owed: 'Your zakat for the year that ended on {d} is due', owedHint: 'Work out what you own today with the calculator, pay it, then mark it here.',
            calc: 'Calculate the amount', paid: 'I have paid it', paidList: 'Years paid', fell: 'My wealth fell below the nisab', fellQ: 'Start the year again from the day it reached the nisab again?', yes: 'Start again from today', other: 'Choose the day', cancel: 'Cancel', change: 'Change the day',
            years: { one: '1 year paid', other: '{n} years paid' }, privacy: 'Only on this device.', remind: 'On the day, a reminder also shows in «Now» on the home page.' },
        ar: { startQ: 'اليوم الذي بلغ فيه مالي النصاب', startHint: 'لا تعرف اليوم بالضبط؟ خذ أقرب يوم تعرفه، أو يومًا تتذكره (أول رمضان مثلًا)، والتزم به كل عام.',
            set: 'ابدأ حول زكاتي', today: 'من اليوم', left: { one: 'بقي يوم واحد', two: 'بقي يومان', few: 'بقيت {n} أيام', many: 'بقي {n} يومًا' }, dueOn: 'تجب الزكاة في', began: 'بدأ هذا الحول في',
            dueNow: 'حال حول زكاتك اليوم', owed: 'زكاة الحول الذي تمّ في {d} واجبة عليك', owedHint: 'احسب ما تملكه اليوم بالحاسبة، وأخرجه، ثم علّمه هنا.',
            calc: 'احسب المقدار', paid: 'أخرجتها', paidList: 'الأحوال المؤدّاة', fell: 'نقص مالي عن النصاب', fellQ: 'تبدأ الحول من جديد من يوم بلوغه النصاب مرة أخرى؟', yes: 'ابدأ من جديد من اليوم', other: 'اختر اليوم', cancel: 'إلغاء', change: 'غيّر اليوم',
            years: { one: 'حول واحد مؤدّى', two: 'حولان مؤدّيان', few: '{n} أحوال مؤدّاة', many: '{n} حولًا مؤدّى' }, privacy: 'على هذا الجهاز فقط.', remind: 'يوم الوجوب يظهر تنبيه أيضًا في «الآن» في الصفحة الرئيسية.' },
        fr: { startQ: 'Le jour où mes biens ont atteint le nisab', startHint: 'Pas sûr du jour exact ? Prends le plus proche que tu connais, ou un jour dont tu te souviendras (le 1er Ramadan par exemple), et tiens-t’y chaque année.',
            set: 'Commencer mon année de zakat', today: 'À partir d’aujourd’hui', left: { one: 'Encore 1 jour', other: 'Encore {n} jours' }, dueOn: 'La zakat est due le', began: 'Cette année a commencé le',
            dueNow: 'Ton année de zakat est complète aujourd’hui', owed: 'Ta zakat de l’année terminée le {d} est due', owedHint: 'Calcule ce que tu possèdes aujourd’hui avec le calculateur, verse-la, puis marque-la ici.',
            calc: 'Calculer le montant', paid: 'Je l’ai versée', paidList: 'Années versées', fell: 'Mes biens sont passés sous le nisab', fellQ: 'Recommencer l’année à partir du jour où ils atteignent de nouveau le nisab ?', yes: 'Recommencer aujourd’hui', other: 'Choisir le jour', cancel: 'Annuler', change: 'Changer le jour',
            years: { one: '1 année versée', other: '{n} années versées' }, privacy: 'Seulement sur cet appareil.', remind: 'Le jour venu, un rappel s’affiche aussi dans « Maintenant » sur la page d’accueil.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #2f7d5b); }
        .big { display: grid; gap: 4px; text-align: center; padding: 6px 0; }
        .big b { font-size: 2.2rem; color: var(--ct); line-height: 1.2; }
        .big span { color: var(--bb-muted); }
        .dates { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .dates div { padding: 10px 12px; border-radius: 12px; background: var(--bb-surface-2); display: grid; gap: 2px; }
        .dates small { color: var(--bb-muted); font-size: .8rem; }
        .dates b { font-size: .95rem; }
        .dates i { font-style: normal; color: var(--bb-muted); font-size: .82rem; }
        .alert { display: grid; gap: 8px; padding: 12px 14px; border-radius: var(--bb-radius); background: color-mix(in srgb, #c08a2a 16%, transparent); }
        .alert b { display: flex; gap: 8px; align-items: center; }
        .row { display: flex; flex-wrap: wrap; gap: 8px; }
        ul { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px; }
        ul li { padding: 4px 10px; border-radius: 999px; background: var(--bb-surface-2); font-size: .85rem; }
        @media (max-width: 380px) { .dates { grid-template-columns: 1fr; } }
    `];

    constructor() {
        super();
        this.data = store.get(HAWL_KEY, null);
        this.editing = !this.data?.start; this.draft = iso(utcDay()); this.restart = false;
    }

    save(d) { this.data = d; store.set(HAWL_KEY, d); }

    begin(day) { this.save({ start: day, paid: [] }); this.editing = false; this.restart = false; }

    markPaid(d) { this.save({ ...this.data, paid: [...new Set([...(this.data.paid || []), iso(d)])].sort() }); }

    hij(d) { return formatHijri(this.locale(CAL), d); }
    greg(d) { return new Intl.DateTimeFormat(this.locale('gregory'), { dateStyle: 'long', timeZone: 'UTC' }).format(d); }

    renderForm() {
        const max = iso(utcDay());
        return html`<form @submit=${e => { e.preventDefault(); if (this.draft) this.begin(this.draft); }}>
            <label class="field"><span>${this.t('startQ')}</span>
                <input type="date" max=${max} .value=${this.draft} @input=${e => { this.draft = e.target.value; }}></label>
            ${this.draft ? html`<p class="note">${this.hij(new Date(`${this.draft}T00:00:00Z`))}</p>` : ''}
            <p class="note">${this.t('startHint')}</p>
            <div class="row" style="margin-top:8px">
                <button class="btn" ?disabled=${!this.draft || this.draft > max}>${icon('event_available')}${this.t('set')}</button>
                ${this.data?.start ? html`<button type="button" class="btn ghost" @click=${() => { this.editing = false; }}>${this.t('cancel')}</button>` : ''}
            </div>
        </form>`;
    }

    render() {
        const s = !this.editing && hawlState(this.data);
        if (!s) return html`<div class="card panel">${this.renderForm()}</div>`;
        const paid = this.data.paid || [];
        return html`<div class="card panel">
            ${s.owed || s.dueToday ? html`<div class="alert" role="status">
                <b>${icon('notifications_active')}${s.dueToday ? this.t('dueNow') : this.t('owed', { d: this.hij(s.owed) })}</b>
                <p class="note" style="color:var(--bb-text)">${this.t('owedHint')}</p>
                <div class="row">
                    <a class="btn" href="/az-zakat/">${icon('calculate')}${this.t('calc')}</a>
                    <button class="btn ghost" @click=${() => this.markPaid(s.dueToday ? s.next : s.owed)}>${icon('check')}${this.t('paid')}</button>
                </div>
            </div>` : ''}
            <div class="big">
                <b>${s.dueToday ? '✓' : this.tn('left', s.daysLeft)}</b>
                <div class="bar"><i style="width:${Math.round(s.part * 100)}%"></i></div>
            </div>
            <div class="dates">
                <div><small>${this.t('began')}</small><b>${this.hij(s.from)}</b><i>${this.greg(s.from)}</i></div>
                <div><small>${this.t('dueOn')}</small><b>${this.hij(s.next)}</b><i>${this.greg(s.next)}</i></div>
            </div>
            ${!s.owed && !s.dueToday ? html`<div class="row"><a class="btn ghost" href="/az-zakat/">${icon('calculate')}${this.t('calc')}</a></div>` : ''}
            ${paid.length ? html`<b>${this.t('paidList')} · ${this.tn('years', paid.length)}</b>
                <ul>${paid.map(p => html`<li>${this.hij(new Date(`${p}T00:00:00Z`))}</li>`)}</ul>` : ''}
            ${this.restart ? html`<div class="tint" style="display:grid;gap:8px">
                <p class="note" style="color:var(--bb-text)">${this.t('fellQ')}</p>
                <div class="row">
                    <button class="btn" @click=${() => this.begin(iso(utcDay()))}>${this.t('yes')}</button>
                    <button class="btn ghost" @click=${() => { this.editing = true; this.restart = false; }}>${this.t('other')}</button>
                    <button class="btn ghost" @click=${() => { this.restart = false; }}>${this.t('cancel')}</button>
                </div>
            </div>` : html`<div class="row">
                <button class="btn ghost" @click=${() => { this.restart = true; }}>${icon('trending_down')}${this.t('fell')}</button>
                <button class="btn ghost" @click=${() => { this.draft = this.data.start; this.editing = true; }}>${icon('edit_calendar')}${this.t('change')}</button>
            </div>`}
            <p class="note">${icon('lock')} ${this.t('privacy')} ${this.t('remind')}</p>
        </div>`;
    }
}

customElements.get('zakat-hawl') || customElements.define('zakat-hawl', ZakatHawl);
