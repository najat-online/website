import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { APPS, GROUPS, isShown } from '../lib/apps.js';
import { SITE_CREDITS, APP_CREDITS } from '../lib/credits.js';
import { BRAND, REPORT_EMAIL, reportMail } from '../lib/brand.js';

// Sources and credits: where every app's content comes from, in one place.
export class CreditsApp extends I18nElement {
    static strings = {
        en: {
            title: 'Sources and credits',
            intro: `${BRAND.en} gathers the work of many people and websites. Here is where the content of each app comes from. May Allah reward them.`,
            everywhere: 'Used across the site', open: 'Open the app'
        },
        ar: {
            title: 'المصادر والشكر',
            intro: `يجمع ${BRAND.ar} جهود كثير من الأفراد والمواقع. هذه مصادر محتوى كل تطبيق، جزى الله أصحابها خيراً.`,
            everywhere: 'مستخدمة في الموقع كله', open: 'افتح التطبيق'
        },
        fr: {
            title: 'Sources et remerciements',
            intro: `${BRAND.en} rassemble le travail de nombreuses personnes et de nombreux sites. Voici d’où vient le contenu de chaque application. Qu’Allah les récompense.`,
            everywhere: 'Utilisé dans tout le site', open: 'Ouvrir l’application'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) 64px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
        h2 { font-size: var(--bb-h2, 1.05rem); margin-top: 8px; }
        .app { padding: 16px; display: grid; gap: 10px; scroll-margin-top: calc(var(--bb-bar-h) + 12px); }
        .app:target { border-color: var(--app-color); box-shadow: 0 0 0 3px color-mix(in srgb, var(--app-color) 25%, transparent); }
        .app header { display: flex; align-items: center; gap: 12px; }
        .app header strong { flex: 1; font-size: 1.05rem; }
        .report p { margin: 10px 0 14px; color: var(--bb-muted); line-height: 1.7; }
        .report .btn { width: fit-content; direction: ltr; }
        .logo { width: 38px; height: 38px; border-radius: var(--bb-radius); display: grid; place-items: center; color: #fff; background: var(--app-color); flex: none; }
        .app header a { color: var(--bb-muted); font-size: .85rem; display: inline-flex; align-items: center; gap: 2px; }
        ul { list-style: none; display: grid; gap: 8px; }
        li { display: grid; gap: 2px; padding-inline-start: 50px; }
        li .src { font-weight: 600; overflow-wrap: anywhere; }
        li a.src { color: var(--bb-primary); }
        li small { color: var(--bb-muted); line-height: 1.6; }
        @media (max-width: 520px) { li { padding-inline-start: 0; } }
    `];

    firstUpdated() {
        // Opened from an app's settings (/credits/#hadith): bring its card into view.
        const id = decodeURIComponent(location.hash.slice(1));
        if (id) requestAnimationFrame(() => this.renderRoot.getElementById(id)?.scrollIntoView({ block: 'start' }));
    }

    renderSources(list) {
        return html`
            <ul>
                ${list.map(s => html`
                    <li>
                        ${s.url ? html`<a class="src" href=${s.url} target="_blank" rel="noopener" dir="auto">${s.name}</a>`
                            : html`<span class="src" dir="auto">${s.name}</span>`}
                        <small>${pick(s.what, this.lang)}</small>
                    </li>`)}
            </ul>`;
    }

    render() {
        return html`
            <bb-app-bar app="credits" heading=${this.t('title')}></bb-app-bar>
            <main>
                <p class="intro">${this.t('intro')}</p>
                <section class="app card report" id="report" style="--app-color:var(--bb-primary)">
                    <header><span class="logo">${icon('mail')}</span><strong>${this.t('report')}</strong></header>
                    <p>${this.t('reportHint')}</p>
                    <a class="btn" href=${reportMail(this.lang, this.t('title'))}>${icon('mail')}${REPORT_EMAIL}</a>
                </section>
                ${GROUPS.map(g => html`
                    <h2>${pick(g.name, this.lang)}</h2>
                    ${APPS.filter(a => a.group === g.id && APP_CREDITS[a.id] && isShown(a)).map(a => html`
                        <section class="app card" id=${a.id} style="--app-color:${a.color}">
                            <header>
                                <span class="logo">${icon(a.icon)}</span>
                                <strong>${pick(a.name, this.lang)}</strong>
                                <a href=${a.path}>${this.t('open')}${icon('chevron_right', 'flip')}</a>
                            </header>
                            ${this.renderSources(APP_CREDITS[a.id])}
                        </section>`)}`)}
                <h2>${this.t('everywhere')}</h2>
                <section class="app card" id="site" style="--app-color:var(--bb-primary)">
                    ${this.renderSources(SITE_CREDITS)}
                </section>
            </main>
        `;
    }
}

customElements.get('credits-app') || customElements.define('credits-app', CreditsApp);
