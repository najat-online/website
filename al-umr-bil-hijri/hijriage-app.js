import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { saveProgress } from '../lib/store.js';
import { t } from '../lib/guide.js';
import { calcStyles } from '../lib/calc.js';
import { linkVerses, loadSurahs, verseStyles } from '../lib/verse-links.js';
import '../lib/verse-modal.js';
import { DAY, CAL, utcDay, hijri, fromHijri, monthLength, formatHijri } from '../lib/hijri.js';

// Your age in Hijri years: the Hijri date of a birth date, the age in Hijri years, months and days next to the
// Gregorian age, the next Hijri birthday, and two milestones (15 Hijri years, the age of responsibility at the
// latest for most scholars; 40, the age of 46:15). The birth date stays on this device ("bb.hijriage").
// Hijri dates come from lib/hijri.js (Umm al-Qura, with the announced months where known).
const KEY = 'bb.hijriage';

const S = {
    birth: t('Date of birth', 'تاريخ الميلاد', 'Date de naissance'),
    hint: t('The Gregorian date, as on your papers.', 'التاريخ الميلادي كما في أوراقك.', 'La date grégorienne, comme sur vos papiers.'),
    hBirth: t('Born on', 'وُلدت في', 'Né le'),
    hAge: t('Age in Hijri years', 'العمر بالسنين الهجرية', 'Âge en années hégiriennes'),
    gAge: t('Age in Gregorian years', 'العمر بالسنين الميلادية', 'Âge en années grégoriennes'),
    ymd: t('{y} years, {m} months, {d} days', '{y} سنة، و{m} شهرًا، و{d} يومًا', '{y} ans, {m} mois, {d} jours'),
    extra: t('The Hijri year is about 11 days shorter, so your Hijri age is higher by {n}.', 'السنة الهجرية أقصر بنحو ١١ يومًا، فعمرك بالهجري يزيد بمقدار {n}.', 'L’année hégirienne est plus courte d’environ 11 jours : ton âge hégirien est donc plus élevé de {n}.'),
    days: t('Days lived', 'الأيام التي عشتها', 'Jours vécus'),
    next: t('Next Hijri birthday', 'ذكرى ميلادك الهجرية القادمة', 'Prochain anniversaire hégirien'),
    inDays: t('in {n} days', 'بعد {n} يومًا', 'dans {n} jours'),
    today: t('today', 'اليوم', 'aujourd’hui'),
    m15: t('15 Hijri years', '١٥ سنة هجرية', '15 années hégiriennes'),
    m15n: t('The age of responsibility at the latest, for most scholars, if no sign of puberty came before.', 'سنّ التكليف على أبعد تقدير عند جمهور العلماء، إن لم تظهر علامة بلوغ قبلها.', 'L’âge de la responsabilité au plus tard, pour la plupart des savants, si aucun signe de puberté n’est venu avant.'),
    m40: t('40 Hijri years', '٤٠ سنة هجرية', '40 années hégiriennes'),
    m40n: t('“When he reaches his full strength and reaches forty years…” (46:15).', '﴿حَتَّىٰ إِذَا بَلَغَ أَشُدَّهُ وَبَلَغَ أَرْبَعِينَ سَنَةً﴾ (الأحقاف ١٥).', '« Quand il atteint sa pleine force et atteint quarante ans… » (46:15).'),
    passed: t('reached', 'بلغتها', 'atteint'),
    future: t('the future', 'المستقبل', 'le futur'),
    range: t('Choose a date between 1900 and today.', 'اختر تاريخًا بين ١٩٠٠ واليوم.', 'Choisissez une date entre 1900 et aujourd’hui.')
};

