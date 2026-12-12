import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Tajwid for beginners (the reading of Hafs ʿan ʿAsim): why, the nun sakina and tanwin, the mim sakina, the
// ghunna, qalqala, the madd, and stopping. Each rule with its letters and a short example from the Quran.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const R = (en, ar, fr, ten, tar, tfr) => ({ title: t(en, ar, fr), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('Tajwid is giving each letter its due: where it comes from, how long it lasts, how it meets the next. A few rules, learned with a teacher, make your recitation beautiful.',
        'التجويد إعطاء كل حرف حقّه: مخرجه وصفته ومدّه وكيف يلتقي بما بعده. قواعد قليلة، تُتلقّى من معلّم، تجمّل تلاوتك.',
        'Le tajwid, c’est donner à chaque lettre son dû : son point d’articulation, sa durée, sa rencontre avec la suivante. Quelques règles, apprises avec un enseignant, embellissent ta récitation.'),
    sections: [
        {
            id: 'why', icon: 'favorite', title: t('Why learn it', 'لماذا نتعلّمه؟', 'Pourquoi l’apprendre'),
            blocks: [
                { verse: [73, 4, 4] },
                H('“The one skilled in the Quran is with the noble, righteous scribes; and the one who recites it and stumbles over it, finding it hard, has two rewards.”',
                    '«الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ، وَالَّذِي يَقْرَأُ الْقُرْآنَ وَيَتَتَعْتَعُ فِيهِ وَهُوَ عَلَيْهِ شَاقٌّ لَهُ أَجْرَانِ».',
                    '« Celui qui excelle dans le Coran est avec les nobles scribes vertueux ; et celui qui le récite en butant, avec difficulté, a deux récompenses. »',
                    t('Muslim 798', 'مسلم ٧٩٨', 'Mouslim 798')),
                { p: t('“Beautify the Quran with your voices” (Abu Dawud 1468, graded sahih). Anas described his recitation: he lengthened the long vowels (Bukhari 5046).', '«زَيِّنُوا الْقُرْآنَ بِأَصْوَاتِكُمْ» (أبو داود ١٤٦٨، وصححه). ووصف أنس قراءته ﷺ فقال: كانت مدًّا (البخاري ٥٠٤٦).', '« Embellissez le Coran de vos voix » (Abou Daoud 1468, jugé authentique). Anas décrivit sa récitation : il allongeait les voyelles longues (Boukhari 5046).') },
                { tip: t('Tajwid is learned by the ear: recite to a teacher, and listen to a reciter while following the text.', 'التجويد يؤخذ بالسماع: اقرأ على معلّم، واستمع إلى قارئ وأنت تتابع المصحف.', 'Le tajwid s’apprend à l’oreille : récite à un enseignant, et écoute un récitant en suivant le texte.') }
            ]
        },
        {
            id: 'nun', icon: 'looks_one', title: t('Nun sakina and tanwin', 'النون الساكنة والتنوين', 'Le noun sakin et le tanwin'),
            blocks: [
                { p: t('A nun without a vowel (نْ) or a tanwin (ـً ـٍ ـٌ) has four rules, by the letter after it:', 'للنون الساكنة والتنوين أربعة أحكام بحسب الحرف الذي بعدها:', 'Un noun sans voyelle (نْ) ou un tanwin (ـً ـٍ ـٌ) suit quatre règles, selon la lettre qui suit :') },
                { steps: [
                    R('Izhar: clear', 'الإظهار', 'Izhar : clair', 'Before the six throat letters ء ه ع ح غ خ, the nun is said clearly: «مَنْ آمَنَ», «مِنْ خَوْفٍ».', 'قبل حروف الحلق الستة: ء ه ع ح غ خ، تُنطق النون واضحة: «مَنْ آمَنَ»، «مِنْ خَوْفٍ».', 'Devant les six lettres de gorge ء ه ع ح غ خ, le noun se prononce clairement : «مَنْ آمَنَ», «مِنْ خَوْفٍ».'),
                    R('Idgham: merged', 'الإدغام', 'Idgham : fusion', 'Before the letters of «يرملون» (ي ر م ل و ن), the nun merges into the next letter; with a nasal sound before ي ن م و: «مَنْ يَقُولُ», and without it before ل ر: «مِنْ رَبِّهِمْ». Inside one word, it stays clear: «الدُّنْيَا».', 'قبل حروف «يرملون»: تدغم النون في ما بعدها؛ بغنّة مع «ينمو»: «مَنْ يَقُولُ»، وبلا غنّة مع اللام والراء: «مِنْ رَبِّهِمْ». وفي كلمة واحدة تُظهر: «الدُّنْيَا».', 'Devant les lettres de «يرملون» (ي ر م ل و ن), le noun se fond dans la suivante ; avec nasalisation devant ي ن م و : «مَنْ يَقُولُ», sans elle devant ل ر : «مِنْ رَبِّهِمْ». Dans un même mot, il reste clair : «الدُّنْيَا».'),
                    R('Iqlab: turned', 'الإقلاب', 'Iqlab : transformation', 'Before ب, the nun becomes a hidden mim with a nasal sound: «مِنْ بَعْدِ» is said «مِمْ بَعْدِ».', 'قبل الباء تُقلب النون ميمًا مخفاة بغنّة: «مِنْ بَعْدِ» تُقرأ «مِمْ بَعْدِ».', 'Devant ب, le noun devient un mim caché nasalisé : «مِنْ بَعْدِ» se dit «مِمْ بَعْدِ».'),
                    R('Ikhfaʾ: hidden', 'الإخفاء', 'Ikhfa : dissimulation', 'Before the fifteen other letters, the nun is half-said, through the nose, ready for the next letter: «مِنْ قَبْلِ», «أَنْتُمْ».', 'قبل الحروف الخمسة عشر الباقية تُخفى النون بغنّة، مهيّأةً للحرف التالي: «مِنْ قَبْلِ»، «أَنْتُمْ».', 'Devant les quinze autres lettres, le noun est à demi prononcé, par le nez, préparant la lettre suivante : «مِنْ قَبْلِ», «أَنْتُمْ».')
                ] }
            ]
        },
        {
            id: 'mim', icon: 'looks_two', title: t('Mim sakina and ghunna', 'الميم الساكنة والغنّة', 'Le mim sakin et la ghounna'),
            blocks: [
                { list: [
                    t('Before ب: hidden with a nasal sound (ikhfaʾ shafawi): «تَرْمِيهِمْ بِحِجَارَةٍ».', 'قبل الباء: إخفاء شفوي بغنّة: «تَرْمِيهِمْ بِحِجَارَةٍ».', 'Devant ب : caché, nasalisé (ikhfa chafawi) : «تَرْمِيهِمْ بِحِجَارَةٍ».'),
                    t('Before م: merged with a nasal sound: «لَهُمْ مَا».', 'قبل الميم: إدغام بغنّة: «لَهُمْ مَا».', 'Devant م : fusionné, nasalisé : «لَهُمْ مَا».'),
                    t('Before every other letter: clear, especially before و and ف: «عَلَيْهِمْ وَلَا».', 'قبل سائر الحروف: إظهار، ولا سيما قبل الواو والفاء: «عَلَيْهِمْ وَلَا».', 'Devant toute autre lettre : clair, surtout devant و et ف : «عَلَيْهِمْ وَلَا».'),
                    t('A nun or mim with shadda (نّ مّ) always has a full nasal sound of two counts: «إِنَّ», «ثُمَّ».', 'والنون والميم المشدّدتان فيهما غنّة كاملة بمقدار حركتين: «إِنَّ»، «ثُمَّ».', 'Un noun ou mim avec chadda (نّ مّ) a toujours une nasalisation pleine de deux temps : «إِنَّ», «ثُمَّ».')
                ] }
            ]
        },
        {
            id: 'qalqala', icon: 'graphic_eq', title: t('Qalqala', 'القلقلة', 'La qalqala'),
            blocks: [
                { p: t('The five letters of «قُطْبُ جَدٍّ» (ق ط ب ج د), when without a vowel, get a slight echo: «يَخْلُقْ», «أَحَدْ». It is stronger when you stop on them at the end of a verse: «الْفَلَقْ».', 'حروف «قُطْبُ جَدٍّ» الخمسة (ق ط ب ج د) إذا سكنت تُقلقل: «يَخْلُقْ»، «أَحَدْ». وتكون أقوى عند الوقف عليها آخر الآية: «الْفَلَقْ».', 'Les cinq lettres de «قُطْبُ جَدٍّ» (ق ط ب ج د), sans voyelle, reçoivent un léger écho : «يَخْلُقْ», «أَحَدْ». Il est plus fort quand on s’y arrête en fin de verset : «الْفَلَقْ».') }
            ]
        },
        {
            id: 'madd', icon: 'straighten', title: t('The madd: lengthening', 'المدّ', 'Le madd : l’allongement'),
            blocks: [
                { steps: [
                    R('Natural madd: 2 counts', 'المدّ الطبيعي: حركتان', 'Madd naturel : 2 temps', 'ا after a fatha, و after a damma, ي after a kasra, with no hamza or sukun after: «قَالَ», «يَقُولُ», «قِيلَ».', 'ألف بعد فتح، وواو بعد ضم، وياء بعد كسر، ليس بعدها همز ولا سكون: «قَالَ»، «يَقُولُ»، «قِيلَ».', 'ا après une fatha, و après une damma, ي après une kasra, sans hamza ni soukoun après : «قَالَ», «يَقُولُ», «قِيلَ».'),
                    R('Connected madd: 4–5 counts, obligatory', 'المدّ المتّصل: ٤–٥ حركات، واجب', 'Madd lié : 4–5 temps, obligatoire', 'A madd letter followed by a hamza in the same word: «جَاءَ», «السَّمَاءِ».', 'حرف مدّ بعده همزة في كلمة واحدة: «جَاءَ»، «السَّمَاءِ».', 'Une lettre de madd suivie d’une hamza dans le même mot : «جَاءَ», «السَّمَاءِ».'),
                    R('Separated madd: 4–5 counts, allowed', 'المدّ المنفصل: ٤–٥ حركات، جائز', 'Madd séparé : 4–5 temps, permis', 'A madd letter at the end of a word, and a hamza at the start of the next: «يَا أَيُّهَا», «إِنَّا أَعْطَيْنَاكَ».', 'حرف مدّ آخر الكلمة وهمزة أول التي بعدها: «يَا أَيُّهَا»، «إِنَّا أَعْطَيْنَاكَ».', 'Une lettre de madd en fin de mot, et une hamza au début du suivant : «يَا أَيُّهَا», «إِنَّا أَعْطَيْنَاكَ».'),
                    R('Necessary madd: 6 counts', 'المدّ اللازم: ٦ حركات', 'Madd nécessaire : 6 temps', 'A madd letter followed by a permanent sukun or shadda: «الضَّالِّينَ», «الْحَاقَّةُ», and the opening letters «الم».', 'حرف مدّ بعده سكون أصلي أو شدّة: «الضَّالِّينَ»، «الْحَاقَّةُ»، وفي الحروف المقطّعة «الم».', 'Une lettre de madd suivie d’un soukoun permanent ou d’une chadda : «الضَّالِّينَ», «الْحَاقَّةُ», et les lettres «الم».'),
                    R('Madd when stopping: 2, 4 or 6 counts', 'المدّ العارض للسكون: ٢ أو ٤ أو ٦', 'Madd à l’arrêt : 2, 4 ou 6 temps', 'When you stop on a word ending in a madd then a letter: «الْعَالَمِينْ», «نَسْتَعِينْ».', 'عند الوقف على كلمة فيها مدّ قبل الحرف الأخير: «الْعَالَمِينْ»، «نَسْتَعِينْ».', 'Quand on s’arrête sur un mot finissant par un madd puis une lettre : «الْعَالَمِينْ», «نَسْتَعِينْ».')
                ] }
            ]
        },
        {
            id: 'stop', icon: 'pause', title: t('Stopping', 'الوقف', 'L’arrêt'),
            blocks: [
                { list: [
                    t('Stop on a sukun: «الرَّحِيمْ»; a tanwin with fatha becomes a long a: «عَلِيمًا» → «عَلِيمَا».', 'تقف بالسكون: «الرَّحِيمْ»، وتنوين الفتح يُبدل ألفًا: «عَلِيمًا» ← «عَلِيمَا».', 'On s’arrête sur un soukoun : «الرَّحِيمْ» ; un tanwin en fatha devient un a long : «عَلِيمًا» → «عَلِيمَا».'),
                    t('ة at the end becomes a soft ه: «رَحْمَةٌ» → «رَحْمَهْ».', 'والتاء المربوطة تُقرأ هاءً ساكنة: «رَحْمَةٌ» ← «رَحْمَهْ».', 'ة finale devient un ه doux : «رَحْمَةٌ» → «رَحْمَهْ».'),
                    t('The signs: مـ obligatory stop, لا do not stop, ج stopping allowed, صلى continuing better, قلى stopping better, ∴ ∴ stop at one of the two.', 'العلامات: مـ وقف لازم، لا لا تقف، ج جائز، صلى الوصل أولى، قلى الوقف أولى، ∴ ∴ تعانق: قف على إحداهما.', 'Les signes : مـ arrêt obligatoire, لا ne pas s’arrêter, ج arrêt permis, صلى continuer est mieux, قلى s’arrêter est mieux, ∴ ∴ s’arrêter à l’un des deux.')
                ] },
                { links: [
                    { href: '/al-muqri/', icon: 'record_voice_over', label: t('Muqri', 'المقرئ', 'Muqri') },
                    { href: '/taallum-qiraat-al-arabiyya/', icon: 'abc', label: t('Learn to read Arabic', 'تعلّم القراءة', 'Apprendre à lire l’arabe') }
                ] }
            ]
        }
    ]
};

makeGuideApp('tajwid', DOC, { ar: 'التجويد للمبتدئين', en: 'Tajwid for beginners', fr: 'Le tajwid pour débutants' }, { saveProgress });
