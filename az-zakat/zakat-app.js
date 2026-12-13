import { html, css } from '../lib/lit.js';
import { I18nElement, pick, format } from '../lib/i18n.js';
import { base, icon, pinnedRow, SectionSpy } from '../lib/ui.js';
import { store, saveProgress, setQuery, getQuery } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import '../lib/verse-modal.js';
import '../lib/verse-quote.js';
import { quranText, verseStyles } from '../lib/verse-links.js';
import { SECTIONS, PRICES, DISCLAIMER } from './zakat-guide.js';
import { utcDay, formatHijri, CAL } from '../lib/hijri.js';

// Zakat on wealth: 2.5% of zakatable wealth once it reaches the nisab and a lunar year has
// passed on it. Nisab: 85 g of gold (20 mithqals) or 595 g of silver (200 dirhams). Prices are
// typed by the user, or fetched only when they press "Live prices" (fawazahmed0/exchange-api: the
// ounce of gold and silver in each currency). Amounts, prices and the yearly log stay on this device.
// The guide (?view=guide&sec=…) explains zakat with worked examples: see zakat-guide.js.
const GOLD_NISAB = 85;
const SILVER_NISAB = 595;
const RATE = 0.025;
const KARATS = [24, 22, 21, 18];
const FIELDS = ['cash', 'goldGrams', 'silverGrams', 'investments', 'trade', 'owed', 'debts'];
const CURRENCIES = ['EUR', 'USD', 'GBP', 'SAR', 'AED', 'KWD', 'BHD', 'OMR', 'QAR', 'JOD', 'DZD', 'MAD', 'TND', 'EGP', 'LBP',
    'TRY', 'PKR', 'INR', 'IDR', 'MYR', 'CAD', 'AUD', 'SGD', 'ZAR', 'NGN'];
// The currency used to be typed freely: keep what earlier versions saved.
const SYMBOLS = { '€': 'EUR', '$': 'USD', '£': 'GBP', 'DA': 'DZD', 'DH': 'MAD', 'DT': 'TND' };
const OUNCE = 31.1034768;  // grams in a troy ounce
// The same files from two hosts: the second answers when the first is down.
const RATES = c => [`https://latest.currency-api.pages.dev/v1/currencies/${c}.json`,
    `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${c}.json`];

/** Price of a gram of gold and of silver in a currency, and the day of the rates. */
async function livePrices(currency) {
    const c = currency.toLowerCase();
    for (const url of RATES(c)) {
        try {
            const res = await fetch(url, { cache: 'no-cache' });
            if (!res.ok) continue;
            const data = await res.json();
            const r = data[c];
            if (r?.xau > 0 && r?.xag > 0) return { gold: 1 / r.xau / OUNCE, silver: 1 / r.xag / OUNCE, date: data.date };
        } catch { /* try the next host */ }
    }
    throw new Error('No price source answered');
}

export class ZakatApp extends I18nElement {
    static properties = {  // not "v": short names clash with Lit internals
        values: { state: true }, view: { state: true }, logs: { state: true },
        fetching: { state: true }, liveFailed: { state: true }, flash: { state: true }, clearing: { state: true }
    };

