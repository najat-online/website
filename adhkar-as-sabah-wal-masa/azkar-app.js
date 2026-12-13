import { html, css } from '../lib/lit.js';
import { I18nElement, preferReel } from '../lib/i18n.js';
import { base, icon, loadingView, errorView, announceReadTime, textMs } from '../lib/ui.js';
import '../lib/reel.js';
import { fetchJson } from '../lib/net.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { copyText, shareContent, plain } from '../lib/share.js';
import { coverControls } from '../lib/cover.js';
import { AZKAR_TR } from './azkar-tr.js';

const MODES = ['morning', 'evening'];

export class AzkarApp extends I18nElement {
    static properties = {
        time: { type: String },
        data: { state: true },
        mode: { state: true },
        view: { state: true },
        index: { state: true },
        counts: { state: true },
        open: { state: true },
        error: { state: true }
    };

    static strings = {
        en: {
            morning: 'Morning', evening: 'Evening',
            morningTitle: 'Morning adhkar', eveningTitle: 'Evening adhkar',
            morningHint: 'From dawn until the sun rises high',
            eveningHint: 'From Asr until the night falls',
            done: '{a} of {b} completed', reset: 'Reset counters',
            virtue: 'Virtue', tap: 'Tap to count', allDone: 'All adhkar completed — may Allah accept them.'
        },
        ar: {
            morning: 'الصباح', evening: 'المساء',
            morningTitle: 'أذكار الصباح', eveningTitle: 'أذكار المساء',
            morningHint: 'من الفجر إلى ارتفاع الشمس',
            eveningHint: 'من العصر إلى دخول الليل',
            done: 'أتممت {a} من {b}', reset: 'إعادة العدّادات',
            virtue: 'الفضل', tap: 'اضغط للعدّ', allDone: 'أتممت جميع الأذكار، تقبّل الله منك.'
        },
        fr: {
            morning: 'Matin', evening: 'Soir',
            morningTitle: 'Adhkar du matin', eveningTitle: 'Adhkar du soir',
            morningHint: "De l'aube jusqu'à ce que le soleil soit haut",
            eveningHint: "De 'Asr jusqu'à la tombée de la nuit",
            done: '{a} sur {b} terminés', reset: 'Réinitialiser',
            virtue: 'Mérite', tap: 'Touchez pour compter', allDone: "Tous les adhkar sont terminés — qu'Allah les accepte."
        }
    };

    static styles = [base, coverControls, css`
        .modes-row { display: flex; gap: 8px; flex-wrap: wrap; }
        .modes-row .seg { flex: 1 1 200px; min-width: 0; }
        .modes-row .seg.views { flex: 1 1 160px; }
        :host { display: block; min-height: 100vh; }
        main {
            max-width: var(--bb-page, 760px);
            margin: 0 auto;
            padding: 18px var(--bb-gutter) var(--bb-page-end);
            display: flex;
            flex-direction: column;
            gap: 16px;
        }


        .zekr {
            padding: 20px 20px 14px;
            display: flex;
            flex-direction: column;
            gap: 14px;
            scroll-margin-top: calc(var(--bb-bar-h) + 16px);
            transition: border-color .3s, opacity .3s, background-color .3s;
        }
        .zekr.target { border-color: var(--bb-primary); box-shadow: 0 0 0 3px var(--bb-primary-soft); }
        .zekr.done { opacity: .62; }
        .zekr.done .text { text-decoration: none; }
        .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
        .num {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 30px;
            height: 30px;
            padding: 0 8px;
            border-radius: var(--bb-radius-sm);
            background: var(--bb-primary-soft);
            color: var(--bb-primary-strong);
            font-weight: 700;
            font-size: .85rem;
        }
        .tools { display: flex; gap: 2px; }
        .text {
            font-family: var(--bb-font-ar);
            font-size: calc(1.35rem * var(--scale, 1));
            line-height: 2.1;
            white-space: pre-line;
            text-align: justify;
            text-align-last: center;
        }
        .meaning { margin: 0; color: var(--bb-muted); line-height: 1.7; }
        details.tr { font-family: inherit; line-height: 1.7; }
        details {
            border-radius: var(--bb-radius);
            background: var(--bb-surface);
            padding: 10px 14px;
            font-family: var(--bb-font-ar);
            color: var(--bb-muted);
            line-height: 1.9;
        }
        summary {
            cursor: pointer;
            font-weight: 600;
            color: var(--bb-accent);
            list-style: none;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        summary::-webkit-details-marker { display: none; }
        details[open] summary { margin-bottom: 6px; }
        summary .icon { font-size: 18px; transition: transform .2s; }
        details[open] summary .icon.chev { transform: rotate(180deg); }

        .count-row { display: flex; justify-content: center; }
        .counter {
            position: relative;
            width: 76px;
            height: 76px;
            border-radius: 50%;
            display: grid;
            place-items: center;
            background: var(--bb-surface);
            font-weight: 700;
            font-size: 1.35rem;
            font-variant-numeric: tabular-nums;
            color: var(--bb-text);
            transition: transform .12s, background-color .3s;
        }
        .counter:active { transform: scale(.92); }
        .counter svg { position: absolute; inset: 0; transform: rotate(-90deg); }
        .counter circle { fill: none; stroke-width: 5; }
        .counter .bg { stroke: var(--bb-border); }
        .counter .fg { stroke: var(--bb-primary); stroke-linecap: round; transition: stroke-dashoffset .3s var(--bb-ease); }
        .counter.zero { background: var(--bb-primary); color: var(--bb-on-primary); }
        .counter.zero .fg, .counter.zero .bg { stroke: transparent; }
        .counter small { display: block; font-size: .6rem; font-weight: 500; color: var(--bb-muted); }

        .all-done {
            display: flex;
            align-items: center;
            gap: 10px;
            justify-content: center;
            padding: 18px;
            color: var(--bb-primary-strong);
            font-weight: 600;
        }
    `];

