import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Etiquette of the mushaf: touching it (wudu), reciting without wudu, in janaba and during menses, the phone,
// manners of recitation, and what to do with an old mushaf. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The mushaf holds the word of Allah. How we touch it, carry it, recite from it and part with it shows what it means to us. Where the scholars differ, the main views are given.',
        'المصحف يحمل كلام الله، وطريقة مسّه وحمله والقراءة منه والتخلص منه تدل على قدره في قلوبنا. وحيث اختلف العلماء ذكرنا أشهر الأقوال.',
        'Le mushaf contient la parole d’Allah. La façon de le toucher, de le porter, d’y lire et de s’en séparer montre ce qu’il représente pour nous. Là où les savants divergent, les principaux avis sont donnés.'),
    sections: [
        {
            id: 'touch', icon: 'back_hand', title: t('Touching the mushaf', 'مسّ المصحف', 'Toucher le mushaf'),
            blocks: [
                { verse: [56, 77, 79] },
                { p: t('The four schools hold that the mushaf is touched only in a state of wudu, based on the letter the Prophet ﷺ sent to ʿAmr ibn Hazm: “none touches the Quran except one who is pure” (Malik, al-Muwatta), and on the respect the Companions showed it.',
                    'ذهب المذاهب الأربعة إلى أن المصحف لا يمسّه إلا متوضئ، لكتاب النبي ﷺ إلى عمرو بن حزم: «أَلَّا يَمَسَّ الْقُرْآنَ إِلَّا طَاهِرٌ» (مالك في الموطأ)، ولتعظيم الصحابة له.',
                    'Les quatre écoles tiennent que le mushaf ne se touche qu’en état d’ablutions, en se fondant sur la lettre que le Prophète ﷺ envoya à ʿAmr ibn Hazm : « que nul ne touche le Coran s’il n’est pur » (Malik, al-Mouwatta), et sur le respect que lui montraient les Compagnons.') },
                { list: [
                    t('Reciting from memory without wudu is allowed by consensus; wudu is better.', 'القراءة عن ظهر قلب بلا وضوء جائزة بالإجماع، والوضوء أفضل.', 'Réciter de mémoire sans ablutions est permis par consensus ; les ablutions sont préférables.'),
                    t('Turning pages with a pen, a cloth or gloves, or holding it in its cover, is allowed by many when wudu is hard.', 'ويجيز كثيرون تقليب الصفحات بقلم أو حائل أو قفاز، أو حمله في غلافه، عند المشقة.', 'Tourner les pages avec un stylo, un tissu ou des gants, ou le tenir dans sa housse, est permis par beaucoup quand les ablutions sont difficiles.'),
                    t('Children learning the Quran: many scholars allow them to hold it without wudu, for the hardship, while teaching them respect.', 'والصبيان المتعلمون: رخّص لهم كثير من العلماء في مسّه بلا وضوء للمشقة، مع تعليمهم تعظيمه.', 'Les enfants qui apprennent le Coran : beaucoup de savants leur permettent de le tenir sans ablutions, à cause de la difficulté, tout en leur apprenant le respect.'),
                    t('Books of tafsir in which the commentary is more than the Quran text are not a mushaf.', 'وكتب التفسير التي يغلب فيها التفسير على القرآن ليست مصحفًا.', 'Les livres de tafsir où le commentaire dépasse le texte coranique ne sont pas un mushaf.')
                ] }
            ]
        },
        {
            id: 'states', icon: 'help', title: t('Janaba, menses and the phone', 'الجنابة والحيض والهاتف', 'Janaba, règles et téléphone'),
            blocks: [
                { qa: [
                    { q: t('In a state of janaba?', 'في حال الجنابة؟', 'En état de janaba ?'), a: t('The great majority say one does not recite the Quran until the ghusl, though dhikr and duʿa, even with words from the Quran meant as duʿa, are allowed.', 'الجمهور على أنه لا يقرأ القرآن حتى يغتسل، ويجوز له الذكر والدعاء ولو بألفاظ من القرآن يقصد بها الدعاء.', 'La grande majorité dit qu’on ne récite pas le Coran avant le ghousl, mais le dhikr et l’invocation, même avec des mots du Coran dits comme invocation, sont permis.') },
                    { q: t('During menses or postpartum bleeding?', 'في الحيض والنفاس؟', 'Pendant les règles ou les lochies ?'), a: t('The schools differ. Malikis, and many scholars such as Ibn Taymiyya, allow her to recite from memory, especially a teacher, a student or one afraid to forget, because the time is long and unlike janaba she cannot end it. Touching the mushaf itself is avoided; she may use a cloth or gloves, or a screen.', 'اختلف العلماء: فأجاز المالكية وكثير من العلماء كابن تيمية أن تقرأ عن ظهر قلب، ولا سيما المعلمة والمتعلمة ومن تخشى النسيان، لطول المدة وأنها لا تملك رفعها بخلاف الجنب. وتتجنب مسّ المصحف نفسه، ولها أن تستعمل حائلًا أو قفازًا أو شاشة.', 'Les écoles divergent. Les malikites, et beaucoup de savants comme Ibn Taymiyya, lui permettent de réciter de mémoire, surtout l’enseignante, l’étudiante ou celle qui craint d’oublier, car la durée est longue et, contrairement à la janaba, elle ne peut y mettre fin. On évite de toucher le mushaf lui-même ; elle peut utiliser un tissu, des gants ou un écran.') },
                    { q: t('Reading from a phone or tablet?', 'القراءة من الهاتف أو الجهاز اللوحي؟', 'Lire sur un téléphone ou une tablette ?'), a: t('Many contemporary scholars say a screen is not a mushaf: the letters are light, not ink on pages, so it may be touched without wudu. Respect it still: do not leave the Quran open in the bathroom, and close it before other apps.', 'يرى كثير من المعاصرين أن الشاشة ليست مصحفًا، فالحروف ضوء لا حبر على ورق، فيجوز لمسها بلا وضوء. ومع ذلك يُحترم: فلا يُترك القرآن مفتوحًا في الخلاء، ويُغلق قبل غيره من التطبيقات.', 'Beaucoup de savants contemporains disent qu’un écran n’est pas un mushaf : les lettres sont de la lumière, non de l’encre sur des pages ; on peut donc le toucher sans ablutions. Respecte-le malgré tout : ne laisse pas le Coran ouvert aux toilettes, et ferme-le avant d’autres applications.') },
                    { q: t('Taking a mushaf into the bathroom?', 'دخول الخلاء بالمصحف؟', 'Entrer aux toilettes avec un mushaf ?'), a: t('Not allowed unless there is fear of losing it or of theft; then it stays covered, in a pocket or a bag.', 'لا يجوز إلا لخوف ضياعه أو سرقته، فيبقى مستورًا في جيب أو حقيبة.', 'Non permis, sauf crainte de le perdre ou qu’il soit volé ; il reste alors couvert, dans une poche ou un sac.') }
                ] }
            ]
        },
        {
            id: 'recite', icon: 'graphic_eq', title: t('Manners of recitation', 'آداب التلاوة', 'Les bonnes manières de la récitation'),
            blocks: [
                { list: [
                    t('Begin with seeking refuge: aʿūdhu billāhi mina sh-shayṭāni r-rajīm (16:98), then the basmala at the start of a surah.', 'ابدأ بالاستعاذة: أعوذ بالله من الشيطان الرجيم (النحل ٩٨)، ثم البسملة في أول السورة.', 'Commence par demander refuge : aʿoûdhou billâhi mina ch-chaytâni r-rajîm (16:98), puis la basmala au début d’une sourate.'),
                    t('Recite slowly and clearly: “and recite the Quran with tartil” (73:4).', 'رتّل ولا تعجل: ﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾ (المزمل ٤).', 'Récite lentement et distinctement : « et récite le Coran avec tartil » (73:4).'),
                    t('Beautify your voice: “He is not of us who does not recite the Quran melodiously” (Bukhari 7527); he ﷺ praised Abu Musa’s voice as “a flute of the family of Dawud” (Bukhari 5048).', 'حسّن صوتك: «لَيْسَ مِنَّا مَنْ لَمْ يَتَغَنَّ بِالْقُرْآنِ» (البخاري ٧٥٢٧)، وأثنى ﷺ على صوت أبي موسى: «لَقَدْ أُوتِيتَ مِزْمَارًا مِنْ مَزَامِيرِ آلِ دَاوُدَ» (البخاري ٥٠٤٨).', 'Embellis ta voix : « N’est pas des nôtres celui qui ne psalmodie pas le Coran » (Boukhari 7527) ; il ﷺ loua la voix d’Abou Moussa, « une flûte de la famille de Dawoud » (Boukhari 5048).'),
                    t('Reflect: stop at a verse of mercy to ask, at a verse of punishment to seek refuge.', 'تدبّر: قف عند آية الرحمة فاسأل، وعند آية العذاب فاستعذ.', 'Médite : arrête-toi à un verset de miséricorde pour demander, à un verset de châtiment pour demander refuge.'),
                    t('When the Quran is recited, listen and be silent (7:204); prostrate at the verses of prostration.', 'وإذا قُرئ القرآن فاستمع وأنصت (الأعراف ٢٠٤)، واسجد عند آيات السجدة.', 'Quand le Coran est récité, écoute et tais-toi (7:204) ; prosterne-toi aux versets de prosternation.')
                ] },
                { links: [{ href: '/sujud-at-tilawa/', icon: 'south', label: t('The prostrations of recitation', 'سجود التلاوة', 'Les prosternations de la récitation') }, { href: '/at-tajwid/', icon: 'graphic_eq', label: t('Tajwid for beginners', 'التجويد للمبتدئين', 'Le tajwid pour débutants') }] }
            ]
        },
        {
            id: 'keep', icon: 'bookmark', title: t('Keeping it, and an old mushaf', 'حفظه، والمصحف القديم', 'Le garder, et un vieux mushaf'),
            blocks: [
                { list: [
                    t('Keep it in a clean, raised place; do not put it on the floor where people walk, nor other things on top of it.', 'ضعه في مكان طاهر مرتفع، ولا تضعه على الأرض حيث يُمشى، ولا تضع فوقه شيئًا.', 'Garde-le dans un endroit propre et surélevé ; ne le pose pas par terre où l’on marche, ni d’autres objets dessus.'),
                    t('Do not use its pages for anything else, nor write on them except a correction or a short note of meaning in the margin.', 'ولا تستعمل أوراقه في غيره، ولا تكتب عليها إلا تصحيحًا أو فائدة يسيرة في الهامش.', 'N’utilise pas ses pages pour autre chose, et n’écris dessus qu’une correction ou une brève note de sens dans la marge.')
                ] },
                H('When the copies were made in the time of ʿUthman, he sent a mushaf to every region, “and ordered that every other written page or copy of the Quran be burned.”',
                    'لما نُسخت المصاحف في عهد عثمان أرسل إلى كل أفق بمصحف، «وَأَمَرَ بِمَا سِوَاهُ مِنَ الْقُرْآنِ فِي كُلِّ صَحِيفَةٍ أَوْ مُصْحَفٍ أَنْ يُحْرَقَ».',
                    'Quand les copies furent faites au temps de ʿOthman, il envoya un mushaf dans chaque région, « et ordonna de brûler toute autre feuille ou copie du Coran ».',
                    t('Bukhari 4987 (Anas)', 'البخاري ٤٩٨٧ (أنس)', 'Boukhari 4987 (Anas)')),
                { tip: t('A worn-out mushaf that can no longer be read is burned completely, with respect, or buried in a clean place where no one walks. Giving a usable one to a mosque or a student is better.', 'المصحف البالي الذي لا يُنتفع به يُحرق حرقًا تامًا باحترام، أو يُدفن في مكان طاهر لا يُوطأ. وإهداء الصالح منه لمسجد أو طالب أفضل.', 'Un mushaf usé qu’on ne peut plus lire est brûlé entièrement, avec respect, ou enterré dans un endroit propre où personne ne marche. Donner un exemplaire encore utilisable à une mosquée ou à un étudiant est mieux.') }
            ]
        }
    ]
};

makeGuideApp('adabmushaf', DOC, { ar: 'آداب المصحف', en: 'Etiquette of the mushaf', fr: 'Les égards dus au mushaf' }, { saveProgress });
