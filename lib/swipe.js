import { html, css, keyed } from './lit.js';
import { I18nElement } from './i18n.js';
import { base, icon } from './ui.js';
import { fetchJson } from './net.js';
import { copyText, shareContent } from './share.js';
import { verseRef } from './verse-links.js';

// <bb-swipe>: read anything, at random. A full-screen layer over the page, opened from the top bar of every page:
// one passage per screen (a verse, a hadith, a duʿa, a Name of Allah, a benefit of the scholars, a saying of the
// salaf…) drawn at random from all the site's texts. Swipe up (or ↓, space, the wheel) for another; swipe down to go
// back. No timer: the reader decides. Closing (×, Escape or the phone's back button) returns to the page as it was.
// Each passage links to the page it comes from. The next passage is fetched in advance, so a swipe is instant.

const pick = list => list[Math.floor(Math.random() * list.length)];
// Short passages only, read at a glance: longer ones (a long chain of narrators, a long story) are drawn again.
const MAX_AR = 300;    // characters of the Arabic text
const MAX_SUB = 360;   // characters of the translation
const short = x => x.text?.trim() && x.text.length <= MAX_AR;
const cache = new Map();
const load = url => {
    if (!cache.has(url)) cache.set(url, fetchJson(url).catch(e => { cache.delete(url); throw e; }));
    return cache.get(url);
};
const L3 = (en, ar, fr) => ({ en, ar, fr });

