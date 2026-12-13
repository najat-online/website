import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { saveProgress } from '../lib/store.js';
import { shareContent } from '../lib/share.js';
import { hijri, formatHijri, hijriStamp, CAL } from '../lib/hijri.js';
import { BRAND } from '../lib/brand.js';

// Voluntary fasting: which days are recommended, obligatory, discouraged or forbidden, for the
// next twelve months, from the Umm al-Qura calendar of the browser (as the Calendar app).
// Only the source of each ruling is named; the days and rulings are those agreed upon by the
// majority of scholars.
const t = (en, ar, fr) => ({ en, ar, fr });
const KINDS = {
    forbidden: { color: '#c2554d', icon: 'block', name: t('Fasting forbidden', 'يحرم صيامه', 'Jeûne interdit') },
    obligatory: { color: '#2ca4ab', icon: 'nightlight', name: t('Obligatory', 'صيام واجب', 'Obligatoire') },
    disliked: { color: '#b0703a', icon: 'do_not_disturb_on', name: t('Discouraged', 'منهيّ عنه', 'Déconseillé') },
    recommended: { color: '#3c8a6e', icon: 'favorite', name: t('Recommended', 'صيام مستحب', 'Recommandé') }
};
const DAYS = {
    eidFitr: { kind: 'forbidden', name: t('Eid al-Fitr', 'عيد الفطر', 'Aïd al-Fitr'), ref: t('Bukhari and Muslim', 'البخاري ومسلم', 'Boukhari et Mouslim') },
    eidAdha: { kind: 'forbidden', name: t('Eid al-Adha', 'عيد الأضحى', 'Aïd al-Adha'), ref: t('Bukhari and Muslim', 'البخاري ومسلم', 'Boukhari et Mouslim') },
    tashreeq: { kind: 'forbidden', name: t('Days of Tashriq', 'أيام التشريق', 'Jours de Tachriq'), ref: t('Muslim; Bukhari', 'مسلم، والبخاري', 'Mouslim ; Boukhari'), note: t('Days of eating and drinking.', 'أيام أكل وشرب وذكر لله.', 'Jours où l’on mange et boit.') },
    ramadan: { kind: 'obligatory', name: t('Ramadan', 'صيام رمضان', 'Ramadan'), ref: t('Quran 2:183–185', 'البقرة: ١٨٣–١٨٥', 'Coran 2:183–185') },
    doubt: { kind: 'disliked', name: t('Day of doubt (30 Shaʿban)', 'يوم الشك (٣٠ شعبان)', 'Jour du doute (30 Chaabane)'), ref: t('Abu Dawud and Tirmidhi', 'أبو داود والترمذي', 'Abou Daoud et Tirmidhi') },
    arafah: { kind: 'recommended', name: t('Day of Arafah', 'يوم عرفة', 'Jour d’Arafat'), ref: t('Muslim', 'مسلم', 'Mouslim'), note: t('For those not on pilgrimage.', 'لغير الحاج.', 'Pour qui n’est pas en pèlerinage.') },
    dhulhijjah: { kind: 'recommended', name: t('First days of Dhu al-Hijjah', 'أوائل ذي الحجة', 'Premiers jours de Dhou al-Hijja'), ref: t('Bukhari; Abu Dawud and Nasaʾi', 'البخاري؛ أبو داود والنسائي', 'Boukhari ; Abou Daoud et Nasaï') },
    tasua: { kind: 'recommended', name: t('Tasuʿa (9 Muharram)', 'تاسوعاء (٩ محرم)', 'Tassouʿa (9 Mouharram)'), ref: t('Muslim', 'مسلم', 'Mouslim') },
    ashura: { kind: 'recommended', name: t('Ashura (10 Muharram)', 'عاشوراء (١٠ محرم)', 'Achoura (10 Mouharram)'), ref: t('Muslim', 'مسلم', 'Mouslim') },
    shawwal: { kind: 'recommended', name: t('Six days of Shawwal', 'ست من شوال', 'Six jours de Chawwal'), ref: t('Muslim', 'مسلم', 'Mouslim'), note: t('Any six days after the Eid.', 'أي ستة أيام بعد العيد.', 'Six jours au choix après l’Aïd.') },
    white: { kind: 'recommended', name: t('White days (13, 14, 15)', 'الأيام البيض (١٣، ١٤، ١٥)', 'Jours blancs (13, 14, 15)'), ref: t('Tirmidhi and Nasaʾi; Bukhari', 'الترمذي والنسائي؛ والبخاري', 'Tirmidhi et Nasaï ; Boukhari') },
    monday: { kind: 'recommended', name: t('Monday', 'الاثنين', 'Lundi'), ref: t('Muslim; Tirmidhi', 'مسلم؛ الترمذي', 'Mouslim ; Tirmidhi') },
    thursday: { kind: 'recommended', name: t('Thursday', 'الخميس', 'Jeudi'), ref: t('Tirmidhi', 'الترمذي', 'Tirmidhi') }
};
const MONTH_NOTES = {
    1: { name: t('Muharram', 'شهر الله المحرّم', 'Mouharram'), text: t('The best fasting after Ramadan.', 'أفضل الصيام بعد رمضان.', 'Le meilleur jeûne après le Ramadan.'), ref: t('Muslim', 'مسلم', 'Mouslim') },
    8: { name: t('Shaʿban', 'شعبان', 'Chaabane'), text: t('The Prophet ﷺ fasted most of it.', 'كان النبي ﷺ يصوم أكثره.', 'Le Prophète ﷺ en jeûnait la plus grande partie.'), ref: t('Bukhari and Muslim', 'البخاري ومسلم', 'Boukhari et Mouslim') }
};
const HORIZON = 365;


