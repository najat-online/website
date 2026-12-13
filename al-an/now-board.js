import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { appById, isShown } from '../lib/apps.js';
import { moments, hoursUntil } from '../lib/now.js';
import { SALAT_NOW, salatWindows, prayerHours } from '../lib/salat-now.js';
import '../lib/salat-now-card.js';

// <now-board>: every moment of «Now» (lib/now.js, lib/salat-now.js) at once. What is on now in colour at the top;
// then the day hour by hour from this minute on (the prayer of each hour and the daily moments, the ones on now
// highlighted, the others greyed with when they open), the week, and the year. Redrawn every minute.
const fix = x => ((x % 24) + 24) % 24;

export class NowBoard extends I18nElement {
    static properties = { now: { state: true } };

    static strings = {
        en: { on: 'On now', today: 'Today, hour by hour', week: 'In the week', year: 'In the year', live: 'Now', in: 'in {t}', none: 'Nothing else right now.',
            estimated: 'Usual hours: set your city in Prayer times for exact ones.', times: 'Prayer times', timeline: 'The year’s timeline' },
        ar: { on: 'الآن', today: 'اليوم ساعة بساعة', week: 'في الأسبوع', year: 'في السنة', live: 'الآن', in: 'بعد {t}', none: 'لا شيء آخر الآن.',
            estimated: 'أوقات تقريبية: اختر مدينتك في مواقيت الصلاة لتدقيقها.', times: 'مواقيت الصلاة', timeline: 'الخط الزمني للسنة' },
        fr: { on: 'En ce moment', today: 'Aujourd’hui, heure par heure', week: 'Dans la semaine', year: 'Dans l’année', live: 'Maintenant', in: 'dans {t}', none: 'Rien d’autre en ce moment.',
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
        .row { display: grid; grid-template-columns: 7.4em 26px minmax(0, 1fr) auto; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px;
            text-decoration: none; color: inherit; opacity: .5; filter: grayscale(1); transition: opacity .2s; }
        .row:hover { opacity: .8; }
        .row.live { opacity: 1; filter: none; background: color-mix(in srgb, var(--c) 12%, var(--bb-surface)); }
        .row .t { font-variant-numeric: tabular-nums; font-size: .82rem; color: var(--bb-muted); white-space: nowrap; }
        .row .icon { color: var(--c); }
        .row b { font-weight: 500; line-height: 1.5; }
        .row small { font-size: .78rem; color: var(--bb-muted); white-space: nowrap; }
        .row.live small { color: var(--c); font-weight: 700; }
        .row.wide { grid-template-columns: 26px minmax(0, 1fr); }
        .row.wide small { white-space: normal; display: block; }
        .links { display: flex; gap: 8px; flex-wrap: wrap; }
    `];

    constructor() {
        super();
        this.now = new Date();
    }

    connectedCallback() {
        super.connectedCallback();
        const tick = () => { this.now = new Date(); this._t = setTimeout(tick, 60000 - (Date.now() % 60000) + 50); };
        this._t = setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
    }

    disconnectedCallback() {
        clearTimeout(this._t);
        super.disconnectedCallback();
    }

    clock(hour) {
        const d = new Date(this.now);
        const m = Math.round(fix(hour) * 60);
        d.setHours(Math.floor(m / 60) % 24, m % 60, 0, 0);
        return new Intl.DateTimeFormat(this.locale('gregory'), { hour: 'numeric', minute: '2-digit' }).format(d);
    }

    wait(hours) {
        const m = Math.round(hours * 60);
        return this.t('in', { t: this.digitsIn(m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`) });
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
            ...Object.entries(SALAT_NOW).map(([k, s]) => ({ id: k, app: appById(s.app), label: s.label, windows: [sw[k]], path: null })).filter(x => x.app),
            ...all.filter(m => m.kind === 'day')
        ].map(x => {
            const until = hoursUntil(hour, x.windows);
            const w = x.windows.find(([a, b]) => hoursUntil(hour, [[a, b]]) === until) || x.windows[0];
            return { ...x, until, w };
        }).sort((a, b) => a.until - b.until || fix(a.w[0]) - fix(b.w[0]));
        // A salat key whose window is empty tonight (a short night) never opens: leave it out.
        const dayRows = day.filter(x => fix(x.w[1]) !== fix(x.w[0]));

        const row = x => html`<a class="row ${x.until === 0 ? 'live' : ''}" href=${x.path || x.app.path} style="--c:${x.app.color}">
            <span class="t">${this.clock(x.w[0])} – ${this.clock(x.w[1])}</span>${icon(x.app.icon)}
            <b>${pick(x.label, this.lang)}</b><small>${x.until === 0 ? this.t('live') : this.wait(x.until)}</small></a>`;
        const wide = x => html`<a class="row wide ${x.active ? 'live' : ''}" href=${x.path || x.app.path} style="--c:${x.app.color}">
            ${icon(x.app.icon)}<span><b>${pick(x.label, this.lang)}</b><small>${x.active ? this.t('live') : pick(x.when, this.lang)}</small></span></a>`;

        return html`<div class="card panel">
            <section>
                <h3>${icon('radio_button_checked')}${this.t('on')}</h3>
                <bb-salat-now></bb-salat-now>
                ${on.length ? html`<div class="grid">${on.map(m => html`<a class="on" href=${m.path || m.app.path} style="--c:${m.app.color}">${icon(m.app.icon)}<b>${pick(m.label, this.lang)}</b></a>`)}</div>`
                    : html`<p class="note">${this.t('none')}</p>`}
            </section>
            <section>
                <h3>${icon('schedule')}${this.t('today')}</h3>
                <div class="rows">${dayRows.map(row)}</div>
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
