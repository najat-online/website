import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { saveProgress } from '../lib/store.js';
import { shareContent } from '../lib/share.js';
import { quranText, verseStyles } from '../lib/verse-links.js';
import '../lib/verse-modal.js';
import { DAY, CAL, hijri, utcDay, monthStart, formatHijri, hijriStamp } from '../lib/hijri.js';

// Ramadan countdown, from the Umm al-Qura calendar of the browser (as the Calendar app): nothing is
// fetched. Before Ramadan it counts down to local midnight at the start of 1 Ramadan; during it, it
// shows the day of the month and counts down to the last ten nights and to the Eid.
const t = (en, ar, fr) => ({ en, ar, fr });

/** Local midnight at the start of a UTC-midnight calendar day. */
const localMidnight = day => new Date(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate());

/**
 * Where the reader is in the year: before Ramadan (counting down to its first day) or in it
 * (day of the month, the last ten nights and the Eid ahead).
 */
export function phase(now) {
    const today = utcDay(now);
    const h = hijri(today);
    if (h.m === 9) {
        const start = monthStart(h.y, 9, today);
        const eid = monthStart(h.y, 10, today);
        return {
            during: true, year: h.y, day: h.d, length: Math.round((eid - start) / DAY), start, eid,
            // The 21st night begins at sunset on the 20th; counted, like the rest, to local midnight.
            lastTen: new Date(start.getTime() + 20 * DAY)
        };
    }
    const year = h.m < 9 ? h.y : h.y + 1;
    const start = monthStart(year, 9, today);
    return { during: false, year, start, eid: monthStart(year, 10, start), eidDay: h.m === 10 && h.d === 1 };
}

