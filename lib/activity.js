import { html, css } from './lit.js';
import { I18nElement } from './i18n.js';
import { getActivity, dayKey } from './store.js';

// "Activity history" card shown under every app (added by <bb-app-bar>; the home page places its
// own, for all apps together): the streak of days with some activity and the last seven days as bars.
const plural = (one, two, few, many) => ({ one, two, few, many });

const daysAgo = n => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - n);
    return d;
};

export class BbActivity extends I18nElement {
    static properties = { app: { type: String }, days: { state: true } };

    static strings = {
        en: { history: 'Activity history', streak: { one: '1-day streak', other: '{n}-day streak' } },
        ar: { history: 'سجل النشاط', streak: plural('مواظبة يوم واحد', 'مواظبة يومين', 'مواظبة {n} أيام', 'مواظبة {n} يومًا') },
        fr: { history: 'Historique d’activité', streak: { one: '{n} jour de suite', other: '{n} jours de suite' } }
    };

    static styles = css`
        :host { display: block; }
        /* Layout on an inner box: the page's reset (* { margin: 0 }) would override :host margins. */
        .wrap { max-width: 680px; margin: var(--bb-activity-margin, 8px auto 40px); padding: var(--bb-activity-padding, 0 var(--bb-gutter)); }
        * { box-sizing: border-box; margin: 0; }
        .card { background: var(--bb-elevated); border: 1px solid var(--bb-border); border-radius: var(--bb-radius); padding: 16px; display: grid; gap: 12px; }
        .head { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: .9rem; font-weight: 600; }
        .title { display: inline-flex; align-items: center; gap: 2px; min-height: 36px; color: inherit; text-decoration: none; }
        .title:hover { color: var(--bb-primary); }
        .title .icon { font-variation-settings: 'FILL' 0; }
        :host(:dir(rtl)) .title .icon, .title:dir(rtl) .icon { transform: scaleX(-1); }
        .streak { display: inline-flex; align-items: center; gap: 4px; color: var(--bb-primary); }
        .icon { font-family: 'Material Symbols Rounded'; font-size: 18px; line-height: 1; font-weight: normal; direction: ltr;
            font-feature-settings: 'liga'; font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24; user-select: none; }
        .bars { display: flex; gap: 6px; height: 104px; }
        .day { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .n { font-size: .72rem; color: var(--bb-muted); font-variant-numeric: tabular-nums; }
        .track { flex: 1; width: 100%; display: flex; align-items: flex-end; border-radius: 4px; background: var(--bb-surface-2); overflow: hidden; }
        .fill { width: 100%; border-radius: 4px; background: color-mix(in srgb, var(--bb-primary) 35%, var(--bb-surface-2)); transition: height .4s ease-out; }
        .today .fill { background: var(--bb-primary); }
        .wd { font-size: .7rem; font-weight: 600; color: var(--bb-muted); text-transform: uppercase; }
        .today .wd, .today .n { color: var(--bb-text); }
        @media (prefers-reduced-motion: reduce) { .fill { transition: none; } }
    `;

    constructor() {
        super();
        this.app = '';
        this.days = {};
        this._refresh = () => (this.days = getActivity(this.app));
        this._onStorage = e => { if (!e.key || e.key === 'bb.activity') this._refresh(); };
    }

    connectedCallback() {
        super.connectedCallback();
        this._refresh();
        window.addEventListener('bb-activity', this._refresh);
        window.addEventListener('storage', this._onStorage);
        // A page left open past midnight moves on to the new day.
        this._timer = setInterval(this._refresh, 60000);
    }

    disconnectedCallback() {
        window.removeEventListener('bb-activity', this._refresh);
        window.removeEventListener('storage', this._onStorage);
        clearInterval(this._timer);
        super.disconnectedCallback();
    }

    willUpdate(changed) {
        if (changed.has('app')) this._refresh();
    }

    /** Days in a row with some activity; a quiet today does not break the run yet. */
    streak() {
        let i = this.days[dayKey()] > 0 ? 0 : 1;
        let n = 0;
        while (this.days[dayKey(daysAgo(i))] > 0) {
            n++;
            i++;
        }
        return n;
    }

    render() {
        const week = Array.from({ length: 7 }, (_, i) => daysAgo(6 - i));
        const counts = week.map(d => this.days[dayKey(d)] || 0);
        const peak = Math.max(1, ...counts);
        const weekday = new Intl.DateTimeFormat(this.locale('gregory'), { weekday: 'narrow' });
        const full = new Intl.DateTimeFormat(this.locale('gregory'), { weekday: 'long', day: 'numeric', month: 'short' });
        return html`
            <div class="wrap"><section class="card" dir=${this.uiDir} aria-label=${this.t('history')}>
                <div class="head">
                    <a class="title" href="/profile/" title=${this.t('profile')}>${this.t('history')}<span class="icon" aria-hidden="true">chevron_right</span></a>
                    <span class="streak"><span class="icon" aria-hidden="true">local_fire_department</span>${this.tn('streak', this.streak())}</span>
                </div>
                <div class="bars">
                    ${week.map((d, i) => html`
                        <div class="day ${i === 6 ? 'today' : ''}" title="${full.format(d)} · ${this.num(counts[i])}">
                            <span class="n">${this.num(counts[i])}</span>
                            <span class="track"><span class="fill" style="height:${counts[i] ? Math.max(5, (counts[i] / peak) * 100) : 0}%"></span></span>
                            <span class="wd">${weekday.format(d)}</span>
                        </div>`)}
                </div>
            </section></div>
        `;
    }
}

customElements.get('bb-activity') || customElements.define('bb-activity', BbActivity);
