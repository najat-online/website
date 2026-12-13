import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { kit } from '../lib/kit.js';
import { store } from '../lib/store.js';
import { fetchJson } from '../lib/net.js';

// <baby-names>: names for a newborn with their meanings (names.json, written by hand: [{ ar, lat, g: 'm'|'f',
// cat: 'abd'|'nabi'|'sahabi'|'meaning', m: { en, ar, fr } }]). Filter by boys or girls and by kind, search in Arabic or
// Latin letters, and keep a shortlist on the device ("bb.babynames.fav" = ['ar|g', …]).
const FAV = 'babynames.fav';
const CATS = { abd: 'verified', nabi: 'auto_stories', sahabi: 'groups', meaning: 'spa' };
// Search without the harakat, and with the forms of alif, ya and ta marbuta folded.
const fold = s => s.toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ْٰ]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[ʿʾ’']/g, '');

export class BabyNames extends I18nElement {
    static properties = { list: { state: true }, g: { state: true }, cat: { state: true }, q: { state: true }, fav: { state: true }, failed: { state: true } };

    static strings = {
        en: { all: 'All', m: 'Boys', f: 'Girls', boy: 'Boy', girl: 'Girl', abd: 'ʿAbd + a name of Allah', nabi: 'Prophets and their families', sahabi: 'Companions', meaning: 'Good meanings',
            search: 'Search a name or a meaning', mine: 'My shortlist', keep: 'Add to my shortlist', drop: 'Remove from my shortlist', count: { one: '1 name', other: '{n} names' },
            none: 'No name found.', loading: 'Loading…', error: 'Could not load the names. Check your connection.' },
        ar: { all: 'الكل', m: 'للأولاد', f: 'للبنات', boy: 'ولد', girl: 'بنت', abd: 'عبد + اسم من أسماء الله', nabi: 'الأنبياء وأهلهم', sahabi: 'الصحابة', meaning: 'معانٍ حسنة',
            search: 'ابحث عن اسم أو معنى', mine: 'قائمتي المختصرة', keep: 'أضف إلى قائمتي', drop: 'احذف من قائمتي', count: { one: 'اسم واحد', two: 'اسمان', few: '{n} أسماء', many: '{n} اسمًا' },
            none: 'لا يوجد اسم.', loading: 'جارٍ التحميل…', error: 'تعذّر تحميل الأسماء. تحقق من الاتصال.' },
        fr: { all: 'Tous', m: 'Garçons', f: 'Filles', boy: 'Garçon', girl: 'Fille', abd: 'ʿAbd + un nom d’Allah', nabi: 'Prophètes et leurs familles', sahabi: 'Compagnons', meaning: 'Beaux sens',
            search: 'Chercher un nom ou un sens', mine: 'Ma présélection', keep: 'Ajouter à ma présélection', drop: 'Retirer de ma présélection', count: { one: '1 nom', other: '{n} noms' },
            none: 'Aucun nom trouvé.', loading: 'Chargement…', error: 'Impossible de charger les noms. Vérifie ta connexion.' }
    };

    static styles = [base, kit, css`
        :host { --c: var(--app-color, #b0527a); }
        .filters { display: grid; gap: 8px; }
        .seg { max-width: 360px; }
        .chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .chips button { font: inherit; font-size: .82rem; min-height: 34px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--bb-border);
            background: var(--bb-elevated); color: var(--bb-text); cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }
        .chips button[aria-pressed="true"] { background: color-mix(in srgb, var(--c) 16%, transparent); border-color: var(--c); color: var(--ct); font-weight: 700; }
        .chips .icon { font-size: 18px; }
        .count { color: var(--bb-muted); font-size: .85rem; margin: 0; }
        ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 8px; }
        li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 8px; padding: 12px; border-radius: 12px; background: var(--bb-surface-2); }
        .n { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
        .n b { font-size: 1.35rem; font-family: var(--bb-font-ar, inherit); color: var(--ct); }
        .n small { color: var(--bb-muted); font-size: .82rem; }
        .g { font-size: .72rem; padding: 1px 8px; border-radius: 999px; background: var(--bb-elevated); color: var(--bb-muted); }
        li p { grid-column: 1 / -1; margin: 0; line-height: 1.7; font-size: .9rem; }
        .heart { width: 40px; height: 40px; border: 0; border-radius: 50%; background: none; color: var(--bb-muted); cursor: pointer; display: grid; place-items: center; }
        .heart[aria-pressed="true"] { color: var(--c); }
    `];

    constructor() {
        super();
        this.list = null; this.g = 'all'; this.cat = 'all'; this.q = ''; this.fav = store.get(FAV, []); this.failed = false;
    }

    connectedCallback() {
        super.connectedCallback();
        fetchJson('/asma-al-mawalid/names.json').then(l => { this.list = l; }, () => { this.failed = true; });
    }

    key(n) { return `${n.ar}|${n.g}`; }

    toggle(n) {
        const k = this.key(n);
        this.fav = this.fav.includes(k) ? this.fav.filter(x => x !== k) : [...this.fav, k];
        store.set(FAV, this.fav);
    }

    render() {
        if (this.failed) return html`<p class="note">${this.t('error')}</p>`;
        if (!this.list) return html`<p class="note">${this.t('loading')}</p>`;
        const q = fold(this.q.trim());
        const shown = this.list.filter(n => (this.g === 'all' || n.g === this.g)
            && (this.cat === 'all' || (this.cat === 'mine' ? this.fav.includes(this.key(n)) : n.cat === this.cat))
            && (!q || fold(`${n.ar} ${n.lat} ${pick(n.m, this.lang)}`).includes(q)));
        return html`<div class="card panel">
            <div class="filters">
                <div class="seg" role="group">${['all', 'm', 'f'].map(g => html`<button aria-pressed=${this.g === g} @click=${() => { this.g = g; }}><span>${this.t(g)}</span></button>`)}</div>
                <div class="chips" role="group">
                    <button aria-pressed=${this.cat === 'all'} @click=${() => { this.cat = 'all'; }}>${this.t('all')}</button>
                    ${Object.entries(CATS).map(([c, ic]) => html`<button aria-pressed=${this.cat === c} @click=${() => { this.cat = c; }}>${icon(ic)}${this.t(c)}</button>`)}
                    ${this.fav.length ? html`<button aria-pressed=${this.cat === 'mine'} @click=${() => { this.cat = 'mine'; }}>${icon('favorite')}${this.t('mine')} · ${this.num(this.fav.length)}</button>` : ''}
                </div>
                <label class="search">${icon('search')}<input type="search" placeholder=${this.t('search')} .value=${this.q} @input=${e => { this.q = e.target.value; }}></label>
            </div>
            <p class="count">${this.tn('count', shown.length)}</p>
            ${shown.length ? html`<ul>${shown.map(n => {
                const on = this.fav.includes(this.key(n));
                return html`<li>
                    <span class="n"><b lang="ar">${n.ar}</b>${this.lang !== 'ar' ? html`<small>${n.lat}</small>` : ''}<span class="g">${this.t(n.g === 'm' ? 'boy' : 'girl')}</span></span>
                    <button class="heart" aria-pressed=${on} @click=${() => this.toggle(n)} aria-label=${this.t(on ? 'drop' : 'keep')} title=${this.t(on ? 'drop' : 'keep')}>${icon('favorite', on ? 'fill' : '')}</button>
                    <p>${pick(n.m, this.lang)}</p>
                </li>`;
            })}</ul>` : html`<p class="note">${this.t('none')}</p>`}
        </div>`;
    }
}

customElements.get('baby-names') || customElements.define('baby-names', BabyNames);