const TIPS = [
    { icon: 'schedule', text: t('Suhoor ends at Fajr and iftar is at Maghrib: check the exact times for your city.', 'ينتهي السحور بأذان الفجر، والإفطار عند المغرب: راجع المواقيت الدقيقة لمدينتك.', 'Le suhour s’arrête au Fajr et l’iftar est au Maghrib : vérifiez les horaires exacts de votre ville.'), link: '/mawaqit-as-salat/', app: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') },
    { icon: 'mode_night', text: t('Pray Tarawih every night, with the imam until he finishes: it is written as a whole night. In the last ten, add Tahajjud in the last third.', 'صلِّ التراويح كل ليلة مع الإمام حتى ينصرف فتُكتب لك قيام ليلة، وأضف في العشر الأواخر التهجد في الثلث الأخير.', 'Priez les Tarawih chaque nuit, avec l’imam jusqu’à la fin : c’est compté comme une nuit entière. Dans les dix dernières, ajoutez le Tahajjoud au dernier tiers.'), link: '/qiyam-al-layl/#tarawih', app: t('Night prayer', 'قيام الليل', 'La prière de la nuit') },
    { icon: 'restaurant', text: t('The etiquette of the fasting person: a late suhur, an early iftar, the tongue kept, generosity, and the duʿa that is not turned back.', 'آداب الصائم: سحور متأخر، وفطر معجّل، ولسان محفوظ، وجود، ودعوة لا تُرد.', 'Les règles du jeûneur : souhour tardif, iftar hâtif, langue gardée, générosité, et l’invocation qui n’est pas rejetée.'), link: '/ramadan-was-siyam/#adab', app: t('Fasting', 'الصيام', 'Le jeûne') },
    { icon: 'auto_awesome', text: t('The last ten nights hold Laylat al-Qadr: increase worship from the 21st night.', 'في العشر الأواخر ليلة القدر: اجتهد في العبادة من ليلة الحادي والعشرين.', 'Les dix dernières nuits renferment Laylat al-Qadr : redoublez d’adoration dès la 21e nuit.') },
    { icon: 'menu_book', text: t('Plan to finish the Quran: a juz a day completes it in the month.', 'خطّط لختم القرآن: جزء كل يوم يختمه في الشهر.', 'Prévoyez de terminer le Coran : un juz par jour le termine dans le mois.'), link: '/al-quran-al-karim/', app: t('Quran', 'القرآن الكريم', 'Coran') },
    { icon: 'no_meals', text: t('Prepare with some fasting in Shaʿban, and keep the habit after: six days of Shawwal, the white days.', 'تهيّأ بصيام من شعبان، وداوم بعده: ست من شوال والأيام البيض.', 'Préparez-vous en jeûnant un peu en Chaabane, et gardez l’habitude après : six jours de Chawwal, les jours blancs.'), link: '/siyam-at-tatawwu/', app: t('Voluntary fasting', 'صيام التطوع', 'Jeûnes surérogatoires') },
    { icon: 'payments', text: t('Zakat al-fitr is due before the Eid prayer; many also pay their zakat in Ramadan.', 'تُخرج زكاة الفطر قبل صلاة العيد، ويُخرج كثيرون زكاة أموالهم في رمضان.', 'La zakat al-fitr est due avant la prière de l’Aïd ; beaucoup versent aussi leur zakat en Ramadan.'), link: '/az-zakat/?view=guide&sec=fitr', app: t('Zakat', 'الزكاة', 'La zakat') }
];

const FAQ = [
    {
        q: t('When does Ramadan start?', 'متى يبدأ رمضان؟', 'Quand commence le Ramadan ?'),
        a: t('The countdown targets the expected first day of Ramadan in the Umm al-Qura calendar. The actual start can move by a day with the moon sighting in your country.',
            'يستهدف العد التنازلي أول يوم متوقع من رمضان في تقويم أم القرى، وقد يتقدم أو يتأخر يوماً بحسب رؤية الهلال في بلدك.',
            'Le compte à rebours vise le premier jour attendu du Ramadan dans le calendrier Umm al-Qura. Le début réel peut varier d’un jour selon l’observation de la lune dans votre pays.')
    },
    {
        q: t('How is it calculated?', 'كيف يُحسب؟', 'Comment est-il calculé ?'),
        a: t('It counts down to local midnight at the start of 1 Ramadan, from the calendar built into your browser. The first tarawih is prayed the evening before, after ʿIsha.',
            'يعدّ حتى منتصف الليل بتوقيتك في بداية الأول من رمضان، من التقويم المدمج في متصفحك. وأول التراويح تُصلّى مساء اليوم السابق بعد العشاء.',
            'Il compte jusqu’à minuit, heure locale, au début du 1er Ramadan, d’après le calendrier intégré au navigateur. La première prière de tarawih a lieu la veille au soir, après le ʿIcha.')
    },
    {
        q: t('What are the last ten nights?', 'ما العشر الأواخر؟', 'Que sont les dix dernières nuits ?'),
        a: t('The last ten nights of Ramadan, among which is Laylat al-Qadr, “better than a thousand months” (97:3). The Prophet ﷺ strove in them more than at any other time (Muslim 1175).',
            'هي الليالي العشر الأخيرة من رمضان، وفيها ليلة القدر ﴿خَيْرٌ مِّنْ أَلْفِ شَهْرٍ﴾ [القدر: 3]، وكان النبي ﷺ يجتهد فيها ما لا يجتهد في غيرها (مسلم ١١٧٥).',
            'Les dix dernières nuits du Ramadan, parmi lesquelles Laylat al-Qadr, « meilleure que mille mois » (97:3). Le Prophète ﷺ s’y efforçait plus qu’en tout autre temps (Mouslim 1175).')
    },
    {
        q: t('Does it work offline?', 'هل يعمل دون اتصال؟', 'Fonctionne-t-il hors ligne ?'),
        a: t('Yes. Once the page has loaded, everything is computed in your browser; nothing is sent.',
            'نعم. بعد تحميل الصفحة يُحسب كل شيء في متصفحك، ولا يُرسل شيء.',
            'Oui. Une fois la page chargée, tout est calculé dans votre navigateur ; rien n’est envoyé.')
    }
];

export class RamadanApp extends I18nElement {
    static properties = { now: { state: true } };

    static strings = {
        en: {
            intro: 'How long until the blessed month begins, from the Umm al-Qura calendar on your device. The actual start may move by a day with local moon sighting.',
            begins: 'Ramadan {y} AH begins in', expected: 'Expected to begin on {date}', tarawih: 'First tarawih: the evening of {date}',
            dayOf: 'Day {d} of Ramadan {y} AH', ofDays: '{n} of {total} days', toLastTen: 'The last ten nights begin in', inLastTen: 'You are in the last ten nights',
            toEid: 'Eid al-Fitr in', eidOn: 'Eid al-Fitr expected on {date}',
            days: { one: 'day', other: 'days' }, hours: { one: 'hour', other: 'hours' }, minutes: { one: 'minute', other: 'minutes' }, seconds: { one: 'second', other: 'seconds' }, companion: 'Daily companion', faq: 'About the countdown',
            shareText: 'Ramadan {y} AH begins in {n} {days}, in shāʾ Allāh ({date}).', shareDuring: 'Day {d} of Ramadan {y} AH.',
            eidMubarak: 'Eid Mubarak!', eidWish: 'May Allah accept it from us and from you. Remember zakat al-fitr before the prayer, and the six days of Shawwal.'
        },
        ar: {
            intro: 'كم بقي على الشهر المبارك، من تقويم أم القرى على جهازك. وقد يختلف أوله يوماً بحسب رؤية الهلال في بلدك.',
            begins: 'يبدأ رمضان {y} هـ بعد', expected: 'أوله المتوقع: {date}', tarawih: 'أول التراويح: مساء {date}',
            dayOf: 'اليوم {d} من رمضان {y} هـ', ofDays: '{n} من {total} يوماً', toLastTen: 'تبدأ العشر الأواخر بعد', inLastTen: 'أنت في العشر الأواخر',
            toEid: 'عيد الفطر بعد', eidOn: 'عيد الفطر المتوقع: {date}',
            days: { one: 'يوم', two: 'يومان', few: 'أيام', many: 'يوماً' }, hours: { one: 'ساعة', two: 'ساعتان', few: 'ساعات', many: 'ساعة' },
            minutes: { one: 'دقيقة', two: 'دقيقتان', few: 'دقائق', many: 'دقيقة' }, seconds: { one: 'ثانية', two: 'ثانيتان', few: 'ثوانٍ', many: 'ثانية' }, companion: 'رفيقك اليومي', faq: 'عن العد التنازلي',
            shareText: 'يبدأ رمضان {y} هـ بعد {n} {days} إن شاء الله ({date}).', shareDuring: 'اليوم {d} من رمضان {y} هـ.',
            eidMubarak: 'عيد مبارك!', eidWish: 'تقبّل الله منا ومنكم. لا تنس زكاة الفطر قبل الصلاة، وصيام الست من شوال.'
        },
        fr: {
            intro: 'Combien de temps avant le mois béni, d’après le calendrier Umm al-Qura de votre appareil. Le début réel peut varier d’un jour selon l’observation locale de la lune.',
            begins: 'Le Ramadan {y} H commence dans', expected: 'Début attendu le {date}', tarawih: 'Première tarawih : le soir du {date}',
            dayOf: 'Jour {d} du Ramadan {y} H', ofDays: '{n} sur {total} jours', toLastTen: 'Les dix dernières nuits commencent dans', inLastTen: 'Vous êtes dans les dix dernières nuits',
            toEid: 'L’Aïd al-Fitr dans', eidOn: 'Aïd al-Fitr attendu le {date}',
            days: { one: 'jour', other: 'jours' }, hours: { one: 'heure', other: 'heures' }, minutes: { one: 'minute', other: 'minutes' }, seconds: { one: 'seconde', other: 'secondes' }, companion: 'Au quotidien', faq: 'À propos du compte à rebours',
            shareText: 'Le Ramadan {y} H commence dans {n} {days}, in châ Allah ({date}).', shareDuring: 'Jour {d} du Ramadan {y} H.',
            eidMubarak: 'Aïd moubarak !', eidWish: 'Qu’Allah l’accepte de nous et de vous. N’oubliez pas la zakat al-fitr avant la prière, et les six jours de Chawwal.'
        }
    };

    static styles = [base, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #a83ea4; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
        .note { color: var(--bb-muted); text-align: center; line-height: 1.7; }
        .hero {
            border-radius: var(--bb-radius-lg); padding: 24px 18px; color: #fff; text-align: center; display: grid; gap: 14px;
            background: radial-gradient(circle at 80% 10%, rgba(255, 255, 255, .18), transparent 40%), linear-gradient(150deg, color-mix(in srgb, var(--c) 62%, #000), var(--c) 58%, color-mix(in srgb, var(--c) 72%, #fff));
        }
        .hero .label { font-weight: 700; letter-spacing: .06em; text-transform: uppercase; font-size: .82rem; opacity: .9; }
        .hero .moon { font-size: 40px; opacity: .95; justify-self: center; }
        .clock { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
        .unit { background: rgba(255, 255, 255, .12); border-radius: var(--bb-radius); padding: 12px 4px; display: grid; gap: 2px; min-width: 0; }
        .unit b { font-size: clamp(1.7rem, 1.1rem + 3vw, 2.8rem); font-variant-numeric: tabular-nums; line-height: 1.1; }
        .unit small { font-size: .75rem; opacity: .85; overflow: hidden; text-overflow: ellipsis; }
        .hero .when { opacity: .92; display: grid; gap: 2px; }
        .hero .when small { opacity: .85; }
        .bar { height: 10px; border-radius: 999px; background: rgba(255, 255, 255, .2); overflow: hidden; }
        .bar i { display: block; height: 100%; background: #fff; border-radius: inherit; }
        .next { padding: 16px; display: grid; gap: 10px; }
        .eid { padding: 16px; display: flex; gap: 12px; align-items: flex-start; border-inline-start: 5px solid var(--c); }
        .eid > .icon { color: var(--ct); font-size: 32px; }
        .eid div { display: grid; gap: 4px; line-height: 1.7; }
        .eid strong { font-size: 1.2rem; color: var(--ct); }
        .next .row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .next .row span { color: var(--bb-muted); }
        .next .row b { color: var(--ct); font-variant-numeric: tabular-nums; white-space: nowrap; }
        h2 { font-size: var(--bb-h2, 1.05rem); }
        .tips { list-style: none; display: grid; gap: 8px; padding: 14px; }
        .tips li { display: flex; gap: 12px; align-items: flex-start; line-height: 1.7; }
        .tips li > .icon { color: var(--ct); margin-top: 2px; }
        .tips li div { flex: 1; display: grid; gap: 4px; }
        .tips a { color: var(--ct); font-weight: 600; font-size: .9rem; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; }
        .tips a .icon { font-size: 18px; }
        details { border-bottom: 1px solid var(--bb-border); padding: 12px 16px; }
        details:last-child { border-bottom: 0; }
        summary { cursor: pointer; font-weight: 600; }
        details p { color: var(--bb-muted); line-height: 1.8; margin-top: 8px; }
    `];

    constructor() {
        super();
        this.quran = quranText(this);
        this.now = new Date();
    }

    connectedCallback() {
        super.connectedCallback();
        this.timer = setInterval(() => { if (!this.frozen) this.now = new Date(); }, 1000);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        clearInterval(this.timer);
    }

    willUpdate() {
        // phase() walks the calendar: only recompute when the day changes.
        const key = `${utcDay(this.now).getTime()}|${hijriStamp()}`;
        if (key !== this.dayKey) {
            this.dayKey = key;
            this.p = phase(this.now);
            saveProgress('ramadan', this.p.during ? this.t('dayOf', { d: this.num(this.p.day), y: this.digitsIn(this.p.year) }) : `${this.hijriLabel(this.p.start, { month: 'long', year: 'numeric' })} · ${this.gregLabel(this.p.start, { day: 'numeric', month: 'long', year: 'numeric' })}`);
        }
    }

    hijriLabel(day, opts = { day: 'numeric', month: 'long', year: 'numeric' }) {
        return formatHijri(this.locale(CAL), day, opts);
    }

    gregLabel(day, opts = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) {
        return new Intl.DateTimeFormat(this.locale('gregory'), { ...opts, timeZone: 'UTC' }).format(day);
    }

    /** Days, hours, minutes and seconds from now to local midnight at the start of a day. */
    left(day) {
        const ms = Math.max(0, localMidnight(day) - this.now);
        const s = Math.floor(ms / 1000);
        return { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
    }

    clock(day) {
        const l = this.left(day);
        const pad = n => this.num(n).padStart(2, this.num(0));
        return html`
            <div class="clock" role="timer" aria-live="off">
                <div class="unit"><b>${this.num(l.d)}</b><small>${this.tn('days', l.d)}</small></div>
                <div class="unit"><b>${pad(l.h)}</b><small>${this.tn('hours', l.h)}</small></div>
                <div class="unit"><b>${pad(l.m)}</b><small>${this.tn('minutes', l.m)}</small></div>
                <div class="unit"><b>${pad(l.s)}</b><small>${this.tn('seconds', l.s)}</small></div>
            </div>`;
    }

    /** "3 d 04:12:09" for the smaller countdowns. */
    short(day) {
        const l = this.left(day);
        const pad = n => this.num(n).padStart(2, this.num(0));
        return `${this.num(l.d)} ${this.tn('days', l.d)} · ${pad(l.h)}:${pad(l.m)}:${pad(l.s)}`;
    }

    share() {
        const p = this.p;
        const text = p.during
            ? this.t('shareDuring', { d: this.num(p.day), y: this.digitsIn(p.year) })
            : this.t('shareText', { y: this.digitsIn(p.year), n: this.num(this.left(p.start).d), days: this.tn('days', this.left(p.start).d), date: this.gregLabel(p.start) });
        return shareContent({ text });
    }

    render() {
        const p = this.p;
        const eveOf = new Date(p.start.getTime() - DAY);
        return html`
            <bb-app-bar app="ramadan">
                <button slot="actions" class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')} @click=${() => this.share()}>${icon('share')}</button>
            </bb-app-bar>
            <main>
                <p class="intro">${this.t('intro')}</p>
                ${p.eidDay ? html`<section class="card eid">${icon('celebration')}<div><strong>${this.t('eidMubarak')}</strong><span>${this.t('eidWish')}</span></div></section>` : ''}
                ${p.during ? this.renderDuring(p) : html`
                    <section class="hero">
                        ${icon('nightlight', 'moon')}
                        <span class="label">${this.t('begins', { y: this.digitsIn(p.year) })}</span>
                        ${this.clock(p.start)}
                        <span class="when">
                            <strong>${this.t('expected', { date: this.gregLabel(p.start) })}</strong>
                            <small>${this.hijriLabel(p.start)} · ${this.t('tarawih', { date: this.gregLabel(eveOf, { weekday: 'long', day: 'numeric', month: 'long' }) })}</small>
                        </span>
                    </section>
                    <section class="card next">
                        <div class="row"><span>${this.t('eidOn', { date: this.gregLabel(p.eid, { day: 'numeric', month: 'long', year: 'numeric' }) })}</span><b>${this.short(p.eid)}</b></div>
                    </section>`}

                <h2>${this.t('companion')}</h2>
                <ul class="card tips">
                    ${TIPS.map(tip => html`
                        <li>${icon(tip.icon)}<div><span>${this.quran(pick(tip.text, this.lang))}</span>
                            ${tip.link ? html`<a href=${tip.link}>${pick(tip.app, this.lang)}${icon('arrow_forward', 'flip')}</a>` : ''}</div></li>`)}
                </ul>

                <h2>${this.t('faq')}</h2>
                <section class="card">
                    ${FAQ.map(f => html`<details><summary>${pick(f.q, this.lang)}</summary><p>${this.quran(pick(f.a, this.lang))}</p></details>`)}
                </section>
            </main>
            <bb-verse-modal></bb-verse-modal>
        `;
    }

    renderDuring(p) {
        const lastTenStarted = p.day >= 21 || (p.day === 20 && this.now.getHours() >= 18);
        return html`
            <section class="hero">
                ${icon('nightlight', 'moon')}
                <span class="label">${this.t('dayOf', { d: this.num(p.day), y: this.digitsIn(p.year) })}</span>
                <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax=${p.length} aria-valuenow=${p.day}><i style="width:${p.day / p.length * 100}%"></i></div>
                <span class="when"><small>${this.t('ofDays', { n: this.num(p.day), total: this.num(p.length) })}</small></span>
                <span class="label">${this.t('toEid')}</span>
                ${this.clock(p.eid)}
                <span class="when"><strong>${this.t('eidOn', { date: this.gregLabel(p.eid) })}</strong></span>
            </section>
            <section class="card next">
                ${lastTenStarted
                    ? html`<div class="row"><span>${this.t('inLastTen')}</span><b>✦</b></div>`
                    : html`<div class="row"><span>${this.t('toLastTen')}</span><b>${this.short(p.lastTen)}</b></div>`}
            </section>`;
    }
}

customElements.get('ramadan-app') || customElements.define('ramadan-app', RamadanApp);
