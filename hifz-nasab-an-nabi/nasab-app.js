import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, setQuery, getQuery, saveProgress } from '../lib/store.js';
import { copyText, shareContent } from '../lib/share.js';
import { appById } from '../lib/apps.js';
import { coverControls } from '../lib/cover.js';

// The Prophet's lineage (نسب النبي ﷺ): the agreed part, from Muhammad ﷺ up to ʿAdnan, as al-Bukhari gives it
// at the head of «باب مبعث النبي ﷺ». Laid out as the mind map of Muslim Daily Tools (muslimdailytools.com/mind-maps,
// itself from the «التعلم الفعال» course of almdrasa.com): Muhammad, five groups of four names, ʿAdnan; each group
// has a title, a sentence and its links (a word, a meaning or a story). Two views: the map (names can be hidden
// to test yourself) and a quiz where the names are put back in order, level by level.

const t = (en, ar, fr) => ({ en, ar, fr });

/** The 22 names, 1 = Muhammad ﷺ … 22 = ʿAdnan; tag: the clan that starts with him. */
const NAMES = [
    ['مُحَمَّد ﷺ', 'Muhammad ﷺ', 'Muhammad ﷺ'],
    ['عَبْدُ اللَّهِ', 'ʿAbdullah', 'ʿAbdallah'],
    ['عَبْدُ الْمُطَّلِبِ', 'ʿAbd al-Muttalib', 'ʿAbd al-Mouttalib'],
    ['هَاشِم', 'Hashim', 'Hachim', t('Banu Hashim', 'بنو هاشم', 'Banou Hachim')],
    ['عَبْدُ مَنَاف', 'ʿAbd Manaf', 'ʿAbd Manaf'],
    ['قُصَيّ', 'Qusayy', 'Qoussayy'],
    ['كِلَاب', 'Kilab', 'Kilab'],
    ['مُرَّة', 'Murra', 'Mourra'],
    ['كَعْب', 'Kaʿb', 'Kaʿb'],
    ['لُؤَيّ', 'Luʾayy', 'Louʾayy'],
    ['غَالِب', 'Ghalib', 'Ghalib'],
    ['فِهْر', 'Fihr', 'Fihr', t('Quraysh', 'قريش', 'Quraych')],
    ['مَالِك', 'Malik', 'Malik'],
    ['النَّضْر', 'al-Nadr', 'an-Nadr'],
    ['كِنَانَة', 'Kinana', 'Kinana'],
    ['خُزَيْمَة', 'Khuzayma', 'Khouzayma'],
    ['مُدْرِكَة', 'Mudrika', 'Moudrika'],
    ['إِلْيَاس', 'Ilyas', 'Ilyas'],
    ['مُضَر', 'Mudar', 'Moudar'],
    ['نِزَار', 'Nizar', 'Nizar'],
    ['مَعَدّ', 'Maʿadd', 'Maʿadd'],
    ['عَدْنَان', 'ʿAdnan', 'ʿAdnan']
].map(([ar, en, fr, tag], i) => ({ n: i + 1, ar, en, fr, tag }));

const CHAIN = 'مُحَمَّدُ بْنُ عَبْدِ اللَّهِ بْنِ عَبْدِ الْمُطَّلِبِ بْنِ هَاشِمِ بْنِ عَبْدِ مَنَافِ بْنِ قُصَيِّ بْنِ كِلَابِ بْنِ مُرَّةَ بْنِ كَعْبِ بْنِ لُؤَيِّ بْنِ غَالِبِ بْنِ فِهْرِ بْنِ مَالِكِ بْنِ النَّضْرِ بْنِ كِنَانَةَ بْنِ خُزَيْمَةَ بْنِ مُدْرِكَةَ بْنِ إِلْيَاسَ بْنِ مُضَرَ بْنِ نِزَارِ بْنِ مَعَدِّ بْنِ عَدْنَانَ';

