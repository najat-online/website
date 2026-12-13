import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, loadingView, errorView } from '../lib/ui.js';
import { fetchJson } from '../lib/net.js';
import { saveProgress, store } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import { shareImage } from '../lib/share-image.js';
import { toggleSaved, isSaved } from '../lib/saved.js';
import { hijri, utcDay, formatHijri, hijriStamp, CAL } from '../lib/hijri.js';
import { verseRef } from '../lib/verse-links.js';
import { linkHadith, hadithStyles } from '../lib/hadith-links.js';
import '../lib/verse-modal.js';
import '../lib/events.js';

/*
 * Ayah & hadith of the day (/ayat-al-yawm-wa-hadithuh/).
 * - A verse and a hadith chosen by the date: the same for everyone on a given day, a new one tomorrow.
 *   «Another» draws one at random. The verse is any verse of the Quran of a readable length; the hadith
 *   comes from the three forties of /api/hadith (an-Nawawi, Qudsi, Shah Waliullah), in three languages.
 * - "For this day": the verses and hadiths of the day's occasion (Friday, the white days, Ramadan,
 *   Arafah…), from api/today/today.json (scripts/build_today.py).
 * - The verse can be heard (EveryAyah, the reciter chosen in the Quran app) and explained (al-Jalalayn, the
 *   group of verses that holds it). A Name of Allah of the day, chosen the same way.
 * - The days before can be browsed (‹ ›): each date keeps its own verse, hadith and Name.
 */
const t = (en, ar, fr) => ({ en, ar, fr });
const QURAN = '/api/quran';
const ED = { ar: 'ara-quranuthmanihaf', en: 'eng-ummmuhammad', fr: 'fra-muhammadhamidul' };
const FORTIES = ['nawawi', 'qudsi', 'dehlawi'];

const OCCASIONS = {
    friday: t('Friday', 'يوم الجمعة', 'Le vendredi'),
    monthu: t('Monday and Thursday', 'الاثنين والخميس', 'Lundi et jeudi'),
    white: t('The white days', 'الأيام البيض', 'Les jours blancs'),
    ramadan: t('Ramadan', 'رمضان', 'Ramadan'),
    lastten: t('The last ten nights', 'العشر الأواخر', 'Les dix dernières nuits'),
    eidfitr: t('Eid al-Fitr', 'عيد الفطر', 'Aïd al-Fitr'),
    shawwal: t('Shawwal', 'شوال', 'Chawwal'),
    dhulhijjah: t('The ten days of Dhu al-Hijjah', 'عشر ذي الحجة', 'Les dix jours de Dhou al-Hijja'),
    arafah: t('The day of Arafah', 'يوم عرفة', 'Le jour d’Arafat'),
    eidadha: t('Eid al-Adha and the days of Tashriq', 'عيد الأضحى وأيام التشريق', 'L’Aïd al-Adha et les jours de Tachriq'),
    muharram: t('Muharram', 'شهر الله المحرم', 'Mouharram'),
    ashura: t('Ashura', 'عاشوراء', 'Achoura'),
    shaban: t('Shaʿban', 'شعبان', 'Chaabane')
};

/** The occasions of a day, the most particular first. */
function occasionsOf(h, dow) {
    const out = [];
    if (h.m === 12 && h.d === 9) out.push('arafah');
    if (h.m === 12 && h.d >= 10 && h.d <= 13) out.push('eidadha');
    if (h.m === 12 && h.d <= 8) out.push('dhulhijjah');
    if (h.m === 10 && h.d === 1) out.push('eidfitr');
    if (h.m === 1 && (h.d === 9 || h.d === 10)) out.push('ashura');
    if (h.m === 9 && h.d >= 20) out.push('lastten');
    if (h.m === 9) out.push('ramadan');
    if (h.m === 10 && h.d >= 2) out.push('shawwal');
    if (h.m === 1) out.push('muharram');
    if (h.m === 8) out.push('shaban');
    if (h.d >= 13 && h.d <= 15 && !(h.m === 12 && h.d === 13) && h.m !== 9) out.push('white');
    if (dow === 5) out.push('friday');
    if ((dow === 1 || dow === 4) && h.m !== 9) out.push('monthu');
    return out;
}

