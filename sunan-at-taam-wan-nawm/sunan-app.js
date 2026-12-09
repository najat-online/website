import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Sunnah of food, sleep and the night: eating little, sleeping early, rising to pray and call on Allah.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('A light stomach, an early bed and a night with a share for Allah: the Prophet ﷺ lived simply, and his day began in the last third of the night.',
        'بطن خفيف، ونوم مبكر، وليل فيه نصيب لله: عاش النبي ﷺ ببساطة، وكان يومه يبدأ في الثلث الأخير من الليل.',
        'Un ventre léger, un coucher tôt et une nuit avec une part pour Allah : le Prophète ﷺ vivait simplement, et sa journée commençait au dernier tiers de la nuit.'),
    sections: [
        {
            id: 'little', icon: 'restaurant', title: t('Eat little', 'قلة الطعام', 'Manger peu'),
            blocks: [
                H('“No human ever filled a vessel worse than his stomach. A few morsels that keep his back straight are enough for the son of Adam; if he must, then a third for his food, a third for his drink and a third for his breath.”',
                    '«مَا مَلَأَ آدَمِيٌّ وِعَاءً شَرًّا مِنْ بَطْنٍ، بِحَسْبِ ابْنِ آدَمَ أُكُلَاتٌ يُقِمْنَ صُلْبَهُ، فَإِنْ كَانَ لَا مَحَالَةَ فَثُلُثٌ لِطَعَامِهِ وَثُلُثٌ لِشَرَابِهِ وَثُلُثٌ لِنَفَسِهِ».',
                    '« L’homme n’a jamais rempli de récipient pire que son ventre. Quelques bouchées qui lui tiennent le dos droit suffisent au fils d’Adam ; s’il le faut, un tiers pour sa nourriture, un tiers pour sa boisson et un tiers pour son souffle. »',
                    t('al-Tirmidhi 2380 (al-Miqdam ibn Maʿdikarib)', 'الترمذي ٢٣٨٠ (المقدام بن معديكرب)', 'at-Tirmidhi 2380 (al-Miqdam ibn Maʿdikarib)')),
                { list: [
                    t('“The believer eats in one stomach, the disbeliever in seven” (Bukhari 5393).', '«الْمُؤْمِنُ يَأْكُلُ فِي مِعًى وَاحِدٍ» (البخاري ٥٣٩٣).', '« Le croyant mange dans un seul intestin » (Boukhari 5393).'),
                    t('“The food of two is enough for three, and the food of three is enough for four” (Bukhari 5392): eat together and share.', '«طَعَامُ الِاثْنَيْنِ كَافِي الثَّلَاثَةِ، وَطَعَامُ الثَّلَاثَةِ كَافِي الْأَرْبَعَةِ» (البخاري ٥٣٩٢): كلوا مجتمعين.', '« La nourriture de deux suffit à trois, et celle de trois à quatre » (Boukhari 5392) : mangez ensemble et partagez.'),
                    t('Stop while you still want a little more; a light stomach makes the night prayer easy.', 'قم وأنت تشتهي؛ فالبطن الخفيف يُيسّر قيام الليل.', 'Arrêtez-vous en ayant encore un peu faim ; un ventre léger rend la prière de nuit facile.')
                ] }
            ]
        },
        {
            id: 'table', icon: 'local_dining', title: t('At the table', 'آداب المائدة', 'À table'),
            blocks: [
                { steps: [
                    { title: t('Bismillah, the right hand, what is near you', 'التسمية واليمين ومما يليك', 'Bismillah, la main droite, ce qui est devant soi'), text: t('“Say bismillah, eat with your right hand, and eat from what is in front of you” (Bukhari 5376). If you forget: «بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ».', '«سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ» (البخاري ٥٣٧٦). وإن نسيت: «بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ».', '« Dis bismillah, mange de la main droite, et ce qui est devant toi » (Boukhari 5376). En cas d’oubli : «بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ».') },
                    { title: t('Never criticise food', 'لا تعب طعامًا', 'Ne jamais critiquer un plat'), text: t('“The Prophet ﷺ never found fault with food: if he liked it he ate it, and if not he left it” (Bukhari 3563).', '«مَا عَابَ النَّبِيُّ ﷺ طَعَامًا قَطُّ، إِنِ اشْتَهَاهُ أَكَلَهُ، وَإِلَّا تَرَكَهُ» (البخاري ٣٥٦٣).', '« Le Prophète ﷺ n’a jamais critiqué un plat : s’il l’aimait il le mangeait, sinon il le laissait » (Boukhari 3563).') },
                    { title: t('Waste nothing', 'لا تُسرف', 'Ne rien gaspiller'), text: t('Lick your fingers and clean the plate: you do not know which part holds the blessing (Muslim 2033).', 'العق أصابعك وامسح الصحفة: فإنك لا تدري في أي طعامك البركة (مسلم ٢٠٣٣).', 'Léchez vos doigts et nettoyez l’assiette : vous ne savez pas où se trouve la bénédiction (Mouslim 2033).') },
                    { title: t('Praise Him after', 'احمد الله بعده', 'Le louer après'), text: t('“Allah is pleased with the servant who eats and praises Him for it” (Muslim 2734): «الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ» (al-Tirmidhi 3458).', '«إِنَّ اللَّهَ لَيَرْضَى عَنِ الْعَبْدِ أَنْ يَأْكُلَ الْأَكْلَةَ فَيَحْمَدَهُ عَلَيْهَا» (مسلم ٢٧٣٤): «الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ» (الترمذي ٣٤٥٨).', '« Allah agrée le serviteur qui mange et L’en loue » (Mouslim 2734) : «الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ» (at-Tirmidhi 3458).') }
                ] },
                { links: [{ href: '/at-taam-al-halal/', icon: 'restaurant', label: t('Halal food', 'الطعام الحلال', 'La nourriture halal') }] }
            ]
        },
        {
            id: 'sleep', icon: 'bedtime', title: t('Sleep early, sleep little', 'نوم مبكر وقليل', 'Dormir tôt, dormir peu'),
            blocks: [
                H('“He disliked sleeping before ʿIsha and talking after it.”',
                    '«كَانَ يَكْرَهُ النَّوْمَ قَبْلَهَا وَالْحَدِيثَ بَعْدَهَا».',
                    '« Il n’aimait pas dormir avant ʿIcha ni parler après. »',
                    t('Bukhari 547 (Abu Barza)', 'البخاري ٥٤٧ (أبو برزة)', 'Boukhari 547 (Abou Barza)')),
                { list: [
                    t('With wudu, on the right side, with the duʿas of sleep (Bukhari 247).', 'على وضوء، وعلى الشق الأيمن، مع أذكار النوم (البخاري ٢٤٧).', 'Avec les ablutions, sur le côté droit, avec les invocations du sommeil (Boukhari 247).'),
                    t('“The prayer most loved by Allah is the prayer of Dawud: he slept half the night, stood a third, and slept a sixth” (Bukhari 1131).', '«أَحَبُّ الصَّلَاةِ إِلَى اللَّهِ صَلَاةُ دَاوُدَ، كَانَ يَنَامُ نِصْفَ اللَّيْلِ وَيَقُومُ ثُلُثَهُ وَيَنَامُ سُدُسَهُ» (البخاري ١١٣١).', '« La prière la plus aimée d’Allah est celle de Dawoud : il dormait la moitié de la nuit, priait un tiers et dormait un sixième » (Boukhari 1131).'),
                    t('A short nap in the middle of the day (qaylula) makes the night easier.', 'والقيلولة في وسط النهار تُعين على قيام الليل.', 'Une courte sieste en milieu de journée (qaylula) facilite la nuit.')
                ] },
                { links: [{ href: '/rafiq-an-nawm/', icon: 'bedtime', label: t('Bedtime companion', 'رفيق النوم', 'Compagnon du coucher') }] }
            ]
        },
        {
            id: 'night', icon: 'mode_night', title: t('Rise to pray and call on Him', 'القيام والدعاء', 'Se lever pour prier et invoquer'),
            blocks: [
                { verse: [73, 1, 4] },
                { list: [
                    t('In the last third, Allah asks: “Who is calling Me, that I may answer him?” (Bukhari 1145). Ask then for what matters most.', 'في الثلث الأخير يقول الله: «مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ؟» (البخاري ١١٤٥). فاسأل حينها أهمّ حاجاتك.', 'Au dernier tiers, Allah demande : « Qui M’invoque, que Je l’exauce ? » (Boukhari 1145). Demandez alors l’essentiel.'),
                    t('Two light rakʿas, then two by two as you can, then the Witr.', 'ركعتان خفيفتان، ثم مثنى مثنى ما استطعت، ثم الوتر.', 'Deux rakʿas légères, puis deux par deux selon vos forces, puis le Witr.'),
                    t('Then sit for the istighfar of the sahar before Fajr (3:17).', 'ثم اجلس للاستغفار بالأسحار قبل الفجر (آل عمران ١٧).', 'Puis asseyez-vous pour l’istighfar de l’aube avant le Fajr (3:17).')
                ] },
                { check: { id: 'sunan.day', items: [
                    { text: t('I stopped eating before I was full', 'قمت عن الطعام قبل الشبع', 'J’ai arrêté de manger avant d’être rassasié'), tag: 'sunnah' },
                    { text: t('I slept soon after ʿIsha', 'نمت بعد العشاء بقليل', 'Je me suis couché peu après ʿIcha'), tag: 'sunnah' },
                    { text: t('I rose in the last third and prayed', 'قمت في الثلث الأخير وصليت', 'Je me suis levé au dernier tiers et j’ai prié'), tag: 'sunnah' },
                    { text: t('I made a duʿa I truly needed', 'دعوت بحاجة حقيقية', 'J’ai fait une invocation dont j’avais vraiment besoin'), tag: 'sunnah' }
                ] } },
                { links: [{ href: '/qiyam-al-layl/', icon: 'mode_night', label: t('Night prayer', 'قيام الليل', 'La prière de la nuit') }] }
            ]
        }
    ]
};

makeGuideApp('sunan', DOC, { ar: 'سنن الطعام والنوم والليل', en: 'Food, sleep and the night', fr: 'Repas, sommeil et nuit' }, { saveProgress });
