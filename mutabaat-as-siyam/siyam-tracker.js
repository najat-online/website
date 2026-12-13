import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { hijri, utcDay, monthStart, monthLength, formatHijri, neighbours, loadAround, CAL, DAY } from '../lib/hijri.js';

// <siyam-tracker>: the days of Ramadan to make up, and a Hijri month where each day fasted is ticked. The white
// days (13–15), Mondays and Thursdays, ʿArafa, Tasuʿa and ʿAshura, and Shawwal are marked. In Ramadan a tap marks
// a missed day, which is added to the days owed; elsewhere it marks a voluntary fast or a make-up day.
// Kept on the device: "bb.siyam.track" = { owed: n (entered by hand), days: { 'YYYY-MM-DD': 'v' | 'q' | 'm' } }.
const KEY = 'siyam.track';
const iso = d => d.toISOString().slice(0, 10);

export class SiyamTracker extends I18nElement {
    static properties = { track: { state: true }, hYear: { state: true }, hMonth: { state: true }, tapMode: { state: true } };

    static strings = {
        en: { pace: { one: '{d} days until Ramadan: make up one day every day.', other: '{d} days until Ramadan: one make-up day every {n} days is enough.' }, paceTight: 'Ramadan is near: make up every day you can.', ready: 'Plan for Ramadan', owedT: 'Days of Ramadan to make up', owed: 'Owed', made: 'Made up', left: 'Left', allMade: 'All made up. May Allah accept it.',
            v: 'Voluntary fast', q: 'Make-up day', mk: 'Missed in Ramadan', tapAs: 'A tap marks:', bid: 'White days', mt: 'Monday / Thursday', sp: 'Special day',
            month: 'This month', fasted: { one: '1 day fasted', other: '{n} days fasted' }, bidN: 'White days {a}/3', shawwal: 'Six of Shawwal {a}/6', missedN: { one: '1 day missed', other: '{n} days missed' },
            prev: 'Previous month', next: 'Next month', today: 'Today', hint: 'Tap a day you fasted. Future days cannot be marked.', reset: 'Clear this month' },
        ar: { pace: { one: 'بقي على رمضان {d} يومًا: اقضِ كل يوم.', two: 'بقي على رمضان {d} يومًا: يكفيك يوم قضاء كل يومين.', few: 'بقي على رمضان {d} يومًا: يكفيك يوم قضاء كل {n} أيام.', many: 'بقي على رمضان {d} يومًا: يكفيك يوم قضاء كل {n} يومًا.' }, paceTight: 'اقترب رمضان: اقضِ كل يوم تستطيعه.', ready: 'خطة الاستعداد لرمضان', owedT: 'أيام رمضان التي عليّ قضاؤها', owed: 'عليّ', made: 'قضيت', left: 'الباقي', allMade: 'قضيت ما عليك، تقبّل الله منك.',
            v: 'صيام تطوع', q: 'يوم قضاء', mk: 'أفطرته في رمضان', tapAs: 'اللمس يسجّل:', bid: 'الأيام البيض', mt: 'الاثنين والخميس', sp: 'يوم فاضل',
            month: 'هذا الشهر', fasted: { one: 'صمت يومًا', two: 'صمت يومين', few: 'صمت {n} أيام', many: 'صمت {n} يومًا' }, bidN: 'الأيام البيض {a}/٣', shawwal: 'ست من شوال {a}/٦', missedN: { one: 'أفطرت يومًا', two: 'أفطرت يومين', few: 'أفطرت {n} أيام', many: 'أفطرت {n} يومًا' },
            prev: 'الشهر السابق', next: 'الشهر التالي', today: 'اليوم', hint: 'المس اليوم الذي صمته. لا تُسجَّل الأيام القادمة.', reset: 'مسح هذا الشهر' },
        fr: { pace: { one: 'Encore {d} jours avant le Ramadan : rattrape un jour chaque jour.', other: 'Encore {d} jours avant le Ramadan : un jour de rattrapage tous les {n} jours suffit.' }, paceTight: 'Le Ramadan approche : rattrape chaque jour possible.', ready: 'Se préparer au Ramadan', owedT: 'Jours de Ramadan à rattraper', owed: 'Dus', made: 'Rattrapés', left: 'Restants', allMade: 'Tout est rattrapé. Qu’Allah l’accepte.',
            v: 'Jeûne surérogatoire', q: 'Jour de rattrapage', mk: 'Manqué au Ramadan', tapAs: 'Un appui marque :', bid: 'Jours blancs', mt: 'Lundi / jeudi', sp: 'Jour particulier',
            month: 'Ce mois', fasted: { one: '1 jour jeûné', other: '{n} jours jeûnés' }, bidN: 'Jours blancs {a}/3', shawwal: 'Six de Chawwal {a}/6', missedN: { one: '1 jour manqué', other: '{n} jours manqués' },
            prev: 'Mois précédent', next: 'Mois suivant', today: 'Aujourd’hui', hint: 'Appuie sur un jour jeûné. Les jours à venir ne se marquent pas.', reset: 'Effacer ce mois' }
    };

