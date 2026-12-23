import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { coverControls } from '../lib/cover.js';
import { appById } from '../lib/apps.js';
import { store, setQuery, getQuery, saveProgress, logActivity, countOwnActivity } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import { t } from '../lib/guide.js';
import { meaningsSection } from '../lib/dhikr-meanings.js';

// Activity history counts each tap.
countOwnActivity('salli');

// Salli ʿala an-Nabi ﷺ: a counter like the misbaha, only for the prayers on the Prophet ﷺ. Four forms (the short,
// with the salam, the Ibrahimi, the ﷺ said after his name), a daily goal, the last seven days, the days in a row,
// the total, and on Friday a reminder to send many. Each prayer is answered by ten from Allah (Muslim 408), so the
// counter shows those too. Hadith numbers checked in /api/hadith.

const FORMS = [
    { id: 'short', ar: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', short: 'اللهم صلّ على محمد', tr: "Allahumma salli 'ala Muhammad",
      en: 'O Allah, send prayers upon Muhammad', fr: 'Ô Allah, prie sur Muhammad' },
    { id: 'salam', ar: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', short: 'صلِّ وسلِّم', tr: "Allahumma salli wa sallim 'ala nabiyyina Muhammad",
      en: 'O Allah, send prayers and peace upon our Prophet Muhammad', fr: 'Ô Allah, prie sur notre Prophète Muhammad et salue-le' },
    { id: 'saw', ar: 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ', short: 'صلى الله عليه وسلم', tr: "Sallallahu 'alayhi wa sallam",
      en: 'May Allah send prayers and peace upon him', fr: 'Qu’Allah prie sur lui et le salue' },
    { id: 'ibrahimiyya', ar: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
      short: 'الصلاة الإبراهيمية', tr: 'As-salat al-Ibrahimiyya',
      en: 'O Allah, send prayers on Muhammad and the family of Muhammad as You sent prayers on Ibrahim… You are Praiseworthy, Glorious',
      fr: 'Ô Allah, prie sur Muhammad et la famille de Muhammad comme Tu as prié sur Ibrahim… Tu es Digne de louange, Glorieux' }
];

const GOALS = [10, 100, 300, 1000];
const DAY = d => d.toISOString().slice(0, 10);