/** The five groups of four: names [from, to], the title, the sentence (in Arabic, with what it says) and the links. */
const GROUPS = [
    {
        id: 'abidin', from: 2, title: t('The worshippers', 'العابدين', 'Les adorateurs'), ar: 'العابدين',
        sentence: 'هاشمٌ يهشم الثريد للعابدين',
        says: t('“Hashim crumbles the tharid for the worshippers.”', 'هاشم يفتّ الخبز ثريداً للعابدين.', '« Hachim émiette le tharid pour les adorateurs. »'),
        links: [
            t('The only group that gathers every name starting with ʿAbd: ʿAbdullah, ʿAbd al-Muttalib and ʿAbd Manaf, with Hashim among them.',
                'المجموعة الوحيدة التي تجمع كل من اسمه «عبد»: عبد الله وعبد المطلب وعبد مناف، وبينهم هاشم.',
                'Le seul groupe qui réunit tous les noms en ʿAbd : ʿAbdallah, ʿAbd al-Mouttalib et ʿAbd Manaf, avec Hachim parmi eux.'),
            t('«Muttalib» and «Manaf» begin with the same letter (mīm).',
                '«المطّلب» و«مناف» يبدآن بالحرف نفسه (الميم).',
                '« Mouttalib » et « Manaf » commencent par la même lettre (mīm).'),
            t('A true story: Hashim’s name was ʿAmr; he was called Hashim because in a year of famine he crumbled (hashama) bread into tharid and fed the people of Mecca.',
                'وهي قصة حقيقية: اسم هاشم عمرو، وسُمّي هاشماً لأنه في عام مجاعة هشم الخبز ثريداً وأطعم أهل مكة.',
                'Une histoire vraie : Hachim s’appelait ʿAmr ; on l’appela Hachim car, une année de famine, il émietta (hachama) le pain en tharid et nourrit les gens de La Mecque.')
        ]
    },
    {
        id: 'sayd', from: 6, title: t('The hunt', 'الصيد', 'La chasse'), ar: 'الصيد',
        sentence: 'صيدُ كلابٍ، مُفرَدُ كلب',
        says: t('“A hunt with dogs (kilāb); the singular is dog (kalb).”', 'صيد بالكلاب، ومفردها كلب.', '« Une chasse aux chiens (kilāb) ; le singulier est chien (kalb). »'),
        links: [
            t('The group is named after the hunting dogs: Kilab.', 'اسم المجموعة من «كلاب» الصيد.', 'Le groupe tient son nom des chiens de chasse : Kilab.'),
            t('«al-Sayd» shares two letters with Qusayy (ṣād and yāʾ), so the title recalls the first name.',
                '«الصيد» يشارك «قُصَيّاً» في حرفين (الصاد والياء)، فيذكّرك بأول اسم فيها.',
                '« as-Sayd » partage deux lettres avec Qoussayy (ṣād et yāʾ) : le titre rappelle le premier nom.'),
            t('Then «mufrad» (singular): drop the f and «murad» sounds like Murra; «kalb» (dog): turn the l into ʿayn and it becomes Kaʿb.',
                'ثم «مُفرَد»: احذف الفاء تبقى «مُرَد» فتذكّرك بـ«مُرَّة»؛ و«كلب»: اقلب اللام عيناً تصير «كعب».',
                'Puis « moufrad » (singulier) : ôtez le f, « mourad » rappelle Mourra ; « kalb » (chien) : changez le l en ʿayn, il devient Kaʿb.')
        ]
    },
    {
        id: 'ghalab', from: 10, title: t('The victory', 'الغلب', 'La victoire'), ar: 'الغلب',
        sentence: 'لؤيٌّ غالبٌ، فِهرٌ مالكٌ',
        says: t('“Luʾayy won; Fihr vexed (qahara) Malik.”', 'لؤيّ غَلَب، وقَهَر مالكاً.', '« Louʾayy a gagné ; Fihr a dépité (qahara) Malik. »'),
        links: [
            t('The title comes from Ghalib, and the group follows the hunt: the hunter overcomes his prey.',
                'اسم المجموعة من «غالب»، وهي تأتي بعد مجموعة الصيد: والصياد يغلب فريسته.',
                'Le titre vient de Ghalib, et le groupe suit la chasse : le chasseur vainc sa proie.'),
            t('It begins with a known name (Luʾayy) and ends with a known name (Malik).',
                'تبدأ باسم متداول معروف (لؤيّ) وتنتهي باسم معروف (مالك).',
                'Il commence par un nom connu (Louʾayy) et finit par un nom connu (Malik).'),
            t('Luʾayy won the hunting race of the group before, and Malik was left vexed: «Fihr» recalls «qahr», vexation.',
                'لؤيّ غلب في سباق الصيد (المجموعة السابقة)، فقُهر مالك من الحزن؛ و«فِهر» تذكّرك بكلمة «قَهر».',
                'Louʾayy a gagné la course de chasse du groupe précédent, et Malik en fut dépité : « Fihr » rappelle « qahr », le dépit.')
        ]
    },
    {
        id: 'nadr', from: 14, title: t('The gold', 'النضر', 'L’or'), ar: 'النضر',
        sentence: 'النَّضرُ في الكِنانة، وخزيمةُ مُدرِكُه',
        says: t('“The gold is in the quiver, and Khuzayma catches up with it.”', 'الذهب في جعبة السهام، وخزيمة يلحقه.', '« L’or est dans le carquois, et Khouzayma le rattrape. »'),
        links: [
            t('al-Nadr means gold, or a radiant face.', '«النَّضر» معناها الذهب، أو الوجه المشرق.', 'an-Nadr signifie l’or, ou un visage radieux.'),
            t('A kināna is a quiver, the case for arrows.', '«الكِنانة» جَعبة السهام ووعاؤها.', 'Une kināna est un carquois, l’étui des flèches.'),
            t('If you forget the title, think of the radiant face of the winner in the group before: Luʾayy, or Malik.',
                'وإن نسيت اسم المجموعة فتذكّر الوجه المشرق للفائز في المجموعة السابقة: لؤيّ أو مالك.',
                'Si vous oubliez le titre, pensez au visage radieux du vainqueur du groupe précédent : Louʾayy, ou Malik.')
        ]
    },
    {
        id: 'mudar', from: 18, title: t('Mudar', 'المضر', 'Moudar'), ar: 'المضر',
        sentence: '',
        links: [
            t('«Mudar» looks very much like «Nadr» and comes right after it, so the group takes its name.',
                '«مُضَر» تشبه «النَّضْر» كثيراً وتأتي بعدها، فسُمّيت المجموعة بها.',
                '« Moudar » ressemble beaucoup à « Nadr » et vient juste après : le groupe prend son nom.'),
            t('Before Mudar, a name we know (Ilyas, like the prophet); after him a known name (Nizar), then a word like it: Maʿadd, three letters beginning with Mudar’s letter (mīm).',
                'قبل مضر اسم نعرفه (إلياس، كاسم النبي عليه السلام)، وبعده اسم معروف (نزار)، ثم كلمة تشبهه: «مَعَدّ» ثلاثة أحرف تبدأ بحرف مضر (الميم).',
                'Avant Moudar, un nom connu (Ilyas, comme le prophète) ; après lui un nom connu (Nizar), puis un mot qui lui ressemble : Maʿadd, trois lettres commençant par la lettre de Moudar (mīm).'),
            t('Mudar is from the sons of Ismaʿil, peace be upon him, by the agreement of the genealogists.',
                'ومُضَر من ولد إسماعيل عليه السلام باتفاق أهل النسب.',
                'Moudar est des descendants d’Ismaʿil, sur lui la paix, de l’avis unanime des généalogistes.')
        ]
    }
].map(g => ({ ...g, names: NAMES.slice(g.from - 1, g.from + 3) }));

