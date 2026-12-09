import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import '../lib/reel.js';
import { fetchJson } from '../lib/net.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import { displayName } from '../lib/verse-links.js';
import { appById } from '../lib/apps.js';
import { coverControls } from '../lib/cover.js';

const VIEWS = ['grid', 'reel', 'learn'];

export class NamesApp extends I18nElement {
    static properties = {
        names: { state: true },
        view: { state: true },
        index: { state: true },
        filter: { state: true },
        revealed: { state: true },
        known: { state: true },
        error: { state: true }
    };

    static strings = {
        en: {
            grid: 'All names', learn: 'Memorise', search: 'Search a name or meaning',
            hadith: '“Allah has ninety-nine names, one hundred less one; whoever preserves them will enter Paradise.” — Bukhari & Muslim',
            inQuran: 'In the Quran, the word «{w}» (with or without al-) occurs {c}, in {v}. Not every occurrence refers to Allah.',
            times: { one: 'once', other: '{n} times' }, verses: { one: '1 verse', other: '{n} verses' },
            notInQuran: 'This exact form does not occur in the Quran; it is in the list of the Names narrated by al-Tirmidhi (3507).',
            andMore: '… and {n} more', quranBadge: '×{n} in the Quran',
            reveal: 'Tap to reveal the meaning', know: 'I know it', again: 'Review again', progress: '{a} of {b} memorised',
            resetLearn: 'Start over'
        },
        ar: {
            grid: 'كل الأسماء', learn: 'احفظ', search: 'ابحث عن اسم أو معنى',
            hadith: '«إِنَّ لِلَّهِ تِسْعَةً وَتِسْعِينَ اسْمًا، مِائَةً إِلَّا وَاحِدًا، مَنْ أَحْصَاهَا دَخَلَ الْجَنَّةَ» — متفق عليه',
            inQuran: 'في القرآن: وردت كلمة «{w}» (معرّفةً ونكرةً) {c} في {v}، ولا تعود كلّها إلى الله تعالى.',
            times: { one: 'مرة واحدة', two: 'مرتين', few: '{n} مرات', many: '{n} مرة' },
            verses: { one: 'آية واحدة', two: 'آيتين', few: '{n} آيات', many: '{n} آية' },
            notInQuran: 'لم يرد هذا الاسم بهذه الصيغة في القرآن، وهو في سرد الأسماء في رواية الترمذي (3507).',
            andMore: '… و{n} غيرها', quranBadge: '×{n} في القرآن',
            reveal: 'اضغط لإظهار المعنى', know: 'أحفظه', again: 'أراجعه لاحقاً', progress: 'حفظت {a} من {b}',
            resetLearn: 'ابدأ من جديد'
        },
        fr: {
            grid: 'Tous les noms', learn: 'Mémoriser', search: 'Chercher un nom ou un sens',
            hadith: '« Allah a quatre-vingt-dix-neuf noms, cent moins un ; quiconque les préserve entrera au Paradis. » — Boukhari et Mouslim',
            inQuran: 'Dans le Coran, le mot « {w} » (avec ou sans al-) apparaît {c}, dans {v}. Toutes les occurrences ne désignent pas Allah.',
            times: { one: 'une fois', other: '{n} fois' }, verses: { one: '{n} verset', other: '{n} versets' },
            notInQuran: 'Cette forme exacte n’apparaît pas dans le Coran ; elle est dans la liste des Noms rapportée par at-Tirmidhi (3507).',
            andMore: '… et {n} autres', quranBadge: '×{n} dans le Coran',
            reveal: 'Touchez pour voir le sens', know: 'Je le connais', again: 'À revoir', progress: '{a} sur {b} mémorisés',
            resetLearn: 'Recommencer'
        }
    };

    static styles = [base, coverControls, css`
        :host { display: block; min-height: 100vh; --gold: #c8962e; }
        main { max-width: var(--bb-max); margin: 0 auto; padding: 16px var(--bb-gutter) 64px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
        .views .seg { width: min(100%, 460px); }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); gap: 10px; }
        .name {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
            padding: 22px 12px 16px;
            text-align: center;
            transition: border-color .2s, transform .2s;
            cursor: pointer;
        }
        .name:hover { border-color: var(--gold); transform: translateY(-2px); }
        .name .n {
            position: absolute;
            top: 8px;
            inset-inline-start: 10px;
            font-size: .72rem;
            color: var(--bb-muted);
            font-variant-numeric: tabular-nums;
        }
        .name .known { position: absolute; top: 8px; inset-inline-end: 10px; color: var(--bb-primary); font-size: 18px; }
        .name .ar { font-family: var(--bb-font-quran); font-size: 1.9rem; line-height: 1.8; color: var(--gold); }
        .name strong { font-size: .95rem; }
        .name small { color: var(--bb-muted); font-size: .85rem; line-height: 1.4; }
        .qcount { font-size: .75rem; font-weight: 600; padding: 1px 8px; border-radius: 999px; color: var(--gold); background: color-mix(in srgb, var(--gold) 14%, transparent); }

        .card-learn {
            max-width: 520px;
            width: 100%;
            margin: 0 auto;
            min-height: 340px;
            padding: 32px 24px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 12px;
            text-align: center;
            cursor: pointer;
            user-select: none;
        }
        .card-learn .ar { font-family: var(--bb-font-quran); font-size: 3.4rem; line-height: 1.8; color: var(--gold); }
        .card-learn .tr { font-size: 1.2rem; font-weight: 600; }
        .card-learn .meaning { font-size: 1.1rem; color: var(--bb-muted); animation: fade .3s; }
        .card-learn .hint { color: var(--bb-muted); font-size: .85rem; }
        .learn-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
        @keyframes fade { from { opacity: 0; transform: translateY(4px); } }
    `];

