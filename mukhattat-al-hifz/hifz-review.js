import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { fetchJson } from '../lib/net.js';

// <hifz-review>: a review schedule for what is already memorised, spaced so that a strong surah comes back less
// often and a weak one sooner. Add the surahs you know; each day shows the ones due. After reciting one, say how it
// went: «well» moves it to the next step (1, 2, 4, 7, 15, 30 days), «shaky» brings it back tomorrow.
// Kept on this device: "bb.hifz.review" = { [surah]: { step, due: 'YYYY-MM-DD', last } }.
const KEY = 'hifz.review';
const STEPS = [1, 2, 4, 7, 15, 30];
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return dayKey(d); };
const daysTo = k => Math.round((new Date(`${k}T12:00:00`) - new Date(`${dayKey()}T12:00:00`)) / 86400000);

export class HifzReview extends I18nElement {
    static properties = { list: { state: true }, surahs: { state: true }, adding: { state: true } };

    static strings = {
        en: { due: 'To review today', none: 'Nothing due today. Al-hamdu lillah — read something new, or recite one you love.', empty: 'Add the surahs you have memorised: they will come back for review when it is time.',
            add: 'Add a surah', pick: 'Choose a surah', good: 'Well', weak: 'Shaky', later: 'Coming up', inN: { one: 'tomorrow', other: 'in {n} days' }, remove: 'Remove',
            all: 'Add all of Juz ʿAmma', count: { one: '1 surah in review', other: '{n} surahs in review' }, step: 'step {a}/{b}' },
        ar: { due: 'للمراجعة اليوم', none: 'لا مراجعة اليوم، الحمد لله. احفظ جديدًا، أو اقرأ سورة تحبها.', empty: 'أضف السور التي حفظتها، فتعود إليك للمراجعة في وقتها.',
            add: 'أضف سورة', pick: 'اختر سورة', good: 'متقنة', weak: 'متعثّرة', later: 'القادم', inN: { one: 'غدًا', two: 'بعد يومين', few: 'بعد {n} أيام', many: 'بعد {n} يومًا' }, remove: 'إزالة',
            all: 'أضف جزء عمّ كله', count: { one: 'سورة واحدة في المراجعة', two: 'سورتان في المراجعة', few: '{n} سور في المراجعة', many: '{n} سورة في المراجعة' }, step: 'المرحلة {a}/{b}' },
        fr: { due: 'À réviser aujourd’hui', none: 'Rien à réviser aujourd’hui. Al-hamdou lillah — apprends du nouveau, ou récite une sourate que tu aimes.', empty: 'Ajoute les sourates que tu as mémorisées : elles reviendront à réviser le moment venu.',
            add: 'Ajouter une sourate', pick: 'Choisir une sourate', good: 'Bien', weak: 'Hésitant', later: 'À venir', inN: { one: 'demain', other: 'dans {n} jours' }, remove: 'Retirer',
            all: 'Ajouter tout Juz ʿAmma', count: { one: '1 sourate en révision', other: '{n} sourates en révision' }, step: 'étape {a}/{b}' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #388f4a); }
        h3 { margin: 4px 0 0; font-size: 1rem; }
        ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-items: center; padding: 10px 12px; border-radius: 12px; background: var(--bb-surface-2); }
        li b { display: block; }
        li small { color: var(--bb-muted); font-size: .78rem; }
        .acts { display: flex; gap: 6px; }
        .acts button { font: inherit; font-size: .85rem; min-height: 36px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--bb-border); background: var(--bb-elevated); color: var(--bb-text); cursor: pointer; }
        .acts .ok { background: var(--c); border-color: var(--c); color: #fff; }
        .x { border: 0; background: none; color: var(--bb-muted); width: 36px; height: 36px; border-radius: 50%; cursor: pointer; display: grid; place-items: center; }
        .row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
        .row select { flex: 1; min-width: 0; }
    `];

    constructor() {
        super();
        this.list = store.get(KEY, {});
        this.surahs = [];
    }

    connectedCallback() {
        super.connectedCallback();
        fetchJson('/api/quran/surahs.json').then(d => { this.surahs = d.surahs; }).catch(() => {});
    }

    save(l) { this.list = l; store.set(KEY, l); }

    add(n) {
        if (!n || this.list[n]) return;
        this.save({ ...this.list, [n]: { step: 0, due: dayKey(), last: null } });
    }

    rate(n, good) {
        const cur = this.list[n], step = good ? Math.min(STEPS.length - 1, cur.step + (cur.last ? 1 : 0)) : 0;
        this.save({ ...this.list, [n]: { step, due: addDays(STEPS[step]), last: dayKey() } });
    }

    name(n) { const s = this.surahs[n - 1]; return s ? `${this.num(n)} · ${this.lang === 'ar' ? s.ar : s.name}` : this.num(n); }

    render() {
        const entries = Object.entries(this.list).map(([n, v]) => ({ n: Number(n), ...v }));
        const due = entries.filter(e => daysTo(e.due) <= 0).sort((a, b) => b.n - a.n);
        const later = entries.filter(e => daysTo(e.due) > 0).sort((a, b) => a.due.localeCompare(b.due) || b.n - a.n);
        return html`<div class="card panel">
            <span class="note">${this.tn('count', entries.length)}</span>
            ${entries.length ? html`
                <h3>${this.t('due')}</h3>
                ${due.length ? html`<ul>${due.map(e => html`<li><span><b>${this.name(e.n)}</b><small>${this.t('step', { a: this.num(e.step + 1), b: this.num(STEPS.length) })}</small></span>
                    <span class="acts"><button @click=${() => this.rate(e.n, false)}>${this.t('weak')}</button><button class="ok" @click=${() => this.rate(e.n, true)}>${this.t('good')}</button></span></li>`)}</ul>`
                    : html`<p class="tint">${this.t('none')}</p>`}
                ${later.length ? html`<h3>${this.t('later')}</h3>
                    <ul>${later.map(e => html`<li><span><b>${this.name(e.n)}</b><small>${this.tn('inN', daysTo(e.due))}</small></span>
                        <button class="x" @click=${() => { const l = { ...this.list }; delete l[e.n]; this.save(l); }} aria-label=${this.t('remove')} title=${this.t('remove')}>${icon('close')}</button></li>`)}</ul>` : ''}`
                : html`<p class="note">${this.t('empty')}</p>`}
            <div class="row">
                <select aria-label=${this.t('pick')} @change=${e => { this.add(Number(e.target.value)); e.target.value = ''; }}>
                    <option value="">${this.t('add')}…</option>
                    ${this.surahs.filter(s => !this.list[s.n]).map(s => html`<option value=${s.n}>${this.name(s.n)}</option>`)}
                </select>
                <button class="btn ghost" @click=${() => { const l = { ...this.list }; for (let n = 78; n <= 114; n++) l[n] ||= { step: 0, due: dayKey(), last: null }; this.save(l); }}>${this.t('all')}</button>
            </div>
        </div>`;
    }
}

customElements.get('hifz-review') || customElements.define('hifz-review', HifzReview);