const TITLES = [NAMES[0].ar.replace(' ﷺ', ''), ...GROUPS.map(g => g.ar), NAMES[21].ar];

/** Quiz levels: the seven titles, each group, then the whole lineage. */
const LEVELS = [
    { id: 'titles', icon: 'format_list_numbered', label: t('The titles', 'العناوين', 'Les titres'), items: TITLES.map((ar, i) => ({ key: `t${i}`, ar })) },
    ...GROUPS.map((g, i) => ({ id: g.id, icon: ['counter_1', 'counter_2', 'counter_3', 'counter_4', 'counter_5', 'counter_6', 'counter_7', 'counter_8', 'counter_9'][i], label: g.title, group: g, items: g.names.map(x => ({ key: x.n, ar: x.ar, x })) })),
    { id: 'all', icon: 'all_inclusive', label: t('The whole lineage', 'النسب كاملاً', 'Toute la lignée'), items: NAMES.map(x => ({ key: x.n, ar: x.ar, x })) }
];

const TECHNIQUES = [
    t('Chunking', 'التقطيع', 'Découpage'),
    t('Semantic grouping', 'التصنيف الدلالي', 'Regroupement par le sens'),
    t('Mnemonic sentences', 'الجمل المُعينة', 'Phrases mnémotechniques'),
    t('Visual organisation', 'التنظيم البصري', 'Organisation visuelle'),
    t('Association with meaning', 'الربط بالمعنى', 'Association au sens'),
    t('Rhythm', 'الإيقاع', 'Le rythme')
];

const shuffle = a => {
    const r = [...a];
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    // Never hand out the answer already in order.
    return r.length > 1 && r.every((x, i) => x === a[i]) ? shuffle(a) : r;
};

const VIEWS = ['map', 'quiz'];

export class NasabApp extends I18nElement {
    static properties = {
        view: { state: true },
        hidden: { state: true },
        shown: { state: true },
        level: { state: true },
        pool: { state: true },
        placed: { state: true },
        wrong: { state: true },
        hint: { state: true },
        mistakes: { state: true },
        mastered: { state: true },
        showSentence: { state: true }
    };

