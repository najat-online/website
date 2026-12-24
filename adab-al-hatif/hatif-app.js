import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The phone and the internet: time, the gaze, checking news before sharing, backbiting and spying in comments,
// privacy, and a check of one's own use. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The screen in your hand is a tool: it can carry the Quran and good, or steal your time and your eyes. The Quran and the Sunnah speak to it before it was invented.',
        'الشاشة التي في يدك أداة: تحمل القرآن والخير، أو تسرق وقتك وبصرك. وقد خاطبها القرآن والسنة قبل أن تُخترع.',
        'L’écran dans ta main est un outil : il peut porter le Coran et le bien, ou voler ton temps et ton regard. Le Coran et la Sunna lui parlent avant même son invention.'),
    sections: [
        {
            id: 'time', icon: 'hourglass_bottom', title: t('Your time', 'الوقت', 'Ton temps'),
            blocks: [
                H('“Two blessings in which many people are cheated: health and free time.”',
                    '«نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ».',
                    '« Deux bienfaits dans lesquels beaucoup de gens sont lésés : la santé et le temps libre. »',
                    t('Bukhari 6412', 'البخاري ٦٤١٢', 'Boukhari 6412')),
                { p: t('On the Day of Judgement, a servant’s feet will not move until he is asked about his life and how he spent it (al-Tirmidhi 2417, graded sahih).', 'لا تزول قدما عبد يوم القيامة حتى يُسأل عن عمره فيمَ أفناه (الترمذي ٢٤١٧، وصححه).', 'Au Jour du Jugement, les pieds du serviteur ne bougeront pas avant qu’il soit interrogé sur sa vie et ce qu’il en a fait (at-Tirmidhi 2417, jugé authentique).') },
                { list: [
                    t('No phone in the first minutes after waking: start with the adhkar.', 'لا هاتف في الدقائق الأولى بعد الاستيقاظ: ابدأ بالأذكار.', 'Pas de téléphone dans les premières minutes au réveil : commence par les adhkar.'),
                    t('Silence it at prayer, at the table and with family.', 'أسكته عند الصلاة وعلى المائدة ومع الأهل.', 'Mets-le en silencieux pendant la prière, à table et en famille.'),
                    t('Put the Quran or the adhkar on your home screen.', 'ضع القرآن أو الأذكار على شاشتك الرئيسية.', 'Mets le Coran ou les adhkar sur ton écran d’accueil.')
                ] }
            ]
        },
        {
            id: 'gaze', icon: 'visibility_off', title: t('The gaze', 'البصر', 'Le regard'),
            blocks: [
                { verse: [24, 30, 31] },
                { verse: [17, 36, 36] },
                { p: t('The Prophet ﷺ said the eyes have their share of zina, and it is looking (Bukhari 6243). A screen is no exception: what you scroll past and what you stop on are written.', 'وأخبر ﷺ أن للعين حظّها من الزنا وهو النظر (البخاري ٦٢٤٣). والشاشة ليست استثناءً: ما تمرّ عليه وما تقف عنده مكتوب.', 'Le Prophète ﷺ a dit que les yeux ont leur part de zina, et c’est le regard (Boukhari 6243). L’écran n’y fait pas exception : ce que tu fais défiler et ce sur quoi tu t’arrêtes est écrit.') },
                { links: [{ href: '/adab-al-majmuat/', icon: 'chat', label: t('Group chats', 'آداب المجموعات', 'Les groupes de discussion') }, { href: '/ash-shashat/', icon: 'smartphone', label: t('Screens and social media', 'الشاشات ووسائل التواصل', 'Écrans et réseaux sociaux') }, { href: '/ghadd-al-basar/', icon: 'visibility_off', label: t('Lowering the gaze', 'غض البصر', 'Baisser le regard') }] }
            ]
        },
        {
            id: 'share', icon: 'share', title: t('Before you share', 'قبل أن تنشر', 'Avant de partager'),
            blocks: [
                { verse: [49, 6, 6] },
                H('“It is enough sin for a man to relate everything he hears.”',
                    '«كَفَى بِالْمَرْءِ إِثْمًا أَنْ يُحَدِّثَ بِكُلِّ مَا سَمِعَ».',
                    '« Il suffit comme péché à un homme de rapporter tout ce qu’il entend. »',
                    t('Abu Dawud 4992', 'أبو داود ٤٩٩٢', 'Abou Daoud 4992')),
                { steps: [
                    { title: t('Is it true?', 'هل هو صحيح؟', 'Est-ce vrai ?'), text: t('A hadith without a source, a story without a name: check before you pass it on.', 'حديث بلا مصدر، وقصة بلا اسم: تثبّت قبل أن تنقل.', 'Un hadith sans source, une histoire sans nom : vérifie avant de transmettre.') },
                    { title: t('Is it good?', 'هل هو خير؟', 'Est-ce bon ?'), text: t('True but hurtful, or exposing someone, is still not to be shared.', 'الصحيح المؤذي أو الفاضح لا يُنشر أيضًا.', 'Vrai mais blessant, ou dévoilant quelqu’un, ne se partage pas non plus.') },
                    { title: t('Is it useful?', 'هل هو نافع؟', 'Est-ce utile ?'), text: t('If not, your silence is better.', 'وإلا فسكوتك أولى.', 'Sinon, ton silence vaut mieux.') }
                ] }
            ]
        },
        {
            id: 'comments', icon: 'forum', title: t('Comments and privacy', 'التعليقات والخصوصية', 'Commentaires et vie privée'),
            blocks: [
                { verse: [49, 12, 12] },
                H('“Do you know what backbiting is? Mentioning your brother with what he dislikes.” It was said: “And if what I say is in him?” He said: “If it is in him, you have backbitten him; if it is not, you have slandered him.”',
                    '«أَتَدْرُونَ مَا الْغِيبَةُ؟» قَالُوا: اللَّهُ وَرَسُولُهُ أَعْلَمُ. قَالَ: «ذِكْرُكَ أَخَاكَ بِمَا يَكْرَهُ». قِيلَ: أَفَرَأَيْتَ إِنْ كَانَ فِي أَخِي مَا أَقُولُ؟ قَالَ: «إِنْ كَانَ فِيهِ مَا تَقُولُ فَقَدِ اغْتَبْتَهُ، وَإِنْ لَمْ يَكُنْ فِيهِ فَقَدْ بَهَتَّهُ».',
                    '« Savez-vous ce qu’est la médisance ? Évoquer ton frère par ce qu’il déteste. » On dit : « Et si ce que je dis est vrai de lui ? » Il dit : « Si c’est vrai, tu as médit de lui ; sinon, tu l’as calomnié. »',
                    t('Muslim 2589', 'مسلم ٢٥٨٩', 'Mouslim 2589')),
                { list: [
                    t('No mocking, insulting or nicknames under posts (49:11).', 'لا سخرية ولا سبّ ولا تنابز بالألقاب في التعليقات (الحجرات: ١١).', 'Ni moquerie, ni insulte, ni sobriquets sous les publications (49:11).'),
                    t('“Do not spy” (Bukhari 6066): no screenshots of private chats, no searching into people’s lives.', '«وَلَا تَجَسَّسُوا» (البخاري ٦٠٦٦): لا تصوير لمحادثات خاصة، ولا تتبّع لحياة الناس.', '« N’espionnez pas » (Boukhari 6066) : pas de captures de conversations privées, pas de fouilles dans la vie des gens.'),
                    t('Ask before posting a photo of someone, especially women and children.', 'استأذن قبل نشر صورة أحد، ولا سيما النساء والأطفال.', 'Demande avant de publier la photo de quelqu’un, surtout des femmes et des enfants.')
                ] }
            ]
        },
        {
            id: 'check', icon: 'checklist', title: t('My screen this week', 'شاشتي هذا الأسبوع', 'Mon écran cette semaine'),
            blocks: [
                { check: { id: 'hatif.week', items: [
                    { text: t('Morning adhkar before the first scroll', 'أذكار الصباح قبل أول تصفّح', 'Les adhkar du matin avant le premier défilement') },
                    { text: t('Phone silent at every prayer', 'الهاتف صامت في كل صلاة', 'Téléphone en silencieux à chaque prière') },
                    { text: t('Unfollowed what harms my eyes or heart', 'ألغيت متابعة ما يؤذي بصري أو قلبي', 'Ne plus suivre ce qui nuit à mon regard ou mon cœur') },
                    { text: t('Checked before sharing anything', 'تثبّتّ قبل أن أنشر شيئًا', 'Vérifié avant de partager quoi que ce soit') },
                    { text: t('One good thing shared', 'نشرت خيرًا واحدًا على الأقل', 'Partagé au moins une bonne chose') },
                    { text: t('An evening without the phone, with family', 'سهرة بلا هاتف مع الأهل', 'Une soirée sans téléphone, en famille') }
                ] } }
            ]
        }
    ]
};

makeGuideApp('hatif', DOC, { ar: 'آداب الهاتف والإنترنت', en: 'The phone and the internet', fr: 'Le téléphone et internet' }, { saveProgress });
