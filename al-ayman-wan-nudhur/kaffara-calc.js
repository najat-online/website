import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';

// <kaffara-calc>: what an expiation costs. For a broken oath or vow: ten poor people fed (or clothed), else
// three days of fasting (5:89; Muslim 1645). For intercourse in a Ramadan day: sixty days of fasting in a row,
// else sixty poor people fed (Bukhari 1936). The meal price is remembered on the device: "bb.kaffara.price".
const KEY = 'kaffara.price';

export class KaffaraCalc extends I18nElement {
    static properties = { kind: { state: true }, mealPrice: { state: true }, times: { state: true } };

    static strings = {
        en: { oath: 'Broken oath or vow', ramadan: 'Intercourse in a Ramadan day', price: 'Price of one average meal', times: 'How many?', feed: 'Feed {n} poor people', total: 'Total to give', or: 'If you cannot:', fast3: 'fast 3 days', fast60: 'fast 60 days in a row', first: 'First:', each: 'Each is a separate expiation, unless the oaths were on one and the same matter.', note: 'In your own currency. You may also give each poor person staple food, or clothe ten people instead.', mul: '{a} × {b}' },
        ar: { oath: 'يمين أو نذر حنثت فيه', ramadan: 'الجماع في نهار رمضان', price: 'ثمن وجبة متوسطة واحدة', times: 'كم مرة؟', feed: 'إطعام {n} مسكين', total: 'المجموع', or: 'فإن لم تستطع:', fast3: 'صيام ٣ أيام', fast60: 'صيام شهرين متتابعين', first: 'أولًا:', each: 'لكل يمين كفارة، إلا إذا كانت الأيمان على شيء واحد.', note: 'بعملتك. ولك أن تعطي كل مسكين من قوت البلد، أو تكسو عشرة مساكين بدل الإطعام.', mul: '{a} × {b}' },
        fr: { oath: 'Serment ou vœu rompu', ramadan: 'Rapport un jour de Ramadan', price: 'Prix d’un repas moyen', times: 'Combien de fois ?', feed: 'Nourrir {n} pauvres', total: 'Total à donner', or: 'Si tu ne peux pas :', fast3: 'jeûner 3 jours', fast60: 'jeûner 60 jours d’affilée', first: 'D’abord :', each: 'Chaque serment a son expiation, sauf s’ils portaient sur une seule et même chose.', note: 'Dans ta monnaie. Tu peux aussi donner à chaque pauvre de la nourriture de base, ou vêtir dix pauvres à la place.', mul: '{a} × {b}' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #7a5a3a); }
        .seg { flex-wrap: wrap; border-radius: 18px; }
        .seg button { flex: 1 1 auto; white-space: normal; }
    `];

    constructor() {
        super();
        this.kind = 'oath';
        this.mealPrice = store.get(KEY, '');
        this.times = 1;
    }

    setPrice(v) { this.mealPrice = v; store.set(KEY, v); }

    render() {
        const poor = this.kind === 'oath' ? 10 : 60;
        const n = Math.max(1, Math.floor(Number(this.times) || 1));
        const price = Number(String(this.mealPrice).replace(',', '.')) || 0;
        const people = poor * n, total = Math.round(people * price * 100) / 100;
        const fast = this.kind === 'oath' ? this.t('fast3') : this.t('fast60');
        return html`<div class="card panel">
            <div class="seg" role="group">
                ${['oath', 'ramadan'].map(k => html`<button aria-pressed=${this.kind === k} @click=${() => { this.kind = k; }}>${this.t(k)}</button>`)}
            </div>
            <div class="pair">
                <label class="field"><span>${this.t('price')}</span><input type="number" inputmode="decimal" min="0" step="any" .value=${String(this.mealPrice)} @input=${e => this.setPrice(e.target.value)}></label>
                <label class="field"><span>${this.t('times')}</span><input type="number" inputmode="numeric" min="1" step="1" .value=${String(this.times)} @input=${e => { this.times = e.target.value; }}></label>
            </div>
            <div class="result card">
                ${this.kind === 'ramadan' ? html`<p class="note">${this.t('first')} ${this.t('fast60')}. ${this.t('or')}</p>` : ''}
                <div class="line"><span>${icon('restaurant')} ${this.t('feed', { n: this.num(people) })}</span></div>
                ${price ? html`<div class="line"><span>${this.t('total')} · ${this.t('mul', { a: this.num(people), b: this.num(price) })}</span><b class="due">${this.num(total)}</b></div>` : ''}
                ${this.kind === 'oath' ? html`<p class="note">${this.t('or')} ${fast}${n > 1 ? ' × ' + this.num(n) : ''}.</p>` : ''}
            </div>
            <p class="note">${this.t('note')} ${n > 1 && this.kind === 'oath' ? this.t('each') : ''}</p>
        </div>`;
    }
}

customElements.get('kaffara-calc') || customElements.define('kaffara-calc', KaffaraCalc);