    static strings = {
        en: {
            map: 'Mind map', quiz: 'Put in order',
            lead: 'The lineage the genealogists agree on goes up to ʿAdnan, who is from the sons of Ismaʿil son of Ibrahim, peace be upon them; above ʿAdnan they differ. Twenty-two names: Muhammad ﷺ, five groups of four, ʿAdnan.',
            hadith: '“Allah chose Kinana from the sons of Ismaʿil, chose Quraysh from Kinana, chose Banu Hashim from Quraysh, and chose me from Banu Hashim.” (Muslim 2276)',
            chain: 'The lineage in one line', chainRef: 'As al-Bukhari gives it, «The chapter of the sending of the Prophet ﷺ».',
            hide: 'Hide the names', hideHint: 'Recall each name from its group, then tap to check.', revealAll: 'Show all',
            links: 'The links', sentence: 'The sentence',
            method: 'How to memorise it', techniques: 'The techniques used',
            step1: 'Short-term memory holds four to seven items, so the twenty-two names are cut into seven blocks.',
            step2: 'First learn the seven titles in order: Muhammad · the worshippers · the hunt · the victory · the gold · Mudar · ʿAdnan.',
            step3: 'Then the four names inside each group, with its sentence and links.',
            step4: 'Then join the groups: each title leads to the next (the hunter wins, the winner’s face shines like gold, Nadr sounds like Mudar).',
            step5: 'A group can have several links (a word, a meaning or a story): keep the one that sticks. The links do not replace repetition; they make it quicker.',
            mapFrom: 'Mind map from Muslim Daily Tools, inspired by the «Effective learning» course of almdrasa.com.',
            level: 'Level', tapNext: 'Tap the names in order, from {a} up.', tapNextTitles: 'Tap the seven titles in order, from Muhammad ﷺ to ʿAdnan.',
            showSentence: 'Show the sentence', hintBtn: 'Hint', again: 'Again', next: 'Next level',
            perfect: 'Perfect, no mistake: level mastered.', done: 'Done with {m}. Try again for a clean round.',
            mistakes: { one: '1 mistake', other: '{n} mistakes' }, progress: '{a} of {b} levels mastered', resetLearn: 'Start over',
            bin: 'son of'
        },
        ar: {
            map: 'الخريطة الذهنية', quiz: 'رتّب',
            lead: 'النسب المتفق عليه عند أهل النسب ينتهي إلى عدنان، وعدنان من ولد إسماعيل بن إبراهيم عليهما السلام، وما فوق عدنان مختلف فيه. اثنان وعشرون اسماً: محمد ﷺ، ثم خمس مجموعات في كل منها أربعة أسماء، ثم عدنان.',
            hadith: '«إِنَّ اللَّهَ اصْطَفَى كِنَانَةَ مِنْ وَلَدِ إِسْمَاعِيلَ، وَاصْطَفَى قُرَيْشًا مِنْ كِنَانَةَ، وَاصْطَفَى مِنْ قُرَيْشٍ بَنِي هَاشِمٍ، وَاصْطَفَانِي مِنْ بَنِي هَاشِمٍ» (مسلم ٢٢٧٦)',
            chain: 'النسب في سطر واحد', chainRef: 'كما ساقه البخاري في «باب مبعث النبي ﷺ».',
            hide: 'أخفِ الأسماء', hideHint: 'استحضر كل اسم من مجموعته، ثم اضغط لتتحقق.', revealAll: 'أظهر الكل',
            links: 'الروابط', sentence: 'الجملة',
            method: 'طريقة الحفظ', techniques: 'التقنيات المستخدمة',
            step1: 'الذاكرة قصيرة المدى تحفظ من أربعة إلى سبعة عناصر، فقُطّعت الأسماء الاثنان والعشرون سبع كتل.',
            step2: 'احفظ أولاً العناوين السبعة بالترتيب: محمد · العابدين · الصيد · الغلب · النضر · المضر · عدنان.',
            step3: 'ثم احفظ الأسماء الأربعة داخل كل مجموعة بجملتها وروابطها.',
            step4: 'ثم اربط المجموعات بعضها ببعض: كل عنوان يقود إلى الذي بعده (الصياد يغلب، ووجه الغالب يشرق كالنضر، والنضر يشبه مضر).',
            step5: 'قد يكون للمجموعة أكثر من رابط (لفظي أو معنوي أو قصة)، فاكتفِ بما يثبت عندك. والروابط لا تغني عن التكرار، لكنها تزيد كفاءته وتقلل الوقت والجهد.',
            mapFrom: 'الخريطة الذهنية من موقع Muslim Daily Tools، مستوحاة من دورة «التعلم الفعال» على منصة المدرسة.',
            level: 'المستوى', tapNext: 'اضغط على الأسماء بالترتيب، ابتداءً من {a}.', tapNextTitles: 'اضغط على العناوين السبعة بالترتيب، من محمد ﷺ إلى عدنان.',
            showSentence: 'أظهر الجملة', hintBtn: 'تلميح', again: 'أعد', next: 'المستوى التالي',
            perfect: 'أحسنت، بلا خطأ: أتقنت هذا المستوى.', done: 'انتهيت مع {m}. أعد المحاولة لجولة بلا خطأ.',
            mistakes: { zero: 'لا خطأ', one: 'خطأ واحد', two: 'خطأين', few: '{n} أخطاء', many: '{n} خطأً', other: '{n} خطأ' },
            progress: 'أتقنت {a} من {b} مستويات', resetLearn: 'ابدأ من جديد',
            bin: 'بن'
        },
        fr: {
            map: 'Carte mentale', quiz: 'Remettre en ordre',
            lead: 'La lignée sur laquelle les généalogistes s’accordent remonte à ʿAdnan, des descendants d’Ismaʿil fils d’Ibrahim, sur eux la paix ; au-delà de ʿAdnan, ils divergent. Vingt-deux noms : Muhammad ﷺ, cinq groupes de quatre, ʿAdnan.',
            hadith: '« Allah a choisi Kinana parmi les fils d’Ismaʿil, Quraych parmi Kinana, les Banou Hachim parmi Quraych, et m’a choisi parmi les Banou Hachim. » (Mouslim 2276)',
            chain: 'La lignée en une ligne', chainRef: 'Telle qu’al-Boukhari la donne, « Chapitre de l’envoi du Prophète ﷺ ».',
            hide: 'Cacher les noms', hideHint: 'Retrouvez chaque nom à partir de son groupe, puis touchez pour vérifier.', revealAll: 'Tout afficher',
            links: 'Les liens', sentence: 'La phrase',
            method: 'Comment la mémoriser', techniques: 'Les techniques utilisées',
            step1: 'La mémoire à court terme retient de quatre à sept éléments : les vingt-deux noms sont donc découpés en sept blocs.',
            step2: 'Apprenez d’abord les sept titres dans l’ordre : Muhammad · les adorateurs · la chasse · la victoire · l’or · Moudar · ʿAdnan.',
            step3: 'Puis les quatre noms de chaque groupe, avec sa phrase et ses liens.',
            step4: 'Puis reliez les groupes : chaque titre mène au suivant (le chasseur gagne, le visage du vainqueur brille comme l’or, Nadr ressemble à Moudar).',
            step5: 'Un groupe peut avoir plusieurs liens (un mot, un sens ou une histoire) : gardez celui qui reste. Les liens ne remplacent pas la répétition ; ils la rendent plus rapide.',
            mapFrom: 'Carte mentale de Muslim Daily Tools, inspirée du cours « Apprendre efficacement » d’almdrasa.com.',
            level: 'Niveau', tapNext: 'Touchez les noms dans l’ordre, à partir de {a}.', tapNextTitles: 'Touchez les sept titres dans l’ordre, de Muhammad ﷺ à ʿAdnan.',
            showSentence: 'Voir la phrase', hintBtn: 'Indice', again: 'Recommencer', next: 'Niveau suivant',
            perfect: 'Parfait, sans faute : niveau maîtrisé.', done: 'Terminé avec {m}. Recommencez pour un tour sans faute.',
            mistakes: { one: '{n} erreur', other: '{n} erreurs' }, progress: '{a} niveaux maîtrisés sur {b}', resetLearn: 'Recommencer',
            bin: 'fils de'
        }
    };

