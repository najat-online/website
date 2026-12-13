import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { DAY, CAL, hijri, utcDay, monthStart, formatHijri } from '../lib/hijri.js';

// <ramadan-ready>: getting ready for the next Ramadan, from today. The days left; the days of the last Ramadan
// still to make up (read from the fasting tracker, "bb.siyam.track") and the pace to finish them in time; a Quran
// goal for Ramadan and this week's warm-up pages (a quarter of the Ramadan pace eight weeks or more before, the full
// pace in its last week); and habits to start now, ticked on this device ("bb.ramadanready" = { khatmas, habits: {id: true} }).
const KEY = 'ramadanready';
const t3 = (en, ar, fr) => ({ en, ar, fr });
const HABITS = [
    { id: 'shaban', icon: 'nightlight', href: '/shahr-shaban/', name: t3('Fast often in Shaʿban, as the Prophet ﷺ did', 'أكثر من الصيام في شعبان كما كان النبي ﷺ يفعل', 'Jeûner souvent en Chaʿban, comme le Prophète ﷺ') },
    { id: 'monthu', icon: 'event_repeat', href: '/siyam-at-tatawwu/', name: t3('Fast Mondays and Thursdays', 'صم الاثنين والخميس', 'Jeûner le lundi et le jeudi') },
    { id: 'qiyam', icon: 'nights_stay', href: '/qiyam-al-layl/', name: t3('Two rakʿas of night prayer before sleeping', 'ركعتان من قيام الليل قبل النوم', 'Deux rakʿas de prière de nuit avant de dormir') },
    { id: 'quran', icon: 'menu_book', href: '/mukhattat-al-khatma/', name: t3('A daily portion of Quran, this week’s pages', 'ورد يومي من القرآن بصفحات هذا الأسبوع', 'Une portion de Coran chaque jour, les pages de la semaine') },
    { id: 'adhkar', icon: 'wb_sunny', href: '/adhkar-as-sabah-wal-masa/', name: t3('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Les adhkar du matin et du soir') },
    { id: 'sadaqa', icon: 'volunteer_activism', href: '/as-sadaqa/', name: t3('A small charity every day', 'صدقة يومية ولو قليلة', 'Une petite aumône chaque jour') },
    { id: 'fiqh', icon: 'school', href: '/ramadan-was-siyam/', name: t3('Learn the rulings of fasting', 'تعلّم أحكام الصيام', 'Apprendre les règles du jeûne') },
    { id: 'tawba', icon: 'restart_alt', href: '/at-tawba/', name: t3('Repent, and make peace with those you are at odds with', 'تب، وصالح من بينك وبينه خصومة', 'Se repentir, et se réconcilier avec ceux avec qui l’on est brouillé') },
    { id: 'duas', icon: 'front_hand', href: '/daawati/', name: t3('Write your duʿa list for Ramadan', 'اكتب قائمة دعواتك لرمضان', 'Écrire sa liste d’invocations pour le Ramadan') },
    { id: 'screens', icon: 'phonelink_off', name: t3('Cut down screens and idle talk', 'خفّف من الشاشات وفضول الكلام', 'Réduire les écrans et les paroles vaines') }
];

/** The next Ramadan (or the one under way): { during, start, days }. */
function nextRamadan(now = new Date()) {
    const today = utcDay(now), h = hijri(today);
    if (h.m === 9) return { during: true, start: monthStart(h.y, 9), days: 0, year: h.y };
    const year = h.m < 9 ? h.y : h.y + 1, start = monthStart(year, 9);
    return { during: false, start, year, days: Math.round((start - today) / DAY) };
}

export class RamadanReady extends I18nElement {
    static properties = { plan: { state: true } };

