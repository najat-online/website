import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store, dayKey } from '../lib/store.js';

// <star-week>: a weekly star chart of good deeds for one or more children. A star per deed per day (today and
// past days only), the week's total against a goal, and a reward the family chooses. The week starts on Saturday
// in Arabic and on Monday otherwise. Stored on the device only: "bb.stars.week" =
// { kids: [{ id, name }], current, goal, reward, marks: { kidId: { 'YYYY-MM-DD': [deedId…] } } }.
const KEY = 'stars.week';
const DEEDS = [
    { id: 'salat', pic: '🕌', en: 'Prayed on time', ar: 'صلّيت في الوقت', fr: 'J’ai prié à l’heure' },
    { id: 'quran', pic: '📖', en: 'Read or listened to Quran', ar: 'قرأت القرآن أو استمعت إليه', fr: 'J’ai lu ou écouté le Coran' },
    { id: 'dhikr', pic: '🤲', en: 'Said my adhkar and duas', ar: 'قلت أذكاري وأدعيتي', fr: 'J’ai dit mes adhkar et douas' },
    { id: 'parents', pic: '💗', en: 'Listened to my parents', ar: 'أطعت والديّ', fr: 'J’ai écouté mes parents' },
    { id: 'help', pic: '🧹', en: 'Helped at home', ar: 'ساعدت في البيت', fr: 'J’ai aidé à la maison' },
    { id: 'kind', pic: '😊', en: 'Kind words, no lies', ar: 'كلام طيب ولا كذب', fr: 'Des mots gentils, pas de mensonge' },
    { id: 'clean', pic: '🪥', en: 'Brushed my teeth', ar: 'نظّفت أسناني', fr: 'Je me suis brossé les dents' },
    { id: 'sleep', pic: '🌙', en: 'Slept early with my dua', ar: 'نمت مبكرًا بدعائي', fr: 'Couché tôt avec ma doua' }
];
const DAY = 86400000;
const blank = () => ({ kids: [{ id: 'k1', name: '' }], current: 'k1', goal: 30, reward: '', marks: {} });

export class StarWeek extends I18nElement {
    static properties = { chart: { state: true }, weekOffset: { state: true }, newName: { state: true } };

