import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { saveProgress, setQuery, getQuery } from '../lib/store.js';
import { t } from '../lib/guide.js';
import { appById } from '../lib/apps.js';
import '../lib/salat-now-card.js';
// WEEKLY: the month view leaves these events out (the day view and its weekday card show them).
import { EVENTS, WEEKLY } from '../lib/events.js';
import { CAL, DAY, hijri, utcDay, fromHijri, monthLength, formatHijri, loadAround } from '../lib/hijri.js';
import { richText, loadSurahs, verseStyles } from '../lib/verse-links.js';

// Suggestions (مقترحات): what fits a Hijri month or a day, and the apps for it. Swipe (or the arrows, or the keyboard)
// to the next or the previous month or day; the address keeps the view (?v=day&d=2026-12-12, ?v=month&m=1448-6).
// The days come from the calendar's events (lib/events.js), the month's words and apps from MONTHS below.

// Each Hijri month: a few words with their sources, and the apps that fit it.
const MONTHS = {
    1: { text: t('A sacred month, which the Prophet ﷺ called “the month of Allah”: the best fasting after Ramadan is in it (Muslim 1163). Fasting ʿAshura expiates the year before (Muslim 1162), with the ninth too (Muslim 1134).',
            'شهر حرام سمّاه النبي ﷺ «شهر الله»، وأفضل الصيام بعد رمضان صيامه (مسلم ١١٦٣). وصيام عاشوراء يكفّر السنة التي قبله (مسلم ١١٦٢)، ومعه التاسع (مسلم ١١٣٤).',
            'Un mois sacré que le Prophète ﷺ a appelé « le mois d’Allah » : le meilleur jeûne après le Ramadan s’y trouve (Mouslim 1163). Jeûner ʿAchoura expie l’année précédente (Mouslim 1162), avec le neuvième aussi (Mouslim 1134).'),
        apps: ['siyam', 'istighfar', 'calendar', 'tracker'] },
    2: { text: t('An ordinary month: there is no bad omen in Safar, “no contagion, no evil omen, no hama and no Safar” (Bukhari 5757). A good time to keep the deeds of every day.',
            'شهر كسائر الشهور، لا تشاؤم فيه: «لَا عَدْوَى وَلَا طِيَرَةَ وَلَا هَامَةَ وَلَا صَفَرَ» (البخاري ٥٧٥٧). وقت حسن للمداومة على أعمال كل يوم.',
            'Un mois ordinaire : il n’y a pas de mauvais présage en Safar, « ni contagion, ni mauvais augure, ni hama, ni Safar » (Boukhari 5757). Un bon moment pour garder les actes de chaque jour.'),
        apps: ['tracker', 'azkar', 'khatma', 'qiyam'] },
    3: { text: t('The Prophet ﷺ was born on a Monday (Muslim 1162), reached Medina and passed away in Rabiʿ al-Awwal. Loving him is following him: read his life and send blessings on him; no worship is fixed for a date in it.',
            'وُلد النبي ﷺ يوم الاثنين (مسلم ١١٦٢)، وقدم المدينة وتوفّي في ربيع الأول. ومحبته اتّباعه: اقرأ سيرته وأكثر من الصلاة عليه، ولم تُخصّ فيه عبادة بتاريخ.',
            'Le Prophète ﷺ est né un lundi (Mouslim 1162), est arrivé à Médine et est décédé en Rabiʿ al-Awwal. L’aimer, c’est le suivre : lis sa vie et prie sur lui ; aucune adoration n’y est fixée à une date.'),
        apps: ['sira', 'salli', 'ahdath', 'nasab'] },
    4: { text: t('A month with no set occasion: a good time for a goal of learning, a little every day.',
            'شهر بلا مناسبة مخصوصة: وقت حسن لهدف في التعلّم، شيئًا قليلًا كل يوم.',
            'Un mois sans occasion fixée : un bon moment pour un objectif d’apprentissage, un peu chaque jour.'),
        apps: ['durus', 'names', 'hadith', 'arabic'] },
    5: { text: t('The battle of Muʾta was in Jumada al-Ula of year 8: Zayd, Jaʿfar and ʿAbdullah ibn Rawaha. Read the lives of the Companions, and keep a deed every day.',
            'كانت غزوة مؤتة في جمادى الأولى سنة ٨: زيد وجعفر وعبد الله بن رواحة. اقرأ سير الصحابة، وداوم على عمل كل يوم.',
            'La bataille de Mouʾta eut lieu en Joumada al-Oula de l’an 8 : Zayd, Jaʿfar et ʿAbdoullah ibn Rawaha. Lis la vie des Compagnons, et garde un acte chaque jour.'),
        apps: ['sahabasuwar', 'sahaba', 'wasaya', 'sadaqa'] },
    6: { text: t('Abu Bakr al-Siddiq passed away in Jumada al-Akhira of year 13. Rajab, a sacred month, comes next: get ready.',
            'توفّي أبو بكر الصديق في جمادى الآخرة سنة ١٣. ويليه رجب، وهو شهر حرام: استعدّ له.',
            'Abou Bakr as-Siddiq est décédé en Joumada al-Akhira de l’an 13. Rajab, un mois sacré, vient ensuite : prépare-toi.'),
        apps: ['khilafa', 'sahaba', 'rajab', 'tawba'] },
    7: { text: t('A sacred month: “do not wrong yourselves in them” (9:36). The month of sowing before Shaʿban and Ramadan.',
            'شهر حرام: ﴿فَلَا تَظْلِمُوا فِيهِنَّ أَنفُسَكُمْ﴾ (التوبة: ٣٦). وهو شهر الزرع قبل شعبان ورمضان.',
            'Un mois sacré : « ne vous faites pas de tort durant ces mois » (9:36). Le mois des semailles avant Chaʿban et le Ramadan.'),
        apps: ['rajab', 'siyam', 'istighfar', 'khatma'] },
    8: { text: t('The month people neglect, which the Prophet ﷺ fasted most after Ramadan (Bukhari 1969). Make up the days you owe, and get ready for Ramadan.',
            'شهر يغفل عنه الناس، وأكثر ما صامه النبي ﷺ بعد رمضان (البخاري ١٩٦٩). اقضِ ما عليك، واستعدّ لرمضان.',
            'Le mois que les gens négligent, que le Prophète ﷺ jeûnait le plus après le Ramadan (Boukhari 1969). Rattrape les jours dus, et prépare le Ramadan.'),
        apps: ['shaban', 'siyam', 'fidya', 'ramadan'] },
    9: { text: t('The month of fasting and of the Quran, with Laylat al-Qadr in its last ten nights (2:185, 97:3).',
            'شهر الصيام والقرآن، وفي عشره الأواخر ليلة القدر (البقرة: ١٨٥، القدر: ٣).',
            'Le mois du jeûne et du Coran, avec la Nuit du Destin dans ses dix dernières nuits (2:185, 97:3).'),
        apps: ['sawm', 'ramadan', 'khatma', 'qiyam', 'qadr', 'zakatfitr'] },
    10: { text: t('Eid al-Fitr, then six days of Shawwal: with Ramadan, like fasting the whole year (Muslim 1164). The months of Hajj begin (2:197).',
            'عيد الفطر، ثم ست من شوال: مع رمضان كصيام الدهر (مسلم ١١٦٤). وتبدأ أشهر الحج (البقرة: ١٩٧).',
            'L’Aïd al-Fitr, puis six jours de Chawwal : avec le Ramadan, comme jeûner toute l’année (Mouslim 1164). Les mois du Hajj commencent (2:197).'),
        apps: ['fitr', 'siyam', { id: 'sawm', path: '/ramadan-was-siyam/#after', label: t('After Ramadan', 'ثم ماذا بعد رمضان؟', 'Et après le Ramadan ?') }, 'hajj'] },
    11: { text: t('A sacred month and a month of Hajj. Every ʿumra of the Prophet ﷺ was in Dhu al-Qaʿda, except the one with his Hajj (Bukhari 1778, Muslim 1253). Get ready for the ten days of Dhu al-Hijja.',
            'شهر حرام ومن أشهر الحج، وكل عُمَر النبي ﷺ كانت في ذي القعدة إلا التي مع حجته (البخاري ١٧٧٨، مسلم ١٢٥٣). استعدّ لعشر ذي الحجة.',
            'Un mois sacré et un mois du Hajj. Toutes les ʿomras du Prophète ﷺ furent en Dhou al-Qaʿda, sauf celle de son Hajj (Boukhari 1778, Mouslim 1253). Prépare les dix jours de Dhou al-Hijja.'),
        apps: ['umrah', 'hajj', 'udhiya', 'siyam'] },
    12: { text: t('The best days of the year are its first ten (Bukhari 969): remembrance, fasting ʿArafa, which expiates two years (Muslim 1162), then Eid al-Adha and the days of tashriq.',
            'أفضل أيام السنة عشره الأولى (البخاري ٩٦٩): الذكر، وصيام عرفة يكفّر سنتين (مسلم ١١٦٢)، ثم عيد الأضحى وأيام التشريق.',
            'Les meilleurs jours de l’année sont ses dix premiers (Boukhari 969) : le rappel, le jeûne de ʿArafa qui expie deux années (Mouslim 1162), puis l’Aïd al-Adha et les jours de tachriq.'),
        apps: ['hajj', 'adha', 'udhiya', 'eid', 'siyam'] }
};

