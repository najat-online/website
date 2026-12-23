import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Hadith science basics: the isnad and the matn, the grades (sahih, hasan, daʿif, mawduʿ), mutawatir and ahad,
// how the hadith was written and compiled, and the main books. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Allah promised to preserve His reminder (15:9), and the scholars of hadith spent their lives making sure that what is said in the Prophet’s ﷺ name truly comes from him. Here are the words and the ideas you will meet.',
        'تكفّل الله بحفظ الذكر (الحجر ٩)، وأفنى علماء الحديث أعمارهم ليتثبّتوا أن ما يُنسب إلى النبي ﷺ قاله حقًا. هذه أهم الألفاظ والمعاني التي ستلقاها.',
        'Allah a promis de préserver Son rappel (15:9), et les savants du hadith ont consacré leur vie à s’assurer que ce qui est dit au nom du Prophète ﷺ vient vraiment de lui. Voici les mots et les idées que tu rencontreras.'),
    sections: [
        {
            id: 'parts', icon: 'fact_check', title: t('A chain and a text', 'سند ومتن', 'Une chaîne et un texte'),
            blocks: [
                { cards: [
                    { icon: 'link', title: t('The isnad (chain)', 'الإسناد', 'L’isnad (la chaîne)'), text: t('The names of those who passed it on, one from another, back to the Prophet ﷺ: “al-Bukhari, from al-Humaydi, from Sufyan… from ʿUmar”.', 'أسماء الرواة الذين نقلوه واحدًا عن واحد إلى النبي ﷺ: «البخاري عن الحميدي عن سفيان… عن عمر».', 'Les noms de ceux qui l’ont transmis, l’un de l’autre, jusqu’au Prophète ﷺ : « al-Boukhari, d’al-Houmaydi, de Soufyan… de ʿOmar ».') },
                    { icon: 'format_quote', title: t('The matn (text)', 'المتن', 'Le matn (le texte)'), text: t('What was said or done: “Actions are only by intentions…”', 'ما قيل أو فُعل: «إنما الأعمال بالنيات…».', 'Ce qui a été dit ou fait : « Les actes ne valent que par les intentions… »') }
                ] },
                { p: t('ʿAbdullah ibn al-Mubarak said: “The isnad is part of the religion; were it not for the isnad, anyone would say whatever he wished” (quoted by Muslim in the introduction to his Sahih). No other nation kept the chain of every word of its prophet this way.',
                    'قال عبد الله بن المبارك: «الإسناد من الدين، ولولا الإسناد لقال من شاء ما شاء» (رواه مسلم في مقدمة صحيحه). ولم تحفظ أمة أخرى سند كل كلمة من كلام نبيها بهذا الشكل.',
                    'ʿAbdallah ibn al-Moubarak a dit : « L’isnad fait partie de la religion ; sans l’isnad, chacun dirait ce qu’il veut » (cité par Mouslim dans l’introduction de son Sahih). Aucune autre communauté n’a gardé ainsi la chaîne de chaque parole de son prophète.') }
            ]
        },
        {
            id: 'grades', icon: 'bar_chart', title: t('The grades', 'درجات الحديث', 'Les degrés'),
            blocks: [
                { steps: [
                    { title: t('Sahih (sound)', 'الصحيح', 'Sahih (authentique)'), text: t('Five conditions: an unbroken chain, every narrator upright in religion, every narrator precise in memory, no contradiction of stronger narrators (shudhudh), and no hidden defect (ʿilla).', 'خمسة شروط: اتصال السند، وعدالة الرواة، وتمام ضبطهم، وعدم الشذوذ، وعدم العلة.', 'Cinq conditions : une chaîne continue, chaque transmetteur intègre, chaque transmetteur précis de mémoire, pas de contradiction avec plus fiable (chudhoudh), pas de défaut caché (ʿilla).') },
                    { title: t('Hasan (good)', 'الحسن', 'Hasan (bon)'), text: t('Like the sahih, but a narrator’s memory is a little less precise. It is accepted and acted upon.', 'كالصحيح لكن خفّ ضبط أحد رواته. وهو مقبول يُعمل به.', 'Comme le sahih, mais la mémoire d’un transmetteur est un peu moins précise. Il est accepté et appliqué.') },
                    { title: t('Daʿif (weak)', 'الضعيف', 'Daʿif (faible)'), text: t('One of the conditions is missing: a gap in the chain, a narrator unknown or poor in memory. It is not used to establish a ruling or a belief.', 'فَقَد شرطًا من شروط القبول: انقطاع في السند، أو راوٍ مجهول أو سيئ الحفظ. ولا تثبت به الأحكام ولا العقائد.', 'Une condition manque : une rupture dans la chaîne, un transmetteur inconnu ou à la mémoire faible. Il ne sert pas à établir un jugement ni une croyance.') },
                    { title: t('Mawduʿ (fabricated)', 'الموضوع', 'Mawdouʿ (inventé)'), text: t('A lie attributed to the Prophet ﷺ. It may not be narrated except to warn against it.', 'كذب مختلق على النبي ﷺ، ولا تجوز روايته إلا لبيان وضعه.', 'Un mensonge attribué au Prophète ﷺ. On ne peut le rapporter que pour en avertir.') }
                ] },
                { cards: [
                    { icon: 'groups', title: t('Mutawatir', 'المتواتر', 'Moutawatir'), text: t('Narrated by so many at every level that they could not have agreed on a lie, like “whoever lies about me deliberately…”. It gives certainty.', 'رواه جمع كثير في كل طبقة يستحيل تواطؤهم على الكذب، مثل «من كذب علي متعمدًا…». ويفيد اليقين.', 'Rapporté par tant de gens à chaque niveau qu’ils n’auraient pu s’entendre sur un mensonge, comme « quiconque ment sur moi délibérément… ». Il donne la certitude.') },
                    { icon: 'person', title: t('Ahad', 'الآحاد', 'Ahad'), text: t('Fewer narrators: most hadiths. When sahih, it is binding in belief and practice for the great majority of scholars.', 'ما قلّ رواته، وهو أكثر الأحاديث. وإذا صحّ وجب العمل به عند جماهير العلماء في العقائد والأحكام.', 'Moins de transmetteurs : la plupart des hadiths. Quand il est sahih, il oblige en croyance et en pratique selon la grande majorité des savants.') }
                ] }
            ]
        },
        {
            id: 'history', icon: 'history_edu', title: t('How it was kept', 'كيف حُفظ', 'Comment il a été gardé'),
            blocks: [
                H('ʿAbdullah ibn ʿAmr used to write everything he heard; some told him not to. He asked the Prophet ﷺ, who pointed to his mouth and said: “Write, for by the One in whose hand is my soul, nothing comes out of it but the truth.”',
                    'كان عبد الله بن عمرو يكتب كل شيء يسمعه، فنهاه بعضهم، فسأل النبي ﷺ فأومأ بإصبعه إلى فيه وقال: «اكْتُبْ، فَوَالَّذِي نَفْسِي بِيَدِهِ مَا يَخْرُجُ مِنْهُ إِلَّا حَقٌّ».',
                    'ʿAbdallah ibn ʿAmr écrivait tout ce qu’il entendait ; certains le lui reprochèrent. Il interrogea le Prophète ﷺ, qui montra sa bouche et dit : « Écris, car par Celui qui tient mon âme en Sa main, il n’en sort que la vérité. »',
                    t('Abu Dawud 3646; see Bukhari 113', 'أبو داود ٣٦٤٦، وانظر البخاري ١١٣', 'Abou Daoud 3646 ; voir Boukhari 113')),
                { steps: [
                    { title: t('The Companions', 'عهد الصحابة', 'Les Compagnons'), text: t('Memorised, written by some, and passed on with great care; Abu Hurayra, ʿAʾisha, Ibn ʿUmar, Anas and Ibn ʿAbbas narrated the most.', 'حُفظ في الصدور وكتبه بعضهم ونُقل بتحرٍّ شديد، وأكثرهم رواية أبو هريرة وعائشة وابن عمر وأنس وابن عباس.', 'Mémorisé, écrit par certains, transmis avec grand soin ; Abou Hourayra, ʿAʾicha, Ibn ʿOmar, Anas et Ibn ʿAbbas en ont rapporté le plus.') },
                    { title: t('The official writing', 'التدوين الرسمي', 'L’écriture officielle'), text: t('Around the year 100 AH, the caliph ʿUmar ibn ʿAbd al-ʿAziz ordered the hadith collected and written; az-Zuhri was among the first to do it.', 'نحو سنة ١٠٠هـ أمر الخليفة عمر بن عبد العزيز بجمع الحديث وتدوينه، وكان الزهري من أوائل من فعل.', 'Vers l’an 100 H, le calife ʿOmar ibn ʿAbd al-ʿAziz ordonna de rassembler et d’écrire le hadith ; az-Zouhri fut parmi les premiers à le faire.') },
                    { title: t('The great books', 'المصنفات الكبرى', 'Les grands recueils'), text: t('Malik’s Muwatta, then in the 3rd century the Musnad of Ahmad and the six books.', 'موطأ مالك، ثم في القرن الثالث مسند أحمد والكتب الستة.', 'Le Mouwatta de Malik, puis au IIIe siècle le Mousnad d’Ahmad et les six livres.') }
                ] }
            ]
        },
        {
            id: 'books', icon: 'library_books', title: t('The six books', 'الكتب الستة', 'Les six livres'),
            blocks: [
                { list: [
                    t('Sahih al-Bukhari (d. 256): the most authentic book after the Quran.', 'صحيح البخاري (ت ٢٥٦): أصح كتاب بعد القرآن.', 'Sahih al-Boukhari (m. 256) : le livre le plus authentique après le Coran.'),
                    t('Sahih Muslim (d. 261): next to it, with the narrations of each hadith gathered in one place.', 'صحيح مسلم (ت ٢٦١): يليه، ويجمع طرق الحديث في موضع واحد.', 'Sahih Mouslim (m. 261) : juste après, avec les versions de chaque hadith réunies en un endroit.'),
                    t('The four Sunan, of Abu Dawud, at-Tirmidhi, an-Nasaʾi and Ibn Majah: they contain sahih, hasan and daʿif; at-Tirmidhi often gives the grade himself.', 'السنن الأربع: أبو داود والترمذي والنسائي وابن ماجه، وفيها الصحيح والحسن والضعيف، والترمذي كثيرًا ما يذكر الحكم بنفسه.', 'Les quatre Sounan, d’Abou Daoud, at-Tirmidhi, an-Nasaʾi et Ibn Maja : on y trouve du sahih, du hasan et du daʿif ; at-Tirmidhi donne souvent lui-même le jugement.')
                ] },
                { tip: t('“Agreed upon” (muttafaq ʿalayh) means narrated by both al-Bukhari and Muslim: the highest degree of authenticity.', '«متفق عليه» أي رواه البخاري ومسلم: وهو أعلى درجات الصحة.', '« Mouttafaq ʿalayh » signifie rapporté par al-Boukhari et Mouslim : le plus haut degré d’authenticité.') },
                { links: [{ href: '/al-hadith-an-nabawi/', icon: 'history_edu', label: t('Hadith', 'الحديث النبوي', 'Hadith') }, { href: '/ahadith-la-tasihh/', icon: 'gpp_bad', label: t('Hadiths that are not authentic', 'أحاديث لا تصح', 'Hadiths non authentiques') }, { href: '/al-arbain-an-nawawiyya/', icon: 'school', label: t('Memorise the Forty', 'احفظ الأربعين', 'Mémoriser les Quarante') }] }
            ]
        }
    ]
};

makeGuideApp('mustalah', DOC, { ar: 'مبادئ علم الحديث', en: 'Hadith science basics', fr: 'Les bases de la science du hadith' }, { saveProgress });