/** What a day is for fasting: the strongest ruling first (forbidden, obligatory, discouraged, recommended). */
function rulings(h, next, weekday) {
    const out = [];
    if (h.m === 10 && h.d === 1) out.push('eidFitr');
    if (h.m === 12 && h.d === 10) out.push('eidAdha');
    if (h.m === 12 && h.d >= 11 && h.d <= 13) out.push('tashreeq');
    if (out.length) return out;
    if (h.m === 9) return ['ramadan'];
    if (h.m === 8 && h.d === 30 && next.m === 9) return ['doubt'];
    if (h.m === 12 && h.d === 9) out.push('arafah');
    else if (h.m === 12 && h.d <= 8) out.push('dhulhijjah');
    if (h.m === 1 && h.d === 9) out.push('tasua');
    if (h.m === 1 && h.d === 10) out.push('ashura');
    if (h.m === 10 && h.d >= 2) out.push('shawwal');
    if (h.d >= 13 && h.d <= 15) out.push('white');
    if (weekday === 1) out.push('monday');
    if (weekday === 4) out.push('thursday');
    return out;
}

/**
 * <siyam-app>: the voluntary fasting page. With `embedded` (the Calendar page), only today, the key
 * days and the coming days are drawn, without the app bar, and with a link to the full page.
 */
export class SiyamApp extends I18nElement {
    static properties = { show: { state: true }, embedded: { type: Boolean } };

