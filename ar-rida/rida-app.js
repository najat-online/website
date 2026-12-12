import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Contentment with Allah's decree: what it is, the taste of faith, the pen has dried, what it is not
// (laziness, silence before injustice), and words that bring it. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Rida is a heart at rest with what Allah chooses: you do your part, then accept the outcome, knowing that the One who decided is the Most Wise and the Most Merciful.',
        'الرضا قلب مطمئن بما يختاره الله: تفعل ما عليك، ثم تقبل النتيجة، عالمًا أن الذي قضى هو أحكم الحاكمين وأرحم الراحمين.',
        'La rida, c’est un cœur en paix avec ce qu’Allah choisit : tu fais ta part, puis tu acceptes l’issue, sachant que Celui qui a décidé est le plus Sage et le plus Miséricordieux.'),
    sections: [
        {
            id: 'taste', icon: 'favorite', title: t('The taste of faith', 'طعم الإيمان', 'Le goût de la foi'),
            blocks: [
                H('“He has tasted the flavour of faith who is content with Allah as Lord, Islam as religion and Muhammad as messenger.”',
                    '«ذَاقَ طَعْمَ الْإِيمَانِ مَنْ رَضِيَ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ رَسُولًا».',
                    '« A goûté la saveur de la foi celui qui agrée Allah comme Seigneur, l’islam comme religion et Mouhammad comme messager. »',
                    t('Muslim 34', 'مسلم ٣٤', 'Mouslim 34')),
                { verse: [2, 216, 216] }
            ]
        },
        {
            id: 'qadar', icon: 'edit', title: t('The pen has dried', 'جفّت الصحف', 'Le calame a séché'),
            blocks: [
                H('“Know that if the whole nation gathered to benefit you, they would not benefit you except with what Allah has written for you… The pens have been lifted and the pages have dried.”',
                    '«وَاعْلَمْ أَنَّ الْأُمَّةَ لَوِ اجْتَمَعَتْ عَلَى أَنْ يَنْفَعُوكَ بِشَيْءٍ لَمْ يَنْفَعُوكَ إِلَّا بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ لَكَ… رُفِعَتِ الْأَقْلَامُ وَجَفَّتِ الصُّحُفُ».',
                    '« Sache que si la communauté entière s’unissait pour te profiter, elle ne te profiterait que par ce qu’Allah a écrit pour toi… Les calames ont été levés et les feuilles ont séché. »',
                    t('al-Tirmidhi 2516, graded sahih', 'الترمذي ٢٥١٦، وصححه', 'at-Tirmidhi 2516, jugé authentique')),
                { verse: [57, 22, 23] }
            ]
        },
        {
            id: 'not', icon: 'block', title: t('What it is not', 'ما ليس رضًا', 'Ce qu’elle n’est pas'),
            blocks: [
                { list: [
                    t('Not laziness: “Be keen on what benefits you, seek Allah’s help, and do not give up” (Muslim 2664).', 'ليس كسلًا: «احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ» (مسلم ٢٦٦٤).', 'Ni la paresse : « Recherche ce qui t’est utile, demande l’aide d’Allah et ne baisse pas les bras » (Mouslim 2664).'),
                    t('Not accepting sin or injustice: we accept Allah’s decree, and still change wrong with our hand, tongue or heart.', 'وليس رضًا بالمعصية والظلم: نرضى بقضاء الله، ونغيّر المنكر بأيدينا أو ألسنتنا أو قلوبنا.', 'Ni accepter le péché ou l’injustice : on agrée le décret d’Allah, et on change le mal par la main, la langue ou le cœur.'),
                    t('Not forbidding tears: the Prophet ﷺ wept at the death of his son Ibrahim and said: “The eye weeps, the heart grieves, and we say only what pleases our Lord” (Bukhari 1303).', 'وليس منعًا للدموع: بكى النبي ﷺ لموت ابنه إبراهيم وقال: «إِنَّ الْعَيْنَ تَدْمَعُ، وَالْقَلْبَ يَحْزَنُ، وَلَا نَقُولُ إِلَّا مَا يَرْضَى رَبُّنَا» (البخاري ١٣٠٣).', 'Ni interdire les larmes : le Prophète ﷺ pleura la mort de son fils Ibrahim et dit : « L’œil pleure, le cœur s’attriste, et nous ne disons que ce qui agrée notre Seigneur » (Boukhari 1303).')
                ] }
            ]
        },
        {
            id: 'words', icon: 'chat', title: t('Words that bring it', 'كلمات تجلبه', 'Des paroles qui l’apportent'),
            blocks: [
                { check: { id: 'rida.words', items: [
                    { text: t('«رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا» after the adhan', '«رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا» بعد الأذان', '«رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا» après l’adhan') },
                    { text: t('«قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ» when something goes wrong', '«قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ» عند ما لا تحب', '«قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ» quand quelque chose tourne mal') },
                    { text: t('«إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ» in a loss', '«إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ» عند المصيبة', '«إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ» dans une perte') },
                    { text: t('«الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ»', '«الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ»', '«الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ»') }
                ] } },
                { links: [
                    { href: '/as-sabr-war-rida/', icon: 'hourglass_bottom', label: t('Patience', 'الصبر', 'La patience') },
                    { href: '/at-tawakkul/', icon: 'anchor', label: t('Trust in Allah', 'التوكل', 'La confiance en Allah') }
                ] }
            ]
        }
    ]
};

makeGuideApp('rida', DOC, { ar: 'الرضا بالقضاء', en: 'Contentment with the decree', fr: 'L’agrément du décret' }, { saveProgress });