// Each source draws one passage: { text (Arabic), sub (the translation), title, ref, href }.
// weight: how often it comes up; arOnly: Arabic texts, drawn less often when the site is read in English or French.
const SOURCES = [
    {
        id: 'quran', weight: 5, icon: 'menu_book', color: '#2f6f5e', name: L3('The Quran', 'القرآن الكريم', 'Le Coran'),
        async draw(lang) {
            const { surahs } = await load('/api/quran/surahs.json');
            let k = Math.floor(Math.random() * 6236), s = surahs[0];
            for (s of surahs) { if (k < s.verses) break; k -= s.verses; }
            const v = k + 1;
            const ed = { en: 'eng-ummmuhammad', fr: 'fra-muhammadhamidul' }[lang];
            const [ar, tr] = await Promise.all([load(`/api/quran/editions/ara-quranuthmanihaf/${s.n}.json`), ed ? load(`/api/quran/editions/${ed}/${s.n}.json`) : null]);
            return {
                text: ar.chapter[k].text, sub: tr?.chapter[k]?.text, quran: true,
                ref: L3(verseRef(s, v, v, 'en'), verseRef(s, v, v, 'ar'), verseRef(s, v, v, 'fr')), href: `/al-quran-al-karim/?chapter=${s.n}&verse=${v}`
            };
        }
    },
    {
        id: 'hadith', weight: 4, icon: 'format_quote', color: '#7a5a2e', name: L3('Hadith', 'الحديث النبوي', 'Hadith'),
        async draw(lang) {
            const cols = await load('/api/hadith/collections.json');
            const c = cols.find(x => x.id === pick(['bukhari', 'muslim']));
            const sec = pick(c.sections.filter(x => x[3] >= x[2]));
            const tl = { en: 'eng', fr: 'fra' }[lang];
            const [ar, tr] = await Promise.all([load(`/api/hadith/editions/ara-${c.id}/sections/${sec[0]}.json`), tl ? load(`/api/hadith/editions/${tl}-${c.id}/sections/${sec[0]}.json`) : null]);
            const h = pick(ar.hadiths.filter(short));
            const t = tr?.hadiths.find(x => x.hadithnumber === h.hadithnumber);
            const n = c.id === 'muslim' ? h.arabicnumber ?? h.hadithnumber : h.hadithnumber;
            return {
                text: h.text, sub: t?.text, title: L3(sec[1], sec[4], sec[5] || sec[1]),
                ref: L3(`${c.name.en} ${n}`, `${c.name.ar} ${n}`, `${c.name.fr} ${n}`), href: `/al-hadith-an-nabawi/?c=${c.id}&h=${n}`
            };
        }
    },
    {
        id: 'forty', weight: 2, icon: 'auto_stories', color: '#6a4c8a', name: L3('The forty hadiths', 'الأربعون', 'Les quarante hadiths'),
        async draw(lang) {
            const c = pick([['nawawi', L3('Forty Hadith of an-Nawawi', 'الأربعون النووية', 'Les 40 hadiths d’an-Nawawi')], ['qudsi', L3('Forty Hadith Qudsi', 'الأربعون القدسية', 'Les 40 hadiths qudsi')]]);
            const tl = { en: 'eng', fr: 'fra' }[lang];
            const [ar, tr] = await Promise.all([load(`/api/hadith/editions/ara-${c[0]}.json`), tl ? load(`/api/hadith/editions/${tl}-${c[0]}.json`) : null]);
            const h = pick(ar.hadiths.filter(short));
            const t = tr?.hadiths.find(x => x.hadithnumber === h.hadithnumber);
            const n = h.hadithnumber;
            return {
                text: h.text, sub: t?.text,
                ref: L3(`${c[1].en} ${n}`, `${c[1].ar} ${n}`, `${c[1].fr} ${n}`), href: `/al-hadith-an-nabawi/?c=${c[0]}&n=${n}`
            };
        }
    },
    {
        id: 'duas', weight: 2, icon: 'volunteer_activism', color: '#3b6e8f', name: L3('Duʿas of the Quran', 'أدعية من القرآن', 'Invocations du Coran'),
        async draw(lang) {
            const d = pick(await load('/api/duas/duas.json'));
            const s = (await load('/api/quran/surahs.json')).surahs[d.surah - 1];
            const r = l => verseRef(s, d.from, d.to, l);
            return { text: d.ar, sub: lang === 'ar' ? '' : d[lang], quran: true, title: d.who, ref: L3(r('en'), r('ar'), r('fr')), href: `/al-quran-al-karim/?chapter=${d.surah}&verse=${d.from}` };
        }
    },
    {
        id: 'hisn', weight: 2, icon: 'shield_moon', color: '#914636', name: L3('Hisn al-Muslim', 'حصن المسلم', 'Hisn al-Muslim'),
        async draw(lang) {
            const d = pick(await load('/api/hisn/hisnulmuslim.json'));
            const en = (d.english || '').trim().split(/\n\s*\n/).pop();
            return {
                text: d.arabic.trim(), sub: lang === 'en' ? en : '', title: L3(d.title.replace(/^Chapter:\s*/, ''), '', ''),
                ref: L3(d.reference.replace(/^Reference\s*:\s*/, ''), d.reference.replace(/^Reference\s*:\s*Hisn al-Muslim/, 'حصن المسلم'), d.reference.replace(/^Reference\s*:\s*/, '')),
                href: '/hisn-al-muslim/'
            };
        }
    },
    {
        id: 'names', weight: 1, icon: 'auto_awesome', color: '#a0722a', name: L3('The Names of Allah', 'أسماء الله الحسنى', 'Les Noms d’Allah'),
        async draw(lang) {
            const n = pick(await load('/api/names/names.json'));
            return { text: n.ar, big: true, sub: lang === 'ar' ? n.meaning_ar : `${n.tr} — ${n[lang]}`, extra: lang === 'ar' ? '' : n.meaning_ar, href: '/al-asma-al-husna/' };
        }
    },
    {
        id: 'fawaid', weight: 3, arOnly: true, icon: 'lightbulb', color: '#5d6b2f', name: L3('Benefits of the scholars', 'فوائد العلماء', 'Bienfaits des savants'),
        async draw() {
            const f = pick([['ibnalqayyim', 'ابن القيم'], ['ibnrajab', 'ابن رجب'], ['ibnaljawzi', 'ابن الجوزي'], ['ghazali', 'الغزالي']]);
            const d = pick(await load(`/api/fawaid/${f[0]}.json`));
            return { text: d.t, ref: L3(`${f[1]} · ${d.r}`, `${f[1]} · ${d.r}`, `${f[1]} · ${d.r}`), href: '/fawaid-muntaqat/' };
        }
    },
    {
        id: 'salaf', weight: 2, arOnly: true, icon: 'history_edu', color: '#6b5a48', name: L3('The lives of the salaf', 'حياة السلف', 'La vie des salaf'),
        async draw() {
            const d = pick((await load('/api/salaf/salaf.json')).entries);
            return { text: d.text, title: L3(d.title, d.title, d.title), ref: L3(d.ref, d.ref, d.ref), href: '/hayat-as-salaf/' };
        }
    },
    {
        id: 'wasaya', weight: 1, arOnly: true, icon: 'campaign', color: '#2e6b6b', name: L3('Prophetic counsels', 'وصايا نبوية', 'Conseils prophétiques'),
        async draw() {
            const d = pick(await load('/api/wasaya/wasaya.json'));
            return { text: d.text, title: L3(d.title, d.title, d.title), ref: L3(d.ref, d.ref, d.ref), href: '/wasaya-nabawiyya/' };
        }
    }
];

