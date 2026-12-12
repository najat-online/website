import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The etiquette of the road and of greeting: the rights of the road, spreading salam, who greets first, the reward
// of each word, and removing harm. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The street is shared: it has rights, as people do. And the greeting of peace opens hearts before doors.',
        'الطريق ملك للجميع، وله حقوق كما للناس حقوق. والسلام يفتح القلوب قبل الأبواب.',
        'La rue est partagée : elle a des droits, comme les gens. Et la salutation de paix ouvre les cœurs avant les portes.'),
    sections: [
        {
            id: 'road', icon: 'signpost', title: t('The rights of the road', 'حق الطريق', 'Les droits de la route'),
            blocks: [
                H('“Avoid sitting in the streets.” They said: “We have no choice, they are where we sit and talk.” He said: “Then give the road its right.” They asked: “What is its right?” He said: “Lowering the gaze, keeping harm away, returning the greeting, enjoining good and forbidding evil.”',
                    '«إِيَّاكُمْ وَالْجُلُوسَ عَلَى الطُّرُقَاتِ». فَقَالُوا: مَا لَنَا بُدٌّ، إِنَّمَا هِيَ مَجَالِسُنَا نَتَحَدَّثُ فِيهَا. قَالَ: «فَإِذَا أَبَيْتُمْ إِلَّا الْمَجَالِسَ فَأَعْطُوا الطَّرِيقَ حَقَّهَا». قَالُوا: وَمَا حَقُّ الطَّرِيقِ؟ قَالَ: «غَضُّ الْبَصَرِ، وَكَفُّ الْأَذَى، وَرَدُّ السَّلَامِ، وَأَمْرٌ بِالْمَعْرُوفِ، وَنَهْيٌ عَنِ الْمُنْكَرِ».',
                    '« Évitez de vous asseoir dans les rues. » Ils dirent : « Nous n’avons pas le choix, c’est là que nous nous asseyons pour parler. » Il dit : « Alors donnez à la route son droit. » Ils demandèrent : « Quel est son droit ? » Il dit : « Baisser le regard, éviter de nuire, rendre le salut, ordonner le bien et interdire le mal. »',
                    t('Bukhari 2465', 'البخاري ٢٤٦٥', 'Boukhari 2465')),
                H('“While a man was walking on a road, he found a thorny branch on it and moved it aside; Allah thanked him for it and forgave him.”',
                    '«بَيْنَمَا رَجُلٌ يَمْشِي بِطَرِيقٍ وَجَدَ غُصْنَ شَوْكٍ عَلَى الطَّرِيقِ فَأَخَّرَهُ، فَشَكَرَ اللَّهُ لَهُ فَغَفَرَ لَهُ».',
                    '« Alors qu’un homme marchait sur une route, il y trouva une branche épineuse et l’écarta ; Allah l’en remercia et lui pardonna. »',
                    t('Muslim 1914', 'مسلم ١٩١٤', 'Mouslim 1914')),
                { p: t('Removing harm from the road is the lowest branch of faith (Muslim 35): a stone, glass, a parked car blocking the way, rubbish.', 'وإماطة الأذى عن الطريق أدنى شعب الإيمان (مسلم ٣٥): حجر، أو زجاج، أو سيارة تسدّ الطريق، أو نفايات.', 'Écarter ce qui nuit de la route est la plus petite branche de la foi (Mouslim 35) : une pierre, du verre, une voiture qui bloque le passage, des déchets.') },
                { list: [
                    t('Walk calmly, neither proud nor rushing (31:18–19).', 'امشِ بسكينة، بلا كبر ولا عجلة (لقمان: ١٨–١٩).', 'Marche calmement, sans orgueil ni précipitation (31:18–19).'),
                    t('Drive as you would want others to drive near your children.', 'قُد كما تحب أن يقود الناس قرب أولادك.', 'Conduis comme tu voudrais qu’on conduise près de tes enfants.'),
                    t('Give way, help someone carry a load, show the way to one who is lost.', 'أفسح الطريق، وأعن من يحمل متاعه، ودلّ التائه.', 'Cède le passage, aide quelqu’un à porter sa charge, indique le chemin à qui est perdu.')
                ] }
            ]
        },
        {
            id: 'salam', icon: 'waving_hand', title: t('Spread the greeting', 'أفشوا السلام', 'Répandez le salut'),
            blocks: [
                H('“You will not enter Paradise until you believe, and you will not believe until you love one another. Shall I tell you something that, if you do it, you will love one another? Spread the greeting of peace among you.”',
                    '«لَا تَدْخُلُونَ الْجَنَّةَ حَتَّى تُؤْمِنُوا، وَلَا تُؤْمِنُوا حَتَّى تَحَابُّوا، أَوَلَا أَدُلُّكُمْ عَلَى شَيْءٍ إِذَا فَعَلْتُمُوهُ تَحَابَبْتُمْ؟ أَفْشُوا السَّلَامَ بَيْنَكُمْ».',
                    '« Vous n’entrerez au Paradis que lorsque vous croirez, et vous ne croirez que lorsque vous vous aimerez. Ne vous indiquerai-je pas une chose qui, si vous la faites, vous fera vous aimer ? Répandez le salut entre vous. »',
                    t('Muslim 54', 'مسلم ٥٤', 'Mouslim 54')),
                H('A man asked: “Which Islam is best?” He said: “To feed people, and to greet those you know and those you do not know.”',
                    'سأله رجل: أيّ الإسلام خير؟ قال: «تُطْعِمُ الطَّعَامَ، وَتَقْرَأُ السَّلَامَ عَلَى مَنْ عَرَفْتَ وَمَنْ لَمْ تَعْرِفْ».',
                    'Un homme demanda : « Quel islam est le meilleur ? » Il dit : « Nourrir les gens, et saluer ceux que tu connais et ceux que tu ne connais pas. »',
                    t('Bukhari 12', 'البخاري ١٢', 'Boukhari 12')),
                { steps: [
                    { title: t('«As-salāmu ʿalaykum»', '«السلام عليكم»', '«As-salāmu ʿalaykum»'), text: t('Ten rewards.', 'عشر حسنات.', 'Dix récompenses.') },
                    { title: t('«… wa raḥmatullāh»', '«… ورحمة الله»', '«… wa raḥmatullāh»'), text: t('Twenty.', 'عشرون.', 'Vingt.') },
                    { title: t('«… wa barakātuh»', '«… وبركاته»', '«… wa barakātuh»'), text: t('Thirty (Abu Dawud 5195, al-Tirmidhi 2689, graded sahih by al-Albani).', 'ثلاثون (أبو داود ٥١٩٥، الترمذي ٢٦٨٩، وصححه الألباني).', 'Trente (Abou Daoud 5195, at-Tirmidhi 2689, jugé authentique par al-Albani).') }
                ] },
                { tip: t('Returning the greeting is a duty, and it is one of the six rights of a Muslim over a Muslim (Muslim 2162). Answer with the same or better (4:86).', 'ورد السلام واجب، وهو من حقوق المسلم الست على المسلم (مسلم ٢١٦٢). فردّ بمثله أو بأحسن منه (النساء: ٨٦).', 'Rendre le salut est un devoir, et c’est l’un des six droits du musulman sur le musulman (Mouslim 2162). Réponds de même ou mieux (4:86).') }
            ]
        },
        {
            id: 'who', icon: 'directions_walk', title: t('Who greets first?', 'من يبدأ بالسلام؟', 'Qui salue en premier ?'),
            blocks: [
                H('“The rider greets the one walking, the one walking greets the one sitting, and the few greet the many.” And in another narration: “The young greet the old.”',
                    '«يُسَلِّمُ الرَّاكِبُ عَلَى الْمَاشِي، وَالْمَاشِي عَلَى الْقَاعِدِ، وَالْقَلِيلُ عَلَى الْكَثِيرِ»، وفي رواية: «يُسَلِّمُ الصَّغِيرُ عَلَى الْكَبِيرِ».',
                    '« Celui qui est monté salue celui qui marche, celui qui marche salue celui qui est assis, et le petit nombre salue le grand nombre. » Et dans une autre version : « Le jeune salue l’aîné. »',
                    t('Bukhari 6232, 6234', 'البخاري ٦٢٣٢، ٦٢٣٤', 'Boukhari 6232, 6234')),
                { tip: t('These are courtesies, not conditions: whoever greets first is the better of the two.', 'وهذه آداب لا شروط: والبادئ بالسلام خيرهما.', 'Ce sont des courtoisies, pas des conditions : celui qui salue le premier est le meilleur des deux.') }
            ]
        }
    ]
};

makeGuideApp('tariq', DOC, { ar: 'آداب الطريق والسلام', en: 'The road and the greeting', fr: 'La route et le salut' }, { saveProgress });
