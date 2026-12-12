import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Trust in Allah: what it is, the means and the heart, its fruits, its words for each day, and what it is not.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Tawakkul is to do what you can with your hands, and leave the outcome with your heart to Allah. It frees you from anxiety without freeing you from effort.',
        'التوكل أن تأخذ بالأسباب بيدك، وتترك النتيجة بقلبك لله. يحرّرك من القلق دون أن يعفيك من العمل.',
        'Le tawakkul, c’est faire ce que tu peux de tes mains, et laisser l’issue à Allah avec ton cœur. Il te libère de l’angoisse sans te dispenser de l’effort.'),
    sections: [
        {
            id: 'what', icon: 'anchor', title: t('What it is', 'ما هو التوكل؟', 'Ce que c’est'),
            blocks: [
                { verse: [65, 3, 3] },
                H('“If you relied on Allah as He truly deserves, He would provide for you as He provides for the birds: they go out hungry in the morning and come back full in the evening.”',
                    '«لَوْ أَنَّكُمْ كُنْتُمْ تَوَكَّلُونَ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرُزِقْتُمْ كَمَا تُرْزَقُ الطَّيْرُ، تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا».',
                    '« Si vous vous en remettiez à Allah comme Il le mérite, Il vous nourrirait comme Il nourrit les oiseaux : ils partent affamés le matin et reviennent rassasiés le soir. »',
                    t('al-Tirmidhi 2344, graded sahih', 'الترمذي ٢٣٤٤، وصححه', 'at-Tirmidhi 2344, jugé authentique')),
                { tip: t('The birds go out: they do not wait in the nest. Trust is in the heart; effort is in the limbs.', 'الطير تغدو: لا تنتظر في أعشاشها. فالتوكل في القلب، والسعي بالجوارح.', 'Les oiseaux sortent : ils n’attendent pas au nid. La confiance est dans le cœur ; l’effort dans les membres.') }
            ]
        },
        {
            id: 'means', icon: 'construction', title: t('Tie your camel', 'اعقلها وتوكل', 'Attache ta chamelle'),
            blocks: [
                H('A man asked: “Shall I tie my camel and trust, or leave it untied and trust?” He said: “Tie it, and trust.”',
                    'قال رجل: يا رسول الله، أعقلها وأتوكّل، أو أطلقها وأتوكّل؟ قال: «اعْقِلْهَا وَتَوَكَّلْ».',
                    'Un homme demanda : « Dois-je attacher ma chamelle et m’en remettre à Allah, ou la laisser libre et m’en remettre à Lui ? » Il dit : « Attache-la, et remets-t’en à Allah. »',
                    t('al-Tirmidhi 2517, graded hasan by al-Albani', 'الترمذي ٢٥١٧، وحسّنه الألباني', 'at-Tirmidhi 2517, jugé hasan par al-Albani')),
                H('“The strong believer is better and dearer to Allah than the weak believer, and in both there is good. Be keen on what benefits you, seek help from Allah, and do not give up. If something befalls you, do not say: If only I had done such-and-such; say: Allah decreed, and what He willed He did.”',
                    '«الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ، احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ، وَإِنْ أَصَابَكَ شَيْءٌ فَلَا تَقُلْ: لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا، وَلَكِنْ قُلْ: قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ».',
                    '« Le croyant fort est meilleur et plus aimé d’Allah que le croyant faible, et en chacun il y a du bien. Recherche ce qui t’est utile, demande l’aide d’Allah et ne baisse pas les bras. Si quelque chose t’atteint, ne dis pas : Si j’avais fait ceci ; dis : Allah l’a décrété, et ce qu’Il a voulu, Il l’a fait. »',
                    t('Muslim 2664', 'مسلم ٢٦٦٤', 'Mouslim 2664'))
            ]
        },
        {
            id: 'fruits', icon: 'eco', title: t('Its fruits', 'ثمراته', 'Ses fruits'),
            blocks: [
                { p: t('Seventy thousand of this Ummah enter Paradise without reckoning: they did not ask for ruqya, did not take bad omens, did not cauterize, “and upon their Lord they relied” (Bukhari 6472).', 'يدخل الجنة من هذه الأمة سبعون ألفًا بغير حساب: لا يسترقون، ولا يتطيّرون، ولا يكتوون، «وَعَلَى رَبِّهِمْ يَتَوَكَّلُونَ» (البخاري ٦٤٧٢).', 'Soixante-dix mille de cette Oumma entrent au Paradis sans jugement : ils ne demandaient pas de ruqya, ne tiraient pas de mauvais présages, ne se cautérisaient pas, « et en leur Seigneur ils plaçaient leur confiance » (Boukhari 6472).') },
                { p: t('«حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ»: Ibrahim said it when thrown into the fire, and Muhammad ﷺ when told that people had gathered against him (Bukhari 4563).', '«حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ»: قالها إبراهيم حين أُلقي في النار، وقالها محمد ﷺ حين قيل له: إن الناس قد جمعوا لكم (البخاري ٤٥٦٣).', '«حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ» : Ibrahim la dit quand il fut jeté au feu, et Mouhammad ﷺ quand on lui dit que les gens s’étaient rassemblés contre lui (Boukhari 4563).') }
            ]
        },
        {
            id: 'words', icon: 'chat', title: t('Its words, every day', 'كلماته كل يوم', 'Ses paroles, chaque jour'),
            blocks: [
                H('“Whoever says when leaving his house: In the name of Allah, I rely on Allah, there is no might nor power except with Allah, it is said to him: You are guided, sufficed and protected, and Shaytan moves away from him.”',
                    '«إِذَا خَرَجَ الرَّجُلُ مِنْ بَيْتِهِ فَقَالَ: بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، قَالَ: يُقَالُ حِينَئِذٍ: هُدِيتَ وَكُفِيتَ وَوُقِيتَ، فَتَتَنَحَّى لَهُ الشَّيَاطِينُ».',
                    '« Quand l’homme sort de chez lui et dit : Au nom d’Allah, je m’en remets à Allah, il n’y a de force ni de puissance qu’en Allah, on lui dit alors : Tu es guidé, suffi et protégé, et les démons s’écartent de lui. »',
                    t('Abu Dawud 5095, graded sahih by al-Albani', 'أبو داود ٥٠٩٥، وصححه الألباني', 'Abou Daoud 5095, jugé authentique par al-Albani')),
                { check: { id: 'tawakkul.words', items: [
                    { text: t('«بسم الله توكلت على الله» when leaving home', '«بسم الله توكلت على الله» عند الخروج', '«بسم الله توكلت على الله» en sortant') },
                    { text: t('«حسبنا الله ونعم الوكيل» when afraid', '«حسبنا الله ونعم الوكيل» عند الخوف', '«حسبنا الله ونعم الوكيل» dans la peur') },
                    { text: t('Istikhara before a decision', 'الاستخارة قبل القرار', 'L’istikhara avant une décision') },
                    { text: t('«قدر الله وما شاء فعل» after a loss', '«قدر الله وما شاء فعل» بعد الفوات', '«قدر الله وما شاء فعل» après une perte') }
                ] } },
                { links: [
                    { href: '/salat-al-istikhara/', icon: 'alt_route', label: t('The istikhara prayer', 'صلاة الاستخارة', 'La prière de l’istikhara') },
                    { href: '/qalaq-ar-rizq/', icon: 'payments', label: t('Worry about provision', 'قلق الرزق', 'L’inquiétude pour la subsistance') }
                ] }
            ]
        }
    ]
};

makeGuideApp('tawakkul', DOC, { ar: 'التوكل', en: 'Trust in Allah', fr: 'La confiance en Allah' }, { saveProgress });
