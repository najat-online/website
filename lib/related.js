import { html, css } from './lit.js';
import { I18nElement, pick } from './i18n.js';
import { APPS, GROUPS, appById, groupApps, isShown } from './apps.js';

// "More in this section", under every app (added by <bb-app-bar>, before the activity history): the previous
// and next app of its group, in the group's order, so a section can be read like a book; a few more of its
// apps, starting after this one so each page shows different neighbours; and the whole section on the home
// page (/#group). Only apps shown in the current mode (kids, essentials) are offered.
const NEIGHBOURS = 6;

export class BbRelated extends I18nElement {
    static properties = { app: { type: String } };

    static strings = {
        en: { more: 'More in {g}', all: 'See all', prev: 'Previous', next: 'Next' },
        ar: { more: 'المزيد في {g}', all: 'عرض الكل', prev: 'السابق', next: 'التالي' },
        fr: { more: 'Plus dans {g}', all: 'Tout voir', prev: 'Précédent', next: 'Suivant' }
    };

    static styles = css`
        :host { display: block; }
        * { box-sizing: border-box; margin: 0; }
        .wrap { max-width: 680px; margin: 8px auto 12px; padding: 0 var(--bb-gutter); }
        .card { background: var(--bb-elevated); border: 1px solid var(--bb-border); border-radius: var(--bb-radius); padding: 16px; display: grid; gap: 12px; }
        .head { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: .9rem; font-weight: 600; }
        .head .g { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
        .head .g .icon { color: var(--c); }
        a { color: inherit; text-decoration: none; }
        .all { display: inline-flex; align-items: center; gap: 2px; min-height: 36px; color: var(--bb-primary); flex: none; }
        .all:hover { text-decoration: underline; }
        .pn { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .pn a { display: flex; align-items: center; gap: 8px; min-height: 56px; padding: 8px 12px; border-radius: 12px;
            background: var(--bb-surface); border: 1px solid var(--bb-border); transition: background-color .2s, border-color .2s; }
        .pn a:hover { background: var(--bb-surface-2); border-color: var(--c); }
        .pn a.next { justify-content: flex-end; text-align: end; grid-column: 2; }
        .pn small { display: block; font-size: .75rem; color: var(--bb-muted); }
        .pn b { display: block; font-size: .9rem; line-height: 1.35; font-weight: 600; }
        .pn .icon.arrow { color: var(--bb-muted); }
        .more { display: flex; flex-wrap: wrap; gap: 8px; }
        .more a { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 4px 12px 4px 8px; border-radius: 999px;
            background: var(--bb-surface); border: 1px solid var(--bb-border); font-size: .85rem; transition: background-color .2s, border-color .2s; }
        .more a:hover { background: var(--bb-surface-2); border-color: var(--a); }
        .more a .icon { color: var(--a); }
        .icon { font-family: 'Material Symbols Rounded'; font-size: 20px; line-height: 1; font-weight: normal; direction: ltr; flex: none;
            font-feature-settings: 'liga'; font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24; user-select: none; }
        :host(:dir(rtl)) .arrow, .arrow:dir(rtl) { transform: scaleX(-1); }
        @media (max-width: 420px) { .pn b { font-size: .85rem; } }
    `;

    render() {
        const me = appById(this.app);
        if (!me) return '';
        // An app merged into another one belongs to that one's group, next to it.
        const host = me.merged ? appById(me.merged) || me : me;
        const group = GROUPS.find(g => g.id === host.group);
        if (!group) return '';
        const list = groupApps(group.id).filter(isShown);
        const i = list.findIndex(a => a.id === host.id);
        if (i < 0 || list.length < 2) return '';
        const L = this.lang, name = a => pick(a.name, L);
        const prev = i > 0 ? list[i - 1] : null, next = i < list.length - 1 ? list[i + 1] : null;
        const others = [...list.slice(i + 1), ...list.slice(0, i)].filter(a => a !== prev && a !== next && a.id !== me.id).slice(0, NEIGHBOURS);
        const ic = (n, cls = '') => html`<span class="icon ${cls}" aria-hidden="true">${n}</span>`;
        return html`
            <div class="wrap"><nav class="card" style="--c:${host.color}" aria-label=${this.t('more', { g: pick(group.name, L) })}>
                <div class="head">
                    <span class="g">${ic(group.icon)}<span>${this.t('more', { g: pick(group.name, L) })}</span></span>
                    <a class="all" href="/#${group.id}">${this.t('all')}${ic('chevron_right', 'arrow')}</a>
                </div>
                <div class="pn">
                    ${prev ? html`<a class="prev" href=${prev.path} rel="prev">${ic('arrow_back', 'arrow')}<span><small>${this.t('prev')}</small><b>${name(prev)}</b></span></a>` : ''}
                    ${next ? html`<a class="next" href=${next.path} rel="next"><span><small>${this.t('next')}</small><b>${name(next)}</b></span>${ic('arrow_forward', 'arrow')}</a>` : ''}
                </div>
                ${others.length ? html`<div class="more">${others.map(a => html`<a href=${a.path} style="--a:${a.color}">${ic(a.icon)}${name(a)}</a>`)}</div>` : ''}
            </nav></div>`;
    }
}

customElements.get('bb-related') || customElements.define('bb-related', BbRelated);

/** The app whose page a link opens (/al-haml/#weeks → the pregnancy app), or undefined. */
export const appByHref = href => {
    const path = String(href || '').split(/[?#]/)[0];
    return APPS.find(a => a.path === path);
};
