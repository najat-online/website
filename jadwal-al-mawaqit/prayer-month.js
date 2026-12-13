import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { savedLocation, rememberLocation } from '../lib/geo.js';
import { METHODS, methodFor, prayerTimes, clock } from '../lib/praytimes.js';
import { nearestCity, cityLabel } from '../lib/cities.js';
import { CAL, DAY, hijri, utcDay, monthStart, monthLength, formatHijri } from '../lib/hijri.js';
import { BRAND } from '../lib/brand.js';

// <prayer-month>: the prayer times of a whole month for the place and settings of /mawaqit-as-salat/ ("bb.geo.loc",
// "bb.prayer.prefs"), by Gregorian or Hijri month; in Ramadan with the imsak (a precaution ten minutes before Fajr).
// Today is marked and Fridays stand out. «Print» opens the table alone in a new window, to print or save as PDF.
const COLS = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
const IMSAK_MIN = 10;

export class PrayerMonth extends I18nElement {
    static properties = { loc: { state: true }, cal: { state: true }, year: { state: true }, mon: { state: true } };

    static strings = {
        en: { greg: 'Gregorian month', hij: 'Hijri month', ramadan: 'Ramadan', prev: 'Previous month', next: 'Next month', print: 'Print or save as PDF', share: 'Share',
            Imsak: 'Imsak', Fajr: 'Fajr', Sunrise: 'Sunrise', Dhuhr: 'Dhuhr', Asr: 'ʿAsr', Maghrib: 'Maghrib', Isha: 'ʿIsha', day: 'Day',
            noPlace: 'Choose your city in the prayer times first: the timetable uses the same place and settings.', choose: 'Prayer times',
            imsakNote: 'Imsak: ten minutes before Fajr, a common precaution; eating and drinking are allowed until Fajr itself (2:187).',
            method: 'Method: {m}', where: '{p}', school: 'ʿAsr: Hanafi' },
        ar: { greg: 'شهر ميلادي', hij: 'شهر هجري', ramadan: 'رمضان', prev: 'الشهر السابق', next: 'الشهر التالي', print: 'اطبع أو احفظ PDF', share: 'شارك',
            Imsak: 'الإمساك', Fajr: 'الفجر', Sunrise: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء', day: 'اليوم',
            noPlace: 'اختر مدينتك في مواقيت الصلاة أولًا: يستعمل الجدول المكان والإعدادات نفسها.', choose: 'مواقيت الصلاة',
            imsakNote: 'الإمساك: قبل الفجر بعشر دقائق احتياطًا كما جرت العادة، ويجوز الأكل والشرب حتى طلوع الفجر نفسه (البقرة: ١٨٧).',
            method: 'طريقة الحساب: {m}', where: '{p}', school: 'العصر: حنفي' },
        fr: { greg: 'Mois grégorien', hij: 'Mois hégirien', ramadan: 'Ramadan', prev: 'Mois précédent', next: 'Mois suivant', print: 'Imprimer ou enregistrer en PDF', share: 'Partager',
            Imsak: 'Imsak', Fajr: 'Fajr', Sunrise: 'Lever', Dhuhr: 'Dhohr', Asr: 'ʿAsr', Maghrib: 'Maghrib', Isha: 'ʿIcha', day: 'Jour',
            noPlace: 'Choisis d’abord ta ville dans les heures de prière : le tableau utilise le même lieu et les mêmes réglages.', choose: 'Heures de prière',
            imsakNote: 'Imsak : dix minutes avant le Fajr, une précaution courante ; manger et boire restent permis jusqu’au Fajr lui-même (2:187).',
            method: 'Méthode : {m}', where: '{p}', school: 'ʿAsr : hanafite' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #2b6f8f); }
        .top { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; }
        .nav { display: flex; align-items: center; gap: 6px; }
        .nav b { min-width: 9em; text-align: center; }
        .nav button { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--bb-border); background: var(--bb-elevated); color: var(--bb-text); cursor: pointer; display: grid; place-items: center; }
        .wrap { overflow-x: auto; margin-inline: -16px; padding-inline: 16px; }
        table { border-collapse: collapse; width: 100%; font-size: .84rem; font-variant-numeric: tabular-nums; }
        th, td { padding: 6px 5px; text-align: center; white-space: nowrap; border-bottom: 1px solid var(--bb-border); }
        th { font-size: .74rem; color: var(--bb-muted); font-weight: 600; position: sticky; top: 0; background: var(--bb-elevated); }
        td.d { text-align: start; }
        td.d small { display: block; color: var(--bb-muted); font-size: .72rem; }
        tr.fri td { font-weight: 700; }
        tr.today td { background: color-mix(in srgb, var(--c) 14%, transparent); }
        td.imsak { color: var(--ct); }
        .meta { display: flex; flex-wrap: wrap; gap: 4px 12px; color: var(--bb-muted); font-size: .8rem; }
    `];

    constructor() {
        super();
        this.loc = savedLocation();
        const prefs = store.get('prayer.prefs', {});
        this.prefs = { method: -1, school: 0, ...prefs };
        const t = utcDay(), h = hijri(t);
        this.cal = h.m === 9 ? 'hij' : 'greg';
        [this.year, this.mon] = this.cal === 'hij' ? [h.y, h.m] : [t.getUTCFullYear(), t.getUTCMonth() + 1];
    }

    async connectedCallback() {
        super.connectedCallback();
        // The place needs its time zone and country (the prayer times page adds them; a shared link may not have them).
        if (this.loc && (!this.loc.zone || this.loc.country === undefined)) {
            const city = await nearestCity(this.loc.lat, this.loc.lng);
            const near = city && city.km < 150;
            this.loc = { ...this.loc, zone: near ? city.zone : Intl.DateTimeFormat().resolvedOptions().timeZone, country: city?.country || '',
                label: this.loc.label || (near ? cityLabel(city, this.lang) : '') };
            rememberLocation(this.loc);
        }
    }

    get method() { return this.prefs.method < 0 ? methodFor(this.loc.country) : this.prefs.method; }

    /** The month's days as UTC dates. */
    days() {
        if (this.cal === 'greg') {
            const n = new Date(Date.UTC(this.year, this.mon, 0)).getUTCDate();
            return Array.from({ length: n }, (_, i) => new Date(Date.UTC(this.year, this.mon - 1, i + 1)));
        }
        const s = monthStart(this.year, this.mon);
        return Array.from({ length: monthLength(this.year, this.mon) }, (_, i) => new Date(s.getTime() + i * DAY));
    }

    rows() {
        const zone = this.loc.zone, imsak = this.cal === 'hij' && this.mon === 9, today = utcDay().getTime();
        return this.days().map(d => {
            const at = prayerTimes({ y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }, this.loc.lat, this.loc.lng, this.method, this.prefs.school + 1);
            const times = COLS.map(c => clock(at[c], zone));
            if (imsak) times.unshift(clock(new Date(at.Fajr.getTime() - IMSAK_MIN * 60000), zone));
            return { d, times, fri: d.getUTCDay() === 5, today: d.getTime() === today };
        });
    }

    move(k) {
        let m = this.mon + k, y = this.year;
        if (m < 1) { m = 12; y--; } else if (m > 12) { m = 1; y++; }
        this.year = y; this.mon = m;
    }

    setCal(cal) {
        if (cal === this.cal) return;
        const t = this.days()[0], h = hijri(t);
        this.cal = cal;
        [this.year, this.mon] = cal === 'hij' ? [h.y, h.m] : [t.getUTCFullYear(), t.getUTCMonth() + 1];
    }

    ramadan() {
        const h = hijri(utcDay());
        this.cal = 'hij'; this.mon = 9; this.year = h.m > 9 ? h.y + 1 : h.y;   // this Ramadan, or the next one
    }

    title() {
        const first = this.days()[0];
        return this.cal === 'greg'
            ? new Intl.DateTimeFormat(this.locale('gregory'), { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(first)
            : formatHijri(this.locale(CAL), first, { month: 'long', year: 'numeric' });
    }

    dayCell(d) {
        const wd = new Intl.DateTimeFormat(this.locale(), { weekday: 'short', timeZone: 'UTC' }).format(d);
        const main = this.cal === 'greg' ? this.num(d.getUTCDate()) : this.num(hijri(d).d);
        const other = this.cal === 'greg' ? formatHijri(this.locale(CAL), d, { day: 'numeric', month: 'short' })
            : new Intl.DateTimeFormat(this.locale('gregory'), { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(d);
        return { wd, main, other };
    }

    head() { return [this.t('day'), ...(this.cal === 'hij' && this.mon === 9 ? ['Imsak'] : []), ...COLS].map((c, i) => (i ? this.t(c) : c)); }

    meta() {
        const m = METHODS[this.method]?.name || '';
        return [this.loc.label || `${this.loc.lat.toFixed(2)}, ${this.loc.lng.toFixed(2)}`, this.t('method', { m }), this.prefs.school ? this.t('school') : ''].filter(Boolean);
    }

    /** The table alone in a new window: the browser's print dialog prints it or saves it as a PDF. */
    print(rows) {
        const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
        const dir = document.documentElement.dir || 'rtl';
        const body = rows.map(r => { const c = this.dayCell(r.d); return `<tr class="${r.fri ? 'fri' : ''}"><td class="d">${esc(c.wd)} ${esc(c.main)} <small>${esc(c.other)}</small></td>${r.times.map(t => `<td>${esc(this.digitsIn(t))}</td>`).join('')}</tr>`; }).join('');
        const doc = `<!DOCTYPE html><html lang="${this.lang}" dir="${dir}"><head><meta charset="utf-8"><title>${esc(this.title())} · ${esc(BRAND[this.lang] || BRAND.en)}</title>
<style>body{font:12px/1.4 system-ui,'Segoe UI',Tahoma,sans-serif;margin:16px;color:#111}h1{font-size:18px;margin:0 0 4px}p{margin:0 0 10px;color:#555}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #bbb;padding:4px 6px;text-align:center}th{background:#eee}td.d{text-align:start}td small{color:#666}
tr.fri td{font-weight:700;background:#f4f4f4}@page{margin:12mm}</style></head><body>
<h1>${esc(this.title())}</h1><p>${this.meta().map(esc).join(' · ')}</p>
<table><thead><tr>${this.head().map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>
${this.cal === 'hij' && this.mon === 9 ? `<p style="margin-top:8px">${esc(this.t('imsakNote'))}</p>` : ''}
<p style="margin-top:8px">${esc(BRAND[this.lang] || BRAND.en)} · ${location.host}/jadwal-al-mawaqit/</p>
<script>onload=()=>setTimeout(()=>print(),300)<\/script></body></html>`;
        const w = open('', '_blank');
        if (!w) return;
        w.document.write(doc);
        w.document.close();
    }

    render() {
        if (!this.loc) return html`<div class="card panel"><p class="note">${this.t('noPlace')}</p>
            <a class="btn" style="justify-self:start" href="/mawaqit-as-salat/">${icon('schedule')}${this.t('choose')}</a></div>`;
        if (!this.loc.zone) return html`<div class="card panel"><p class="note">…</p></div>`;
        const rows = this.rows(), rtl = document.documentElement.dir === 'rtl';
        return html`<div class="card panel">
            <div class="top">
                <div class="seg" role="group">
                    <button aria-pressed=${this.cal === 'greg'} @click=${() => this.setCal('greg')}><span>${this.t('greg')}</span></button>
                    <button aria-pressed=${this.cal === 'hij'} @click=${() => this.setCal('hij')}><span>${this.t('hij')}</span></button>
                </div>
                <button class="btn ghost" @click=${() => this.ramadan()}>${icon('nightlight')}${this.t('ramadan')}</button>
            </div>
            <div class="nav" style="justify-content:center">
                <button @click=${() => this.move(-1)} aria-label=${this.t('prev')} title=${this.t('prev')}>${icon(rtl ? 'chevron_right' : 'chevron_left')}</button>
                <b>${this.title()}</b>
                <button @click=${() => this.move(1)} aria-label=${this.t('next')} title=${this.t('next')}>${icon(rtl ? 'chevron_left' : 'chevron_right')}</button>
            </div>
            <div class="meta">${this.meta().map(x => html`<span>${x}</span>`)}</div>
            <div class="wrap"><table>
                <thead><tr>${this.head().map(h => html`<th>${h}</th>`)}</tr></thead>
                <tbody>${rows.map((r, i) => {
                    const c = this.dayCell(r.d);
                    return html`<tr class="${r.fri ? 'fri' : ''} ${r.today ? 'today' : ''}">
                        <td class="d">${c.wd} ${c.main}<small>${c.other}</small></td>
                        ${r.times.map((t, k) => html`<td class=${k === 0 && r.times.length === 7 ? 'imsak' : ''}>${this.digitsIn(t)}</td>`)}
                    </tr>`;
                })}</tbody>
            </table></div>
            ${this.cal === 'hij' && this.mon === 9 ? html`<p class="note">${this.t('imsakNote')}</p>` : ''}
            <div class="row" style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn" @click=${() => this.print(rows)}>${icon('print')}${this.t('print')}</button>
            </div>
        </div>`;
    }
}

customElements.get('prayer-month') || customElements.define('prayer-month', PrayerMonth);
