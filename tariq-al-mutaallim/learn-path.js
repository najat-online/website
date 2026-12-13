import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { appById } from '../lib/apps.js';

// <learn-path>: thirty lessons in order, each an existing page of the site, from belief to the Hereafter — for a new
// Muslim or anyone starting out. One lesson a day is enough. A lesson is ticked by hand when it is done; the next one
// is always at the top. Kept on this device: "bb.path" = { done: { id: 'YYYY-MM-DD' } }.
const KEY = 'path';
const t3 = (en, ar, fr) => ({ en, ar, fr });
export const STAGES = [
    { icon: 'favorite', name: t3('Belief', 'العقيدة', 'La croyance'), ids: ['discover', 'shahada', 'iman', 'arkan', 'names'] },
    { icon: 'water_drop', name: t3('Purity', 'الطهارة', 'La purification'), ids: ['tahara', 'wudu', 'tayammum'] },
    { icon: 'mosque', name: t3('The prayer', 'الصلاة', 'La prière'), ids: ['salat', 'arkansalat', 'prayer', 'badsalat', 'khushu', 'jumua'] },
    { icon: 'menu_book', name: t3('The Quran and remembrance', 'القرآن والذكر', 'Le Coran et le rappel'), ids: ['ammawords', 'tajwid', 'azkar', 'adabdua'] },
    { icon: 'nightlight', name: t3('Fasting, zakat and hajj', 'الصيام والزكاة والحج', 'Le jeûne, la zakat et le hajj'), ids: ['sawm', 'zakat', 'hajj'] },
    { icon: 'route', name: t3('The Prophet ﷺ and the prophets', 'النبي ﷺ والأنبياء', 'Le Prophète ﷺ et les prophètes'), ids: ['sira', 'shamail', 'anbiya'] },
    { icon: 'self_improvement', name: t3('Character and daily life', 'الأخلاق والحياة', 'Le caractère et la vie'), ids: ['akhlaq', 'walidayn', 'halal', 'kabair'] },
    { icon: 'hourglass_empty', name: t3('Repentance and the Hereafter', 'التوبة والآخرة', 'Le repentir et l’au-delà'), ids: ['tawbah', 'janna'] }
];
const ALL = STAGES.flatMap(s => s.ids);

export class LearnPath extends I18nElement {
    static properties = { done: { state: true } };

    static strings = {
        en: { next: 'Your next lesson', lesson: 'Lesson {n}', mark: 'Done', unmark: 'Not done', open: 'Open the lesson', progress: '{a} of {b} lessons',
            finished: 'You have gone through the whole path. Al-hamdu lillah — now go back to what you need, and keep learning.', reset: 'Start the path again', privacy: 'Your progress stays on this device.' },
        ar: { next: 'درسك التالي', lesson: 'الدرس {n}', mark: 'أتممته', unmark: 'لم أتمّه', open: 'افتح الدرس', progress: '{a} من {b} درسًا',
            finished: 'أتممت الطريق كله، الحمد لله. ارجع الآن إلى ما تحتاجه، وواصل التعلّم.', reset: 'ابدأ الطريق من جديد', privacy: 'يبقى تقدّمك على هذا الجهاز.' },
        fr: { next: 'Ta prochaine leçon', lesson: 'Leçon {n}', mark: 'Faite', unmark: 'Pas faite', open: 'Ouvrir la leçon', progress: '{a} leçons sur {b}',
            finished: 'Tu as parcouru tout le chemin. Al-hamdou lillah — reviens maintenant à ce dont tu as besoin, et continue d’apprendre.', reset: 'Recommencer le chemin', privacy: 'Ta progression reste sur cet appareil.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #3f7ea2); }
        .next { display: grid; gap: 8px; padding: 14px; border-radius: var(--bb-radius); background: color-mix(in srgb, var(--c) 12%, transparent); }
        .next small { color: var(--ct); font-weight: 700; }
        .next b { font-size: 1.15rem; }
        .next p { margin: 0; color: var(--bb-muted); line-height: 1.7; }
        .row { display: flex; gap: 8px; flex-wrap: wrap; }
        h3 { margin: 8px 0 0; font-size: 1rem; display: flex; align-items: center; gap: 8px; }
        h3 .icon { color: var(--ct); }
        ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        li { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 10px; align-items: center; padding: 8px 10px; border-radius: 12px; background: var(--bb-surface-2); }
        li a { color: var(--bb-text); text-decoration: none; display: grid; line-height: 1.4; min-height: 36px; align-content: center; }
        li a small { color: var(--bb-muted); font-size: .78rem; }
        li.on a > span { text-decoration: line-through; text-decoration-color: color-mix(in srgb, var(--c) 60%, transparent); }
        .n { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; font-size: .8rem; font-weight: 700; background: var(--bb-elevated); color: var(--bb-muted); }
        li.on .n { background: var(--c); color: #fff; }
        li.cur { outline: 2px solid var(--c); }
        .tick { border: 0; background: none; color: var(--bb-muted); width: 40px; height: 40px; border-radius: 50%; cursor: pointer; display: grid; place-items: center; }
        li.on .tick { color: var(--ct); }
    `];

    constructor() {
        super();
        this.done = store.get(KEY, { done: {} }).done || {};
    }

    toggle(id) {
        const d = { ...this.done };
        if (d[id]) delete d[id]; else d[id] = new Date().toISOString().slice(0, 10);
        this.done = d; store.set(KEY, { done: d });
    }

    render() {
        const nextId = ALL.find(id => !this.done[id]), count = ALL.filter(id => this.done[id]).length;
        const next = nextId && appById(nextId);
        let k = 0;
        return html`<div class="card panel">
            <div class="bar"><i style="width:${count / ALL.length * 100}%"></i></div>
            <span class="note">${this.t('progress', { a: this.num(count), b: this.num(ALL.length) })}</span>
            ${next ? html`<div class="next">
                <small>${this.t('next')} · ${this.t('lesson', { n: this.num(ALL.indexOf(nextId) + 1) })}</small>
                <b>${pick(next.name, this.lang)}</b><p>${pick(next.desc, this.lang)}</p>
                <div class="row"><a class="btn" href=${next.path}>${icon(next.icon)}${this.t('open')}</a>
                    <button class="btn ghost" @click=${() => this.toggle(nextId)}>${icon('check')}${this.t('mark')}</button></div>
            </div>` : html`<p class="tint">${this.t('finished')}</p>`}
            ${STAGES.map(s => html`
                <h3>${icon(s.icon)}${pick(s.name, this.lang)}</h3>
                <ol>${s.ids.map(id => {
                    const a = appById(id); k++;
                    if (!a) return '';
                    const on = !!this.done[id];
                    return html`<li class="${on ? 'on' : ''} ${id === nextId ? 'cur' : ''}">
                        <span class="n">${on ? icon('check') : this.num(k)}</span>
                        <a href=${a.path}><span>${pick(a.name, this.lang)}</span></a>
                        <button class="tick" @click=${() => this.toggle(id)} aria-pressed=${on} aria-label=${on ? this.t('unmark') : this.t('mark')} title=${on ? this.t('unmark') : this.t('mark')}>${icon(on ? 'check_circle' : 'radio_button_unchecked', on ? 'fill' : '')}</button>
                    </li>`;
                })}</ol>`)}
            ${count ? html`<button class="btn ghost" style="justify-self:start" @click=${() => { this.done = {}; store.set(KEY, { done: {} }); }}>${icon('restart_alt')}${this.t('reset')}</button>` : ''}
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('learn-path') || customElements.define('learn-path', LearnPath);