    static styles = [base, coverControls, css`
        :host { display: block; min-height: 100vh; --nasab: #8a3e9e; --gold: #b8862a; }
        :host-context([data-theme="dark"]) { --nasab: #d59be6; --gold: #e2b65c; }
        main { max-width: var(--bb-max); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
        .views .seg { width: min(100%, 420px); }
        .lead { color: var(--bb-muted); line-height: 1.8; margin: 0; }
        .hadith { font-family: var(--bb-font-ar); line-height: 2; padding: 14px 16px; border-inline-start: 3px solid var(--gold); margin: 0; }

        /* The map: Muhammad, the five groups, ʿAdnan, joined by a line. */
        .tools { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .tools small { color: var(--bb-muted); }
        .map { display: grid; gap: 14px; justify-items: center; }
        .end { padding: 10px 26px; font-family: var(--bb-font-ar); font-size: 1.5rem; font-weight: 700; border: 2px solid var(--nasab); border-radius: var(--bb-radius); background: var(--bb-elevated); text-align: center; }
        .end small { display: block; font-family: var(--bb-font); font-size: .8rem; font-weight: 500; color: var(--bb-muted); }
        .end .num { font-size: .8rem; color: var(--bb-muted); margin-inline-end: 6px; font-family: var(--bb-font); }
        .join { width: 2px; height: 14px; background: color-mix(in srgb, var(--nasab) 45%, transparent); margin: -14px 0; }
        .group { width: 100%; max-width: 720px; padding: 14px; display: grid; gap: 12px; border-style: dashed; border-color: color-mix(in srgb, var(--nasab) 45%, var(--bb-border)); }
        .group header { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
        .group h2 { margin: 0; font-size: var(--bb-h2); color: var(--nasab); font-family: var(--bb-font-ar); }
        .group h2 small { font-family: var(--bb-font); font-weight: 500; color: var(--bb-muted); font-size: .8rem; margin-inline-start: 6px; }
        .names { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        @media (min-width: 640px) { .names { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
        .name { position: relative; display: grid; justify-items: center; gap: 2px; padding: 12px 6px 10px; border-radius: var(--bb-radius-sm); background: var(--bb-surface); border: 1px solid var(--bb-border); text-align: center; min-height: 76px; align-content: center; }
        button.name { cursor: pointer; font: inherit; color: inherit; }
        .name .num { position: absolute; top: 4px; inset-inline-start: 8px; font-size: .72rem; color: var(--bb-muted); font-variant-numeric: tabular-nums; }
        .name .ar { font-family: var(--bb-font-ar); font-size: 1.3rem; font-weight: 700; line-height: 1.6; }
        .name .tr { font-size: .8rem; color: var(--bb-muted); }
        .name .tag { font-size: .7rem; font-weight: 600; padding: 0 8px; border-radius: 999px; color: var(--gold); background: color-mix(in srgb, var(--gold) 14%, transparent); }
        .name.blank .ar { color: var(--bb-muted); }
        .sentence { justify-self: center; display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 999px; background: color-mix(in srgb, var(--nasab) 10%, transparent); border: 1px solid color-mix(in srgb, var(--nasab) 30%, transparent); text-align: center; }
        .sentence b { font-family: var(--bb-font-ar); font-size: 1.1rem; color: var(--nasab); }
        .sentence small { color: var(--bb-muted); }
        details summary { cursor: pointer; color: var(--bb-muted); font-size: .9rem; display: inline-flex; align-items: center; gap: 6px; }
        details ul { margin: 8px 0 0; padding-inline-start: 20px; display: grid; gap: 6px; line-height: 1.7; }

        .chainbox { padding: 16px; display: grid; gap: 10px; }
        .chainbox h2, .method h2 { margin: 0; font-size: var(--bb-h2); display: flex; align-items: center; gap: 8px; }
        .chainbox p { margin: 0; font-family: var(--bb-font-ar); font-size: 1.2rem; line-height: 2.2; }
        .chainbox small, .method small { color: var(--bb-muted); }
        .chainbox .row { display: flex; gap: 6px; }
        .method { padding: 16px; display: grid; gap: 12px; }
        .method ol { margin: 0; padding-inline-start: 22px; display: grid; gap: 8px; line-height: 1.7; }
        .method .chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .method a { color: var(--bb-primary); }

        /* The quiz. */
        .levels { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: thin; }
        .levels .chip { flex: none; }
        .levels .chip .done { color: var(--bb-success); }
        .board { padding: 16px; display: grid; gap: 14px; }
        .board .ask { margin: 0; color: var(--bb-muted); }
        .slots { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; min-height: 44px; font-family: var(--bb-font-ar); }
        .slots .got { padding: 4px 12px; border-radius: 999px; background: color-mix(in srgb, var(--nasab) 12%, transparent); color: var(--nasab); font-weight: 700; font-size: 1.1rem; animation: pop .25s var(--bb-ease); }
        .slots .bin { color: var(--bb-muted); font-size: .85rem; }
        .slots .gap { width: 44px; height: 30px; border-radius: 999px; border: 1px dashed var(--bb-border); }
        .pool { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
        .pool button { font-family: var(--bb-font-ar); font-size: 1.15rem; font-weight: 700; min-height: 46px; padding: 6px 16px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border); background: var(--bb-elevated); color: var(--bb-text); cursor: pointer; display: grid; justify-items: center; line-height: 1.4; }
        .pool button small { font-family: var(--bb-font); font-size: .72rem; font-weight: 500; color: var(--bb-muted); }
        .pool button:hover { border-color: var(--nasab); }
        .pool button.wrong { border-color: var(--bb-danger); color: var(--bb-danger); animation: shake .35s; }
        .pool button.hint { border-color: var(--gold); box-shadow: 0 0 0 3px color-mix(in srgb, var(--gold) 30%, transparent); }
        .result { text-align: center; display: grid; gap: 10px; justify-items: center; }
        .result .icon { font-size: 40px; color: var(--bb-success); }
        .actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
        @keyframes shake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        @keyframes pop { from { transform: scale(.8); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .pool button.wrong, .slots .got { animation: none; } }
    `];