    static strings = {
        en: {
            intro: 'Zakat on wealth is 2.5% of what you own once it reaches the nisab and a lunar year has passed on it.',
            prices: 'Prices today (per gram)', goldPrice: 'Gold 24 carats', silverPrice: 'Silver', currency: 'Currency',
            live: 'Live prices', loading: 'Fetching…', liveTag: 'live', updated: 'Prices of {date}', liveError: 'Prices could not be fetched. Check your connection or type them.',
            liveNote: 'Market price of pure metal; check with a local dealer. Only the currency is sent to fetch it.',
            investments: 'Investments: shares, funds, crypto held for gain', progress: 'Towards the nisab',
            sadaqah: 'Voluntary charity (sadaqah) is always rewarded.',
            save: 'Save to the yearly log', saved: 'Saved', print: 'Print the summary', log: 'Yearly zakat log', logEmpty: 'No year saved yet.',
            logLabel: 'Year or label', clearLog: 'Clear the log', confirmClear: 'Tap again to clear', remove: 'Remove', basis: 'Nisab basis',
            summary: 'Zakat summary', printed: 'Calculated on {date}',
            assets: 'What you own', cash: 'Cash and bank balances', gold: 'Gold', goldGrams: 'Weight (g)', karat: 'Carats',
            silverGrams: 'Silver (g)', trade: 'Goods held for trade (value)', owed: 'Money owed to you that you expect to be repaid', debts: 'Debts you must pay now',
            nisab: 'Nisab', nisabGold: 'Gold (85 g)', nisabSilver: 'Silver (595 g)',
            nisabHint: 'Many councils use the silver nisab for money, as it reaches more people in need; others use gold. Ask a scholar you trust if unsure.',
            total: 'Zakatable wealth', threshold: 'Nisab value', due: 'Zakat due', notDue: 'Below the nisab: no zakat is due on this wealth.',
            needPrice: 'Enter the price per gram of the nisab metal to compare.', copy: 'Copy the result', reset: 'Clear',
            hawl: 'Due only once a full lunar (Hijri) year has passed with the wealth at or above the nisab.',
            jewellery: 'Scholars differ on gold and silver jewellery worn for use; include it if you follow the opinion that it is due.',
            privacy: 'Amounts stay on this device.',
            calculator: 'Calculator', guide: 'Guide', contents: 'Contents', notCounted: 'not counted',
            dueOn: 'Zakat: {due} (2.5% of {total})', nothing: 'Below the nisab: nothing is due.',
            withSilver: 'With the silver nisab ({n})', withGold: 'With the gold nisab ({n})', none: 'nothing due',
            toCalc: 'Calculate my zakat'
        },
        ar: {
            intro: 'زكاة المال ربع العشر (٢٫٥٪) مما تملك إذا بلغ النصاب وحال عليه الحول.',
            prices: 'الأسعار اليوم (للغرام)', goldPrice: 'الذهب عيار ٢٤', silverPrice: 'الفضة', currency: 'العملة',
            live: 'أسعار اليوم', loading: 'جارٍ الجلب…', liveTag: 'مباشر', updated: 'أسعار {date}', liveError: 'تعذّر جلب الأسعار. تحقق من الاتصال أو أدخلها بنفسك.',
            liveNote: 'سعر السوق للمعدن الخالص؛ تحقق منه عند صائغ قريب. لا يُرسل لجلبه إلا رمز العملة.',
            investments: 'الاستثمارات: أسهم وصناديق وعملات رقمية للتنمية', progress: 'نحو النصاب',
            sadaqah: 'والصدقة التطوعية مأجور صاحبها دائماً.',
            save: 'حفظ في سجل الأعوام', saved: 'تم الحفظ', print: 'طباعة الملخص', log: 'سجل الزكاة السنوي', logEmpty: 'لم يُحفظ أي عام بعد.',
            logLabel: 'السنة أو وصف', clearLog: 'مسح السجل', confirmClear: 'اضغط مرة أخرى للمسح', remove: 'حذف', basis: 'النصاب المعتمد',
            summary: 'ملخص الزكاة', printed: 'حُسبت في {date}',
            assets: 'ما تملكه', cash: 'النقود والأرصدة البنكية', gold: 'الذهب', goldGrams: 'الوزن (غ)', karat: 'العيار',
            silverGrams: 'الفضة (غ)', trade: 'عروض التجارة (قيمتها)', owed: 'ديون لك على غيرك ترجو سدادها', debts: 'ديون عليك حالّة الآن',
            nisab: 'النصاب', nisabGold: 'الذهب (٨٥ غ)', nisabSilver: 'الفضة (٥٩٥ غ)',
            nisabHint: 'كثير من المجامع الفقهية تعتمد نصاب الفضة في النقود لأنه أنفع للفقراء، ويعتمد آخرون الذهب. اسأل من تثق بعلمه عند الشك.',
            total: 'المال الزكوي', threshold: 'قيمة النصاب', due: 'الزكاة الواجبة', notDue: 'لم يبلغ المال النصاب: لا زكاة فيه.',
            needPrice: 'أدخل سعر غرام معدن النصاب للمقارنة.', copy: 'نسخ النتيجة', reset: 'مسح',
            hawl: 'تجب إذا حال الحول الهجري كاملاً والمال بالغ للنصاب.',
            jewellery: 'اختلف العلماء في زكاة حلي الذهب والفضة المعدّ للاستعمال؛ أدخله إن كنت تأخذ بقول من أوجبها.',
            privacy: 'تبقى المبالغ على هذا الجهاز.',
            calculator: 'الحاسبة', guide: 'الدليل', contents: 'المحتويات', notCounted: 'لا يُحسب',
            dueOn: 'الزكاة: {due} (2.5٪ من {total})', nothing: 'لم يبلغ النصاب: لا زكاة عليه.',
            withSilver: 'على نصاب الفضة ({n})', withGold: 'على نصاب الذهب ({n})', none: 'لا شيء عليه',
            toCalc: 'احسب زكاتي'
        },
        fr: {
            intro: 'La zakat sur les biens est de 2,5 % de ce que vous possédez dès que cela atteint le nisab et qu’une année lunaire s’est écoulée.',
            prices: 'Prix du jour (au gramme)', goldPrice: 'Or 24 carats', silverPrice: 'Argent', currency: 'Devise',
            live: 'Cours du jour', loading: 'Chargement…', liveTag: 'en direct', updated: 'Cours du {date}', liveError: 'Impossible de récupérer les cours. Vérifiez la connexion ou saisissez-les.',
            liveNote: 'Cours du métal pur ; vérifiez auprès d’un bijoutier. Seule la devise est envoyée pour l’obtenir.',
            investments: 'Placements : actions, fonds, crypto détenus pour fructifier', progress: 'Vers le nisab',
            sadaqah: 'L’aumône volontaire (sadaqa) est toujours récompensée.',
            save: 'Enregistrer dans le journal', saved: 'Enregistré', print: 'Imprimer le résumé', log: 'Journal annuel de la zakat', logEmpty: 'Aucune année enregistrée.',
            logLabel: 'Année ou libellé', clearLog: 'Vider le journal', confirmClear: 'Touchez encore pour vider', remove: 'Supprimer', basis: 'Nisab retenu',
            summary: 'Résumé de la zakat', printed: 'Calculé le {date}',
            assets: 'Ce que vous possédez', cash: 'Liquidités et comptes', gold: 'Or', goldGrams: 'Poids (g)', karat: 'Carats',
            silverGrams: 'Argent (g)', trade: 'Marchandises destinées au commerce (valeur)', owed: 'Créances que vous pensez récupérer', debts: 'Dettes à payer maintenant',
            nisab: 'Nisab', nisabGold: 'Or (85 g)', nisabSilver: 'Argent (595 g)',
            nisabHint: 'Beaucoup de conseils retiennent le nisab de l’argent pour la monnaie, plus favorable aux pauvres ; d’autres celui de l’or. En cas de doute, demandez à un savant de confiance.',
            total: 'Biens soumis à la zakat', threshold: 'Valeur du nisab', due: 'Zakat due', notDue: 'En dessous du nisab : pas de zakat sur ces biens.',
            needPrice: 'Indiquez le prix au gramme du métal du nisab pour comparer.', copy: 'Copier le résultat', reset: 'Effacer',
            hawl: 'Due seulement après une année lunaire complète au-dessus du nisab.',
            jewellery: 'Les savants divergent sur les bijoux d’or et d’argent portés ; incluez-les si vous suivez l’avis qui les soumet à la zakat.',
            privacy: 'Les montants restent sur cet appareil.',
            calculator: 'Calculatrice', guide: 'Guide', contents: 'Sommaire', notCounted: 'non compté',
            dueOn: 'Zakat : {due} (2,5 % de {total})', nothing: 'En dessous du nisab : rien n’est dû.',
            withSilver: 'Avec le nisab de l’argent ({n})', withGold: 'Avec le nisab de l’or ({n})', none: 'rien n’est dû',
            toCalc: 'Calculer ma zakat'
        }
    };

