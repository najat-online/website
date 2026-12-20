import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Arabic grammar through the Quran: short lessons (the word, the two sentences, the cases and their signs, idafa,
// the particles that change the case, verbs and their moods), each with Quranic examples, and a short practice.
const DOC = {
    lead: t('“We sent it down as an Arabic Quran so that you may understand” (12:2). A little grammar opens the meaning: who did what, to whom, and why the ending of a word changes.',
        '﴿إِنَّا أَنْزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَعَلَّكُمْ تَعْقِلُونَ﴾ (يوسف ٢). قليل من النحو يفتح المعنى: من فعل، وبمن، ولماذا تتغيّر أواخر الكلمات.',
        '« Nous l’avons fait descendre, un Coran arabe, afin que vous raisonniez » (12:2). Un peu de grammaire ouvre le sens : qui a fait quoi, à qui, et pourquoi la fin d’un mot change.'),
    sections: [
        {
            id: 'word', icon: 'title', title: t('1. The word', '١. الكلمة', '1. Le mot'),
            blocks: [
                { steps: [
                    { title: t('Noun (ism)', 'الاسم', 'Le nom (ism)'), text: t('A person, thing or idea: اللَّهُ، الْكِتَابُ، رَحْمَةٌ. Signs: it takes al-, tanwin, or a preposition.', 'ما دلّ على ذات أو معنى: اللَّهُ، الْكِتَابُ، رَحْمَةٌ. علامته: أل، والتنوين، وحرف الجر.', 'Une personne, chose ou idée : اللَّهُ، الْكِتَابُ، رَحْمَةٌ. Signes : il prend al-, le tanwin, ou une préposition.') },
                    { title: t('Verb (fiʿl)', 'الفعل', 'Le verbe (fiʿl)'), text: t('An action tied to a time: خَلَقَ (he created), يَعْلَمُ (he knows), اقْرَأْ (read!).', 'ما دلّ على حدث وزمن: خَلَقَ، يَعْلَمُ، اقْرَأْ.', 'Une action liée à un temps : خَلَقَ (il a créé), يَعْلَمُ (il sait), اقْرَأْ (lis !).') },
                    { title: t('Particle (harf)', 'الحرف', 'La particule (harf)'), text: t('Has meaning only with other words: فِي، مِنْ، إِنَّ، لَمْ، وَ.', 'ما لا يظهر معناه إلا مع غيره: فِي، مِنْ، إِنَّ، لَمْ، وَ.', 'N’a de sens qu’avec d’autres mots : فِي، مِنْ، إِنَّ، لَمْ، وَ.') }
                ] },
                { verse: [96, 1] },
                { p: t('In 96:1: اقْرَأْ is a verb, بِ a particle, اسْمِ a noun, رَبِّ a noun, كَ a pronoun (a noun), الَّذِي a noun, خَلَقَ a verb.', 'في العلق ١: «اقْرَأْ» فعل، و«بِ» حرف، و«اسْمِ» اسم، و«رَبِّ» اسم، و«كَ» ضمير (اسم)، و«الَّذِي» اسم، و«خَلَقَ» فعل.', 'En 96:1 : اقْرَأْ est un verbe, بِ une particule, اسْمِ un nom, رَبِّ un nom, كَ un pronom (un nom), الَّذِي un nom, خَلَقَ un verbe.') }
            ]
        },
        {
            id: 'sentence', icon: 'notes', title: t('2. The two sentences', '٢. الجملتان', '2. Les deux phrases'),
            blocks: [
                { steps: [
                    { title: t('Nominal sentence', 'الجملة الاسمية', 'La phrase nominale'), text: t('Starts with a noun: subject (mubtadaʾ) + predicate (khabar), both in the nominative. اللَّهُ الصَّمَدُ: Allah is the Eternal Refuge (112:2). There is no “is” in Arabic: it is understood.', 'تبدأ باسم: مبتدأ وخبر مرفوعان. «اللَّهُ الصَّمَدُ» (الإخلاص ٢). ولا يوجد فعل «يكون» ظاهر، بل هو مفهوم.', 'Commence par un nom : sujet (moubtadaʾ) + prédicat (khabar), tous deux au nominatif. اللَّهُ الصَّمَدُ : Allah est le Seul à être imploré (112:2). Il n’y a pas de « est » en arabe : il est sous-entendu.') },
                    { title: t('Verbal sentence', 'الجملة الفعلية', 'La phrase verbale'), text: t('Starts with a verb: verb + doer (fāʿil, nominative) + object (mafʿūl, accusative). خَلَقَ اللَّهُ السَّمَاوَاتِ: Allah created the heavens (29:44).', 'تبدأ بفعل: فعل وفاعل مرفوع ومفعول به منصوب. «خَلَقَ اللَّهُ السَّمَاوَاتِ» (العنكبوت ٤٤).', 'Commence par un verbe : verbe + agent (fāʿil, nominatif) + objet (mafʿoul, accusatif). خَلَقَ اللَّهُ السَّمَاوَاتِ : Allah a créé les cieux (29:44).') }
                ] },
                { verse: [112, 1, 4] }
            ]
        },
        {
            id: 'cases', icon: 'swap_vert', title: t('3. The three cases', '٣. الإعراب', '3. Les trois cas'),
            blocks: [
                { steps: [
                    { title: t('Nominative (rafʿ): ḍamma ـُ', 'الرفع: الضمة', 'Nominatif (rafʿ) : ḍamma ـُ'), text: t('The subject, the predicate, the doer. الْحَمْدُ لِلَّهِ (1:2): الْحَمْدُ is the subject.', 'المبتدأ والخبر والفاعل. «الْحَمْدُ لِلَّهِ» (الفاتحة ٢): «الْحَمْدُ» مبتدأ.', 'Le sujet, le prédicat, l’agent. الْحَمْدُ لِلَّهِ (1:2) : الْحَمْدُ est le sujet.') },
                    { title: t('Accusative (naṣb): fatḥa ـَ', 'النصب: الفتحة', 'Accusatif (naṣb) : fatḥa ـَ'), text: t('The object, and the noun after إِنَّ. إِيَّاكَ نَعْبُدُ (1:5): إِيَّاكَ is the object, put first for emphasis: You alone.', 'المفعول به واسم إنّ. «إِيَّاكَ نَعْبُدُ» (الفاتحة ٥): «إِيَّاكَ» مفعول به مقدّم للحصر.', 'L’objet, et le nom après إِنَّ. إِيَّاكَ نَعْبُدُ (1:5) : إِيَّاكَ est l’objet, placé en tête pour l’exclusivité : Toi seul.') },
                    { title: t('Genitive (jarr): kasra ـِ', 'الجر: الكسرة', 'Génitif (jarr) : kasra ـِ'), text: t('After a preposition, and the second noun of an idafa. بِسْمِ اللَّهِ: اسْمِ after بِ, and اللَّهِ as its idafa.', 'بعد حرف الجر، والمضاف إليه. «بِسْمِ اللَّهِ»: «اسْمِ» مجرور بالباء، و«اللَّهِ» مضاف إليه.', 'Après une préposition, et le second nom d’une idafa. بِسْمِ اللَّهِ : اسْمِ après بِ, et اللَّهِ en idafa.') }
                ] },
                { tip: t('Why it matters: in إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ (35:28) the fatḥa on اللَّهَ makes Allah the object and the ḍamma on الْعُلَمَاءُ makes the scholars the doers: it is the scholars who fear Allah. The endings carry the meaning, whatever the word order.',
                    'لماذا يهمّ: في ﴿إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ﴾ (فاطر ٢٨) فتحة «اللَّهَ» تجعله مفعولًا، وضمة «الْعُلَمَاءُ» تجعلهم فاعلين: العلماء هم الذين يخشون الله. الحركات تحمل المعنى مهما تغيّر الترتيب.',
                    'Pourquoi c’est important : dans إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ (35:28), la fatḥa sur اللَّهَ en fait l’objet et la ḍamma sur الْعُلَمَاءُ fait des savants les agents : ce sont les savants qui craignent Allah. Les terminaisons portent le sens, quel que soit l’ordre des mots.'), icon: 'lightbulb' }
            ]
        },
        {
            id: 'idafa', icon: 'link', title: t('4. Idafa: “of”', '٤. الإضافة', '4. L’idafa : « de »'),
            blocks: [
                { p: t('Two nouns side by side mean “the first of the second”. The first loses al- and tanwin; the second is genitive. رَبِّ الْعَالَمِينَ: Lord of the worlds (1:2). مَالِكِ يَوْمِ الدِّينِ: Master of the Day of Judgement, a chain of three (1:4).',
                    'اسمان متجاوران بمعنى «الأول للثاني». يُحذف من الأول أل والتنوين، ويُجرّ الثاني. «رَبِّ الْعَالَمِينَ» (الفاتحة ٢)، و«مَالِكِ يَوْمِ الدِّينِ» سلسلة من ثلاثة (الفاتحة ٤).',
                    'Deux noms côte à côte signifient « le premier du second ». Le premier perd al- et le tanwin ; le second est au génitif. رَبِّ الْعَالَمِينَ : Seigneur des mondes (1:2). مَالِكِ يَوْمِ الدِّينِ : Maître du Jour du Jugement, une chaîne de trois (1:4).') },
                { verse: [1, 1, 7] }
            ]
        },
        {
            id: 'particles', icon: 'tune', title: t('5. Particles that change endings', '٥. النواسخ والجوازم', '5. Les particules qui changent les terminaisons'),
            blocks: [
                { steps: [
                    { title: t('إِنَّ and its sisters', 'إنّ وأخواتها', 'إِنَّ et ses sœurs'), text: t('إِنَّ، أَنَّ، لَكِنَّ، كَأَنَّ، لَعَلَّ: the noun after them becomes accusative. إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ (2:173).', 'إنّ وأنّ ولكنّ وكأنّ ولعلّ تنصب الاسم وترفع الخبر: ﴿إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ﴾ (البقرة ١٧٣).', 'إِنَّ، أَنَّ، لَكِنَّ، كَأَنَّ، لَعَلَّ : le nom après elles passe à l’accusatif. إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ (2:173).') },
                    { title: t('كَانَ and its sisters', 'كان وأخواتها', 'كَانَ et ses sœurs'), text: t('The predicate becomes accusative. وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا (4:17).', 'تنصب الخبر: ﴿وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا﴾ (النساء ١٧).', 'Le prédicat passe à l’accusatif. وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا (4:17).') },
                    { title: t('لَمْ and لَا of prohibition', 'لم ولا الناهية', 'لَمْ et le لَا d’interdiction'), text: t('Put the present verb in the jussive (sukūn): لَمْ يَلِدْ وَلَمْ يُولَدْ (112:3); لَا تَحْزَنْ (9:40).', 'تجزم المضارع بالسكون: ﴿لَمْ يَلِدْ وَلَمْ يُولَدْ﴾ (الإخلاص ٣)، ﴿لَا تَحْزَنْ﴾ (التوبة ٤٠).', 'Mettent le verbe au jussif (soukoun) : لَمْ يَلِدْ وَلَمْ يُولَدْ (112:3) ; لَا تَحْزَنْ (9:40).') },
                    { title: t('لَنْ and أَنْ', 'لن وأن', 'لَنْ et أَنْ'), text: t('Put the present verb in the subjunctive (fatḥa): لَنْ تَنَالُوا الْبِرَّ (3:92).', 'تنصب المضارع: ﴿لَنْ تَنَالُوا الْبِرَّ﴾ (آل عمران ٩٢).', 'Mettent le verbe au subjonctif (fatḥa) : لَنْ تَنَالُوا الْبِرَّ (3:92).') }
                ] }
            ]
        },
        {
            id: 'practice', icon: 'quiz', title: t('Practise', 'تمرّن', 'S’exercer'),
            blocks: [
                { qa: [
                    { q: t('In وَاللَّهُ عَلِيمٌ حَكِيمٌ, what kind of sentence is it?', 'ما نوع الجملة في «وَاللَّهُ عَلِيمٌ حَكِيمٌ»؟', 'Dans وَاللَّهُ عَلِيمٌ حَكِيمٌ, quel type de phrase est-ce ?'), a: t('Nominal: اللَّهُ is the subject, عَلِيمٌ the predicate, حَكِيمٌ a second predicate; all nominative.', 'اسمية: «اللَّهُ» مبتدأ، و«عَلِيمٌ» خبر، و«حَكِيمٌ» خبر ثانٍ، وكلها مرفوعة.', 'Nominale : اللَّهُ est le sujet, عَلِيمٌ le prédicat, حَكِيمٌ un second prédicat ; tous au nominatif.') },
                    { q: t('Why is it اللَّهَ (fatḥa) in إِنَّ اللَّهَ مَعَ الصَّابِرِينَ (2:153)?', 'لماذا «اللَّهَ» بالفتح في ﴿إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾ (البقرة ١٥٣)؟', 'Pourquoi اللَّهَ (fatḥa) dans إِنَّ اللَّهَ مَعَ الصَّابِرِينَ (2:153) ?'), a: t('It is the noun of إِنَّ, which makes it accusative.', 'لأنه اسم إنّ، وإنّ تنصب اسمها.', 'C’est le nom de إِنَّ, qui le met à l’accusatif.') },
                    { q: t('In يَوْمِ الدِّينِ, why does يَوْمِ have a kasra?', 'لماذا «يَوْمِ» مكسورة في «يَوْمِ الدِّينِ»؟', 'Dans يَوْمِ الدِّينِ, pourquoi يَوْمِ a-t-il une kasra ?'), a: t('It is itself the second noun of the idafa مَالِكِ يَوْمِ, so it is genitive, and it is also the first noun of يَوْمِ الدِّينِ.', 'لأنه مضاف إليه لـ«مَالِكِ» فهو مجرور، وهو في الوقت نفسه مضاف إلى «الدِّينِ».', 'Il est lui-même le second nom de l’idafa مَالِكِ يَوْمِ, donc au génitif, et aussi le premier nom de يَوْمِ الدِّينِ.') }
                ] },
                { links: [
                    { href: '/maani-kalimat-al-quran/', icon: 'translate', label: t('Word meanings', 'معاني الكلمات', 'Sens des mots') },
                    { href: '/al-quran-al-karim/', icon: 'menu_book', label: t('The Quran', 'القرآن الكريم', 'Le Coran') }, { href: '/taallum-qiraat-al-arabiyya/', icon: 'school', label: t('Learn to read Arabic', 'تعلم قراءة العربية', 'Apprendre à lire l’arabe') }] }
            ]
        }
    ]
};

makeGuideApp('nahw', DOC, { ar: 'النحو القرآني', en: 'Arabic grammar for the Quran', fr: 'Grammaire arabe du Coran' }, { saveProgress });
