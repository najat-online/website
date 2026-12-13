import { html, css } from './lit.js';
import { I18nElement, pick } from './i18n.js';
import { base, icon, loadingView } from './ui.js';
import { fetchJson } from './net.js';
import { copyText, shareContent } from './share.js';

/**
 * <bb-hadith-modal>: shows a hadith over the page instead of leaving it, like <bb-verse-modal> for
 * the Quran. open(collection, number) finds the book that holds the number in /api/hadith
 * (Muslim by its usual Arabic numbering), then shows the Arabic with the English or French text.
 * openHadith() and openVerse() use one modal of each kind on the page, so any link can call them.
 */
const API = '/api/hadith/editions';
let collections = null;

export class BbHadithModal extends I18nElement {
    static properties = {
        c: { state: true },
        h: { state: true },
        item: { state: true },
        failed: { state: true }
    };

    static strings = {
        en: { openHadith: 'Open in Hadith', notFound: 'This hadith could not be found.' },
        ar: { openHadith: 'افتح في الحديث', notFound: 'تعذّر العثور على هذا الحديث.' },
        fr: { openHadith: 'Ouvrir dans Hadith', notFound: 'Ce hadith est introuvable.' }
    };

    static styles = [base, css`
        :host { display: contents; }
        .scrim { position: fixed; inset: 0; z-index: 80; background: rgba(0, 0, 0, .4); animation: fade .2s; }
        .modal {
            position: fixed; z-index: 81; inset-inline: 0; bottom: 0; margin: 0 auto;
            width: min(100%, 640px); max-height: 86dvh; display: grid; grid-template-rows: auto minmax(0, 1fr) auto;
            background: var(--bb-elevated); color: var(--bb-text); border-radius: var(--bb-radius-lg) var(--bb-radius-lg) 0 0;
            box-shadow: var(--bb-shadow-lg); animation: up .25s var(--bb-ease);
        }
        @media (min-width: 700px) { .modal { bottom: auto; top: 8dvh; border-radius: var(--bb-radius-lg); } }
        header { display: flex; align-items: center; gap: 10px; padding: 14px 16px 10px; border-bottom: 1px solid var(--bb-border); }
        header h2 { flex: 1; font-size: var(--bb-h2, 1.05rem); min-width: 0; }
        .body { overflow-y: auto; padding: 14px 18px 16px; overscroll-behavior: contain; display: grid; gap: 12px; }
        .ar { font-family: var(--bb-font-ar); font-size: 1.3rem; line-height: 2; direction: rtl; text-align: right; }
        .tr { line-height: 1.7; opacity: .86; }
        .grade { justify-self: start; font-size: .78rem; font-weight: 700; padding: 2px 10px; border-radius: 999px; color: var(--bb-primary-strong); background: var(--bb-primary-soft); }
        .state { padding: 24px 0; }
        footer { display: flex; flex-wrap: wrap; gap: 8px; padding: 10px 16px calc(12px + env(safe-area-inset-bottom)); border-top: 1px solid var(--bb-border); }
        footer .btn { flex: 1; min-width: 0; justify-content: center; }
        @keyframes fade { from { opacity: 0; } }
        @keyframes up { from { transform: translateY(24px); opacity: 0; } }
    `];

    constructor() {
        super();
        this.c = null;
        this._onKey = e => e.key === 'Escape' && this.close();
    }

    get link() {
        return `/al-hadith-an-nabawi/?c=${this.c}&h=${this.h}`;
    }