    static styles = [base, kit, css`
        :host { display: block; --c: var(--app-color, #3f6f8f); }
        .stepper { display: flex; align-items: center; justify-content: center; gap: 10px; }
        .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .head .nav { font-size: 1.4rem; min-width: 44px; }
        .head b { font-size: 1.05rem; text-align: center; flex: 1; }
        .grid { max-width: 440px; width: 100%; margin: 0 auto; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
        .wd { text-align: center; font-size: .72rem; color: var(--bb-muted); padding-bottom: 2px; }
        .day { aspect-ratio: 1; border-radius: 10px; border: 1.5px solid transparent; background: var(--bb-surface-2); color: inherit;
            display: grid; place-items: center; align-content: center; gap: 0; font: inherit; cursor: pointer; padding: 0; position: relative; }
        .day b { font-size: .95rem; line-height: 1.1; }
        .day small { font-size: .62rem; color: var(--bb-muted); }
        .day:disabled { opacity: .45; cursor: default; }
        .day.bid { border-color: #c9a227; }
        .day.mt { border-color: color-mix(in srgb, var(--c) 55%, transparent); border-style: dashed; }
        .day.sp { border-color: #b5484f; }
        .day.today { outline: 2px solid var(--bb-text); outline-offset: 1px; }
        .day.v { background: var(--c); color: #fff; }
        .day.q { background: #2f8a5a; color: #fff; }
        .day.m { background: #9a4a4a; color: #fff; }
        .day.v small, .day.q small, .day.m small { color: rgba(255, 255, 255, .85); }
        .legend { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: .8rem; color: var(--bb-muted); }
        .legend span { display: inline-flex; align-items: center; gap: 6px; }
        .legend i { width: 14px; height: 14px; border-radius: 4px; display: inline-block; border: 1.5px solid transparent; background: var(--bb-surface-2); }
    `];

    constructor() {
        super();
        this.track = { owed: 0, days: {}, ...store.get(KEY, {}) };
        const h = hijri(utcDay());
        this.hYear = h.y; this.hMonth = h.m;
        this.tapMode = 'v';
        loadAround(h.y, h.m).then(() => this.requestUpdate());
    }

    save(d) { this.track = d; store.set(KEY, d); }

    /** Before Ramadan: how often to fast a make-up day so that every day owed is made up in time. */
    paceLine(left) {
        const today = utcDay(), h = hijri(today);
        if (h.m === 9) return '';
        const start = monthStart(h.m < 9 ? h.y : h.y + 1, 9), d = Math.round((start - today) / DAY), every = Math.floor(d / left);
        return html`<p class="note">${every >= 1 ? this.tn('pace', every, { d: this.num(d), n: this.num(every) }) : this.t('paceTight')}
            <a href="/al-istidad-li-ramadan/" style="color:var(--ct);font-weight:600">${this.t('ready')}</a></p>`;
    }

    get counts() {
        const v = Object.values(this.track.days);
        const missed = v.filter(x => x === 'm').length, made = v.filter(x => x === 'q').length;
        const owed = Math.max(0, (this.track.owed || 0) + missed);
        return { owed, made, left: Math.max(0, owed - made), missed };
    }

    setOwed(n) { this.save({ ...this.track, owed: Math.max(0, n) }); }

    tap(key, ramadan) {
        const days = { ...this.track.days };
        const mark = ramadan ? 'm' : this.tapMode;
        if (days[key] === mark) delete days[key]; else days[key] = mark;
        this.save({ ...this.track, days });
    }

    shift(k) {
        const [p, n] = neighbours(this.hYear, this.hMonth);
        [this.hYear, this.hMonth] = k < 0 ? p : n;
        loadAround(this.hYear, this.hMonth).then(() => this.requestUpdate());
    }

    clearMonth(keys) {
        const days = { ...this.track.days };
        keys.forEach(k => delete days[k]);
        this.save({ ...this.track, days });
    }

    special(m, d) { return (m === 1 && (d === 9 || d === 10)) || (m === 12 && d === 9); }