    constructor() {
        super();
        this.data = null;
        this.error = false;
        const param = getQuery('time');
        const h = new Date().getHours();
        this.mode = MODES.includes(param) ? param : h >= 5 && h < 15 ? 'morning' : 'evening';
        this.view = ['list', 'reel'].includes(getQuery('view')) ? getQuery('view') : preferReel() ? 'reel' : 'list';
        this.index = Math.max(parseInt(getQuery('n'), 10) - 1 || 0, 0);
        this.open = {};
        this.counts = this.loadCounts();
    }

    /** The app this page is: /adhkar-as-sabah/ (morning) or /adhkar-al-masa/ (evening). */
    get appId() {
        return this.time === 'evening' ? 'masa' : 'sabah';
    }

    connectedCallback() {
        // <azkar-app time="morning|evening"> is one of the two apps; without it (/adhkar-as-sabah-wal-masa/), go to the one
        // for ?time= or the hour, keeping the view and the position.
        if (MODES.includes(this.time)) this.mode = this.time;
        else {
            const q = new URLSearchParams(location.search);
            const to = this.mode === 'evening' ? '/adhkar-al-masa/' : '/adhkar-as-sabah/';
            q.delete('time');
            location.replace(`${to}${q.toString() ? `?${q}` : ''}${location.hash}`);
            return;
        }
        this.counts = this.loadCounts();
        super.connectedCallback();
        this.load();
    }

    disconnectedCallback() {
        this.observer?.disconnect();
        super.disconnectedCallback();
    }

    async load() {
        this.error = false;
        try {
            this.data = await fetchJson('/api/azkar/azkar.json');
        } catch (err) {
            console.error('Failed to load azkar:', err);
            this.error = true;
        }
    }

    // Counters reset every day.
    get countKey() {
        return `azkar.counts.${this.mode}`;
    }

    loadCounts() {
        const saved = store.get(this.countKey);
        return saved?.day === new Date().toDateString() ? saved.counts : {};
    }

    saveCounts() {
        store.set(this.countKey, { day: new Date().toDateString(), counts: this.counts });
    }

    get items() {
        if (!this.data) return [];
        const at = this.mode === 'morning' ? 0 : 1;
        return this.data
            .map((x, i) => {
                // English and French: the meaning (by the morning or evening wording) and the virtue in short.
                const tr = AZKAR_TR[i] || {};
                return { id: i, text: x.text.length === 1 ? x.text[0] : x.text[at], times: x.times, fadl: tr.fadlAr || x.fadl,
                         meaning: tr.meaning || (this.mode === 'morning' ? tr.m : tr.e), fadlTr: tr.fadl };
            })
            .filter(x => x.text);
    }