// A small seeded generator, so a date always gives the same choice.
function seeded(seed) {
    let s = seed >>> 0;
    return () => {
        s = (s + 0x6D2B79F5) >>> 0;
        let r = Math.imul(s ^ (s >>> 15), 1 | s);
        r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
        return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
}

const words = s => s.split(/\s+/).filter(Boolean).length;

export class TodayApp extends I18nElement {
    static properties = {
        ayah: { state: true },
        name: { state: true },
        tafsir: { state: true },
        playing: { state: true },
        hadith: { state: true },
        occasion: { state: true },
        error: { state: true }
    };

    static strings = {
        en: {
            ayahTitle: 'Ayah of the day', hadithTitle: 'Hadith of the day', forDay: 'For this day', another: 'Another',
            ofToday: 'Back to today’s', open: 'Open', nothing: 'No particular occasion today: here are the verse and the hadith of the day.',
            grade: 'Graded {g} by al-Albani', events: 'Coming days', listen: 'Listen', stop: 'Stop', explain: 'Tafsir', jalalayn: 'Tafsir al-Jalalayn', moreTafsir: 'Other tafsirs', nameTitle: 'Name of Allah of the day', allNames: 'The 99 Names', prevDay: 'Previous day', nextDay: 'Next day', backToday: 'Today', reflect: 'Read it slowly, then ask yourself: what does this verse ask of me today?'
        },
        ar: {
            ayahTitle: 'آية اليوم', hadithTitle: 'حديث اليوم', forDay: 'لهذا اليوم', another: 'غيرها',
            ofToday: 'العودة إلى آية اليوم', open: 'فتح', nothing: 'لا مناسبة مخصوصة اليوم: إليك آية اليوم وحديثه.',
            grade: 'صحّحه الألباني ({g})', events: 'الأيام القادمة', listen: 'استمع', stop: 'إيقاف', explain: 'التفسير', jalalayn: 'تفسير الجلالين', moreTafsir: 'تفاسير أخرى', nameTitle: 'اسم الله لهذا اليوم', allNames: 'الأسماء الحسنى', prevDay: 'اليوم السابق', nextDay: 'اليوم التالي', backToday: 'اليوم', reflect: 'اقرأها على مهل، ثم سل نفسك: ماذا تطلب مني هذه الآية اليوم؟'
        },
        fr: {
            ayahTitle: 'Le verset du jour', hadithTitle: 'Le hadith du jour', forDay: 'Pour ce jour', another: 'Un autre',
            ofToday: 'Revenir à celui du jour', open: 'Ouvrir', nothing: 'Pas d’occasion particulière aujourd’hui : voici le verset et le hadith du jour.',
            grade: 'Jugé {g} par al-Albani', events: 'Les prochains jours', listen: 'Écouter', stop: 'Arrêter', explain: 'Tafsir', jalalayn: 'Tafsir al-Jalalayn', moreTafsir: 'Autres tafsirs', nameTitle: 'Le Nom d’Allah du jour', allNames: 'Les 99 Noms', prevDay: 'Jour précédent', nextDay: 'Jour suivant', backToday: 'Aujourd’hui', reflect: 'Lisez-le lentement, puis demandez-vous : qu’attend de moi ce verset aujourd’hui ?'
        }
    };

    static styles = [base, hadithStyles, css`
        :host { display: block; min-height: 100vh; --c: #a8663e;
            background: radial-gradient(120% 40% at 50% 0%, color-mix(in srgb, var(--c) 12%, transparent), transparent 70%); }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .date { text-align: center; display: grid; gap: 6px; justify-items: center; }
        .date strong { font-size: 1.2rem; }
        .date small { color: var(--bb-muted); }
        .chips { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
        .chips .chip { border-color: var(--c); color: var(--ct); }
        h2 { font-size: var(--bb-h2, 1.05rem); display: flex; align-items: center; gap: 8px; }
        h2 .icon { color: var(--ct); }
        .text-card { padding: 20px 18px 10px; display: grid; gap: 12px; }
        .kicker { font-size: .78rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--ct); }
        .ar { font-family: var(--bb-font-ar); font-size: 1.3rem; line-height: 2.1; direction: rtl; text-align: right; white-space: pre-line; }
        .ar.quran { font-family: var(--bb-font-quran); font-size: 1.55rem; line-height: 2.25; text-align: center; }
        .tr { line-height: 1.75; color: var(--bb-text); opacity: .9; white-space: pre-line; }
        .ref { color: var(--bb-muted); font-size: .85rem; font-weight: 600; }
        .tools { display: flex; align-items: center; gap: 2px; flex-wrap: wrap; border-top: 1px solid var(--bb-border); padding-top: 6px; }
        .tools .spacer { flex: 1; }
        .tools .btn { min-height: var(--bb-btn-sm, 38px); padding: 4px 14px; font-size: .9rem; }
        .note { color: var(--bb-muted); text-align: center; line-height: 1.7; }
        .occ { display: grid; gap: 12px; }
        bb-events { margin-top: 8px; }
        .daynav { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; }
        .daynav .mid { display: grid; gap: 4px; justify-items: center; }
        .tafsir { border-inline-start: 3px solid var(--c); padding: 4px 12px; display: grid; gap: 6px; }
        .tafsir .ar { font-size: 1.1rem; line-height: 2; text-align: start; }
        .tafsir small { color: var(--bb-muted); }
        .tafsir a { color: var(--ct); font-size: .85rem; font-weight: 600; }
        .reflect { font-size: .85rem; color: var(--bb-muted); text-align: center; font-style: italic; }
        .name { display: grid; justify-items: center; gap: 6px; text-align: center; padding: 18px; }
        .name .big { font-family: var(--bb-font-quran); font-size: 2.4rem; color: var(--ct); line-height: 1.6; }
        .name b { font-size: 1.05rem; }
        .name p { margin: 0; line-height: 1.7; color: var(--bb-muted); }
        .btn.on { background: var(--c); color: #fff; }
    `];

    constructor() {
        super();
        this.back = 0;
        this.setDay();
        this.ayah = null;
        this.name = null;
        this.tafsir = null;
        this.playing = false;
        this.hadith = null;
        this.occasion = null;
        this.error = false;
    }

    /** The day shown, `back` days before today: its date, its occasions and its seed. */
    setDay() {
        this.now = new Date();
        this.now.setDate(this.now.getDate() - this.back);
        this.findOccasions();
        this.dayKey = Number(`${this.now.getFullYear()}${String(this.now.getMonth() + 1).padStart(2, '0')}${String(this.now.getDate()).padStart(2, '0')}`);
    }

    async goDay(delta) {
        this.back = Math.max(0, this.back - delta);
        this.setDay();
        this.stopAudio();
        this.tafsir = null;
        await Promise.all([this.pickAyah(seeded(this.dayKey)), this.pickHadith(seeded(this.dayKey * 7 + 3)), this.pickName()]);
    }

    disconnectedCallback() {
        this.stopAudio();
        super.disconnectedCallback();
    }

    connectedCallback() {
        super.connectedCallback();
        saveProgress('today', { ar: 'آية اليوم وحديثه', en: 'Ayah & hadith of the day', fr: 'Verset et hadith du jour' });
        this.load();
    }

    /** Today's Hijri date and its occasions (again when announced months move the date). */
    findOccasions() {
        this.stamp = hijriStamp();
        this.hijri = hijri(utcDay(this.now));
        this.occasions = occasionsOf(this.hijri, this.now.getDay());
    }

    willUpdate() {
        if (this.stamp !== hijriStamp()) this.findOccasions();
    }

    async load() {
        this.error = false;
        try {
            const [meta, occ] = await Promise.all([fetchJson(`${QURAN}/surahs.json`), fetchJson('/api/today/today.json')]);
            this.meta = meta.surahs;
            this.occasion = occ;
            await Promise.all([this.pickAyah(seeded(this.dayKey)), this.pickHadith(seeded(this.dayKey * 7 + 3)), this.pickName()]);
        } catch (err) {
            console.error('Failed to load the texts of the day:', err);
            this.error = true;
        }
    }

    /** A verse of readable length (6 to 60 words), from a random place in the Quran. */
    async pickAyah(rand, today = true) {
        const total = this.meta.reduce((n, s) => n + s.verses, 0);
        let k = Math.floor(rand() * total);
        const s = this.meta.find(x => (k -= x.verses) < 0) || this.meta[0];
        const start = Math.floor(rand() * s.verses);
        const ar = await fetchJson(`${QURAN}/editions/${ED.ar}/${s.n}.json`);
        const ok = v => { const w = words(v.text); return w >= 6 && w <= 60; };
        const list = ar.chapter;
        const v = list.slice(start).find(ok) || list.slice(0, start).reverse().find(ok) || list[start];
        const tr = {};
        await Promise.all(['en', 'fr'].map(async l => {
            const d = await fetchJson(`${QURAN}/editions/${ED[l]}/${s.n}.json`).catch(() => null);
            tr[l] = d?.chapter.find(x => x.verse === v.verse)?.text || '';
        }));
        this.stopAudio();
        this.tafsir = null;
        this.ayah = { s: s.n, v: v.verse, ar: v.text, ...tr, today };
    }

    /** The Name of Allah of the day: one of the 99, by the date. */
    async pickName() {
        this.names ??= await fetchJson('/api/names/names.json');
        this.name = this.names[Math.floor(seeded(this.dayKey * 13 + 5)() * this.names.length)];
    }

    /** The verse recited, by the reciter chosen in the Quran app. */
    listen(a) {
        if (this.playing) return this.stopAudio();
        const reciter = store.get('quran.prefs', {}).reciter || 'Alafasy_128kbps';
        const pad3 = n => String(n).padStart(3, '0');
        this.audio = new Audio(`https://everyayah.com/data/${reciter}/${pad3(a.s)}${pad3(a.v)}.mp3`);
        this.audio.onended = this.audio.onerror = () => { this.playing = false; };
        this.audio.play().then(() => { this.playing = true; }).catch(() => { this.playing = false; });
    }

    stopAudio() {
        this.audio?.pause();
        this.audio = null;
        this.playing = false;
    }

    /** Al-Jalalayn on the group of verses that holds it; again to close. */
    async explain(a) {
        if (this.tafsir) { this.tafsir = null; return; }
        try {
            const index = await fetchJson('/api/tafsir/jalalayn/index.json');
            const starts = index[a.s] || [1];
            let k = 0;
            starts.forEach((first, i) => { if (first <= a.v) k = i; });
            const part = await fetchJson(`/api/tafsir/jalalayn/${a.s}-${k + 1}.json`);
            const g = part.find(([x, y]) => x <= a.v && a.v <= y);
            this.tafsir = g ? { from: g[0], to: g[1], text: g[2].replace(/^"سُورَة[^\n]*\n\n/, '') } : null;
        } catch {
            this.tafsir = null;
        }
    }

    async pickHadith(rand, today = true) {
        const col = FORTIES[Math.floor(rand() * FORTIES.length)];
        const [ar, en, fr, cols] = await Promise.all([
            fetchJson(`/api/hadith/editions/ara-${col}.json`),
            fetchJson(`/api/hadith/editions/eng-${col}.json`).catch(() => null),
            fetchJson(`/api/hadith/editions/fra-${col}.json`).catch(() => null),
            fetchJson('/api/hadith/collections.json')
        ]);
        const list = ar.hadiths.filter(h => h.text?.trim());
        const h = list[Math.floor(rand() * list.length)];
        const find = d => d?.hadiths.find(x => x.hadithnumber === h.hadithnumber)?.text || '';
        this.hadith = { col, n: h.hadithnumber, ar: h.text, en: find(en), fr: find(fr), book: cols.find(c => c.id === col)?.name, today };
    }

    /** The translation to show under the Arabic: the reader's language, none in Arabic. */
    sub(x) {
        return this.lang === 'ar' ? '' : x[this.lang] || x.en || '';
    }

    tools(x, { ref, url, saveUrl, quran = false, onAnother = null, onToday = null }) {
        const sub = this.sub(x);
        const text = `${x.ar}${sub ? `\n\n${sub}` : ''}\n\n${ref}`;
        const saved = isSaved(saveUrl);
        return html`
            <div class="tools">
                ${onAnother ? html`<button class="btn ghost" @click=${onAnother}>${icon('shuffle')}${this.t('another')}</button>` : ''}
                ${onToday ? html`<button class="icon-btn" @click=${onToday} title=${this.t('ofToday')} aria-label=${this.t('ofToday')}>${icon('today')}</button>` : ''}
                <span class="spacer"></span>
                <a class="icon-btn" href=${url} title=${this.t('open')} aria-label=${this.t('open')}>${icon('open_in_new')}</a>
                <button class="icon-btn ${saved ? 'active' : ''}" title=${this.t('save')} aria-label=${this.t('save')}
                        @click=${() => { toggleSaved({ url: saveUrl, app: 'today', title: ref, text: x.ar, ref }); this.requestUpdate(); }}>${icon(saved ? 'bookmark_added' : 'bookmark_add')}</button>
                <button class="icon-btn" @click=${() => copyText(text)} title=${this.t('copy')} aria-label=${this.t('copy')}>${icon('content_copy')}</button>
                <button class="icon-btn" @click=${() => shareImage({ text: x.ar, sub, ref, quran })} title=${this.t('shareImage')} aria-label=${this.t('shareImage')}>${icon('image')}</button>
                <button class="icon-btn" @click=${() => shareContent({ title: ref, text, url: `${location.origin}${url}` })} title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
            </div>`;
    }

    renderAyah(a, kicker, { main = false, ...extra } = {}) {
        const ref = verseRef(this.meta[a.s - 1], a.v || a.from, a.v ? a.v : a.to || a.from, this.lang);
        const v = a.v || a.from;
        const ar = a.v ? `${a.ar} ﴿${this.num(a.v)}﴾` : a.ar;
        return html`
            <article class="text-card card">
                ${kicker ? html`<span class="kicker">${kicker}</span>` : ''}
                <p class="ar quran" lang="ar">${ar}</p>
                ${this.sub(a) ? html`<p class="tr" dir="ltr">${this.sub(a)}</p>` : ''}
                <button class="ref" style="text-align:start" @click=${() => this.renderRoot.querySelector('bb-verse-modal').open(a.s, v, a.to || v)}>${ref}</button>
                ${main ? html`
                    <div class="chips" style="justify-content:start">
                        <button class="btn ghost ${this.playing ? 'on' : ''}" @click=${() => this.listen(a)}>${icon(this.playing ? 'stop' : 'play_arrow')}${this.t(this.playing ? 'stop' : 'listen')}</button>
                        <button class="btn ghost ${this.tafsir ? 'on' : ''}" @click=${() => this.explain(a)}>${icon('lightbulb')}${this.t('explain')}</button>
                    </div>
                    ${this.tafsir ? html`<div class="tafsir">
                        <small>${this.t('jalalayn')} · ${verseRef(this.meta[a.s - 1], this.tafsir.from, this.tafsir.to, this.lang)}</small>
                        <p class="ar" lang="ar">${this.tafsir.text}</p>
                        <a href="/at-tafsir/?s=${a.s}&v=${a.v}">${this.t('moreTafsir')}</a>
                    </div>` : ''}
                    <p class="reflect">${this.t('reflect')}</p>` : ''}
                ${this.tools(a, { ref, quran: true, url: `/al-quran-al-karim/?chapter=${a.s}&verse=${v}&mode=translation`, saveUrl: `/al-quran-al-karim/?chapter=${a.s}&verse=${v}`, ...extra })}
            </article>`;
    }

    renderHadith(h, kicker, extra = {}) {
        const ref = this.digitsIn(h.ref ? pick(h.ref, this.lang) : `${pick(h.book, this.lang)} ${h.n}`);
        const url = h.b ? `/al-hadith-an-nabawi/?c=${h.col}&b=${h.b}&n=${h.pos}` : `/al-hadith-an-nabawi/?c=${h.col}&n=${h.n}`;
        return html`
            <article class="text-card card">
                ${kicker ? html`<span class="kicker">${kicker}</span>` : ''}
                <p class="ar" lang="ar">${h.ar}</p>
                ${this.sub(h) ? html`<p class="tr" dir="ltr">${this.sub(h)}</p>` : ''}
                <span class="ref">${linkHadith(ref)}${h.grade ? html` · ${this.t('grade', { g: h.grade })}` : ''}</span>
                ${this.tools(h, { ref, url, saveUrl: url, ...extra })}
            </article>`;
    }

    render() {
        const date = formatHijri(this.locale(CAL), utcDay(this.now), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        const greg = new Intl.DateTimeFormat(this.locale('gregory'), { day: 'numeric', month: 'long', year: 'numeric' }).format(this.now);
        const occ = this.occasions.filter(o => this.occasion?.[o]?.length);
        return html`
            <bb-app-bar app="today"></bb-app-bar>
            ${this.error ? errorView(this.t.bind(this), () => this.load()) : !this.ayah || !this.hadith ? loadingView(this.t.bind(this)) : html`
                <main>
                    <section class="date">
                        <div class="daynav">
                            <button class="icon-btn" @click=${() => this.goDay(-1)} title=${this.t('prevDay')} aria-label=${this.t('prevDay')}>${icon('chevron_left', 'flip')}</button>
                            <span class="mid"><strong>${date}</strong><small>${greg}</small></span>
                            <button class="icon-btn" ?disabled=${!this.back} @click=${() => this.goDay(1)} title=${this.t('nextDay')} aria-label=${this.t('nextDay')}>${icon('chevron_right', 'flip')}</button>
                        </div>
                        ${this.back ? html`<button class="btn ghost" @click=${() => this.goDay(this.back)}>${icon('today')}${this.t('backToday')}</button>` : ''}
                        ${this.occasions.length ? html`<div class="chips">${this.occasions.map(o => html`<span class="chip">${pick(OCCASIONS[o], this.lang)}</span>`)}</div>` : ''}
                    </section>

                    <h2>${icon('menu_book')}${this.t('ayahTitle')}</h2>
                    ${this.renderAyah(this.ayah, '', {
                        onAnother: () => this.pickAyah(Math.random, false),
                        onToday: this.ayah.today ? null : () => this.pickAyah(seeded(this.dayKey)),
                        main: true
                    })}

                    <h2>${icon('auto_stories')}${this.t('hadithTitle')}</h2>
                    ${this.renderHadith(this.hadith, '', {
                        onAnother: () => this.pickHadith(Math.random, false),
                        onToday: this.hadith.today ? null : () => this.pickHadith(seeded(this.dayKey * 7 + 3))
                    })}

                    ${this.name ? html`
                        <h2>${icon('auto_awesome')}${this.t('nameTitle')}</h2>
                        <a class="name card" href="/al-asma-al-husna/?n=${this.name.n}" style="text-decoration:none;color:inherit">
                            <span class="big" lang="ar">${this.name.ar}</span>
                            <b>${this.lang === 'ar' ? '' : `${this.name.tr} · `}${this.lang === 'ar' ? this.name.meaning_ar : this.name[this.lang]}</b>
                            ${this.lang === 'ar' ? '' : html`<p lang="ar" dir="rtl">${this.name.meaning_ar}</p>`}
                            <small class="ref">${this.t('allNames')} ${icon('chevron_right', 'flip')}</small>
                        </a>` : ''}

                    <h2>${icon('event')}${this.t('forDay')}</h2>
                    ${occ.length ? html`<div class="occ">${occ.flatMap(o => this.occasion[o].map(x =>
                        x.type === 'ayah' ? this.renderAyah(x, pick(OCCASIONS[o], this.lang)) : this.renderHadith(x, pick(OCCASIONS[o], this.lang))))}</div>`
                        : html`<p class="note">${this.t('nothing')}</p>`}

                    <bb-events></bb-events>
                </main>`}
            <bb-verse-modal></bb-verse-modal>`;
    }
}

customElements.get('today-app') || customElements.define('today-app', TodayApp);
