import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon, toast } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { fetchJson } from '../lib/net.js';
import { shareContent } from '../lib/share.js';

// <group-khatma>: a khatma shared out in a group. The organiser types the names; the 30 ajzāʾ (or the 60 aḥzāb when there
// are more than 30 people) are split among them in order; the page writes the message for the group, ticks each part
// when it is read, and can start the next round with everyone moved on by one. There is no server: the progress is
// kept on the organiser's device ("bb.khatma.group" = { title, unit: 'juz'|'hizb', round, parts: [{ n, who, done }] }).
const KEY = 'khatma.group';

export class GroupKhatma extends I18nElement {
    static properties = { group: { state: true }, draftTitle: { state: true }, names: { state: true }, meta: { state: true } };

    static strings = {
        en: { title: 'Title', titleHint: 'Ramadan khatma, for the soul of…', names: 'The readers, one per line', start: 'Share out the khatma',
            juz: 'Juz {n}', hizb: 'Hizb {n}', round: 'Round {n}', done: '{a} of {b} read', msg: 'The message for the group', copy: 'Copy', share: 'Share', copied: 'Copied',
            next: 'Next round (everyone moves on by one)', reset: 'New khatma', confirm: 'Delete this khatma and start a new one?', yes: 'Yes, start again', no: 'Cancel',
            complete: 'The khatma is complete, al-hamdu lillah. May Allah accept it from all of you.', open: 'Open', hint: 'Tap a part when its reader says it is done.',
            msgHead: '📖 {t}', msgFoot: 'Reply «done» when you finish your part. May Allah accept it.', who: '{w}', privacy: 'Kept on this device only: you, the organiser, tick the parts.' },
        ar: { title: 'العنوان', titleHint: 'ختمة رمضان، عن روح فلان…', names: 'القرّاء، اسم في كل سطر', start: 'وزّع الختمة',
            juz: 'الجزء {n}', hizb: 'الحزب {n}', round: 'الدورة {n}', done: 'قُرئ {a} من {b}', msg: 'رسالة المجموعة', copy: 'انسخ', share: 'شارك', copied: 'نُسخ',
            next: 'الدورة التالية (ينتقل كلٌّ إلى ما بعد جزئه)', reset: 'ختمة جديدة', confirm: 'تحذف هذه الختمة وتبدأ أخرى؟', yes: 'نعم، ابدأ من جديد', no: 'إلغاء',
            complete: 'تمّت الختمة، الحمد لله. تقبّل الله منكم جميعًا.', open: 'افتح', hint: 'اضغط الجزء حين يخبرك قارئه أنه أتمّه.',
            msgHead: '📖 {t}', msgFoot: 'اكتب «تم» حين تُتمّ نصيبك. تقبّل الله منا ومنكم.', who: '{w}', privacy: 'على هذا الجهاز فقط: أنت المنظّم من يعلّم الأجزاء.' },
        fr: { title: 'Titre', titleHint: 'Khatma du Ramadan, pour l’âme de…', names: 'Les lecteurs, un par ligne', start: 'Répartir la khatma',
            juz: 'Juz {n}', hizb: 'Hizb {n}', round: 'Tour {n}', done: '{a} sur {b} lus', msg: 'Le message pour le groupe', copy: 'Copier', share: 'Partager', copied: 'Copié',
            next: 'Tour suivant (chacun avance d’une part)', reset: 'Nouvelle khatma', confirm: 'Supprimer cette khatma et en commencer une autre ?', yes: 'Oui, recommencer', no: 'Annuler',
            complete: 'La khatma est terminée, al-hamdou lillah. Qu’Allah l’accepte de vous tous.', open: 'Ouvrir', hint: 'Touche une part quand son lecteur dit l’avoir finie.',
            msgHead: '📖 {t}', msgFoot: 'Réponds « fait » quand tu as fini ta part. Qu’Allah l’accepte.', who: '{w}', privacy: 'Gardé sur cet appareil seulement : c’est toi, l’organisateur, qui coches les parts.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #2e7d6b); }
        form { display: grid; gap: 10px; }
        textarea { width: 100%; font: inherit; line-height: 1.7; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--bb-border); background: var(--bb-surface); color: var(--bb-text); resize: vertical; }
        .head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; flex-wrap: wrap; }
        .head b { font-size: 1.1rem; }
        ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 6px; }
        li button { width: 100%; font: inherit; text-align: start; padding: 8px 10px; border-radius: 12px; border: 1px solid var(--bb-border); background: var(--bb-elevated);
            color: var(--bb-text); cursor: pointer; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px 8px; align-items: center; }
        li button .icon { grid-row: span 2; color: var(--bb-muted); }
        li button b { font-size: .85rem; }
        li button span.w { font-size: .8rem; color: var(--bb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        li button[aria-pressed="true"] { background: color-mix(in srgb, var(--c) 14%, transparent); border-color: var(--c); }
        li button[aria-pressed="true"] .icon { color: var(--ct); }
        pre { margin: 0; padding: 12px; border-radius: 12px; background: var(--bb-surface-2); font: inherit; font-size: .88rem; line-height: 1.8; white-space: pre-wrap; max-height: 260px; overflow: auto; }
        .row { display: flex; flex-wrap: wrap; gap: 8px; }
        .ok { padding: 12px; border-radius: 12px; background: color-mix(in srgb, var(--c) 14%, transparent); font-weight: 700; }
    `];

    constructor() {
        super();
        this.group = store.get(KEY, null);
        this.draftTitle = ''; this.names = ''; this.meta = null; this.confirming = false;
    }

    connectedCallback() { super.connectedCallback(); fetchJson('/api/quran/surahs.json').then(m => { this.meta = m; }, () => {}); }

    save(g) { this.group = g; store.set(KEY, g); }

    /** The parts split among the readers in order, each a run of neighbouring parts (shifted by `round - 1`). */
    share(names, unit, round = 1) {
        const total = unit === 'juz' ? 30 : 60, k = names.length, parts = [];
        for (let i = 0; i < total; i++) {
            const who = names[Math.floor(i * k / total)];
            parts.push({ n: ((i + round - 1) % total) + 1, who, done: false });
        }
        return parts.sort((a, b) => a.n - b.n);
    }

    start(e) {
        e.preventDefault();
        const names = this.names.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 60);
        if (!names.length) return;
        const unit = names.length > 30 ? 'hizb' : 'juz';
        this.save({ title: this.draftTitle.trim(), names, unit, round: 1, parts: this.share(names, unit) });
    }

    nextRound() {
        const g = this.group, round = g.round + 1;
        this.save({ ...g, round, parts: this.share(g.names, g.unit, round) });
    }

    label(p) { return this.t(this.group.unit, { n: this.num(p.n) }); }

    /** Where a juz or a hizb begins, to open it in the Quran reader. */
    href(p) {
        const j = this.group.unit === 'juz' ? p.n : Math.ceil(p.n / 2);
        const [s, a] = this.meta?.juz?.[j - 1] || [1, 1];
        return `/al-quran-al-karim/?chapter=${s}&verse=${a}`;
    }

    message() {
        const g = this.group;
        const by = new Map();
        for (const p of g.parts) by.set(p.who, [...(by.get(p.who) || []), p]);
        const lines = [...by].map(([who, ps]) => `${ps.every(p => p.done) ? '✅' : '▫️'} ${who}: ${ps.map(p => this.label(p)).join(this.lang === 'ar' ? '، ' : ', ')}`);
        return [this.t('msgHead', { t: g.title || this.t('reset') }) + (g.round > 1 ? ` · ${this.t('round', { n: this.num(g.round) })}` : ''), '', ...lines, '',
            this.t('done', { a: this.num(g.parts.filter(p => p.done).length), b: this.num(g.parts.length) }), this.t('msgFoot')].join('\n');
    }

    async copy() {
        try { await navigator.clipboard.writeText(this.message()); toast(this.t('copied'), 'content_copy'); } catch { /* no clipboard */ }
    }

    render() {
        if (!this.group) return html`<div class="card panel"><form @submit=${this.start}>
            <label class="field"><span>${this.t('title')}</span><input .value=${this.draftTitle} placeholder=${this.t('titleHint')} @input=${e => { this.draftTitle = e.target.value; }}></label>
            <label class="field"><span>${this.t('names')}</span><textarea rows="8" .value=${this.names} @input=${e => { this.names = e.target.value; }}></textarea></label>
            <button class="btn" style="justify-self:start" ?disabled=${!this.names.trim()}>${icon('groups')}${this.t('start')}</button>
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </form></div>`;
        const g = this.group, read = g.parts.filter(p => p.done).length, all = read === g.parts.length;
        return html`<div class="card panel">
            <div class="head"><b>${g.title || this.t('reset')}</b><span class="note">${this.t('round', { n: this.num(g.round) })} · ${this.t('done', { a: this.num(read), b: this.num(g.parts.length) })}</span></div>
            <div class="bar"><i style="width:${read / g.parts.length * 100}%"></i></div>
            ${all ? html`<p class="ok">${this.t('complete')}</p>` : html`<p class="note">${this.t('hint')}</p>`}
            <ol>${g.parts.map((p, i) => html`<li><button aria-pressed=${p.done}
                @click=${() => this.save({ ...g, parts: g.parts.map((x, k) => (k === i ? { ...x, done: !x.done } : x)) })}>
                ${icon(p.done ? 'check_circle' : 'radio_button_unchecked')}<b>${this.label(p)}</b><span class="w">${p.who}</span></button></li>`)}</ol>
            <b>${this.t('msg')}</b>
            <pre dir="auto">${this.message()}</pre>
            <div class="row">
                <button class="btn" @click=${() => this.copy()}>${icon('content_copy')}${this.t('copy')}</button>
                <button class="btn ghost" @click=${() => shareContent({ title: g.title, text: this.message() })}>${icon('share')}${this.t('share')}</button>
            </div>
            <div class="row">
                ${all ? html`<button class="btn" @click=${() => this.nextRound()}>${icon('autorenew')}${this.t('next')}</button>` : ''}
                ${this.confirming ? html`<span class="note">${this.t('confirm')}</span>
                    <button class="btn ghost" @click=${() => { this.confirming = false; this.save(null); store.remove(KEY); }}>${this.t('yes')}</button>
                    <button class="btn ghost" @click=${() => { this.confirming = false; this.requestUpdate(); }}>${this.t('no')}</button>`
                    : html`<button class="btn ghost" @click=${() => { this.confirming = true; this.requestUpdate(); }}>${icon('restart_alt')}${this.t('reset')}</button>`}
            </div>
            <p class="note">${icon('lock')} ${this.t('privacy')}</p>
        </div>`;
    }
}

customElements.get('group-khatma') || customElements.define('group-khatma', GroupKhatma);
