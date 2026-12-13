import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, saveProgress } from '../lib/store.js';
import { hijri, utcDay, formatHijri, CAL } from '../lib/hijri.js';

// A daily checklist of worship, kept only on this device (localStorage "bb.tracker":
// { "2026-10-25": { done: { fajr: true, … }, quran: 4 } }). In Ramadan the fast and
// taraweeh replace the voluntary fast and the night prayer. The voluntary prayers have their own section: the twelve
// Sunnah rakʿas (rawatib), then duha, the night prayer, witr and the rest. Surah al-Kahf shows on Fridays only.
// Each item links to the app that helps with it.
const t = (en, ar, fr) => ({ en, ar, fr });
const PRAYERS = [
    ['fajr', t('Fajr', 'الفجر', 'Fajr')], ['dhuhr', t('Dhuhr', 'الظهر', 'Dhohr')], ['asr', t('Asr', 'العصر', 'Asr')],
    ['maghrib', t('Maghrib', 'المغرب', 'Maghrib')], ['isha', t('Isha', 'العشاء', 'Icha')]
];
// The twelve confirmed Sunnah rakʿas around the obligatory prayers (Muslim 728).
const RAWATIB = [
    { id: 'r_fajr', n: 2, name: t('Before Fajr', 'قبل الفجر', 'Avant Fajr') },
    { id: 'r_dhuhr1', n: 4, name: t('Before Dhuhr', 'قبل الظهر', 'Avant Dhohr') },
    { id: 'r_dhuhr2', n: 2, name: t('After Dhuhr', 'بعد الظهر', 'Après Dhohr') },
    { id: 'r_maghrib', n: 2, name: t('After Maghrib', 'بعد المغرب', 'Après Maghrib') },
    { id: 'r_isha', n: 2, name: t('After ʿIsha', 'بعد العشاء', 'Après Icha') }
];
const NAWAFIL = [
    { id: 'duha', name: t('Duha prayer', 'صلاة الضحى', 'Prière du Douha'), icon: 'light_mode', link: '/salat-ad-duha/' },
    { id: 'qiyam', name: t('Night prayer', 'قيام الليل', 'Prière de la nuit'), icon: 'nights_stay', link: '/qiyam-al-layl/', ramadan: false },
    { id: 'taraweeh', name: t('Taraweeh', 'التراويح', 'Tarawih'), icon: 'mosque', link: '/qiyam-al-layl/', ramadan: true },
    { id: 'witr', name: t('Witr', 'الوتر', 'Witr'), icon: 'dark_mode', link: '/ash-shaf-wal-witr/' },
    { id: 'tahiyya', name: t('Greeting the mosque', 'تحية المسجد', 'Salut de la mosquée'), icon: 'mosque', link: '/tahiyyat-al-masjid/' },
    { id: 'wuduprayer', name: t('Two rakʿas after wudu', 'ركعتا الوضوء', 'Deux rakʿas après les ablutions'), icon: 'water_drop', link: '/rakata-al-wudu/' }
];
const DEEDS = [
    { id: 'morning', name: t('Morning adhkar', 'أذكار الصباح', 'Adhkar du matin'), icon: 'wb_sunny', link: '/adhkar-as-sabah/' },
    { id: 'evening', name: t('Evening adhkar', 'أذكار المساء', 'Adhkar du soir'), icon: 'bedtime', link: '/adhkar-al-masa/' },
    { id: 'afterPrayer', name: t('Adhkar after the prayers', 'الأذكار بعد الصلاة', 'Adhkar après les prières'), icon: 'auto_awesome', link: '/adhkar-bad-as-salat/' },
    { id: 'kahf', name: t('Surah al-Kahf', 'سورة الكهف', 'Sourate al-Kahf'), icon: 'auto_stories', link: '/surat-al-kahf/', friday: true },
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
            intention: 'Deeds are by intentions; what counts is sincerity, not the tally.',
            nawafil: 'Voluntary prayers', rawatib: 'The Sunnah prayers', rakas: '{a} of 12 rakʿas',
            house: 'Twelve rakʿas in a day and a night: a house is built for him in Paradise (Muslim 728).',
            week: 'The last 7 days', fullDays: 'Days with the five prayers', rakaWeek: 'Sunnah rakʿas', nights: 'Nights with witr', pagesWeek: 'Pages of Quran'
        },
        ar: {
            prayers: 'الصلوات الخمس', quran: 'القرآن', pages: 'الصفحات المقروءة', more: 'أعمال صالحة',
            streak: { one: 'يوم واحد متتالٍ بالصلوات الخمس', two: 'يومان متتاليان بالصلوات الخمس', few: '{n} أيام متتالية بالصلوات الخمس', many: '{n} يوماً متتالياً بالصلوات الخمس' },
            last30: 'آخر ٣٠ يوماً', today: 'اليوم', prevDay: 'اليوم السابق', nextDay: 'اليوم التالي', open: 'افتح',
            privacy: 'تُحفظ على هذا الجهاز فقط، ولا يراها أحد غيرك.', doneOf: '{a} من {b}', reset: 'مسح هذا اليوم',
            intention: 'إنما الأعمال بالنيات؛ والعبرة بالإخلاص لا بالعدد.',
            nawafil: 'النوافل', rawatib: 'السنن الرواتب', rakas: '{a} من ١٢ ركعة',
            house: 'من صلى اثنتي عشرة ركعة في يوم وليلة بُني له بهن بيت في الجنة (مسلم ٧٢٨).',
            week: 'آخر ٧ أيام', fullDays: 'أيام بالصلوات الخمس', rakaWeek: 'ركعات السنن', nights: 'ليالٍ بالوتر', pagesWeek: 'صفحات القرآن'
        },
        fr: {
            prayers: 'Les cinq prières', quran: 'Coran', pages: 'Pages lues', more: 'Bonnes actions', streak: 'Jours de suite avec les cinq prières',
            last30: 'Les 30 derniers jours', today: 'Aujourd’hui', prevDay: 'Jour précédent', nextDay: 'Jour suivant', open: 'Ouvrir',
            privacy: 'Gardé seulement sur cet appareil. Personne d’autre ne le voit.', doneOf: '{a} sur {b}', reset: 'Effacer ce jour',
            intention: 'Les actes ne valent que par les intentions ; c’est la sincérité qui compte, pas le décompte.',
            nawafil: 'Prières surérogatoires', rawatib: 'Les prières sunna', rakas: '{a} sur 12 rakʿas',
            house: 'Douze rakʿas en un jour et une nuit : une maison lui est bâtie au Paradis (Mouslim 728).',
            week: 'Les 7 derniers jours', fullDays: 'Jours avec les cinq prières', rakaWeek: 'Rakʿas sunna', nights: 'Nuits avec le witr', pagesWeek: 'Pages de Coran'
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
        .rawatib { display: grid; gap: 10px; padding: 14px; }
        .rawatib .head { display: flex; align-items: center; gap: 10px; }
        .rawatib .head span:not(.icon) { flex: 1; }
        .rawatib .head a { color: var(--bb-muted); display: inline-flex; min-width: 36px; min-height: 36px; align-items: center; justify-content: center; }
        .bar { height: 6px; border-radius: 3px; background: var(--bb-surface-2); overflow: hidden; }
        .bar i { display: block; height: 100%; background: var(--c); transition: width .2s; }
        .chips5 { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
        .chips5 .prayer b { font-size: 1.05rem; }
        .chips5 .prayer small { font-size: .72rem; color: var(--bb-muted); text-align: center; line-height: 1.2; }
        .house { margin: 0; font-size: .85rem; color: var(--ct, var(--c)); text-align: center; }
        .stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
        .stat { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 12px 6px; text-align: center; }
        .stat b { font-size: 1.3rem; color: var(--ct, var(--c)); }
        .stat small { color: var(--bb-muted); font-size: .75rem; line-height: 1.25; }
        @media (max-width: 420px) { .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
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

    shown(list) {
        const friday = this.day.getDay() === 5;
        return list.filter(d => (d.ramadan === undefined || d.ramadan === this.ramadan) && (!d.friday || friday));
    }

    get deeds() {
        return this.shown(DEEDS);
    }

    get nawafil() {
        return this.shown(NAWAFIL);
    }

    rakas(entry) {
        return RAWATIB.reduce((a, r) => a + (entry?.done?.[r.id] ? r.n : 0), 0);
    }

    /** Totals over the last seven days, today included. */
    week() {
        const w = { full: 0, rakas: 0, witr: 0, pages: 0 };
        const d = new Date();
        d.setHours(12, 0, 0, 0);
        for (let i = 0; i < 7; i++) {
            const e = this.log[dayKey(d)];
            if (e) {
                if (PRAYERS.every(([id]) => e.done?.[id])) w.full++;
                w.rakas += this.rakas(e);
                if (e.done?.witr) w.witr++;
                w.pages += e.quran || 0;
            }
            d.setDate(d.getDate() - 1);
        }
        return w;
    }

    deedList(list, e) {
        return html`<div class="deeds">
            ${list.map(d => html`
                <button class="deed" aria-pressed=${!!e.done[d.id]} @click=${ev => !ev.composedPath()[0].closest?.('a') && this.toggle(d.id)}>
                    ${icon(e.done[d.id] ? 'check_circle' : d.icon, e.done[d.id] ? 'fill' : '')}
                    <span>${pick(d.name, this.lang)}</span>
                    ${d.link ? html`<a href=${d.link} title=${this.t('open')} aria-label=${this.t('open')}>${icon('chevron_right', 'flip')}</a>` : ''}
                </button>`)}
        </div>`;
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
        const total = PRAYERS.length + RAWATIB.length + this.nawafil.length + this.deeds.length + 1;
        const rakas = this.rakas(e);
        const w = this.week();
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

                <h2>${this.t('nawafil')}</h2>
                <section class="rawatib card">
                    <div class="head">${icon('schedule')}<span><strong>${this.t('rawatib')}</strong><br><small>${this.t('rakas', { a: this.num(rakas) })}</small></span>
                        <a href="/as-sunan-ar-rawatib/" title=${this.t('open')} aria-label=${this.t('open')}>${icon('chevron_right', 'flip')}</a></div>
                    <div class="bar"><i style="width:${Math.round((rakas / 12) * 100)}%"></i></div>
                    <div class="chips5">
                        ${RAWATIB.map(r => html`
                            <button class="prayer" aria-pressed=${!!e.done[r.id]} @click=${() => this.toggle(r.id)}>
                                <b>${this.num(r.n)}</b><small>${pick(r.name, this.lang)}</small>
                            </button>`)}
                    </div>
                    ${rakas === 12 ? html`<p class="house">${icon('home', 'fill')} ${this.t('house')}</p>` : ''}
                </section>
                ${this.deedList(this.nawafil, e)}

                <h2>${this.t('quran')}</h2>
                <div class="stepper card">
                    ${icon('menu_book')}<span>${this.t('pages')}</span>
                    <button class="icon-btn" @click=${() => this.pages(-1)} aria-label="−" ?disabled=${!e.quran}>${icon('remove')}</button>
                    <b>${this.num(e.quran || 0)}</b>
                    <button class="icon-btn" @click=${() => this.pages(1)} aria-label="+">${icon('add')}</button>
                    <a class="icon-btn" href="/al-quran-al-karim/" title=${this.t('open')} aria-label=${this.t('open')}>${icon('chevron_right', 'flip')}</a>
                </div>

                <h2>${this.t('more')}</h2>
                ${this.deedList(this.deeds, e)}

                <h2>${this.t('week')}</h2>
                <div class="stats">
                    <div class="stat card"><b>${this.num(w.full)}</b><small>${this.t('fullDays')}</small></div>
                    <div class="stat card"><b>${this.num(w.rakas)}</b><small>${this.t('rakaWeek')}</small></div>
                    <div class="stat card"><b>${this.num(w.witr)}</b><small>${this.t('nights')}</small></div>
                    <div class="stat card"><b>${this.num(w.pages)}</b><small>${this.t('pagesWeek')}</small></div>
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
