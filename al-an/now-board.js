import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { appById, isShown } from '../lib/apps.js';
import { moments, hoursUntil } from '../lib/now.js';
import { currentWeather } from '../lib/weather.js';
import { SALAT_NOW, salatWindows, prayerHours, onWake } from '../lib/salat-now.js';
import '../lib/salat-now-card.js';

// <now-board>: every moment of «Now» (lib/now.js, lib/salat-now.js) at once. What is on now in colour at the top;
// then the day hour by hour from this minute on (the prayer of each hour and the daily moments, the ones on now
// highlighted with the time left and a bar of how far along, the next one marked, the others greyed with when they
// open, later today or tomorrow), the week, and the year. Durations are written in words («بعد ساعتين و١٠ دقائق»).
// Redrawn every minute.
const fix = x => ((x % 24) + 24) % 24;

export class NowBoard extends I18nElement {
    static properties = { now: { state: true } };

    static strings = {
        en: { on: 'On now', today: 'Today, hour by hour', week: 'In the week', year: 'In the year', live: 'Now', in: 'in {t}', left: '{t} left', tomorrow: 'Tomorrow, {t}', laterToday: 'Later today', tomorrowH: 'Tomorrow', next: 'Next: {l}', and: ' ',
            hrs: { one: '1 h', other: '{n} h' }, mins: { one: '1 min', other: '{n} min' }, soon: 'less than a minute', none: 'Nothing else right now.',
            estimated: 'Usual hours: set your city in Prayer times for exact ones.', times: 'Prayer times', timeline: 'The year’s timeline' },
        ar: { on: 'في هذه اللحظة', today: 'اليوم ساعة بساعة', week: 'في الأسبوع', year: 'في السنة', live: 'الآن', in: 'بعد {t}', left: 'بقي {t}', tomorrow: 'غدًا، {t}', laterToday: 'بقية اليوم', tomorrowH: 'غدًا', next: 'التالي: {l}', and: ' و',
            hrs: { one: 'ساعة', two: 'ساعتين', few: '{n} ساعات', many: '{n} ساعة' }, mins: { one: 'دقيقة', two: 'دقيقتين', few: '{n} دقائق', many: '{n} دقيقة' }, soon: 'أقل من دقيقة', none: 'لا شيء آخر الآن.',
            estimated: 'أوقات تقريبية: اختر مدينتك في مواقيت الصلاة لتدقيقها.', times: 'مواقيت الصلاة', timeline: 'الخط الزمني للسنة' },
        fr: { on: 'En ce moment', today: 'Aujourd’hui, heure par heure', week: 'Dans la semaine', year: 'Dans l’année', live: 'Maintenant', in: 'dans {t}', left: 'encore {t}', tomorrow: 'Demain, {t}', laterToday: 'Plus tard aujourd’hui', tomorrowH: 'Demain', next: 'Ensuite : {l}', and: ' ',
            hrs: { one: '1 h', other: '{n} h' }, mins: { one: '1 min', other: '{n} min' }, soon: 'moins d’une minute', none: 'Rien d’autre en ce moment.',
            estimated: 'Heures habituelles : choisissez votre ville dans Horaires de prière pour des heures exactes.', times: 'Horaires de prière', timeline: 'La frise de l’année' }
    };

