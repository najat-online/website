import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store, dayKey } from '../lib/store.js';
import { prayerHours } from '../lib/salat-now.js';
import { savedLocation } from '../lib/geo.js';
import { methodFor, prayerTimes } from '../lib/praytimes.js';

// <day-plan>: the day in blocks between the prayers (today's times from /mawaqit-as-salat/, or usual hours), two or
// three tasks in each, the block of this moment marked with the time left, and a word on what fits each block.
// What was not done yesterday comes back today. "bb.day.plan" = { day, blocks: { fajr: [{ id, t, done }], … } }.
const KEY = 'day.plan';

/** Today's prayer hours: those the prayer times page cached today, else worked out for the saved city, else usual hours. */
function todayHours(now) {
    const p = prayerHours(now), loc = savedLocation();
    if (p.known || !Number.isFinite(loc?.lat)) return p;
    const prefs = store.get('prayer.prefs', {}), method = (prefs.method ?? -1) < 0 ? methodFor(loc.country || '') : prefs.method;
    const at = prayerTimes({ y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() }, loc.lat, loc.lng, method, (prefs.school || 0) + 1);
    const h = d => d.getHours() + d.getMinutes() / 60;
    return { known: true, fajr: h(at.Fajr), sunrise: h(at.Sunrise), dhuhr: h(at.Dhuhr), asr: h(at.Asr), maghrib: h(at.Maghrib), isha: h(at.Isha) };
}
const t3 = (en, ar, fr) => ({ en, ar, fr });
const BLOCKS = [
    { id: 'fajr', icon: 'wb_twilight', from: 'fajr', to: 'sunrise', title: t3('After Fajr', 'بعد الفجر', 'Après le Fajr'),
        tip: t3('The morning adhkar and some Quran: “O Allah, bless my nation in its early mornings” (al-Tirmidhi 1212).', 'أذكار الصباح وشيء من القرآن: «اللَّهُمَّ بَارِكْ لِأُمَّتِي فِي بُكُورِهَا» (الترمذي ١٢١٢).', 'Les adhkar du matin et un peu de Coran : « Ô Allah, bénis ma communauté dans ses premières heures » (at-Tirmidhi 1212).'), href: '/adhkar-as-sabah/' },
    { id: 'morning', icon: 'light_mode', from: 'sunrise', to: 'dhuhr', title: t3('Morning to Dhuhr', 'الضحى إلى الظهر', 'Du matin au Dhohr'),
        tip: t3('The hardest work while the mind is fresh; two rakʿas of Duha.', 'أصعب الأعمال والذهن صافٍ، وركعتا الضحى.', 'Le travail le plus dur quand l’esprit est frais ; deux rakʿas de Douha.'), href: '/salat-ad-duha/' },
    { id: 'dhuhr', icon: 'sunny', from: 'dhuhr', to: 'asr', title: t3('Dhuhr to ʿAsr', 'الظهر إلى العصر', 'Du Dhohr au ʿAsr'),
        tip: t3('The Sunnah before and after Dhuhr; a short rest after it.', 'سنة الظهر القبلية والبعدية، وراحة قصيرة بعدها.', 'La Sunna avant et après le Dhohr ; un court repos ensuite.'), href: '/as-sunan-ar-rawatib/' },
    { id: 'asr', icon: 'partly_cloudy_day', from: 'asr', to: 'maghrib', title: t3('ʿAsr to Maghrib', 'العصر إلى المغرب', 'Du ʿAsr au Maghrib'),
        tip: t3('The evening adhkar; errands, sport, the people you visit.', 'أذكار المساء، والحاجات والرياضة والزيارات.', 'Les adhkar du soir ; les courses, le sport, les visites.'), href: '/adhkar-al-masa/' },
    { id: 'maghrib', icon: 'nightlight', from: 'maghrib', to: 'isha', title: t3('Maghrib to ʿIsha', 'المغرب إلى العشاء', 'Du Maghrib à l’ʿIcha'),
        tip: t3('Family time, the meal, learning together.', 'وقت الأهل والطعام والتعلّم معًا.', 'Le temps de la famille, le repas, apprendre ensemble.'), href: '/tarbiyat-al-abna/' },
    { id: 'isha', icon: 'bedtime', from: 'isha', to: null, title: t3('After ʿIsha', 'بعد العشاء', 'Après l’ʿIcha'),
        tip: t3('Witr, the adhkar of sleep, and sleep early: the Prophet ﷺ disliked talking after ʿIsha (Bukhari 568).', 'الوتر وأذكار النوم والنوم مبكرًا: كان ﷺ يكره الحديث بعد العشاء (البخاري ٥٦٨).', 'Le witr, les adhkar du sommeil, et dormir tôt : le Prophète ﷺ n’aimait pas parler après l’ʿIcha (Boukhari 568).'), href: '/rafiq-an-nawm/' }
];