    render() {
        const c = this.counts, today = utcDay().getTime();
        const start = monthStart(this.hYear, this.hMonth), len = monthLength(this.hYear, this.hMonth), ramadan = this.hMonth === 9;
        const loc = this.locale(CAL), greg = new Intl.DateTimeFormat(this.locale(), { day: 'numeric', timeZone: 'UTC' });
        const wdFmt = new Intl.DateTimeFormat(this.locale(), { weekday: 'narrow', timeZone: 'UTC' });
        const days = Array.from({ length: len }, (_, i) => new Date(start.getTime() + i * DAY));
        const keys = days.map(iso), marks = keys.map(k => this.track.days[k]);
        const fasted = marks.filter(x => x === 'v' || x === 'q').length;
        const bidDone = [12, 13, 14].filter(i => marks[i] === 'v' || marks[i] === 'q').length;
        const offset = start.getUTCDay();
        const pct = c.owed ? Math.round(100 * Math.min(c.made, c.owed) / c.owed) : 0;
        const rtl = this.uiDir === 'rtl';
        return html`
            <div class="card panel">
                <b>${this.t('owedT')}</b>
                <div class="stepper">
                    <button class="btn ghost" aria-label="−" @click=${() => this.setOwed((this.track.owed || 0) - 1)}>−</button>
                    <div class="stats" style="flex:1">
                        <div><b>${this.num(c.owed)}</b><small>${this.t('owed')}</small></div>
                        <div><b>${this.num(c.made)}</b><small>${this.t('made')}</small></div>
                        <div><b>${this.num(c.left)}</b><small>${this.t('left')}</small></div>
                    </div>
                    <button class="btn ghost" aria-label="+" @click=${() => this.setOwed((this.track.owed || 0) + 1)}>+</button>
                </div>
                ${c.owed ? html`<div class="bar"><i style="width:${pct}%"></i></div>` : ''}
                ${c.owed && !c.left ? html`<p class="note">${this.t('allMade')}</p>` : ''}
                ${c.left ? this.paceLine(c.left) : ''}
            </div>
            <div class="card panel">
                <div class="head">
                    <button class="btn ghost nav" aria-label=${this.t('prev')} @click=${() => this.shift(-1)}>${rtl ? '›' : '‹'}</button>
                    <b>${formatHijri(loc, new Date(start.getTime() + 14 * DAY), { month: 'long', year: 'numeric' })}</b>
                    <button class="btn ghost nav" aria-label=${this.t('next')} @click=${() => this.shift(1)}>${rtl ? '‹' : '›'}</button>
                </div>
                ${ramadan ? html`<p class="note">${this.t('tapAs')} ${this.t('mk')}</p>` : html`
                    <div class="seg" role="group">
                        ${['v', 'q'].map(x => html`<button aria-pressed=${this.tapMode === x} @click=${() => (this.tapMode = x)}><span>${this.t(x)}</span></button>`)}
                    </div>`}
                <div class="grid">
                    ${Array.from({ length: 7 }, (_, i) => html`<span class="wd">${wdFmt.format(new Date(Date.UTC(2023, 0, 1 + i)))}</span>`)}
                    ${Array.from({ length: offset }, () => html`<span></span>`)}
                    ${days.map((d, i) => {
                        const wd = d.getUTCDay(), hd = i + 1, mk = marks[i];
                        const cls = [
                            !ramadan && hd >= 13 && hd <= 15 ? 'bid' : '',
                            !ramadan && (wd === 1 || wd === 4) ? 'mt' : '',
                            this.special(this.hMonth, hd) ? 'sp' : '',
                            d.getTime() === today ? 'today' : '', mk || ''
                        ].join(' ');
                        return html`<button class="day ${cls}" ?disabled=${d.getTime() > today} aria-pressed=${!!mk}
                            @click=${() => this.tap(keys[i], ramadan)}><b>${this.num(hd)}</b><small>${this.digitsIn(greg.format(d))}</small></button>`;
                    })}
                </div>
                <div class="legend">
                    ${ramadan ? html`<span><i style="background:#9a4a4a"></i>${this.t('mk')}</span>` : html`
                        <span><i style="background:var(--c)"></i>${this.t('v')}</span>
                        <span><i style="background:#2f8a5a"></i>${this.t('q')}</span>
                        <span><i style="border-color:#c9a227"></i>${this.t('bid')}</span>
                        <span><i style="border-color:var(--c);border-style:dashed"></i>${this.t('mt')}</span>
                        ${this.hMonth === 1 || this.hMonth === 12 ? html`<span><i style="border-color:#b5484f"></i>${this.t('sp')}</span>` : ''}`}
                </div>
                <div class="chips">
                    ${ramadan ? html`<span class="chip">${this.tn('missedN', marks.filter(x => x === 'm').length)}</span>` : html`
                        <span class="chip">${this.tn('fasted', fasted)}</span>
                        <span class="chip">${this.t('bidN', { a: this.num(bidDone) })}</span>
                        ${this.hMonth === 10 ? html`<span class="chip">${this.t('shawwal', { a: this.num(Math.min(6, marks.filter(x => x === 'v').length)) })}</span>` : ''}`}
                </div>
                <div class="head">
                    <p class="note">${this.t('hint')}</p>
                    ${marks.some(Boolean) ? html`<button class="btn ghost" @click=${() => this.clearMonth(keys)}>${this.t('reset')}</button>` : ''}
                </div>
            </div>`;
    }
}

customElements.get('siyam-tracker') || customElements.define('siyam-tracker', SiyamTracker);
