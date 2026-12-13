import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';

// <week-harvest>: the week in review, from what is already kept on this device — the worship tracker
// ("bb.tracker"), the fasting tracker ("bb.siyam.track") and the gratitude journal ("bb.shukr.journal"). A week runs
// Saturday to Friday; each figure is set against the week before. Then the prayer kept least, and one goal for the
// next week ("bb.harvest.goals" = { 'YYYY-MM-DD' (the week's Saturday): { text, kept: true|false|null } }).
const GOALS = 'harvest.goals';
const PRAYERS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
const RAWATIB = { r_fajr: 2, r_dhuhr1: 4, r_dhuhr2: 2, r_maghrib: 2, r_isha: 2 };
const pad = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const ADHKAR = ['morning', 'evening', 'afterPrayer'];

/** The Saturday that starts the week of `d`, `back` weeks earlier. */
function saturday(d = new Date(), back = 0) {
    const s = new Date(d); s.setHours(12, 0, 0, 0);
    s.setDate(s.getDate() - ((s.getDay() + 1) % 7) - back * 7);
    return s;
}

export class WeekHarvest extends I18nElement {
    static properties = { back: { state: true }, goals: { state: true }, draft: { state: true } };

    static strings = {
        en: { title: 'Week of {a} – {b}', prev: 'Previous week', next: 'Next week', prayers: 'Prayers on time', of35: 'of 35', rakas: 'Sunnah rakʿas', pages: 'Pages of Quran',
            witr: 'Nights with witr', adhkar: 'Adhkar kept', fasts: 'Days fasted', sadaqa: 'Sadaqat', shukr: 'Days of gratitude', vs: 'last week {n}',
            weakest: 'The prayer to look after: {p} ({n} of {d} days)', allKept: 'All five prayers every day this week. Al-hamdu lillah — keep it.',
            empty: 'Nothing recorded this week yet. Tick your prayers and deeds in the worship tracker: the harvest comes from there.', openTracker: 'Open the worship tracker',
            goalT: 'One goal for next week', goalHint: 'E.g. Fajr at the mosque twice; two pages after ʿIsha', saveGoal: 'Save', lastGoal: 'The goal of this week', kept: 'Kept', notKept: 'Not yet',
            names: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'ʿAsr', maghrib: 'Maghrib', isha: 'ʿIsha' }, privacy: 'Read from this device only: nothing is sent anywhere.',
            intention: '“The deeds most loved by Allah are those done regularly, even if small” (Bukhari 6464).' },
        ar: { title: 'أسبوع {a} – {b}', prev: 'الأسبوع السابق', next: 'الأسبوع التالي', prayers: 'الصلوات في وقتها', of35: 'من ٣٥', rakas: 'ركعات السنن', pages: 'صفحات القرآن',
            witr: 'ليالٍ بالوتر', adhkar: 'أذكار محفوظة', fasts: 'أيام صيام', sadaqa: 'صدقات', shukr: 'أيام الشكر', vs: 'الأسبوع الماضي {n}',
            weakest: 'الصلاة التي تحتاج عنايتك: {p} ({n} من {d} أيام)', allKept: 'الصلوات الخمس كل يوم هذا الأسبوع. الحمد لله، فداوم.',
            empty: 'لم يُسجَّل شيء هذا الأسبوع بعد. سجّل صلواتك وأعمالك في متابعة العبادات، فمنها يأتي الحصاد.', openTracker: 'افتح متابعة العبادات',
            goalT: 'هدف واحد للأسبوع القادم', goalHint: 'مثلًا: الفجر في المسجد مرتين، صفحتان بعد العشاء', saveGoal: 'احفظ', lastGoal: 'هدف هذا الأسبوع', kept: 'حققته', notKept: 'ليس بعد',
            names: { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' }, privacy: 'يُقرأ من هذا الجهاز فقط، ولا يُرسل شيء.',
            intention: '«أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ» (البخاري ٦٤٦٤).' },
        fr: { title: 'Semaine du {a} au {b}', prev: 'Semaine précédente', next: 'Semaine suivante', prayers: 'Prières accomplies', of35: 'sur 35', rakas: 'Rakʿas sunna', pages: 'Pages de Coran',
            witr: 'Nuits avec le witr', adhkar: 'Adhkar faits', fasts: 'Jours jeûnés', sadaqa: 'Aumônes', shukr: 'Jours de gratitude', vs: 'semaine passée {n}',
            weakest: 'La prière à soigner : {p} ({n} sur {d} jours)', allKept: 'Les cinq prières chaque jour cette semaine. Al-hamdou lillah — continue.',
            empty: 'Rien d’enregistré cette semaine. Coche tes prières et tes actes dans le suivi des adorations : la récolte vient de là.', openTracker: 'Ouvrir le suivi des adorations',
            goalT: 'Un objectif pour la semaine prochaine', goalHint: 'Ex. : le Fajr à la mosquée deux fois ; deux pages après l’Icha', saveGoal: 'Enregistrer', lastGoal: 'L’objectif de cette semaine', kept: 'Tenu', notKept: 'Pas encore',
            names: { fajr: 'Fajr', dhuhr: 'Dhohr', asr: 'ʿAsr', maghrib: 'Maghrib', isha: 'ʿIcha' }, privacy: 'Lu sur cet appareil uniquement : rien n’est envoyé.',
            intention: '« Les œuvres les plus aimées d’Allah sont les plus régulières, même peu nombreuses » (Boukhari 6464).' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #367852); }
        .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .head b { text-align: center; flex: 1; }
        .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .fig { display: grid; gap: 2px; padding: 12px; border-radius: 12px; background: var(--bb-surface-2); }
        .fig b { font-size: 1.5rem; color: var(--ct); font-variant-numeric: tabular-nums; }
        .fig span { font-size: .85rem; }
        .fig small { color: var(--bb-muted); font-size: .75rem; display: inline-flex; align-items: center; gap: 2px; }
        .fig small .icon { font-size: 16px; }
        .up { color: var(--ct) !important; }
        .days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
        .days div { display: grid; gap: 3px; justify-items: center; font-size: .7rem; color: var(--bb-muted); }
        .days i { display: block; width: 100%; aspect-ratio: 1; border-radius: 8px; background: var(--bb-surface-2); }
        .days i[data-l="1"] { background: color-mix(in srgb, var(--c) 30%, var(--bb-surface-2)); }
        .days i[data-l="2"] { background: color-mix(in srgb, var(--c) 65%, var(--bb-surface-2)); }
        .days i[data-l="3"] { background: var(--c); }
        h3 { margin: 4px 0 0; font-size: 1rem; }
        .goal { display: grid; gap: 8px; }
        .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    `];

    constructor() {
        super();
        this.back = 0;
        this.goals = store.get(GOALS, {});
        this.draft = '';
    }

    /** The figures of the week `back` weeks ago. */
    figures(back) {
        const log = store.get('tracker', {}), siyam = store.get('siyam.track', { days: {} }).days || {}, shukr = store.get('shukr.journal', {});
        const gifts = (store.get('sadaqa.log', {}).items || []).reduce((m, i) => { m[i.at] = (m[i.at] || 0) + 1; return m; }, {});
        const f = { prayers: 0, rakas: 0, pages: 0, witr: 0, adhkar: 0, fasts: 0, shukr: 0, sadaqa: 0, per: Object.fromEntries(PRAYERS.map(p => [p, 0])), days: [], any: false };
        const d = saturday(new Date(), back), today = new Date(); today.setHours(23, 0, 0, 0);
        for (let i = 0; i < 7; i++, d.setDate(d.getDate() + 1)) {
            const k = dayKey(d), e = log[k], done = e?.done || {};
            const n = PRAYERS.filter(p => done[p]).length;
            PRAYERS.forEach(p => { if (done[p]) f.per[p]++; });
            f.prayers += n;
            f.rakas += Object.entries(RAWATIB).reduce((a, [id, r]) => a + (done[id] ? r : 0), 0);
            f.pages += e?.quran || 0;
            if (done.witr) f.witr++;
            f.adhkar += ADHKAR.filter(a => done[a]).length;
            if (siyam[k] === 'v' || siyam[k] === 'q' || done.fast || done.ramadanFast) f.fasts++;
            if (shukr[k]) f.shukr++;
            f.sadaqa += gifts[k] || 0;
            if (e || siyam[k] || shukr[k] || gifts[k]) f.any = true;
            f.days.push({ d: new Date(d), n, future: d > today });
        }
        return f;
    }

    get weekKey() { return dayKey(saturday(new Date(), this.back)); }
    get nextKey() { return dayKey(saturday(new Date(), this.back - 1)); }

    setGoal(key, patch) {
        this.goals = { ...this.goals, [key]: { text: '', kept: null, ...this.goals[key], ...patch } };
        store.set(GOALS, this.goals);
    }

    fig(label, n, before, suffix = '') {
        const diff = n - before;
        return html`<div class="fig"><b>${this.num(n)}${suffix ? html` <small>${suffix}</small>` : ''}</b><span>${label}</span>
            <small class=${diff > 0 ? 'up' : ''}>${diff ? icon(diff > 0 ? 'arrow_upward' : 'arrow_downward') : ''}${this.t('vs', { n: this.num(before) })}</small></div>`;
    }

    render() {
        const f = this.figures(this.back), b = this.figures(this.back + 1);
        // The sadaqa tile only for those who keep the sadaqa log (/sijill-as-sadaqat/).
        this.useSadaqa = (store.get('sadaqa.log', {}).items || []).length > 0;
        const first = f.days[0].d, last = f.days[6].d;
        const fmt = new Intl.DateTimeFormat(this.locale(), { day: 'numeric', month: 'short' });
        const wd = new Intl.DateTimeFormat(this.locale(), { weekday: 'narrow' });
        const past = f.days.filter(x => !x.future).length;
        const weakest = PRAYERS.map(p => [p, f.per[p]]).sort((x, y) => x[1] - y[1])[0];
        const goalNow = this.goals[this.weekKey], goalNext = this.goals[this.nextKey];
        return html`<div class="card panel">
            <div class="head">
                <button class="icon-btn" @click=${() => { this.back++; }} aria-label=${this.t('prev')} title=${this.t('prev')}>${icon('chevron_left', 'flip')}</button>
                <b>${this.t('title', { a: fmt.format(first), b: fmt.format(last) })}</b>
                <button class="icon-btn" ?disabled=${this.back === 0} @click=${() => { this.back--; }} aria-label=${this.t('next')} title=${this.t('next')}>${icon('chevron_right', 'flip')}</button>
            </div>
            <div class="days" aria-hidden="true">${f.days.map(x => html`<div><i data-l=${x.future ? 0 : x.n === 5 ? 3 : x.n >= 3 ? 2 : x.n ? 1 : 0}></i>${wd.format(x.d)}</div>`)}</div>
            ${f.any ? html`
                <div class="grid">
                    ${this.fig(this.t('prayers'), f.prayers, b.prayers, this.t('of35'))}
                    ${this.fig(this.t('rakas'), f.rakas, b.rakas)}
                    ${this.fig(this.t('pages'), f.pages, b.pages)}
                    ${this.fig(this.t('witr'), f.witr, b.witr)}
                    ${this.fig(this.t('adhkar'), f.adhkar, b.adhkar)}
                    ${this.fig(this.t('fasts'), f.fasts, b.fasts)}
                    ${this.useSadaqa ? this.fig(this.t('sadaqa'), f.sadaqa, b.sadaqa) : ''}
                </div>
                ${past >= 7 && weakest[1] === 7 ? html`<p class="tint">${this.t('allKept')}</p>`
                    : weakest[1] < past ? html`<p class="tint">${this.t('weakest', { p: this.t('names')[weakest[0]], n: this.num(weakest[1]), d: this.num(past) })}</p>` : ''}`
                : html`<p class="note">${this.t('empty')}</p>`}
            <a class="btn ghost" style="justify-self:start" href="/mutabaat-al-ibadat/">${icon('task_alt')}${this.t('openTracker')}</a>
            ${goalNow?.text ? html`<div class="goal">
                <h3>${this.t('lastGoal')}</h3><p class="note" style="color:var(--bb-text)">${goalNow.text}</p>
                <div class="seg" role="group">
                    <button aria-pressed=${goalNow.kept === true} @click=${() => this.setGoal(this.weekKey, { kept: true })}>${this.t('kept')}</button>
                    <button aria-pressed=${goalNow.kept === false} @click=${() => this.setGoal(this.weekKey, { kept: false })}>${this.t('notKept')}</button>
                </div></div>` : ''}
            ${this.back === 0 ? html`<form class="goal" @submit=${e => { e.preventDefault(); if (this.draft.trim()) { this.setGoal(this.nextKey, { text: this.draft.trim() }); this.draft = ''; } }}>
                <h3>${this.t('goalT')}</h3>
                ${goalNext?.text ? html`<p class="tint">${icon('flag')} ${goalNext.text}</p>` : ''}
                <div class="row"><input style="flex:1;min-width:0" .value=${this.draft} placeholder=${this.t('goalHint')} @input=${e => { this.draft = e.target.value; }}>
                    <button class="btn" ?disabled=${!this.draft.trim()}>${this.t('saveGoal')}</button></div>
            </form>` : ''}
            <p class="note">${this.t('intention')}</p>
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('week-harvest') || customElements.define('week-harvest', WeekHarvest);
