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
const iso = d => d.toISOString().slice(0, 10);

export class HamlCalc extends I18nElement {
    static properties = { lmpIso: { state: true } };

    static strings = {
        en: {
            lmp: 'First day of the last period', week: 'Week {w}, day {d}', tri: ['First trimester', 'Second trimester', 'Third trimester'],
            due: 'Expected birth', left: { one: '1 day to go', other: '{n} days to go' }, past: 'The expected date has passed: may Allah make it easy.',
            stages: 'Since the conception (about two weeks after the period began)',
            s40: 'Day 40: from nutfa to ʿalaqa', s80: 'Day 80: from ʿalaqa to mudgha', s120: 'Day 120: the angel breathes in the soul and writes four things',
            done: 'passed', soon: { one: 'in 1 day', other: 'in {n} days' },
            note: 'An estimate: the doctor’s scan dates the pregnancy more surely. The date stays on this device only.',
            future: 'Choose a date in the past.', far: 'More than 44 weeks ago: check the date.'
        },
        ar: {
            lmp: 'أول يوم من آخر حيضة', week: 'الأسبوع {w}، اليوم {d}', tri: ['الثلث الأول', 'الثلث الثاني', 'الثلث الأخير'],
            due: 'الولادة المتوقعة', left: { zero: 'اليوم', one: 'بقي يوم واحد', two: 'بقي يومان', few: 'بقي {n} أيام', many: 'بقي {n} يومًا', other: 'بقي {n} يوم' }, past: 'جاوزت الموعد المتوقع: يسّر الله لكِ.',
            stages: 'منذ العلوق (نحو أسبوعين بعد بداية الحيضة)',
            s40: 'اليوم ٤٠: من النطفة إلى العلقة', s80: 'اليوم ٨٠: من العلقة إلى المضغة', s120: 'اليوم ١٢٠: يبعث الله الملك فينفخ الروح ويكتب أربعًا',
            done: 'مضى', soon: { zero: 'اليوم', one: 'بعد يوم', two: 'بعد يومين', few: 'بعد {n} أيام', many: 'بعد {n} يومًا', other: 'بعد {n} يوم' },
            note: 'تقدير: والتصوير عند الطبيب أدقّ في تحديد عمر الحمل. ويبقى التاريخ على جهازك وحده.',
            future: 'اختاري تاريخًا مضى.', far: 'أكثر من ٤٤ أسبوعًا: راجعي التاريخ.'
        },
        fr: {
            lmp: 'Premier jour des dernières règles', week: 'Semaine {w}, jour {d}', tri: ['Premier trimestre', 'Deuxième trimestre', 'Troisième trimestre'],
            due: 'Naissance prévue', left: { one: 'encore 1 jour', other: 'encore {n} jours' }, past: 'La date prévue est passée : qu’Allah vous facilite.',
            stages: 'Depuis la conception (environ deux semaines après le début des règles)',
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
