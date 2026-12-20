import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { DAY, CAL, formatHijri, utcDay } from '../lib/hijri.js';
import { store } from '../lib/store.js';

// <haml-calc>: where a pregnancy is, from the first day of the last period: the week, the expected birth (280 days,
// the usual obstetric estimate) in the Gregorian and Hijri calendars, and the stages of the hadith of Ibn Masʿud
// (Bukhari 3208), counted, as the scholars do, from the conception, about two weeks after the period began.
// The date stays on this device only.
const KEY = 'haml.lmp';

// This week: what usually happens, and something to do, from the week it starts (weeks from the last period).
// General notes only; the doctor knows the pregnancy.
const WEEKS = [
    [1, 'Conception and implantation: many do not know yet. Begin with duʿa and istighfar.', 'العلوق واستقرار الحمل، وكثيرات لا يعلمن بعد. ابدئي بالدعاء والاستغفار.', 'Conception et nidation : beaucoup ne le savent pas encore. Commencez par l’invocation et l’istighfar.'],
    [5, 'The heartbeat can often be seen on a scan around weeks 6–7. Nausea is common: eat little and often, and pray sitting if you must.', 'كثيرًا ما يُرى النبض في التصوير نحو الأسبوع ٦–٧. والغثيان شائع: كُلي قليلًا وكثيرًا، وصلّي جالسة إن احتجتِ.', 'Le cœur se voit souvent à l’échographie vers les semaines 6–7. Les nausées sont fréquentes : mangez peu et souvent, et priez assise s’il le faut.'],
    [9, 'The end of the first trimester is near, and the risk of a miscarriage falls. Many share the news now.', 'يقترب تمام الثلث الأول، ويقلّ خطر السقط. وكثيرون يعلنون الخبر الآن.', 'La fin du premier trimestre approche, et le risque de fausse couche baisse. Beaucoup annoncent la nouvelle maintenant.'],
    [13, 'Energy often returns. A good time to learn the rulings of nifas and the Sunnah of the newborn.', 'كثيرًا ما يعود النشاط. وقت حسن لتعلّم أحكام النفاس وسنن المولود.', 'L’énergie revient souvent. Un bon moment pour apprendre les règles du nifas et la Sunna du nouveau-né.'],
    [17, 'The first movements are usually felt between weeks 18 and 20, earlier in a later pregnancy. The mid-pregnancy scan is around week 20.', 'تُحسّ الحركات الأولى غالبًا بين الأسبوع ١٨ و٢٠، وقبل ذلك في الحمل الثاني. والتصوير المفصّل نحو الأسبوع ٢٠.', 'Les premiers mouvements se sentent souvent entre les semaines 18 et 20, plus tôt pour une grossesse suivante. L’échographie du milieu se fait vers la semaine 20.'],
    [21, 'Around now the baby begins to hear: let the Quran and the adhkar be among the sounds.', 'نحو هذا الوقت يبدأ الجنين بالسماع: فليكن القرآن والأذكار مما يسمع.', 'Vers ce moment le bébé commence à entendre : que le Coran et les adhkar soient parmi les sons.'],
    [25, 'The third trimester begins at week 28. The doctor may check sugar and iron; rest more.', 'يبدأ الثلث الأخير في الأسبوع ٢٨. وقد يفحص الطبيب السكر والحديد، فاستريحي أكثر.', 'Le troisième trimestre commence à la semaine 28. Le médecin peut contrôler le sucre et le fer ; reposez-vous davantage.'],
    [29, 'Movements are strong: learn their pattern, and tell the doctor at once if they slow down.', 'الحركات قوية: تعرّفي نمطها، وأخبري الطبيب فورًا إن قلّت.', 'Les mouvements sont forts : apprenez leur rythme, et prévenez aussitôt le médecin s’ils diminuent.'],
    [33, 'Pack the hospital bag and finish the Getting ready list.', 'جهّزي حقيبة المستشفى وأتمّي قائمة الاستعداد.', 'Préparez le sac de maternité et terminez la liste Se préparer.'],
    [37, 'Full term from week 37. Keep dates and water near, and the duʿa of distress on your tongue.', 'الحمل مكتمل من الأسبوع ٣٧. أبقي التمر والماء قريبًا، ودعاء الكرب على لسانك.', 'À terme dès la semaine 37. Gardez dattes et eau à portée, et l’invocation de la détresse sur la langue.'],
    [41, 'Past the expected date: the doctor will follow you closely. Patience, and duʿa.', 'جاوزتِ الموعد المتوقع: سيتابعك الطبيب عن قرب. صبرًا ودعاء.', 'La date prévue est passée : le médecin vous suivra de près. Patience, et invocation.']
];
const thisWeek = w => [...WEEKS].reverse().find(x => w >= x[0]);
const iso = d => d.toISOString().slice(0, 10);

