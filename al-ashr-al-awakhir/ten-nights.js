import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store, logActivity } from '../lib/store.js';
import { t } from '../lib/guide.js';
import { hijri, fromHijri, formatHijri, CAL, DAY, utcDay } from '../lib/hijri.js';

// <ten-nights>: a planner for the last ten nights of Ramadan. Ten night chips (21 to 30, the odd ones marked),
// and for each night the same short list to tick. Tonight is the night before tomorrow's Hijri date, so during
// the day it is the night to come. Outside the ten, it says when the 21st night begins. Ticks are kept per Hijri
// year on the device: "bb.awakhir.<year>" = { night: [item ids] }.
const ITEMS = [
    { id: 'qiyam', text: t('Pray the night prayer, with the imam until he finishes', 'صلّ القيام، ومع الإمام حتى ينصرف', 'Priez la nuit, avec l’imam jusqu’à ce qu’il termine'),
      note: t('“Whoever prays with the imam until he leaves, it is written for him as a whole night of prayer” (Abu Dawud 1375).', '«مَنْ قَامَ مَعَ الْإِمَامِ حَتَّى يَنْصَرِفَ كُتِبَ لَهُ قِيَامُ لَيْلَةٍ» (أبو داود ١٣٧٥).', '« Qui prie avec l’imam jusqu’à ce qu’il parte, on lui inscrit une nuit entière de prière » (Abou Daoud 1375).') },
    { id: 'afw', text: t('Say often: Allahumma innaka ʿafuwwun tuhibbu al-ʿafwa faʿfu ʿanni', 'أكثِر من: اللهم إنك عفوّ تحب العفو فاعفُ عني', 'Dites souvent : Allahumma innaka ʿafuwwun tuhibbu al-ʿafwa faʿfu ʿanni'),
      note: t('What he taught ʿAʾisha to say if she knew which night it was (al-Tirmidhi 3513).', 'علّمها النبي ﷺ عائشة إن علمت أيّ ليلة هي (الترمذي ٣٥١٣).', 'Ce qu’il apprit à ʿAʾisha à dire si elle savait quelle nuit c’était (at-Tirmidhi 3513).') },
    { id: 'quran', text: t('Read a portion of the Quran', 'اقرأ وِردًا من القرآن', 'Lisez une portion du Coran') },
    { id: 'dhikr', text: t('Remembrance and istighfar', 'الذكر والاستغفار', 'Rappel et istighfar') },
    { id: 'dua', text: t('Make duʿa for yourself, your family and the Muslims', 'ادعُ لنفسك ولأهلك وللمسلمين', 'Faites des invocations pour vous, les vôtres et les musulmans') },
    { id: 'sadaqa', text: t('Give something in charity, even little', 'تصدّق ولو بالقليل', 'Donnez une aumône, même petite') },
    { id: 'family', text: t('Wake your family for the prayer', 'أيقظ أهلك للصلاة', 'Réveillez les vôtres pour la prière'),
      note: t('“He would stay up the night and wake his family” (Bukhari 2024).', '«أَحْيَا لَيْلَهُ، وَأَيْقَظَ أَهْلَهُ» (البخاري ٢٠٢٤).', '« Il veillait la nuit et réveillait sa famille » (Boukhari 2024).') }
];
const NIGHTS = [21, 22, 23, 24, 25, 26, 27, 28, 29, 30];

export class TenNights extends I18nElement {
    static properties = { night: { state: true }, ticks: { state: true } };

