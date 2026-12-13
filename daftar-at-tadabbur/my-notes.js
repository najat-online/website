import { html, css } from '../lib/lit.js';
import { I18nElement } from '../lib/i18n.js';
import { base, icon, toast } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { fetchJson } from '../lib/net.js';
import { allNotes, setNote } from '../lib/notes.js';

// <my-notes>: every reflection written in the Quran reader (lib/notes.js), by surah in the order of the mushaf,
// with a search, a link back to the verse, and «copy all» to keep them elsewhere.
const fold = s => s.toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ْٰ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');

export class MyNotes extends I18nElement {
    static properties = { notes: { state: true }, meta: { state: true }, q: { state: true } };

    static strings = {
        en: { search: 'Search my reflections', count: { one: '1 reflection', other: '{n} reflections' }, open: 'Open the verse', del: 'Delete', copy: 'Copy all', copied: 'Copied',
            empty: 'No reflection yet. In the Quran reader, tap the note button ✎ beside a verse and write what it says to you.', start: 'Open the Quran', none: 'Nothing found.' },
        ar: { search: 'ابحث في تدبّراتي', count: { one: 'تدبّر واحد', two: 'تدبّران', few: '{n} تدبّرات', many: '{n} تدبّرًا' }, open: 'افتح الآية', del: 'احذف', copy: 'انسخ الكل', copied: 'نُسخ',
            empty: 'لا تدبّر بعد. في قارئ القرآن، اضغط زر الملاحظة ✎ بجانب الآية واكتب ما تقوله لك.', start: 'افتح القرآن', none: 'لا نتيجة.' },
        fr: { search: 'Chercher dans mes méditations', count: { one: '1 méditation', other: '{n} méditations' }, open: 'Ouvrir le verset', del: 'Supprimer', copy: 'Tout copier', copied: 'Copié',
            empty: 'Aucune méditation encore. Dans le lecteur du Coran, touche le bouton note ✎ à côté d’un verset et écris ce qu’il te dit.', start: 'Ouvrir le Coran', none: 'Aucun résultat.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #3d6b8e); }
        .top { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; justify-content: space-between; }
        .top .search { flex: 1 1 220px; }
        h3 { margin: 6px 0 0; font-size: 1rem; color: var(--ct); }
        ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
        li { padding: 12px; border-radius: 12px; background: var(--bb-surface-2); display: grid; gap: 6px; }
        li .ref { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: .85rem; }
        li .ref a { color: var(--ct); font-weight: 700; text-decoration: none; }
        li p { margin: 0; line-height: 1.8; white-space: pre-wrap; overflow-wrap: anywhere; }
        li small { color: var(--bb-muted); font-size: .78rem; }
        .x { width: 36px; height: 36px; border: 0; border-radius: 50%; background: none; color: var(--bb-muted); cursor: pointer; display: grid; place-items: center; }
    `];

    constructor() {
        super();
        this.notes = allNotes(); this.meta = null; this.q = '';
        this._sync = () => { this.notes = allNotes(); };
    }

    connectedCallback() {
        super.connectedCallback();
        addEventListener('bb-notes', this._sync);
        addEventListener('storage', this._sync);
        fetchJson('/api/quran/surahs.json').then(m => { this.meta = m; }, () => {});
    }

    disconnectedCallback() { removeEventListener('bb-notes', this._sync); removeEventListener('storage', this._sync); super.disconnectedCallback(); }

    name(s) { const m = this.meta?.surahs[s - 1]; return m ? (this.lang === 'ar' ? m.ar : m.name) : this.num(s); }
    ref(s, a) { return `${this.name(s)} · ${this.num(s)}:${this.num(a)}`; }

    list() {
        return Object.entries(this.notes).map(([k, v]) => { const [s, a] = k.split(':').map(Number); return { s, a, ...v }; })
            .sort((x, y) => x.s - y.s || x.a - y.a);
    }

    async copyAll(items) {
        const text = items.map(n => `${this.ref(n.s, n.a)}\n${n.text}`).join('\n\n');
        try { await navigator.clipboard.writeText(text); toast(this.t('copied'), 'content_copy'); } catch { /* no clipboard */ }
    }

    render() {
        const all = this.list();
        if (!all.length) return html`<div class="card panel"><p class="note">${this.t('empty')}</p>
            <a class="btn" style="justify-self:start" href="/al-quran-al-karim/">${icon('menu_book')}${this.t('start')}</a></div>`;
        const q = fold(this.q.trim());
        const shown = q ? all.filter(n => fold(`${n.text} ${this.name(n.s)}`).includes(q)) : all;
        const groups = [];
        for (const n of shown) (groups.at(-1)?.s === n.s ? groups.at(-1).items : (groups.push({ s: n.s, items: [] }), groups.at(-1).items)).push(n);
        return html`<div class="card panel">
            <div class="top">
                <label class="search">${icon('search')}<input type="search" placeholder=${this.t('search')} .value=${this.q} @input=${e => { this.q = e.target.value; }}></label>
                <button class="btn ghost" @click=${() => this.copyAll(shown)}>${icon('content_copy')}${this.t('copy')}</button>
            </div>
            <p class="note">${this.tn('count', shown.length)}</p>
            ${shown.length ? groups.map(g => html`<h3>${this.name(g.s)}</h3><ol>${g.items.map(n => html`<li>
                <span class="ref"><a href="/al-quran-al-karim/?chapter=${n.s}&verse=${n.a}&mode=translation">${this.num(n.s)}:${this.num(n.a)}</a>
                    <button class="x" @click=${() => { setNote(n.s, n.a, ''); }} aria-label=${this.t('del')} title=${this.t('del')}>${icon('close')}</button></span>
                <p dir="auto">${n.text}</p>
                <small>${new Intl.DateTimeFormat(this.locale('gregory'), { dateStyle: 'medium' }).format(n.at)}</small>
            </li>`)}</ol>`) : html`<p class="note">${this.t('none')}</p>`}
        </div>`;
    }
}

customElements.get('my-notes') || customElements.define('my-notes', MyNotes);