export class BbSwipe extends I18nElement {
    static properties = { items: { state: true }, index: { state: true }, failed: { state: true }, dir: { state: true } };

    static strings = {
        en: { title: 'Swipe', hint: 'Swipe up for another', close: 'Close', copy: 'Copy', share: 'Share', open: 'Open its page', next: 'Another', prev: 'Previous', error: 'Could not load. Check your connection.', retry: 'Retry' },
        ar: { title: 'تصفّح', hint: 'اسحب للأعلى لترى غيره', close: 'إغلاق', copy: 'نسخ', share: 'مشاركة', open: 'افتح صفحته', next: 'غيره', prev: 'السابق', error: 'تعذّر التحميل. تحقّق من الاتصال.', retry: 'إعادة المحاولة' },
        fr: { title: 'Swipe', hint: 'Glisse vers le haut pour un autre', close: 'Fermer', copy: 'Copier', share: 'Partager', open: 'Ouvrir sa page', next: 'Un autre', prev: 'Précédent', error: 'Chargement impossible. Vérifie ta connexion.', retry: 'Réessayer' }
    };

    static styles = [base, css`
        :host { position: fixed; inset: 0; z-index: 90; display: block; color: #f6f1e4; --c: #2f6f5e;
            background: radial-gradient(120% 80% at 50% 0%, color-mix(in srgb, var(--c) 70%, #111) 0%, #14161c 70%); transition: background .4s; overscroll-behavior: contain; }
        .frame { position: absolute; inset: 0; display: grid; grid-template-rows: auto 1fr auto; max-width: 720px; margin: 0 auto;
            padding: calc(10px + env(safe-area-inset-top)) var(--bb-gutter) calc(12px + env(safe-area-inset-bottom)); }
        header { display: flex; align-items: center; gap: 10px; min-height: 48px; }
        header .src { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; background: rgba(255, 255, 255, .1); font-size: .88rem; font-weight: 600; }
        header .src .icon { font-size: 18px; color: color-mix(in srgb, var(--c) 40%, #fff); }
        header .sp { flex: 1; }
        .icon-btn { color: inherit; }
        .icon-btn:hover { background: rgba(255, 255, 255, .1); color: inherit; }
        .stage { position: relative; overflow: hidden; touch-action: pan-y; }
        .slide { position: absolute; inset: 0; overflow-y: auto; display: grid; align-content: safe center; gap: 18px; padding: 18px 4px; text-align: center;
            scrollbar-width: none; animation: in .32s var(--bb-ease, ease-out); }
        .slide::-webkit-scrollbar { display: none; }
        .slide.back { animation-name: inback; }
        @keyframes in { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
        @keyframes inback { from { opacity: 0; transform: translateY(-40px); } to { opacity: 1; transform: none; } }
        .title { font-size: .9rem; font-weight: 600; opacity: .75; }
        .ar { font-family: var(--bb-font-ar, inherit); font-size: clamp(1.25rem, 1.05rem + 1vw, 1.6rem); line-height: 2; direction: rtl; white-space: pre-line; }
        .ar.quran { font-family: var(--bb-font-quran, inherit); font-size: clamp(1.5rem, 1.2rem + 1.4vw, 2rem); line-height: 2.2; }
        .ar.big { font-family: var(--bb-font-quran, inherit); font-size: clamp(2.6rem, 2rem + 4vw, 4rem); line-height: 1.6; }
        .sub { font-size: 1.02rem; line-height: 1.8; opacity: .88; white-space: pre-line; }
        .extra { font-size: .95rem; line-height: 1.9; opacity: .8; direction: rtl; }
        cite { font-style: normal; font-size: .85rem; opacity: .65; }
        footer { display: grid; gap: 8px; justify-items: center; }
        footer .row { display: flex; gap: 6px; align-items: center; justify-content: center; flex-wrap: wrap; }
        footer a.open { display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 999px; color: inherit; text-decoration: none; background: rgba(255, 255, 255, .12); font-size: .9rem; }
        .hint { font-size: .8rem; opacity: .6; display: flex; align-items: center; gap: 4px; animation: nudge 1.8s ease-in-out infinite; }
        @keyframes nudge { 50% { transform: translateY(-4px); } }
        .nav { position: absolute; inset-inline-end: 4px; top: 50%; transform: translateY(-50%); display: grid; gap: 8px; }
        .nav button { width: 44px; height: 44px; border-radius: 50%; border: 0; background: rgba(255, 255, 255, .1); color: inherit; font-size: 1.3rem; cursor: pointer; }
        .nav button:disabled { opacity: .3; cursor: default; }
        @media (hover: none) { .nav { display: none; } }
        @media (hover: hover) { .slide { padding-inline: 56px; } }
        .state { display: grid; place-items: center; gap: 14px; align-content: center; height: 100%; text-align: center; }
        .dots { display: flex; gap: 6px; }
        .dots i { width: 8px; height: 8px; border-radius: 50%; background: currentColor; opacity: .5; animation: blink 1s infinite; }
        .dots i:nth-child(2) { animation-delay: .15s; } .dots i:nth-child(3) { animation-delay: .3s; }
        @keyframes blink { 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .slide, .hint, .dots i { animation: none; } }
    `];

