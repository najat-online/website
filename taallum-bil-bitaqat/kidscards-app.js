import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { appById } from '../lib/apps.js';
import { store, saveProgress } from '../lib/store.js';
import { DECKS } from '../lib/kids-cards.js';
import { KidspillarsApp } from '../arkan-al-islam-wal-iman/kidspillars-app.js';
import { KidsurahsApp } from '../qisar-as-suwar-lil-atfal/kidsurahs-app.js';
import { DuakidsApp } from '../adiya-lil-atfal/duakids-app.js';
import { KidsduasApp } from '../adiya-ukhra-lil-atfal/kidsduas-app.js';
import { KidsadabApp } from '../adab-al-atfal/kidsadab-app.js';
import { WildaniyyaApp } from '../al-arbaun-al-wildaniyya/wildaniyya-app.js';

// Kids' cards (/taallum-bil-bitaqat/): the flashcard decks in the order a child learns them — the pillars,
// the short surahs, the daily duas, more duas, manners, the forty hadiths — each with how many cards are learnt on this device.
const SIZE = { kidspillars: KidspillarsApp, kidsurahs: KidsurahsApp, duakids: DuakidsApp, kidsduas: KidsduasApp, kidsadab: KidsadabApp, wildaniyya: WildaniyyaApp };

export class KidscardsApp extends I18nElement {
    static strings = {
        en: { lead: 'Six decks of cards to learn with the family, one step after another. Tap a deck to start.', step: 'Step {n}', learnt: '{a} of {b} learnt', more: 'Also for children', reset: 'Start again' },
        ar: { lead: 'ست مجموعات من البطاقات للتعلّم مع الأهل، خطوةً بعد خطوة. اضغط على مجموعة لتبدأ.', step: 'الخطوة {n}', learnt: 'حفظت {a} من {b}', more: 'وأيضاً للأطفال', reset: 'البدء من جديد' },
        fr: { lead: 'Six jeux de cartes à apprendre en famille, étape après étape. Touche un jeu pour commencer.', step: 'Étape {n}', learnt: '{a} sur {b} apprises', more: 'Aussi pour les enfants', reset: 'Recommencer' }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; }
        main { max-width: 640px; margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
        .lead { margin-bottom: 4px; }
        .deck { display: grid; grid-template-columns: 48px 1fr auto; gap: 14px; align-items: center; padding: 14px 16px;
            color: inherit; text-decoration: none; transition: border-color .2s, transform .2s; }
        .deck:hover { border-color: var(--k); transform: translateY(-1px); }
        .deck .logo { width: 48px; height: 48px; border-radius: var(--bb-radius); display: grid; place-items: center;
            color: #fff; background: var(--k); }
        .deck .txt { display: grid; gap: 4px; min-width: 0; }
        .deck small { color: var(--bb-muted); font-size: .8rem; }
        .deck .step { color: var(--k); font-weight: 700; font-size: .75rem; letter-spacing: .03em; text-transform: uppercase; }
        .deck p { color: var(--bb-muted); font-size: .88rem; line-height: 1.55; }
        .track { height: 6px; border-radius: 999px; background: var(--bb-surface-2); overflow: hidden; }
        .track i { display: block; height: 100%; background: var(--k); transition: width .3s; }
        h2 { font-size: var(--bb-h2, 1.05rem); margin-top: 10px; }
        .more { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); gap: 10px; }
        .more a { display: flex; gap: 12px; align-items: center; padding: 12px 14px; color: inherit; text-decoration: none; }
        .more .txt { display: grid; gap: 2px; min-width: 0; }
        .more small { color: var(--bb-muted); font-size: .8rem; line-height: 1.5; }
        .more .logo { width: 40px; height: 40px; border-radius: var(--bb-radius); display: grid; place-items: center; color: #fff; background: var(--k); flex: none; }
    `];

    connectedCallback() {
        super.connectedCallback();
        saveProgress('kidscards', { ar: 'تعلّم بالبطاقات', en: 'Learn with cards', fr: 'Apprendre avec des cartes' });
    }

    deck(d, n) {
        const a = appById(d.id), L = this.lang;
        const total = SIZE[d.id]?.cards?.length || 0;
        if (!total) return '';
        const learnt = Math.min(total, store.get(`${d.id}.learnt`, []).length);
        return html`
            <a class="deck card ${learnt === total ? 'done' : ''}" href=${a.path} style="--k:${a.color}">
                <span class="logo">${icon(learnt === total ? 'check' : a.icon)}</span>
                <span class="txt">
                    <span class="step">${this.t('step', { n: this.num(n) })}</span>
                    <b>${pick(a.name, L)}</b>
                    <p>${pick(a.desc, L)}</p>
                    <span class="track"><i style="width:${(learnt / total) * 100}%"></i></span>
                    <small>${this.t('learnt', { a: this.num(learnt), b: this.num(total) })}</small>
                </span>
                ${icon('chevron_right', 'flip')}
            </a>`;
    }

    render() {
        const L = this.lang;
        return html`
            <bb-app-bar app="kidscards"></bb-app-bar>
            <main>
                <p class="lead">${this.t('lead')}</p>
                ${DECKS.map((d, k) => this.deck(d, k + 1))}
                <h2>${this.t('more')}</h2>
                <div class="more">${['kids', 'quiz'].map(id => {
                    const a = appById(id);
                    return html`<a class="card" href=${a.path} style="--k:${a.color}"><span class="logo">${icon(a.icon)}</span>
                        <span class="txt"><b>${pick(a.name, L)}</b><small>${pick(a.desc, L)}</small></span></a>`;
                })}</div>
            </main>`;
    }
}

customElements.get('kidscards-app') || customElements.define('kidscards-app', KidscardsApp);
