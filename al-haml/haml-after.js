import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { DAY, CAL, formatHijri, utcDay } from '../lib/hijri.js';
import { store } from '../lib/store.js';

// <haml-after>: the days after a birth, from its date: the seventh day (the ʿaqiqa, the name, the shaving of the
// head: Abu Dawud 2838), the fortieth (the longest nifas: Abu Dawud 311), and two full years of nursing (2:233),
// each in the Gregorian and Hijri calendars, passed or still to come. The birth counts as day 1, the way the
// seventh day is usually counted. Shown on the pregnancy page and the newborn page; the date stays on the device.
const KEY = 'haml.birth';
const iso = d => d.toISOString().slice(0, 10);

const STEPS = [
    { day: 1, icon: 'child_friendly', key: 'd1' },
    { day: 7, icon: 'celebration', key: 'd7' },
    { day: 40, icon: 'water_drop', key: 'd40' },
    { day: 731, icon: 'favorite', key: 'y2' }
];

export class HamlAfter extends I18nElement {
    static properties = { birthIso: { state: true } };

    static strings = {
        en: {
            birth: 'Date of birth', age: { one: 'Day 1 of life', other: 'Day {n} of life' },
            d1: 'The birth: praise Allah, tahnik with a date, and a duʿa for blessing', d7: 'Seventh day: the ʿaqiqa, the name, shaving the head',
            d40: 'Fortieth day: the longest nifas; ghusl and prayer if the bleeding has not stopped earlier', y2: 'Two full years: the nursing is complete (2:233)',
            done: 'passed', today: 'today', soon: { one: 'in 1 day', other: 'in {n} days' },
            note: 'The day of birth counts as the first day. The date stays on this device only.', future: 'Choose a date that has come.'
        },
        ar: {
            birth: 'تاريخ الولادة', age: { one: 'اليوم الأول من عمره', other: 'اليوم {n} من عمره' },
            d1: 'الولادة: حمد الله، والتحنيك بتمرة، والدعاء بالبركة', d7: 'اليوم السابع: العقيقة والتسمية وحلق الرأس',
            d40: 'اليوم الأربعون: أكثر النفاس، فتغتسل وتصلي إن لم ينقطع الدم قبله', y2: 'حولان كاملان: تمام الرضاعة (البقرة: ٢٣٣)',
            done: 'مضى', today: 'اليوم', soon: { zero: 'اليوم', one: 'بعد يوم', two: 'بعد يومين', few: 'بعد {n} أيام', many: 'بعد {n} يومًا', other: 'بعد {n} يوم' },
            note: 'يُحسب يوم الولادة أول الأيام. ويبقى التاريخ على جهازك وحده.', future: 'اختر تاريخًا قد جاء.'
        },
        fr: {
            birth: 'Date de naissance', age: { one: '1er jour de vie', other: '{n}e jour de vie' },
            d1: 'La naissance : louer Allah, le tahnik avec une datte, et une invocation de bénédiction', d7: 'Septième jour : la ʿaqiqa, le nom, le rasage de la tête',
            d40: 'Quarantième jour : le plus long nifas ; ghousl et prière si le sang n’a pas cessé avant', y2: 'Deux années pleines : l’allaitement est complet (2:233)',
            done: 'passé', today: 'aujourd’hui', soon: { one: 'dans 1 jour', other: 'dans {n} jours' },
            note: 'Le jour de la naissance compte comme le premier jour. La date reste sur cet appareil.', future: 'Choisissez une date déjà venue.'
        }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #5e8a3c); }
        .big { font-size: 1.25rem; font-weight: 700; color: var(--c); }
        ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
        li { display: grid; grid-template-columns: auto 1fr; gap: 2px 10px; align-items: start; }
        li > .icon { grid-row: span 2; color: var(--bb-muted); margin-top: 2px; }
        li.on > .icon { color: var(--c); }
        li b { font-weight: 600; line-height: 1.6; }
        li small { color: var(--bb-muted); line-height: 1.6; }
    `];

    constructor() {
        super();
        let saved = null;
        try { saved = store.get(KEY, null); } catch { /* no storage */ }
        this.birthIso = saved || iso(utcDay());
    }

    set(v) {
        this.birthIso = v;
        try { store.set(KEY, v); } catch { /* no storage */ }
    }

    result() {
        const [y, m, d] = (this.birthIso || '').split('-').map(Number);
        if (!y || !m || !d) return '';
        const birth = Date.UTC(y, m - 1, d), today = utcDay().getTime();
        const day = Math.round((today - birth) / DAY) + 1;   // the birth is day 1
        if (day < 1) return html`<p class="note">${this.t('future')}</p>`;
        const fmt = new Intl.DateTimeFormat(this.locale(), { dateStyle: 'medium', timeZone: 'UTC' });
        // Two years: the same date two years on (2:233), not a count of days.
        const dateOf = s => s.key === 'y2' ? new Date(Date.UTC(y + 2, m - 1, d)) : new Date(birth + (s.day - 1) * DAY);
        return html`
            <div class="big">${this.tn('age', day)}</div>
            <ol>${STEPS.map(s => {
                const at = dateOf(s), left = Math.round((at - today) / DAY);
                const when = left < 0 ? this.t('done') : left === 0 ? this.t('today') : this.tn('soon', left);
                return html`<li class=${left <= 0 ? 'on' : ''}>${icon(left < 0 ? 'check_circle' : s.icon)}
                    <b>${this.t(s.key)}</b>
                    <small>${fmt.format(at)} · ${formatHijri(this.locale(CAL), at)} · ${when}</small></li>`;
            })}</ol>
            <p class="note">${this.t('note')}</p>`;
    }

    render() {
        return html`<div class="card panel">
            <label class="field"><span>${this.t('birth')}</span>
                <input type="date" max=${iso(utcDay())} .value=${this.birthIso} @input=${e => this.set(e.target.value)}></label>
            <div class="result card panel">${this.result()}</div>
        </div>`;
    }
}

customElements.get('haml-after') || customElements.define('haml-after', HamlAfter);
