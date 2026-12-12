import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Debt and loans: the gravity of debt, the intention to repay, writing it down, the lender's reward for respite,
// the duʿas against debt, and a checklist. Interest has its own app (/khatar-ar-riba/). Hadith numbers checked
// in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('A loan given is a kindness, and a debt owed is a trust that follows you even after death. Borrow only in need, write it down, and repay as soon as you can.',
        'القرض الحسن إحسان، والدَّين أمانة تلاحقك حتى بعد الموت. فلا تستدن إلا لحاجة، واكتبه، وعجّل بالسداد.',
        'Un prêt accordé est une bonté, et une dette est un dépôt qui te suit même après la mort. N’emprunte que par besoin, écris-le, et rembourse dès que tu peux.'),
    sections: [
        {
            id: 'grave', icon: 'warning', title: t('Its gravity', 'خطر الدين', 'Sa gravité'),
            blocks: [
                H('“The martyr is forgiven everything except debt.”',
                    '«يُغْفَرُ لِلشَّهِيدِ كُلُّ ذَنْبٍ إِلَّا الدَّيْنَ».',
                    '« Tout est pardonné au martyr, sauf la dette. »',
                    t('Muslim 1886', 'مسلم ١٨٨٦', 'Mouslim 1886')),
                { p: t('A dead man in debt was brought to the Prophet ﷺ, and he would not pray over him until someone took on his debt; later, when Allah gave him wealth, he paid the debts of the dead himself (Bukhari 2298).', 'كان يؤتى النبي ﷺ بالميت عليه الدين فلا يصلّي عليه حتى يتحمّل دينه أحد، فلما فتح الله عليه كان يقضي دين من مات (البخاري ٢٢٩٨).', 'On amenait au Prophète ﷺ un mort endetté, et il ne priait pas sur lui jusqu’à ce que quelqu’un prenne sa dette ; plus tard, quand Allah l’enrichit, il payait lui-même les dettes des défunts (Boukhari 2298).') }
            ]
        },
        {
            id: 'borrower', icon: 'person', title: t('The borrower', 'المدين', 'L’emprunteur'),
            blocks: [
                H('“Whoever takes people’s wealth intending to repay it, Allah will repay it for him; and whoever takes it intending to waste it, Allah will ruin him.”',
                    '«مَنْ أَخَذَ أَمْوَالَ النَّاسِ يُرِيدُ أَدَاءَهَا أَدَّى اللَّهُ عَنْهُ، وَمَنْ أَخَذَ يُرِيدُ إِتْلَافَهَا أَتْلَفَهُ اللَّهُ».',
                    '« Celui qui prend les biens des gens avec l’intention de les rendre, Allah les rendra pour lui ; et celui qui les prend pour les dilapider, Allah le ruinera. »',
                    t('Bukhari 2387', 'البخاري ٢٣٨٧', 'Boukhari 2387')),
                { list: [
                    t('“A rich man’s delay is injustice” (Bukhari 2400): pay on time if you can.', '«مَطْلُ الْغَنِيِّ ظُلْمٌ» (البخاري ٢٤٠٠): سدّد في الموعد إن قدرت.', '« Le retard du riche est une injustice » (Boukhari 2400) : paie à temps si tu peux.'),
                    t('“The best of you are the best at repaying” (Bukhari 2393): repay with thanks, even a little more without condition.', '«إِنَّ خِيَارَكُمْ أَحْسَنُكُمْ قَضَاءً» (البخاري ٢٣٩٣): سدّد بشكر، ولو بزيادة من غير شرط.', '« Les meilleurs d’entre vous sont ceux qui remboursent le mieux » (Boukhari 2393) : rembourse avec gratitude, même un peu plus sans condition.'),
                    t('Do not borrow for luxuries, and never with interest.', 'لا تستدن للكماليات، ولا بالربا أبدًا.', 'N’emprunte pas pour le superflu, et jamais avec intérêt.')
                ] }
            ]
        },
        {
            id: 'write', icon: 'edit_note', title: t('Write it down', 'اكتبوه', 'Mettez-le par écrit'),
            blocks: [
                { verse: [2, 282, 282] },
                { p: t('The longest verse in the Quran is about debt: write the amount and the date, with witnesses. It protects friendships as much as money.', 'أطول آية في القرآن في الدَّين: اكتب المبلغ والأجل، وأشهد. فذلك يحفظ المودّة كما يحفظ المال.', 'Le plus long verset du Coran porte sur la dette : écris le montant et l’échéance, avec des témoins. Cela protège l’amitié autant que l’argent.') },
                { links: [{ href: '/atwal-aya-fil-quran/', icon: 'straighten', label: t('The longest verse', 'أطول آية في القرآن', 'Le plus long verset') }] }
            ]
        },
        {
            id: 'lender', icon: 'volunteer_activism', title: t('The lender', 'الدائن', 'Le prêteur'),
            blocks: [
                { verse: [2, 280, 280] },
                H('“Whoever would like Allah to save him from the distress of the Day of Resurrection, let him give respite to one in difficulty or let him off.”',
                    '«مَنْ سَرَّهُ أَنْ يُنْجِيَهُ اللَّهُ مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ فَلْيُنَفِّسْ عَنْ مُعْسِرٍ، أَوْ يَضَعْ عَنْهُ».',
                    '« Celui qui aimerait qu’Allah le sauve des angoisses du Jour de la Résurrection, qu’il accorde un délai à celui qui est en difficulté, ou lui remette sa dette. »',
                    t('Muslim 1563', 'مسلم ١٥٦٣', 'Mouslim 1563')),
                { links: [{ href: '/khatar-ar-riba/', icon: 'money_off', label: t('The danger of riba', 'خطر الربا', 'Le danger de l’usure') }] }
            ]
        },
        {
            id: 'dua', icon: 'front_hand', title: t('Duʿas against debt', 'أدعية قضاء الدين', 'Invocations contre la dette'),
            blocks: [
                H('He ﷺ would say: “O Allah, I seek refuge in You from worry and grief, from incapacity and laziness, from cowardice and miserliness, and from the burden of debt and being overpowered by men.”',
                    'كان ﷺ يقول: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ».',
                    'Il ﷺ disait : « Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l’incapacité et la paresse, la lâcheté et l’avarice, le poids de la dette et la domination des hommes. »',
                    t('Bukhari 6369', 'البخاري ٦٣٦٩', 'Boukhari 6369')),
                { p: t('And to one burdened by a contract he could not pay, ʿAli taught: «اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ», “even if you had a debt like a mountain, Allah would pay it for you” (al-Tirmidhi 3563, graded hasan).', 'وعلّم علي رضي الله عنه مكاتبًا عجز عن السداد: «اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ»، «لَوْ كَانَ عَلَيْكَ مِثْلُ جَبَلٍ دَيْنًا أَدَّاهُ اللَّهُ عَنْكَ» (الترمذي ٣٥٦٣، وحسّنه).', 'Et à un homme accablé par un contrat qu’il ne pouvait payer, ʿAli enseigna : «اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ», « même si tu avais une dette comme une montagne, Allah la paierait pour toi » (at-Tirmidhi 3563, jugé hasan).') },
                { check: { id: 'qard.plan', items: [
                    { text: t('All my debts listed, with amounts and dates', 'كتبت ديوني كلها بمبالغها ومواعيدها', 'Toutes mes dettes listées, avec montants et dates') },
                    { text: t('A monthly amount set aside to repay', 'خصّصت مبلغًا شهريًّا للسداد', 'Un montant mensuel réservé au remboursement') },
                    { text: t('Talked to my creditor if I cannot pay on time', 'كلّمت دائني إن عجزت عن الموعد', 'Parlé à mon créancier si je ne peux pas payer à temps') },
                    { text: t('The duʿas morning and evening', 'الدعاءان صباحًا ومساءً', 'Les deux invocations matin et soir') },
                    { text: t('My debts written in my will', 'ديوني مكتوبة في وصيتي', 'Mes dettes inscrites dans mon testament') }
                ] } },
                { links: [{ href: '/al-wasiyya/', icon: 'edit_note', label: t('The Islamic will', 'الوصية الشرعية', 'Le testament islamique') }] }
            ]
        }
    ]
};

makeGuideApp('qard', DOC, { ar: 'الدَّين والقرض', en: 'Debt and loans', fr: 'Dettes et prêts' }, { saveProgress });