    constructor() {
        super();
        this.names = null;
        this.error = false;
        this.filter = '';
        this.revealed = false;
        this.known = store.get('names.known', []);
        const v = getQuery('view');
        this.view = VIEWS.includes(v) ? v : 'reel';
        this.index = Math.min(Math.max((parseInt(getQuery('n'), 10) || 1) - 1, 0), 98);
    }

    connectedCallback() {
        super.connectedCallback();
        this.load();
    }

    async load() {
        this.error = false;
        try {
            [this.names, this.inQuran, this.surahs] = await Promise.all([
                fetchJson('/api/names/names.json'),
                fetchJson('/api/names/quran.json').catch(() => ({})),
                fetchJson('/api/quran/surahs.json').then(d => d.surahs).catch(() => [])
            ]);
            if (this.view === 'learn' && !getQuery('n')) this.index = this.nextToLearn(-1);
        } catch (err) {
            console.error('Failed to load names:', err);
            this.error = true;
        }
    }

    /** The meaning: in Arabic for an Arabic interface (or when no translation is shown),
     *  then in the translations chosen under "texts shown". */
    meaning(x) {
        const tr = this.shown(['ar', 'en', 'fr']).filter(l => l !== 'ar');
        const ar = x.meaning_ar && (this.lang === 'ar' || !tr.length) ? [x.meaning_ar] : [];
        return [...ar, ...tr.map(l => x[l])].join(' · ');
    }

    /** Where the Name occurs in the Quran (api/names/quran.json, built by scripts/names_quran.py):
     *  the count, then the first verses as «[سورة: آية]» references, which open the verse window. */
    quranLine(x) {
        const q = this.inQuran?.[x.n];
        if (!q) return {};
        if (!q.count) return { extra: this.t('notInQuran') };
        const word = x.ar.replace(/[\u064B-\u0652\u0670]/g, '');
        const ref = ([s, a]) => `[${displayName(this.surahs[s - 1]?.ar || '')}: ${this.num(a)}]`;   // «اٰلِ عِمْرٰنَ» → «آل عمران»
        const head = this.t('inQuran', { w: word, c: this.tn('times', q.count), v: this.tn('verses', q.verses.length) });
        const SHOW = 12;
        const extra = `${head} ${q.verses.slice(0, SHOW).map(ref).join(' ')}`;
        // Longer lists end with «… and N more», a button that shows every verse (the reel's extraAll).
        if (q.verses.length <= SHOW) return { extra };
        return { extra, extraAll: `${head} ${q.verses.map(ref).join(' ')}`, extraMore: this.t('andMore', { n: this.num(q.verses.length - SHOW) }) };
    }

    willUpdate(changed) {
        if (this.names && (changed.has('view') || changed.has('index') || changed.has('names'))) {
            setQuery({ view: this.view === 'reel' ? null : this.view, n: this.view === 'grid' ? null : this.index + 1 });
            const x = this.names[this.index];
            saveProgress('names', { ar: `${x.ar} · ${x.n}`, en: `${x.tr} · ${x.n}`, fr: `${x.tr} · ${x.n}` });
        }
    }

    open(i) {
        this.index = i;
        this.view = 'reel';
        window.scrollTo({ top: 0 });
    }

    nextToLearn(from) {
        for (let k = 1; k <= 99; k++) {
            const i = (from + k) % 99;
            if (!this.known.includes(i + 1)) return i;
        }
        return (from + 1) % 99;
    }

    mark(know) {
        const n = this.index + 1;
        const set = new Set(this.known);
        know ? set.add(n) : set.delete(n);
        this.known = [...set];
        store.set('names.known', this.known);
        this.revealed = false;
        this.index = this.nextToLearn(this.index);
    }