const INFO = { sections: [
    {
        id: 'virtue', icon: 'favorite', title: t('Its virtue', 'فضلها', 'Son mérite'),
        blocks: [
            { verse: [33, 56] },
            { hadith: { text: t('“Whoever sends one prayer on me, Allah sends ten prayers on him, wipes away ten sins and raises him ten degrees.”', '«مَنْ صَلَّى عَلَيَّ صَلَاةً وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرَ صَلَوَاتٍ، وَحُطَّتْ عَنْهُ عَشْرُ خَطِيئَاتٍ، وَرُفِعَتْ لَهُ عَشْرُ دَرَجَاتٍ».', '« Quiconque prie sur moi une fois, Allah prie sur lui dix fois, efface dix de ses fautes et l’élève de dix degrés. »'),
                ref: t('al-Nasaʾi 1297 (Anas); the ten prayers: Muslim 408', 'النسائي ١٢٩٧ (أنس)؛ والعشر صلوات: مسلم ٤٠٨', 'an-Nasaʾi 1297 (Anas) ; les dix prières : Mouslim 408') } },
            { list: [
                t('“The closest of people to me on the Day of Resurrection are those who send the most prayers on me” (Tirmidhi 484).', '«أَوْلَى النَّاسِ بِي يَوْمَ الْقِيَامَةِ أَكْثَرُهُمْ عَلَيَّ صَلَاةً» (الترمذي ٤٨٤).', '« Les plus proches de moi au Jour de la Résurrection sont ceux qui prient le plus sur moi » (Tirmidhi 484).'),
                t('Ubayy ibn Kaʿb asked how much of his duʿa to give to it; when he said “all of it”, he ﷺ said: “Then your worries will be taken care of and your sins forgiven” (Tirmidhi 2457).', 'سأل أُبيّ بن كعب كم يجعل له من دعائه، فلما قال: أجعل لك صلاتي كلها، قال ﷺ: «إِذًا تُكْفَى هَمَّكَ، وَيُغْفَرُ لَكَ ذَنْبُكَ» (الترمذي ٢٤٥٧).', 'Oubayy ibn Kaʿb demanda quelle part de sa douʿa lui consacrer ; quand il dit « toute », il ﷺ répondit : « Alors tes soucis te seront épargnés et tes péchés pardonnés » (Tirmidhi 2457).'),
                t('“Your prayers reach me wherever you are” (Abu Dawud 2042).', '«وَصَلُّوا عَلَيَّ فَإِنَّ صَلَاتَكُمْ تَبْلُغُنِي حَيْثُ كُنْتُمْ» (أبو داود ٢٠٤٢).', '« Vos prières me parviennent où que vous soyez » (Abou Daoud 2042).')] }
        ]
    },
    {
        id: 'when', icon: 'schedule', title: t('When to say it', 'مواطنها', 'Quand la dire'),
        blocks: [
            { cards: [
                { icon: 'event', title: t('On Friday', 'يوم الجمعة', 'Le vendredi'), text: t('“Send many prayers on me on Friday, for your prayers are shown to me” (Abu Dawud 1047).', '«فَأَكْثِرُوا عَلَيَّ مِنَ الصَّلَاةِ فِيهِ، فَإِنَّ صَلَاتَكُمْ مَعْرُوضَةٌ عَلَيَّ» (أبو داود ١٠٤٧).', '« Multipliez les prières sur moi le vendredi, car elles me sont présentées » (Abou Daoud 1047).') },
                { icon: 'campaign', title: t('After the adhan', 'بعد الأذان', 'Après l’adhan'), text: t('Repeat after the muʾadhdhin, then pray on him ﷺ and ask for al-wasila (Muslim 384).', 'قل مثل ما يقول المؤذن، ثم صلِّ عليه ﷺ وسل له الوسيلة (مسلم ٣٨٤).', 'Répète après le muezzin, puis prie sur lui ﷺ et demande pour lui al-wasila (Mouslim 384).') },
                { icon: 'front_hand', title: t('In every duʿa', 'في الدعاء', 'Dans chaque douʿa'), text: t('Begin with praise of Allah, then the prayer on the Prophet ﷺ, then ask (Tirmidhi 3477).', 'ابدأ بحمد الله، ثم بالصلاة على النبي ﷺ، ثم سل حاجتك (الترمذي ٣٤٧٧).', 'Commence par louer Allah, puis prie sur le Prophète ﷺ, puis demande (Tirmidhi 3477).') },
                { icon: 'record_voice_over', title: t('When his name is said', 'عند ذكر اسمه', 'Quand son nom est cité'), text: t('“The miser is the one before whom I am mentioned and who does not pray on me” (Tirmidhi 3546).', '«الْبَخِيلُ الَّذِي مَنْ ذُكِرْتُ عِنْدَهُ فَلَمْ يُصَلِّ عَلَيَّ» (الترمذي ٣٥٤٦).', '« L’avare est celui devant qui on me mentionne et qui ne prie pas sur moi » (Tirmidhi 3546).') },
                { icon: 'mosque', title: t('In the prayer', 'في الصلاة', 'Dans la prière'), text: t('In the tashahhud, with the Ibrahimi form he ﷺ taught (Bukhari 3370).', 'في التشهد بالصيغة الإبراهيمية التي علّمها ﷺ (البخاري ٣٣٧٠).', 'Dans le tachahhoud, avec la formule abrahamique qu’il ﷺ enseigna (Boukhari 3370).') }] }
        ]
    },
    {
        id: 'forms', icon: 'format_quote', title: t('Which words?', 'بأي صيغة؟', 'Quelle formule ?'),
        blocks: [
            { p: t('Any words that pray on him ﷺ are a prayer on him. The best is the Ibrahimi form, which he ﷺ taught himself when the Companions asked “how do we pray on you?” (Bukhari 3370). For counting, the short forms are easiest; say the full one at least in the prayer and on Friday. Avoid forms with words that exceed bounds or are not known in the Sunnah.', 'كل لفظ فيه صلاة عليه ﷺ فهو صلاة عليه. وأفضلها الصيغة الإبراهيمية التي علّمها ﷺ أصحابه لما سألوه: كيف نصلي عليك؟ (البخاري ٣٣٧٠). وللعدّ الصيغ القصيرة أيسر، وقل الكاملة في الصلاة ويوم الجمعة على الأقل. وتجنّب الصيغ التي فيها غلوّ أو ألفاظ لا تُعرف في السنة.', 'Toute parole qui prie sur lui ﷺ est une prière sur lui. La meilleure est la formule abrahamique, qu’il ﷺ enseigna quand les Compagnons demandèrent « comment prier sur toi ? » (Boukhari 3370). Pour compter, les formules courtes sont plus faciles ; dis la complète au moins dans la prière et le vendredi. Évite les formules excessives ou inconnues de la Sunna.') },
            { links: [{ href: '/as-salat-al-ibrahimiyya/', icon: 'favorite', label: t('The Ibrahimi prayer', 'الصلاة الإبراهيمية', 'La prière abrahamique') }, { href: '/al-misbaha/', icon: 'adjust', label: t('Tasbih', 'المسبحة', 'Tasbih') }, { href: '/at-tadhkirat/', icon: 'notifications', label: t('Reminders', 'التذكيرات', 'Rappels') }] }
        ]
    }
] };