    constructor() {
        super();
        const v = getQuery('view');
        this.view = VIEWS.includes(v) ? v : 'map';
        this.hidden = false;
        this.shown = new Set();
        this.mastered = store.get('nasab.mastered', []);
        this.showSentence = false;
        const l = getQuery('level');
        this.start(LEVELS.some(x => x.id === l) ? l : (LEVELS.find(x => !this.mastered.includes(x.id)) || LEVELS[0]).id);
    }

    /** A new round of a level: the items shuffled, nothing placed. */
    start(id) {
        this.level = id;
        const lv = LEVELS.find(x => x.id === id);
        this.pool = shuffle(lv.items);
        this.placed = [];
        this.mistakes = 0;
        this.wrong = null;
        this.hint = null;
        this.showSentence = false;
    }

    willUpdate(changed) {
        if (changed.has('view') || changed.has('level')) {
            setQuery({ view: this.view === 'map' ? null : this.view, level: this.view === 'quiz' ? this.level : null });
            const lv = LEVELS.find(x => x.id === this.level);
            const label = this.view === 'quiz' ? lv.label : t('Mind map', 'الخريطة الذهنية', 'Carte mentale');
            saveProgress('nasab', { ar: `${pick(appById('nasab').name, 'ar')} · ${label.ar}`, en: `${pick(appById('nasab').name, 'en')} · ${label.en}`, fr: `${pick(appById('nasab').name, 'fr')} · ${label.fr}` });
        }
    }

    tr(x) {
        return this.lang === 'ar' ? '' : x[this.lang] || x.en;
    }

