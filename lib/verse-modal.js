import { html, css } from './lit.js';
import { I18nElement, num } from './i18n.js';
import { base, icon, loadingView } from './ui.js';
import { fetchJson } from './net.js';
import { copyText, shareContent } from './share.js';
import { shareImage } from './share-image.js';
import { toggleSaved, isSaved } from './saved.js';
import { verseRef } from './verse-links.js';

/**
 * <bb-verse-modal>: shows Quran verses over the page instead of leaving it.
 * Call open(surah, from, to). The Arabic text and the translations of the
 * texts shown (Arabic / English / French setting) come from /api/quran.
 */
const API = '/api/quran';
const EDITIONS = { ar: 'ara-quranuthmanihaf', en: 'eng-ummmuhammad', fr: 'fra-muhammadhamidul' };
const MAX = 40; // verses shown at once; longer ranges continue in the Quran reader

export class BbVerseModal extends I18nElement {
    static properties = {
        surah: { state: true },
        from: { state: true },
        to: { state: true },
        verses: { state: true },
        failed: { state: true }
    };

    static strings = {
        en: { openQuran: 'Open in the Quran', tafsir: 'Tafsir', surah: 'Surah', more: '{n} more verses in the Quran reader' },
        ar: { openQuran: 'افتح في المصحف', tafsir: 'التفسير', surah: 'سورة', more: 'وبقية الآيات ({n}) في المصحف' },
        fr: { openQuran: 'Ouvrir dans le Coran', tafsir: 'Tafsir', surah: 'Sourate', more: '{n} versets de plus dans le Coran' }
    };

    static styles = [base, css`
        :host { display: contents; }
        .scrim { position: fixed; inset: 0; z-index: 80; background: rgba(0, 0, 0, .4); animation: fade .2s; }
        .modal {
            position: fixed; z-index: 81; inset-inline: 0; bottom: 0; margin: 0 auto;
            width: min(100%, 640px); max-height: 86dvh; display: grid; grid-template-rows: auto minmax(0, 1fr) auto;
            background: var(--bb-elevated); border-radius: var(--bb-radius-lg) var(--bb-radius-lg) 0 0;
            box-shadow: var(--bb-shadow-lg); animation: up .25s var(--bb-ease);
        }
        @media (min-width: 700px) { .modal { bottom: auto; top: 8dvh; border-radius: var(--bb-radius-lg); } }
        header { display: flex; align-items: center; gap: 10px; padding: 14px 16px 10px; border-bottom: 1px solid var(--bb-border); }
        header h2 { flex: 1; font-size: var(--bb-h2, 1.05rem); }
        header h2 .q { font-family: var(--bb-font-quran); font-size: 1.35rem; font-weight: 400; }
        .body { overflow-y: auto; padding: 8px 18px 16px; overscroll-behavior: contain; }
        .verse { padding: 14px 0; border-bottom: 1px solid var(--bb-border); display: grid; gap: 8px; }
        .verse:last-child { border-bottom: 0; }
        .ar { font-family: var(--bb-font-quran); font-size: 1.7rem; line-height: 2.1; direction: rtl; text-align: right; }
        .mark { color: var(--bb-primary); white-space: nowrap; padding: 0 .1em; }
        .tr { line-height: 1.7; color: var(--bb-text); opacity: .86; }
        .tr .tag { font-size: .7rem; font-weight: 700; padding: 0 6px; margin-inline-end: 6px; border-radius: 6px; color: var(--bb-primary-strong); background: var(--bb-primary-soft); }
        .more { color: var(--bb-muted); text-align: center; padding: 10px 0 0; font-size: .9rem; }
        footer { display: flex; flex-wrap: wrap; gap: 8px; padding: 10px 16px calc(12px + env(safe-area-inset-bottom)); border-top: 1px solid var(--bb-border); }
        footer .btn { flex: 1; min-width: 0; justify-content: center; }
        @keyframes fade { from { opacity: 0; } }
        @keyframes up { from { transform: translateY(24px); opacity: 0; } }
    `];

    constructor() {
        super();
        this.surah = 0;
        this._onKey = e => e.key === 'Escape' && this.close();
    }

    get isOpen() {
        return this.surah > 0;
    }

    async open(surah, from, to = from) {
        this.surah = surah;
        this.from = from;
        this.to = Math.max(from, to);
        this.verses = null;
        this.failed = false;
        document.addEventListener('keydown', this._onKey);
        document.documentElement.style.overflow = 'hidden';
        const shown = this.shown(['ar', 'en', 'fr']);
        try {
            const [meta, ...eds] = await Promise.all([
                fetchJson(`${API}/surahs.json`),
                ...shown.map(l => fetchJson(`${API}/editions/${EDITIONS[l]}/${surah}.json`))
            ]);
            if (this.surah !== surah) return;
            this.meta = meta.surahs[surah - 1];
            const last = Math.min(this.to, this.from + MAX - 1, this.meta.verses);
            this.verses = [];
            for (let n = this.from; n <= last; n++) {
                this.verses.push({ n, texts: shown.map((l, i) => [l, eds[i].chapter[n - 1]?.text || '']) });
            }
        } catch (err) {
            console.error('Failed to load the verses:', err);
            this.failed = true;
        }
    }