    static strings = {
        en: { night: 'Night {n}', odd: 'odd', tonight: 'Tonight', done: '{a} of {b}', all: 'Night complete — may Allah accept it.', reset: 'Clear this night',
            before: 'The last ten begin on the night of the 21st of Ramadan: at Maghrib on {date} ({hijri}), in {n} days.', past: 'This year’s ten nights are over: your ticks stay here until next Ramadan.',
            thirty: 'Only if the month has thirty days.', plan: 'Prepare now: the list will be here for each night.' },
        ar: { night: 'ليلة {n}', odd: 'وتر', tonight: 'الليلة', done: '{a} من {b}', all: 'أتممت هذه الليلة — تقبّل الله منك.', reset: 'امسح هذه الليلة',
            before: 'تبدأ العشر الأواخر ليلة الحادي والعشرين من رمضان: عند مغرب يوم {date} ({hijri})، بعد {n} يومًا.', past: 'انقضت عشر هذه السنة: تبقى علاماتك هنا إلى رمضان القادم.',
            thirty: 'إن كان الشهر ثلاثين يومًا.', plan: 'استعدّ من الآن: هذه القائمة تنتظرك كل ليلة.' },
        fr: { night: 'Nuit {n}', odd: 'impaire', tonight: 'Ce soir', done: '{a} sur {b}', all: 'Nuit accomplie — qu’Allah l’accepte.', reset: 'Effacer cette nuit',
            before: 'Les dix dernières commencent la nuit du 21 Ramadan : au Maghrib du {date} ({hijri}), dans {n} jours.', past: 'Les dix nuits de cette année sont passées : vos coches restent ici jusqu’au prochain Ramadan.',
            thirty: 'Seulement si le mois a trente jours.', plan: 'Préparez-vous : la liste vous attend pour chaque nuit.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #873c8c); }
        .nights { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
        .n { display: grid; justify-items: center; gap: 2px; padding: 8px 2px; border-radius: 14px; border: 1px solid var(--bb-border); background: var(--bb-surface);
            font: inherit; color: inherit; cursor: pointer; position: relative; }
        .n b { font-size: 1.15rem; font-variant-numeric: tabular-nums; }
        .n small { font-size: .7rem; color: var(--bb-muted); }
        .n.odd { background: color-mix(in srgb, var(--c) 10%, var(--bb-surface)); }
        .n[aria-pressed="true"] { border-color: var(--c); box-shadow: 0 0 0 2px color-mix(in srgb, var(--c) 30%, transparent); }
        .n.now::after { content: ''; position: absolute; top: 6px; inset-inline-end: 6px; width: 7px; height: 7px; border-radius: 50%; background: var(--c); }
        .n i { display: block; width: 70%; height: 3px; border-radius: 3px; background: var(--bb-surface-2); overflow: hidden; }
        .n i span { display: block; height: 100%; background: var(--c); }
        .items { display: grid; gap: 6px; }
        .it { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: start; padding: 10px 12px; border-radius: var(--bb-radius); background: var(--bb-surface); cursor: pointer; }
        .it input { width: 20px; height: 20px; margin-top: 2px; accent-color: var(--c); }
        .it b { font-weight: 600; line-height: 1.6; }
        .it small { display: block; color: var(--bb-muted); line-height: 1.6; margin-top: 2px; }
        .it.on b { text-decoration: line-through; text-decoration-color: color-mix(in srgb, var(--c) 60%, transparent); }
        .all { font-weight: 600; color: var(--ct); text-align: center; }
    `];

    constructor() {
        super();
        const h = hijri(utcDay());
        const tonight = hijri(new Date(utcDay().getTime() + DAY));
        this.inTen = tonight.m === 9 && tonight.d >= 21;
        this.tonight = this.inTen ? tonight.d : 0;
        // The Ramadan to plan for: this year's until the days after Eid, then next year's.
        this.justOver = h.m === 10 && h.d <= 3 || (h.m === 9 && !this.inTen && h.d >= 29);
        this.year = h.m > 10 || (h.m === 10 && !this.justOver) ? h.y + 1 : h.y;
        this.night = this.tonight || 21;
        this.ticks = store.get(`awakhir.${this.year}`, {});
    }

    toggle(id) {
        const cur = new Set(this.ticks[this.night] || []);
        cur.has(id) ? cur.delete(id) : cur.add(id);
        this.save({ ...this.ticks, [this.night]: [...cur] });
        if (cur.size === ITEMS.length) logActivity('awakhir', 1, { label: { en: 'A night of the last ten', ar: 'ليلة من العشر الأواخر', fr: 'Une nuit des dix dernières' } });
    }

    save(ticks) {
        this.ticks = ticks;
        store.set(`awakhir.${this.year}`, ticks);
    }

    banner() {
        if (this.inTen) return '';
        if (this.justOver) return html`<p class="note">${this.t('past')}</p>`;
        const today = utcDay();
        const eve = fromHijri(this.year, 9, 20);   // the 21st night begins at the Maghrib of the 20th
        return html`<p class="note">${this.t('before', {
            date: new Intl.DateTimeFormat(this.locale('gregory'), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(eve),
            hijri: formatHijri(this.locale(CAL), eve), n: this.num(Math.round((eve - today) / DAY)) })}</p><p class="note">${this.t('plan')}</p>`;
    }

    render() {
        const on = new Set(this.ticks[this.night] || []);
        return html`<div class="card panel">
            ${this.banner()}
            <div class="nights" role="group">
                ${NIGHTS.map(n => {
                    const k = (this.ticks[n] || []).length;
                    return html`<button class="n ${n % 2 ? 'odd' : ''} ${n === this.tonight ? 'now' : ''}" aria-pressed=${this.night === n} @click=${() => { this.night = n; }}
                        aria-label=${this.t('night', { n: this.num(n) })}>
                        <b>${this.num(n)}</b><small>${n === this.tonight ? this.t('tonight') : n % 2 ? this.t('odd') : ' '}</small>
                        <i><span style="width:${(k / ITEMS.length) * 100}%"></span></i></button>`;
                })}
            </div>
            <div class="line"><b>${this.t('night', { n: this.num(this.night) })}</b><span>${this.t('done', { a: this.num(on.size), b: this.num(ITEMS.length) })}</span></div>
            ${this.night === 30 ? html`<p class="note">${this.t('thirty')}</p>` : ''}
            <div class="items">${ITEMS.map(x => html`<label class="it ${on.has(x.id) ? 'on' : ''}">
                <input type="checkbox" .checked=${on.has(x.id)} @change=${() => this.toggle(x.id)}>
                <span><b>${pick(x.text, this.lang)}</b>${x.note ? html`<small>${pick(x.note, this.lang)}</small>` : ''}</span></label>`)}</div>
            ${on.size === ITEMS.length ? html`<p class="all">${this.t('all')}</p>` : ''}
            ${on.size ? html`<button class="btn ghost" @click=${() => this.save({ ...this.ticks, [this.night]: [] })}>${icon('restart_alt')}${this.t('reset')}</button>` : ''}
        </div>`;
    }
}

customElements.get('ten-nights') || customElements.define('ten-nights', TenNights);