    tap(item) {
        const lv = LEVELS.find(x => x.id === this.level);
        const expected = lv.items[this.placed.length];
        if (item.key !== expected.key) {
            this.mistakes++;
            this.wrong = item.key;
            clearTimeout(this._wt);
            this._wt = setTimeout(() => (this.wrong = null), 400);
            return;
        }
        this.placed = [...this.placed, item];
        this.pool = this.pool.filter(x => x.key !== item.key);
        this.hint = null;
        if (!this.pool.length && !this.mistakes && !this.mastered.includes(this.level)) {
            this.mastered = [...this.mastered, this.level];
            store.set('nasab.mastered', this.mastered);
        }
    }

    giveHint() {
        const lv = LEVELS.find(x => x.id === this.level);
        this.hint = lv.items[this.placed.length]?.key ?? null;
        this.mistakes++;
    }

    render() {
        return html`
            <bb-app-bar app="nasab" langs="ar,en,fr"></bb-app-bar>
            <main>
                ${this.renderCover()}
                ${this.view === 'quiz' ? this.renderQuiz() : this.renderMap()}
            </main>`;
    }

    renderCover() {
        const done = this.mastered.length;
        const icons = { map: 'schema', quiz: 'swap_vert' };
        return html`
            <bb-cover key="nasab" tone="violet" glyph="schema"
                      heading=${pick(appById('nasab').name, this.lang)} kicker=${this.lang === 'ar' ? '' : 'حفظ نسب النبي ﷺ'}
                      hint=${this.t('hadith')}>
                <div class="views">
                    <div class="seg" role="group">
                        ${VIEWS.map(v => html`<button aria-pressed=${this.view === v} @click=${() => (this.view = v)}>${icon(icons[v])}<span>${this.t(v)}</span></button>`)}
                    </div>
                </div>
                <div slot="peek" class="meter">
                    <span>${this.t('progress', { a: this.num(done), b: this.num(LEVELS.length) })}</span>
                    <span class="track"><span style="width:${(done / LEVELS.length) * 100}%"></span></span>
                    <button class="icon-btn" @click=${() => { this.mastered = []; store.set('nasab.mastered', []); this.start(LEVELS[0].id); }}
                            title=${this.t('resetLearn')} aria-label=${this.t('resetLearn')}>${icon('restart_alt')}</button>
                </div>
            </bb-cover>`;
    }

    renderName(x) {
        const blank = this.hidden && !this.shown.has(x.n);
        const body = html`
            <span class="num">${this.num(x.n)}</span>
            ${blank ? html`<span class="ar">؟</span>` : html`
                <span class="ar">${x.ar}</span>
                ${this.tr(x) ? html`<span class="tr">${this.tr(x)}</span>` : ''}
                ${x.tag ? html`<span class="tag">${pick(x.tag, this.lang)}</span>` : ''}`}`;
        return this.hidden
            ? html`<button class="name ${blank ? 'blank' : ''}" aria-label=${blank ? this.num(x.n) : x.ar}
                           @click=${() => { const s = new Set(this.shown); s.has(x.n) ? s.delete(x.n) : s.add(x.n); this.shown = s; }}>${body}</button>`
            : html`<div class="name">${body}</div>`;
    }

    renderEnd(x) {
        const blank = this.hidden && !this.shown.has(x.n);
        return html`<div class="end" role=${this.hidden ? 'button' : 'presentation'} tabindex=${this.hidden ? 0 : -1}
                         @click=${() => { if (!this.hidden) return; const s = new Set(this.shown); s.has(x.n) ? s.delete(x.n) : s.add(x.n); this.shown = s; }}>
            <span class="num">${this.num(x.n)}</span>${blank ? '؟' : x.ar}
            ${!blank && this.tr(x) ? html`<small>${this.tr(x)}</small>` : ''}
        </div>`;
    }

