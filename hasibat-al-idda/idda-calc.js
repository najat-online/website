import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { DAY, CAL, hijri, fromHijri, formatHijri, utcDay } from '../lib/hijri.js';

// <idda-calc>: when a woman's ʿidda ends. After a husband's death: four lunar months and ten days (2:234). After a
// divorce: three cycles if she menstruates (2:228, an estimate from her usual cycle), else three lunar months
// (65:4). Pregnant: until the birth (65:4), with the expected date from her last period (280 days, the usual
// obstetric estimate). Divorced before consummation: no ʿidda (33:49).
// Lunar months are added on the Hijri calendar the site uses (lib/hijri.js). Nothing is stored.
const KINDS = ['death', 'cycles', 'months', 'pregnant', 'before'];

const iso = d => d.toISOString().slice(0, 10);

export class IddaCalc extends I18nElement {
    static properties = { kind: { state: true }, startIso: { state: true }, cycleDays: { state: true }, lmpIso: { state: true } };

    static strings = {
        en: { kind: 'Situation', death: 'Husband died', cycles: 'Divorce, she menstruates', months: 'Divorce, she does not menstruate', pregnant: 'Pregnant (death or divorce)', before: 'Divorce before consummation',
            lmp: 'First day of her last period', due: 'Expected birth, and end of the ʿidda', dueNote: 'An estimate (280 days from the last period): the ʿidda really ends at the birth, earlier or later.',
            widow: 'A pregnant widow’s ʿidda also ends at the birth, even before four months and ten days: Subayʿa al-Aslamiyya gave birth soon after her husband died and the Prophet ﷺ told her she was free to marry (Bukhari 5318, Muslim 1484).',
            upkeep: 'A pregnant divorcee keeps her housing and maintenance until she gives birth (65:6).',
            start: { death: 'Date of death', cycles: 'Date of divorce', months: 'Date of divorce' }, cycle: 'Her usual cycle, in days',
            ends: 'The ʿidda ends', estimate: 'An estimate: it really ends when the third cycle has passed.', left: { one: '1 day left', other: '{n} days left' }, over: 'It has ended.',
            total: { one: '1 day in all', other: '{n} days in all' }, birth: 'It ends with the birth, whenever that is — even a day later.', none: 'There is no ʿidda: she may remarry at once (33:49).',
            rule: { death: 'Four lunar months and ten days (2:234).', cycles: 'Three menstrual cycles (2:228).', months: 'Three lunar months (65:4).' } },
        ar: { kind: 'الحالة', death: 'وفاة الزوج', cycles: 'طلاق، وهي تحيض', months: 'طلاق، وهي لا تحيض', pregnant: 'حامل (وفاة أو طلاق)', before: 'طلاق قبل الدخول',
            lmp: 'أول يوم من آخر حيضة', due: 'الولادة المتوقعة وانقضاء العدة', dueNote: 'تقدير (٢٨٠ يومًا من آخر حيضة): والعدة تنقضي حقيقةً بالوضع، قبله أو بعده.',
            widow: 'والحامل المتوفى عنها زوجها تنقضي عدتها بالوضع ولو قبل أربعة أشهر وعشر: وضعت سبيعة الأسلمية بعد وفاة زوجها بليالٍ فأفتاها النبي ﷺ بأنها قد حلّت (البخاري ٥٣١٨، مسلم ١٤٨٤).',
            upkeep: 'والمطلّقة الحامل لها السكنى والنفقة حتى تضع حملها (الطلاق: ٦).',
            start: { death: 'تاريخ الوفاة', cycles: 'تاريخ الطلاق', months: 'تاريخ الطلاق' }, cycle: 'مدة دورتها المعتادة بالأيام',
            ends: 'تنتهي العدة', estimate: 'تقدير: وحقيقتها انقضاء الحيضة الثالثة.', left: { one: 'بقي يوم واحد', two: 'بقي يومان', few: 'بقي {n} أيام', many: 'بقي {n} يومًا' }, over: 'انقضت.',
            total: { one: 'يوم واحد', two: 'يومان', few: '{n} أيام', many: '{n} يومًا' }, birth: 'تنتهي بالوضع متى كان، ولو بعد يوم.', none: 'لا عدة عليها، فلها أن تتزوج في الحال (الأحزاب: ٤٩).',
            rule: { death: 'أربعة أشهر قمرية وعشرة أيام (البقرة: ٢٣٤).', cycles: 'ثلاثة قروء (البقرة: ٢٢٨).', months: 'ثلاثة أشهر قمرية (الطلاق: ٤).' } },
        fr: { kind: 'Situation', death: 'Décès du mari', cycles: 'Divorce, elle a ses règles', months: 'Divorce, elle n’a pas de règles', pregnant: 'Enceinte (décès ou divorce)', before: 'Divorce avant consommation',
            lmp: 'Premier jour de ses dernières règles', due: 'Naissance attendue, et fin de la ʿidda', dueNote: 'Une estimation (280 jours depuis les dernières règles) : la ʿidda prend réellement fin à l’accouchement, avant ou après.',
            widow: 'La ʿidda de la veuve enceinte prend aussi fin à l’accouchement, même avant quatre mois et dix jours : Subayʿa al-Aslamiyya accoucha peu après la mort de son mari et le Prophète ﷺ lui dit qu’elle était libre de se remarier (Boukhari 5318, Mouslim 1484).',
            upkeep: 'La divorcée enceinte garde son logement et son entretien jusqu’à l’accouchement (65:6).',
            start: { death: 'Date du décès', cycles: 'Date du divorce', months: 'Date du divorce' }, cycle: 'Son cycle habituel, en jours',
            ends: 'La ʿidda prend fin', estimate: 'Une estimation : elle finit réellement quand le troisième cycle est passé.', left: { one: '1 jour restant', other: '{n} jours restants' }, over: 'Elle est terminée.',
            total: { one: '1 jour en tout', other: '{n} jours en tout' }, birth: 'Elle prend fin à l’accouchement, quand qu’il ait lieu — même un jour après.', none: 'Il n’y a pas de ʿidda : elle peut se remarier tout de suite (33:49).',
            rule: { death: 'Quatre mois lunaires et dix jours (2:234).', cycles: 'Trois cycles (2:228).', months: 'Trois mois lunaires (65:4).' } }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #8a5a7a); }
        .end { display: grid; gap: 2px; }
        .end .hij { color: var(--bb-muted); }
    `];

    constructor() {
        super();
        this.kind = 'death';
        this.startIso = iso(utcDay());
        this.cycleDays = 28;
        this.lmpIso = iso(new Date(utcDay().getTime() - 60 * DAY));
    }

    addLunarMonths(date, n) {
        const h = hijri(date);
        const k = h.y * 12 + (h.m - 1) + n;
        return fromHijri(Math.floor(k / 12), (k % 12) + 1, h.d);
    }

    get endDate() {
        const [y, m, d] = this.startIso.split('-').map(Number);
        if (!y || !m || !d) return null;
        const start = new Date(Date.UTC(y, m - 1, d));
        if (this.kind === 'death') return new Date(this.addLunarMonths(start, 4).getTime() + 10 * DAY);
        if (this.kind === 'months') return this.addLunarMonths(start, 3);
        if (this.kind === 'cycles') return new Date(start.getTime() + 3 * Math.max(15, Math.min(60, Number(this.cycleDays) || 28)) * DAY);
        return null;
    }

    render() {
        const dated = ['death', 'cycles', 'months'].includes(this.kind);
        const end = dated ? this.endDate : null;
        const today = utcDay();
        let body;
        if (this.kind === 'pregnant') {
            const [y, m, d] = this.lmpIso.split('-').map(Number);
            const due = y && m && d ? new Date(Date.UTC(y, m - 1, d) + 280 * DAY) : null;
            const left = due ? Math.round((due - today) / DAY) : 0;
            body = html`
                <p class="note">${this.t('birth')} (65:4)</p>
                ${due ? html`<div class="line"><span>${icon('child_friendly')} ${this.t('due')}</span></div>
                    <div class="end"><b class="due">${new Intl.DateTimeFormat(this.locale(), { dateStyle: 'full', timeZone: 'UTC' }).format(due)}</b><span class="hij">${formatHijri(this.locale(CAL), due)}</span></div>
                    <div class="chips"><span class="chip">${left > 0 ? this.tn('left', left) : this.t('over')}</span></div>
                    <p class="note">${this.t('dueNote')}</p>` : ''}
                <p class="note">${this.t('widow')}</p>
                <p class="note">${this.t('upkeep')}</p>`;
        }
        else if (this.kind === 'before') body = html`<p>${this.t('none')}</p>`;
        else if (end) {
            const [y, m, d] = this.startIso.split('-').map(Number);
            const days = Math.round((end - Date.UTC(y, m - 1, d)) / DAY);
            const left = Math.round((end - today) / DAY);
            const greg = new Intl.DateTimeFormat(this.locale(), { dateStyle: 'full', timeZone: 'UTC' }).format(end);
            body = html`
                <p class="note">${this.t('rule')[this.kind]}</p>
                <div class="line"><span>${icon('event')} ${this.t('ends')}</span></div>
                <div class="end"><b class="due">${greg}</b><span class="hij">${formatHijri(this.locale(CAL), end)}</span></div>
                <div class="chips">
                    <span class="chip">${this.tn('total', days)}</span>
                    <span class="chip">${left > 0 ? this.tn('left', left) : this.t('over')}</span>
                </div>
                ${this.kind === 'cycles' ? html`<p class="note">${this.t('estimate')}</p>` : ''}`;
        }
        return html`<div class="card panel">
            <label class="field"><span>${this.t('kind')}</span>
                <select @change=${e => { this.kind = e.target.value; }}>
                    ${KINDS.map(k => html`<option value=${k} ?selected=${this.kind === k}>${this.t(k)}</option>`)}
                </select></label>
            ${dated ? html`<div class="pair">
                <label class="field"><span>${this.t('start')[this.kind]}</span><input type="date" .value=${this.startIso} @input=${e => { this.startIso = e.target.value; }}></label>
                ${this.kind === 'cycles' ? html`<label class="field"><span>${this.t('cycle')}</span><input type="number" inputmode="numeric" min="15" max="60" .value=${String(this.cycleDays)} @input=${e => { this.cycleDays = e.target.value; }}></label>` : ''}
            </div>` : ''}
            ${this.kind === 'pregnant' ? html`<label class="field"><span>${this.t('lmp')}</span><input type="date" .value=${this.lmpIso} @input=${e => { this.lmpIso = e.target.value; }}></label>` : ''}
            <div class="result card">${body}</div>
        </div>`;
    }
}

customElements.get('idda-calc') || customElements.define('idda-calc', IddaCalc);