    static strings = {
        en: {
            today: 'Today', upcoming: 'Coming days', key: 'Key days of the year', rules: 'The rulings', months: 'Recommended months',
            nothing: 'No special fasting today.', all: 'All days', special: 'Special days', friday: 'Do not single out Friday for fasting (Bukhari and Muslim): fast a day before or after it.',
            source: 'Source: {r}', open: 'See in the calendar', title: 'Voluntary fasting', more: 'All the rulings and sources', inDays: '{n} days', tomorrow: 'tomorrow',
            ics: 'Add to my calendar', icsHint: 'The fasting days of the coming year as calendar events (.ics), with a reminder the evening before (if your calendar app keeps reminders from a file; Google Calendar does not). «Special days» leaves out Mondays and Thursdays.', icsTitle: 'Fast', icsAlarm: 'Fast tomorrow: make the intention and get up for suhur.',
            note: 'Dates follow the Umm al-Qura calendar; the start of a month may differ by a day where you live.'
        },
        ar: {
            today: 'اليوم', upcoming: 'الأيام القادمة', key: 'أهم الأيام هذا العام', rules: 'الأحكام', months: 'شهور يستحب الإكثار من الصيام فيها',
            nothing: 'لا صيام مخصوص اليوم.', all: 'كل الأيام', special: 'الأيام المخصوصة', friday: 'لا يُفرَد يوم الجمعة بصيام (البخاري ومسلم): يُصام يومٌ قبله أو بعده.',
            source: 'المصدر: {r}', open: 'عرض في التقويم', title: 'صيام التطوع', more: 'كل الأحكام ومصادرها',
            inDays: { one: 'بعد يوم', two: 'بعد يومين', few: 'بعد {n} أيام', many: 'بعد {n} يوماً' }, tomorrow: 'غداً',
            ics: 'أضف إلى تقويمي', icsHint: 'أيام الصيام في السنة القادمة مواعيدَ في تقويمك (‎.ics)، مع تذكير في الليلة السابقة (إن كان تطبيق تقويمك يحفظ تذكيرات الملف؛ تقويم Google لا يحفظها). «الأيام المخصوصة» بلا الاثنين والخميس.', icsTitle: 'صيام', icsAlarm: 'صيام الغد: انوِ وقم للسحور.',
            note: 'التواريخ حسب تقويم أم القرى، وقد يختلف بدء الشهر يوماً في بلدك.'
        },
        fr: {
            today: 'Aujourd’hui', upcoming: 'Jours à venir', key: 'Jours importants de l’année', rules: 'Les règles', months: 'Mois recommandés',
            nothing: 'Pas de jeûne particulier aujourd’hui.', all: 'Tous les jours', special: 'Jours particuliers', friday: 'Ne pas isoler le vendredi pour jeûner (Boukhari et Mouslim) : jeûner aussi la veille ou le lendemain.',
            source: 'Source : {r}', open: 'Voir dans le calendrier', title: 'Jeûnes surérogatoires', more: 'Toutes les règles et leurs sources', inDays: 'dans {n} jours', tomorrow: 'demain',
            ics: 'Ajouter à mon agenda', icsHint: 'Les jours de jeûne de l’année à venir en événements d’agenda (.ics), avec un rappel la veille au soir (si votre agenda garde les rappels d’un fichier ; Google Agenda ne le fait pas). « Jours particuliers » laisse de côté lundis et jeudis.', icsTitle: 'Jeûne', icsAlarm: 'Jeûne demain : formulez l’intention et levez-vous pour le souhour.',
            note: 'Dates selon le calendrier Umm al-Qura ; le début d’un mois peut différer d’un jour chez vous.'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: #91367f; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        h2 { font-size: var(--bb-h2, 1.05rem); margin-top: 6px; }
        .today { padding: 18px; display: grid; gap: 8px; border-inline-start: 5px solid var(--k, var(--bb-border)); position: relative; }
        .today .share { position: absolute; top: 8px; inset-inline-end: 8px; }
        .today small { color: var(--bb-muted); }
        .today strong { font-size: 1.15rem; }
        .tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .tag { display: inline-flex; align-items: center; gap: 4px; font-size: .82rem; padding: 3px 10px; border-radius: 999px;
            color: var(--k); background: color-mix(in srgb, var(--k) 12%, transparent); font-weight: 600; }
        .tag .icon { font-size: 16px; }
        .days { list-style: none; display: grid; gap: 6px; }
        .export { padding: 14px 16px; display: grid; gap: 8px; justify-items: start; }
        .export small { color: var(--bb-muted); line-height: 1.6; }
        .day { display: flex; align-items: center; gap: 12px; padding: 10px 14px; }
        .day .date { min-width: 64px; display: flex; flex-direction: column; align-items: center; line-height: 1.2; }
        .day .date b { font-size: 1.2rem; }
        .day .date small, .day .info small { color: var(--bb-muted); font-size: .78rem; }
        .day .info { flex: 1; min-width: 0; display: grid; gap: 4px; }
        .day a { color: var(--bb-muted); }
        .key { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr)); gap: 8px; }
        .key .card { padding: 12px 14px; display: grid; gap: 4px; border-inline-start: 4px solid var(--k); }
        .key small { color: var(--bb-muted); }
        .rules { padding: 16px; display: grid; gap: 14px; }
        .rule { display: grid; gap: 4px; }
        .rule .items { color: var(--bb-muted); font-size: .9rem; line-height: 1.7; }
        .note { color: var(--bb-muted); font-size: .85rem; text-align: center; line-height: 1.6; }
        :host([embedded]) { min-height: 0; }
        :host([embedded]) main { padding: 0; max-width: none; }
        .more { display: inline-flex; align-items: center; gap: 6px; color: var(--ct); font-weight: 600; justify-self: start; }
    `];

    constructor() {
        super();
        this.show = 'special';
        this.days = this.compute();
    }

    // Announced months arrived and moved a date: work the days out again.
    willUpdate() {
        if (this.stamp !== hijriStamp()) this.days = this.compute();
    }

    compute() {
        this.stamp = hijriStamp();
        const start = new Date();
        const base = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
        const out = [];
        let h = hijri(new Date(base));
        for (let i = 0; i <= HORIZON; i++) {
            const date = new Date(base + i * 864e5);
            const next = hijri(new Date(base + (i + 1) * 864e5));
            out.push({ i, date, h, items: rulings(h, next, date.getUTCDay()) });
            h = next;
        }
        return out;
    }

    connectedCallback() {
        super.connectedCallback();
        if (!this.embedded) saveProgress('siyam', this.t('today'));
    }

    gregorian(date, opts) {
        return new Intl.DateTimeFormat(this.locale('gregory'), { timeZone: 'UTC', ...opts }).format(date);
    }

    hijriLabel(date) {
        return formatHijri(this.locale(CAL), date, { day: 'numeric', month: 'long' });
    }

    /** A day as text: its date in both calendars, then what it is for fasting and the source. */
    shareDay(d) {
        const date = `${this.gregorian(d.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · ${this.hijriLabel(d.date)}`;
        const lines = d.items.map(k => `${pick(DAYS[k].name, this.lang)} — ${pick(KINDS[DAYS[k].kind].name, this.lang)} (${pick(DAYS[k].ref, this.lang)})`);
        return shareContent({ title: date, text: [date, ...(lines.length ? lines : [this.t('nothing')])].join('\n'), url: `${location.origin}/siyam-at-tatawwu/` });
    }

    when(i) {
        return i === 0 ? this.t('today') : i === 1 ? this.t('tomorrow') : this.tn('inDays', i);
    }

    tags(items) {
        return html`<span class="tags">${items.map(k => {
            const d = DAYS[k], kind = KINDS[d.kind];
            return html`<span class="tag" style="--k:${kind.color}">${icon(kind.icon, 'fill')}${pick(d.name, this.lang)}</span>`;
        })}</span>`;
    }

    // The next occurrence of each day of the year that is not weekly or monthly.
    keyDays() {
        const seen = new Set();
        const out = [];
        for (const d of this.days) {
            for (const k of d.items) {
                if (['monday', 'thursday', 'white', 'ramadan', 'shawwal', 'dhulhijjah', 'tashreeq'].includes(k) || seen.has(k)) continue;
                seen.add(k);
                out.push({ k, d });
            }
            if (d.items.includes('ramadan') && !seen.has('ramadan')) { seen.add('ramadan'); out.push({ k: 'ramadan', d }); }
            if (d.items.includes('shawwal') && !seen.has('shawwal')) { seen.add('shawwal'); out.push({ k: 'shawwal', d }); }
            if (d.items.includes('dhulhijjah') && !seen.has('dhulhijjah')) { seen.add('dhulhijjah'); out.push({ k: 'dhulhijjah', d }); }
        }
        return out.sort((a, b) => a.d.i - b.d.i);
    }

    render() {
        const today = this.days[0];
        const strongest = today.items[0] ? KINDS[DAYS[today.items[0]].kind].color : 'var(--bb-border)';
        const upcoming = this.days.slice(0, this.embedded ? 15 : 31).filter(d => this.show === 'all' || d.items.some(k => k !== 'monday' && k !== 'thursday') || d.i === 0);
        return html`
            ${this.embedded ? '' : html`<bb-app-bar app="siyam" subheading=${this.hijriLabel(today.date)}></bb-app-bar>`}
            <main>
                ${this.embedded ? html`<h2>${this.t('title')}</h2>` : ''}
                <section class="today card" style="--k:${strongest}">
                    <button class="icon-btn share" @click=${() => this.shareDay(today)} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
                    <small>${this.t('today')} · ${this.gregorian(today.date, { weekday: 'long', day: 'numeric', month: 'long' })} · ${this.hijriLabel(today.date)}</small>
                    ${today.items.length ? html`
                        <strong>${pick(DAYS[today.items[0]].name, this.lang)}</strong>
                        ${today.items.length > 1 ? this.tags(today.items) : ''}
                        ${today.items.map(k => DAYS[k].note ? html`<small>${pick(DAYS[k].note, this.lang)}</small>` : '')}`
                        : html`<strong>${this.t('nothing')}</strong>`}
                </section>

                <h2>${this.t('key')}</h2>
                <div class="key">
                    ${this.keyDays().map(({ k, d }) => html`
                        <a class="card" style="--k:${KINDS[DAYS[k].kind].color}" href=${`/at-taqwim-al-hijri/?y=${d.h.y}&m=${d.h.m}`}>
                            <strong>${pick(DAYS[k].name, this.lang)}</strong>
                            <small>${this.gregorian(d.date, { weekday: 'short', day: 'numeric', month: 'long' })} · ${this.when(d.i)}</small>
                        </a>`)}
                </div>

                <h2 style="display:flex;justify-content:space-between;align-items:center;gap:8px">${this.t('upcoming')}
                    <span class="seg" role="group" style="font-size:.85rem">
                        <button aria-pressed=${this.show === 'special'} @click=${() => (this.show = 'special')}>${this.t('special')}</button>
                        <button aria-pressed=${this.show === 'all'} @click=${() => (this.show = 'all')}>${this.t('all')}</button>
                    </span></h2>
                <ol class="days">
                    ${upcoming.map(d => html`
                        <li class="day card">
                            <span class="date"><b>${this.num(d.date.getUTCDate())}</b><small>${this.gregorian(d.date, { weekday: 'short' })}</small></span>
                            <span class="info">
                                <small>${this.hijriLabel(d.date)} · ${this.when(d.i)}</small>
                                ${d.items.length ? this.tags(d.items) : ''}
                            </span>
                            ${d.items.length ? html`<button class="icon-btn" @click=${() => this.shareDay(d)} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>` : ''}
                            <a class="icon-btn" href=${`/at-taqwim-al-hijri/?y=${d.h.y}&m=${d.h.m}`} title=${this.t('open')} aria-label=${this.t('open')}>${icon('calendar_month')}</a>
                        </li>`)}
                </ol>
                ${this.embedded ? '' : html`
                    <section class="export card">
                        <button class="btn" @click=${() => this.exportIcs()}>${icon('event_upcoming')}${this.t('ics')}</button>
                        <small>${this.t('icsHint')}</small>
                    </section>`}
                ${this.embedded ? html`<a class="more" href="/siyam-at-tatawwu/">${this.t('more')}${icon('arrow_forward', 'flip')}</a>` : this.renderRules()}
            </main>
        `;
    }

    // The recommended fasting days of the coming year as all-day events, a reminder at 20:00 the evening before
    // (TRIGGER -PT4H from midnight). «Special days» leaves out the days that are only a Monday or a Thursday.
    /**
     * The coming year's recommended fasts as an .ics file. A season that runs over several days (six of
     * Shawwal, the first days of Dhu al-Hijjah) is one event over its days with one reminder, not a fast
     * every day; days from tomorrow on, so no reminder is already past; lines folded at 75 octets (RFC 5545).
     */
    exportIcs() {
        const ymd = d => d.toISOString().slice(0, 10).replace(/-/g, '');
        const esc = x => x.replace(/[\\,;]/g, m => '\\' + m).replace(/\n/g, '\\n');
        const enc = new TextEncoder();
        const fold = line => {
            const out = [];
            let cur = '';
            for (const ch of line) {
                if (enc.encode(cur + ch).length > (out.length ? 74 : 75)) { out.push(cur); cur = ''; }
                cur += ch;
            }
            out.push(cur);
            return out.join('\r\n ');
        };
        const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
        const today = new Date(new Date().toISOString().slice(0, 10)).getTime();
        const SEASONS = ['shawwal', 'dhulhijjah'];
        const days = this.days.filter(d => d.date.getTime() > today && d.items.length && d.items.every(k => DAYS[k].kind === 'recommended')
            && (this.show === 'all' || d.items.some(k => k !== 'monday' && k !== 'thursday')));
        const events = [];
        for (const d of days) {
            const season = d.items.find(k => SEASONS.includes(k));
            const last = events.at(-1);
            if (season && last?.season === season && d.date - last.end === 864e5) { last.end = d.date; continue; }
            events.push({ season, start: d.date, end: d.date, items: season ? [season] : d.items });
        }
        const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${BRAND.en}//Fasting//EN`, 'CALSCALE:GREGORIAN'];
        for (const e of events) {
            const names = e.items.map(k => pick(DAYS[k].name, this.lang)).join(' · ');
            lines.push('BEGIN:VEVENT', `UID:siyam-${ymd(e.start)}-${e.season || 'day'}@${BRAND.domain}`, `DTSTAMP:${stamp}`,
                `DTSTART;VALUE=DATE:${ymd(e.start)}`, `DTEND;VALUE=DATE:${ymd(new Date(e.end.getTime() + 864e5))}`,
                `SUMMARY:${esc(`${this.t('icsTitle')}: ${names}`)}`, `DESCRIPTION:${esc(e.items.map(k => `${pick(DAYS[k].name, this.lang)} (${pick(DAYS[k].ref, this.lang)})`).join(' · '))}`,
                'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT4H', `DESCRIPTION:${esc(this.t('icsAlarm'))}`, 'END:VALARM', 'END:VEVENT');
        }
        lines.push('END:VCALENDAR');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([lines.map(fold).join('\r\n') + '\r\n'], { type: 'text/calendar' }));
        a.download = 'fasting-days.ics';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    }

    renderRules() {
        return html`
                <h2>${this.t('rules')}</h2>
                <section class="rules card">
                    ${Object.entries(KINDS).map(([kind, k]) => html`
                        <div class="rule">
                            <span class="tags"><span class="tag" style="--k:${k.color}">${icon(k.icon, 'fill')}${pick(k.name, this.lang)}</span></span>
                            <span class="items">${Object.values(DAYS).filter(d => d.kind === kind).map(d => html`${pick(d.name, this.lang)} <small>(${pick(d.ref, this.lang)})</small>`).reduce((a, b) => html`${a} · ${b}`)}</span>
                        </div>`)}
                    <div class="rule"><span class="items">${this.t('friday')}</span></div>
                </section>

                <h2>${this.t('months')}</h2>
                <div class="key">
                    ${Object.values(MONTH_NOTES).map(m => html`
                        <div class="card" style="--k:var(--c)"><strong>${pick(m.name, this.lang)}</strong>
                            <small>${pick(m.text, this.lang)} (${pick(m.ref, this.lang)})</small></div>`)}
                </div>
                <p class="note">${this.t('note')}</p>`;
    }
}

customElements.get('siyam-app') || customElements.define('siyam-app', SiyamApp);
