import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, dayKey } from '../lib/store.js';

// <wird-builder>: choose the deeds of your daily wird from a list (or add your own), then tick them each day.
// The days in a row count a day as kept when every chosen deed was done. Kept on the device:
// "bb.wird" = { on: [ids], own: [{ id, label }], done: { 'YYYY-MM-DD': [ids] } }.
const KEY = 'wird';
const T = (en, ar, fr) => ({ en, ar, fr });

const PRESETS = [
    { id: 'sabah', icon: 'wb_twilight', href: '/adhkar-as-sabah/', label: T('Morning adhkar', 'أذكار الصباح', 'Adhkar du matin') },
    { id: 'masa', icon: 'nights_stay', href: '/adhkar-al-masa/', label: T('Evening adhkar', 'أذكار المساء', 'Adhkar du soir') },
    { id: 'quran', icon: 'menu_book', href: '/al-quran-al-karim/', label: T('Read a page of Quran or more', 'قراءة صفحة من القرآن فأكثر', 'Lire une page de Coran ou plus') },
    { id: 'rawatib', icon: 'mosque', href: '/as-sunan-ar-rawatib/', label: T('The twelve rawatib', 'السنن الرواتب الاثنتا عشرة', 'Les douze rawatib') },
    { id: 'duha', icon: 'light_mode', href: '/salat-ad-duha/', label: T('The Duha prayer', 'صلاة الضحى', 'La prière de Duha') },
    { id: 'witr', icon: 'bedtime', href: '/ash-shaf-wal-witr/', label: T('Witr', 'الوتر', 'Le witr') },
    { id: 'istighfar', icon: 'water_drop', href: '/sayyid-al-istighfar/', label: T('Istighfar 100 times', 'الاستغفار مئة مرة', 'L’istighfar 100 fois') },
    { id: 'tasbih', icon: 'radio_button_checked', href: '/al-misbaha/', label: T('«سبحان الله وبحمده» 100 times', '«سبحان الله وبحمده» مئة مرة', '«سبحان الله وبحمده» 100 fois') },
    { id: 'salat', icon: 'favorite', label: T('Blessings on the Prophet ﷺ', 'الصلاة على النبي ﷺ', 'Prières sur le Prophète ﷺ') },
    { id: 'mulk', icon: 'auto_stories', href: '/juz-tabarak/', label: T('Surat al-Mulk before sleep', 'سورة الملك قبل النوم', 'Sourate al-Moulk avant de dormir') },
    { id: 'sleep', icon: 'hotel', href: '/rafiq-an-nawm/', label: T('Adhkar before sleep', 'أذكار النوم', 'Adhkar du coucher') },
    { id: 'sadaqa', icon: 'volunteer_activism', label: T('A charity, even small', 'صدقة ولو قليلة', 'Une aumône, même petite') }
];
const DEFAULT_ON = ['sabah', 'masa', 'quran', 'istighfar'];

export class WirdBuilder extends I18nElement {
    static properties = { wirdState: { state: true }, editing: { state: true }, draftLabel: { state: true } };

