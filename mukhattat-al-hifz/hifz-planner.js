import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { utcDay } from '../lib/hijri.js';

// <hifz-planner>: a memorisation plan. Choose what to memorise (pages of the Madina mushaf, 15 lines a page), how
// many lines a session and how many days a week: it gives the finish date, then each day's three parts — the new
// portion, the recent review (the last five portions) and the far review (everything memorised, once a week) —
// and keeps the pages memorised. Stored on the device only: "bb.hifzplan".
const KEY = 'hifzplan';
const SCOPES = { all: 604, amma: 23, tabarak: 43, baqara: 48, custom: 0 };
const LINES = [3, 5, 7, 10, 15, 30];
const blank = { scope: 'amma', custom: 20, lines: 5, perWeek: 5, done: 0 };

export class HifzPlanner extends I18nElement {
    static properties = { planData: { state: true } };

    static strings = {
        en: { what: 'What to memorise', all: 'The whole Quran', amma: 'Juz ʿAmma', tabarak: 'Juz Tabarak and ʿAmma', baqara: 'Surat al-Baqara', custom: 'A number of pages', pages: 'Pages',
            lines: 'Each session', perWeek: 'Days a week', lineN: { one: '1 line', other: '{n} lines' }, dayN: { one: '1 day', other: '{n} days' },
            finish: 'You finish around', remain: { one: '1 page left', other: '{n} pages left' }, done: 'Pages memorised', today: 'Each session',
            newPart: 'New', recent: 'Recent review', far: 'Far review', pageN: { one: '1 page', other: '{n} pages' }, none: '—', linesWord: 'lines', pagesWord: 'pages',
            finished: 'Memorised, al-hamdu lillah. Keep the far review every day.', reset: 'Start over', privacy: 'Stays on this device only.',
            how: 'Recent review: your last five portions, before the new one. Far review: all you have memorised, spread over a week.' },
        ar: { what: 'ماذا تحفظ', all: 'القرآن كاملًا', amma: 'جزء عمّ', tabarak: 'جزءا تبارك وعمّ', baqara: 'سورة البقرة', custom: 'عدد من الصفحات', pages: 'الصفحات',
            lines: 'في كل جلسة', perWeek: 'أيام في الأسبوع', lineN: { one: 'سطر واحد', two: 'سطران', few: '{n} أسطر', many: '{n} سطرًا' }, dayN: { one: 'يوم واحد', two: 'يومان', few: '{n} أيام', many: '{n} يومًا' },
            finish: 'تختم الحفظ نحو', remain: { one: 'بقيت صفحة', two: 'بقيت صفحتان', few: 'بقيت {n} صفحات', many: 'بقيت {n} صفحة' }, done: 'الصفحات المحفوظة', today: 'في كل جلسة',
            newPart: 'جديد', recent: 'مراجعة قريبة', far: 'مراجعة بعيدة', pageN: { one: 'صفحة', two: 'صفحتان', few: '{n} صفحات', many: '{n} صفحة' }, none: '—', linesWord: 'أسطر', pagesWord: 'صفحات',
            finished: 'تمّ الحفظ، الحمد لله. حافظ على المراجعة البعيدة كل يوم.', reset: 'ابدأ من جديد', privacy: 'يبقى على هذا الجهاز فقط.',
            how: 'المراجعة القريبة: آخر خمسة مقاطع حفظتها، قبل الجديد. والمراجعة البعيدة: كل ما حفظت، موزّعًا على أسبوع.' },
        fr: { what: 'Quoi mémoriser', all: 'Le Coran entier', amma: 'Juz ʿAmma', tabarak: 'Juz Tabarak et ʿAmma', baqara: 'Sourate al-Baqara', custom: 'Un nombre de pages', pages: 'Pages',
            lines: 'Par séance', perWeek: 'Jours par semaine', lineN: { one: '1 ligne', other: '{n} lignes' }, dayN: { one: '1 jour', other: '{n} jours' },
            finish: 'Tu finis vers le', remain: { one: '1 page restante', other: '{n} pages restantes' }, done: 'Pages mémorisées', today: 'À chaque séance',
            newPart: 'Nouveau', recent: 'Révision proche', far: 'Révision lointaine', pageN: { one: '1 page', other: '{n} pages' }, none: '—', linesWord: 'lignes', pagesWord: 'pages',
            finished: 'Mémorisé, al-hamdou lillah. Garde la révision lointaine chaque jour.', reset: 'Recommencer', privacy: 'Reste sur cet appareil uniquement.',
            how: 'Révision proche : tes cinq dernières portions, avant la nouvelle. Révision lointaine : tout ce que tu as mémorisé, réparti sur une semaine.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #36915c); }
        .stepper { display: flex; align-items: center; gap: 10px; }
        .stepper .btn { min-width: 44px; padding-inline: 0; font-size: 1.2rem; }
        .stepper b { flex: 1; text-align: center; font-size: 1.4rem; font-variant-numeric: tabular-nums; }
    `];

    constructor() {
        super();
        this.planData = { ...blank, ...store.get(KEY, {}) };
    }

    save(patch) {
        this.planData = { ...this.planData, ...patch };
        store.set(KEY, this.planData);
    }

    get total() { const p = this.planData; return p.scope === 'custom' ? Math.max(1, Math.min(604, Number(p.custom) || 1)) : SCOPES[p.scope]; }

    render() {
        const p = this.planData, total = this.total;
        const done = Math.min(total, Math.max(0, p.done));
        const remainLines = (total - done) * 15;
        const sessions = Math.ceil(remainLines / p.lines);
        const days = Math.ceil(sessions * 7 / p.perWeek);
        const finish = new Date(utcDay().getTime() + days * 86400000);
        const recent = Math.min(done, Math.round(5 * p.lines / 15 * 10) / 10);
        const far = done ? Math.ceil(done / 7) : 0;
        const fmt = new Intl.DateTimeFormat(this.locale(), { dateStyle: 'long', timeZone: 'UTC' });
        return html`<div class="card panel">
            <div class="pair">
                <label class="field"><span>${this.t('what')}</span>
                    <select @change=${e => this.save({ scope: e.target.value })}>
                        ${Object.keys(SCOPES).map(k => html`<option value=${k} ?selected=${p.scope === k}>${this.t(k)}${SCOPES[k] ? ` (${this.tn('pageN', SCOPES[k])})` : ''}</option>`)}
                    </select></label>
                ${p.scope === 'custom' ? html`<label class="field"><span>${this.t('pages')}</span>
                    <input type="number" inputmode="numeric" min="1" max="604" .value=${String(p.custom)} @input=${e => this.save({ custom: e.target.value })}></label>` : ''}
            </div>
            <div class="pair">
                <label class="field"><span>${this.t('lines')}</span>
                    <select @change=${e => this.save({ lines: Number(e.target.value) })}>
                        ${LINES.map(n => html`<option value=${n} ?selected=${p.lines === n}>${this.tn('lineN', n)}</option>`)}
                    </select></label>
                <label class="field"><span>${this.t('perWeek')}</span>
                    <select @change=${e => this.save({ perWeek: Number(e.target.value) })}>
                        ${[3, 4, 5, 6, 7].map(n => html`<option value=${n} ?selected=${p.perWeek === n}>${this.tn('dayN', n)}</option>`)}
                    </select></label>
            </div>
            <div class="result card">
                ${done >= total ? html`<p>${icon('celebration')} ${this.t('finished')}</p>` : html`
                    <div class="line"><span>${this.t('finish')}</span><b class="due">${fmt.format(finish)}</b></div>
                    <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax=${total} aria-valuenow=${done}><i style="width:${done / total * 100}%"></i></div>
                    <p class="note">${this.tn('remain', total - done)} · ${this.tn('dayN', days)}</p>`}
            </div>
            <b>${this.t('today')}</b>
            <div class="stats">
                <div><b>${done < total ? this.num(p.lines) : this.t('none')}</b><small>${this.t('newPart')} · ${this.t('linesWord')}</small></div>
                <div><b>${recent ? this.num(recent) : this.t('none')}</b><small>${this.t('recent')} · ${this.t('pagesWord')}</small></div>
                <div><b>${far ? this.num(far) : this.t('none')}</b><small>${this.t('far')} · ${this.t('pagesWord')}</small></div>
            </div>
            <p class="note">${this.t('how')}</p>
            <b>${this.t('done')}</b>
            <div class="stepper">
                <button class="btn ghost" aria-label="−1" @click=${() => this.save({ done: Math.max(0, done - 1) })}>−</button>
                <b>${this.num(done)} / ${this.num(total)}</b>
                <button class="btn" aria-label="+1" @click=${() => this.save({ done: Math.min(total, done + 1) })}>+</button>
            </div>
            <div class="chips">
                <button class="chip" @click=${() => this.save({ done: 0 })}>${icon('restart_alt')}${this.t('reset')}</button>
            </div>
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('hifz-planner') || customElements.define('hifz-planner', HifzPlanner);