    static styles = [base, kit, css`
        section { display: grid; gap: 8px; }
        h3 { margin: 10px 0 0; font-size: 1rem; display: flex; align-items: center; gap: 6px; color: var(--bb-muted); }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr)); gap: 8px; }
        .on { display: flex; gap: 10px; align-items: center; padding: 12px 14px; border-radius: var(--bb-radius); text-decoration: none; color: inherit;
            background: color-mix(in srgb, var(--c) 14%, var(--bb-surface)); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 35%, transparent); }
        .on .icon { color: var(--c); }
        .on b { font-weight: 600; line-height: 1.5; }
        .rows { display: grid; gap: 4px; }
        :host { display: block; }
        .board { display: grid; gap: 18px; }
        .row { display: grid; grid-template-columns: 26px minmax(0, 1fr) auto; gap: 4px 10px; align-items: center; padding: 10px 12px; border-radius: 12px;
            text-decoration: none; color: inherit; opacity: .5; filter: grayscale(1); transition: opacity .2s; }
        .row:hover { opacity: .8; }
        .row.live { opacity: 1; filter: none; background: color-mix(in srgb, var(--c) 12%, var(--bb-surface)); }
        .row .lbl { display: grid; gap: 1px; min-width: 0; }
        .row .t { font-variant-numeric: tabular-nums; font-size: .76rem; color: var(--bb-muted); white-space: nowrap; }
        .row .icon { color: var(--c); }
        .row b { font-weight: 500; line-height: 1.5; }
        .row small { font-size: .78rem; color: var(--bb-muted); text-align: end; max-width: 8.5em; line-height: 1.35; }
        .row.live small { color: var(--c); font-weight: 700; }
        .row.live { position: relative; overflow: hidden; }
        .row.live::after { content: ''; position: absolute; inset-inline-start: 0; bottom: 0; height: 3px; width: calc(var(--p, 0) * 1%); background: var(--c); }
        .row.next { opacity: .85; filter: none; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 40%, transparent); }
        .row.next small { color: var(--c); font-weight: 600; }
        h4 { margin: 6px 2px 0; font-size: .82rem; font-weight: 600; color: var(--bb-muted); }
        .nextup { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: var(--bb-radius); text-decoration: none; color: inherit;
            border: 1px dashed color-mix(in srgb, var(--c) 55%, transparent); }
        .nextup .icon { color: var(--c); }
        .nextup > span { flex: 1; display: grid; gap: 2px; line-height: 1.5; min-width: 0; }
        .nextup b.cd { font-variant-numeric: tabular-nums; color: var(--c); white-space: nowrap; }
        .row.wide { grid-template-columns: 26px minmax(0, 1fr); }
        .row.wide small { display: block; text-align: start; max-width: none; }
        .links { display: flex; gap: 8px; flex-wrap: wrap; }
    `];

    constructor() {
        super();
        this.now = new Date();
    }

    connectedCallback() {
        super.connectedCallback();
        currentWeather().then(w => w && this.requestUpdate());
        const tick = () => { clearTimeout(this._tick); this.now = new Date(); this._tick = setTimeout(tick, 60000 - (Date.now() % 60000) + 50); };
        this._tick = setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
        this._unwake = onWake(tick);
    }

    disconnectedCallback() {
        clearTimeout(this._tick);
        this._unwake?.();
        super.disconnectedCallback();
    }

    clock(hour) {
        const d = new Date(this.now);
        const m = Math.round(fix(hour) * 60);
        d.setHours(Math.floor(m / 60) % 24, m % 60, 0, 0);
        return new Intl.DateTimeFormat(this.locale('gregory'), { hour: 'numeric', minute: '2-digit' }).format(d);
    }

    /** A duration in words: «ساعتين و١٠ دقائق», «2 h 10 min». */
    dur(hours) {
        const m = Math.round(hours * 60);
        if (m < 1) return this.t('soon');
        const h = Math.floor(m / 60), mm = m % 60;
        return [h ? this.tn('hrs', h) : '', mm ? this.tn('mins', mm) : ''].filter(Boolean).join(this.t('and'));
    }

    /** When a greyed row opens: «in 2 h 10 min», or «Tomorrow, 4:51» once it is past midnight. */
    wait(x, hour) {
        return hour + x.until >= 24 ? this.t('tomorrow', { t: this.clock(x.w[0]) }) : this.t('in', { t: this.dur(x.until) });
    }