    static strings = {
        en: { today: 'Today', edit: 'Choose my wird', doneEdit: 'Done', add: 'Add', own: 'My own deed', empty: 'Choose at least one deed.', of: '{a} of {b} done',
            streak: { one: '1 full day in a row', other: '{n} full days in a row' }, week: 'This week', all: 'Today’s wird is complete. May Allah accept it.', remove: 'Remove',
            tip: 'A little that lasts is better than much that stops: start small and add one deed at a time.' },
        ar: { today: 'اليوم', edit: 'اختر وردي', doneEdit: 'تم', add: 'إضافة', own: 'عمل من اختياري', empty: 'اختر عملًا واحدًا على الأقل.', of: 'أتممت {a} من {b}',
            streak: { one: 'يوم كامل', two: 'يومان كاملان متتابعان', few: '{n} أيام كاملة متتابعة', many: '{n} يومًا كاملًا متتابعًا' }, week: 'هذا الأسبوع', all: 'أتممت ورد اليوم، تقبّل الله منك.', remove: 'حذف',
            tip: 'قليل دائم خير من كثير منقطع: ابدأ بالقليل وزد عملًا بعد عمل.' },
        fr: { today: 'Aujourd’hui', edit: 'Choisir mon wird', doneEdit: 'Terminé', add: 'Ajouter', own: 'Mon œuvre à moi', empty: 'Choisis au moins une œuvre.', of: '{a} sur {b} faits',
            streak: { one: '1 jour complet d’affilée', other: '{n} jours complets d’affilée' }, week: 'Cette semaine', all: 'Le wird du jour est complet. Qu’Allah l’accepte.', remove: 'Retirer',
            tip: 'Peu mais constant vaut mieux que beaucoup puis rien : commence petit et ajoute une œuvre à la fois.' }
    };

    static styles = [base, css`
        :host { display: block; --c: var(--app-color, #4a7a5a); }
        .card { padding: 14px; display: grid; gap: 10px; margin-bottom: 12px; }
        .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .bar { height: 8px; border-radius: 999px; background: var(--bb-surface-2); overflow: hidden; }
        .bar i { display: block; height: 100%; background: var(--c); transition: width .3s; }
        ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        li { display: grid; grid-template-columns: auto 1fr auto; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: var(--bb-surface-2); }
        li.done { background: color-mix(in srgb, var(--c) 16%, var(--bb-surface)); }
        li.done span.l { text-decoration: line-through; text-decoration-color: color-mix(in srgb, var(--c) 60%, transparent); }
        input[type=checkbox] { width: 22px; height: 22px; accent-color: var(--c); margin: 0; }
        li a { color: var(--bb-muted); display: inline-flex; }
        .week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; }
        .week div { display: grid; gap: 4px; justify-items: center; font-size: .72rem; color: var(--bb-muted); }
        .week i { width: 26px; height: 26px; border-radius: 50%; background: var(--bb-surface-2); display: block; }
        .week i.part { background: color-mix(in srgb, var(--c) 35%, var(--bb-surface-2)); }
        .week i.full { background: var(--c); }
        .addrow { display: flex; gap: 6px; }
        .addrow input { flex: 1; font: inherit; padding: 9px 12px; border-radius: 10px; border: 1px solid var(--bb-surface-2); background: var(--bb-surface); color: inherit; }
        .muted { color: var(--bb-muted); font-size: .85rem; margin: 0; line-height: 1.7; }
    `];

    constructor() {
        super();
        this.wirdState = { on: DEFAULT_ON, own: [], done: {}, ...store.get(KEY, {}) };
        this.editing = false; this.draftLabel = '';
    }

    save(s) { this.wirdState = s; store.set(KEY, s); }

    get items() {
        return [...PRESETS, ...this.wirdState.own.map(o => ({ ...o, icon: 'star', own: true }))].filter(x => this.wirdState.on.includes(x.id));
    }

    label(x) { return typeof x.label === 'string' ? x.label : pick(x.label, this.lang); }

    toggleOn(id) {
        const on = this.wirdState.on.includes(id) ? this.wirdState.on.filter(x => x !== id) : [...this.wirdState.on, id];
        this.save({ ...this.wirdState, on });
    }

    toggleDone(id) {
        const k = dayKey(), cur = this.wirdState.done[k] || [];
        const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
        this.save({ ...this.wirdState, done: { ...this.wirdState.done, [k]: next } });
    }

    addOwn() {
        const label = this.draftLabel.trim();
        if (!label) return;
        const id = 'own' + Date.now().toString(36);
        this.save({ ...this.wirdState, own: [...this.wirdState.own, { id, label }], on: [...this.wirdState.on, id] });
        this.draftLabel = '';
    }

