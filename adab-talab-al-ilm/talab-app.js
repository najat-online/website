import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The etiquette of seeking knowledge: its virtue, the intention, the manners with the teacher and the book,
// the steps, the duʿas, and a daily list to tick.
const DOC = {
    lead: t('Knowledge is the path to Paradise and the inheritance of the prophets — on condition: a sincere intention, good manners, patience and acting on what you learn.',
        'العلم طريق إلى الجنة وميراث الأنبياء — بشروطه: نية خالصة، وأدب، وصبر، وعمل بما تتعلّم.',
        'Le savoir est un chemin vers le Paradis et l’héritage des prophètes — à condition : une intention sincère, de bonnes manières, de la patience et la mise en pratique.'),
    sections: [
        {
            id: 'virtue', icon: 'star', title: t('Its virtue', 'فضله', 'Son mérite'),
            blocks: [
                { verse: [20, 114] },
                { verse: [58, 11] },
                { hadith: { text: t('“Whoever takes a path seeking knowledge, Allah makes easy for him a path to Paradise.”', '«وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ»', '« Qui prend un chemin en quête de savoir, Allah lui facilite un chemin vers le Paradis. »'), ref: t('Muslim 2699', 'مسلم ٢٦٩٩', 'Mouslim 2699') } },
                { hadith: { text: t('“When Allah wants good for someone, He gives him understanding of the religion.”', '«مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ»', '« Quand Allah veut du bien à quelqu’un, Il lui donne la compréhension de la religion. »'), ref: t('Bukhari 71', 'البخاري ٧١', 'Boukhari 71') } },
                { p: t('“The scholars are the heirs of the prophets; the prophets left no dinar or dirham, they left knowledge” (al-Tirmidhi 2682). Seeking what you need for your religion — your prayer, your fast, your dealings — is an obligation on every Muslim (Ibn Majah 224, graded sahih by al-Albani).',
                    '«إِنَّ الْعُلَمَاءَ وَرَثَةُ الْأَنْبِيَاءِ، وَإِنَّ الْأَنْبِيَاءَ لَمْ يُوَرِّثُوا دِينَارًا وَلَا دِرْهَمًا، إِنَّمَا وَرَّثُوا الْعِلْمَ» (الترمذي ٢٦٨٢). و«طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ» (ابن ماجه ٢٢٤، وصححه الألباني): أي ما تحتاجه في دينك من صلاة وصيام ومعاملة.',
                    '« Les savants sont les héritiers des prophètes ; les prophètes n’ont légué ni dinar ni dirham, ils ont légué le savoir » (at-Tirmidhi 2682). Chercher ce dont on a besoin pour sa religion — prière, jeûne, transactions — est une obligation pour tout musulman (Ibn Maja 224, jugé sahih par al-Albani).') }
            ]
        },
        {
            id: 'niyya', icon: 'favorite', title: t('The intention first', 'النية أولًا', 'L’intention d’abord'),
            blocks: [
                { hadith: { text: t('“Whoever learns knowledge that is sought for the sake of Allah, learning it only for a worldly gain, will not find the scent of Paradise on the Day of Resurrection.”',
                    '«مَنْ تَعَلَّمَ عِلْمًا مِمَّا يُبْتَغَى بِهِ وَجْهُ اللَّهِ لَا يَتَعَلَّمُهُ إِلَّا لِيُصِيبَ بِهِ عَرَضًا مِنَ الدُّنْيَا لَمْ يَجِدْ عَرْفَ الْجَنَّةِ يَوْمَ الْقِيَامَةِ»',
                    '« Qui apprend un savoir qu’on recherche pour Allah, ne l’apprenant que pour un gain de ce monde, ne sentira pas le parfum du Paradis au Jour de la Résurrection. »'),
                    ref: t('Abu Dawud 3664', 'أبو داود ٣٦٦٤', 'Abou Daoud 3664') } },
                { p: t('Learn to worship Allah upon knowledge, to remove ignorance from yourself and others, and to act. Knowledge that is not acted on is a proof against its owner.',
                    'تعلّم لتعبد الله على بصيرة، وترفع الجهل عن نفسك وعن غيرك، وتعمل. والعلم الذي لا يُعمل به حجة على صاحبه.',
                    'Apprenez pour adorer Allah en connaissance, ôter l’ignorance de vous et des autres, et agir. Un savoir non pratiqué est une preuve contre son détenteur.') }
            ]
        },
        {
            id: 'adab', icon: 'self_improvement', title: t('Manners of the student', 'آداب الطالب', 'Les manières de l’étudiant'),
            blocks: [
                { steps: [
                    { title: t('Choose whom you learn from', 'اختر عمّن تأخذ', 'Choisissez de qui vous apprenez'), text: t('“This knowledge is religion, so look at whom you take your religion from” — Muhammad ibn Sirin (Muslim, introduction).', '«إِنَّ هَذَا الْعِلْمَ دِينٌ، فَانْظُرُوا عَمَّنْ تَأْخُذُونَ دِينَكُمْ» — محمد بن سيرين (مقدمة صحيح مسلم).', '« Ce savoir est religion, regardez donc de qui vous prenez votre religion » — Muhammad ibn Sirin (Mouslim, introduction).') },
                    { title: t('Humility and respect', 'التواضع والتوقير', 'Humilité et respect'), text: t('Musa, a great prophet, asked al-Khidr: “May I follow you so that you teach me?” (18:66).', 'قال موسى — وهو من أولي العزم — للخضر: ﴿هَلْ أَتَّبِعُكَ عَلَىٰ أَن تُعَلِّمَنِ﴾ (الكهف ٦٦).', 'Moussa, un grand prophète, demanda à al-Khidr : « Puis-je te suivre pour que tu m’enseignes ? » (18:66).') },
                    { title: t('Begin with the basics, step by step', 'ابدأ بالأصول وتدرّج', 'Commencez par les bases, pas à pas'), text: t('The Quran, then short texts in creed, fiqh and hadith, before the long books.', 'القرآن، ثم المتون المختصرة في العقيدة والفقه والحديث، قبل المطوّلات.', 'Le Coran, puis des textes courts en croyance, fiqh et hadith, avant les longs ouvrages.') },
                    { title: t('Ask well, and do not be ashamed', 'أحسن السؤال ولا تستحِ', 'Posez bien vos questions, sans honte'), text: t('Ask about what you need, not to argue or to show off.', 'اسأل عمّا تحتاج، لا للجدال ولا للتباهي.', 'Demandez ce dont vous avez besoin, non pour disputer ni pour paraître.') },
                    { title: t('Write and review', 'قيّد وراجع', 'Notez et révisez'), text: t('What is not written is lost; what is not reviewed is forgotten.', 'ما لم يُقيَّد ضاع، وما لم يُراجَع نُسي.', 'Ce qui n’est pas noté se perd ; ce qui n’est pas révisé s’oublie.') },
                    { title: t('Act, then teach', 'اعمل ثم علّم', 'Agissez, puis enseignez'), text: t('“Convey from me, even one verse” (Bukhari 3461).', '«بَلِّغُوا عَنِّي وَلَوْ آيَةً» (البخاري ٣٤٦١).', '« Transmettez de moi, ne serait-ce qu’un verset » (Boukhari 3461).') },
                    { title: t('Patience', 'الصبر', 'La patience'), text: t('Knowledge comes over years, not in a day. Seek it while the scholars are here: Allah takes knowledge away by taking the scholars (Bukhari 100).', 'العلم يأتي مع السنين لا في يوم. واطلبه ما دام العلماء أحياء، فإن الله يقبض العلم بقبض العلماء (البخاري ١٠٠).', 'Le savoir vient avec les années, non en un jour. Cherchez-le tant que les savants sont là : Allah retire le savoir en reprenant les savants (Boukhari 100).') }
                ] }
            ]
        },
        {
            id: 'dua', icon: 'front_hand', title: t('Duʿas for knowledge', 'أدعية العلم', 'Invocations pour le savoir'),
            blocks: [
                { hadith: { text: t('“O Allah, benefit me with what You have taught me, teach me what will benefit me, and increase me in knowledge.”', '«اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا»', '« Ô Allah, fais-moi profiter de ce que Tu m’as appris, apprends-moi ce qui me sera utile, et accrois-moi en savoir. »'), ref: t('al-Tirmidhi 3599', 'الترمذي ٣٥٩٩', 'at-Tirmidhi 3599') } },
                { hadith: { text: t('After Fajr: “O Allah, I ask You for beneficial knowledge, good provision and accepted deeds.”', 'بعد الفجر: «اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا»', 'Après le Fajr : « Ô Allah, je Te demande un savoir utile, une subsistance pure et des actes acceptés. »'), ref: t('Ibn Majah 925', 'ابن ماجه ٩٢٥', 'Ibn Maja 925') } },
                { hadith: { text: t('“O Allah, I seek refuge in You from knowledge that does not benefit…”', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ…»', '« Ô Allah, je cherche refuge auprès de Toi contre un savoir qui ne profite pas… »'), ref: t('Muslim 2722', 'مسلم ٢٧٢٢', 'Mouslim 2722') } }
            ]
        },
        {
            id: 'day', icon: 'checklist', title: t('A student’s day', 'يوم طالب العلم', 'La journée de l’étudiant'),
            blocks: [
                { check: { id: 'talab.day', items: [
                    { text: t('Renew my intention', 'جدّدت نيتي', 'Renouveler mon intention') },
                    { text: t('Read or memorise a little Quran', 'قرأت أو حفظت شيئًا من القرآن', 'Lire ou mémoriser un peu de Coran') },
                    { text: t('Learn one new thing (a hadith, a ruling, a meaning)', 'تعلّمت شيئًا جديدًا (حديثًا أو حكمًا أو معنى)', 'Apprendre une chose nouvelle (un hadith, une règle, un sens)') },
                    { text: t('Review what I learned before', 'راجعت ما تعلّمته قبل', 'Réviser ce que j’ai appris avant') },
                    { text: t('Act on it', 'عملت به', 'Le mettre en pratique') },
                    { text: t('Share it with someone', 'علّمته لغيري', 'Le partager avec quelqu’un') }
                ] } },
                { links: [
                    { href: '/al-hadith-an-nabawi/', icon: 'format_quote', label: t('Hadith', 'الحديث النبوي', 'Hadith') },
                    { href: '/mukhattat-al-hifz/', icon: 'school', label: t('Memorisation planner', 'مخطط الحفظ', 'Plan de mémorisation') },
                    { href: '/al-kalimat-al-mia/', icon: 'style', label: t('The 100 Quran words', 'الكلمات المئة', 'Les 100 mots du Coran') }
                ] }
            ]
        }
    ]
};

makeGuideApp('talab', DOC, { ar: 'آداب طلب العلم', en: 'Etiquette of seeking knowledge', fr: 'L’éthique de la quête du savoir' }, { saveProgress });
