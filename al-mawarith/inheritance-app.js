import { html, css } from '../lib/lit.js';
import { I18nElement, pick, format } from '../lib/i18n.js';
import { base, icon, pinnedRow, SectionSpy } from '../lib/ui.js';
import { store, saveProgress, setQuery, getQuery } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import '../lib/verse-modal.js';
import '../lib/verse-quote.js';
import { quranText, verseStyles } from '../lib/verse-links.js';
import { divide, value, HEIRS, SINGLE } from './faraid.js';
import { SECTIONS, ESTATE, DISCLAIMER } from './inheritance-guide.js';

// Islamic inheritance: the estate after funeral costs, debts and a bequest (at most a third),
// divided among the heirs by faraid.js, with the rule and the source of each share. The guide
// (?view=guide&sec=…) explains it: see inheritance-guide.js. Amounts stay on this device.
const t = (en, ar, fr) => ({ en, ar, fr });
const CURRENCIES = ['EUR', 'USD', 'GBP', 'SAR', 'AED', 'KWD', 'BHD', 'OMR', 'QAR', 'JOD', 'DZD', 'MAD', 'TND', 'EGP', 'LBP',
    'TRY', 'PKR', 'INR', 'IDR', 'MYR', 'CAD', 'AUD', 'SGD', 'ZAR', 'NGN'];
const MONEY = ['gross', 'funeral', 'debts', 'bequest'];
const MAX = { wife: 4 };