    render() {
        // Copy and share sit in the reel's dock; the memorise view has no dock, so they go in the bar.
        const toggle = this.names ? html`
            <button slot="actions" class="icon-btn" title=${this.t('copy')} aria-label=${this.t('copy')}
                    @click=${() => { const x = this.names[this.index]; copyText(`${x.ar} — ${x.tr}\n${this.meaning(x)}`); }}>${icon('content_copy')}</button>
            <button slot="actions" class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')}
                    @click=${() => { const x = this.names[this.index]; shareContent({ text: `${x.ar} — ${x.tr}: ${this.meaning(x)}` }); }}>${icon('share')}</button>`
            : '';
        return html`
            <bb-app-bar app="names" langs="ar,en,fr">${this.view === 'learn' ? toggle : ''}</bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.load())
                : !this.names ? loadingView(this.t.bind(this))
                : this.view === 'reel' ? this.renderReel()
                : html`<main>${this.renderCover()}${this.view === 'learn' ? this.renderLearn() : this.renderGrid()}</main>`}
        `;
    }

    renderViews() {
        const icons = { grid: 'grid_view', reel: 'view_carousel', learn: 'school' };
        return html`
            <div class="views">
                <div class="seg" role="group">
                    ${VIEWS.map(v => html`<button aria-pressed=${this.view === v} @click=${() => { this.view = v; this.revealed = false; }}>
                        ${icon(icons[v])}<span>${v === 'reel' ? this.t('reel') : this.t(v)}</span></button>`)}
                </div>
            </div>`;
    }

    renderCover() {
        const done = this.known.length;
        return html`
            <bb-cover key="names" tone="gold" glyph="auto_awesome"
                      heading=${pick(appById('names').name, this.lang)} kicker=${this.lang === 'ar' ? '' : 'الأسماء الحسنى'}
                      hint=${this.t('hadith')}>
                ${this.renderViews()}
                <div slot="peek" class="meter">
                    <span>${this.t('progress', { a: this.num(done), b: this.num(99) })}</span>
                    <span class="track"><span style="width:${(done / 99) * 100}%"></span></span>
                    <button class="icon-btn" @click=${() => { this.known = []; store.set('names.known', []); this.index = 0; }}
                            title=${this.t('resetLearn')} aria-label=${this.t('resetLearn')}>${icon('restart_alt')}</button>
                </div>
            </bb-cover>`;
    }

    renderGrid() {
        const q = this.filter.trim().toLowerCase();
        const list = this.names.filter(x => !q || [x.ar, x.tr, x.en, x.fr, String(x.n)].some(s => s.toLowerCase().includes(q)));
        return html`
            <label class="search">${icon('search')}
                <input type="search" placeholder=${this.t('search')} .value=${this.filter} @input=${e => (this.filter = e.target.value)} />
            </label>
            <div class="grid">
                ${list.map(x => html`
                    <button class="name card" @click=${() => this.open(x.n - 1)}>
                        <span class="n">${this.num(x.n)}</span>
                        ${this.known.includes(x.n) ? html`<span class="icon known fill">check_circle</span>` : ''}
                        <span class="ar">${x.ar}</span>
                        <strong>${x.tr}</strong>
                        ${this.meaning(x) ? html`<small>${this.meaning(x)}</small>` : ''}
                        ${this.inQuran?.[x.n]?.count ? html`<span class="qcount">${this.t('quranBadge', { n: this.num(this.inQuran[x.n].count) })}</span>` : ''}
                    </button>`)}
            </div>`;
    }

    renderReel() {
        const items = this.names.map(x => ({
            text: x.ar,
            title: x.tr,
            subs: { en: x.en, fr: x.fr },
            note: this.lang === 'ar' ? x.meaning_ar : '',
            ...this.quranLine(x),
            ref: `${this.num(x.n)} / ${this.num(99)}`,
            duration: 6000
        }));
        return html`
            <div style="max-width:760px;margin:12px auto 0;padding:0 var(--bb-gutter)">${this.renderViews()}</div>
            <bb-reel key="names" no-reading font="quran" style="height:calc(100dvh - var(--bb-bar-h) - 64px)"
                     .items=${items} .index=${this.index}
                     @reel-change=${e => (this.index = e.detail.index)}></bb-reel>`;
    }

    renderLearn() {
        const x = this.names[this.index];
        return html`
            <div class="card card-learn" @click=${() => (this.revealed = true)} role="button" tabindex="0"
                 @keydown=${e => (e.key === 'Enter' || e.key === ' ') && (this.revealed = true)}>
                <span class="chip">${this.num(x.n)}</span>
                <span class="ar">${x.ar}</span>
                ${this.revealed ? html`
                    <span class="tr">${x.tr}</span>
                    ${this.meaning(x) ? html`<span class="meaning">${this.meaning(x)}</span>` : ''}
                    ${this.inQuran?.[x.n]?.count ? html`<span class="qcount">${this.t('quranBadge', { n: this.num(this.inQuran[x.n].count) })}</span>` : ''}`
                    : html`<span class="hint">${icon('touch_app')} ${this.t('reveal')}</span>`}
            </div>
            <div class="learn-actions">
                <button class="btn ghost" @click=${() => this.mark(false)}>${icon('replay')}${this.t('again')}</button>
                <button class="btn" @click=${() => this.mark(true)}>${icon('check')}${this.t('know')}</button>
            </div>`;
    }
}

customElements.get('names-app') || customElements.define('names-app', NamesApp);