// Last, what the words of the salawat mean.
INFO.sections.push(meaningsSection(['salawat', 'salat-nabi', 'ibrahimiyya']));

export class SalliApp extends I18nElement {
    static properties = {
        form: { state: true },
        goal: { state: true },
        days: { state: true },
        pulse: { state: true }
    };

    static strings = {
        en: { goal: 'Daily goal', today: 'Today', total: 'All time', streak: 'Days in a row', week: 'The last seven days', reset: 'Reset today',
            ten: 'Allah’s prayers on you for them: {n}', reached: 'Goal reached, may Allah accept', friday: 'Today is Friday: send many prayers on him ﷺ', tap: 'Tap the circle, or press Space', of: 'of {n}' },
        ar: { goal: 'الهدف اليومي', today: 'اليوم', total: 'المجموع', streak: 'أيام متتالية', week: 'آخر سبعة أيام', reset: 'تصفير اليوم',
            ten: 'صلاة الله عليك بها: {n}', reached: 'بلغت هدفك، تقبّل الله', friday: 'اليوم جمعة: أكثِر من الصلاة عليه ﷺ', tap: 'اضغط على الدائرة أو زر المسافة', of: 'من {n}' },
        fr: { goal: 'Objectif du jour', today: 'Aujourd’hui', total: 'Au total', streak: 'Jours d’affilée', week: 'Les sept derniers jours', reset: 'Remettre à zéro',
            ten: 'Prières d’Allah sur toi en retour : {n}', reached: 'Objectif atteint, qu’Allah accepte', friday: 'C’est vendredi : multiplie les prières sur lui ﷺ', tap: 'Touchez le cercle ou appuyez sur Espace', of: 'sur {n}' }
    };

    static styles = [base, coverControls, css`
        :host { display: block; min-height: 100vh; --c: #2f7a5f; }
        main { max-width: 560px; margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: flex; flex-direction: column; align-items: center; gap: 18px; }
        bb-cover { align-self: stretch; }
        .chips { display: flex; gap: 8px; overflow-x: auto; width: 100%; padding-bottom: 2px; }
        .goals { display: flex; gap: 8px; align-items: center; }
        .goals .hint { color: rgba(255, 255, 255, .85); font-size: .8rem; }
        .goals .seg button { min-width: 48px; }
        .peek { display: flex; gap: 6px; flex-wrap: wrap; }
        .peek .chip { font-size: .82rem; }
        .friday { display: flex; gap: 8px; align-items: center; padding: 10px 14px; border-radius: var(--bb-radius); font-weight: 600;
            background: color-mix(in srgb, var(--c) 14%, var(--bb-surface, transparent)); color: var(--ct); }
        .phrase { text-align: center; display: grid; gap: 4px; }
        .phrase .ar { font-family: var(--bb-font-ar); font-size: clamp(1.6rem, 1.2rem + 2vw, 2.3rem); line-height: 1.8; }
        .phrase .ar.long { font-size: clamp(1.05rem, .95rem + .6vw, 1.35rem); line-height: 2; }
        .phrase small { color: var(--bb-muted); }
        .ring { position: relative; width: min(78vw, 320px); aspect-ratio: 1; border-radius: 50%; display: grid; place-items: center;
            background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--c) 18%, var(--bb-elevated)), var(--bb-elevated) 70%);
            box-shadow: var(--bb-shadow), inset 0 0 0 1px var(--bb-border); touch-action: manipulation; user-select: none; -webkit-user-select: none; transition: transform .08s; }
        .ring:active, .ring.pulse { transform: scale(.97); }
        .ring svg { position: absolute; inset: 0; transform: rotate(-90deg); }
        .ring circle { fill: none; stroke-width: 10; }
        .ring .bg { stroke: var(--bb-surface-2); }
        .ring .fg { stroke: var(--c); stroke-linecap: round; transition: stroke-dashoffset .2s var(--bb-ease); }
        .count { display: grid; justify-items: center; gap: 2px; }
        .count .saw { font-family: var(--bb-font-ar); font-size: 1.6rem; color: var(--ct); line-height: 1; }
        .count strong { font-size: clamp(3.4rem, 2.5rem + 5vw, 5rem); font-weight: 700; font-variant-numeric: tabular-nums; line-height: 1; }
        .count span { color: var(--bb-muted); font-size: .95rem; }
        .ten { color: var(--ct); font-weight: 600; font-size: .92rem; }
        .reached { color: var(--ct); font-weight: 600; display: inline-flex; gap: 6px; align-items: center; }
        .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; width: 100%; }
        .stat { display: grid; justify-items: center; gap: 2px; padding: 10px 6px; border-radius: var(--bb-radius); background: var(--bb-surface); text-align: center; }
        .stat b { font-size: 1.3rem; font-variant-numeric: tabular-nums; }
        .stat small { color: var(--bb-muted); font-size: .78rem; }
        .week { width: 100%; display: grid; gap: 8px; }
        .week h3 { margin: 0; font-size: .85rem; color: var(--bb-muted); font-weight: 600; }
        .bars { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; align-items: end; height: 96px; }
        .bar { display: grid; grid-template-rows: 1fr auto auto; justify-items: center; gap: 3px; height: 100%; }
        .bar i { align-self: end; width: 70%; min-height: 3px; border-radius: 6px 6px 2px 2px; background: color-mix(in srgb, var(--c) 35%, transparent); }
        .bar.met i { background: var(--c); }
        .bar.today small { color: var(--ct); font-weight: 700; }
        .bar small { font-size: .7rem; color: var(--bb-muted); font-variant-numeric: tabular-nums; }
        .row { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
        .hint { color: var(--bb-muted); font-size: .8rem; text-align: center; }
        .info { max-width: 720px; margin: 0 auto; padding: 0 var(--bb-gutter) 48px; }
        /* The guide follows the tool: no end-of-page space between them. */
        main:has(+ .info) { padding-bottom: 8px; }
    `];

