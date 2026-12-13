import { html, css } from './lit.js';
import { I18nElement } from './i18n.js';
import { base, icon } from './ui.js';
import { store } from './store.js';
import { appById } from './apps.js';
import { canInstall, installApp, installed, isIOS, keepOffline, onInstallChange } from './pwa.js';

// <bb-offline-card> (in the profile, /profile/#offline): install the site as an app, and keep the essentials for
// offline use — the Quran in the script you read (and the translation of your language), the adhkar, Hisn al-Muslim,
// prayer times, Qibla, the tasbih, and the apps you used lately. Pages opened once are kept anyway (sw.js).
// "bb.offline.at" = when the essentials were last kept.
const PAGES = ['/', '/al-quran-al-karim/', '/adhkar-as-sabah/', '/adhkar-al-masa/', '/adhkar-bad-as-salat/', '/hisn-al-muslim/',
    '/mawaqit-as-salat/', '/ittijah-al-qibla/', '/al-misbaha/', '/al-an/', '/profile/'];
const TR = { en: 'eng-ummmuhammad', fr: 'fra-muhammadhamidul' };

export class OfflineCard extends I18nElement {
    static properties = { step: { state: true } };

    static strings = {
        en: { title: 'Offline and on your home screen', install: 'Install the app', installed: 'Opened as an installed app.',
            ios: 'On iPhone and iPad: tap Share, then «Add to Home Screen».', other: 'In your browser’s menu: «Install app» or «Add to Home screen».',
            keep: 'Keep the essentials offline', again: 'Update the offline copy', keeping: 'Keeping… {a} / {b}', done: 'Kept for offline: {d}.',
            what: 'The Quran (your script and the translation of your language), the morning and evening adhkar, Hisn al-Muslim, prayer times, Qibla, the tasbih and the apps you used lately. Every page you open is kept too. Recitations need a connection.',
            none: 'This browser cannot keep pages for offline use.' },
        ar: { title: 'دون اتصال، وعلى شاشتك الرئيسية', install: 'ثبّت التطبيق', installed: 'مفتوح تطبيقًا مثبّتًا.',
            ios: 'على آيفون وآيباد: اضغط «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».', other: 'من قائمة المتصفح: «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
            keep: 'احفظ الأساسيات للاستعمال دون اتصال', again: 'حدّث النسخة المحفوظة', keeping: 'جارٍ الحفظ… {a} / {b}', done: 'محفوظة للاستعمال دون اتصال: {d}.',
            what: 'القرآن (بالرسم الذي تقرأ به وترجمة لغتك)، وأذكار الصباح والمساء، وحصن المسلم، ومواقيت الصلاة، والقبلة، والمسبحة، والتطبيقات التي استعملتها مؤخرًا. وكل صفحة تفتحها تُحفظ أيضًا. أما التلاوات فتحتاج اتصالًا.',
            none: 'هذا المتصفح لا يحفظ الصفحات للاستعمال دون اتصال.' },
        fr: { title: 'Hors ligne et sur ton écran d’accueil', install: 'Installer l’application', installed: 'Ouverte comme application installée.',
            ios: 'Sur iPhone et iPad : touche Partager, puis « Sur l’écran d’accueil ».', other: 'Dans le menu du navigateur : « Installer l’application » ou « Ajouter à l’écran d’accueil ».',
            keep: 'Garder l’essentiel hors ligne', again: 'Mettre à jour la copie hors ligne', keeping: 'Enregistrement… {a} / {b}', done: 'Gardé hors ligne : {d}.',
            what: 'Le Coran (ton écriture et la traduction de ta langue), les adhkar du matin et du soir, Hisn al-Mouslim, les heures de prière, la Qibla, le tasbih et les applications utilisées récemment. Chaque page ouverte est gardée aussi. Les récitations demandent une connexion.',
            none: 'Ce navigateur ne peut pas garder les pages hors ligne.' }
    };

    static styles = [base, css`
        :host { display: block; }
        .card { padding: 16px; display: grid; gap: 10px; }
        h3 { margin: 0; font-size: 1rem; display: flex; gap: 8px; align-items: center; }
        h3 .icon { color: var(--bb-primary); }
        p, small { margin: 0; line-height: 1.7; color: var(--bb-muted); font-size: .88rem; }
        .row { display: flex; flex-wrap: wrap; gap: 8px; }
        .bar { height: 6px; border-radius: 999px; background: var(--bb-surface-2); overflow: hidden; }
        .bar i { display: block; height: 100%; background: var(--bb-primary); transition: width .3s; }
    `];

    constructor() { super(); this.step = null; }

    connectedCallback() { super.connectedCallback(); this._off = onInstallChange(() => this.requestUpdate()); }
    disconnectedCallback() { this._off?.(); super.disconnectedCallback(); }

    async keep() {
        const prefs = store.get('quran.prefs', {}), script = prefs.script || 'ara-quranuthmanihaf';
        const eds = [script, ...(TR[this.lang] ? [TR[this.lang]] : [])];
        const files = ['/api/quran/surahs.json', '/api/quran/editions.json', '/api/azkar/azkar.json', '/api/hisn/hisnulmuslim.json', '/api/hisn/chapters.json', '/api/hisn/sharh-map.json',
            ...eds.flatMap(e => Array.from({ length: 114 }, (_, i) => `/api/quran/editions/${e}/${i + 1}.json`))];
        const recent = Object.keys(store.get('progress', {})).map(id => appById(id)?.path).filter(Boolean).slice(0, 12);
        const pages = [...new Set([...PAGES, ...recent])];
        this.step = [0, pages.length + files.length];
        const ok = await keepOffline(pages, files, (a, b) => { this.step = [a, b]; });
        this.step = null;
        if (ok) store.set('offline.at', Date.now());
    }

    render() {
        const sw = 'serviceWorker' in navigator, at = store.get('offline.at', 0);
        return html`<section class="card" id="offline">
            <h3>${icon('offline_pin')}${this.t('title')}</h3>
            ${installed() ? html`<p>${icon('check_circle')} ${this.t('installed')}</p>`
                : canInstall() ? html`<div class="row"><button class="btn" @click=${async () => { await installApp(); this.requestUpdate(); }}>${icon('install_mobile')}${this.t('install')}</button></div>`
                : html`<p>${isIOS() ? this.t('ios') : this.t('other')}</p>`}
            ${!sw ? html`<p>${this.t('none')}</p>`
                : this.step ? html`<small>${this.t('keeping', { a: this.num(this.step[0]), b: this.num(this.step[1]) })}</small><div class="bar"><i style="width:${Math.round(this.step[0] / this.step[1] * 100)}%"></i></div>`
                : html`<div class="row"><button class="btn ghost" @click=${() => this.keep()}>${icon('download_for_offline')}${this.t(at ? 'again' : 'keep')}</button></div>
                    ${at ? html`<small>${icon('check')} ${this.t('done', { d: new Intl.DateTimeFormat(this.locale('gregory'), { dateStyle: 'medium' }).format(at) })}</small>` : ''}`}
            <small>${this.t('what')}</small>
        </section>`;
    }
}

customElements.get('bb-offline-card') || customElements.define('bb-offline-card', OfflineCard);