    removeOwn(id) {
        this.save({ ...this.wirdState, own: this.wirdState.own.filter(o => o.id !== id), on: this.wirdState.on.filter(x => x !== id) });
    }

    ratio(k) {
        const ids = this.items.map(x => x.id);
        if (!ids.length) return 0;
        const d = (this.wirdState.done[k] || []).filter(x => ids.includes(x)).length;
        return d / ids.length;
    }

    get streak() {
        let n = 0; const d = new Date();
        if (this.ratio(dayKey(d)) < 1) d.setDate(d.getDate() - 1);
        while (this.ratio(dayKey(d)) >= 1) { n++; d.setDate(d.getDate() - 1); }
        return n;
    }

    renderEdit() {
        return html`
            <ul>
                ${PRESETS.map(x => html`<li><input type="checkbox" .checked=${this.wirdState.on.includes(x.id)} @change=${() => this.toggleOn(x.id)}>
                    <span class="l">${this.label(x)}</span>${icon(x.icon)}</li>`)}
                ${this.wirdState.own.map(x => html`<li><input type="checkbox" .checked=${this.wirdState.on.includes(x.id)} @change=${() => this.toggleOn(x.id)}>
                    <span class="l">${x.label}</span><button class="btn ghost" aria-label=${this.t('remove')} @click=${() => this.removeOwn(x.id)}>${icon('delete')}${this.t('remove')}</button></li>`)}
            </ul>
            <div class="addrow">
                <input .value=${this.draftLabel} maxlength="80" placeholder=${this.t('own')} @input=${e => (this.draftLabel = e.target.value)} @keydown=${e => e.key === 'Enter' && this.addOwn()}>
                <button class="btn" @click=${() => this.addOwn()}>${icon('add')}${this.t('add')}</button>
            </div>`;
    }

    render() {
        const k = dayKey(), done = this.wirdState.done[k] || [], items = this.items;
        const n = items.filter(x => done.includes(x.id)).length;
        const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
        const wd = new Intl.DateTimeFormat(this.locale(), { weekday: 'narrow' });
        return html`
            <div class="card">
                <div class="top">
                    <b>${this.editing ? this.t('edit') : this.t('today')}</b>
                    <button class="btn ghost" @click=${() => (this.editing = !this.editing)}>${icon(this.editing ? 'check' : 'tune')}${this.editing ? this.t('doneEdit') : this.t('edit')}</button>
                </div>
                ${this.editing ? this.renderEdit() : !items.length ? html`<p class="muted">${this.t('empty')}</p>` : html`
                    <div class="bar"><i style="width:${Math.round(100 * n / items.length)}%"></i></div>
                    <p class="muted">${this.t('of', { a: this.num(n), b: this.num(items.length) })}</p>
                    <ul>${items.map(x => html`<li class=${done.includes(x.id) ? 'done' : ''}>
                        <input type="checkbox" .checked=${done.includes(x.id)} @change=${() => this.toggleDone(x.id)} aria-label=${this.label(x)}>
                        <span class="l">${this.label(x)}</span>
                        ${x.href ? html`<a href=${x.href} aria-label=${this.label(x)}>${icon('open_in_new')}</a>` : html`<span></span>`}</li>`)}</ul>
                    ${n === items.length ? html`<p class="muted">${this.t('all')}</p>` : ''}`}
            </div>
            <div class="card">
                <div class="top"><b>${this.t('week')}</b><span class="chip">${icon('local_fire_department')}${this.tn('streak', this.streak)}</span></div>
                <div class="week">${days.map(d => { const r = this.ratio(dayKey(d)); return html`<div><i class=${r >= 1 ? 'full' : r > 0 ? 'part' : ''}></i>${wd.format(d)}</div>`; })}</div>
                <p class="muted">${this.t('tip')}</p>
            </div>`;
    }
}

customElements.get('wird-builder') || customElements.define('wird-builder', WirdBuilder);