    remaining(item) {
        return this.counts[item.id] ?? item.times;
    }

    setMode(mode) {
        if (mode === this.mode) return;
        this.mode = mode;
        this.counts = this.loadCounts();
        this.index = 0;
        window.scrollTo({ top: 0 });
    }

    tap(item, i) {
        const left = this.remaining(item);
        if (left <= 0) return;
        this.counts = { ...this.counts, [item.id]: left - 1 };
        this.saveCounts();
        navigator.vibrate?.(left === 1 ? [30, 40, 30] : 12);
        if (left === 1) {
            // Move on to the next unfinished dhikr.
            const next = this.items.findIndex((x, j) => j > i && this.remaining(x) > 0);
            if (next !== -1) {
                setTimeout(() => this.renderRoot.querySelector(`#z${next}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
            }
        }
    }

    reset() {
        this.counts = {};
        this.saveCounts();
    }

    /** The meaning and the virtue in the reader's language (the Arabic virtue for an Arabic reader). */
    meaningOf(item) { return this.lang === 'ar' ? '' : item.meaning?.[this.lang] || ''; }
    virtueOf(item) { return this.lang === 'ar' ? plain(item.fadl) : item.fadlTr?.[this.lang] || plain(item.fadl); }

    copy(item) {
        return copyText([plain(item.text), this.meaningOf(item), this.virtueOf(item)].filter(Boolean).join('\n\n'));
    }

    share(item, i) {
        setQuery({ n: i + 1 });
        const text = plain(item.text);
        return shareContent({ title: this.t(`${this.mode}Title`), text: text.length > 280 ? `${text.slice(0, 277)}…` : text });
    }

    willUpdate(changed) {
        if (changed.has('mode') || changed.has('view') || changed.has('index')) {
            setQuery({ view: this.view, n: this.index > 0 ? this.index + 1 : null });
            saveProgress(this.appId, {
                ar: `${this.constructor.strings.ar[`${this.mode}Title`]} · ${this.index + 1}`,
                en: `${this.constructor.strings.en[`${this.mode}Title`]} · ${this.index + 1}`,
                fr: `${this.constructor.strings.fr[`${this.mode}Title`]} · ${this.index + 1}`
            });
        }
    }

    updated(changed) {
        // The adhkar of this time with their repetitions (a dhikr said 33 times counts 33 times).
        if (this.data && (changed.has('data') || changed.has('mode'))) announceReadTime(this.items.reduce((n, x) => n + 2500 + textMs(x.text, Math.max(x.times || 1, 1)), 0));
        if (this.view !== 'list' || !this.data) return;
        if (changed.has('data') || changed.has('view') || changed.has('mode')) {
            this.observe();
            if (changed.has('data') && this.index > 0) {
                requestAnimationFrame(() => this.renderRoot.querySelector(`#z${this.index}`)?.scrollIntoView({ block: 'start' }));
            }
        }
    }

    // Keep ?n= in sync with the card being read so the link resumes there.
    observe() {
        this.observer?.disconnect();
        this.observer = new IntersectionObserver(entries => {
            const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
            if (visible) this.index = Number(visible.target.dataset.i);
        }, { rootMargin: '-30% 0px -60% 0px' });
        this.renderRoot.querySelectorAll('.zekr').forEach(el => this.observer.observe(el));
    }

    render() {
        return html`
            <bb-app-bar app=${this.appId}></bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.load())
                : !this.data ? loadingView(this.t.bind(this))
                : this.view === 'reel' ? this.renderReel() : this.renderList()}
        `;
    }

    // Morning / evening, then the view (list or reel) as a switch on the page, as in the Quran and the 99 Names.
    renderModes() {
        return html`
            <div class="modes-row">
                <a class="chip other" href=${this.mode === 'morning' ? '/adhkar-al-masa/' : '/adhkar-as-sabah/'}>${this.t(this.mode === 'morning' ? 'evening' : 'morning')}</a>
                <div class="seg views" role="group">
                    ${['list', 'reel'].map(v => html`
                        <button aria-pressed=${this.view === v} @click=${() => (this.view = v)}>
                            ${icon(v === 'list' ? 'menu_book' : 'view_carousel')}<span>${this.t(v === 'list' ? 'readingView' : 'reelView')}</span>
                        </button>`)}
                </div>
            </div>`;
    }

    // The sky of the hour: dawn colours in the morning, night in the evening.
    renderCover(peek) {
        const morning = this.mode === 'morning';
        return html`
            <bb-cover key=${this.appId} tone=${morning ? 'dawn' : 'night'} glyph=${morning ? 'wb_sunny' : 'dark_mode'}
                      heading=${this.t(`${this.mode}Title`)} hint=${this.t(`${this.mode}Hint`)}>
                ${this.renderModes()}
                ${peek}
            </bb-cover>`;
    }

    renderList() {
        const items = this.items;
        const done = items.filter(x => this.remaining(x) === 0).length;
        return html`
            <main>
                ${this.renderCover(html`
                    <div slot="peek" class="meter">
                        <span>${this.t('done', { a: this.num(done), b: this.num(items.length) })}</span>
                        <span class="track"><span style="width:${(done / items.length) * 100}%"></span></span>
                        <button class="icon-btn" @click=${this.reset} title=${this.t('reset')} aria-label=${this.t('reset')}>${icon('restart_alt')}</button>
                    </div>`)}

                ${items.map((item, i) => this.renderZekr(item, i))}

                ${done === items.length ? html`<p class="all-done">${icon('task_alt')}${this.t('allDone')}</p>` : ''}
            </main>
        `;
    }

    renderZekr(item, i) {
        const left = this.remaining(item);
        const r = 34;
        const c = 2 * Math.PI * r;
        const offset = c * (left / item.times);
        return html`
            <article class="zekr card ${left === 0 ? 'done' : ''}" id="z${i}" data-i=${i}>
                <div class="head">
                    <span class="num">${this.num(i + 1)}</span>
                    <div class="tools">
                        <button class="icon-btn" @click=${() => this.copy(item)} title=${this.t('copy')} aria-label=${this.t('copy')}>${icon('content_copy')}</button>
                        <button class="icon-btn" @click=${() => this.share(item, i)} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
                    </div>
                </div>
                <p class="text" lang="ar" dir="rtl">${item.text}</p>
                ${this.meaningOf(item) ? html`<p class="meaning">${this.meaningOf(item)}</p>` : ''}
                ${item.fadl ? html`
                    <details lang=${this.lang === 'ar' || !item.fadlTr ? 'ar' : this.lang} dir=${this.lang === 'ar' || !item.fadlTr ? 'rtl' : 'auto'}
                             class=${this.lang === 'ar' || !item.fadlTr ? '' : 'tr'}>
                        <summary>${icon('star', 'fill')}${this.t('virtue')}${icon('expand_more', 'chev')}</summary>
                        ${this.virtueOf(item)}
                    </details>` : ''}
                <div class="count-row">
                    <button class="counter ${left === 0 ? 'zero' : ''}" @click=${() => this.tap(item, i)}
                            aria-label="${this.t('tap')} (${left}/${item.times})">
                        <svg viewBox="0 0 76 76" aria-hidden="true">
                            <circle class="bg" cx="38" cy="38" r=${r}></circle>
                            <circle class="fg" cx="38" cy="38" r=${r} stroke-dasharray=${c} stroke-dashoffset=${c - offset}></circle>
                        </svg>
                        <span>${left === 0 ? icon('check') : this.num(left)}</span>
                    </button>
                </div>
            </article>
        `;
    }

    renderReel() {
        const items = this.items.map(x => ({
            text: plain(x.text),
            subs: x.meaning ? { en: x.meaning.en, fr: x.meaning.fr } : undefined,
            note: this.virtueOf(x),
            times: x.times,
            title: this.t(`${this.mode}Title`)
        }));
        return html`
            <div style="max-width:var(--bb-page, 760px);margin:12px auto 0;padding:0 var(--bb-gutter)">${this.renderModes()}</div>
            <bb-reel key=${this.appId} no-reading style="height:calc(100dvh - var(--bb-bar-h) - 60px)"
                     share-title=${this.t(`${this.mode}Title`)}
                     .items=${items}
                     .index=${Math.min(this.index, items.length - 1)}
                     @reel-change=${e => (this.index = e.detail.index)}>
            </bb-reel>
        `;
    }
}

customElements.get('azkar-app') || customElements.define('azkar-app', AzkarApp);
