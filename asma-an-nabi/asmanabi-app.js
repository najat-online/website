import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The names of the Prophet ﷺ: those he gave himself in the authentic hadith, and the descriptions Allah gave him
// in the Quran. Every name here has its proof; the long lists that circulate mix names with mere descriptions.
const DOC = {
    lead: t('The names the Prophet ﷺ gave himself, and how Allah describes him in the Quran — each with its proof.',
        'الأسماء التي سمّى بها النبي ﷺ نفسه، وما وصفه الله به في القرآن — كلٌّ بدليله.',
        'Les noms que le Prophète ﷺ s’est donnés, et comment Allah le décrit dans le Coran — chacun avec sa preuve.'),
    sections: [
        {
            id: 'five', icon: 'badge', title: t('His names, in his own words', 'أسماؤه بلسانه ﷺ', 'Ses noms, de sa bouche'),
            blocks: [
                { hadith: { text: t('“I have five names: I am Muhammad and Ahmad; I am al-Mahi, through whom Allah erases disbelief; I am al-Hashir, at whose feet people will be gathered; and I am al-ʿAqib.”',
                    '«لِي خَمْسَةُ أَسْمَاءٍ: أَنَا مُحَمَّدٌ، وَأَحْمَدُ، وَأَنَا الْمَاحِي الَّذِي يَمْحُو اللَّهُ بِيَ الْكُفْرَ، وَأَنَا الْحَاشِرُ الَّذِي يُحْشَرُ النَّاسُ عَلَى قَدَمِي، وَأَنَا الْعَاقِبُ»',
                    '« J’ai cinq noms : je suis Muhammad et Ahmad ; je suis al-Mahi, par qui Allah efface la mécréance ; je suis al-Hachir, aux pieds de qui les gens seront rassemblés ; et je suis al-ʿAqib. »'),
                    ref: t('Bukhari 3532', 'البخاري ٣٥٣٢', 'Boukhari 3532') } },
                { cards: [
                    { icon: 'star', title: t('Muhammad · محمد', 'محمد', 'Muhammad · محمد'), text: t('The one praised again and again. Named in the Quran four times (3:144), (33:40), (47:2), (48:29).', 'الذي يُحمد مرة بعد مرة. ورد في القرآن أربع مرات (آل عمران ١٤٤)، (الأحزاب ٤٠)، (محمد ٢)، (الفتح ٢٩).', 'Celui qui est loué encore et encore. Cité quatre fois dans le Coran (3:144), (33:40), (47:2), (48:29).') },
                    { icon: 'star', title: t('Ahmad · أحمد', 'أحمد', 'Ahmad · أحمد'), text: t('The one who praises Allah most. The name ʿIsa announced (61:6).', 'أكثر الناس حمدًا لربه. وهو الاسم الذي بشّر به عيسى عليه السلام (الصف ٦).', 'Celui qui loue le plus Allah. Le nom annoncé par ʿIsa (61:6).') },
                    { icon: 'auto_fix_high', title: t('al-Mahi · الماحي', 'الماحي', 'al-Mahi · الماحي'), text: t('The eraser: through him Allah erases disbelief.', 'يمحو الله به الكفر.', 'Celui qui efface : par lui Allah efface la mécréance.') },
                    { icon: 'groups', title: t('al-Hashir · الحاشر', 'الحاشر', 'al-Hachir · الحاشر'), text: t('The gatherer: people are gathered after him, on the Day of Resurrection.', 'يُحشر الناس على قدمه، أي بعده، يوم القيامة.', 'Le rassembleur : les gens sont rassemblés après lui, au Jour de la Résurrection.') },
                    { icon: 'last_page', title: t('al-ʿAqib · العاقب', 'العاقب', 'al-ʿAqib · العاقب'), text: t('The last: no prophet comes after him.', 'الذي ليس بعده نبي.', 'Le dernier : aucun prophète ne vient après lui.') }
                ] },
                { hadith: { text: t('He named himself for us with names: “I am Muhammad, Ahmad, al-Muqaffi (the one who follows the prophets), al-Hashir, the Prophet of repentance and the Prophet of mercy.”',
                    'كان رسول الله ﷺ يسمّي لنا نفسه أسماء فقال: «أَنَا مُحَمَّدٌ، وَأَحْمَدُ، وَالْمُقَفِّي، وَالْحَاشِرُ، وَنَبِيُّ التَّوْبَةِ، وَنَبِيُّ الرَّحْمَةِ»',
                    'Il se nommait pour nous de plusieurs noms : « Je suis Muhammad, Ahmad, al-Mouqaffi (celui qui suit les prophètes), al-Hachir, le Prophète du repentir et le Prophète de la miséricorde. »'),
                    ref: t('Muslim 2355', 'مسلم ٢٣٥٥', 'Mouslim 2355') } }
            ]
        },
        {
            id: 'quran', icon: 'menu_book', title: t('How the Quran describes him', 'أوصافه في القرآن', 'Comment le Coran le décrit'),
            blocks: [
                { p: t('These are descriptions rather than proper names, and they tell who he is:', 'هذه أوصاف لا أعلام، وهي تعرّف به ﷺ:', 'Ce sont des descriptions plutôt que des noms propres, et elles disent qui il est :') },
                { verse: [33, 45, 46] },
                { cards: [
                    { icon: 'last_page', title: t('The Seal of the prophets · خاتم النبيين', 'خاتم النبيين', 'Le Sceau des prophètes · خاتم النبيين'), text: t('(33:40)', '(الأحزاب ٤٠)', '(33:40)') },
                    { icon: 'favorite', title: t('A mercy to the worlds · رحمة للعالمين', 'رحمة للعالمين', 'Une miséricorde pour les mondes'), text: t('(21:107)', '(الأنبياء ١٠٧)', '(21:107)') },
                    { icon: 'healing', title: t('Kind and merciful to the believers · رءوف رحيم', 'بالمؤمنين رءوف رحيم', 'Compatissant et miséricordieux'), text: t('(9:128)', '(التوبة ١٢٨)', '(9:128)') },
                    { icon: 'school', title: t('The unlettered Prophet · النبي الأمي', 'النبي الأمي', 'Le Prophète illettré · النبي الأمي'), text: t('(7:157)', '(الأعراف ١٥٧)', '(7:157)') },
                    { icon: 'light_mode', title: t('A light-giving lamp · سراج منير', 'سراجًا منيرًا', 'Une lampe éclairante · سراج منير'), text: t('(33:46)', '(الأحزاب ٤٦)', '(33:46)') },
                    { icon: 'diversity_3', title: t('Witness, bearer of good news, warner · شاهد، مبشر، نذير', 'شاهدًا ومبشرًا ونذيرًا', 'Témoin, annonciateur, avertisseur'), text: t('(33:45)', '(الأحزاب ٤٥)', '(33:45)') }
                ] }
            ]
        },
        {
            id: 'kunya', icon: 'person', title: t('His kunya: Abu al-Qasim', 'كنيته: أبو القاسم', 'Sa kounya : Abou al-Qasim'),
            blocks: [
                { p: t('He was called Abu al-Qasim, after his son al-Qasim. He said: “Name yourselves with my name, but do not take my kunya.”',
                    'كان يُكنى أبا القاسم بابنه القاسم، وقال: «تَسَمَّوْا بِاسْمِي، وَلَا تَكْتَنُوا بِكُنْيَتِي».',
                    'On l’appelait Abou al-Qasim, du nom de son fils al-Qasim. Il dit : « Portez mon nom, mais ne prenez pas ma kounya. »') },
                { tip: t('Bukhari 3539. Many scholars held that the prohibition was for his lifetime, when calling “Abu al-Qasim” could make him turn round.', 'البخاري ٣٥٣٩. وذهب كثير من العلماء إلى أن النهي كان في حياته، لئلا يلتفت إذا نودي: يا أبا القاسم.', 'Boukhari 3539. Beaucoup de savants ont tenu que l’interdiction valait de son vivant, quand l’appel « Abou al-Qasim » pouvait le faire se retourner.') }
            ]
        },
        {
            id: 'care', icon: 'fact_check', title: t('A word of care', 'تنبيه', 'Une précaution'),
            blocks: [
                { list: [
                    t('Lists of “99 names of the Prophet” mix his names with descriptions, and some with no proof at all. Keep to what is established.', 'القوائم المتداولة لـ«أسماء النبي» تخلط الأسماء بالأوصاف، وفيها ما لا دليل عليه. فالزم ما ثبت.', 'Les listes de « 99 noms du Prophète » mêlent ses noms à des descriptions, et certains sans preuve. Tenez-vous à ce qui est établi.'),
                    t('Taha and Yasin open two surahs as separate letters; most scholars do not count them among his names.', '«طه» و«يس» حروف مقطّعة في أوائل السور، وأكثر العلماء لا يعدّونها من أسمائه.', 'Ta-Ha et Ya-Sin ouvrent deux sourates comme lettres isolées ; la plupart des savants ne les comptent pas parmi ses noms.'),
                    t('When his name is mentioned, send blessings on him ﷺ.', 'إذا ذُكر اسمه فصلّ عليه ﷺ.', 'Quand son nom est cité, priez sur lui ﷺ.')
                ] },
                { links: [
                    { href: '/ash-shamail/', icon: 'face', label: t('His description and manners', 'الشمائل', 'Sa description et ses manières') },
                    { href: '/hifz-nasab-an-nabi/', icon: 'account_tree', label: t('His lineage', 'نسبه ﷺ', 'Sa lignée') },
                    { href: '/salli-ala-an-nabi/', icon: 'favorite', label: t('Blessings on the Prophet ﷺ', 'الصلاة على النبي ﷺ', 'Prière sur le Prophète ﷺ') }
                ] }
            ]
        }
    ]
};

makeGuideApp('asmanabi', DOC, { ar: 'أسماء النبي ﷺ', en: 'The names of the Prophet ﷺ', fr: 'Les noms du Prophète ﷺ' }, { saveProgress });
