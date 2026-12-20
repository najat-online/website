import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { DAY, CAL, hijri, formatHijri, utcDay } from '../lib/hijri.js';
import { store } from '../lib/store.js';

// <hayd-log>: a private log of bleeding, kept on this device only ("hayd.log" = [{ id, start, end|null, kind:
// 'hayd'|'nifas' }], dates as YYYY-MM-DD). It shows the day of the current bleeding with the usual limits (15 days
// for hayd with most scholars, 10 with the Hanafis; 40 for nifas), a short purity before a new bleeding, the usual
// cycle and the next expected start, and the days of each Ramadan (Hijri month 9, lib/hijri.js) that fell in a
// bleeding: the fasts to make up. The prayers of those days are not made up. Nothing leaves the device.
const KEY = 'hayd.log';
const iso = d => d.toISOString().slice(0, 10);
const ms = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const days = (a, b) => Math.round((ms(b) - ms(a)) / DAY);

export class HaydLog extends I18nElement {
    static properties = { list: { state: true }, startIso: { state: true }, kind: { state: true } };

    static strings = {
        en: {
            start: 'Bleeding began on', kind: 'Kind', hayd: 'Period (hayd)', nifas: 'After childbirth (nifas)', add: 'It began', stop: 'It stopped today', stopOn: 'It stopped on',
            now: { one: 'Day 1 of bleeding', other: 'Day {n} of bleeding' }, pure: { one: 'Pure for 1 day', other: 'Pure for {n} days' }, empty: 'Nothing logged yet.',
            over15: 'Beyond 15 days: for most scholars, the days after the 15th are istihada: do ghusl, then pray and fast (with the Hanafis, beyond 10). If your habit is known, it decides.',
            over40: 'Beyond 40 days: for most scholars the nifas has ended; do ghusl and pray, unless it is the time of your usual period.',
            short: 'Fewer than 15 days of purity since the last period: many scholars count this bleeding as istihada. Ask a scholar if it repeats.',
            cycle: 'Usual cycle', length: 'Usual length', next: 'Next expected', daysN: { one: '1 day', other: '{n} days' },
            fasts: 'Ramadan days to make up', fastsNone: 'No Ramadan days fell in a bleeding.', ramadan: 'Ramadan {y}',
            history: 'History', del: 'Delete', open: 'ongoing', privacy: 'Only on this device: nobody else can see it.', clear: 'Delete everything'
        },
        ar: {
            start: 'بدأ الدم في', kind: 'النوع', hayd: 'حيض', nifas: 'نفاس', add: 'بدأ', stop: 'انقطع اليوم', stopOn: 'انقطع في',
            now: { one: 'اليوم الأول من الدم', other: 'اليوم {n} من الدم' }, pure: { one: 'طاهرة منذ يوم', other: 'طاهرة منذ {n} يوم' }, empty: 'لم يُسجّل شيء بعد.',
            over15: 'جاوز خمسة عشر يومًا: ما بعد الخامس عشر استحاضة عند أكثر العلماء، فاغتسلي وصلّي وصومي (وعند الحنفية ما جاوز العشرة). وإن كانت لك عادة معروفة فهي المعتبرة.',
            over40: 'جاوز أربعين يومًا: انتهى النفاس عند أكثر العلماء، فاغتسلي وصلّي، إلا إن وافق وقت عادتك.',
            short: 'طهر أقل من خمسة عشر يومًا منذ الحيضة السابقة: يعدّ كثير من العلماء هذا الدم استحاضة. اسألي عالمًا إن تكرّر.',
            cycle: 'الدورة المعتادة', length: 'المدة المعتادة', next: 'الموعد المتوقع', daysN: { one: 'يوم', two: 'يومان', few: '{n} أيام', many: '{n} يومًا', other: '{n} يوم' },
            fasts: 'أيام رمضان التي تُقضى', fastsNone: 'لم يوافق الدم شيئًا من رمضان.', ramadan: 'رمضان {y}',
            history: 'السجل', del: 'حذف', open: 'مستمر', privacy: 'على هذا الجهاز وحده: لا يراه غيرك.', clear: 'احذف الكل'
        },
        fr: {
            start: 'Le sang a commencé le', kind: 'Type', hayd: 'Règles (hayd)', nifas: 'Après l’accouchement (nifas)', add: 'C’est commencé', stop: 'Arrêté aujourd’hui', stopOn: 'Arrêté le',
            now: { one: '1er jour de sang', other: '{n}e jour de sang' }, pure: { one: 'Pure depuis 1 jour', other: 'Pure depuis {n} jours' }, empty: 'Rien d’enregistré pour l’instant.',
            over15: 'Au-delà de 15 jours : pour la plupart des savants, les jours après le 15e sont une istihada : faites le ghousl, puis priez et jeûnez (au-delà de 10 chez les hanafites). Si votre habitude est connue, c’est elle qui compte.',
            over40: 'Au-delà de 40 jours : pour la plupart des savants le nifas est fini ; faites le ghousl et priez, sauf si c’est le moment de vos règles habituelles.',
            short: 'Moins de 15 jours de pureté depuis les dernières règles : beaucoup de savants comptent ce sang comme une istihada. Demandez à un savant si cela se répète.',
            cycle: 'Cycle habituel', length: 'Durée habituelle', next: 'Prochaines prévues', daysN: { one: '1 jour', other: '{n} jours' },
            fasts: 'Jours de Ramadan à rattraper', fastsNone: 'Aucun jour de Ramadan n’est tombé pendant un saignement.', ramadan: 'Ramadan {y}',
            history: 'Historique', del: 'Supprimer', open: 'en cours', privacy: 'Seulement sur cet appareil : personne d’autre ne le voit.', clear: 'Tout supprimer'
        }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #2b7182); }
        .big { font-size: 1.3rem; font-weight: 700; color: var(--c); }
        .warn { margin: 0; padding: 10px 12px; border-radius: 12px; line-height: 1.7; background: color-mix(in srgb, #c0392b 10%, transparent); }
        .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; }
        .stats div { display: grid; gap: 2px; padding: 10px; border-radius: 12px; background: var(--bb-surface-2, rgba(0,0,0,.04)); }
        .stats small { color: var(--bb-muted); }
        ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        li { display: flex; gap: 8px; align-items: center; justify-content: space-between; padding: 8px 10px; border-radius: 10px; background: var(--bb-surface-2, rgba(0,0,0,.04)); }
        li span { line-height: 1.6; }
        li small { color: var(--bb-muted); }
        h3 { font-size: 1rem; margin: 4px 0 0; }
        .row { display: flex; flex-wrap: wrap; gap: 8px; align-items: end; }
        .row .field { flex: 1; min-width: 150px; }
    `];

    constructor() {
        super();
        this.list = this.load();
        this.startIso = iso(utcDay());
        this.kind = 'hayd';
    }

    load() {
        try { const l = store.get(KEY, []); return Array.isArray(l) ? l : []; } catch { return []; }
    }

    save(list) {
        this.list = [...list].sort((a, b) => a.start.localeCompare(b.start));
        try { store.set(KEY, this.list); } catch { /* no storage */ }
    }

    get openEntry() { return this.list.find(x => !x.end); }

    add() {
        if (!this.startIso || this.openEntry) return;
        this.save([...this.list, { id: Date.now(), start: this.startIso, end: null, kind: this.kind }]);
    }

    stop(endIso) {
        const o = this.openEntry;
        if (!o || !endIso || endIso < o.start) return;
        this.save(this.list.map(x => x === o ? { ...x, end: endIso } : x));
    }

    remove(id) { this.save(this.list.filter(x => x.id !== id)); }

    /** The days of each Ramadan that fell in a bleeding, by Hijri year. */
    ramadanDays() {
        const today = iso(utcDay()), out = new Map();
        for (const x of this.list) {
            const end = x.end || today;
            for (let t = ms(x.start); t <= ms(end); t += DAY) {
                const h = hijri(new Date(t));
                if (h.m === 9) out.set(h.y, (out.get(h.y) || 0) + 1);
            }
        }
        return [...out.entries()].sort((a, b) => b[0] - a[0]);
    }

    stats() {
        const hayd = this.list.filter(x => x.kind === 'hayd');
        const closed = hayd.filter(x => x.end).slice(-6);
        const len = closed.length ? Math.round(closed.reduce((s, x) => s + days(x.start, x.end) + 1, 0) / closed.length) : null;
        const gaps = [];
        for (let i = 1; i < hayd.length; i++) gaps.push(days(hayd[i - 1].start, hayd[i].start));
        const recent = gaps.slice(-6).filter(g => g >= 15 && g <= 90);
        const cycle = recent.length ? Math.round(recent.reduce((s, g) => s + g, 0) / recent.length) : null;
        const last = hayd[hayd.length - 1];
        const next = cycle && last ? new Date(ms(last.start) + cycle * DAY) : null;
        return { len, cycle, next };
    }

    status() {
        const today = iso(utcDay()), o = this.openEntry;
        if (o) {
            const n = days(o.start, today) + 1;
            const prev = this.list.filter(x => x.end && x.end < o.start && x.kind === 'hayd').pop();
            const short = o.kind === 'hayd' && prev && days(prev.end, o.start) - 1 < 15;
            return html`<div class="big">${this.tn('now', n)} · ${this.t(o.kind)}</div>
                ${o.kind === 'hayd' && n > 15 ? html`<p class="warn">${this.t('over15')}</p>` : ''}
                ${o.kind === 'nifas' && n > 40 ? html`<p class="warn">${this.t('over40')}</p>` : ''}
                ${short ? html`<p class="warn">${this.t('short')}</p>` : ''}
                <div class="row">
                    <button class="btn" @click=${() => this.stop(today)}>${this.t('stop')}</button>
                    <label class="field"><span>${this.t('stopOn')}</span><input type="date" min=${o.start} max=${today} @change=${e => this.stop(e.target.value)}></label>
                </div>`;
        }
        const last = this.list.filter(x => x.end).pop();
        return html`
            ${last ? html`<div class="big">${this.tn('pure', days(last.end, today))}</div>` : html`<p class="note">${this.t('empty')}</p>`}
            <div class="row">
                <label class="field"><span>${this.t('start')}</span><input type="date" max=${today} .value=${this.startIso} @input=${e => { this.startIso = e.target.value; }}></label>
                <label class="field"><span>${this.t('kind')}</span><select @change=${e => { this.kind = e.target.value; }}>
                    <option value="hayd" ?selected=${this.kind === 'hayd'}>${this.t('hayd')}</option>
                    <option value="nifas" ?selected=${this.kind === 'nifas'}>${this.t('nifas')}</option></select></label>
                <button class="btn" @click=${() => this.add()}>${this.t('add')}</button>
            </div>`;
    }

    render() {
        const s = this.stats(), fmt = new Intl.DateTimeFormat(this.locale(), { dateStyle: 'medium', timeZone: 'UTC' });
        const rd = this.ramadanDays();
        return html`<div class="card panel">
            ${this.status()}
            ${s.len || s.cycle ? html`<div class="stats">
                ${s.cycle ? html`<div><small>${this.t('cycle')}</small><b>${this.tn('daysN', s.cycle)}</b></div>` : ''}
                ${s.len ? html`<div><small>${this.t('length')}</small><b>${this.tn('daysN', s.len)}</b></div>` : ''}
                ${s.next && !this.openEntry ? html`<div><small>${this.t('next')}</small><b>${fmt.format(s.next)}</b><small>${formatHijri(this.locale(CAL), s.next)}</small></div>` : ''}
            </div>` : ''}
            ${this.list.length ? html`
                <h3>${this.t('fasts')}</h3>
                ${rd.length ? html`<div class="chips">${rd.map(([y, n]) => html`<span class="chip">${this.t('ramadan', { y: this.digitsIn(String(y)) })}: ${this.tn('daysN', n)}</span>`)}</div>` : html`<p class="note">${this.t('fastsNone')}</p>`}
                <h3>${this.t('history')}</h3>
                <ul>${[...this.list].reverse().slice(0, 24).map(x => html`<li>
                    <span>${fmt.format(new Date(ms(x.start)))} → ${x.end ? fmt.format(new Date(ms(x.end))) : this.t('open')}
                        <small>· ${this.t(x.kind)}${x.end ? html` · ${this.tn('daysN', days(x.start, x.end) + 1)}` : ''}</small></span>
                    <button class="icon-btn" aria-label=${this.t('del')} @click=${() => this.remove(x.id)}>${icon('delete')}</button></li>`)}</ul>` : ''}
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('hayd-log') || customElements.define('hayd-log', HaydLog);