    static strings = {
        en: { left: { one: '1 day to Ramadan', other: '{n} days to Ramadan' }, weeks: 'about {n} weeks', during: 'Ramadan is here. May Allah accept it from you.',
            starts: 'Expected to begin on {d} ({h}), Umm al-Qura calendar: follow the moon sighting where you live.',
            qadaT: 'Days to make up from last Ramadan', owed: 'Owed', made: 'Made up', leftQ: 'Left', qadaNone: 'Nothing to make up — or enter what you owe in the fasting tracker.',
            pace: { one: 'Make up one day every day to finish before Ramadan.', other: 'One day every {n} days is enough to finish before Ramadan.' }, paceTight: 'Less than a day each day remains: fast every day you can, and ask a scholar about the rest.',
            open: 'Open the fasting tracker', quranT: 'The Quran in Ramadan', goal: 'Read in Ramadan', khatma: { one: '1 khatma', other: '{n} khatmas' },
            ramadanPace: 'In Ramadan: {n} pages a day', after: 'about {n} pages after each prayer', week: { one: 'This week: 1 page a day', other: 'This week: {n} pages a day' }, weekHint: 'Grow a little each week, so you reach the Ramadan pace without strain.',
            habitsT: 'Habits to start now', habitsN: '{a} of {b}', reset: 'Untick all', privacy: 'Kept on this device only.' },
        ar: { left: { one: 'يوم واحد إلى رمضان', two: 'يومان إلى رمضان', few: '{n} أيام إلى رمضان', many: '{n} يومًا إلى رمضان' }, weeks: 'نحو {n} أسابيع', during: 'أهلّ رمضان، تقبّل الله منك.',
            starts: 'يُتوقّع أن يبدأ يوم {d} ({h}) بتقويم أم القرى، والعبرة برؤية الهلال في بلدك.',
            qadaT: 'أيام القضاء من رمضان الماضي', owed: 'عليّ', made: 'قضيت', leftQ: 'الباقي', qadaNone: 'لا قضاء عليك، أو أدخل ما عليك في متابعة الصيام.',
            pace: { one: 'اقضِ كل يوم لتنتهي قبل رمضان.', two: 'يكفيك يوم كل يومين لتنتهي قبل رمضان.', few: 'يكفيك يوم كل {n} أيام لتنتهي قبل رمضان.', many: 'يكفيك يوم كل {n} يومًا لتنتهي قبل رمضان.' }, paceTight: 'بقي أقل من يوم لكل يوم: صم كل يوم تستطيعه، واسأل أهل العلم عما يبقى.',
            open: 'افتح متابعة الصيام', quranT: 'القرآن في رمضان', goal: 'أقرأ في رمضان', khatma: { one: 'ختمة واحدة', two: 'ختمتين', few: '{n} ختمات', many: '{n} ختمة' },
            ramadanPace: 'في رمضان: {n} صفحة كل يوم', after: 'نحو {n} صفحات بعد كل صلاة مفروضة', week: { one: 'هذا الأسبوع: صفحة واحدة كل يوم', two: 'هذا الأسبوع: صفحتان كل يوم', few: 'هذا الأسبوع: {n} صفحات كل يوم', many: 'هذا الأسبوع: {n} صفحة كل يوم' }, weekHint: 'زد قليلًا كل أسبوع حتى تبلغ ورد رمضان بلا مشقة.',
            habitsT: 'عادات تبدأ بها الآن', habitsN: '{a} من {b}', reset: 'إلغاء الكل', privacy: 'يُحفظ على هذا الجهاز فقط.' },
        fr: { left: { one: '1 jour avant le Ramadan', other: '{n} jours avant le Ramadan' }, weeks: 'environ {n} semaines', during: 'Le Ramadan est là. Qu’Allah l’accepte de toi.',
            starts: 'Début attendu le {d} ({h}), calendrier Umm al-Qura : suis l’observation du croissant là où tu vis.',
            qadaT: 'Jours à rattraper du dernier Ramadan', owed: 'Dus', made: 'Rattrapés', leftQ: 'Restants', qadaNone: 'Rien à rattraper — ou indique ce que tu dois dans le suivi du jeûne.',
            pace: { one: 'Rattrape un jour chaque jour pour finir avant le Ramadan.', other: 'Un jour tous les {n} jours suffit pour finir avant le Ramadan.' }, paceTight: 'Il reste moins d’un jour par jour : jeûne chaque jour possible, et demande à un savant pour le reste.',
            open: 'Ouvrir le suivi du jeûne', quranT: 'Le Coran au Ramadan', goal: 'Lire pendant le Ramadan', khatma: { one: '1 lecture complète', other: '{n} lectures complètes' },
            ramadanPace: 'Au Ramadan : {n} pages par jour', after: 'environ {n} pages après chaque prière', week: { one: 'Cette semaine : 1 page par jour', other: 'Cette semaine : {n} pages par jour' }, weekHint: 'Augmente un peu chaque semaine, pour atteindre le rythme du Ramadan sans peine.',
            habitsT: 'Des habitudes à prendre dès maintenant', habitsN: '{a} sur {b}', reset: 'Tout décocher', privacy: 'Gardé sur cet appareil uniquement.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #7a3c8b); }
        .hero { text-align: center; display: grid; gap: 4px; }
        .hero b { font-size: 1.6rem; color: var(--ct); }
        h3 { margin: 6px 0 0; font-size: 1rem; display: flex; align-items: center; gap: 8px; }
        h3 .icon { color: var(--ct); }
        .habits { display: grid; gap: 6px; }
        .habit { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px;
            border: 1px solid var(--bb-border); background: var(--bb-elevated); color: var(--bb-text); font: inherit; text-align: start; cursor: pointer; }
        .habit[aria-pressed="true"] { border-color: var(--c); background: color-mix(in srgb, var(--c) 10%, var(--bb-elevated)); }
        .habit[aria-pressed="true"] > .icon { color: var(--ct); }
        .habit a { color: var(--bb-muted); display: inline-grid; place-items: center; min-width: 36px; min-height: 36px; }
        hr { border: 0; border-top: 1px solid var(--bb-border); margin: 4px 0; width: 100%; }
    `];

    constructor() {
        super();
        this.plan = { khatmas: 1, habits: {}, ...store.get(KEY, {}) };
    }

    save(p) { this.plan = { ...this.plan, ...p }; store.set(KEY, this.plan); }

    render() {
        const r = nextRamadan(), p = this.plan;
        const fmt = new Intl.DateTimeFormat(this.locale(), { dateStyle: 'full', timeZone: 'UTC' });
        const track = store.get('siyam.track', { owed: 0, days: {} });
        const made = Object.values(track.days || {}).filter(v => v === 'q').length, owed = Number(track.owed) || 0, left = Math.max(0, owed - made);
        const every = left ? Math.floor(r.days / left) : 0;
        const pace = Math.ceil(604 * p.khatmas / 30);
        const weeksLeft = Math.ceil(r.days / 7);
        const share = Math.min(1, Math.max(.25, 1 - (weeksLeft - 1) / 8));
        const thisWeek = Math.max(1, Math.round(pace * share));
        const done = HABITS.filter(h => p.habits[h.id]).length;
        return html`<div class="card panel">
            <div class="hero">
                ${r.during ? html`<b>${this.t('during')}</b>` : html`
                    <b>${this.tn('left', r.days)}</b>
                    <span class="note">${this.t('weeks', { n: this.num(weeksLeft) })}</span>
                    <span class="note">${this.t('starts', { d: fmt.format(r.start), h: formatHijri(this.locale(CAL), r.start) })}</span>`}
            </div>
            <hr>
            <h3>${icon('event_available')}${this.t('qadaT')}</h3>
            ${owed ? html`
                <div class="stats">
                    <div><b>${this.num(owed)}</b><small>${this.t('owed')}</small></div>
                    <div><b>${this.num(made)}</b><small>${this.t('made')}</small></div>
                    <div><b>${this.num(left)}</b><small>${this.t('leftQ')}</small></div>
                </div>
                <div class="bar"><i style="width:${Math.min(100, made / owed * 100)}%"></i></div>
                ${left && !r.during ? html`<p class="note">${every >= 1 ? this.tn('pace', every) : this.t('paceTight')}</p>` : ''}` : html`<p class="note">${this.t('qadaNone')}</p>`}
            <a class="btn ghost" style="justify-self:start" href="/mutabaat-as-siyam/">${icon('calendar_month')}${this.t('open')}</a>
            <hr>
            <h3>${icon('menu_book')}${this.t('quranT')}</h3>
            <div class="seg" role="group" aria-label=${this.t('goal')}>
                ${[1, 2, 3].map(k => html`<button aria-pressed=${p.khatmas === k} @click=${() => this.save({ khatmas: k })}>${this.tn('khatma', k)}</button>`)}
            </div>
            <div class="tint">
                <b>${this.t('ramadanPace', { n: this.num(pace) })}</b>
                <span class="note">${this.t('after', { n: this.num(Math.ceil(pace / 5)) })}</span>
                ${r.during ? '' : html`<b>${this.tn('week', thisWeek)}</b><span class="note">${this.t('weekHint')}</span>`}
            </div>
            <hr>
            <h3>${icon('checklist')}${this.t('habitsT')} · ${this.t('habitsN', { a: this.num(done), b: this.num(HABITS.length) })}</h3>
            <div class="habits">
                ${HABITS.map(h => html`<button class="habit" aria-pressed=${!!p.habits[h.id]}
                        @click=${e => !e.composedPath()[0].closest?.('a') && this.save({ habits: { ...p.habits, [h.id]: !p.habits[h.id] } })}>
                    ${icon(p.habits[h.id] ? 'check_circle' : h.icon, p.habits[h.id] ? 'fill' : '')}<span>${pick(h.name, this.lang)}</span>
                    ${h.href ? html`<a href=${h.href} aria-label=${pick(h.name, this.lang)}>${icon('chevron_right', 'flip')}</a>` : html`<span></span>`}
                </button>`)}
            </div>
            ${done ? html`<button class="btn ghost" style="justify-self:start" @click=${() => this.save({ habits: {} })}>${this.t('reset')}</button>` : ''}
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('ramadan-ready') || customElements.define('ramadan-ready', RamadanReady);