    render() {
        const now = this.now;
        const hour = now.getHours() + now.getMinutes() / 60;
        const p = prayerHours(now);
        const all = moments(now, x => { const m = Math.max(0, Math.round(x * 60)); return this.digitsIn(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`); })
            .map(m => ({ ...m, app: appById(m.app) })).filter(m => m.app && isShown(m.app));
        const seen = new Set();
        const on = all.filter(m => m.active && !seen.has(m.path || m.app.path) && seen.add(m.path || m.app.path));

        // The day: each prayer of the hour (lib/salat-now.js) and each daily moment, from this minute on.
        const sw = salatWindows(p);
        const day = [
            ...Object.entries(SALAT_NOW).map(([k, s]) => ({ id: k, app: appById(s.app), icon: s.icon, label: s.label, windows: [sw[k]], path: null })).filter(x => x.app),
            // Duha and the last third are already among the prayers: not twice.
            ...all.filter(m => m.kind === 'day' && !['duha', 'qiyam', 'third'].includes(m.id))
        ].map(x => {
            const until = hoursUntil(hour, x.windows);
            const w = x.windows.find(([a, b]) => hoursUntil(hour, [[a, b]]) === until) || x.windows[0];
            return { ...x, until, w };
        }).sort((a, b) => a.until - b.until || fix(a.w[0]) - fix(b.w[0]));
        // A salat key whose window is empty tonight (a short night) never opens: leave it out.
        const dayRows = day.filter(x => fix(x.w[1]) !== fix(x.w[0]));

        // On now: how long is left, and how far along (the bar under the row). The first one to come is marked «next».
        const len = w => fix(w[1] - w[0]) || 24;
        const left = w => fix(w[1] - hour);
        const upcoming = dayRows.filter(x => x.until > 0);
        const next = upcoming[0];
        const today = upcoming.filter(x => hour + x.until < 24), tomorrow = upcoming.filter(x => hour + x.until >= 24);
        const row = x => html`<a class="row ${x.until === 0 ? 'live' : ''} ${x === next ? 'next' : ''}" href=${x.path || x.app.path}
            style="--c:${x.app.color}${x.until === 0 ? `;--p:${Math.round(100 - (left(x.w) / len(x.w)) * 100)}` : ''}">
            ${icon(x.icon || x.app.icon)}<span class="lbl"><span class="t">${this.clock(x.w[0])} – ${this.clock(x.w[1])}</span><b>${pick(x.label, this.lang)}</b></span><small>${x.until === 0 ? this.t('left', { t: this.dur(left(x.w)) }) : this.wait(x, hour)}</small></a>`;
        const wide = x => html`<a class="row wide ${x.active ? 'live' : ''}" href=${x.path || x.app.path} style="--c:${x.app.color}">
            ${icon(x.icon || x.app.icon)}<span><b>${pick(x.label, this.lang)}</b><small>${x.active ? this.t('live') : pick(x.when, this.lang)}</small></span></a>`;

        return html`<div class="board">
            <section>
                <h3>${icon('radio_button_checked')}${this.t('on')}</h3>
                <bb-salat-now></bb-salat-now>
                ${on.length ? html`<div class="grid">${on.map(m => html`<a class="on" href=${m.path || m.app.path} style="--c:${m.app.color}">${icon(m.icon || m.app.icon)}<b>${pick(m.label, this.lang)}</b></a>`)}</div>`
                    : html`<p class="note">${this.t('none')}</p>`}
            </section>
            <section>
                <h3>${icon('schedule')}${this.t('today')}</h3>
                ${next ? html`<a class="nextup" href=${next.path || next.app.path} style="--c:${next.app.color}">${icon(next.icon || next.app.icon)}
                    <span><span>${this.t('next', { l: pick(next.label, this.lang) })}</span><b class="cd">${this.wait(next, hour)}</b></span></a>` : ''}
                <div class="rows">${dayRows.filter(x => x.until === 0).map(row)}</div>
                ${today.length ? html`<h4>${this.t('laterToday')}</h4><div class="rows">${today.map(row)}</div>` : ''}
                ${tomorrow.length ? html`<h4>${this.t('tomorrowH')}</h4><div class="rows">${tomorrow.map(row)}</div>` : ''}
                ${p.known ? '' : html`<p class="note">${this.t('estimated')} <a href="/mawaqit-as-salat/">${this.t('times')}</a></p>`}
            </section>
            <section>
                <h3>${icon('date_range')}${this.t('week')}</h3>
                <div class="rows">${all.filter(m => m.kind === 'week').map(wide)}</div>
            </section>
            <section>
                <h3>${icon('event')}${this.t('year')}</h3>
                <div class="rows">${all.filter(m => m.kind === 'season').map(wide)}</div>
                <div class="links"><a class="btn ghost" href="/al-khatt-az-zamani/">${icon('timeline')}${this.t('timeline')}</a></div>
            </section>
        </div>`;
    }
}

customElements.get('now-board') || customElements.define('now-board', NowBoard);
