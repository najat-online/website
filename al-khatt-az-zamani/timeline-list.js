import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { WEEKLY, eventRuns, eventPage, shareEvent, saveEvent } from '../lib/events.js';
import { richText, loadSurahs, verseStyles } from '../lib/verse-links.js';
import { hijri, formatHijri, CAL, DAY, utcDay, loadAhead } from '../lib/hijri.js';

// <timeline-list>: every event of the coming year, from today to 365 days ahead, in one long list under the Hijri
// months, each with its Hijri and Gregorian dates and how far it is. The events are lib/events.js (the fasting days,
// the virtuous days, the seasons); an event lasting several days in a row (Ramadan, the ten days, the white days)
// is one entry with its first and last day. Dates follow the announced Hijri months (lib/hijri.js).
// Closed, an entry shows its name and dates; opened, its text, advice, source and what can be done with it.
// The weekly days (Monday and Thursday, Friday) are left out until asked for: they are most of the year's entries.
const GROUPS = ['fasting', 'virtuous', 'seasons', 'other'];

export class TimelineList extends I18nElement {
    static properties = { group: { state: true }, weekly: { state: true }, openId: { state: true } };

    static strings = {
        en: { all: 'All', groups: { fasting: 'Fasting', virtuous: 'Virtuous days', seasons: 'Seasons', other: 'Other dates' }, weekly: 'Weekly days',
            today: 'Today', tomorrow: 'Tomorrow', inDays: { one: 'in {n} day', other: 'in {n} days' }, now: 'Now', days: { one: '{n} day', other: '{n} days' },
            count: { one: '{n} date in the next 365 days', other: '{n} dates in the next 365 days' }, until: 'until', none: 'Nothing with this filter.',
            learn: 'Learn more', share: 'Share', save: 'Add to my calendar', note: 'Hijri months as announced where known, else the Umm al-Qura calculation: a date may move by a day.' },
        ar: { all: 'الكل', groups: { fasting: 'الصيام', virtuous: 'أيام فاضلة', seasons: 'المواسم', other: 'تواريخ أخرى' }, weekly: 'الأيام الأسبوعية',
            today: 'اليوم', tomorrow: 'غدًا', inDays: { one: 'بعد يوم', two: 'بعد يومين', few: 'بعد {n} أيام', many: 'بعد {n} يومًا' }, now: 'الآن', days: { one: 'يوم', two: 'يومان', few: '{n} أيام', many: '{n} يومًا' },
            count: { one: 'تاريخ واحد في الـ٣٦٥ يومًا القادمة', two: 'تاريخان في الـ٣٦٥ يومًا القادمة', few: '{n} تواريخ في الـ٣٦٥ يومًا القادمة', many: '{n} تاريخًا في الـ٣٦٥ يومًا القادمة' }, until: 'إلى', none: 'لا شيء بهذا التصفية.',
            learn: 'اقرأ المزيد', share: 'مشاركة', save: 'أضف إلى تقويمي', note: 'الشهور الهجرية كما أُعلنت إن عُرفت، وإلا فبحساب أم القرى: قد يتقدّم التاريخ أو يتأخّر يومًا.' },
        fr: { all: 'Tout', groups: { fasting: 'Jeûne', virtuous: 'Jours de mérite', seasons: 'Saisons', other: 'Autres dates' }, weekly: 'Jours hebdomadaires',
            today: 'Aujourd’hui', tomorrow: 'Demain', inDays: { one: 'dans {n} jour', other: 'dans {n} jours' }, now: 'En cours', days: { one: '{n} jour', other: '{n} jours' },
            count: { one: '{n} date dans les 365 prochains jours', other: '{n} dates dans les 365 prochains jours' }, until: 'au', none: 'Rien avec ce filtre.',
            learn: 'En savoir plus', share: 'Partager', save: 'Ajouter à mon agenda', note: 'Mois hégiriens tels qu’annoncés quand on les connaît, sinon le calcul d’Umm al-Qura : une date peut bouger d’un jour.' }
    };