export class HamlCalc extends I18nElement {
    static properties = { lmpIso: { state: true } };

    static strings = {
        en: {
            lmp: 'First day of the last period', week: 'Week {w}, day {d}', tri: ['First trimester', 'Second trimester', 'Third trimester'],
            due: 'Expected birth', left: { one: '1 day to go', other: '{n} days to go' }, past: 'The expected date has passed: may Allah make it easy.',
            week1: 'This week', stages: 'Since the conception (about two weeks after the period began)',
            s40: 'Day 40: from nutfa to ʿalaqa', s80: 'Day 80: from ʿalaqa to mudgha', s120: 'Day 120: the angel breathes in the soul and writes four things',
            done: 'passed', soon: { one: 'in 1 day', other: 'in {n} days' },
            note: 'An estimate: the doctor’s scan dates the pregnancy more surely. The date stays on this device only.',
            future: 'Choose a date in the past.', far: 'More than 44 weeks ago: check the date.'
        },
        ar: {
            lmp: 'أول يوم من آخر حيضة', week: 'الأسبوع {w}، اليوم {d}', tri: ['الثلث الأول', 'الثلث الثاني', 'الثلث الأخير'],
            due: 'الولادة المتوقعة', left: { zero: 'اليوم', one: 'بقي يوم واحد', two: 'بقي يومان', few: 'بقي {n} أيام', many: 'بقي {n} يومًا', other: 'بقي {n} يوم' }, past: 'جاوزت الموعد المتوقع: يسّر الله لكِ.',
            week1: 'هذا الأسبوع', stages: 'منذ العلوق (نحو أسبوعين بعد بداية الحيضة)',
            s40: 'اليوم ٤٠: من النطفة إلى العلقة', s80: 'اليوم ٨٠: من العلقة إلى المضغة', s120: 'اليوم ١٢٠: يبعث الله الملك فينفخ الروح ويكتب أربعًا',
            done: 'مضى', soon: { zero: 'اليوم', one: 'بعد يوم', two: 'بعد يومين', few: 'بعد {n} أيام', many: 'بعد {n} يومًا', other: 'بعد {n} يوم' },
            note: 'تقدير: والتصوير عند الطبيب أدقّ في تحديد عمر الحمل. ويبقى التاريخ على جهازك وحده.',
            future: 'اختاري تاريخًا مضى.', far: 'أكثر من ٤٤ أسبوعًا: راجعي التاريخ.'
        },
        fr: {
            lmp: 'Premier jour des dernières règles', week: 'Semaine {w}, jour {d}', tri: ['Premier trimestre', 'Deuxième trimestre', 'Troisième trimestre'],
            due: 'Naissance prévue', left: { one: 'encore 1 jour', other: 'encore {n} jours' }, past: 'La date prévue est passée : qu’Allah vous facilite.',
            week1: 'Cette semaine', stages: 'Depuis la conception (environ deux semaines après le début des règles)',
            s40: 'Jour 40 : de la noutfa à la ʿalaqa', s80: 'Jour 80 : de la ʿalaqa à la moudgha', s120: 'Jour 120 : l’ange insuffle l’âme et écrit quatre choses',
            done: 'passé', soon: { one: 'dans 1 jour', other: 'dans {n} jours' },
            note: 'Une estimation : l’échographie du médecin date la grossesse plus sûrement. La date reste sur cet appareil.',
            future: 'Choisissez une date passée.', far: 'Plus de 44 semaines : vérifiez la date.'
        }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #5e8a3c); }
        .big { font-size: 1.4rem; font-weight: 700; color: var(--c); }
        .hij { color: var(--bb-muted); }
        .bar { height: 8px; border-radius: 99px; background: var(--bb-border, rgba(0,0,0,.08)); overflow: hidden; }
        .bar i { display: block; height: 100%; background: var(--c); border-radius: inherit; }
        ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
        li { display: flex; gap: 8px; align-items: flex-start; line-height: 1.6; }
        li .icon { color: var(--bb-muted); }
        li.on .icon { color: var(--c); }
        li small { color: var(--bb-muted); white-space: nowrap; }
        li span { flex: 1; }
        .week { margin: 0; line-height: 1.8; padding: 10px 12px; border-radius: 12px; background: color-mix(in srgb, var(--c) 10%, transparent); }
        .week b { display: inline-flex; align-items: center; gap: 4px; color: var(--c); }
    `];

    constructor() {
        super();
        let saved = null;
        try { saved = store.get(KEY, null); } catch { /* no storage */ }
        this.lmpIso = saved || iso(new Date(utcDay().getTime() - 70 * DAY));
    }

    set(v) {
        this.lmpIso = v;
        try { store.set(KEY, v); } catch { /* no storage */ }
    }

    week(w) {
        const x = thisWeek(w);
        return x ? x[{ en: 1, ar: 2, fr: 3 }[this.lang] || 1] : '';
    }

    result() {
        const [y, m, d] = (this.lmpIso || '').split('-').map(Number);
        if (!y || !m || !d) return '';
        const lmp = Date.UTC(y, m - 1, d), today = utcDay().getTime();
        const days = Math.round((today - lmp) / DAY);
        if (days < 0) return html`<p class="note">${this.t('future')}</p>`;
        if (days > 44 * 7) return html`<p class="note">${this.t('far')}</p>`;
        const due = new Date(lmp + 280 * DAY), left = 280 - days;
        const since = days - 14;   // from the conception, the count of the hadith
        const tri = days < 14 * 7 ? 0 : days < 28 * 7 ? 1 : 2;
        const stage = n => html`<li class=${since >= n ? 'on' : ''}>${icon(since >= n ? 'check_circle' : 'radio_button_unchecked')}
            <span>${this.t('s' + n)}</span><small>${since >= n ? this.t('done') : this.tn('soon', n - Math.max(0, since))}</small></li>`;
        return html`
            <div class="big">${this.t('week', { w: this.num(Math.floor(days / 7) + 1), d: this.num(days % 7 + 1) })}</div>
            <div class="bar"><i style="width:${Math.min(100, days / 280 * 100)}%"></i></div>
            <div class="chips"><span class="chip">${this.t('tri')[tri]}</span>
                <span class="chip">${left > 0 ? this.tn('left', left) : this.t('past')}</span></div>
            <p class="week"><b>${icon('event_note')} ${this.t('week1')}</b> ${this.week(Math.floor(days / 7) + 1)}</p>
            <div class="line"><span>${icon('child_friendly')} ${this.t('due')}</span></div>
            <div><b>${new Intl.DateTimeFormat(this.locale(), { dateStyle: 'full', timeZone: 'UTC' }).format(due)}</b><br>
                <span class="hij">${formatHijri(this.locale(CAL), due)}</span></div>
            <p class="note">${this.t('stages')}</p>
            <ol>${[40, 80, 120].map(stage)}</ol>
            <p class="note">${this.t('note')}</p>`;
    }

    render() {
        return html`<div class="card panel">
            <label class="field"><span>${this.t('lmp')}</span>
                <input type="date" max=${iso(utcDay())} .value=${this.lmpIso} @input=${e => this.set(e.target.value)}></label>
            <div class="result card panel">${this.result()}</div>
        </div>`;
    }
}

customElements.get('haml-calc') || customElements.define('haml-calc', HamlCalc);