    constructor() {
        super();
        const saved = store.get('salli.state', {});
        const f = getQuery('f') || saved.form;
        this.form = FORMS.find(x => x.id === f) ? f : FORMS[0].id;
        const g = parseInt(getQuery('g') ?? saved.goal, 10);
        this.goal = GOALS.includes(g) ? g : 100;
        this.days = store.get('salli.days', {});
        this.pulse = false;
        this._onKey = e => {
            const el = e.composedPath()[0];
            if ((e.key === ' ' || e.key === 'Enter') && !el.closest?.('button, input, select, a')) {
                e.preventDefault();
                this.tap();
            }
        };
    }

    connectedCallback() {
        super.connectedCallback();
        addEventListener('keydown', this._onKey);
    }

    disconnectedCallback() {
        removeEventListener('keydown', this._onKey);
        super.disconnectedCallback();
    }

    get item() { return FORMS.find(x => x.id === this.form); }
    get todayKey() { return DAY(new Date()); }
    get todayCount() { return this.days[this.todayKey] || 0; }
    get total() { return Object.values(this.days).reduce((a, b) => a + b, 0); }

    /** Days in a row with at least one prayer, ending today (or yesterday, if today has none yet). */
    get streak() {
        const d = new Date();
        if (!this.days[DAY(d)]) d.setDate(d.getDate() - 1);
        let n = 0;
        while (this.days[DAY(d)]) { n++; d.setDate(d.getDate() - 1); }
        return n;
    }

    meaning(x) {
        return this.shown(['ar', 'en', 'fr']).filter(l => l !== 'ar').map(l => x[l]).join(' · ');
    }

    save() {
        store.set('salli.state', { form: this.form, goal: this.goal });
        store.set('salli.days', this.days);
    }

    tap() {
        const before = this.todayCount;
        this.days = { ...this.days, [this.todayKey]: before + 1 };
        logActivity('salli', 1, { label: { ar: this.item.short, en: this.item.tr, fr: this.item.tr } });
        navigator.vibrate?.(before + 1 === this.goal ? [60, 60, 60] : 10);
        this.pulse = true;
        clearTimeout(this._p);
        this._p = setTimeout(() => (this.pulse = false), 90);
        this.save();
    }

    reset() {
        const days = { ...this.days };
        delete days[this.todayKey];
        this.days = days;
        this.save();
    }

    willUpdate(changed) {
        if (changed.has('form') || changed.has('goal')) {
            setQuery({ f: this.form, g: this.goal });
            saveProgress('salli', { ar: this.item.short, en: this.item.tr, fr: this.item.tr });
        }
    }