// Every day, whatever the date; and on the days of the week that have their own Sunnah.
const DAILY = ['azkar', 'prayer', 'today'];
const WEEKDAY = {
    5: { text: t('Friday: the best day the sun rises on (Muslim 854). Surah al-Kahf, many blessings on the Prophet ﷺ, the hour of answer.', 'الجمعة: خير يوم طلعت عليه الشمس (مسلم ٨٥٤). سورة الكهف، والإكثار من الصلاة على النبي ﷺ، وساعة الإجابة.', 'Vendredi : le meilleur jour où le soleil se lève (Mouslim 854). La sourate al-Kahf, beaucoup de prières sur le Prophète ﷺ, l’heure de l’exaucement.'),
        apps: ['jumua', 'kahf', 'salli'] },
    1: { text: t('Monday: deeds are presented to Allah; fast it if you can (al-Tirmidhi 747).', 'الاثنين: تُعرض فيه الأعمال على الله، فصمه إن قدرت (الترمذي ٧٤٧).', 'Lundi : les actes sont présentés à Allah ; jeûne-le si tu peux (at-Tirmidhi 747).'), apps: ['siyam'] },
    4: { text: t('Thursday: deeds are presented to Allah; fast it if you can (al-Tirmidhi 747).', 'الخميس: تُعرض فيه الأعمال على الله، فصمه إن قدرت (الترمذي ٧٤٧).', 'Jeudi : les actes sont présentés à Allah ; jeûne-le si tu peux (at-Tirmidhi 747).'), apps: ['siyam'] }
};