    static styles = [base, pinnedRow, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #a83e81; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .note { color: var(--bb-muted); text-align: center; line-height: 1.7; }
        .note { font-size: .85rem; text-align: start; }
        h2 { font-size: var(--bb-h2, 1.05rem); }
        .form { padding: 16px; display: grid; gap: 12px; }
        .field { display: grid; gap: 6px; }
        .field > span { font-size: .85rem; font-weight: 600; color: var(--bb-muted); }
        .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        input, select { width: 100%; min-height: 44px; padding: 0 12px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border);
            background: var(--bb-surface); color: var(--bb-text); font-size: 1rem; font-variant-numeric: tabular-nums; }
        input:focus, select:focus { outline: 0; border-color: var(--c); }
        .result { padding: 18px; display: grid; gap: 10px; border-inline-start: 5px solid var(--c); }
        .line { display: flex; justify-content: space-between; gap: 12px; }
        .line span { color: var(--bb-muted); }
        .due { font-size: 1.6rem; font-weight: 700; color: var(--ct); }
        .actions { display: flex; gap: 10px; flex-wrap: wrap; }
        .actions .btn { flex: 1 1 auto; justify-content: center; white-space: nowrap; }
        .views { display: flex; justify-content: center; }
        .views .seg { width: min(100%, 360px); }
        .views .seg button { flex: 1; justify-content: center; }
        .toc .chip { display: inline-flex; align-items: center; gap: 6px; }
        .section { padding: 18px; display: grid; gap: 14px; scroll-margin-top: calc(var(--bb-bar-h) + 62px); }
        .section > header { display: flex; align-items: center; gap: 10px; }
        .section > header > .icon { color: var(--ct); }
        .section > header h2 { flex: 1; font-size: var(--bb-h2, 1.05rem); }
        .section h3 { font-size: .98rem; margin-top: 4px; }
        .section p, .section li { line-height: 1.85; }
        .section ul, .section ol { padding-inline-start: 22px; display: grid; gap: 4px; }
        .hadith { margin: 0; padding: 12px 16px; border-inline-start: 4px solid var(--c); background: color-mix(in srgb, var(--c) 8%, transparent);
            border-radius: var(--bb-radius-sm); display: grid; gap: 6px; line-height: 1.9; }
        .hadith cite { font-style: normal; font-size: .85rem; color: var(--bb-muted); }
        .diff { padding: 10px 14px; border-radius: var(--bb-radius-sm); border: 1px dashed var(--bb-border); color: var(--bb-muted);
            font-size: .92rem; line-height: 1.8; display: flex; gap: 8px; }
        .diff .icon { font-size: 20px; color: var(--ct); }
        .people { display: grid; gap: 10px; }
        details.person { border: 1px solid var(--bb-border); border-radius: var(--bb-radius); background: var(--bb-surface); }
        details.person summary { list-style: none; cursor: pointer; display: flex; align-items: center; gap: 12px; padding: 12px 14px; }
        details.person summary::-webkit-details-marker { display: none; }
        .avatar { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; flex: none;
            color: var(--ct); background: color-mix(in srgb, var(--c) 14%, transparent); }
        details.person summary b { flex: 1; }
        details.person summary .chev { transition: transform .2s; color: var(--bb-muted); }
        details.person[open] summary .chev { transform: rotate(180deg); }
        .person .body { padding: 0 14px 14px; display: grid; gap: 12px; }
        .person .who { color: var(--bb-muted); }
        .case { display: grid; gap: 6px; }
        .case h4 { font-size: .9rem; color: var(--ct); line-height: 1.6; }
        .rows { display: grid; font-variant-numeric: tabular-nums; }
        .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 6px 0; border-bottom: 1px solid var(--bb-border); }
        .row.skip span { color: var(--bb-muted); }
        .row.skip small { color: var(--bb-muted); white-space: nowrap; }
        .row.total { border-bottom: 0; font-weight: 700; }
        .row b { white-space: nowrap; }
        .verdict { padding: 10px 12px; border-radius: var(--bb-radius-sm); background: color-mix(in srgb, var(--c) 10%, transparent); display: grid; gap: 4px; }
        .verdict strong { color: var(--ct); }
        .tools { display: flex; gap: 2px; }
        .live { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
        .live .btn { min-height: var(--bb-btn-sm, 38px); padding: 6px 14px; }
        .live small { color: var(--bb-muted); }
        .live small.err { color: var(--bb-danger); }
        .tag { font-size: .68rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; padding: 1px 7px; border-radius: 999px;
            color: var(--ct); background: color-mix(in srgb, var(--c) 16%, transparent); margin-inline-start: 6px; }
        .bar { height: 10px; border-radius: 999px; background: var(--bb-surface); overflow: hidden; border: 1px solid var(--bb-border); }
        .bar i { display: block; height: 100%; background: var(--c); border-radius: inherit; transition: width .3s; }
        .log { padding: 16px; display: grid; gap: 10px; }
        .log header { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
        .log header .btn { min-height: var(--bb-btn-sm, 38px); padding: 4px 12px; font-weight: 500; }
        .log table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; font-size: .92rem; }
        .log th { text-align: start; font-size: .75rem; color: var(--bb-muted); font-weight: 600; padding: 4px 6px; }
        .log td { padding: 8px 6px; border-top: 1px solid var(--bb-border); vertical-align: middle; }
        .log td small { display: block; color: var(--bb-muted); font-size: .75rem; }
        .log td.num { white-space: nowrap; }
        .save { display: flex; gap: 8px; }
        .save input { flex: 1; min-width: 0; }
        .print-only { display: none; }
        @media print {
            bb-app-bar, .views, .intro, .no-print, .actions, .log .icon-btn, .log header .btn { display: none !important; }
            .print-only { display: grid; }
            main { padding: 0; max-width: none; }
        }
    `];

    constructor() {
        super();
        this.spy = new SectionSpy(this, 'section.section');
        this.quran = quranText(this);
        const saved = store.get('zakat', {});
        const currency = SYMBOLS[saved.currency?.trim()] ?? saved.currency?.trim().toUpperCase();
        this.values = { goldPrice: '', silverPrice: '', karat: 24, nisab: 'silver', ...saved,
            currency: CURRENCIES.includes(currency) ? currency : 'EUR' };
        this.logs = store.get('zakat.logs', []);
        this.fetching = false;
        this.liveFailed = false;
        this.view = getQuery('view') === 'guide' ? 'guide' : 'calc';
    }

    async firstUpdated() {
        const sec = getQuery('sec');
        if (this.view !== 'guide' || !sec) return;
        // the verses above the section load first, or they would push it down after the scroll
        await Promise.all([...this.renderRoot.querySelectorAll('bb-verse-quote')].map(q => q.ready));
        await document.fonts.ready;
        this.renderRoot.getElementById(sec)?.scrollIntoView();
    }

    setView(view) {
        this.view = view;
        setQuery({ view: view === 'guide' ? 'guide' : null, sec: null });
        window.scrollTo(0, 0);
    }

    goto(id) {
        setQuery({ view: 'guide', sec: id });
        this.renderRoot.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }

    set(k, value) {
        this.setMany({ [k]: value });
    }

    setMany(changes) {
        this.values = { ...this.values, ...changes };
        store.set('zakat', this.values);
        saveProgress('zakat', this.t('due'));
    }

    /** Gold and silver per gram in the chosen currency, rounded as a dealer would show them. */
    async fetchPrices() {
        this.fetching = true;
        this.liveFailed = false;
        try {
            const p = await livePrices(this.values.currency);
            const round = x => String(x < 10 ? Math.round(x * 1000) / 1000 : Math.round(x * 100) / 100);
            this.setMany({ goldPrice: round(p.gold), silverPrice: round(p.silver), priceDate: p.date, live: true });
        } catch (err) {
            console.error('Live prices:', err);
            this.liveFailed = true;
        } finally {
            this.fetching = false;
        }
    }

    setCurrency(currency) {
        this.set('currency', currency);
        // Live prices were in the old currency: fetch them again in the new one.
        if (this.values.live) this.fetchPrices();
    }

    /** The current Hijri year, the default label of a log entry. */
    get hijriYear() {
        return formatHijri(this.locale(CAL), utcDay(), { year: 'numeric' });
    }

    saveLog(r) {
        const label = this.renderRoot.querySelector('#logLabel')?.value.trim() || this.hijriYear;
        const entry = { id: Date.now(), date: new Date().toISOString().slice(0, 10), label, total: r.total, due: r.due,
            nisab: r.nisab, currency: this.values.currency, basis: this.values.nisab };
        this.logs = [entry, ...this.logs];
        store.set('zakat.logs', this.logs);
        this.flash = true;
        setTimeout(() => (this.flash = false), 1600);
    }

    removeLog(id) {
        this.logs = this.logs.filter(l => l.id !== id);
        store.set('zakat.logs', this.logs);
    }

    /** Two taps to clear, so one slip does not wipe the years. */
    clearLogs() {
        if (!this.clearing) {
            this.clearing = true;
            setTimeout(() => (this.clearing = false), 3000);
            return;
        }
        this.clearing = false;
        this.logs = [];
        store.set('zakat.logs', []);
    }

    dateLabel(iso) {
        return new Intl.DateTimeFormat(this.locale(), { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
            .format(new Date(`${iso}T00:00:00Z`));
    }

    /** A typed amount: Arabic digits, and «10,000», «10 000», «10.000,50» or «1,5» all read as people mean them. */
    n(k) {
        let s = String(this.values[k] ?? '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
            .replace(/٫/g, '.').replace(/[\s  '’٬]/g, '');
        if (s.includes(',') && s.includes('.')) {
            s = s.lastIndexOf(',') > s.lastIndexOf('.') ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
        } else if (/^\d{1,3}(,\d{3})+$/.test(s) || /^\d{1,3}(\.\d{3}){2,}$/.test(s)) {
            s = s.replace(/[,.]/g, '');
        } else {
            s = s.replace(',', '.');
        }
        const x = parseFloat(s);
        return isFinite(x) && x > 0 ? x : 0;
    }

    money(x, currency = this.values.currency) {
        const s = new Intl.NumberFormat(this.locale(), { maximumFractionDigits: 2 }).format(x);
        return currency ? `${s} ${currency}` : s;
    }

    calc() {
        const gold = this.n('goldGrams') * (Number(this.values.karat) / 24) * this.n('goldPrice');
        const silver = this.n('silverGrams') * this.n('silverPrice');
        const total = Math.max(0, this.n('cash') + gold + silver + this.n('investments') + this.n('trade') + this.n('owed') - this.n('debts'));
        const metal = this.values.nisab === 'gold' ? this.n('goldPrice') * GOLD_NISAB : this.n('silverPrice') * SILVER_NISAB;
        return { total, nisab: metal, due: metal && total >= metal ? total * RATE : 0 };
    }

    field(k, label, onInput = e => this.set(k, e.target.value)) {
        return html`<label class="field"><span>${label}</span>
            <input inputmode="decimal" .value=${String(this.values[k] ?? '')} @input=${onInput} placeholder="0" /></label>`;
    }

    /** A price field; typing in it replaces the live price. */
    priceField(k, label) {
        const tag = this.values.live ? html`<span class="tag">${this.t('liveTag')}</span>` : '';
        return this.field(k, html`${label}${tag}`, e => this.setMany({ [k]: e.target.value, live: false }));
    }

    render() {
        const r = this.calc();
        const text = `${this.t('total')}: ${this.money(r.total)}\n${this.t('threshold')}: ${this.money(r.nisab)}\n${this.t('due')}: ${this.money(r.due)}`;
        return html`
            <bb-app-bar app="zakat"></bb-app-bar>
            <main @open-verse=${e => this.renderRoot.querySelector('bb-verse-modal').open(e.detail.s, e.detail.from, e.detail.to)}>
                <div class="views"><div class="seg" role="group">
                    <button aria-pressed=${this.view === 'calc'} @click=${() => this.setView('calc')}>${icon('calculate')}<span>${this.t('calculator')}</span></button>
                    <button aria-pressed=${this.view === 'guide'} @click=${() => this.setView('guide')}>${icon('menu_book')}<span>${this.t('guide')}</span></button>
                </div></div>
                ${this.view === 'guide' ? this.renderGuide() : this.renderCalc(r, text)}
            </main>
            <bb-verse-modal></bb-verse-modal>
        `;
    }

    renderCalc(r, text) {
        return html`
                <p class="intro">${this.t('intro')}</p>

                <h2 class="no-print">${this.t('prices')}</h2>
                <section class="form card no-print">
                    <label class="field"><span>${this.t('currency')}</span>
                        <select @change=${e => this.setCurrency(e.target.value)}>
                            ${CURRENCIES.map(c => html`<option value=${c} ?selected=${c === this.values.currency}>${c}</option>`)}
                        </select></label>
                    <div class="live">
                        <button class="btn ghost" ?disabled=${this.fetching} @click=${() => this.fetchPrices()}>
                            ${icon(this.fetching ? 'hourglass_top' : 'sync')}${this.fetching ? this.t('loading') : this.t('live')}</button>
                        ${this.liveFailed ? html`<small class="err">${this.t('liveError')}</small>`
                            : this.values.live && this.values.priceDate ? html`<small>${this.t('updated', { date: this.dateLabel(this.values.priceDate) })}</small>` : ''}
                    </div>
                    <div class="pair">${this.priceField('goldPrice', this.t('goldPrice'))}${this.priceField('silverPrice', this.t('silverPrice'))}</div>
                    <small class="note">${this.t('liveNote')}</small>
                    <div class="field"><span>${this.t('nisab')}</span>
                        <div class="seg" role="group">
                            <button aria-pressed=${this.values.nisab === 'silver'} @click=${() => this.set('nisab', 'silver')}>${this.t('nisabSilver')}</button>
                            <button aria-pressed=${this.values.nisab === 'gold'} @click=${() => this.set('nisab', 'gold')}>${this.t('nisabGold')}</button>
                        </div>
                        <small class="note">${this.t('nisabHint')}</small>
                    </div>
                </section>

                <h2 class="no-print">${this.t('assets')}</h2>
                <section class="form card no-print">
                    ${this.field('cash', this.t('cash'))}
                    <div class="pair">
                        ${this.field('goldGrams', `${this.t('gold')} · ${this.t('goldGrams')}`)}
                        <label class="field"><span>${this.t('karat')}</span>
                            <select @change=${e => this.set('karat', Number(e.target.value))}>
                                ${KARATS.map(k => html`<option value=${k} ?selected=${Number(this.values.karat) === k}>${this.num(k)}</option>`)}
                            </select></label>
                    </div>
                    ${this.field('silverGrams', this.t('silverGrams'))}
                    ${this.field('investments', this.t('investments'))}
                    ${this.field('trade', this.t('trade'))}
                    ${this.field('owed', this.t('owed'))}
                    ${this.field('debts', this.t('debts'))}
                </section>

                ${this.renderSummary()}
                <section class="result card" aria-live="polite">
                    <div class="line"><span>${this.t('total')}</span><b>${this.money(r.total)}</b></div>
                    <div class="line"><span>${this.t('threshold')} · ${this.t(this.values.nisab === 'gold' ? 'nisabGold' : 'nisabSilver')}</span><b>${r.nisab ? this.money(r.nisab) : '—'}</b></div>
                    ${r.nisab ? html`
                        <div class="line"><span>${this.t('progress')}</span><b>${this.percent(r)}</b></div>
                        <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.floor(Math.min(1, r.total / r.nisab) * 100)}>
                            <i style="width:${Math.min(1, r.total / r.nisab) * 100}%"></i></div>` : ''}
                    ${!r.nisab ? html`<small class="note">${this.t('needPrice')}</small>`
                        : r.due ? html`<div class="line"><span>${this.t('due')}</span><span class="due">${this.money(r.due)}</span></div>`
                        : html`<small class="note">${this.t('notDue')} ${this.t('sadaqah')}</small>`}
                    <div class="actions">
                        <button class="btn" ?disabled=${!r.due} @click=${() => copyText(text)}>${icon('content_copy')}${this.t('copy')}</button>
                        <button class="btn ghost" @click=${() => window.print()}>${icon('print')}${this.t('print')}</button>
                        <button class="btn ghost" @click=${() => this.setMany(Object.fromEntries(FIELDS.map(k => [k, ''])))}>${icon('restart_alt')}${this.t('reset')}</button>
                    </div>
                    <div class="save no-print">
                        <input id="logLabel" aria-label=${this.t('logLabel')} placeholder=${`${this.t('logLabel')} · ${this.hijriYear}`} maxlength="40" />
                        <button class="btn" ?disabled=${!r.nisab || this.fetching} @click=${() => this.saveLog(r)}>${icon(this.flash ? 'check' : 'bookmark_add')}${this.flash ? this.t('saved') : this.t('save')}</button>
                    </div>
                </section>
                ${this.renderLog()}
                <p class="note no-print">• ${this.t('hawl')}<br>• ${this.t('jewellery')}<br>• ${this.t('privacy')}</p>
        `;
    }

    /** How far the wealth is towards the nisab, capped at 100%. */
    percent(r) {
        return new Intl.NumberFormat(this.locale(), { style: 'percent', maximumFractionDigits: 0 }).format(Math.min(1, r.total / r.nisab));
    }

    /** Printed above the result: the date, the prices and every amount entered. */
    renderSummary() {
        const v = this.values;
        const today = new Date().toISOString().slice(0, 10);
        const rows = [
            [this.t('goldPrice'), this.n('goldPrice') ? this.money(this.n('goldPrice')) : '—'],
            [this.t('silverPrice'), this.n('silverPrice') ? this.money(this.n('silverPrice')) : '—'],
            [this.t('basis'), this.t(v.nisab === 'gold' ? 'nisabGold' : 'nisabSilver')],
            [this.t('cash'), this.money(this.n('cash'))],
            [`${this.t('gold')} · ${this.t('karat')} ${this.num(v.karat)}`, `${this.num(this.n('goldGrams'))} g`],
            [this.t('silverGrams'), this.num(this.n('silverGrams'))],
            [this.t('investments'), this.money(this.n('investments'))],
            [this.t('trade'), this.money(this.n('trade'))],
            [this.t('owed'), this.money(this.n('owed'))],
            [this.t('debts'), `− ${this.money(this.n('debts'))}`]
        ];
        return html`
            <section class="print-only card log">
                <h2>${this.t('summary')}</h2>
                <small>${this.t('printed', { date: this.dateLabel(today) })}${v.live && v.priceDate ? ` · ${this.t('updated', { date: this.dateLabel(v.priceDate) })}` : ''}</small>
                <table>${rows.map(([k, x]) => html`<tr><td>${k}</td><td class="num">${x}</td></tr>`)}</table>
            </section>`;
    }

    renderLog() {
        return html`
            <section class="card log">
                <header>
                    <h2>${this.t('log')}</h2>
                    ${this.logs.length ? html`<button class="btn ghost" @click=${() => this.clearLogs()}>${icon('delete_sweep')}${this.clearing ? this.t('confirmClear') : this.t('clearLog')}</button>` : ''}
                </header>
                ${this.logs.length ? html`
                    <table>
                        <tr><th>${this.t('logLabel')}</th><th>${this.t('total')}</th><th>${this.t('due')}</th><th></th></tr>
                        ${this.logs.map(l => html`
                            <tr>
                                <td><b>${this.digitsIn(l.label)}</b><small>${this.dateLabel(l.date)} · ${this.t(l.basis === 'gold' ? 'nisabGold' : 'nisabSilver')}</small></td>
                                <td class="num">${this.money(l.total, l.currency)}</td>
                                <td class="num"><b>${l.due ? this.money(l.due, l.currency) : '—'}</b></td>
                                <td><button class="icon-btn" title=${this.t('remove')} aria-label=${this.t('remove')} @click=${() => this.removeLog(l.id)}>${icon('close')}</button></td>
                            </tr>`)}
                    </table>` : html`<small class="note">${this.t('logEmpty')}</small>`}
            </section>`;
    }

    /** A guide text in the reader's digits; a decimal point between Arabic-Indic digits becomes «٫». */
    txt(obj, vars) {
        const s = this.digitsIn(format(pick(obj, this.lang), vars));
        return s.replace(/([٠-٩])\.(?=[٠-٩])/g, '$1٫');
    }

    price(x) {
        const f = new Intl.NumberFormat(this.locale(), { maximumFractionDigits: 2, minimumFractionDigits: x % 1 ? 2 : 0 });
        return `${f.format(x)} ${PRICES.currency}`;
    }

    get priceVars() {
        return { gold: this.price(PRICES.gold), silver: this.price(PRICES.silver),
            ng: this.price(GOLD_NISAB * PRICES.gold), ns: this.price(SILVER_NISAB * PRICES.silver) };
    }

    renderGuide() {
        return html`
                <nav class="toc pinned" aria-label=${this.t('contents')}>
                    ${SECTIONS.map(s => html`<button class="chip ${this.spy.active === s.id ? 'on' : ''}" @click=${() => this.goto(s.id)}>${icon(s.icon)}${pick(s.title, this.lang)}</button>`)}
                </nav>
                <p class="diff">${icon('info')}<span>${this.txt(DISCLAIMER)}</span></p>
                ${SECTIONS.map(s => html`
                    <section class="section card" id=${s.id}>
                        <header>${icon(s.icon)}<h2>${pick(s.title, this.lang)}</h2>
                            <span class="tools">
                                <button class="icon-btn" title=${this.t('copy')} aria-label=${this.t('copy')} @click=${() => copyText(this.plainSection(s))}>${icon('content_copy')}</button>
                                <button class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')} @click=${() => this.shareSection(s)}>${icon('share')}</button>
                            </span>
                        </header>
                        ${s.blocks.map(b => this.block(b))}
                    </section>`)}
                <button class="btn" style="justify-self:center" @click=${() => this.setView('calc')}>${icon('calculate')}${this.t('toCalc')}</button>
        `;
    }

    block(b) {
        if (b.p) return html`<p>${this.quran(this.txt(b.p, b.prices ? this.priceVars : undefined))}</p>`;
        if (b.h) return html`<h3>${this.txt(b.h)}</h3>`;
        if (b.verse) return html`<bb-verse-quote s=${b.verse[0]} from=${b.verse[1]} to=${b.verse[2] || b.verse[1]}></bb-verse-quote>`;
        if (b.hadith) return html`<blockquote class="hadith"><span>${this.quran(this.txt(b.hadith))}</span><cite>${this.txt(b.ref)}</cite></blockquote>`;
        if (b.note) return html`<p class="diff">${icon('balance')}<span>${this.quran(this.txt(b.note))}</span></p>`;
        if (b.list) {
            const items = b.list.map(i => html`<li>${this.quran(this.txt(i))}</li>`);
            return b.ordered ? html`<ol>${items}</ol>` : html`<ul>${items}</ul>`;
        }
        if (b.people) return html`<div class="people">${b.people.map(p => this.person(p))}</div>`;
        return '';
    }

    /** Total of an example and the zakat on it with each nisab, computed here so the figures add up. */
    reckon(lines) {
        const total = lines.reduce((sum, l) => l.skip ? sum : sum + (l.minus ? -l.v : l.v), 0);
        const due = nisab => total >= nisab ? total * RATE : 0;
        return { total, silver: due(SILVER_NISAB * PRICES.silver), gold: due(GOLD_NISAB * PRICES.gold) };
    }

    verdict(r) {
        if (r.silver === r.gold) return r.gold
            ? html`<strong>${this.txt({ [this.lang]: this.t('dueOn') }, { due: this.price(r.gold), total: this.price(r.total) })}</strong>`
            : html`<span>${this.t('nothing')}</span>`;
        return html`
            <span>${this.t('withSilver', { n: this.price(SILVER_NISAB * PRICES.silver) })}: <strong>${r.silver ? this.price(r.silver) : this.t('none')}</strong></span>
            <span>${this.t('withGold', { n: this.price(GOLD_NISAB * PRICES.gold) })}: <strong>${r.gold ? this.price(r.gold) : this.t('none')}</strong></span>`;
    }

    person(p) {
        return html`
            <details class="person" id=${`ex-${p.id}`}>
                <summary><span class="avatar">${icon(p.icon)}</span><b>${pick(p.title, this.lang)}</b>${icon('expand_more', 'chev')}</summary>
                <div class="body">
                    <p class="who">${this.txt(p.who)}</p>
                    ${p.cases.map(c => {
                        const r = this.reckon(c.lines);
                        return html`<div class="case">
                            ${c.title ? html`<h4>${this.txt(c.title)}</h4>` : ''}
                            <div class="rows">
                                ${c.lines.map(l => l.skip
                                    ? html`<div class="row skip"><span>${this.txt(l.label)}</span><small>${this.t('notCounted')}</small></div>`
                                    : html`<div class="row"><span>${this.txt(l.label)}</span><b>${l.minus ? '− ' : ''}${this.price(l.v)}</b></div>`)}
                                <div class="row total"><span>${this.t('total')}</span><b>${this.price(r.total)}</b></div>
                            </div>
                            <div class="verdict">${this.verdict(r)}</div>
                        </div>`;
                    })}
                    <ul>${p.notes.map(n => html`<li>${this.txt(n)}</li>`)}</ul>
                </div>
            </details>`;
    }

    link(id) {
        return `${location.origin}/az-zakat/?view=guide&sec=${id}`;
    }

    /** A section as plain text, for copying. */
    plainSection(s) {
        const out = [pick(s.title, this.lang)];
        const plainVerdict = r => r.silver === r.gold
            ? (r.gold ? this.txt({ [this.lang]: this.t('dueOn') }, { due: this.price(r.gold), total: this.price(r.total) }) : this.t('nothing'))
            : `${this.t('withSilver', { n: this.price(SILVER_NISAB * PRICES.silver) })}: ${r.silver ? this.price(r.silver) : this.t('none')} · `
              + `${this.t('withGold', { n: this.price(GOLD_NISAB * PRICES.gold) })}: ${r.gold ? this.price(r.gold) : this.t('none')}`;
        for (const b of s.blocks) {
            if (b.p) out.push(this.txt(b.p, b.prices ? this.priceVars : undefined));
            else if (b.h) out.push(`\n${this.txt(b.h)}`);
            else if (b.verse) out.push(`[${this.num(b.verse[0])}:${this.num(b.verse[1])}]`);
            else if (b.hadith) out.push(`${this.txt(b.hadith)} — ${this.txt(b.ref)}`);
            else if (b.note) out.push(this.txt(b.note));
            else if (b.list) out.push(b.list.map((i, k) => `${b.ordered ? `${this.num(k + 1)}.` : '•'} ${this.txt(i)}`).join('\n'));
            else if (b.people) for (const p of b.people) {
                out.push(`\n${pick(p.title, this.lang)}: ${this.txt(p.who)}`);
                for (const c of p.cases) out.push(`${c.title ? `${this.txt(c.title)}: ` : ''}${this.t('total')} ${this.price(this.reckon(c.lines).total)} — ${plainVerdict(this.reckon(c.lines))}`);
            }
        }
        out.push(`\n${this.link(s.id)}`);
        return out.join('\n');
    }

    shareSection(s) {
        const title = pick(s.title, this.lang);
        return shareContent({ title, text: `${title} — ${this.t('guide')}`, url: this.link(s.id) });
    }
}

customElements.get('zakat-app') || customElements.define('zakat-app', ZakatApp);