    constructor() {
        super();
        this.items = [];
        this.index = -1;
        this.failed = false;
        this.dir = 'next';
        this._key = e => this.onKey(e);
        this._pop = () => this.close(true);
        this._wheelAt = 0;
    }

    connectedCallback() {
        super.connectedCallback();
        this._overflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = 'hidden';
        addEventListener('keydown', this._key);
        // The phone's back button closes the layer instead of leaving the page.
        history.pushState({ swipe: true }, '');
        addEventListener('popstate', this._pop);
        this.next();
    }

    disconnectedCallback() {
        document.documentElement.style.overflow = this._overflow || '';
        removeEventListener('keydown', this._key);
        removeEventListener('popstate', this._pop);
        super.disconnectedCallback();
    }

    firstUpdated() {
        this.renderRoot.querySelector('.close')?.focus();
    }

    close(fromHistory = false) {
        removeEventListener('popstate', this._pop);
        if (!fromHistory && history.state?.swipe) history.back();
        this.remove();
    }

    /** A random passage: a source by weight, then an item from it; a passage too long or empty is drawn again. */
    async draw() {
        const w = s => s.weight * (s.arOnly && this.lang !== 'ar' ? 0.4 : 1);
        for (let tries = 0; tries < 16; tries++) {
            let r = Math.random() * SOURCES.reduce((a, s) => a + w(s), 0), src = SOURCES[0];
            for (src of SOURCES) { r -= w(src); if (r < 0) break; }
            try {
                const it = await src.draw(this.lang);
                if (!short(it) || (it.sub && it.sub.length > MAX_SUB)) continue;
                if (this.items.slice(-30).some(x => x.text === it.text)) continue;
                return { ...it, src };
            } catch { /* try another source */ }
        }
        throw new Error('no passage');
    }

    async next() {
        if (this.index < this.items.length - 1) { this.dir = 'next'; this.index++; this.prefetch(); return; }
        if (this._busy) return;
        this._busy = true;
        try {
            const it = this._ahead ? await this._ahead : await this.draw();
            this._ahead = null;
            this.items = [...this.items, it];
            this.dir = 'next';
            this.index = this.items.length - 1;
            this.failed = false;
            this.prefetch();
        } catch { this._ahead = null; this.failed = this.index < 0; }
        this._busy = false;
    }

    prefetch() {
        if (this.index === this.items.length - 1 && !this._ahead) this._ahead = this.draw().catch(() => null).then(x => x || this.draw());
    }

    prev() {
        if (this.index > 0) { this.dir = 'back'; this.index--; }
    }

    onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); this.close(); }
        else if (['ArrowDown', 'PageDown', ' ', 'j'].includes(e.key) && !e.target.closest?.('input, textarea')) { e.preventDefault(); this.next(); }
        else if (['ArrowUp', 'PageUp', 'k'].includes(e.key)) { e.preventDefault(); this.prev(); }
    }

    /** Can the passage still scroll that way? Then the finger or the wheel scrolls it first. */
    canScroll(down) {
        const el = this.renderRoot.querySelector('.slide');
        if (!el) return false;
        return down ? el.scrollTop + el.clientHeight < el.scrollHeight - 2 : el.scrollTop > 1;
    }

    onTouchStart(e) {
        const t = e.touches[0];
        this._t = { y: t.clientY, x: t.clientX, at: performance.now(), scroll: null };
    }

    onTouchEnd(e) {
        const g = this._t;
        this._t = null;
        if (!g || e.target.closest?.('button, a')) return;
        const t = e.changedTouches[0], dy = t.clientY - g.y, dx = t.clientX - g.x;
        if (Math.abs(dy) < Math.abs(dx)) return;
        const fast = Math.abs(dy) / (performance.now() - g.at) > 0.45;
        if (Math.abs(dy) < 60 && !(fast && Math.abs(dy) > 24)) return;
        // The text was scrolling: leave it to the scroll unless it was already at its end.
        const edge = this._scrollEdge;
        if (dy < 0 && edge !== 'bottom' && edge !== 'both') return;
        if (dy > 0 && edge !== 'top' && edge !== 'both') return;
        dy < 0 ? this.next() : this.prev();
    }

    onTouchStartEdge(e) {
        this.onTouchStart(e);
        this._scrollEdge = !this.canScroll(true) ? 'bottom' : !this.canScroll(false) ? 'top' : '';
        if (!this.canScroll(true) && !this.canScroll(false)) this._scrollEdge = 'both';
    }

    onWheel(e) {
        const down = e.deltaY > 0;
        if (this.canScroll(down) || Math.abs(e.deltaY) < 20) return;
        const now = performance.now();
        if (now - this._wheelAt < 700) return;
        this._wheelAt = now;
        down ? this.next() : this.prev();
    }

    shareText(it) {
        const r = it.ref ? (it.ref[this.lang] || it.ref.en) : '';
        return [it.text, it.sub, r ? `(${r})` : ''].filter(Boolean).join('\n\n');
    }

    render() {
        const it = this.items[this.index];
        const L = o => o ? (o[this.lang] || '') : '';
        if (it) this.style.setProperty('--c', it.src.color);
        return html`<div class="frame" role="dialog" aria-modal="true" aria-label=${this.t('title')}>
            <header>
                ${it ? html`<span class="src">${icon(it.src.icon)}${L(it.src.name)}</span>` : html`<span class="src">${icon('swipe_vertical')}${this.t('title')}</span>`}
                <span class="sp"></span>
                <button class="icon-btn close" @click=${() => this.close()} aria-label=${this.t('close')} title=${this.t('close')}>${icon('close')}</button>
            </header>
            <div class="stage" @touchstart=${e => this.onTouchStartEdge(e)} @touchend=${e => this.onTouchEnd(e)} @wheel=${e => this.onWheel(e)}>
                ${it ? keyed(it, html`<article class="slide ${this.dir === 'back' ? 'back' : ''}" aria-live="polite">
                    ${L(it.title) ? html`<div class="title">${L(it.title)}</div>` : ''}
                    <div class="ar ${it.quran ? 'quran' : ''} ${it.big ? 'big' : ''}" lang="ar">${it.text}</div>
                    ${it.sub ? html`<div class="sub" dir="auto">${it.sub}</div>` : ''}
                    ${it.extra ? html`<div class="extra" lang="ar">${it.extra}</div>` : ''}
                    ${L(it.ref) ? html`<cite dir="auto">${L(it.ref)}</cite>` : ''}
                </article>`)
                : this.failed ? html`<div class="state"><span>${this.t('error')}</span><button class="btn" @click=${() => this.next()}>${this.t('retry')}</button></div>`
                : html`<div class="state"><div class="dots"><i></i><i></i><i></i></div></div>`}
                <div class="nav">
                    <button @click=${() => this.prev()} ?disabled=${this.index <= 0} aria-label=${this.t('prev')} title=${this.t('prev')}>↑</button>
                    <button @click=${() => this.next()} aria-label=${this.t('next')} title=${this.t('next')}>↓</button>
                </div>
            </div>
            <footer>
                ${it ? html`<div class="row">
                    <a class="open" href=${it.href}>${icon(it.src.icon)}${this.t('open')}</a>
                    <button class="icon-btn" @click=${() => copyText(this.shareText(it))} aria-label=${this.t('copy')} title=${this.t('copy')}>${icon('content_copy')}</button>
                    <button class="icon-btn" @click=${() => shareContent({ text: this.shareText(it), url: new URL(it.href, location.origin).href })} aria-label=${this.t('share')} title=${this.t('share')}>${icon('share')}</button>
                </div>` : ''}
                <span class="hint" @click=${() => this.next()}>${icon('swipe_up')}${this.t('hint')}</span>
            </footer>
        </div>`;
    }
}

customElements.get('bb-swipe') || customElements.define('bb-swipe', BbSwipe);

/** Open the swipe reader over the current page (once). */
export function openSwipe() {
    if (!document.querySelector('bb-swipe')) document.body.append(document.createElement('bb-swipe'));
}