const NAMES = {
    husband: t('Husband', 'الزوج', 'Mari'),
    wife: t('Wife (wives)', 'الزوجة (الزوجات)', 'Épouse(s)'),
    son: t('Sons', 'الأبناء', 'Fils'),
    daughter: t('Daughters', 'البنات', 'Filles'),
    grandson: t('Son’s sons', 'أبناء الابن', 'Fils du fils'),
    granddaughter: t('Son’s daughters', 'بنات الابن', 'Filles du fils'),
    father: t('Father', 'الأب', 'Père'),
    mother: t('Mother', 'الأم', 'Mère'),
    grandfather: t('Paternal grandfather', 'الجد (أبو الأب)', 'Grand-père paternel'),
    grandmotherF: t('Father’s mother', 'الجدة لأب (أم الأب)', 'Grand-mère paternelle'),
    grandmotherM: t('Mother’s mother', 'الجدة لأم (أم الأم)', 'Grand-mère maternelle'),
    brother: t('Full brothers', 'الإخوة الأشقاء', 'Frères germains'),
    sister: t('Full sisters', 'الأخوات الشقيقات', 'Sœurs germaines'),
    halfBrother: t('Paternal half-brothers', 'الإخوة لأب', 'Demi-frères paternels'),
    halfSister: t('Paternal half-sisters', 'الأخوات لأب', 'Demi-sœurs paternelles'),
    maternal: t('Maternal brothers and sisters', 'الإخوة والأخوات لأم', 'Frères et sœurs utérins')
};
// One person of a counted heir, in the result.
const ONE = {
    wife: t('Wife', 'الزوجة', 'Épouse'), son: t('Son', 'الابن', 'Fils'), daughter: t('Daughter', 'البنت', 'Fille'),
    grandson: t('Son’s son', 'ابن الابن', 'Fils du fils'), granddaughter: t('Son’s daughter', 'بنت الابن', 'Fille du fils'),
    brother: t('Full brother', 'الأخ الشقيق', 'Frère germain'), sister: t('Full sister', 'الأخت الشقيقة', 'Sœur germaine'),
    halfBrother: t('Paternal half-brother', 'الأخ لأب', 'Demi-frère paternel'), halfSister: t('Paternal half-sister', 'الأخت لأب', 'Demi-sœur paternelle'),
    maternal: t('Maternal brother or sister', 'الأخ أو الأخت لأم', 'Frère ou sœur utérin')
};
const GROUPS = [
    { title: t('Children', 'الفروع', 'Descendants'), heirs: ['son', 'daughter', 'grandson', 'granddaughter'] },
    { title: t('Parents and grandparents', 'الأصول', 'Ascendants'), heirs: ['father', 'mother', 'grandfather', 'grandmotherF', 'grandmotherM'] },
    { title: t('Brothers and sisters', 'الإخوة والأخوات', 'Frères et sœurs'), heirs: ['brother', 'sister', 'halfBrother', 'halfSister', 'maternal'] }
];
// The source of each heir's share.
const REFS = {
    husband: t('Quran 4:12', 'النساء: 12', 'Coran 4:12'), wife: t('Quran 4:12', 'النساء: 12', 'Coran 4:12'),
    son: t('Quran 4:11', 'النساء: 11', 'Coran 4:11'), daughter: t('Quran 4:11', 'النساء: 11', 'Coran 4:11'),
    grandson: t('Quran 4:11', 'النساء: 11', 'Coran 4:11'), granddaughter: t('Quran 4:11; Bukhari 6736', 'النساء: 11؛ البخاري 6736', 'Coran 4:11 ; Boukhari 6736'),
    father: t('Quran 4:11; Bukhari 6732', 'النساء: 11؛ البخاري 6732', 'Coran 4:11 ; Boukhari 6732'), mother: t('Quran 4:11', 'النساء: 11', 'Coran 4:11'),
    grandfather: t('in the father’s place', 'يقوم مقام الأب', 'à la place du père'),
    grandmotherF: t('Sunnah and consensus', 'السنة والإجماع', 'Sunna et consensus'), grandmotherM: t('Sunnah and consensus', 'السنة والإجماع', 'Sunna et consensus'),
    brother: t('Quran 4:176; Bukhari 6732', 'النساء: 176؛ البخاري 6732', 'Coran 4:176 ; Boukhari 6732'), sister: t('Quran 4:176; Bukhari 6736', 'النساء: 176؛ البخاري 6736', 'Coran 4:176 ; Boukhari 6736'),
    halfBrother: t('Bukhari 6732', 'البخاري 6732', 'Boukhari 6732'), halfSister: t('Quran 4:176', 'النساء: 176', 'Coran 4:176'),
    maternal: t('Quran 4:12', 'النساء: 12', 'Coran 4:12')
};
const HOW = {
    quarterWithChildren: t('the deceased left children', 'لوجود الفرع الوارث', 'il y a des enfants'),
    eighthWithChildren: t('the deceased left children', 'لوجود الفرع الوارث', 'il y a des enfants'),
    sixthWithChildren: t('the deceased left children', 'لوجود الفرع الوارث', 'il y a des enfants'),
    halfNoChildren: t('no children', 'لعدم الفرع الوارث', 'pas d’enfant'),
    quarterNoChildren: t('no children', 'لعدم الفرع الوارث', 'pas d’enfant'),
    sixthWithSiblings: t('two or more brothers or sisters', 'لوجود جمع من الإخوة', 'deux frères ou sœurs ou plus'),
    thirdOfRest: t('a third of what the spouse leaves (al-ʿUmariyyatan)', 'ثلث الباقي بعد فرض الزوجية (العُمَريّتان)', 'un tiers de ce que laisse le conjoint (al-ʿUmariyyatan)'),
    third: t('no children and fewer than two siblings', 'لعدم الفرع الوارث والجمع من الإخوة', 'ni enfant ni deux frères ou sœurs'),
    sixthWithSon: t('there is a male descendant', 'لوجود الفرع الوارث المذكر', 'il y a un descendant mâle'),
    sixthPlusRest: t('a sixth, then what the daughters leave', 'السدس فرضاً والباقي تعصيباً', 'un sixième, puis ce que laissent les filles'),
    sixth: t('fixed share', 'فرضاً', 'part fixe'),
    sixthShared: t('shared by the two grandmothers', 'تشترك فيه الجدتان', 'partagé par les deux grand-mères'),
    half: t('alone', 'لانفرادها', 'seule'),
    twoThirds: t('two or more share it', 'للاثنتين فأكثر', 'deux ou plus le partagent'),
    completeTwoThirds: t('completes the two thirds', 'تكملة الثلثين', 'complète les deux tiers'),
    thirdShared: t('shared equally, men and women alike', 'يقتسمونه بالسوية ذكوراً وإناثاً', 'partagé à égalité, hommes et femmes'),
    children: t('the rest, a male twice a female', 'الباقي تعصيباً، للذكر مثل حظ الأنثيين', 'le reste, un homme le double d’une femme'),
    siblings: t('the rest, a brother twice a sister', 'الباقي تعصيباً، للذكر مثل حظ الأنثيين', 'le reste, un frère le double d’une sœur'),
    halfOfMale: t('half of a male’s share, with the residuaries', 'عصبة بالغير، لها نصف حظ الذكر', 'la moitié de la part d’un homme, avec les résiduaires'),
    rest: t('the rest, as nearest residuary', 'الباقي تعصيباً', 'le reste, comme résiduaire le plus proche'),
    restAfterDaughters: t('the rest after the daughters', 'الباقي بعد البنات تعصيباً', 'le reste après les filles'),
    withDaughters: t('the rest, with the daughters', 'عصبة مع البنات', 'le reste, avec les filles')
};
const BY = {
    son: t('the son', 'الابن', 'le fils'), grandson: t('the son’s son', 'ابن الابن', 'le fils du fils'),
    daughter: t('the daughter', 'البنت', 'la fille'), daughters: t('two daughters', 'البنتين', 'deux filles'),
    granddaughter: t('the son’s daughter', 'بنت الابن', 'la fille du fils'), father: t('the father', 'الأب', 'le père'),
    mother: t('the mother', 'الأم', 'la mère'), grandfather: t('the grandfather', 'الجد', 'le grand-père'),
    brother: t('the full brother', 'الأخ الشقيق', 'le frère germain'), sister: t('the full sister, residuary with the daughters', 'الأخت الشقيقة عصبةً مع البنات', 'la sœur germaine, résiduaire avec les filles'),
    sisters: t('two full sisters', 'الأختين الشقيقتين', 'deux sœurs germaines')
};
const NOTES = {
    grandfather: t('The grandfather blocks the brothers and sisters here, as with Abu Bakr and Abu Hanifa; with Malik, al-Shafiʿi and Ahmad he shares with them, which gives a different result.',
        'حجب الجد الإخوة هنا على قول أبي بكر وأبي حنيفة، وعند مالك والشافعي وأحمد يقاسمهم، فتختلف النتيجة.',
        'Le grand-père exclut ici les frères et sœurs, selon Abou Bakr et Abou Hanifa ; selon Malik, al-Shafiʿi et Ahmad il partage avec eux, ce qui change le résultat.'),
    mushtaraka: t('al-Mushtaraka: the full brothers get nothing here (Abu Hanifa, Ahmad); Malik and al-Shafiʿi make them share the maternal siblings’ third.',
        'المسألة المشتركة: لا شيء للأشقاء هنا (أبو حنيفة وأحمد)، ويشرّكهم مالك والشافعي في ثلث الإخوة لأم.',
        'al-Mushtaraka : les frères germains n’ont rien ici (Abou Hanifa, Ahmad) ; Malik et al-Shafiʿi leur font partager le tiers des utérins.'),
    raddSpouse: t('Only a spouse inherits: most later scholars return the rest to the spouse; earlier ones gave it to the public treasury.',
        'لم يرث إلا أحد الزوجين: فيُرد عليه الباقي عند أكثر المتأخرين، وكان المتقدمون يجعلونه لبيت المال.',
        'Seul un conjoint hérite : la plupart des savants tardifs lui rendent le reste ; les anciens le donnaient au trésor public.')
};

