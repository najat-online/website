import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, saveProgress } from '../lib/store.js';
import { hijri, utcDay, formatHijri, CAL } from '../lib/hijri.js';

// A daily checklist of worship, kept only on this device (localStorage "bb.tracker":
// { "2026-10-25": { done: { fajr: true, … }, quran: 4 } }). In Ramadan the fast and
// taraweeh replace the voluntary fast. Each item links to the app that helps with it.
const t = (en, ar, fr) => ({ en, ar, fr });
const PRAYERS = [
    ['fajr', t('Fajr', 'الفجر', 'Fajr')], ['dhuhr', t('Dhuhr', 'الظهر', 'Dhohr')], ['asr', t('Asr', 'العصر', 'Asr')],
    ['maghrib', t('Maghrib', 'المغرب', 'Maghrib')], ['isha', t('Isha', 'العشاء', 'Icha')]
];
const DEEDS = [
    { id: 'morning', name: t('Morning adhkar', 'أذكار الصباح', 'Adhkar du matin'), icon: 'wb_sunny', link: '/adhkar-as-sabah/' },
    { id: 'evening', name: t('Evening adhkar', 'أذكار المساء', 'Adhkar du soir'), icon: 'bedtime', link: '/adhkar-al-masa/' },
    { id: 'duha', name: t('Duha prayer', 'صلاة الضحى', 'Prière du Douha'), icon: 'light_mode', link: '/salat-ad-duha/' },
    { id: 'witr', name: t('Witr', 'الوتر', 'Witr'), icon: 'dark_mode', link: '/ash-shaf-wal-witr/' },
    { id: 'taraweeh', name: t('Taraweeh', 'التراويح', 'Tarawih'), icon: 'mosque', ramadan: true },
    { id: 'fast', name: t('Voluntary fast', 'صيام تطوع', 'Jeûne surérogatoire'), icon: 'no_meals', link: '/siyam-at-tatawwu/', ramadan: false },
    { id: 'ramadanFast', name: t('Fast of Ramadan', 'صيام رمضان', 'Jeûne du Ramadan'), icon: 'no_meals', ramadan: true },
    { id: 'sadaqa', name: t('Charity', 'صدقة', 'Aumône'), icon: 'volunteer_activism', link: '/as-sadaqa/' }
];
const KEY = 'tracker';

const pad = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const hijriMonth = d => hijri(utcDay(d)).m;

export class TrackerApp extends I18nElement {
    static properties = { day: { state: true }, log: { state: true } };