    close() {
        this.surah = 0;
        document.removeEventListener('keydown', this._onKey);
        document.documentElement.style.overflow = '';
    }

    get ref() {
        const r = this.from === this.to ? num(this.from, this.lang) : `${num(this.from, this.lang)}–${num(this.to, this.lang)}`;
        return `${num(this.surah, this.lang)}:${r}`;
    }

    /** The reference written the same way as everywhere else (lib/verse-links.js). */
    get fullRef() {
        return this.meta ? verseRef(this.meta, this.from, this.to, this.lang) : this.ref;
    }

    copy() {
        const text = this.verses.map(v => v.texts.map(([, t]) => t).filter(Boolean).join('\n')).join('\n\n');
        return copyText(`${text}\n\n[${this.fullRef}]`);
    }

    get link() {
        return `/al-quran-al-karim/?chapter=${this.surah}&verse=${this.from}&mode=translation`;
    }

    share() {
        const text = this.verses.map(v => v.texts.map(([, t]) => t).filter(Boolean).join('\n')).join('\n\n');
        shareContent({ title: this.fullRef, text: `${text}\n\n[${this.fullRef}]`, url: new URL(this.link, location.href).href });
    }

    texts(lang) {
        return (this.verses || []).map(v => v.texts.find(([l]) => l === lang)?.[1] || '').filter(Boolean).join(' ');
    }

    image() {
        const ar = this.texts('ar');
        const sub = this.lang !== 'ar' ? this.texts(this.lang) : '';
        shareImage({ text: ar || sub, sub: ar ? sub : '', ref: this.fullRef, quran: !!ar });
    }

    save() {
        toggleSaved({ url: this.link, app: 'quran', title: this.fullRef, text: this.texts('ar') || this.texts(this.lang), ref: this.ref });
        this.requestUpdate();
    }

    render() {
        if (!this.isOpen) return '';
        const rest = this.meta ? Math.min(this.to, this.meta.verses) - this.from + 1 - (this.verses?.length || 0) : 0;
        return html`
            <div class="scrim" @click=${() => this.close()}></div>
            <section class="modal" role="dialog" aria-modal="true" aria-label=${this.fullRef}>
                <header>
                    <h2>${this.fullRef}</h2>
                    <button class="icon-btn" @click=${() => this.close()} aria-label=${this.t('close')} title=${this.t('close')}>${icon('close')}</button>
                </header>
                <div class="body">
                    ${this.failed ? html`<p class="more">${this.t('error')}</p>`
                        : !this.verses ? loadingView(this.t.bind(this))
                        : html`
                            ${this.verses.map(v => html`
                                <div class="verse">
                                    ${v.texts.map(([l, text]) => l === 'ar'
                                        ? html`<p class="ar" lang="ar">${text} <span class="mark">﴿${num(v.n, 'ar')}﴾</span></p>`
                                        : html`<p class="tr" lang=${l}><span class="tag">${l.toUpperCase()}</span>${text} (${this.num(v.n)})</p>`)}
                                </div>`)}
                            ${rest > 0 ? html`<p class="more">${this.t('more', { n: this.num(rest) })}</p>` : ''}`}
                </div>
                <footer>
                    <a class="btn" href=${this.link}>${icon('menu_book')}${this.t('openQuran')}</a>
                    <a class="btn ghost" href=${`/at-tafsir/?s=${this.surah}&v=${this.from}`}>${icon('import_contacts')}${this.t('tafsir')}</a>
                    <button class="btn ghost" ?disabled=${!this.verses} @click=${() => this.copy()}>${icon('content_copy')}${this.t('copy')}</button>
                    <button class="icon-btn" ?disabled=${!this.verses} @click=${() => this.share()} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
                    <button class="icon-btn" ?disabled=${!this.verses} @click=${() => this.image()} title=${this.t('shareImage')} aria-label=${this.t('shareImage')}>${icon('image')}</button>
                    <button class="icon-btn" ?disabled=${!this.verses} @click=${() => this.save()} title=${this.t('save')} aria-label=${this.t('save')}>${icon(isSaved(this.link) ? 'bookmark_added' : 'bookmark', isSaved(this.link) ? 'fill' : '')}</button>
                </footer>
            </section>`;
    }
}

customElements.get('bb-verse-modal') || customElements.define('bb-verse-modal', BbVerseModal);