const iso = d => d.toISOString().slice(0, 10);

export class SuggestApp extends I18nElement {
    static properties = { view: { state: true }, day: { state: true }, ym: { state: true }, anim: { state: true } };

    static strings = {
        en: { title: 'Suggestions', month: 'Month', day: 'Day', today: 'Today', thisMonth: 'This month', ofMonth: 'Its days', apps: 'Suggested', daily: 'Every day', occasions: 'Today', none: 'No special occasion: the deeds of every day.', other: 'An occasion people mark, with no worship fixed by the Sunnah', prev: 'Previous', next: 'Next', swipe: 'Swipe to the next or previous', open: 'Open the day' },
        ar: { title: 'مقترحات', month: 'الشهر', day: 'اليوم', today: 'اليوم', thisMonth: 'هذا الشهر', ofMonth: 'أيامه', apps: 'مقترح', daily: 'كل يوم', occasions: 'في هذا اليوم', none: 'لا مناسبة مخصوصة: أعمال كل يوم.', other: 'مناسبة يحييها الناس، ولم تخصّها السنة بعبادة', prev: 'السابق', next: 'التالي', swipe: 'اسحب للتالي أو السابق', open: 'افتح اليوم' },
        fr: { title: 'Suggestions', month: 'Mois', day: 'Jour', today: 'Aujourd’hui', thisMonth: 'Ce mois-ci', ofMonth: 'Ses jours', apps: 'Suggéré', daily: 'Chaque jour', occasions: 'Ce jour-là', none: 'Pas d’occasion particulière : les actes de chaque jour.', other: 'Une occasion que l’on marque, sans adoration fixée par la Sunna', prev: 'Précédent', next: 'Suivant', swipe: 'Glisse vers le suivant ou le précédent', open: 'Ouvrir le jour' }
    };