    async open(c, h) {
        this.c = c;
        this.h = h;
        this.item = null;
        this.failed = false;
        document.addEventListener('keydown', this._onKey);
        try {
            collections ||= await fetchJson('/api/hadith/collections.json');
            const col = collections.find(x => x.id === c);
            let path = '';
            if (!col.whole) {
                // Some books' ranges overlap (al-Tirmidhi, Ibn Majah): take the narrowest that holds h.
                const [lo, hi] = col.arabic ? [1, 2] : [2, 3];
                const s = (col.arabic || col.sections).filter(x => x[lo] <= h && h <= x[hi]).sort((x, y) => (x[hi] - x[lo]) - (y[hi] - y[lo]))[0];
                if (!s) throw new Error('no book');
                path = `/sections/${s[0]}`;
            }
            const l = this.lang === 'fr' && col.fr ? 'fra' : 'eng';
            const [ar, tr] = await Promise.all([
                fetchJson(`${API}/ara-${c}${path}.json`),
                fetchJson(`${API}/${l}-${c}${path}.json`).catch(() => null)
            ]);
            const key = x => Math.floor(Number(col.arabic ? x.arabicnumber : x.hadithnumber));
            const alias = ALIAS[`${c}:${h}`];
            const a = ar.hadiths.find(x => (alias ? x.hadithnumber === alias : key(x) === h) && x.text?.trim());
            if (!a) throw new Error('no hadith');
            const t = tr?.hadiths.find(x => x.hadithnumber === a.hadithnumber);
            const grade = a.grades?.[0] || t?.grades?.[0];
            if (this.c !== c || this.h !== h) return;
            this.item = {
                ar: a.text.trim(),
                tr: t?.text?.trim() || '',
                name: pick(col.name, this.lang),
                grade: grade ? `${grade.grade}${grade.name ? ` (${grade.name})` : ''}` : ''
            };
        } catch (err) {
            console.warn('Hadith not found:', c, h, err.message);
            this.failed = true;
        }
    }

    close() {
        this.c = null;
        document.removeEventListener('keydown', this._onKey);
    }

    copy() {
        const x = this.item;
        copyText([x.ar, x.tr, `${x.name} ${this.digitsIn(this.h)}`, new URL(this.link, location.href).href].filter(Boolean).join('\n\n'));
    }

    share() {
        const x = this.item;
        shareContent({ title: `${x.name} ${this.digitsIn(this.h)}`, text: [x.ar, x.tr].filter(Boolean).join('\n\n'), url: new URL(this.link, location.href).href });
    }

    render() {
        if (!this.c) return '';
        const x = this.item;
        return html`
            <div class="scrim" @click=${() => this.close()}></div>
            <section class="modal" role="dialog" aria-modal="true">
                <header>
                    <h2>${x ? `${x.name} ${this.digitsIn(this.h)}` : this.digitsIn(this.h)}</h2>
                    <button class="icon-btn" @click=${() => this.close()} aria-label=${this.t('close')} title=${this.t('close')}>${icon('close')}</button>
                </header>
                <div class="body">
                    ${this.failed ? html`<p class="state">${this.t('notFound')}</p>`
                        : !x ? loadingView(this.t)
                        : html`
                            <p class="ar" lang="ar" dir="rtl">${x.ar}</p>
                            ${x.tr && this.lang !== 'ar' ? html`<p class="tr">${x.tr}</p>` : ''}
                            ${x.grade ? html`<span class="grade">${x.grade}</span>` : ''}`}
                </div>
                <footer>
                    <a class="btn" href=${this.link}>${icon('menu_book')}${this.t('openHadith')}</a>
                    <button class="btn ghost" ?disabled=${!x} @click=${() => this.copy()}>${icon('content_copy')}${this.t('copy')}</button>
                    <button class="icon-btn" ?disabled=${!x} @click=${() => copyText(new URL(this.link, location.href).href, this.t('linkCopied'))} title=${this.t('copyLink')} aria-label=${this.t('copyLink')}>${icon('link')}</button>
                    <button class="icon-btn" ?disabled=${!x} @click=${() => this.share()} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
                </footer>
            </section>`;
    }
}

customElements.get('bb-hadith-modal') || customElements.define('bb-hadith-modal', BbHadithModal);

/** The one modal of a kind on the page, added to <body> the first time it is needed. */
function single(tag) {
    return document.body.querySelector(`:scope > ${tag}`) || document.body.appendChild(document.createElement(tag));
}

// Usual numbers the upstream data files elsewhere: Muslim 1256 is under 1255, and 3009 is inside the long hadith
// of Jabir kept as one unnumbered entry. Usual number → the entry's hadithnumber (in the same book).
export const ALIAS = { 'muslim:1256': 3037, 'muslim:3009': 7512 };

export function openHadith(c, h) {
    single('bb-hadith-modal').open(c, h);
}

export async function openVerse(s, from, to = from) {
    await import('./verse-modal.js');
    single('bb-verse-modal').open(s, from, to);
}
