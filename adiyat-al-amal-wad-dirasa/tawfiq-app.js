import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Duʿas for work, study and worry (أدعية العمل والدراسة والهم): leaving home, provision, learning and exams,
// worry and distress, and decisions (istikhara), each from the Quran or an authentic hadith.
const d = (text, ref) => ({ hadith: { text, ref } });

const DOC = {
    lead: t('Take the means, then leave the outcome to Allah. Say these before you go out, before you study, and when worry comes.',
        'خذ بالأسباب ثم فوّض الأمر لله. قلها قبل أن تخرج، وقبل أن تذاكر، وإذا نزل بك الهمّ.',
        'Prenez les moyens, puis remettez l’issue à Allah. Dites-les avant de sortir, avant d’étudier, et quand l’inquiétude vient.'),
    sections: [
        {
            id: 'out', icon: 'door_open', title: t('Leaving home', 'عند الخروج من البيت', 'En sortant de chez soi'),
            blocks: [
                d(t('«بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» “In the name of Allah, I rely on Allah, there is no might nor power except by Allah.” It is said to him: “You are guided, sufficed and protected”, and Shaytan turns away from him.', '«بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ»، يقال له: «هُدِيتَ وَكُفِيتَ وَوُقِيتَ»، وتنحّى عنه الشيطان.', '«بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» « Au nom d’Allah, je m’en remets à Allah, il n’y a de force ni de puissance qu’en Allah. » On lui dit : « Tu es guidé, suffi et protégé », et Satan s’écarte de lui.'), t('Abu Dawud 5095, al-Tirmidhi 3426 (Anas)', 'أبو داود ٥٠٩٥، الترمذي ٣٤٢٦ (أنس)', 'Abou Daoud 5095, at-Tirmidhi 3426 (Anas)')),
                d(t('«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ» “O Allah, I seek refuge in You from going astray or being led astray, from slipping or being made to slip, from wronging or being wronged, from acting foolishly or being treated foolishly.”', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ».', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ» « Ô Allah, je cherche refuge auprès de Toi contre l’égarement, le faux pas, l’injustice commise ou subie, et la sottise. »'), t('Abu Dawud 5094 (Umm Salama)', 'أبو داود ٥٠٩٤ (أم سلمة)', 'Abou Daoud 5094 (Oumm Salama)'))
            ]
        },
        {
            id: 'work', icon: 'work', title: t('Work and provision', 'العمل والرزق', 'Le travail et la subsistance'),
            blocks: [
                d(t('After Fajr: «اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا» “O Allah, I ask You for beneficial knowledge, good provision and accepted deeds.”', 'بعد صلاة الفجر: «اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا».', 'Après le Fajr : «اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا» « Ô Allah, je Te demande une science utile, une subsistance pure et des œuvres acceptées. »'), t('Ibn Majah 925 (Umm Salama)', 'ابن ماجه ٩٢٥ (أم سلمة)', 'Ibn Maja 925 (Oumm Salama)')),
                d(t('«اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ» “O Allah, suffice me with what You made lawful against what You forbade, and make me free of need of all but You.”', '«اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ».', '«اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ» « Ô Allah, suffis-moi par le licite contre l’illicite, et enrichis-moi par Ta grâce de tout autre que Toi. »'), t('al-Tirmidhi 3563 (ʿAli)', 'الترمذي ٣٥٦٣ (علي)', 'at-Tirmidhi 3563 (ʿAli)')),
                { list: [
                    t('“No one has eaten better food than what he ate from the work of his hands” (Bukhari 2072).', '«مَا أَكَلَ أَحَدٌ طَعَامًا قَطُّ خَيْرًا مِنْ أَنْ يَأْكُلَ مِنْ عَمَلِ يَدِهِ» (البخاري ٢٠٧٢).', '« Nul n’a jamais mangé meilleure nourriture que celle du travail de ses mains » (Boukhari 2072).'),
                    t('“If you relied on Allah as He should be relied on, He would provide for you as He provides for the birds: they go out hungry in the morning and return full” (al-Tirmidhi 2344).', '«لَوْ أَنَّكُمْ تَوَكَّلْتُمْ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُمْ كَمَا يَرْزُقُ الطَّيْرَ، تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا» (الترمذي ٢٣٤٤).', '« Si vous vous en remettiez à Allah comme il se doit, Il vous nourrirait comme Il nourrit les oiseaux : ils partent affamés le matin et reviennent rassasiés » (at-Tirmidhi 2344).')] }
            ]
        },
        {
            id: 'study', icon: 'school', title: t('Study and exams', 'الدراسة والامتحان', 'Les études et les examens'),
            blocks: [
                { verse: [20, 25, 28] },
                { verse: [20, 114] },
                d(t('«اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا» “O Allah, benefit me with what You taught me, teach me what benefits me, and increase me in knowledge.”', '«اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا».', '«اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا» « Ô Allah, fais-moi profiter de ce que Tu m’as appris, apprends-moi ce qui m’est utile, et accrois ma science. »'), t('al-Tirmidhi 3599, Ibn Majah 251 (Abu Hurayra)', 'الترمذي ٣٥٩٩، ابن ماجه ٢٥١ (أبو هريرة)', 'at-Tirmidhi 3599, Ibn Maja 251 (Abou Hourayra)')),
                d(t('When it is hard: «اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا» “O Allah, nothing is easy except what You make easy, and You make the hard easy when You will.”', 'إذا صعب عليك أمر: «اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا».', 'Quand c’est difficile : «اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا» « Ô Allah, rien n’est facile sauf ce que Tu rends facile, et Tu rends le difficile facile quand Tu le veux. »'), t('Ibn Hibban 974 (Anas), graded sahih by al-Albani', 'ابن حبان ٩٧٤ (أنس)، وصححه الألباني', 'Ibn Hibban 974 (Anas), jugé authentique par al-Albani')),
                { p: t('“Whoever takes a path seeking knowledge, Allah makes easy for him a path to Paradise” (Muslim 2699). Revise, sleep well, then trust Allah with the result.', '«مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ» (مسلم ٢٦٩٩). راجع، ونم جيداً، ثم توكّل على الله في النتيجة.', '« Celui qui emprunte un chemin pour chercher la science, Allah lui facilite un chemin vers le Paradis » (Mouslim 2699). Révisez, dormez bien, puis confiez le résultat à Allah.') }
            ]
        },
        {
            id: 'worry', icon: 'psychiatry', title: t('Do not worry', 'لا تحزن', 'Ne vous inquiétez pas'),
            blocks: [
                { verse: [65, 2, 3] },
                d(t('He ﷺ often said: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ» “O Allah, I seek refuge in You from worry and grief, helplessness and laziness, miserliness and cowardice, the burden of debt and being overpowered by men.”', 'كان ﷺ يكثر أن يقول: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ».', 'Il ﷺ disait souvent : «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ» « Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l’impuissance et la paresse, l’avarice et la lâcheté, le poids de la dette et la domination des hommes. »'), t('Bukhari 6369 (Anas)', 'البخاري ٦٣٦٩ (أنس)', 'Boukhari 6369 (Anas)')),
                d(t('«اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ» “O Allah, it is Your mercy I hope for: do not leave me to myself for the blink of an eye, and set right all my affairs. There is no god but You.”', '«اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ».', '«اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ» « Ô Allah, c’est Ta miséricorde que j’espère : ne m’abandonne pas à moi-même un clin d’œil, et arrange toutes mes affaires. Nulle divinité sauf Toi. »'), t('Abu Dawud 5090 (Abu Bakra)', 'أبو داود ٥٠٩٠ (أبو بكرة)', 'Abou Daoud 5090 (Abou Bakra)')),
                d(t('In distress: «لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ».', 'عند الكرب: «لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ».', 'Dans l’angoisse : «لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ».'), t('Bukhari 6346, Muslim 2730 (Ibn ʿAbbas)', 'البخاري ٦٣٤٦، مسلم ٢٧٣٠ (ابن عباس)', 'Boukhari 6346, Mouslim 2730 (Ibn ʿAbbas)')),
                { tip: t('“Strive for what benefits you, seek Allah’s help and do not give up. If something befalls you, do not say ‘if only I had…’, but say: Allah decreed, and He did what He willed” (Muslim 2664).', '«احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ، وَإِنْ أَصَابَكَ شَيْءٌ فَلَا تَقُلْ: لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا، وَلَكِنْ قُلْ: قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ» (مسلم ٢٦٦٤).', '« Recherche ce qui t’est utile, demande l’aide d’Allah et ne baisse pas les bras. Si quelque chose t’atteint, ne dis pas “si j’avais…”, mais dis : Allah l’a décrété, et Il fait ce qu’Il veut » (Mouslim 2664).'), icon: 'favorite' }
            ]
        },
        {
            id: 'decide', icon: 'alt_route', title: t('A decision: the istikhara', 'عند القرار: الاستخارة', 'Une décision : l’istikhara'),
            blocks: [
                { p: t('A new job, a field of study, a move: pray two rakʿas other than the obligatory, then say the duʿa of istikhara, naming your matter, and go ahead with what Allah makes easy (Bukhari 1162, Jabir).', 'عمل جديد أو تخصص أو انتقال: صلِّ ركعتين من غير الفريضة، ثم ادعُ بدعاء الاستخارة وسمِّ حاجتك، وامضِ فيما ييسّره الله (البخاري ١١٦٢، جابر).', 'Un nouvel emploi, une filière, un déménagement : priez deux rakʿas hors obligatoire, puis dites l’invocation de l’istikhara en nommant votre affaire, et avancez dans ce qu’Allah facilite (Boukhari 1162, Jabir).') },
                { links: [{ href: '/hisn-al-muslim/?ch=26&d=74', icon: 'shield_moon', label: t('The istikhara in Hisn al-Muslim', 'الاستخارة في حصن المسلم', 'L’istikhara dans la Citadelle du musulman') }, { href: '/qalaq-ar-rizq/', icon: 'spa', label: t('Worry about provision', 'قلق الرزق', 'L’inquiétude pour la subsistance') }, { href: '/adiya-hasab-al-hal/', icon: 'collections_bookmark', label: t('Du’as by need', 'أدعية حسب الحاجة', 'Douas par besoin') }] }
            ]
        }
    ]
};

makeGuideApp('tawfiq', DOC, { ar: 'أدعية العمل والدراسة', en: 'Duʿas for work and study', fr: 'Invocations pour le travail et les études' }, { saveProgress });
