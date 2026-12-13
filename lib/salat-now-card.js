import { html, css } from './lit.js';
import { I18nElement, pick } from './i18n.js';
import { base, icon } from './ui.js';
import { appById } from './apps.js';
import { salatNow, onWake } from './salat-now.js';

// <bb-salat-now>: the prayer of this moment as one card (lib/salat-now.js): what to pray now, its source, the page
// that teaches it, and a link to the reminders. On the home page («Now») and on /muqtarahat/. It follows the clock.
export class BbSalatNow extends I18nElement {
    static properties = { now: { state: true } };

    static strings = {
        en: { title: 'Pray now', open: 'How to pray it', reminders: 'Reminders', times: 'Set your prayer times', estimated: 'Usual hours: open the prayer times for yours.', guessed: 'Times of {c}, from your time zone: choose your city for exact times.' },
        ar: { title: 'صلاة الآن', open: 'كيف تصلّيها', reminders: 'التذكيرات', times: 'اضبط مواقيتك', estimated: 'بحسب الأوقات المعتادة: افتح مواقيت الصلاة لتُضبط على مدينتك.', guessed: 'بحسب مواقيت {c} من منطقتك الزمنية: اختر مدينتك لمواقيت دقيقة.' },
        fr: { title: 'Prier maintenant', open: 'Comment la prier', reminders: 'Rappels', times: 'Régler vos horaires', estimated: 'Heures habituelles : ouvrez les horaires de prière pour les vôtres.', guessed: 'Horaires de {c}, d’après votre fuseau horaire : choisissez votre ville pour des horaires exacts.' }
    };

    static styles = [base, css`
        :host { display: block; }
        .salat { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 14px; padding: 16px; border-radius: var(--bb-radius-lg, 22px); text-decoration: none;
            color: var(--bb-text); background: linear-gradient(135deg, color-mix(in srgb, var(--c) 14%, var(--bb-surface)), var(--bb-surface)); border: 1px solid color-mix(in srgb, var(--c) 25%, var(--bb-border)); }
        .salat > .icon { grid-row: span 3; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 14px; font-size: 28px;
            color: #fff; background: var(--c); }
        small { color: var(--bb-muted); font-weight: 600; font-size: .78rem; letter-spacing: .02em; }
        strong { font-size: 1.05rem; line-height: 1.5; }
        p { color: var(--bb-muted); font-size: .9rem; line-height: 1.7; margin: 0; }
        .row { grid-column: 2; display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }
        .row a { display: inline-flex; align-items: center; gap: 4px; padding: 5px 12px; border-radius: 999px; font-size: .85rem; text-decoration: none;
            color: var(--bb-text); background: var(--bb-surface-2); }
        .row a.main { color: #fff; background: var(--c); }
        .row .icon { font-size: 18px; }
        .est { grid-column: 2; font-size: .8rem; }
    `];

    constructor() {
        super();
        this.now = new Date();
    }

    connectedCallback() {
        super.connectedCallback();
        // On the minute; and at once when the page is seen again (a phone asleep, a tab in the background, an installed
        // app reopened: their timers wait), and when the times of the city are known.
        const tick = () => { clearTimeout(this._tick); this.now = new Date(); this._tick = setTimeout(tick, 60000 - (Date.now() % 60000) + 50); };
        this._tick = setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
        this._unwake = onWake(tick);
    }

    disconnectedCallback() {
        clearTimeout(this._tick);
        this._unwake?.();
        super.disconnectedCallback();
    }

    render() {
        const s = salatNow(this.now);
        const app = appById(s.app);
        if (!app) return '';
        return html`<div class="salat" style="--c:${app.color}">
            <span class="icon">${icon(s.icon)}</span>
            <small>${this.t('title')}</small>
            <strong>${pick(s.label, this.lang)}</strong>
            <p>${pick(s.note, this.lang)}</p>
            <div class="row">
                <a class="main" href=${s.path || app.path}>${icon(app.icon)}${this.t('open')}</a>
                <a href="/at-tadhkirat/">${icon('notifications_active')}${this.t('reminders')}</a>
                ${s.known ? '' : html`<a href="/mawaqit-as-salat/">${icon('mosque')}${this.t('times')}</a>`}
            </div>
            ${s.known ? '' : html`<p class="est">${s.guessed ? this.t('guessed', { c: pick(s.guessed, this.lang) }) : this.t('estimated')}</p>`}
        </div>`;
    }
}

customElements.get('bb-salat-now') || customElements.define('bb-salat-now', BbSalatNow);
