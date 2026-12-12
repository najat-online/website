import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// When a hardship comes (الابتلاء): it is a test from Allah, not a sign that He hates you. Instead of «why me?»,
// say «inna lillah» and praise Him. What a trial is for, the prophets who were tested, what to say and do,
// and why no one may call another's hardship a punishment.
const d = (text, ref) => ({ hadith: { text, ref } });

const DOC = {
    lead: t('A hardship is a test from Allah, not a sign that He has abandoned you. Do not ask “why me?”: say “To Allah we belong”, praise Him, and be patient.',
        'المصيبة ابتلاء من الله، لا علامة على أنه تخلّى عنك. فلا تقل: «لماذا أنا؟»، بل قل: «إنا لله وإنا إليه راجعون»، واحمده، واصبر.',
        'L’épreuve est un test d’Allah, pas le signe qu’Il vous a abandonné. Ne demandez pas « pourquoi moi ? » : dites « Nous sommes à Allah », louez-Le, et patientez.'),
    sections: [
        {
            id: 'test', icon: 'quiz', title: t('Life is a test', 'الحياة ابتلاء', 'La vie est une épreuve'),
            blocks: [
                { verse: [67, 2] },
                { verse: [2, 155, 157] },
                { verse: [21, 35] },
                { p: t('Good and hardship are both tests: wealth tests gratitude, loss tests patience. No one is left without a trial (29:2).', 'الخير والشر كلاهما ابتلاء: المال يختبر الشكر، والفقد يختبر الصبر، ولا يُترك أحد بلا ابتلاء (العنكبوت: ٢).', 'Le bien comme l’épreuve sont des tests : la richesse éprouve la gratitude, la perte la patience. Personne n’est laissé sans épreuve (29:2).') }
            ]
        },
        {
            id: 'love', icon: 'favorite', title: t('A sign of love, not of hate', 'علامة محبة لا بغض', 'Un signe d’amour, non de rejet'),
            blocks: [
                d(t('“The greatest reward comes with the greatest trial. When Allah loves a people He tests them: whoever accepts it has His pleasure, whoever is angry has His anger.”', '«إِنَّ عِظَمَ الْجَزَاءِ مَعَ عِظَمِ الْبَلَاءِ، وَإِنَّ اللَّهَ إِذَا أَحَبَّ قَوْمًا ابْتَلَاهُمْ، فَمَنْ رَضِيَ فَلَهُ الرِّضَا، وَمَنْ سَخِطَ فَلَهُ السُّخْطُ».', '« La plus grande récompense va avec la plus grande épreuve. Quand Allah aime des gens, Il les éprouve : qui accepte a Son agrément, qui s’irrite a Sa colère. »'), t('al-Tirmidhi 2396 (Anas)', 'الترمذي ٢٣٩٦ (أنس)', 'at-Tirmidhi 2396 (Anas)')),
                d(t('Asked who is tested most severely, he ﷺ said: “The prophets, then the best, then the next best. A man is tested according to his religion.”', 'سُئل ﷺ: أي الناس أشد بلاءً؟ قال: «الْأَنْبِيَاءُ، ثُمَّ الْأَمْثَلُ فَالْأَمْثَلُ، فَيُبْتَلَى الرَّجُلُ عَلَى حَسَبِ دِينِهِ».', 'Interrogé sur ceux qui sont le plus durement éprouvés, il ﷺ dit : « Les prophètes, puis les meilleurs, puis les suivants. L’homme est éprouvé selon sa religion. »'), t('al-Tirmidhi 2398, Ibn Majah 4023 (Saʿd)', 'الترمذي ٢٣٩٨، ابن ماجه ٤٠٢٣ (سعد)', 'at-Tirmidhi 2398, Ibn Maja 4023 (Saʿd)')),
                { list: [
                    t('“Whomever Allah wants good for, He tests with hardship” (Bukhari 5645).', '«مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُصِبْ مِنْهُ» (البخاري ٥٦٤٥).', '« Celui à qui Allah veut du bien, Il l’éprouve » (Boukhari 5645).'),
                    t('“No fatigue, illness, worry, grief, harm or sorrow befalls a Muslim, not even a thorn that pricks him, but Allah wipes away some of his sins by it” (Bukhari 5641, Muslim 2573).', '«مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حُزْنٍ وَلَا أَذًى وَلَا غَمٍّ، حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ» (البخاري ٥٦٤١، مسلم ٢٥٧٣).', '« Nulle fatigue, maladie, souci, tristesse, mal ou chagrin n’atteint le musulman, pas même une épine qui le pique, sans qu’Allah n’efface par là de ses péchés » (Boukhari 5641, Mouslim 2573).'),
                    t('“A servant may have a rank with Allah he cannot reach by his deeds, so Allah tests him in his body, his wealth or his children until he reaches it” (Abu Dawud 3090).', '«إِنَّ الْعَبْدَ إِذَا سَبَقَتْ لَهُ مِنَ اللَّهِ مَنْزِلَةٌ لَمْ يَبْلُغْهَا بِعَمَلِهِ، ابْتَلَاهُ اللَّهُ فِي جَسَدِهِ أَوْ فِي مَالِهِ أَوْ فِي وَلَدِهِ… حَتَّى يُبْلِغَهُ الْمَنْزِلَةَ» (أبو داود ٣٠٩٠).', '« Le serviteur peut avoir auprès d’Allah un rang que ses œuvres n’atteignent pas : Allah l’éprouve alors dans son corps, ses biens ou ses enfants jusqu’à ce qu’il l’atteigne » (Abou Daoud 3090).')] }
            ]
        },
        {
            id: 'whyme', icon: 'help', title: t('Not “why me?”', 'لا تقل: لماذا أنا؟', 'Pas « pourquoi moi ? »'),
            blocks: [
                { verse: [21, 23] },
                { list: [
                    t('“Why me?” looks at the hardship; the believer looks at the One who sent it, and knows He is Wise and Merciful.', '«لماذا أنا؟» ينظر إلى المصيبة، والمؤمن ينظر إلى من قدّرها، ويعلم أنه حكيم رحيم.', '« Pourquoi moi ? » regarde l’épreuve ; le croyant regarde Celui qui l’a envoyée, et sait qu’Il est Sage et Miséricordieux.'),
                    t('“Perhaps you dislike a thing and it is good for you” (2:216).', '«وَعَسَى أَنْ تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَكُمْ» (البقرة: ٢١٦).', '« Il se peut que vous détestiez une chose alors qu’elle est un bien pour vous » (2:216).'),
                    t('Ask instead: “What does Allah want from me now?” — patience, prayer, turning back to Him, helping others in the same pain.', 'واسأل بدلاً منها: «ماذا يريد الله مني الآن؟» — الصبر والصلاة والرجوع إليه وإعانة من يقاسون ألمك.', 'Demandez plutôt : « Qu’attend Allah de moi maintenant ? » — patience, prière, retour à Lui, aide à ceux qui souffrent pareil.'),
                    t('Look at those below you, not those above, so you do not belittle Allah’s blessings on you (Muslim 2963).', 'انظر إلى من هو أسفل منك ولا تنظر إلى من هو فوقك، فهو أجدر ألا تزدري نعمة الله عليك (مسلم ٢٩٦٣).', 'Regardez ceux qui ont moins que vous, pas ceux qui ont plus, afin de ne pas mépriser les bienfaits d’Allah sur vous (Mouslim 2963).'),
                    t('“How amazing is the affair of the believer: all of it is good. If good comes he is grateful, and that is good for him; if harm comes he is patient, and that is good for him” (Muslim 2999).', '«عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ… إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ» (مسلم ٢٩٩٩).', '« Étonnante est l’affaire du croyant : tout pour lui est un bien. S’il lui arrive du bien, il remercie, et c’est un bien ; s’il lui arrive un mal, il patiente, et c’est un bien » (Mouslim 2999).')] }
            ]
        },
        {
            id: 'say', icon: 'record_voice_over', title: t('What to say', 'ماذا تقول', 'Que dire'),
            blocks: [
                d(t('«إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرًا مِنْهَا» “To Allah we belong and to Him we return. O Allah, reward me in my hardship and replace it for me with something better.” Umm Salama said it when Abu Salama died, and Allah gave her the Prophet ﷺ.', '«إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرًا مِنْهَا». قالتها أم سلمة لما مات أبو سلمة، فأخلف الله لها رسول الله ﷺ.', '«إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرًا مِنْهَا» « Nous sommes à Allah et à Lui nous retournons. Ô Allah, récompense-moi dans mon épreuve et donne-moi mieux en échange. » Oumm Salama la dit à la mort d’Abou Salama, et Allah lui donna le Prophète ﷺ.'), t('Muslim 918 (Umm Salama)', 'مسلم ٩١٨ (أم سلمة)', 'Mouslim 918 (Oumm Salama)')),
                { list: [
                    t('When something displeased him he said «الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ» “Praise be to Allah in every state” (Ibn Majah 3803).', 'كان ﷺ إذا رأى ما يكره قال: «الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ» (ابن ماجه ٣٨٠٣).', 'Face à ce qui lui déplaisait il disait «الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ» « Louange à Allah en toute situation » (Ibn Maja 3803).'),
                    t('When a believer’s child dies and he praises Allah and says “inna lillah”, Allah says: “Build for My servant a house in Paradise and call it the House of Praise” (al-Tirmidhi 1021).', 'إذا مات ولد العبد فحمد الله واسترجع، قال الله: «ابْنُوا لِعَبْدِي بَيْتًا فِي الْجَنَّةِ، وَسَمُّوهُ بَيْتَ الْحَمْدِ» (الترمذي ١٠٢١).', 'Quand l’enfant d’un croyant meurt et qu’il loue Allah et dit « inna lillah », Allah dit : « Bâtissez pour Mon serviteur une maison au Paradis et appelez-la la Maison de la louange » (at-Tirmidhi 1021).'),
                    t('“Patience is at the first blow” (Bukhari 1283): the first moment counts most.', '«إِنَّمَا الصَّبْرُ عِنْدَ الصَّدْمَةِ الْأُولَى» (البخاري ١٢٨٣).', '« La patience, c’est au premier choc » (Boukhari 1283) : le premier instant compte le plus.')] }
            ]
        },
        {
            id: 'prophets', icon: 'auto_stories', title: t('The prophets were tested', 'ابتُلي الأنبياء', 'Les prophètes furent éprouvés'),
            blocks: [
                { cards: [
                    { icon: 'healing', title: t('Ayyub', 'أيوب', 'Ayyoub'), text: t('Illness and the loss of family and wealth for years; he said only: “Harm has touched me, and You are the Most Merciful of the merciful” (21:83–84) — and Allah gave it all back and more.', 'مرض وفقد للأهل والمال سنين، فما قال إلا: «أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ» (الأنبياء: ٨٣–٨٤)، فردّ الله عليه ذلك ومثله معه.', 'La maladie et la perte de sa famille et de ses biens durant des années ; il dit seulement : « Le mal m’a touché, et Tu es le plus Miséricordieux des miséricordieux » (21:83–84) — et Allah lui rendit tout, et plus.') },
                    { icon: 'visibility_off', title: t('Yaʿqub', 'يعقوب', 'Yaʿqoub'), text: t('Lost Yusuf, then Binyamin: “Beautiful patience” (12:18), “I complain of my grief only to Allah” (12:86), “Do not despair of the mercy of Allah” (12:87).', 'فقد يوسف ثم بنيامين: «فَصَبْرٌ جَمِيلٌ» (يوسف: ١٨)، «إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ» (٨٦)، «وَلَا تَيْأَسُوا مِنْ رَوْحِ اللَّهِ» (٨٧).', 'Il perdit Youssouf, puis Binyamin : « Belle patience » (12:18), « Je ne me plains qu’à Allah de mon chagrin » (12:86), « Ne désespérez pas de la miséricorde d’Allah » (12:87).') },
                    { icon: 'favorite', title: t('Muhammad ﷺ', 'محمد ﷺ', 'Mouhammad ﷺ'), text: t('He lost his parents, his wife Khadija, his uncle and six of his seven children, and said at Ibrahim’s death: “The eye weeps and the heart grieves, and we say only what pleases our Lord” (Bukhari 1303).', 'فقد والديه وزوجه خديجة وعمّه وستة من أولاده السبعة، وقال عند موت إبراهيم: «إِنَّ الْعَيْنَ تَدْمَعُ وَالْقَلْبَ يَحْزَنُ، وَلَا نَقُولُ إِلَّا مَا يَرْضَى رَبُّنَا» (البخاري ١٣٠٣).', 'Il perdit ses parents, son épouse Khadija, son oncle et six de ses sept enfants, et dit à la mort d’Ibrahim : « L’œil pleure et le cœur s’attriste, et nous ne disons que ce qui agrée notre Seigneur » (Boukhari 1303).') }] },
                { tip: t('Tears and grief are not impatience: complaining to Allah is allowed, complaining about Allah is not.', 'الدمع والحزن ليسا من الجزع: والشكوى إلى الله مشروعة، والشكوى من الله ممنوعة.', 'Les larmes et le chagrin ne sont pas de l’impatience : se plaindre à Allah est permis, se plaindre d’Allah ne l’est pas.'), icon: 'water_drop' }
            ]
        },
        {
            id: 'punish', icon: 'balance', title: t('Test or punishment?', 'ابتلاء أم عقوبة؟', 'Épreuve ou châtiment ?'),
            blocks: [
                { list: [
                    t('For the believer, a hardship is a test that raises his rank or wipes away sins: a mercy, even when it hurts.', 'المصيبة في حق المؤمن ابتلاء يرفع درجته أو يكفّر خطاياه: رحمة وإن آلمت.', 'Pour le croyant, l’épreuve élève son rang ou efface ses péchés : une miséricorde, même douloureuse.'),
                    t('The Quran also says “whatever misfortune befalls you is for what your hands have earned, and He pardons much” (42:30): the answer is the same — repentance, patience, and hope.', 'ويقول القرآن: «وَمَا أَصَابَكُمْ مِنْ مُصِيبَةٍ فَبِمَا كَسَبَتْ أَيْدِيكُمْ وَيَعْفُو عَنْ كَثِيرٍ» (الشورى: ٣٠)، والجواب واحد: التوبة والصبر والرجاء.', 'Le Coran dit aussi « tout malheur qui vous atteint est dû à ce que vos mains ont acquis, et Il pardonne beaucoup » (42:30) : la réponse est la même — repentir, patience et espoir.'),
                    t('Never call another person’s disaster a punishment: Ayyub was the best of his people and the most tested. That knowledge belongs to Allah alone.', 'ولا تحكم على مصيبة غيرك بأنها عقوبة: فأيوب كان خير قومه وأشدّهم بلاءً، وذلك علم لا يعلمه إلا الله.', 'Ne dites jamais que le malheur d’autrui est un châtiment : Ayyoub était le meilleur des siens et le plus éprouvé. Ce savoir n’appartient qu’à Allah.'),
                    t('Take the means: treat the illness — “Allah sent down no disease without sending a cure” (Bukhari 5678) — rebuild, ask for help, and help others.', 'وخذ بالأسباب: تداوَ، فـ«مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً» (البخاري ٥٦٧٨)، وأعد البناء، واطلب العون، وأعن غيرك.', 'Prenez les moyens : soignez-vous — « Allah n’a fait descendre aucune maladie sans en faire descendre le remède » (Boukhari 5678) — reconstruisez, demandez de l’aide, et aidez les autres.')] }
            ]
        },
        {
            id: 'duas', icon: 'volunteer_activism', title: t('Duʿas in hardship', 'أدعية عند البلاء', 'Invocations dans l’épreuve'),
            blocks: [
                d(t('«لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ».', '«لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ».', '«لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ».'), t('The duʿa of distress — Bukhari 6346, Muslim 2730', 'دعاء الكرب — البخاري ٦٣٤٦، مسلم ٢٧٣٠', 'L’invocation de l’angoisse — Boukhari 6346, Mouslim 2730')),
                d(t('«حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ» — said by Ibrahim when thrown into the fire, and by Muhammad ﷺ when told the enemy had gathered (3:173).', '«حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ»: قالها إبراهيم حين أُلقي في النار، وقالها محمد ﷺ حين قيل له إن الناس قد جمعوا لكم (آل عمران: ١٧٣).', '«حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ» — dite par Ibrahim jeté au feu, et par Mouhammad ﷺ quand on lui annonça que l’ennemi s’était rassemblé (3:173).'), t('Bukhari 4563 (Ibn ʿAbbas)', 'البخاري ٤٥٦٣ (ابن عباس)', 'Boukhari 4563 (Ibn ʿAbbas)')),
                { links: [
                    { href: '/as-sabr-war-rida/', icon: 'hourglass_top', label: t('Patience', 'الصبر والرضا', 'La patience') },
                    { href: '/tibb-al-qulub/', icon: 'health_and_safety', label: t('Medicine of the hearts', 'طب القلوب', 'La médecine des cœurs') },
                    { href: '/dua-yunus/', icon: 'water', label: t('The duʿa of Yunus', 'دعاء يونس', 'La doua de Younous') },
                    { href: '/adiya-hasab-al-hal/', icon: 'collections_bookmark', label: t('Du’as by need', 'أدعية حسب الحاجة', 'Douas par besoin') },
                    { href: '/al-janaza/', icon: 'deceased', label: t('The funeral', 'الجنازة', 'Les funérailles') }] }
            ]
        }
    ]
};

makeGuideApp('ibtila', DOC, { ar: 'الابتلاء', en: 'When hardship comes', fr: 'Quand l’épreuve arrive' }, { saveProgress });
