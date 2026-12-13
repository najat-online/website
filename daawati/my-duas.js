import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { moments } from '../lib/now.js';
import { prayerHours } from '../lib/salat-now.js';

// <my-duas>: a private list of the user's own needs and of the people to pray for, kept on this device only
// ("bb.duas.mine" = [{ id, text, who, at: 'YYYY-MM-DD', answered: 'YYYY-MM-DD' | null }]). When a time of answer is
// on now (the quarter hour after an adhan, the last third of the night, rain, Friday's last hour) it says so above the list.
const KEY = 'duas.mine';
const t3 = (en, ar, fr) => ({ en, ar, fr });
const today = () => new Date().toISOString().slice(0, 10);
const NOW_TIMES = {
    adhan: t3('Between the adhan and the iqama: a duʿa then is not turned back.', 'بين الأذان والإقامة: الدعاء فيه لا يُرَدّ.', 'Entre l’adhan et l’iqama : l’invocation n’y est pas rejetée.'),
    third: t3('The last third of the night: Allah asks «Who calls upon Me, that I may answer him?»', 'الثلث الأخير من الليل: «مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ؟»', 'Le dernier tiers de la nuit : « Qui M’invoque, que Je lui réponde ? »'),
    qiyam: t3('The last third of the night: Allah asks «Who calls upon Me, that I may answer him?»', 'الثلث الأخير من الليل: «مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ؟»', 'Le dernier tiers de la nuit : « Qui M’invoque, que Je lui réponde ? »'),
    rain: t3('It is raining: a time of mercy, ask now.', 'إنها تمطر: وقت رحمة، فادعُ الآن.', 'Il pleut : un moment de miséricorde, invoque maintenant.'),
    friday: t3('The last hour of Friday, after ʿAsr: seek the hour of answer.', 'آخر ساعة من يوم الجمعة بعد العصر: تحرَّ ساعة الإجابة.', 'La dernière heure du vendredi, après ʿAsr : cherche l’heure de l’exaucement.')
};

export class MyDuas extends I18nElement {
    static properties = { list: { state: true }, draft: { state: true }, who: { state: true }, showDone: { state: true }, now: { state: true } };