export class DayPlan extends I18nElement {
    static properties = { plan: { state: true }, now: { state: true }, drafts: { state: true } };

    static strings = {
        en: { add: 'Add', task: 'A task…', now: 'Now', left: '{t} left', estimated: 'Usual hours: choose your city in the prayer times for today’s times.', times: 'Prayer times',
            carried: 'From yesterday', clear: 'Clear the done tasks', del: 'Delete', count: '{a}/{b}', go: 'Open', privacy: 'Your plan stays on this device.' },
        ar: { add: 'أضف', task: 'مهمة…', now: 'الآن', left: 'بقي {t}', estimated: 'أوقات تقريبية: اختر مدينتك في مواقيت الصلاة لأوقات اليوم.', times: 'مواقيت الصلاة',
            carried: 'من الأمس', clear: 'احذف المهام المنجزة', del: 'احذف', count: '{a}/{b}', go: 'افتح', privacy: 'خطتك على هذا الجهاز فقط.' },
        fr: { add: 'Ajouter', task: 'Une tâche…', now: 'Maintenant', left: 'encore {t}', estimated: 'Heures habituelles : choisis ta ville dans les heures de prière pour celles du jour.', times: 'Heures de prière',
            carried: 'D’hier', clear: 'Effacer les tâches faites', del: 'Supprimer', count: '{a}/{b}', go: 'Ouvrir', privacy: 'Ton plan reste sur cet appareil.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #4a7a3d); }
        .blocks { display: grid; gap: 8px; }
        .b { border-radius: 12px; background: var(--bb-surface-2); padding: 10px 12px; display: grid; gap: 8px; }
        .b.now { background: color-mix(in srgb, var(--c) 14%, var(--bb-surface-2)); outline: 2px solid var(--c); }
        .b.past { opacity: .75; }
        .h { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 8px; align-items: center; }
        .h .icon { color: var(--ct); }
        .h small { color: var(--bb-muted); font-size: .8rem; white-space: nowrap; }
        .h .tag { font-size: .75rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: var(--c); color: #fff; white-space: nowrap; }
        .tip { margin: 0; font-size: .82rem; color: var(--bb-muted); line-height: 1.7; }
        .tip a { color: var(--ct); }
        ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
        li { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 8px; align-items: center; padding: 4px 6px; border-radius: 8px; background: var(--bb-elevated); }
        li input { width: 20px; height: 20px; }
        li.done span { text-decoration: line-through; color: var(--bb-muted); }
        li span { overflow-wrap: anywhere; line-height: 1.6; }
        li small { display: block; font-size: .7rem; color: var(--ct); }
        .x { width: 32px; height: 32px; border: 0; background: none; color: var(--bb-muted); cursor: pointer; border-radius: 50%; display: grid; place-items: center; }
        form { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px; }
        form input { min-height: 38px; }
        form button { min-height: 38px; }
    `];

    constructor() {
        super();
        this.now = new Date(); this.drafts = {};
        this.plan = this.load();
    }

    connectedCallback() { super.connectedCallback(); this._tick = setInterval(() => { this.now = new Date(); if (this.plan.day !== dayKey()) this.plan = this.load(); }, 60000); }
    disconnectedCallback() { clearInterval(this._tick); super.disconnectedCallback(); }

    /** Today's plan; on a new day, yesterday's unfinished tasks come back in their blocks. */
    load() {
        const p = store.get(KEY, null), today = dayKey();
        if (p?.day === today) return p;
        const blocks = {};
        for (const b of BLOCKS) blocks[b.id] = (p?.blocks?.[b.id] || []).filter(x => !x.done).map(x => ({ ...x, carried: true }));
        const fresh = { day: today, blocks };
        store.set(KEY, fresh);
        return fresh;
    }

    save(blocks) { this.plan = { ...this.plan, blocks }; store.set(KEY, this.plan); }

    add(e, id) {
        e.preventDefault();
        const t = (this.drafts[id] || '').trim();
        if (!t) return;
        this.save({ ...this.plan.blocks, [id]: [...(this.plan.blocks[id] || []), { id: Date.now().toString(36), t, done: false }] });
        this.drafts = { ...this.drafts, [id]: '' };
    }

    patch(id, tid, f) { this.save({ ...this.plan.blocks, [id]: f(this.plan.blocks[id] || []) }); }

    clock(h) {
        const m = Math.round(((h % 24) + 24) % 24 * 60);
        return this.digitsIn(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`);
    }

    dur(h) {
        const m = Math.max(1, Math.round(h * 60));
        return this.digitsIn(m >= 60 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}` : `0:${String(m).padStart(2, '0')}`);
    }

    render() {
        const p = todayHours(this.now), hour = this.now.getHours() + this.now.getMinutes() / 60;
        const end = b => (b.to ? p[b.to] : 24);
        // Before Fajr the night still belongs to «after ʿIsha».
        const nowId = hour < p.fajr ? 'isha' : BLOCKS.find(b => hour >= p[b.from] && hour < end(b))?.id;
        const allTasks = BLOCKS.flatMap(b => this.plan.blocks[b.id] || []);
        return html`<div class="card panel">
            ${p.known ? '' : html`<p class="note">${icon('info')} ${this.t('estimated')} <a href="/mawaqit-as-salat/">${this.t('times')}</a></p>`}
            <div class="blocks">${BLOCKS.map(b => {
                const tasks = this.plan.blocks[b.id] || [], isNow = b.id === nowId, past = !isNow && hour >= end(b) && hour >= p.fajr;
                const left = isNow ? (hour < p.fajr ? p.fajr - hour : b.id === 'isha' ? 24 - hour + p.fajr : end(b) - hour) : 0;
                return html`<section class="b ${isNow ? 'now' : ''} ${past ? 'past' : ''}">
                    <div class="h">${icon(b.icon)}<b>${pick(b.title, this.lang)}</b>
                        ${isNow ? html`<span class="tag">${this.t('now')} · ${this.t('left', { t: this.dur(left) })}</span>`
                            : html`<small>${this.clock(p[b.from])}${b.to ? ` – ${this.clock(p[b.to])}` : ''}${tasks.length ? ` · ${this.t('count', { a: this.num(tasks.filter(x => x.done).length), b: this.num(tasks.length) })}` : ''}</small>`}</div>
                    ${tasks.length ? html`<ul>${tasks.map(x => html`<li class=${x.done ? 'done' : ''}>
                        <input type="checkbox" .checked=${x.done} @change=${() => this.patch(b.id, x.id, l => l.map(y => (y.id === x.id ? { ...y, done: !y.done } : y)))} aria-label=${x.t}>
                        <span>${x.t}${x.carried && !x.done ? html`<small>${this.t('carried')}</small>` : ''}</span>
                        <button class="x" @click=${() => this.patch(b.id, x.id, l => l.filter(y => y.id !== x.id))} aria-label=${this.t('del')} title=${this.t('del')}>${icon('close')}</button>
                    </li>`)}</ul>` : ''}
                    ${isNow || !past ? html`<form @submit=${e => this.add(e, b.id)}>
                        <input .value=${this.drafts[b.id] || ''} placeholder=${this.t('task')} @input=${e => { this.drafts = { ...this.drafts, [b.id]: e.target.value }; }}>
                        <button class="btn ghost">${this.t('add')}</button>
                    </form>` : ''}
                    ${isNow || !tasks.length ? html`<p class="tip">${pick(b.tip, this.lang)} <a href=${b.href}>${this.t('go')} ›</a></p>` : ''}
                </section>`;
            })}</div>
            ${allTasks.some(x => x.done) ? html`<button class="btn ghost" style="justify-self:start" @click=${() => this.save(Object.fromEntries(BLOCKS.map(b => [b.id, (this.plan.blocks[b.id] || []).filter(x => !x.done)])))}>${icon('done_all')}${this.t('clear')}</button>` : ''}
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('day-plan') || customElements.define('day-plan', DayPlan);