    static strings = {
        en: {
            prayers: 'The five prayers', quran: 'Quran', pages: 'Pages read', more: 'Good deeds', streak: 'Days in a row with the five prayers',
            last30: 'The last 30 days', today: 'Today', prevDay: 'Previous day', nextDay: 'Next day', open: 'Open',
            privacy: 'Kept only on this device. Nobody else sees it.', doneOf: '{a} of {b}', reset: 'Clear this day',
            intention: 'Deeds are by intentions; what counts is sincerity, not the tally.'
        },
        ar: {
            prayers: 'الصلوات الخمس', quran: 'القرآن', pages: 'الصفحات المقروءة', more: 'أعمال صالحة',
            streak: { one: 'يوم واحد متتالٍ بالصلوات الخمس', two: 'يومان متتاليان بالصلوات الخمس', few: '{n} أيام متتالية بالصلوات الخمس', many: '{n} يوماً متتالياً بالصلوات الخمس' },
            last30: 'آخر ٣٠ يوماً', today: 'اليوم', prevDay: 'اليوم السابق', nextDay: 'اليوم التالي', open: 'افتح',
            privacy: 'تُحفظ على هذا الجهاز فقط، ولا يراها أحد غيرك.', doneOf: '{a} من {b}', reset: 'مسح هذا اليوم',
            intention: 'إنما الأعمال بالنيات؛ والعبرة بالإخلاص لا بالعدد.'
        },
        fr: {
            prayers: 'Les cinq prières', quran: 'Coran', pages: 'Pages lues', more: 'Bonnes actions', streak: 'Jours de suite avec les cinq prières',
            last30: 'Les 30 derniers jours', today: 'Aujourd’hui', prevDay: 'Jour précédent', nextDay: 'Jour suivant', open: 'Ouvrir',
            privacy: 'Gardé seulement sur cet appareil. Personne d’autre ne le voit.', doneOf: '{a} sur {b}', reset: 'Effacer ce jour',
            intention: 'Les actes ne valent que par les intentions ; c’est la sincérité qui compte, pas le décompte.'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #37956e; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .days { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .days .label { text-align: center; display: flex; flex-direction: column; line-height: 1.3; }
        .days .label small { color: var(--bb-muted); }
        .summary { display: flex; align-items: center; gap: 16px; padding: 16px; }
        .ring { --p: 0; width: 64px; height: 64px; border-radius: 50%; flex: none; display: grid; place-items: center; font-weight: 700;
            background: radial-gradient(closest-side, var(--bb-elevated) 78%, transparent 80% 100%), conic-gradient(var(--c) calc(var(--p) * 1%), var(--bb-surface-2) 0); }
        .summary small { color: var(--bb-muted); }
        h2 { font-size: var(--bb-h2, 1.05rem); }
        .prayers { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
        .prayer { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: var(--bb-radius);
            border: 1px solid var(--bb-border); background: var(--bb-elevated); color: var(--bb-text); font-size: .85rem; }
        .prayer[aria-pressed="true"], .deed[aria-pressed="true"] { border-color: var(--c); background: color-mix(in srgb, var(--c) 12%, var(--bb-elevated)); }
        .prayer[aria-pressed="true"] .icon, .deed[aria-pressed="true"] > .icon { color: var(--ct); }
        .deeds { display: grid; gap: 8px; }
        .deed { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: var(--bb-radius);
            border: 1px solid var(--bb-border); background: var(--bb-elevated); color: var(--bb-text); text-align: start; }
        .deed span:not(.icon) { flex: 1; }
        .deed a { color: var(--bb-muted); font-size: .85rem; display: inline-flex; align-items: center; justify-content: center; min-width: 36px; min-height: 36px; }
        .stepper { display: flex; align-items: center; gap: 10px; padding: 12px 14px; }
        .stepper span:not(.icon) { flex: 1; }
        .stepper b { min-width: 2.5em; text-align: center; font-size: 1.2rem; }
        .grid30 { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 5px; }
        .cell { aspect-ratio: 1; border-radius: var(--bb-radius-sm); background: var(--bb-surface-2); border: 0; padding: 0; }
        .cell[data-l="1"] { background: color-mix(in srgb, var(--c) 30%, var(--bb-surface-2)); }
        .cell[data-l="2"] { background: color-mix(in srgb, var(--c) 60%, var(--bb-surface-2)); }
        .cell[data-l="3"] { background: var(--c); }
        .cell.sel { outline: 2px solid var(--bb-text); outline-offset: 1px; }
        .note { color: var(--bb-muted); font-size: .85rem; text-align: center; line-height: 1.6; }
    `];

    constructor() {
        super();
        this.log = store.get(KEY, {});
        this.day = new Date();
        this.day.setHours(12, 0, 0, 0);
    }

    get key() {
        return dayKey(this.day);
    }

    get entry() {
        return this.log[this.key] || { done: {}, quran: 0 };
    }

    get ramadan() {
        return hijriMonth(this.day) === 9;
    }

    get deeds() {
        return DEEDS.filter(d => d.ramadan === undefined || d.ramadan === this.ramadan);
    }

    save(entry) {
        const log = { ...this.log, [this.key]: entry };
        if (!Object.values(entry.done).some(Boolean) && !entry.quran) delete log[this.key];
        this.log = log;
        store.set(KEY, log);
        saveProgress('tracker', this.t('today'));
    }

    toggle(id) {
        const e = this.entry;
        this.save({ ...e, done: { ...e.done, [id]: !e.done[id] } });
    }

    pages(delta) {
        const e = this.entry;
        this.save({ ...e, quran: Math.max(0, (e.quran || 0) + delta) });
    }

    move(days) {
        const d = new Date(this.day);
        d.setDate(d.getDate() + days);
        if (d <= new Date()) this.day = d;
    }

    score(entry) {
        if (!entry) return 0;
        const prayers = PRAYERS.filter(([id]) => entry.done?.[id]).length;
        return prayers + Object.keys(entry.done || {}).filter(k => entry.done[k] && !PRAYERS.some(([p]) => p === k)).length + (entry.quran ? 1 : 0);
    }

    streak() {
        let n = 0;
        const d = new Date();
        d.setHours(12, 0, 0, 0);
        // Today counts once it is complete; an unfinished today does not break the streak.
        if (!PRAYERS.every(([id]) => this.log[dayKey(d)]?.done?.[id])) d.setDate(d.getDate() - 1);
        while (PRAYERS.every(([id]) => this.log[dayKey(d)]?.done?.[id])) {
            n++;
            d.setDate(d.getDate() - 1);
        }
        return n;
    }

    render() {
        const e = this.entry;
        const total = PRAYERS.length + this.deeds.length + 1;
        const done = this.score(e);
        const isToday = this.key === dayKey(new Date());
        const label = isToday ? this.t('today')
            : new Intl.DateTimeFormat(this.locale('gregory'), { weekday: 'long', day: 'numeric', month: 'long' }).format(this.day);
        const hijriDate = formatHijri(this.locale(CAL), utcDay(this.day), { day: 'numeric', month: 'long' });
        const streak = this.streak();
        return html`
            <bb-app-bar app="tracker" subheading=${hijriDate}></bb-app-bar>
            <main>
                <div class="days">
                    <button class="icon-btn" @click=${() => this.move(-1)} aria-label=${this.t('prevDay')} title=${this.t('prevDay')}>${icon('chevron_left', 'flip')}</button>
                    <span class="label"><strong>${label}</strong><small>${hijriDate}</small></span>
                    <button class="icon-btn" ?disabled=${isToday} @click=${() => this.move(1)} aria-label=${this.t('nextDay')} title=${this.t('nextDay')}>${icon('chevron_right', 'flip')}</button>
                </div>

                <section class="summary card">
                    <span class="ring" style="--p:${Math.round((done / total) * 100)}">${this.num(Math.round((done / total) * 100))}%</span>
                    <span><strong>${this.t('doneOf', { a: this.num(done), b: this.num(total) })}</strong><br>
                        <small>${streak ? this.tn('streak', streak) : this.t('intention')}</small></span>
                </section>

                <h2>${this.t('prayers')}</h2>
                <div class="prayers">
                    ${PRAYERS.map(([id, name]) => html`
                        <button class="prayer" aria-pressed=${!!e.done[id]} @click=${() => this.toggle(id)}>
                            ${icon(e.done[id] ? 'check_circle' : 'radio_button_unchecked', e.done[id] ? 'fill' : '')}${pick(name, this.lang)}
                        </button>`)}
                </div>

                <h2>${this.t('quran')}</h2>
                <div class="stepper card">
                    ${icon('menu_book')}<span>${this.t('pages')}</span>
                    <button class="icon-btn" @click=${() => this.pages(-1)} aria-label="−" ?disabled=${!e.quran}>${icon('remove')}</button>
                    <b>${this.num(e.quran || 0)}</b>
                    <button class="icon-btn" @click=${() => this.pages(1)} aria-label="+">${icon('add')}</button>
                    <a class="icon-btn" href="/al-quran-al-karim/" title=${this.t('open')} aria-label=${this.t('open')}>${icon('chevron_right', 'flip')}</a>
                </div>

                <h2>${this.t('more')}</h2>
                <div class="deeds">
                    ${this.deeds.map(d => html`
                        <button class="deed" aria-pressed=${!!e.done[d.id]} @click=${ev => !ev.composedPath()[0].closest?.('a') && this.toggle(d.id)}>
                            ${icon(e.done[d.id] ? 'check_circle' : d.icon, e.done[d.id] ? 'fill' : '')}
                            <span>${pick(d.name, this.lang)}</span>
                            ${d.link ? html`<a href=${d.link} title=${this.t('open')} aria-label=${this.t('open')}>${icon('chevron_right', 'flip')}</a>` : ''}
                        </button>`)}
                </div>

                <h2>${this.t('last30')}</h2>
                <div class="grid30" dir="ltr">
                    ${Array.from({ length: 30 }, (_, i) => {
                        const d = new Date();
                        d.setHours(12, 0, 0, 0);
                        d.setDate(d.getDate() - 29 + i);
                        const s = this.score(this.log[dayKey(d)]);
                        const level = s === 0 ? 0 : s < 5 ? 1 : s < total - 2 ? 2 : 3;
                        return html`<button class="cell ${dayKey(d) === this.key ? 'sel' : ''}" data-l=${level} @click=${() => (this.day = d)}
                            title=${dayKey(d)} aria-label=${dayKey(d)}></button>`;
                    })}
                </div>
                <p class="note">${this.t('privacy')}</p>
                ${Object.keys(e.done).length || e.quran ? html`<button class="btn ghost" style="justify-self:center" @click=${() => this.save({ done: {}, quran: 0 })}>${icon('restart_alt')}${this.t('reset')}</button>` : ''}
            </main>
        `;
    }
}

customElements.get('tracker-app') || customElements.define('tracker-app', TrackerApp);