    static strings = {
        en: { add: 'Add', text: 'What I ask Allah for', who: 'For whom (optional)', whoHint: 'Me, my mother, a friend…', open: 'My duʿa', answered: 'Answered',
            mark: 'Answered', undo: 'Not yet', del: 'Delete', empty: 'Your list is empty. Write what you need, and the people you want to pray for: open it in sujud, after the adhan, in the rain.',
            since: 'since {d}', on: 'answered on {d}', thank: 'Thank Allah for it', privacy: 'Only on this device: nobody else can see it.',
            nowT: 'Now is a time of answer', count: { one: '1 duʿa', other: '{n} duʿas' }, pray: 'Go through my list', forMe: 'For me', closeT: 'Close', prevD: 'Previous', nextD: 'Next', finish: 'Done' },
        ar: { add: 'أضف', text: 'ما أسأل الله', who: 'لمن؟ (اختياري)', whoHint: 'لي، لأمي، لصديق…', open: 'دعواتي', answered: 'استُجيبت',
            mark: 'استُجيبت', undo: 'ليس بعد', del: 'احذف', empty: 'قائمتك فارغة. اكتب حاجاتك ومن تحب أن تدعو لهم، وافتحها في السجود وبعد الأذان وتحت المطر.',
            since: 'منذ {d}', on: 'استُجيبت في {d}', thank: 'احمد الله عليها', privacy: 'على هذا الجهاز فقط، لا يراها أحد غيرك.',
            nowT: 'الآن وقت إجابة', count: { one: 'دعوة واحدة', two: 'دعوتان', few: '{n} دعوات', many: '{n} دعوة' }, pray: 'مرّ على قائمتي', forMe: 'لي', closeT: 'إغلاق', prevD: 'السابقة', nextD: 'التالية', finish: 'انتهيت' },
        fr: { add: 'Ajouter', text: 'Ce que je demande à Allah', who: 'Pour qui (facultatif)', whoHint: 'Moi, ma mère, un ami…', open: 'Mes invocations', answered: 'Exaucées',
            mark: 'Exaucée', undo: 'Pas encore', del: 'Supprimer', empty: 'Ta liste est vide. Écris tes besoins et les personnes pour qui tu veux prier : ouvre-la en sujud, après l’adhan, sous la pluie.',
            since: 'depuis le {d}', on: 'exaucée le {d}', thank: 'En remercier Allah', privacy: 'Seulement sur cet appareil : personne d’autre ne la voit.',
            nowT: 'C’est un moment d’exaucement', count: { one: '1 invocation', other: '{n} invocations' }, pray: 'Parcourir ma liste', forMe: 'Pour moi', closeT: 'Fermer', prevD: 'Précédente', nextD: 'Suivante', finish: 'Terminé' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #8f3855); }
        .now { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 10px; align-items: start; padding: 12px 14px; border-radius: var(--bb-radius);
            background: color-mix(in srgb, var(--c) 12%, transparent); color: var(--bb-text); }
        .now .icon { color: var(--ct); font-size: 26px; }
        .now b { display: block; color: var(--ct); }
        .now p { margin: 2px 0 0; line-height: 1.7; }
        form { display: grid; gap: 10px; }
        ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; counter-reset: d; }
        li { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 10px; padding: 12px; border-radius: 12px; background: var(--bb-surface-2); counter-increment: d; }
        li::before { content: counter(d); display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; font-size: .85rem; font-weight: 700;
            background: color-mix(in srgb, var(--c) 16%, transparent); color: var(--ct); }
        li.done::before { content: '✓'; }
        li p { margin: 0; line-height: 1.8; white-space: pre-wrap; overflow-wrap: anywhere; }
        li small { color: var(--bb-muted); font-size: .8rem; }
        .who { display: inline-block; font-size: .78rem; font-weight: 700; color: var(--ct); margin-inline-end: 6px; }
        .acts { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }
        .acts button, .acts a { font: inherit; font-size: .82rem; min-height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--bb-border);
            background: var(--bb-elevated); color: var(--bb-text); cursor: pointer; display: inline-flex; align-items: center; gap: 4px; text-decoration: none; }
        .acts .icon { font-size: 18px; }
        .head { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
        h3 { margin: 0; font-size: 1rem; }
        .pray { position: fixed; inset: 0; z-index: 70; background: var(--bb-bg); display: grid; grid-template-rows: auto 1fr auto; padding: 16px var(--bb-gutter) calc(16px + env(safe-area-inset-bottom)); }
        .pray .big { display: grid; place-content: center; text-align: center; gap: 12px; font-size: 1.35rem; line-height: 1.9; max-width: 640px; margin: 0 auto; overflow-wrap: anywhere; }
        .pray .bar2 { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    `];

    constructor() {
        super();
        this.list = store.get(KEY, []);
        this.draft = ''; this.who = ''; this.showDone = false; this.now = new Date(); this.at = -1;
    }

    connectedCallback() {
        super.connectedCallback();
        this._t = setInterval(() => { this.now = new Date(); }, 60000);
    }

    disconnectedCallback() { clearInterval(this._t); super.disconnectedCallback(); }

    save(list) { this.list = list; store.set(KEY, list); }

    add(e) {
        e.preventDefault();
        const text = this.draft.trim();
        if (!text) return;
        this.save([...this.list, { id: Date.now().toString(36), text, who: this.who.trim(), at: today(), answered: null }]);
        this.draft = ''; this.who = '';
    }

    patch(id, p) { this.save(this.list.map(d => (d.id === id ? { ...d, ...p } : d))); }

    /** The time of answer that is on now, if any. */
    timeNow() {
        const m = moments(this.now).find(x => x.active && NOW_TIMES[x.id]);
        if (m) return { id: m.id, icon: m.icon };
        const p = prayerHours(this.now), h = this.now.getHours() + this.now.getMinutes() / 60;
        if (p && this.now.getDay() === 5 && h >= p.asr && h < p.maghrib) return { id: 'friday', icon: 'schedule' };
        return null;
    }

    date(iso) { return new Intl.DateTimeFormat(this.locale(), { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(iso)); }

    item(d) {
        return html`<li class=${d.answered ? 'done' : ''}>
            <div>
                ${d.who ? html`<span class="who">${d.who}</span>` : ''}
                <p>${d.text}</p>
                <small>${d.answered ? this.t('on', { d: this.date(d.answered) }) : this.t('since', { d: this.date(d.at) })}</small>
                <div class="acts">
                    ${d.answered
                        ? html`<a href="/ash-shukr/">${icon('favorite')}${this.t('thank')}</a><button @click=${() => this.patch(d.id, { answered: null })}>${this.t('undo')}</button>`
                        : html`<button @click=${() => this.patch(d.id, { answered: today() })}>${icon('check')}${this.t('mark')}</button>`}
                    <button @click=${() => this.save(this.list.filter(x => x.id !== d.id))} aria-label=${this.t('del')} title=${this.t('del')}>${icon('delete')}</button>
                </div>
            </div>
        </li>`;
    }

    render() {
        const open = this.list.filter(d => !d.answered), done = this.list.filter(d => d.answered);
        const now = this.timeNow();
        if (this.at >= 0 && open[this.at]) return this.renderPray(open);
        return html`<div class="card panel">
            ${now ? html`<div class="now" role="status">${icon(now.icon)}<span><b>${this.t('nowT')}</b><p>${pick(NOW_TIMES[now.id], this.lang)}</p></span></div>` : ''}
            <form @submit=${this.add}>
                <label class="field"><span>${this.t('text')}</span>
                    <textarea .value=${this.draft} @input=${e => { this.draft = e.target.value; }} rows="2"></textarea></label>
                <div class="pair">
                    <label class="field"><span>${this.t('who')}</span>
                        <input .value=${this.who} placeholder=${this.t('whoHint')} @input=${e => { this.who = e.target.value; }}></label>
                    <button class="btn" style="align-self:end" ?disabled=${!this.draft.trim()}>${icon('add')}${this.t('add')}</button>
                </div>
            </form>
            <div class="head">
                <h3>${this.t('open')} · ${this.tn('count', open.length)}</h3>
                ${open.length ? html`<button class="btn ghost" @click=${() => { this.at = 0; this.requestUpdate(); }}>${icon('front_hand')}${this.t('pray')}</button>` : ''}
            </div>
            ${open.length ? html`<ol>${open.map(d => this.item(d))}</ol>` : html`<p class="note">${this.t('empty')}</p>`}
            ${done.length ? html`
                <button class="btn ghost" style="justify-self:start" @click=${() => { this.showDone = !this.showDone; }} aria-expanded=${this.showDone}>
                    ${icon(this.showDone ? 'expand_less' : 'expand_more')}${this.t('answered')} · ${this.num(done.length)}</button>
                ${this.showDone ? html`<ol>${done.map(d => this.item(d))}</ol>` : ''}` : ''}
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }

    /** One duʿa at a time, full screen: to go through the list in sujud's reach or after the adhan. */
    renderPray(open) {
        const d = open[this.at], go = k => { this.at = k; this.requestUpdate(); };
        return html`<div class="pray" role="dialog" aria-label=${this.t('pray')}>
            <div class="bar2"><b>${this.num(this.at + 1)} / ${this.num(open.length)}</b>
                <button class="icon-btn" @click=${() => go(-1)} aria-label=${this.t('closeT')}>${icon('close')}</button></div>
            <div class="big">${d.who ? html`<small class="who">${d.who}</small>` : ''}<span>${d.text}</span></div>
            <div class="bar2">
                <button class="btn ghost" ?disabled=${this.at === 0} @click=${() => go(this.at - 1)}>${this.t('prevD')}</button>
                <button class="btn ghost" @click=${() => { this.patch(d.id, { answered: today() }); go(Math.min(this.at, open.length - 2)); }}>${icon('check')}${this.t('mark')}</button>
                <button class="btn" @click=${() => go(this.at + 1 < open.length ? this.at + 1 : -1)}>${this.at + 1 < open.length ? this.t('nextD') : this.t('finish')}</button>
            </div>
        </div>`;
    }
}

customElements.get('my-duas') || customElements.define('my-duas', MyDuas);