export class InheritanceApp extends I18nElement {
    static properties = { values: { state: true }, view: { state: true } };

    static strings = {
        en: {
            intro: 'The shares of an estate among the heirs, as fixed in the Quran and the Sunnah, with the reason for each.',
            calculator: 'Calculator', guide: 'Guide', contents: 'Contents', toCalc: 'Divide an estate',
            estate: 'The estate', currency: 'Currency', gross: 'Everything the deceased left', funeral: 'Funeral and burial costs', debts: 'Debts',
            bequest: 'Bequest to non-heirs (at most ⅓)', net: 'Net estate to divide', capped: 'The bequest is limited to a third of what remains after debts: {n}.',
            deceased: 'The deceased', man: 'A man', woman: 'A woman', spouse: 'Spouse',
            pick: 'Choose the heirs who survive.', heir: 'Heir', share: 'Share', amount: 'Amount', each: 'each', remains: 'Remains: to other relatives (nephews, uncles…) or the public treasury',
            blocked: 'Do not inherit', blockedBy: 'blocked by {by}', nothingLeft: 'nothing remains for them',
            awl: 'ʿAwl: the shares added up to {sum} of the estate, so each was reduced in proportion.',
            radd: 'Radd: no residuary, so what the shares left was returned to the sharers in proportion (not to a spouse).',
            how: 'How it was divided', baseOf: 'Base of the case: {n} portions.', portions: '{n} portions',
            copy: 'Copy', reset: 'Clear', print: 'Print', privacy: 'Amounts stay on this device.', example: 'Example'
        },
        ar: {
            intro: 'أنصبة الورثة في التركة كما فرضها القرآن والسنة، مع سبب كل نصيب.',
            calculator: 'الحاسبة', guide: 'الدليل', contents: 'المحتويات', toCalc: 'قسّم تركة',
            estate: 'التركة', currency: 'العملة', gross: 'كل ما تركه الميت', funeral: 'نفقات التجهيز والدفن', debts: 'الديون',
            bequest: 'الوصية لغير الوارث (الثلث فأقل)', net: 'التركة الصافية للقسمة', capped: 'الوصية لا تتجاوز ثلث الباقي بعد الديون: {n}.',
            deceased: 'المتوفى', man: 'رجل', woman: 'امرأة', spouse: 'الزوجية',
            pick: 'اختر الورثة الأحياء.', heir: 'الوارث', share: 'النصيب', amount: 'المبلغ', each: 'لكل واحد', remains: 'الباقي: لبقية العصبة (أبناء الإخوة والأعمام…) أو لبيت المال',
            blocked: 'لا يرثون', blockedBy: 'محجوب بـ{by}', nothingLeft: 'لم يبق لهم شيء',
            awl: 'عَوْل: بلغت الفروض {sum} من التركة، فنقص كل نصيب بنسبته.',
            radd: 'رَدّ: لا عاصب، فرُدّ ما أبقته الفروض على أصحابها بنسبة فروضهم (دون الزوجين).',
            how: 'كيف قُسمت', baseOf: 'أصل المسألة (بعد التصحيح): {n} سهماً.', portions: '{n} سهم',
            copy: 'نسخ', reset: 'مسح', print: 'طباعة', privacy: 'تبقى المبالغ على هذا الجهاز.', example: 'مثال'
        },
        fr: {
            intro: 'Les parts d’une succession entre les héritiers, telles que fixées par le Coran et la Sunna, avec la raison de chacune.',
            calculator: 'Calculateur', guide: 'Guide', contents: 'Sommaire', toCalc: 'Partager une succession',
            estate: 'La succession', currency: 'Devise', gross: 'Tout ce que le défunt a laissé', funeral: 'Frais de funérailles', debts: 'Dettes',
            bequest: 'Legs à des non-héritiers (⅓ au plus)', net: 'Succession nette à partager', capped: 'Le legs est limité au tiers de ce qui reste après les dettes : {n}.',
            deceased: 'Le défunt', man: 'Un homme', woman: 'Une femme', spouse: 'Conjoint',
            pick: 'Choisissez les héritiers vivants.', heir: 'Héritier', share: 'Part', amount: 'Montant', each: 'chacun', remains: 'Reste : aux autres parents (neveux, oncles…) ou au trésor public',
            blocked: 'N’héritent pas', blockedBy: 'exclu par {by}', nothingLeft: 'il ne leur reste rien',
            awl: 'ʿAwl : les parts faisaient {sum} de la succession, chacune a donc été réduite en proportion.',
            radd: 'Radd : pas de résiduaire, ce que laissaient les parts a été rendu aux ayants part en proportion (pas au conjoint).',
            how: 'Comment le partage est fait', baseOf: 'Base du cas : {n} parts.', portions: '{n} parts',
            copy: 'Copier', reset: 'Effacer', print: 'Imprimer', privacy: 'Les montants restent sur cet appareil.', example: 'Exemple'
        }
    };

