import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, dayKey } from '../lib/store.js';

// <shukr-journal>: three blessings written each day, the days in a row, and the past days to read again.
// Kept on the device only: "bb.shukr.journal" = { 'YYYY-MM-DD': ['…', '…', '…'] }.
const KEY = 'shukr.journal';

export class ShukrJournal extends I18nElement {
    static properties = { journal: { state: true }, pastOpen: { state: true } };

    static strings = {
        en: { today: 'Today I thank Allah for…', ph: 'A blessing, big or small', streak: { one: '1 day in a row', other: '{n} days in a row' }, total: { one: '1 blessing written', other: '{n} blessings written' },
            past: 'My past days', none: 'Your past days will appear here.', say: 'Then say: «الْحَمْدُ لِلَّهِ».', del: 'Delete this day', privacy: 'Stays on this device only.' },
        ar: { today: 'اليوم أحمد الله على…', ph: 'نعمة، كبيرة أو صغيرة', streak: { one: 'يوم واحد متتابع', two: 'يومان متتابعان', few: '{n} أيام متتابعة', many: '{n} يومًا متتابعًا' }, total: { one: 'نعمة واحدة مكتوبة', two: 'نعمتان مكتوبتان', few: '{n} نعم مكتوبة', many: '{n} نعمة مكتوبة' },
            past: 'أيامي الماضية', none: 'ستظهر أيامك الماضية هنا.', say: 'ثم قل: «الْحَمْدُ لِلَّهِ».', del: 'حذف هذا اليوم', privacy: 'يبقى على هذا الجهاز فقط.' },
        fr: { today: 'Aujourd’hui je remercie Allah pour…', ph: 'Un bienfait, grand ou petit', streak: { one: '1 jour d’affilée', other: '{n} jours d’affilée' }, total: { one: '1 bienfait écrit', other: '{n} bienfaits écrits' },
            past: 'Mes jours passés', none: 'Tes jours passés apparaîtront ici.', say: 'Puis dis : «الْحَمْدُ لِلَّهِ».', del: 'Supprimer ce jour', privacy: 'Reste sur cet appareil uniquement.' }
    };

    static styles = [base, css`
        :host { display: block; --c: var(--app-color, #7a8a3a); }
        .card { padding: 14px; display: grid; gap: 10px; margin-bottom: 12px; }
        label { display: grid; grid-template-columns: 28px 1fr; gap: 8px; align-items: center; }
        label span { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; font-size: .85rem;
            background: color-mix(in srgb, var(--c) 16%, transparent); color: var(--c); }
        input { width: 100%; font: inherit; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--bb-border, var(--bb-surface-2)); background: var(--bb-surface); color: inherit; }
        input:focus { outline: 2px solid var(--c); outline-offset: 0; }
        .chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .muted { color: var(--bb-muted); font-size: .85rem; margin: 0; line-height: 1.7; }
        details { border-top: 1px solid var(--bb-surface-2); padding-top: 8px; }
        details summary { cursor: pointer; font-weight: 600; }
        .day { padding: 8px 0; border-bottom: 1px dashed var(--bb-surface-2); display: grid; gap: 4px; }
        .day header { display: flex; justify-content: space-between; align-items: center; gap: 8px; color: var(--bb-muted); font-size: .82rem; }
        .day ul { margin: 0; padding-inline-start: 20px; line-height: 1.7; }
    `];

    constructor() {
        super();
        this.journal = store.get(KEY, {});
    }

    get today() { return dayKey(); }

    write(i, v) {
        const k = this.today, cur = [...(this.journal[k] || ['', '', ''])];
        cur[i] = v;
        const j = { ...this.journal };
        if (cur.some(x => x.trim())) j[k] = cur; else delete j[k];
        this.journal = j; store.set(KEY, j);
    }

    remove(k) {
        const j = { ...this.journal }; delete j[k];
        this.journal = j; store.set(KEY, j);
    }

    get streak() {
        let n = 0; const d = new Date();
        if (!this.journal[dayKey(d)]) d.setDate(d.getDate() - 1);  // today not written yet: count up to yesterday
        while (this.journal[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
        return n;
    }

    render() {
        const k = this.today, cur = this.journal[k] || ['', '', ''];
        const past = Object.keys(this.journal).filter(x => x !== k).sort().reverse();
        const total = Object.values(this.journal).flat().filter(x => x.trim()).length;
        const fmt = new Intl.DateTimeFormat(this.locale(), { weekday: 'long', day: 'numeric', month: 'long' });
        return html`
            <div class="card">
                <b>${this.t('today')}</b>
                ${[0, 1, 2].map(i => html`<label><span>${this.num(i + 1)}</span>
                    <input .value=${cur[i] || ''} placeholder=${this.t('ph')} maxlength="200" @change=${e => this.write(i, e.target.value)}></label>`)}
                <p class="muted">${this.t('say')}</p>
                <div class="chips">
                    <span class="chip">${icon('local_fire_department')}${this.tn('streak', this.streak)}</span>
                    <span class="chip">${this.tn('total', total)}</span>
                </div>
                <details>
                    <summary>${this.t('past')}</summary>
                    ${past.length ? past.slice(0, 60).map(d => html`<div class="day">
                        <header><span>${fmt.format(new Date(d + 'T12:00:00'))}</span>
                            <button class="btn ghost" @click=${() => this.remove(d)} aria-label=${this.t('del')}>${icon('delete')}${this.t('del')}</button></header>
                        <ul>${this.journal[d].filter(x => x.trim()).map(x => html`<li>${x}</li>`)}</ul>
                    </div>`) : html`<p class="muted">${this.t('none')}</p>`}
                </details>
                <p class="muted">${icon('lock')} ${this.t('privacy')}</p>
            </div>`;
    }
}

customElements.get('shukr-journal') || customElements.define('shukr-journal', ShukrJournal);