    renderMap() {
        return html`
            <p class="lead">${this.t('lead')}</p>
            <div class="tools">
                <button class="chip ${this.hidden ? 'active' : ''}" aria-pressed=${this.hidden}
                        @click=${() => { this.hidden = !this.hidden; this.shown = new Set(); }}>${icon(this.hidden ? 'visibility' : 'visibility_off')}${this.t(this.hidden ? 'revealAll' : 'hide')}</button>
                ${this.hidden ? html`<small>${this.t('hideHint')}</small>` : ''}
            </div>
            <div class="map">
                ${this.renderEnd(NAMES[0])}
                ${GROUPS.map(g => html`
                    <span class="join"></span>
                    <section class="group card">
                        <header><h2>${g.ar}${this.lang !== 'ar' ? html`<small>${pick(g.title, this.lang)}</small>` : ''}</h2></header>
                        <div class="names">${g.names.map(x => this.renderName(x))}</div>
                        ${g.sentence ? html`<div class="sentence">${icon('lightbulb')}<span><b>${g.sentence}</b><br><small>${pick(g.says, this.lang)}</small></span></div>` : ''}
                        <details>
                            <summary>${icon('link')}${this.t('links')}</summary>
                            <ul>${g.links.map(l => html`<li>${pick(l, this.lang)}</li>`)}</ul>
                        </details>
                    </section>`)}
                <span class="join"></span>
                ${this.renderEnd(NAMES[21])}
            </div>
            <section class="chainbox card">
                <h2>${icon('format_quote')}${this.t('chain')}</h2>
                <p lang="ar" dir="rtl">${CHAIN}</p>
                <small>${this.t('chainRef')}</small>
                <div class="row">
                    <button class="icon-btn" title=${this.t('copy')} aria-label=${this.t('copy')} @click=${() => copyText(CHAIN)}>${icon('content_copy')}</button>
                    <button class="icon-btn" title=${this.t('share')} aria-label=${this.t('share')} @click=${() => shareContent({ text: CHAIN })}>${icon('share')}</button>
                </div>
            </section>
            <section class="method card">
                <h2>${icon('psychology')}${this.t('method')}</h2>
                <ol>${['step1', 'step2', 'step3', 'step4', 'step5'].map(k => html`<li>${this.t(k)}</li>`)}</ol>
                <small>${this.t('techniques')}</small>
                <div class="chips">${TECHNIQUES.map((x, i) => html`<span class="chip">${this.num(i + 1)} · ${pick(x, this.lang)}</span>`)}</div>
                <small>${this.t('mapFrom')} <a href="https://muslimdailytools.com/mindmaps/prophet-lineage.pdf" target="_blank" rel="noopener">PDF</a> · <a href="https://muslimdailytools.com/mind-maps" target="_blank" rel="noopener">muslimdailytools.com</a></small>
            </section>`;
    }

    renderQuiz() {
        const lv = LEVELS.find(x => x.id === this.level);
        const finished = !this.pool.length;
        const idx = LEVELS.indexOf(lv);
        const first = lv.items[0];
        return html`
            <div class="levels" role="group" aria-label=${this.t('level')}>
                ${LEVELS.map(x => html`<button class="chip ${x.id === this.level ? 'active' : ''}" @click=${() => this.start(x.id)}>
                    ${this.mastered.includes(x.id) ? html`<span class="icon fill done">check_circle</span>` : icon(x.icon)}${pick(x.label, this.lang)}</button>`)}
            </div>
            <section class="board card">
                <p class="ask">${lv.id === 'titles' ? this.t('tapNextTitles') : this.t('tapNext', { a: first.ar })}</p>
                ${lv.group?.sentence ? html`
                    <div class="tools">
                        ${this.showSentence
                            ? html`<div class="sentence">${icon('lightbulb')}<b>${lv.group.sentence}</b></div>`
                            : html`<button class="chip" @click=${() => (this.showSentence = true)}>${icon('lightbulb')}${this.t('showSentence')}</button>`}
                    </div>` : ''}
                <div class="slots" dir="rtl" lang="ar">
                    ${this.placed.map((x, i) => html`${i ? html`<span class="bin">${lv.id === 'titles' ? '←' : 'بن'}</span>` : ''}<span class="got">${x.ar}</span>`)}
                    ${finished ? '' : html`${this.placed.length ? html`<span class="bin">${lv.id === 'titles' ? '←' : 'بن'}</span>` : ''}<span class="gap"></span>`}
                </div>
                ${finished ? html`
                    <div class="result">
                        <span class="icon fill">${this.mistakes ? 'task_alt' : 'workspace_premium'}</span>
                        <strong>${this.mistakes ? this.t('done', { m: this.tn('mistakes', this.mistakes) }) : this.t('perfect')}</strong>
                        <div class="actions">
                            <button class="btn ghost" @click=${() => this.start(this.level)}>${icon('replay')}${this.t('again')}</button>
                            ${idx < LEVELS.length - 1 ? html`<button class="btn" @click=${() => this.start(LEVELS[idx + 1].id)}>${icon('arrow_forward')}${this.t('next')}</button>` : ''}
                        </div>
                    </div>` : html`
                    <div class="pool">
                        ${this.pool.map(x => html`<button class="${this.wrong === x.key ? 'wrong' : ''} ${this.hint === x.key ? 'hint' : ''}" @click=${() => this.tap(x)}>
                            <span lang="ar">${x.ar}</span>${x.x && this.tr(x.x) ? html`<small>${this.tr(x.x)}</small>` : ''}</button>`)}
                    </div>
                    <div class="actions">
                        <small style="align-self:center;color:var(--bb-muted)">${this.mistakes ? this.tn('mistakes', this.mistakes) : ''}</small>
                        <button class="btn ghost" @click=${() => this.giveHint()}>${icon('tips_and_updates')}${this.t('hintBtn')}</button>
                        <button class="btn ghost" @click=${() => this.start(this.level)}>${icon('shuffle')}${this.t('again')}</button>
                    </div>`}
            </section>`;
    }
}

customElements.get('nasab-app') || customElements.define('nasab-app', NasabApp);