const GUIDE = {
    sections: [{
        id: 'why', icon: 'event_note', title: t('Why the Hijri age matters', 'لماذا يهم العمر الهجري', 'Pourquoi l’âge hégirien compte'),
        blocks: [
            { verse: [9, 36] },
            { verse: [2, 189] },
            { list: [
                t('The rulings of Islam count in lunar months and years: the age of puberty when there is no other sign, the year of zakat, the months of ʿidda and of nursing.', 'أحكام الإسلام تُحسب بالأشهر والسنين القمرية: سنّ البلوغ إن لم تظهر علامة أخرى، وحول الزكاة، وأشهر العدة والرضاع.', 'Les règles de l’islam se comptent en mois et années lunaires : l’âge de la puberté en l’absence d’autre signe, l’année de la zakat, les mois de la ʿidda et de l’allaitement.'),
                t('The Hijri year has 354 or 355 days. Every 33 Gregorian years make about 34 Hijri years.', 'السنة الهجرية ٣٥٤ أو ٣٥٥ يومًا، وكل ٣٣ سنة ميلادية تقارب ٣٤ سنة هجرية.', 'L’année hégirienne compte 354 ou 355 jours. Tous les 33 ans grégoriens font environ 34 années hégiriennes.'),
                t('Islam has no birthday celebration of its own; this is to know your age as the Sharia counts it, and to remember that a year of your life has passed.', 'لا احتفال بأعياد الميلاد في الإسلام، وإنما الغرض معرفة عمرك كما يحسبه الشرع، والتذكر بأن سنة من عمرك قد مضت.', 'L’islam n’a pas de fête d’anniversaire propre ; il s’agit de connaître ton âge tel que la Charia le compte, et de te rappeler qu’une année de ta vie est passée.')
            ] },
            { tip: t('For dates long ago the Hijri date is calculated (Umm al-Qura); the day may differ by one from what was seen locally that year.', 'للتواريخ القديمة يُحسب التاريخ الهجري حسابًا (أم القرى)، وقد يختلف يومًا عما رُئي في بلدك تلك السنة.', 'Pour les dates anciennes, la date hégirienne est calculée (Oumm al-Qoura) ; le jour peut différer d’un jour de ce qui fut observé localement cette année-là.') },
            { links: [{ href: '/at-taqwim-al-hijri/', icon: 'calendar_month', label: t('Hijri calendar', 'التقويم الهجري', 'Calendrier hégirien') }, { href: '/al-bulugh/', icon: 'escalator_warning', label: t('Coming of age', 'سن التكليف', 'L’âge de la responsabilité') }, { href: '/hawl-az-zakat/', icon: 'event_repeat', label: t('My zakat year', 'حول زكاتي', 'Mon année de zakat') }] }
        ]
    }]
};

const iso = d => d.toISOString().slice(0, 10);

/** Years, months and days from Hijri date a to Hijri date b (b after a), counting real month lengths. */
export function hijriDiff(a, b) {
    let y = b.y - a.y, m = b.m - a.m, d = b.d - a.d;
    if (d < 0) {
        m -= 1;
        const pm = b.m === 1 ? 12 : b.m - 1, py = b.m === 1 ? b.y - 1 : b.y;
        d += monthLength(py, pm);
    }
    if (m < 0) { y -= 1; m += 12; }
    return { y, m, d };
}

export class HijriAgeApp extends I18nElement {
    static properties = { birth: { state: true } };
    static styles = [base, calcStyles, verseStyles, css`
        :host { --c: #3f6f6a; }
        .line small { display: block; font-weight: 400; color: var(--bb-muted); font-size: .8rem; }
        .big { font-size: 1.6rem; font-weight: 800; color: var(--c); }
        .mile { display: grid; gap: 10px; padding-top: 12px; border-top: 1px solid var(--bb-border); }
        .mile .done { color: var(--bb-success); }
    `];

    constructor() {
        super();
        let s = '';
        try { s = JSON.parse(localStorage.getItem(KEY)) || ''; } catch { /* private mode */ }
        this.birth = s;
    }
    connectedCallback() {
        super.connectedCallback();
        loadSurahs().then(() => this.requestUpdate(), () => {});
        saveProgress('hijriage', { ar: 'العمر بالهجري', en: 'Hijri age', fr: 'Âge hégirien' });
    }
    updated() { try { localStorage.setItem(KEY, JSON.stringify(this.birth)); } catch { /* private mode */ } }