    renderWeek() {
        const L = this.lang, out = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            out.push({ d, n: this.days[DAY(d)] || 0, today: i === 0 });
        }
        const max = Math.max(this.goal, ...out.map(x => x.n));
        const wd = new Intl.DateTimeFormat(L === 'ar' ? 'ar' : L, { weekday: 'narrow' });
        return html`<div class="week"><h3>${this.t('week')}</h3><div class="bars">${out.map(x => html`
            <div class="bar ${x.n >= this.goal ? 'met' : ''} ${x.today ? 'today' : ''}" title=${x.d.toLocaleDateString()}>
                <i style="height:${(x.n / max) * 100}%"></i><small>${this.num(x.n)}</small><small>${wd.format(x.d)}</small>
            </div>`)}</div></div>`;
    }

    render() {
        const x = this.item, n = this.todayCount;
        const r = 150, c = 2 * Math.PI * r, p = Math.min(1, n / this.goal);
        const friday = new Date().getDay() === 5;
        const app = appById('salli');
        return html`
            <bb-app-bar app="salli" langs="ar,en,fr">
                <button slot="actions" class="icon-btn" @click=${() => copyText([x.ar, x.tr, this.meaning(x)].filter(Boolean).join('\n'))}
                        title=${this.t('copy')} aria-label=${this.t('copy')}>${icon('content_copy')}</button>
                <button slot="actions" class="icon-btn" @click=${() => shareContent({ title: pick(app.name, this.lang), text: x.ar, url: location.href })}
                        title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
            </bb-app-bar>
            <main>
                <bb-cover key="salli" tone="teal" glyph="favorite" heading=${pick(app.name, this.lang)}>
                    <div class="chips" role="listbox">
                        ${FORMS.map(f => html`<button class="chip ${f.id === this.form ? 'active' : ''}" role="option" aria-selected=${f.id === this.form}
                            @click=${() => { this.form = f.id; this.save(); }}>${this.lang === 'ar' ? f.short : f.tr}</button>`)}
                    </div>
                    <div class="goals">
                        <span class="hint">${this.t('goal')}</span>
                        <div class="seg" role="group">${GOALS.map(g => html`<button aria-pressed=${this.goal === g} @click=${() => { this.goal = g; this.save(); }}>${this.num(g)}</button>`)}</div>
                    </div>
                    <div slot="peek" class="peek">
                        <span class="chip">${icon('favorite')}${this.lang === 'ar' ? x.short : x.tr}</span>
                        <span class="chip">${icon('flag')}${this.num(n)} / ${this.num(this.goal)}</span>
                    </div>
                </bb-cover>
                ${friday ? html`<div class="friday">${icon('event')}${this.t('friday')}</div>` : ''}
                <div class="phrase">
                    <span class="ar ${x.ar.length > 60 ? 'long' : ''}" lang="ar">${x.ar}</span>
                    <small>${[x.tr, this.meaning(x)].filter(Boolean).join(' · ')}</small>
                </div>
                <button class="ring ${this.pulse ? 'pulse' : ''}" @click=${() => this.tap()} aria-label="+1">
                    <svg viewBox="0 0 320 320" aria-hidden="true">
                        <circle class="bg" cx="160" cy="160" r=${r}></circle>
                        <circle class="fg" cx="160" cy="160" r=${r} stroke-dasharray=${c} stroke-dashoffset=${c * (1 - p)}></circle>
                    </svg>
                    <span class="count" aria-live="polite">
                        <span class="saw">ﷺ</span>
                        <strong>${this.num(n)}</strong>
                        <span>${this.t('of', { n: this.num(this.goal) })}</span>
                    </span>
                </button>
                ${n >= this.goal ? html`<span class="reached">${icon('task_alt')}${this.t('reached')}</span>` : ''}
                ${n ? html`<span class="ten">${this.t('ten', { n: this.num(n * 10) })}</span>` : ''}
                <div class="stats">
                    <div class="stat"><b>${this.num(n)}</b><small>${this.t('today')}</small></div>
                    <div class="stat"><b>${this.num(this.streak)}</b><small>${this.t('streak')}</small></div>
                    <div class="stat"><b>${this.num(this.total)}</b><small>${this.t('total')}</small></div>
                </div>
                ${this.renderWeek()}
                <div class="row"><button class="chip" @click=${() => this.reset()}>${icon('restart_alt')}${this.t('reset')}</button></div>
                <p class="hint">${this.t('tap')}</p>
            </main>
            <div class="info"><bb-guide .doc=${INFO} key="salli.info"></bb-guide></div>
        `;
    }
}

customElements.get('salli-app') || customElements.define('salli-app', SalliApp);