    static styles = [base, kit, verseStyles, css`
        :host { --c: var(--app-color, #3a6a8a); }
        .filters { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
        .filters .chip[aria-pressed="true"] { background: var(--c); border-color: var(--c); color: #fff; }
        .filters label { display: inline-flex; align-items: center; gap: 6px; font-size: .88rem; margin-inline-start: auto; }
        .month { position: sticky; top: var(--bb-bar-h, 60px); z-index: 2; display: flex; justify-content: space-between; align-items: baseline; gap: 8px;
            padding: 10px 4px 6px; background: var(--bb-bg); border-bottom: 1px solid var(--bb-border); }
        .month b { font-size: 1.05rem; }
        .month small { color: var(--bb-muted); font-size: .8rem; }
        .items { display: grid; gap: 8px; padding: 8px 0 14px; }
        .ev { display: grid; grid-template-columns: 4.2em minmax(0, 1fr); gap: 12px; padding: 10px 12px; border-radius: var(--bb-radius); background: var(--bb-surface);
            border: 1px solid var(--bb-border); }
        .toggle { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 8px; width: 100%; padding: 0; border: 0; background: none;
            font: inherit; color: inherit; text-align: start; cursor: pointer; }
        .toggle > .icon { color: var(--bb-muted); transition: transform .2s; }
        .toggle[aria-expanded="true"] > .icon { transform: rotate(180deg); }
        @media (prefers-reduced-motion: reduce) { .toggle > .icon { transition: none; } }
        .acts { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
        .acts .chip { min-height: 38px; }
        .ev.now { border-color: var(--ec); box-shadow: 0 0 0 1px var(--ec); }
        .date { display: grid; justify-items: center; align-content: start; gap: 0; padding: 6px 2px; border-radius: 12px;
            background: color-mix(in srgb, var(--ec) 14%, transparent); color: var(--bb-text); }
        .date b { font-size: 1.35rem; line-height: 1.2; font-variant-numeric: tabular-nums; }
        .date small { font-size: .72rem; color: var(--bb-muted); text-align: center; }
        .body { display: grid; gap: 3px; min-width: 0; }
        .head { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
        .head .icon { color: var(--ec); font-size: 20px; }
        .head strong { font-size: .98rem; flex: 0 1 auto; min-width: 0; max-width: calc(100% - 26px); }
        .when { font-size: .78rem; font-weight: 600; padding: 1px 8px; border-radius: 999px; background: var(--bb-surface-2); color: var(--bb-muted); }
        .when.soon { color: var(--bb-on-primary, #fff); background: var(--ec); }
        .dates { color: var(--bb-muted); font-size: .84rem; line-height: 1.6; }
        .txt { font-size: .9rem; line-height: 1.7; }
        .tips { margin: 4px 0 0; padding-inline-start: 18px; font-size: .86rem; line-height: 1.7; color: var(--bb-muted); }
        cite { font-style: normal; font-size: .78rem; color: var(--bb-muted); }
    `];

    constructor() {
        super();
        this.group = 'all';
        this.weekly = false;
        this.openId = null;
        this._runs = eventRuns();
        loadSurahs().then(() => this.requestUpdate(), () => {});
    }

    connectedCallback() {
        super.connectedCallback();
        // The announced months may arrive after the first draw: the dates are worked out again.
        this._redo = () => { this._runs = eventRuns(); this.requestUpdate(); };
        document.addEventListener('bb-hijri', this._redo);
        loadAhead(13).catch(() => {});
    }

    disconnectedCallback() {
        document.removeEventListener('bb-hijri', this._redo);
        super.disconnectedCallback();
    }

    when(r) {
        if (r.from === 0) return r.to > 0 ? this.t('now') : this.t('today');
        if (r.from === 1) return this.t('tomorrow');
        return this.tn('inDays', r.from);
    }