    static styles = [base, pinnedRow, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #4a9136; }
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
        .net { display: flex; justify-content: space-between; gap: 12px; padding-top: 8px; border-top: 1px solid var(--bb-border); }
        .net b { color: var(--ct); font-variant-numeric: tabular-nums; }
        .group { display: grid; gap: 8px; }
        .group h3 { font-size: .85rem; color: var(--bb-muted); margin-top: 4px; }
        .heir { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 44px; }
        .heir > span { flex: 1; min-width: 0; }
        .stepper { display: inline-flex; align-items: center; gap: 4px; border: 1px solid var(--bb-border); border-radius: 999px; padding: 2px; }
        .stepper button { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; }
        .stepper button:hover { background: var(--bb-surface); }
        .stepper button:disabled { opacity: .35; }
        .stepper b { min-width: 2ch; text-align: center; font-variant-numeric: tabular-nums; }
        .toggle { width: 52px; height: 30px; border-radius: 999px; background: var(--bb-surface); border: 1px solid var(--bb-border); position: relative; transition: background .2s; }
        .toggle::after { content: ''; position: absolute; top: 3px; inset-inline-start: 3px; width: 22px; height: 22px; border-radius: 50%; background: var(--bb-muted); transition: inset-inline-start .2s, background .2s; }
        .toggle[aria-pressed="true"] { background: var(--c); border-color: var(--c); }
        .toggle[aria-pressed="true"]::after { inset-inline-start: 25px; background: #fff; }
        .result { padding: 16px; display: grid; gap: 12px; border-inline-start: 5px solid var(--c); }
        .rows { display: grid; }
        .row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 12px; padding: 10px 0; border-bottom: 1px solid var(--bb-border); align-items: baseline; }
        .row:last-child { border-bottom: 0; }
        .row .who b { display: block; }
        .row .who small, .row .amt small { color: var(--bb-muted); font-size: .8rem; display: block; line-height: 1.6; }
        .row .amt { text-align: end; font-variant-numeric: tabular-nums; white-space: nowrap; }
        .row .amt b { color: var(--ct); font-size: 1.05rem; }
        .frac { font-weight: 700; color: var(--ct); margin-inline-end: 6px; direction: ltr; unicode-bidi: isolate; }
        .bar { display: flex; height: 14px; border-radius: 999px; overflow: hidden; background: var(--bb-surface); }
        .bar i { display: block; height: 100%; }
        .banner { padding: 10px 12px; border-radius: var(--bb-radius-sm); background: color-mix(in srgb, var(--c) 10%, transparent); line-height: 1.7; font-size: .92rem; display: flex; gap: 8px; }
        .banner .icon { color: var(--ct); }
        .blocked { display: grid; gap: 4px; color: var(--bb-muted); font-size: .9rem; }
        .actions { display: flex; gap: 10px; flex-wrap: wrap; }
        .actions .btn { flex: 1; justify-content: center; }
        .views { display: flex; justify-content: center; }
        .views .seg { width: min(100%, 360px); }
        .views .seg button { flex: 1; justify-content: center; }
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
        details.ex { border: 1px solid var(--bb-border); border-radius: var(--bb-radius); background: var(--bb-surface); }
        details.ex summary { list-style: none; cursor: pointer; display: flex; align-items: center; gap: 10px; padding: 12px 14px; font-weight: 600; }
        details.ex summary::-webkit-details-marker { display: none; }
        details.ex summary span:not(.icon) { flex: 1; }
        details.ex[open] summary .chev { transform: rotate(180deg); }
        details.ex .body { padding: 0 14px 14px; display: grid; gap: 10px; }
        .tools { display: flex; gap: 2px; }
        @media print {
            bb-app-bar, .views, .intro, .no-print, .actions { display: none !important; }
            main { padding: 0; max-width: none; }
        }
    `];

    // Colours of the bar, one per heir in the order of the result.
    static PALETTE = ['#6d5a3a', '#2ca4ab', '#d9a441', '#7b61c9', '#c2554d', '#3c8a6e', '#2a7fd4', '#b0703a', '#8a5a9e', '#4f8a3c'];

    constructor() {
        super();
        this.spy = new SectionSpy(this, 'section.section');
        this.quran = quranText(this);
        const saved = store.get('inheritance', {});
        this.values = { gross: '', funeral: '', debts: '', bequest: '', currency: 'EUR', sex: 'm', heirs: {}, ...saved };
        if (!CURRENCIES.includes(this.values.currency)) this.values.currency = 'EUR';
        this.view = getQuery('view') === 'guide' ? 'guide' : 'calc';
    }

    async firstUpdated() {
        const sec = getQuery('sec');
        if (this.view !== 'guide' || !sec) return;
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

    set(changes) {
        this.values = { ...this.values, ...changes };
        store.set('inheritance', this.values);
        saveProgress('inheritance', this.t('calculator'));
    }

    setHeir(heir, count) {
        const max = SINGLE.includes(heir) ? 1 : MAX[heir] ?? 20;
        this.set({ heirs: { ...this.values.heirs, [heir]: Math.max(0, Math.min(max, count)) } });
    }

    /** The heirs as the engine wants them: a man leaves wives, a woman a husband. */
    get heirs() {
        const h = { ...this.values.heirs };
        if (this.values.sex === 'm') delete h.husband;
        else delete h.wife;
        return h;
    }

    num0(k) {
        const x = parseFloat(String(this.values[k] ?? '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(',', '.'));
        return isFinite(x) && x > 0 ? x : 0;
    }

    /** The estate after funeral costs, debts and the bequest, capped at a third of what the debts leave. */
    estate() {
        const afterDebts = Math.max(0, this.num0('gross') - this.num0('funeral') - this.num0('debts'));
        const bequest = Math.min(this.num0('bequest'), afterDebts / 3);
        return { afterDebts, bequest, capped: this.num0('bequest') > afterDebts / 3 + 1e-9, net: afterDebts - bequest };
    }

    money(x, currency = this.values.currency) {
        const s = new Intl.NumberFormat(this.locale(), { maximumFractionDigits: 2 }).format(x);
        return currency ? `${s} ${currency}` : s;
    }

    frac(f) {
        return this.digitsIn(f[1] === 1 ? String(f[0]) : `${f[0]}/${f[1]}`);
    }

    heirName(heir, count) {
        if (count === 1) return pick(ONE[heir] ?? NAMES[heir], this.lang);
        return `${pick(NAMES[heir], this.lang)} × ${this.num(count)}`;
    }

    /** The reason for a share: the rule and its source. */
    reason(s) {
        const how = pick(HOW[s.how], this.lang);
        return `${s.fard ? `${this.frac(s.fard)} · ` : ''}${how} — ${pick(REFS[s.heir], this.lang)}`;
    }

    render() {
        return html`
            <bb-app-bar app="inheritance"></bb-app-bar>
            <main @open-verse=${e => this.renderRoot.querySelector('bb-verse-modal').open(e.detail.s, e.detail.from, e.detail.to)}>
                <div class="views"><div class="seg" role="group">
                    <button aria-pressed=${this.view === 'calc'} @click=${() => this.setView('calc')}>${icon('calculate')}<span>${this.t('calculator')}</span></button>
                    <button aria-pressed=${this.view === 'guide'} @click=${() => this.setView('guide')}>${icon('menu_book')}<span>${this.t('guide')}</span></button>
                </div></div>
                ${this.view === 'guide' ? this.renderGuide() : this.renderCalc()}
            </main>
            <bb-verse-modal></bb-verse-modal>
        `;
    }

    moneyField(k) {
        return html`<label class="field"><span>${this.t(k)}</span>
            <input inputmode="decimal" placeholder="0" .value=${String(this.values[k] ?? '')} @input=${e => this.set({ [k]: e.target.value })} /></label>`;
    }

    heirControl(heir) {
        const count = this.values.heirs[heir] || 0;
        const name = pick(NAMES[heir], this.lang);
        if (SINGLE.includes(heir)) {
            return html`<div class="heir"><span>${name}</span>
                <button class="toggle" role="switch" aria-label=${name} aria-pressed=${count > 0} aria-checked=${count > 0} @click=${() => this.setHeir(heir, count ? 0 : 1)}></button></div>`;
        }
        const max = MAX[heir] ?? 20;
        return html`<div class="heir"><span>${name}</span>
            <span class="stepper" role="group" aria-label=${name}>
                <button aria-label="−" ?disabled=${!count} @click=${() => this.setHeir(heir, count - 1)}>${icon('remove')}</button>
                <b aria-live="polite">${this.num(count)}</b>
                <button aria-label="+" ?disabled=${count >= max} @click=${() => this.setHeir(heir, count + 1)}>${icon('add')}</button>
            </span></div>`;
    }

    renderCalc() {
        const e = this.estate();
        const r = divide(this.heirs);
        const any = r.shares.length > 0;
        return html`
            <p class="intro">${this.t('intro')}</p>

            <h2 class="no-print">${this.t('estate')}</h2>
            <section class="form card no-print">
                ${this.moneyField('gross')}
                <div class="pair">${this.moneyField('funeral')}${this.moneyField('debts')}</div>
                <div class="pair">
                    ${this.moneyField('bequest')}
                    <label class="field"><span>${this.t('currency')}</span>
                        <select @change=${ev => this.set({ currency: ev.target.value })}>
                            ${CURRENCIES.map(c => html`<option value=${c} ?selected=${c === this.values.currency}>${c}</option>`)}
                        </select></label>
                </div>
                ${e.capped ? html`<small class="note">${this.t('capped', { n: this.money(e.bequest) })}</small>` : ''}
                <div class="net"><span>${this.t('net')}</span><b>${this.money(e.net)}</b></div>
            </section>

            <h2 class="no-print">${this.t('deceased')}</h2>
            <section class="form card no-print">
                <div class="seg" role="group" aria-label=${this.t('deceased')}>
                    <button aria-pressed=${this.values.sex === 'm'} @click=${() => this.set({ sex: 'm' })}>${icon('man')}<span>${this.t('man')}</span></button>
                    <button aria-pressed=${this.values.sex === 'f'} @click=${() => this.set({ sex: 'f' })}>${icon('woman')}<span>${this.t('woman')}</span></button>
                </div>
                <div class="group"><h3>${this.t('spouse')}</h3>${this.heirControl(this.values.sex === 'm' ? 'wife' : 'husband')}</div>
                ${GROUPS.map(g => html`<div class="group"><h3>${pick(g.title, this.lang)}</h3>${g.heirs.map(h => this.heirControl(h))}</div>`)}
            </section>

            <section class="result card" aria-live="polite">
                ${any ? this.renderResult(r, e.net) : html`<p class="note">${this.t('pick')}</p>`}
                <div class="actions">
                    <button class="btn" ?disabled=${!any} @click=${() => copyText(this.plainResult(r, e.net))}>${icon('content_copy')}${this.t('copy')}</button>
                    <button class="btn ghost" ?disabled=${!any} @click=${() => window.print()}>${icon('print')}${this.t('print')}</button>
                    <button class="btn ghost" @click=${() => this.set({ gross: '', funeral: '', debts: '', bequest: '', heirs: {} })}>${icon('restart_alt')}${this.t('reset')}</button>
                </div>
            </section>
            <p class="diff no-print">${icon('info')}<span>${pick(DISCLAIMER, this.lang)} ${this.t('privacy')}</span></p>
        `;
    }

    /** The table of shares: used by the calculator and by the guide's examples. */
    renderResult(r, net, currency) {
        const palette = InheritanceApp.PALETTE;
        return html`
            <div class="bar" aria-hidden="true">
                ${r.shares.map((s, i) => html`<i style="width:${value(s.total) * 100}%;background:${palette[i % palette.length]}"></i>`)}
            </div>
            ${r.awl ? html`<p class="banner">${icon('trending_down')}<span>${this.t('awl', { sum: this.frac(this.awlSum(r)) })}</span></p>` : ''}
            ${r.radd ? html`<p class="banner">${icon('undo')}<span>${this.t('radd')}</span></p>` : ''}
            <div class="rows">
                ${r.shares.map((s, i) => html`
                    <div class="row">
                        <span class="who"><b><span style="color:${palette[i % palette.length]}">●</span> ${this.heirName(s.heir, s.count)}</b>
                            <small>${this.reason(s)}</small></span>
                        <span class="amt">
                            <span class="frac">${this.frac(s.total)}</span><b>${this.money(net * value(s.total), currency)}</b>
                            ${s.count > 1 && s.total[0] ? html`<small>${this.t('each')}: ${this.frac(s.each)} · ${this.money(net * value(s.each), currency)}</small>` : ''}
                            ${!s.total[0] ? html`<small>${this.t('nothingLeft')}</small>` : ''}
                        </span>
                    </div>`)}
                ${r.remainder[0] ? html`<div class="row"><span class="who"><b>${this.t('remains')}</b></span>
                    <span class="amt"><span class="frac">${this.frac(r.remainder)}</span><b>${this.money(net * value(r.remainder), currency)}</b></span></div>` : ''}
            </div>
            ${r.blocked.length ? html`<div class="blocked"><b>${this.t('blocked')}</b>
                ${r.blocked.map(b => html`<span>• ${pick(NAMES[b.heir], this.lang)}: ${this.t('blockedBy', { by: pick(BY[b.by], this.lang) })}</span>`)}</div>` : ''}
            ${r.notes.map(n => html`<p class="diff">${icon('balance')}<span>${pick(NOTES[n], this.lang)}</span></p>`)}
            <details class="ex">
                <summary>${icon('calculate')}<span>${this.t('how')}</span>${icon('expand_more', 'chev')}</summary>
                <div class="body">
                    <span>${this.t('baseOf', { n: this.num(r.base) })}</span>
                    ${r.shares.filter(s => s.total[0]).map(s => html`<small>${this.heirName(s.heir, s.count)}: ${this.frac(s.total)} = ${this.t('portions', { n: this.num(s.total[0] * r.base / s.total[1]) })}${s.count > 1 ? ` (${this.num(s.each[0] * r.base / s.each[1])} × ${this.num(s.count)})` : ''}</small>`)}
                </div>
            </details>
        `;
    }

    /** The sum of the fixed shares before ʿawl, for the banner. */
    awlSum(r) {
        const fixed = r.shares.filter(s => s.fard);
        let n = 0, d = 1;
        for (const s of fixed) { n = n * s.fard[1] + s.fard[0] * d; d *= s.fard[1]; }
        const g = (a, b) => (b ? g(b, a % b) : a);
        const k = g(n, d);
        return [n / k, d / k];
    }

    plainResult(r, net) {
        const lines = [`${this.t('net')}: ${this.money(net)}`];
        for (const s of r.shares) lines.push(`${this.heirName(s.heir, s.count)}: ${this.frac(s.total)} = ${this.money(net * value(s.total))} (${this.reason(s)})`);
        if (r.remainder[0]) lines.push(`${this.t('remains')}: ${this.frac(r.remainder)}`);
        for (const b of r.blocked) lines.push(`${pick(NAMES[b.heir], this.lang)}: ${this.t('blockedBy', { by: pick(BY[b.by], this.lang) })}`);
        lines.push(`\n${location.origin}/al-mawarith/`);
        return lines.join('\n');
    }

    // ---- Guide ----

    txt(obj, vars) {
        const s = this.digitsIn(format(pick(obj, this.lang), vars));
        return s.replace(/([٠-٩])\.(?=[٠-٩])/g, '$1٫');
    }

    estateLabel() {
        return `${new Intl.NumberFormat(this.locale()).format(ESTATE.amount)} ${ESTATE.currency}`;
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
        if (b.p) return html`<p>${this.quran(this.txt(b.p, b.estate ? { estate: this.estateLabel() } : undefined))}</p>`;
        if (b.h) return html`<h3>${this.txt(b.h)}</h3>`;
        if (b.verse) return html`<bb-verse-quote s=${b.verse[0]} from=${b.verse[1]} to=${b.verse[2] || b.verse[1]}></bb-verse-quote>`;
        if (b.hadith) return html`<blockquote class="hadith"><span>${this.quran(this.txt(b.hadith))}</span><cite>${this.txt(b.ref)}</cite></blockquote>`;
        if (b.note) return html`<p class="diff">${icon('balance')}<span>${this.quran(this.txt(b.note))}</span></p>`;
        if (b.list) {
            const items = b.list.map(i => html`<li>${this.quran(this.txt(i))}</li>`);
            return b.ordered ? html`<ol>${items}</ol>` : html`<ul>${items}</ul>`;
        }
        if (b.examples) return html`${b.examples.map(x => html`
            <details class="ex" id=${`ex-${x.id}`}>
                <summary>${icon('person')}<span>${this.txt(x.title)}</span>${icon('expand_more', 'chev')}</summary>
                <div class="body">
                    <p>${this.txt(x.note)}</p>
                    ${this.renderResult(divide(x.heirs), ESTATE.amount, ESTATE.currency)}
                </div>
            </details>`)}`;
        return '';
    }

    link(id) {
        return `${location.origin}/al-mawarith/?view=guide&sec=${id}`;
    }

    plainSection(s) {
        const out = [pick(s.title, this.lang)];
        for (const b of s.blocks) {
            if (b.p) out.push(this.txt(b.p, b.estate ? { estate: this.estateLabel() } : undefined));
            else if (b.h) out.push(`\n${this.txt(b.h)}`);
            else if (b.verse) out.push(`[${this.num(b.verse[0])}:${this.num(b.verse[1])}${b.verse[2] ? `–${this.num(b.verse[2])}` : ''}]`);
            else if (b.hadith) out.push(`${this.txt(b.hadith)} — ${this.txt(b.ref)}`);
            else if (b.note) out.push(this.txt(b.note));
            else if (b.list) out.push(b.list.map((i, k) => `${b.ordered ? `${this.num(k + 1)}.` : '•'} ${this.txt(i)}`).join('\n'));
            else if (b.examples) for (const x of b.examples) {
                const r = divide(x.heirs);
                out.push(`\n${this.txt(x.title)}: ${r.shares.map(sh => `${this.heirName(sh.heir, sh.count)} ${this.frac(sh.total)}`).join(' · ')}`);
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

customElements.get('inheritance-app') || customElements.define('inheritance-app', InheritanceApp);