    static strings = {
        en: { me: 'My stars', add: 'Add a child', name: 'Name', remove: 'Remove {n}', week: 'Week of {d}', prev: 'Previous week', next: 'Next week', thisWeek: 'This week',
            total: { one: '1 star', other: '{n} stars' }, goal: 'Goal for the week', reward: 'Reward when the goal is reached', rewardPh: 'A trip to the park, a book…', reached: 'Goal reached! ⭐ Time for the reward.', privacy: 'Stays on this device only.' },
        ar: { me: 'نجومي', add: 'أضف طفلًا', name: 'الاسم', remove: 'حذف {n}', week: 'أسبوع {d}', prev: 'الأسبوع السابق', next: 'الأسبوع التالي', thisWeek: 'هذا الأسبوع',
            total: { one: 'نجمة واحدة', two: 'نجمتان', few: '{n} نجوم', many: '{n} نجمة' }, goal: 'هدف الأسبوع', reward: 'المكافأة عند بلوغ الهدف', rewardPh: 'نزهة في الحديقة، كتاب…', reached: 'بلغت الهدف! ⭐ حان وقت المكافأة.', privacy: 'يبقى على هذا الجهاز فقط.' },
        fr: { me: 'Mes étoiles', add: 'Ajouter un enfant', name: 'Prénom', remove: 'Retirer {n}', week: 'Semaine du {d}', prev: 'Semaine précédente', next: 'Semaine suivante', thisWeek: 'Cette semaine',
            total: { one: '1 étoile', other: '{n} étoiles' }, goal: 'Objectif de la semaine', reward: 'Récompense quand l’objectif est atteint', rewardPh: 'Une sortie au parc, un livre…', reached: 'Objectif atteint ! ⭐ C’est l’heure de la récompense.', privacy: 'Reste sur cet appareil uniquement.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #c9a227); }
        .kids { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
        .kids .chip.active { background: var(--c); border-color: var(--c); color: #fff; }
        .addrow { display: flex; gap: 6px; }
        .addrow input { flex: 1; }
        .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .head .nav { font-size: 1.4rem; min-width: 44px; padding-inline: 0; }
        .head b { flex: 1; text-align: center; }
        .grid { display: grid; grid-template-columns: 34px repeat(7, minmax(0, 1fr)); gap: 4px; align-items: center; max-width: 460px; width: 100%; margin-inline: auto; }
        .grid .wd { text-align: center; font-size: .72rem; color: var(--bb-muted); line-height: 1.2; }
        .grid .wd.today { color: var(--ct); font-weight: 700; }
        .grid .deed { font-size: 1.3rem; text-align: center; }
        .cell { aspect-ratio: 1; border-radius: 10px; border: 1.5px solid transparent; background: var(--bb-surface-2); cursor: pointer; padding: 0;
            display: grid; place-items: center; font-size: 1.2rem; line-height: 1; color: inherit; }
        .cell.on { background: color-mix(in srgb, var(--c) 28%, var(--bb-surface)); border-color: var(--c); }
        .cell.today { outline: 2px solid var(--bb-text); outline-offset: 1px; }
        .cell:disabled { opacity: .35; cursor: default; }
        .legend { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 4px 12px; font-size: .85rem; }
        .legend span { display: flex; gap: 6px; align-items: center; }
        .reached { text-align: center; font-weight: 700; color: var(--ct); }
    `];

    constructor() {
        super();
        this.chart = { ...blank(), ...store.get(KEY, {}) };
        if (!this.chart.kids.length) this.chart = blank();
        this.weekOffset = 0;
        this.newName = '';
    }

    save(patch) { this.chart = { ...this.chart, ...patch }; store.set(KEY, this.chart); }

    get days() {
        const now = new Date(); now.setHours(12, 0, 0, 0);
        const first = this.lang === 'ar' ? 6 : 1;   // Saturday or Monday
        const back = (now.getDay() - first + 7) % 7;
        const start = new Date(now.getTime() - (back - 7 * this.weekOffset) * DAY);
        return Array.from({ length: 7 }, (_, k) => new Date(start.getTime() + k * DAY));
    }

    toggle(date, deed) {
        const kid = this.chart.current, k = dayKey(date);
        const mine = { ...(this.chart.marks[kid] || {}) };
        const set = new Set(mine[k] || []);
        set.has(deed) ? set.delete(deed) : set.add(deed);
        if (set.size) mine[k] = [...set]; else delete mine[k];
        this.save({ marks: { ...this.chart.marks, [kid]: mine } });
    }

    addKid() {
        const name = this.newName.trim();
        if (!name) return;
        const id = 'k' + Date.now().toString(36);
        // The first, unnamed chart gets the name instead of a second chart being added.
        if (this.chart.kids.length === 1 && !this.chart.kids[0].name) { this.save({ kids: [{ ...this.chart.kids[0], name }] }); }
        else this.save({ kids: [...this.chart.kids, { id, name }], current: id });
        this.newName = '';
    }

    removeKid(id) {
        const kids = this.chart.kids.filter(k => k.id !== id);
        const marks = { ...this.chart.marks }; delete marks[id];
        this.save(kids.length ? { kids, marks, current: kids[0].id } : { ...blank() });
    }

    render() {
        const days = this.days, today = dayKey(new Date());
        const marks = this.chart.marks[this.chart.current] || {};
        const total = days.reduce((n, d) => n + (marks[dayKey(d)]?.length || 0), 0);
        const goal = Math.max(1, Number(this.chart.goal) || 30);
        const wd = new Intl.DateTimeFormat(this.locale(), { weekday: 'narrow' });
        const dd = new Intl.DateTimeFormat(this.locale(), { day: 'numeric' });
        const range = new Intl.DateTimeFormat(this.locale(), { day: 'numeric', month: 'long' }).format(days[0]);
        const lang = ['ar', 'fr'].includes(this.lang) ? this.lang : 'en';
        const cur = this.chart.kids.find(k => k.id === this.chart.current) || this.chart.kids[0];
        return html`<div class="card panel">
            <div class="kids">
                ${this.chart.kids.map(k => html`<button class="chip ${k.id === cur.id ? 'active' : ''}" @click=${() => this.save({ current: k.id })}>${k.name || this.t('me')}</button>`)}
            </div>
            <div class="addrow">
                <input .value=${this.newName} placeholder=${this.t('add')} aria-label=${this.t('name')} maxlength="30"
                    @input=${e => { this.newName = e.target.value; }} @keydown=${e => e.key === 'Enter' && this.addKid()}>
                <button class="btn" @click=${() => this.addKid()}>+</button>
            </div>
            <div class="head">
                <button class="btn ghost nav" aria-label=${this.t('prev')} @click=${() => { this.weekOffset--; }}>${this.uiDir === 'rtl' ? '›' : '‹'}</button>
                <b>${this.weekOffset === 0 ? this.t('thisWeek') : this.t('week', { d: range })}</b>
                <button class="btn ghost nav" aria-label=${this.t('next')} ?disabled=${this.weekOffset >= 0} @click=${() => { this.weekOffset++; }}>${this.uiDir === 'rtl' ? '‹' : '›'}</button>
            </div>
            <div class="grid" role="grid">
                <span></span>
                ${days.map(d => html`<span class="wd ${dayKey(d) === today ? 'today' : ''}">${wd.format(d)}<br>${dd.format(d)}</span>`)}
                ${DEEDS.map(deed => html`<span class="deed" title=${deed[lang]} aria-hidden="true">${deed.pic}</span>
                    ${days.map(d => {
                        const k = dayKey(d), on = marks[k]?.includes(deed.id);
                        return html`<button class="cell ${on ? 'on' : ''} ${k === today ? 'today' : ''}" ?disabled=${k > today}
                            aria-pressed=${!!on} aria-label=${`${deed[lang]} · ${wd.format(d)} ${dd.format(d)}`} @click=${() => this.toggle(d, deed.id)}>${on ? '⭐' : ''}</button>`;
                    })}`)}
            </div>
            <div class="legend">${DEEDS.map(d => html`<span><b aria-hidden="true">${d.pic}</b>${d[lang]}</span>`)}</div>
            <div class="result card">
                <div class="line"><span>${this.tn('total', total)}</span><b class="due">${this.num(total)} / ${this.num(goal)}</b></div>
                <div class="bar"><i style="width:${Math.min(100, total / goal * 100)}%"></i></div>
                ${total >= goal ? html`<p class="reached">${this.t('reached')}${this.chart.reward ? ` ${this.chart.reward}` : ''}</p>` : ''}
            </div>
            <div class="pair">
                <label class="field"><span>${this.t('goal')}</span><input type="number" inputmode="numeric" min="1" max="56" .value=${String(this.chart.goal)} @input=${e => this.save({ goal: e.target.value })}></label>
                <label class="field"><span>${this.t('reward')}</span><input .value=${this.chart.reward} placeholder=${this.t('rewardPh')} maxlength="80" @input=${e => this.save({ reward: e.target.value })}></label>
            </div>
            <div class="chips">
                ${cur.name ? html`<button class="chip" @click=${() => this.removeKid(cur.id)}>${icon('person_remove')}${this.t('remove', { n: cur.name })}</button>` : ''}
            </div>
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('star-week') || customElements.define('star-week', StarWeek);