    milestone(h0, years, label, note, today) {
        const p = o => pick(o), at = fromHijri(h0.y + years, h0.m, h0.d);
        const done = at <= today;
        return html`<div class="line"><span>${p(label)}<small>${this.rich(note)}</small></span>
            <b class=${done ? 'done' : ''}>${this.fmtG(at)}<small>${done ? p(S.passed) : formatHijri(this.locale(CAL), at)}</small></b></div>`;
    }
    rich(o) { return linkVerses(pick(o), (s, a, b) => this.renderRoot.querySelector('bb-verse-modal').open(s, a, b)); }
    fmtG(d) { return d.toLocaleDateString(this.locale(), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); }

    results() {
        const p = o => pick(o), say = (o, v) => Object.entries(v).reduce((s, [k, x]) => s.replaceAll(`{${k}}`, x.toLocaleString(this.locale())), p(o));
        const today = utcDay();
        const b = this.birth ? new Date(`${this.birth}T00:00:00Z`) : null;
        if (!b || isNaN(b)) return '';
        if (b > today || b.getUTCFullYear() < 1900) return html`<section class="card result"><p class="note">${p(S.range)}</p></section>`;
        const h0 = hijri(b), h1 = hijri(today);
        const ha = hijriDiff(h0, h1);
        const g = { y: today.getUTCFullYear() - b.getUTCFullYear(), m: today.getUTCMonth() - b.getUTCMonth(), d: today.getUTCDate() - b.getUTCDate() };
        if (g.d < 0) { g.m -= 1; g.d += new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 0)).getUTCDate(); }
        if (g.m < 0) { g.y -= 1; g.m += 12; }
        const lived = Math.round((today - b) / DAY);
        let next = fromHijri(h1.y, h0.m, h0.d);
        if (next < today) next = fromHijri(h1.y + 1, h0.m, h0.d);
        const inDays = Math.round((next - today) / DAY);
        const extra = ha.y - g.y;
        return html`
            <section class="card result">
                <div class="line"><span>${p(S.hBirth)}</span><b>${formatHijri(this.locale(CAL), b)}</b></div>
                <div class="line"><span>${p(S.hAge)}</span><b><span class="big">${ha.y.toLocaleString(this.locale())}</span><small>${say(S.ymd, ha)}</small></b></div>
                <div class="line"><span>${p(S.gAge)}</span><b>${g.y.toLocaleString(this.locale())}<small>${say(S.ymd, g)}</small></b></div>
                ${extra > 0 ? html`<p class="note">${say(S.extra, { n: extra })}</p>` : ''}
                <div class="line"><span>${p(S.days)}</span><b>${lived.toLocaleString(this.locale())}</b></div>
                <div class="line"><span>${p(S.next)}</span><b>${formatHijri(this.locale(CAL), next)}<small>${this.fmtG(next)} · ${inDays ? say(S.inDays, { n: inDays }) : p(S.today)}</small></b></div>
                <div class="mile">
                    ${this.milestone(h0, 15, S.m15, S.m15n, today)}
                    ${this.milestone(h0, 40, S.m40, S.m40n, today)}
                </div>
            </section>`;
    }

    render() {
        const p = o => pick(o);
        return html`
            <bb-app-bar app="hijriage"></bb-app-bar>
            <main>
                <section class="card form">
                    <label class="field"><span>${p(S.birth)}</span>
                        <input type="date" dir="ltr" min="1900-01-01" max=${iso(utcDay())} .value=${this.birth} @input=${e => this.birth = e.target.value}></label>
                    <p class="note">${icon('info')} ${p(S.hint)}</p>
                </section>
                ${this.results()}
                <bb-guide .doc=${GUIDE} key="hijriage"></bb-guide>
            </main>
            <bb-verse-modal></bb-verse-modal>`;
    }
}

customElements.get('hijriage-app') || customElements.define('hijriage-app', HijriAgeApp);