    static styles = [base, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #8a5a2f; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; touch-action: pan-y; }
        .seg { justify-self: center; }
        .nav { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 8px; }
        .nav .title { text-align: center; display: grid; gap: 2px; }
        .nav .title b { font-size: 1.35rem; }
        .nav .title small { color: var(--bb-muted); }
        .nav .icon-btn { width: 44px; height: 44px; }
        .hint, .nav { -webkit-user-select: none; user-select: none; }
        .hint { text-align: center; color: var(--bb-muted); font-size: .8rem; display: flex; gap: 6px; justify-content: center; align-items: center; }
        .today-btn { justify-self: center; }
        .pane { display: grid; gap: 14px; }
        .pane.next { animation: in-next .25s ease-out; }
        .pane.prev { animation: in-prev .25s ease-out; }
        @keyframes in-next { from { opacity: 0; transform: translateX(calc(var(--dir, 1) * 28px)); } }
        @keyframes in-prev { from { opacity: 0; transform: translateX(calc(var(--dir, 1) * -28px)); } }
        @media (prefers-reduced-motion: reduce) { .pane.next, .pane.prev { animation: none; } }
        .card { padding: 14px 16px; display: grid; gap: 8px; }
        .card h2 { font-size: var(--bb-h2); margin: 0; display: flex; gap: 8px; align-items: center; }
        .card p { margin: 0; line-height: 1.8; }
        .event { display: grid; grid-template-columns: 36px 1fr; gap: 10px; align-items: start; padding: 10px 0; border-top: 1px solid var(--bb-border); }
        .event:first-of-type { border-top: 0; }
        .event > .icon { width: 36px; height: 36px; border-radius: var(--bb-radius); display: grid; place-items: center; color: var(--ec); background: color-mix(in srgb, var(--ec) 14%, transparent); }
        .event b { display: block; }
        .event small { color: var(--bb-muted); display: block; line-height: 1.7; }
        .event .when { color: var(--c); font-weight: 600; font-size: .85rem; }
        button.event { width: 100%; text-align: start; font: inherit; color: inherit; background: none; border-inline: 0; border-bottom: 0; cursor: pointer; }
        .apps { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; }
        .apps a { display: flex; gap: 8px; align-items: center; padding: 10px; border-radius: var(--bb-radius); background: var(--bb-surface); color: inherit; text-decoration: none; font-weight: 600; font-size: .9rem; }
        .apps a .icon { color: var(--ac); }
        .apps a:hover { background: color-mix(in srgb, var(--ac) 12%, var(--bb-surface)); }
        .other { font-size: .75rem; color: var(--bb-muted); font-style: italic; }
        .now { outline: 2px solid var(--c); outline-offset: 2px; }
    `];

    constructor() {
        super();
        const today = utcDay();
        this.view = getQuery('v') === 'month' ? 'month' : 'day';
        const d = getQuery('d');
        this.day = /^\d{4}-\d{2}-\d{2}$/.test(d || '') ? new Date(`${d}T00:00:00Z`) : today;
        const m = (getQuery('m') || '').match(/^(\d{4})-(\d{1,2})$/);
        const h = hijri(this.day);
        this.ym = m && +m[2] >= 1 && +m[2] <= 12 ? [+m[1], +m[2]] : [h.y, h.m];
        this.anim = '';
        this._key = e => {
            if (e.target.closest?.('input, textarea') || e.altKey || e.ctrlKey || e.metaKey) return;
            const rtl = document.documentElement.dir === 'rtl';
            if (e.key === 'ArrowLeft') this.step(rtl ? 1 : -1);
            if (e.key === 'ArrowRight') this.step(rtl ? -1 : 1);
        };
    }

    connectedCallback() {
        super.connectedCallback();
        saveProgress('suggest', { ar: 'مقترحات', en: 'Suggestions', fr: 'Suggestions' });
        loadSurahs().then(() => this.requestUpdate(), () => {});
        // The announced months around today, so the dates match the calendar's.
        loadAround(this.ym[0], this.ym[1]).then(() => this.requestUpdate(), () => {});
        addEventListener('keydown', this._key);
    }

    disconnectedCallback() {
        removeEventListener('keydown', this._key);
        super.disconnectedCallback();
    }

    /** One step forward (+1) or back (-1): a day in the day view, a month in the month view. */
    step(n) {
        if (this.view === 'day') {
            this.day = new Date(this.day.getTime() + n * DAY);
            setQuery({ v: null, d: iso(this.day) === iso(utcDay()) ? null : iso(this.day), m: null });
        } else {
            let [y, m] = this.ym;
            m += n;
            if (m > 12) { m = 1; y++; }
            if (m < 1) { m = 12; y--; }
            this.ym = [y, m];
            loadAround(y, m).then(() => this.requestUpdate(), () => {});
            setQuery({ v: 'month', m: `${y}-${m}`, d: null });
        }
        this.anim = '';
        this.updateComplete.then(() => { this.anim = n > 0 ? 'next' : 'prev'; });
    }

    setView(v) {
        this.view = v;
        if (v === 'month') {
            const h = hijri(this.day);
            this.ym = [h.y, h.m];
            setQuery({ v: 'month', m: `${h.y}-${h.m}`, d: null });
        } else setQuery({ v: null, m: null, d: iso(this.day) === iso(utcDay()) ? null : iso(this.day) });
    }

    goToday() {
        const today = utcDay(), h = hijri(today);
        this.day = today;
        this.ym = [h.y, h.m];
        setQuery({ d: null, m: this.view === 'month' ? `${h.y}-${h.m}` : null });
    }

    openDay(date) {
        this.day = date;
        this.view = 'day';
        setQuery({ v: null, m: null, d: iso(date) });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // A horizontal swipe moves; a vertical one scrolls the page as usual.
    down(e) { this._x = e.clientX; this._y = e.clientY; }
    up(e) {
        if (this._x === undefined) return;
        const dx = e.clientX - this._x, dy = e.clientY - this._y;
        this._x = undefined;
        if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        const rtl = document.documentElement.dir === 'rtl';
        this.step((dx < 0) !== rtl ? 1 : -1);
    }

    appLink(x) {
        const a = appById(typeof x === 'string' ? x : x.id);
        if (!a) return '';
        const path = x.path || a.path, label = x.label || a.name;
        return html`<a href=${path} draggable="false" style="--ac:${a.color}">${icon(a.icon)}${pick(label, this.lang)}</a>`;
    }

    apps(list) {
        return html`<div class="apps">${list.map(x => this.appLink(x))}</div>`;
    }

    fmt(date, opts) {
        return formatHijri(this.locale(CAL), date, opts);
    }

    greg(date, opts = { day: 'numeric', month: 'long', year: 'numeric' }) {
        return new Intl.DateTimeFormat(this.locale(), { ...opts, timeZone: 'UTC' }).format(date);
    }

    renderEvent(e, when = '', onClick = null) {
        const L = this.lang;
        const body = html`${icon(e.icon)}<span>${when ? html`<span class="when">${when}</span>` : ''}<b>${pick(e.name, L)}</b>
            <small>${richText(this.digitsIn(pick(e.text, L)))}</small>
            ${e.ref ? html`<small>${richText(this.digitsIn(pick(e.ref, L)))}</small>` : ''}
            ${e.group === 'other' ? html`<span class="other">${this.t('other')}</span>` : ''}</span>`;
        return onClick
            ? html`<button class="event" style="--ec:${e.color}" @click=${onClick} title=${this.t('open')}>${body}</button>`
            : html`<div class="event" style="--ec:${e.color}">${body}</div>`;
    }

    renderDay() {
        const d = this.day, h = hijri(d), dow = d.getUTCDay(), L = this.lang;
        const events = EVENTS.filter(e => e.on(h, dow, d)).sort((a, b) => WEEKLY.has(a.id) - WEEKLY.has(b.id));
        const wk = WEEKDAY[dow], mo = MONTHS[h.m];
        const isToday = iso(d) === iso(utcDay());
        return html`
            <div class="nav">
                <button class="icon-btn" @click=${() => this.step(-1)} aria-label=${this.t('prev')} title=${this.t('prev')}>${icon('chevron_right', 'flip')}</button>
                <div class="title"><b>${this.fmt(d, { weekday: 'long', day: 'numeric', month: 'long' })}</b>
                    <small>${this.fmt(d, { year: 'numeric' })} · ${this.greg(d)}</small></div>
                <button class="icon-btn" @click=${() => this.step(1)} aria-label=${this.t('next')} title=${this.t('next')}>${icon('chevron_left', 'flip')}</button>
            </div>
            ${isToday ? '' : html`<button class="btn ghost today-btn" @click=${() => this.goToday()}>${icon('today')}${this.t('today')}</button>`}
            <div class="pane ${this.anim}">
                <section class="card">
                    <h2>${icon('event_note')}${this.t('occasions')}</h2>
                    ${events.length ? events.map(e => this.renderEvent(e)) : html`<p>${this.t('none')}</p>`}
                </section>
                ${wk ? html`<section class="card"><p>${richText(this.digitsIn(pick(wk.text, L)))}</p>${this.apps(wk.apps)}</section>` : ''}
                <section class="card">
                    <h2>${icon('calendar_month')}${this.t('thisMonth')} · ${this.fmt(d, { month: 'long' })}</h2>
                    <p>${richText(this.digitsIn(pick(mo.text, L)))}</p>
                    ${this.apps(mo.apps)}
                </section>
                <section class="card"><h2>${icon('today')}${this.t('daily')}</h2>${this.apps(DAILY)}</section>
            </div>`;
    }

    renderMonth() {
        const [y, m] = this.ym, L = this.lang, len = monthLength(y, m), first = fromHijri(y, m, 1), last = fromHijri(y, m, len);
        // Each event once, with the days it falls on («1–10», «9», «13–15»).
        const found = new Map();
        for (let d = 1; d <= len; d++) {
            const date = fromHijri(y, m, d), h = { y, m, d };
            for (const e of EVENTS) {
                if (WEEKLY.has(e.id) || !e.on(h, date.getUTCDay(), date)) continue;
                const f = found.get(e.id) || { e, from: d, to: d, date };
                f.to = d;
                found.set(e.id, f);
            }
        }
        const today = hijri(utcDay());
        const days = [...found.values()].sort((a, b) => a.from - b.from || a.to - b.to);
        const span = f => this.digitsIn(f.from === f.to ? `${f.from}` : `${f.from}–${f.to}`);
        return html`
            <div class="nav">
                <button class="icon-btn" @click=${() => this.step(-1)} aria-label=${this.t('prev')} title=${this.t('prev')}>${icon('chevron_right', 'flip')}</button>
                <div class="title"><b>${this.fmt(first, { month: 'long', year: 'numeric' })}</b>
                    <small>${this.greg(first, { day: 'numeric', month: 'short' })} – ${this.greg(last)}</small></div>
                <button class="icon-btn" @click=${() => this.step(1)} aria-label=${this.t('next')} title=${this.t('next')}>${icon('chevron_left', 'flip')}</button>
            </div>
            ${today.y === y && today.m === m ? '' : html`<button class="btn ghost today-btn" @click=${() => this.goToday()}>${icon('today')}${this.t('thisMonth')}</button>`}
            <div class="pane ${this.anim}">
                <section class="card">
                    <p>${richText(this.digitsIn(pick(MONTHS[m].text, L)))}</p>
                </section>
                <section class="card">
                    <h2>${icon('apps')}${this.t('apps')}</h2>
                    ${this.apps(MONTHS[m].apps)}
                </section>
                ${days.length ? html`<section class="card">
                    <h2>${icon('event_note')}${this.t('ofMonth')}</h2>
                    ${days.map(f => this.renderEvent(f.e, `${span(f)} ${this.fmt(f.date, { month: 'long' })}`, () => this.openDay(f.date)))}
                </section>` : ''}
            </div>`;
    }

    render() {
        return html`
            <bb-app-bar app="suggest"></bb-app-bar>
            <main style="--dir:${document.documentElement.dir === 'rtl' ? -1 : 1}" @pointerdown=${e => this.down(e)} @pointerup=${e => this.up(e)} @pointercancel=${() => (this._x = undefined)}>
                <bb-salat-now></bb-salat-now>
                <div class="seg" role="group">
                    <button aria-pressed=${this.view === 'day'} @click=${() => this.setView('day')}>${icon('today')}${this.t('day')}</button>
                    <button aria-pressed=${this.view === 'month'} @click=${() => this.setView('month')}>${icon('calendar_month')}${this.t('month')}</button>
                </div>
                ${this.view === 'day' ? this.renderDay() : this.renderMonth()}
                <p class="hint">${icon('swipe')}${this.t('swipe')}</p>
            </main>`;
    }
}

customElements.get('suggest-app') || customElements.define('suggest-app', SuggestApp);