    hijriDay(date, withYear = false) {
        return formatHijri(this.locale(CAL), date, withYear ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long' });
    }

    greg(date, opts = { weekday: 'short', day: 'numeric', month: 'short' }) {
        return new Intl.DateTimeFormat(this.locale('gregory'), { ...opts, timeZone: 'UTC' }).format(date);
    }

    render() {
        const today = utcDay();
        const day = i => new Date(today.getTime() + i * DAY);
        const list = this._runs.filter(r => (this.group === 'all' || r.e.group === this.group) && (this.weekly || !WEEKLY.has(r.e.id)));
        // Under the Hijri month of each entry's first day.
        const months = [];
        for (const r of list) {
            const h = hijri(day(r.from));
            const key = `${h.y}-${h.m}`;
            if (months.at(-1)?.key !== key) months.push({ key, first: day(r.from), items: [] });
            months.at(-1).items.push(r);
        }
        return html`<div class="card panel">
            <div class="filters" role="group">
                ${['all', ...GROUPS].map(g => html`<button class="chip" aria-pressed=${this.group === g} @click=${() => { this.group = g; }}>${g === 'all' ? this.t('all') : this.t('groups')[g]}</button>`)}
                <label><input type="checkbox" .checked=${this.weekly} @change=${e => { this.weekly = e.target.checked; }}>${this.t('weekly')}</label>
            </div>
            <p class="note">${this.tn('count', list.length)}</p>
            ${list.length ? months.map(m => html`
                <section>
                    <div class="month"><b>${formatHijri(this.locale(CAL), m.first, { month: 'long', year: 'numeric' })}</b>
                        <small>${this.greg(m.first, { month: 'long', year: 'numeric' })}</small></div>
                    <div class="items">${m.items.map(r => this.renderRun(r, day))}</div>
                </section>`) : html`<p class="note">${this.t('none')}</p>`}
            <p class="note">${this.t('note')}</p>
        </div>`;
    }

    renderRun(r, day) {
        const a = day(r.from), b = day(r.to), long = r.to > r.from;
        const id = `${r.e.id}.${r.from}`, open = this.openId === id;
        const h = hijri(a);
        const L = this.lang;
        return html`<div class="ev ${r.from === 0 && !WEEKLY.has(r.e.id) ? 'now' : ''}" style="--ec:${r.e.color}">
            <span class="date"><b>${this.num(h.d)}</b><small>${this.greg(a, { day: 'numeric', month: 'short' })}</small></span>
            <div class="body">
                <button class="toggle" @click=${() => { this.openId = open ? null : id; }} aria-expanded=${open}>
                    <span class="body">
                        <span class="head">${icon(r.e.icon)}<strong>${pick(r.e.name, L)}</strong>
                            <span class="when ${r.from <= 7 ? 'soon' : ''}">${this.when(r)}</span>
                            ${long ? html`<span class="when">${this.tn('days', r.to - r.from + 1)}</span>` : ''}</span>
                        <span class="dates">${this.hijriDay(a)}${long ? ` ${this.t('until')} ${this.hijriDay(b)}` : ''} · ${this.greg(a)}${long ? ` ${this.t('until')} ${this.greg(b)}` : ''}</span>
                    </span>${icon('expand_more')}
                </button>
                ${open ? html`
                    <p class="txt">${richText(pick(r.e.text, L))}</p>
                    ${r.e.tips?.length ? html`<ul class="tips">${r.e.tips.map(x => html`<li>${richText(pick(x, L))}</li>`)}</ul>` : ''}
                    ${r.e.ref ? html`<cite>${richText(pick(r.e.ref, L))}</cite>` : ''}
                    <div class="acts">
                        ${eventPage(r.e) ? html`<a class="chip" href=${eventPage(r.e)}>${this.t('learn')}</a>` : ''}
                        ${WEEKLY.has(r.e.id) ? '' : html`<button class="chip" @click=${() => saveEvent(r.e, L)}>${this.t('save')}</button>`}
                        <button class="chip" @click=${() => shareEvent(r.e, L)}>${this.t('share')}</button>
                    </div>` : ''}
            </div>
        </div>`;
    }
}

customElements.get('timeline-list') || customElements.define('timeline-list', TimelineList);
