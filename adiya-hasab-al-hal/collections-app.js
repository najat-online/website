import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Du'a collections by need: anxiety, hardship, forgiveness, sleep and protection, morning and evening, illness,
// epidemics, war, being wronged, loss, the death of a child or a parent, facing death, sudden death, losing a job,
// trade, joy and a birth. Hadith numbers checked in /api/hadith.
// Quranic du'as are drawn from /api/quran; the Prophet's ﷺ with their reference (each opens the hadith).
// Themes after niyatapp.com/collections.
const H = (text, ref) => ({ hadith: { text, ref } });
const V = (...r) => ({ verse: r });

const DOC = {
    lead: t('Du’as from the Quran and the Sunnah, gathered by what you are going through. Pick the one your heart needs today.',
        'أدعية من القرآن والسنة مجموعة بحسب حالك. اختر ما يحتاجه قلبك اليوم.',
        'Des invocations du Coran et de la Sunna, rassemblées selon ce que vous vivez. Prenez celle dont votre cœur a besoin aujourd’hui.'),
    sections: [
        {
            id: 'anxiety', icon: 'psychology', title: t('Anxiety and stress', 'القلق والضغط', 'Anxiété et stress'),
            blocks: [
                H(t('“O Allah, I seek refuge in You from worry and grief, from weakness and laziness, from miserliness and cowardice, from the burden of debt and from being overpowered by men.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l’impuissance et la paresse, l’avarice et la lâcheté, le poids de la dette et la domination des hommes. »'),
                    t('Bukhari 6363 (Anas)', 'البخاري ٦٣٦٣ (أنس)', 'Boukhari 6363 (Anas)')),
                V(20, 25, 28), V(3, 8), V(10, 85, 86), V(18, 10), V(2, 286),
                H(t('“O Allah, I ask You for wellbeing in this world and the next.”', '«اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ».', '« Ô Allah, je Te demande le bien-être dans ce monde et dans l’au-delà. »'),
                    t('Abu Dawud 5074 (Ibn ʿUmar)', 'أبو داود ٥٠٧٤ (ابن عمر)', 'Abou Daoud 5074 (Ibn ʿOmar)'))
            ]
        },
        {
            id: 'hardship', icon: 'landslide', title: t('Depression and hardship', 'الكرب والشدة', 'Détresse et épreuve'),
            blocks: [
                H(t('In distress he ﷺ said: “There is no god but Allah, the Mighty, the Forbearing. There is no god but Allah, Lord of the mighty Throne. There is no god but Allah, Lord of the heavens, Lord of the earth and Lord of the noble Throne.”',
                    'كان ﷺ يقول عند الكرب: «لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ».',
                    'Dans la détresse il ﷺ disait : « Pas de dieu sauf Allah, l’Immense, le Longanime. Pas de dieu sauf Allah, Seigneur du Trône immense. Pas de dieu sauf Allah, Seigneur des cieux, Seigneur de la terre et Seigneur du noble Trône. »'),
                    t('Bukhari 6346 (Ibn ʿAbbas)', 'البخاري ٦٣٤٦ (ابن عباس)', 'Boukhari 6346 (Ibn ʿAbbas)')),
                H(t('“O Allah, it is Your mercy I hope for, so do not leave me to myself for the blink of an eye, and set right all my affairs. There is no god but You.”',
                    '«اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ».',
                    '« Ô Allah, c’est Ta miséricorde que j’espère ; ne m’abandonne pas à moi-même le temps d’un clin d’œil, et arrange toutes mes affaires. Pas de dieu sauf Toi. »'),
                    t('Abu Dawud 5090 (Abu Bakra)', 'أبو داود ٥٠٩٠ (أبو بكرة)', 'Abou Daoud 5090 (Abou Bakra)')),
                V(21, 87, 88), V(3, 173), V(2, 156),
                { links: [{ href: '/dua-yunus/', icon: 'water', label: t('The dua of Yunus', 'دعاء يونس', 'L’invocation de Younous') }, { href: '/qalaq-ar-rizq/', icon: 'spa', label: t('Worry about provision', 'هم الرزق', 'Le souci de la subsistance') }] }
            ]
        },
        {
            id: 'forgiveness', icon: 'healing', title: t('Forgiveness', 'المغفرة', 'Le pardon'),
            blocks: [
                V(7, 23), V(3, 193),
                H(t('“O Allah, forgive me all my sins: the small and the great, the first and the last, the open and the secret.”', '«اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ».', '« Ô Allah, pardonne-moi tous mes péchés : petits et grands, premiers et derniers, apparents et cachés. »'),
                    t('Muslim 483', 'مسلم ٤٨٣', 'Mouslim 483')),
                H(t('“O Allah, You are Pardoning, You love to pardon, so pardon me.”', '«اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي».', '« Ô Allah, Tu es Celui qui pardonne, Tu aimes le pardon, pardonne-moi. »'),
                    t('al-Tirmidhi 3513 (ʿAʾisha)', 'الترمذي ٣٥١٣ (عائشة)', 'at-Tirmidhi 3513 (ʿAïcha)')),
                { links: [{ href: '/sayyid-al-istighfar/', icon: 'workspace_premium', label: t('Sayyid al-Istighfar', 'سيد الاستغفار', 'Sayyid al-Istighfar') }] }
            ]
        },
        {
            id: 'sleep', icon: 'bedtime', title: t('Sleep and protection', 'النوم والتحصين', 'Sommeil et protection'),
            blocks: [
                H(t('“In Your name, O Allah, I die and I live.”', '«بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا».', '« En Ton nom, ô Allah, je meurs et je vis. »'), t('Bukhari 6312 (Hudhayfa)', 'البخاري ٦٣١٢ (حذيفة)', 'Boukhari 6312 (Houdhayfa)')),
                H(t('“In the name of Allah, with whose name nothing on earth or in heaven can harm, and He is the All-Hearing, the All-Knowing” — three times morning and evening, and nothing will harm him.', '«بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ» ثلاث مرات صباحاً ومساءً، لم يضره شيء.', '« Au nom d’Allah, avec le nom de qui rien ne nuit sur terre ni au ciel, et Il est l’Audient, l’Omniscient » — trois fois matin et soir, et rien ne lui nuira.'),
                    t('Abu Dawud 5088 (ʿUthman)', 'أبو داود ٥٠٨٨ (عثمان)', 'Abou Daoud 5088 (ʿOthman)')),
                H(t('“I seek refuge in the perfect words of Allah from the evil of what He created.”', '«أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ».', '« Je cherche refuge dans les paroles parfaites d’Allah contre le mal de ce qu’Il a créé. »'), t('Muslim 2708 (Khawla bint Hakim)', 'مسلم ٢٧٠٨ (خولة بنت حكيم)', 'Mouslim 2708 (Khawla bint Hakim)')),
                { p: t('Before sleeping, recite Ayat al-Kursi (2:255), the last two verses of al-Baqara (Bukhari 5009), and blow into your hands after al-Ikhlas, al-Falaq and al-Nas, wiping over your body three times (Bukhari 5017).', 'وقبل النوم اقرأ آية الكرسي (البقرة ٢٥٥)، وخواتيم البقرة (البخاري ٥٠٠٩)، وانفث في كفيك بعد الإخلاص والمعوذتين وامسح بهما جسدك ثلاثاً (البخاري ٥٠١٧).', 'Avant de dormir, récitez Ayat al-Kursi (2:255), les deux derniers versets d’al-Baqara (Boukhari 5009), et soufflez dans vos mains après al-Ikhlas, al-Falaq et an-Nas, en les passant sur le corps trois fois (Boukhari 5017).') },
                { links: [{ href: '/tafsir-ayat-al-kursi/', icon: 'shield', label: t('Ayat al-Kursi explained', 'تفسير آية الكرسي', 'Ayat al-Kursi expliqué') }] }
            ]
        },
        {
            id: 'morning-evening', icon: 'wb_twilight', title: t('Morning and evening', 'الصباح والمساء', 'Matin et soir'),
            blocks: [
                V(33, 41, 42),
                { p: t('The morning adhkar are said after Fajr until sunrise, the evening ones after ʿAsr until sunset. The full lists, with counters, are in the Morning & evening adhkar app.', 'أذكار الصباح بعد الفجر إلى طلوع الشمس، وأذكار المساء بعد العصر إلى الغروب. تجدها كاملة مع العدّاد في تطبيق أذكار الصباح والمساء.', 'Les adhkar du matin se disent après le Fajr jusqu’au lever du soleil, ceux du soir après le ʿAsr jusqu’au coucher. Les listes complètes, avec compteur, sont dans l’app Adhkar du matin et du soir.') },
                { links: [{ href: '/adhkar-as-sabah-wal-masa/', icon: 'wb_twilight', label: t('Morning & evening adhkar', 'أذكار الصباح والمساء', 'Adhkar du matin et du soir') }, { href: '/hisn-al-muslim/', icon: 'shield_moon', label: t('Hisn al-Muslim', 'حصن المسلم', 'La Citadelle du musulman') }] }
            ]
        },
        {
            id: 'illness', icon: 'sick', title: t('Illness', 'المرض', 'La maladie'),
            blocks: [
                H(t('Put your hand where it hurts and say “Bismillah” three times, then seven times: “I seek refuge in Allah and His power from the evil of what I feel and fear.”', 'ضع يدك على الذي تألم من جسدك وقل: «بِسْمِ اللَّهِ» ثلاثًا، وقل سبع مرات: «أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ».', 'Pose ta main là où tu as mal et dis « Bismillah » trois fois, puis sept fois : « Je cherche refuge auprès d’Allah et de Sa puissance contre le mal que je ressens et que je crains. »'),
                    t('Muslim 2202 (ʿUthman ibn Abi al-ʿAs)', 'مسلم ٢٢٠٢ (عثمان بن أبي العاص)', 'Mouslim 2202 (ʿOthman ibn Abi al-ʿAs)')),
                H(t('“O Allah, Lord of mankind, remove the harm and cure, You are the One who cures; there is no cure but Your cure, a cure that leaves no illness.”', '«اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا».', '« Ô Allah, Seigneur des hommes, ôte le mal et guéris, c’est Toi qui guéris ; il n’y a de guérison que Ta guérison, une guérison qui ne laisse aucune maladie. »'),
                    t('Bukhari 5743 (ʿAʾisha)', 'البخاري ٥٧٤٣ (عائشة)', 'Boukhari 5743 (ʿAʾicha)')),
                H(t('Visiting the sick, seven times: “I ask Allah the Mighty, Lord of the mighty Throne, to cure you”; and: “No harm, a purification, if Allah wills.”', 'عند عيادة المريض سبع مرات: «أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ»، و«لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ».', 'En visitant le malade, sept fois : « Je demande à Allah l’Immense, Seigneur du Trône immense, de te guérir » ; et : « Pas de mal, une purification, si Allah le veut. »'),
                    t('Abu Dawud 3106, Tirmidhi 2083; Bukhari 3616', 'أبو داود ٣١٠٦، الترمذي ٢٠٨٣؛ البخاري ٣٦١٦', 'Abou Daoud 3106, Tirmidhi 2083 ; Boukhari 3616')),
                V(21, 83, 84),
                { links: [{ href: '/al-marid/', icon: 'healing', label: t('The sick person', 'المريض', 'Le malade') }, { href: '/iyadat-al-marid/', icon: 'volunteer_activism', label: t('Visiting the sick', 'عيادة المريض', 'Visiter le malade') }, { href: '/ar-ruqya-ash-shariyya/', icon: 'shield', label: t('Ruqya', 'الرقية الشرعية', 'La roqya') }] }
            ]
        },
        {
            id: 'epidemic', icon: 'health_and_safety', title: t('Epidemics', 'الوباء', 'Les épidémies'),
            blocks: [
                H(t('“O Allah, I seek refuge in You from leprosy, madness, elephantiasis and all evil diseases.”', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ وَالْجُنُونِ وَالْجُذَامِ، وَمِنْ سَيِّئِ الْأَسْقَامِ».', '« Ô Allah, je cherche refuge auprès de Toi contre la lèpre, la folie, l’éléphantiasis et toutes les mauvaises maladies. »'),
                    t('Abu Dawud 1554 (Anas)', 'أبو داود ١٥٥٤ (أنس)', 'Abou Daoud 1554 (Anas)')),
                H(t('“If you hear of plague in a land, do not go into it; and if it breaks out where you are, do not leave it.”', '«إِذَا سَمِعْتُمْ بِالطَّاعُونِ بِأَرْضٍ فَلَا تَدْخُلُوهَا، وَإِذَا وَقَعَ بِأَرْضٍ وَأَنْتُمْ بِهَا فَلَا تَخْرُجُوا مِنْهَا».', '« Si vous entendez parler de peste dans un pays, n’y entrez pas ; et si elle éclate là où vous êtes, n’en sortez pas. »'),
                    t('Bukhari 5728 (Usama ibn Zayd)', 'البخاري ٥٧٢٨ (أسامة بن زيد)', 'Boukhari 5728 (Oussama ibn Zayd)')),
                { p: t('The believer who stays patiently in his land during an epidemic, hoping for reward and knowing that only what Allah has written will reach him, has the reward of a martyr (Bukhari 3474). Say morning and evening: «بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ…» (Abu Dawud 5088), and take the means of protection.', 'والمؤمن يمكث في بلده صابرًا محتسبًا يعلم أنه لن يصيبه إلا ما كتب الله له، له أجر شهيد (البخاري ٣٤٧٤). وقل صباحًا ومساءً: «بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ…» (أبو داود ٥٠٨٨)، وخذ بأسباب الوقاية.', 'Le croyant qui reste patiemment dans son pays pendant une épidémie, espérant la récompense et sachant que seul ce qu’Allah a écrit l’atteindra, a la récompense d’un martyr (Boukhari 3474). Dis matin et soir : «بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ…» (Abou Daoud 5088), et prends les moyens de protection.') }
            ]
        },
        {
            id: 'war', icon: 'shield', title: t('War and fear of an enemy', 'الحرب والخوف من العدو', 'La guerre et la peur de l’ennemi'),
            blocks: [
                H(t('When he ﷺ feared a people he said: “O Allah, we place You before them, and seek refuge in You from their evil.”', 'كان ﷺ إذا خاف قومًا قال: «اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ، وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ».', 'Quand il ﷺ craignait des gens, il disait : « Ô Allah, nous Te plaçons face à eux, et cherchons refuge auprès de Toi contre leur mal. »'),
                    t('Abu Dawud 1537 (Abu Musa)', 'أبو داود ١٥٣٧ (أبو موسى)', 'Abou Daoud 1537 (Abou Moussa)')),
                H(t('“O Allah, Revealer of the Book, swift in reckoning, defeat the confederates. O Allah, defeat them and shake them.”', '«اللَّهُمَّ مُنْزِلَ الْكِتَابِ، سَرِيعَ الْحِسَابِ، اهْزِمِ الْأَحْزَابَ، اللَّهُمَّ اهْزِمْهُمْ وَزَلْزِلْهُمْ».', '« Ô Allah, Révélateur du Livre, prompt dans le compte, mets en déroute les coalisés. Ô Allah, mets-les en déroute et ébranle-les. »'),
                    t('Bukhari 2933, Muslim 1742 (Ibn Abi Awfa)', 'البخاري ٢٩٣٣، مسلم ١٧٤٢ (ابن أبي أوفى)', 'Boukhari 2933, Mouslim 1742 (Ibn Abi Awfa)')),
                H(t('The boy facing the tyrant king said: “O Allah, protect me from them as You will.”', 'وقال الغلام أمام الملك الظالم: «اللَّهُمَّ اكْفِنِيهِمْ بِمَا شِئْتَ».', 'Le garçon face au roi tyran dit : « Ô Allah, protège-moi d’eux comme Tu veux. »'),
                    t('Muslim 3005 (Suhayb)', 'مسلم ٣٠٠٥ (صهيب)', 'Mouslim 3005 (Souhayb)')),
                V(2, 250), V(3, 147), V(3, 173),
                { tip: t('For the people of war and siege: pray for them by name, give what you can, and do not tire of duʿa.', 'لأهل الحرب والحصار: ادعُ لهم بأسمائهم، وأعطِ ما تستطيع، ولا تملّ الدعاء.', 'Pour les peuples en guerre ou assiégés : prie pour eux nommément, donne ce que tu peux, et ne te lasse pas de la douʿa.'), icon: 'volunteer_activism' }
            ]
        },
        {
            id: 'wronged', icon: 'balance', title: t('Being wronged', 'الظلم', 'L’injustice subie'),
            blocks: [
                H(t('“Beware the supplication of the wronged, for there is no veil between it and Allah.”', '«وَاتَّقِ دَعْوَةَ الْمَظْلُومِ، فَإِنَّهُ لَيْسَ بَيْنَهَا وَبَيْنَ اللَّهِ حِجَابٌ».', '« Crains l’invocation de l’opprimé, car il n’y a pas de voile entre elle et Allah. »'),
                    t('Bukhari 1496 (Ibn ʿAbbas)', 'البخاري ١٤٩٦ (ابن عباس)', 'Boukhari 1496 (Ibn ʿAbbas)')),
                H(t('Leaving home he ﷺ said: “O Allah, I seek refuge in You from going astray or being led astray, from slipping or being made to slip, from wronging or being wronged, from acting ignorantly or being treated so.”', 'كان ﷺ إذا خرج من بيته قال: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ».', 'En sortant de chez lui il ﷺ disait : « Ô Allah, je cherche refuge auprès de Toi contre le fait de m’égarer ou d’être égaré, de glisser ou d’être fait glisser, d’être injuste ou de subir l’injustice, d’agir en ignorant ou d’être traité ainsi. »'),
                    t('Abu Dawud 5094 (Umm Salama)', 'أبو داود ٥٠٩٤ (أم سلمة)', 'Abou Daoud 5094 (Oumm Salama)')),
                V(54, 10), V(40, 44),
                { links: [{ href: '/az-zulm/', icon: 'gavel', label: t('Injustice', 'الظلم', 'L’injustice') }, { href: '/as-sabr-war-rida/', icon: 'spa', label: t('Patience', 'الصبر والرضا', 'La patience') }] }
            ]
        },
        {
            id: 'loss', icon: 'heart_broken', title: t('Calamity and loss', 'المصيبة والفقد', 'Le malheur et la perte'),
            blocks: [
                H(t('“No Muslim is struck by a calamity and says what Allah commanded: “To Allah we belong and to Him we return; O Allah, reward me in my calamity and replace it for me with something better,” but Allah replaces it with something better.” Umm Salama said it when Abu Salama died, and Allah gave her the Prophet ﷺ.', '«مَا مِنْ مُسْلِمٍ تُصِيبُهُ مُصِيبَةٌ فَيَقُولُ مَا أَمَرَهُ اللَّهُ: إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا، إِلَّا أَخْلَفَ اللَّهُ لَهُ خَيْرًا مِنْهَا». قالتها أم سلمة لما مات أبو سلمة فأبدلها الله رسولَه ﷺ.', '« Nul musulman frappé par un malheur qui dit ce qu’Allah a ordonné : « Nous sommes à Allah et vers Lui nous retournons ; ô Allah, récompense-moi dans mon malheur et remplace-le par meilleur », sans qu’Allah ne le remplace par meilleur. » Oumm Salama le dit à la mort d’Abou Salama, et Allah lui donna le Prophète ﷺ.'),
                    t('Muslim 918 (Umm Salama)', 'مسلم ٩١٨ (أم سلمة)', 'Mouslim 918 (Oumm Salama)')),
                V(2, 155, 157),
                { p: t('Tears are not a lack of patience. When his son Ibrahim died, he ﷺ wept and said: “The eye sheds tears and the heart grieves, and we say only what pleases our Lord; we are saddened by your parting, O Ibrahim” (Bukhari 1303).', 'والدمع لا ينافي الصبر. لما مات ابنه إبراهيم بكى ﷺ وقال: «إِنَّ الْعَيْنَ تَدْمَعُ، وَالْقَلْبَ يَحْزَنُ، وَلَا نَقُولُ إِلَّا مَا يَرْضَى رَبُّنَا، وَإِنَّا بِفِرَاقِكَ يَا إِبْرَاهِيمُ لَمَحْزُونُونَ» (البخاري ١٣٠٣).', 'Les larmes ne sont pas un manque de patience. À la mort de son fils Ibrahim, il ﷺ pleura et dit : « L’œil verse des larmes et le cœur s’attriste, et nous ne disons que ce qui plaît à notre Seigneur ; nous sommes attristés de te quitter, ô Ibrahim » (Boukhari 1303).') }
            ]
        },
        {
            id: 'child', icon: 'child_care', title: t('The death of a child', 'وفاة الولد', 'La mort d’un enfant'),
            blocks: [
                H(t('“When a servant’s child dies, Allah says to the angels: You took the fruit of his heart? They say yes. He says: What did My servant say? They say: He praised You and said ‘To Allah we belong and to Him we return.’ Allah says: Build for My servant a house in Paradise and call it the House of Praise.”', '«إِذَا مَاتَ وَلَدُ الْعَبْدِ قَالَ اللَّهُ لِمَلَائِكَتِهِ: قَبَضْتُمْ ثَمَرَةَ فُؤَادِهِ؟ فَيَقُولُونَ: نَعَمْ، فَيَقُولُ: مَاذَا قَالَ عَبْدِي؟ فَيَقُولُونَ: حَمِدَكَ وَاسْتَرْجَعَ، فَيَقُولُ اللَّهُ: ابْنُوا لِعَبْدِي بَيْتًا فِي الْجَنَّةِ وَسَمُّوهُ بَيْتَ الْحَمْدِ».', '« Quand l’enfant d’un serviteur meurt, Allah dit aux anges : Vous avez pris le fruit de son cœur ? Ils disent oui. Il dit : Qu’a dit Mon serviteur ? Ils disent : Il T’a loué et a dit « Nous sommes à Allah et vers Lui nous retournons ». Allah dit : Bâtissez à Mon serviteur une maison au Paradis et appelez-la la Maison de la louange. »'),
                    t('Tirmidhi 1021 (Abu Musa)', 'الترمذي ١٠٢١ (أبو موسى)', 'Tirmidhi 1021 (Abou Moussa)')),
                { p: t('Children who die young are a cause of Paradise for their patient parents (Bukhari 1248). Say «الْحَمْدُ لِلَّهِ، إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ», weep without wailing, and in the funeral prayer ask Allah to make the child a forerunner and a treasure for the parents.', 'والأولاد الذين يموتون صغارًا سبب لدخول والديهم الصابرين الجنة (البخاري ١٢٤٨). قل: «الْحَمْدُ لِلَّهِ، إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ»، وابكِ بلا نياحة، وادعُ في صلاة الجنازة أن يجعله الله فرطًا وذخرًا لوالديه.', 'Les enfants morts jeunes sont une cause de Paradis pour leurs parents patients (Boukhari 1248). Dis «الْحَمْدُ لِلَّهِ، إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ», pleure sans lamentations, et à la prière funéraire demande à Allah d’en faire un précurseur et un trésor pour ses parents.') }
            ]
        },
        {
            id: 'parent', icon: 'elderly', title: t('The death of a father or mother', 'وفاة الأب أو الأم', 'La mort d’un père ou d’une mère'),
            blocks: [
                V(17, 24), V(14, 41), V(71, 28),
                H(t('“When a person dies his deeds end, except three: an ongoing charity, knowledge that benefits, or a righteous child who prays for him.”', '«إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ».', '« Quand l’homme meurt, ses œuvres cessent sauf trois : une aumône continue, un savoir utile, ou un enfant vertueux qui prie pour lui. »'),
                    t('Muslim 1631 (Abu Hurayra)', 'مسلم ١٦٣١ (أبو هريرة)', 'Mouslim 1631 (Abou Hourayra)')),
                H(t('The funeral duʿa: “O Allah, forgive him, have mercy on him, keep him safe and pardon him; honour his place and widen his entrance; wash him with water, snow and hail…”', 'دعاء الجنازة: «اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ، وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ…».', 'La douʿa funéraire : « Ô Allah, pardonne-lui, fais-lui miséricorde, préserve-le et efface ses fautes ; honore sa demeure et élargis son entrée ; lave-le avec l’eau, la neige et la grêle… »'),
                    t('Muslim 963 (ʿAwf ibn Malik)', 'مسلم ٩٦٣ (عوف بن مالك)', 'Mouslim 963 (ʿAwf ibn Malik)')),
                { tip: t('A man said his mother died suddenly; he ﷺ told him to give charity for her (Bukhari 2760). Pray for them, give for them, keep their ties and fulfil their promises.', 'قال رجل: إن أمي افتُلتت نفسها، فأمره ﷺ أن يتصدق عنها (البخاري ٢٧٦٠). ادعُ لهما، وتصدّق عنهما، وصِل أرحامهما، وأنفذ عهدهما.', 'Un homme dit que sa mère était morte subitement ; il ﷺ lui dit de donner l’aumône pour elle (Boukhari 2760). Prie pour eux, donne pour eux, garde leurs liens et tiens leurs promesses.'), icon: 'volunteer_activism' },
                { links: [{ href: '/birr-al-walidayn/', icon: 'family_restroom', label: t('Honouring parents', 'بر الوالدين', 'La bonté envers les parents') }, { href: '/al-janaza/', icon: 'local_florist', label: t('The funeral', 'الجنازة', 'Les funérailles') }, { href: '/sadaqa-abdi/', icon: 'water_drop', label: t('Ongoing charity', 'صدقة جارية', 'Aumône continue') }] }
            ]
        },
        {
            id: 'dying', icon: 'hourglass_bottom', title: t('Facing death', 'عند الاحتضار والموت', 'Face à la mort'),
            blocks: [
                H(t('“Prompt your dying to say: lā ilāha illā Allāh.”', '«لَقِّنُوا مَوْتَاكُمْ لَا إِلَهَ إِلَّا اللَّهُ».', '« Faites dire à vos mourants : lâ ilâha illâ Allâh. »'), t('Muslim 916 (Abu Saʿid)', 'مسلم ٩١٦ (أبو سعيد)', 'Mouslim 916 (Abou Saʿid)')),
                H(t('Do not wish for death because of a hardship; if you must, say: “O Allah, keep me alive while life is better for me, and take me when death is better for me.”', 'لا تتمنَّ الموت لضرّ نزل بك، فإن كان لا بدّ فقل: «اللَّهُمَّ أَحْيِنِي مَا كَانَتِ الْحَيَاةُ خَيْرًا لِي، وَتَوَفَّنِي إِذَا كَانَتِ الْوَفَاةُ خَيْرًا لِي».', 'Ne souhaite pas la mort à cause d’une épreuve ; s’il le faut, dis : « Ô Allah, garde-moi en vie tant que la vie est meilleure pour moi, et fais-moi mourir quand la mort est meilleure pour moi. »'),
                    t('Bukhari 5671 (Anas)', 'البخاري ٥٦٧١ (أنس)', 'Boukhari 5671 (Anas)')),
                H(t('Closing the eyes of Abu Salama he ﷺ said: “O Allah, forgive Abu Salama, raise his rank among the guided, and look after those he leaves behind…”', 'ولما أغمض عيني أبي سلمة قال ﷺ: «اللَّهُمَّ اغْفِرْ لِأَبِي سَلَمَةَ، وَارْفَعْ دَرَجَتَهُ فِي الْمَهْدِيِّينَ، وَاخْلُفْهُ فِي عَقِبِهِ فِي الْغَابِرِينَ…».', 'En fermant les yeux d’Abou Salama il ﷺ dit : « Ô Allah, pardonne à Abou Salama, élève son rang parmi les bien-guidés, et veille sur ceux qu’il laisse… »'),
                    t('Muslim 920 (Umm Salama)', 'مسلم ٩٢٠ (أم سلمة)', 'Mouslim 920 (Oumm Salama)')),
                { links: [{ href: '/dhikr-al-mawt/', icon: 'hourglass_bottom', label: t('Remembering death', 'ذكر الموت', 'Se souvenir de la mort') }, { href: '/al-janaza/', icon: 'local_florist', label: t('The funeral', 'الجنازة', 'Les funérailles') }] }
            ]
        },
        {
            id: 'sudden', icon: 'bolt', title: t('Protection from a sudden death', 'التعوّذ من موت الفجأة', 'Contre une mort soudaine'),
            blocks: [
                H(t('“O Allah, I seek refuge in You from being crushed, from falling, from drowning and burning and decrepitude; I seek refuge in You from Satan touching me at death, from dying while fleeing in Your path, and from dying of a sting.”', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَدْمِ، وَأَعُوذُ بِكَ مِنَ التَّرَدِّي، وَأَعُوذُ بِكَ مِنَ الْغَرَقِ وَالْحَرَقِ وَالْهَرَمِ، وَأَعُوذُ بِكَ أَنْ يَتَخَبَّطَنِي الشَّيْطَانُ عِنْدَ الْمَوْتِ، وَأَعُوذُ بِكَ أَنْ أَمُوتَ فِي سَبِيلِكَ مُدْبِرًا، وَأَعُوذُ بِكَ أَنْ أَمُوتَ لَدِيغًا».', '« Ô Allah, je cherche refuge auprès de Toi contre l’écrasement, la chute, la noyade, le feu et la décrépitude ; contre Satan qui me toucherait à la mort, contre la mort en fuyant dans Ta voie, et contre la mort par piqûre. »'),
                    t('Abu Dawud 1552 (Abu al-Yusr)', 'أبو داود ١٥٥٢ (أبو اليسر)', 'Abou Daoud 1552 (Abou al-Yousr)')),
                H(t('“O Allah, I seek refuge in You from the loss of Your blessing, the change of Your wellbeing, the suddenness of Your punishment and all Your anger.”', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ».', '« Ô Allah, je cherche refuge auprès de Toi contre la disparition de Ton bienfait, le changement de Ton bien-être, la soudaineté de Ton châtiment et toute Ta colère. »'),
                    t('Muslim 2739 (Ibn ʿUmar)', 'مسلم ٢٧٣٩ (ابن عمر)', 'Mouslim 2739 (Ibn ʿOmar)')),
                { tip: t('The best preparation: repent now, write your will, settle your debts, and keep your tongue moist with remembrance.', 'وخير الاستعداد: توبة الآن، وكتابة الوصية، وقضاء الدين، ولسان رطب بذكر الله.', 'La meilleure préparation : se repentir maintenant, écrire son testament, régler ses dettes, et garder la langue humide d’évocation.'), icon: 'lightbulb' }
            ]
        },
        {
            id: 'work', icon: 'money_off', title: t('Losing a job, debt', 'فقد العمل والدَّين', 'Perte d’emploi, dettes'),
            blocks: [
                H(t('“O Allah, suffice me with what You have made lawful against what You have forbidden, and make me independent by Your bounty of all besides You.”', '«اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ».', '« Ô Allah, suffis-moi par ce que Tu as permis contre ce que Tu as interdit, et rends-moi riche par Ta grâce de tout autre que Toi. »'),
                    t('Tirmidhi 3563 (ʿAli), for one in debt', 'الترمذي ٣٥٦٣ (علي)، لمن عليه دين', 'Tirmidhi 3563 (ʿAli), pour l’endetté')),
                V(28, 24), V(65, 2, 3),
                H(t('“If you relied on Allah as He should be relied on, He would provide for you as He provides for the birds: they go out hungry in the morning and come back full.”', '«لَوْ أَنَّكُمْ تَوَكَّلْتُمْ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُمْ كَمَا يَرْزُقُ الطَّيْرَ، تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا».', '« Si vous vous en remettiez à Allah comme il se doit, Il vous nourrirait comme Il nourrit les oiseaux : ils partent affamés le matin et rentrent rassasiés. »'),
                    t('Tirmidhi 2344 (ʿUmar)', 'الترمذي ٢٣٤٤ (عمر)', 'Tirmidhi 2344 (ʿOmar)')),
                { links: [{ href: '/qalaq-ar-rizq/', icon: 'spa', label: t('Worry about provision', 'هم الرزق', 'Le souci de la subsistance') }, { href: '/al-amal-was-say/', icon: 'work', label: t('Work and effort', 'العمل والسعي', 'Travail et effort') }] }
            ]
        },
        {
            id: 'trade', icon: 'storefront', title: t('Trade and the market', 'التجارة والسوق', 'Le commerce et le marché'),
            blocks: [
                H(t('“O Allah, bless my nation in its early mornings.” Sakhr, a merchant, sent his goods out early and grew rich.', '«اللَّهُمَّ بَارِكْ لِأُمَّتِي فِي بُكُورِهَا»، وكان صخر تاجرًا يبعث تجارته أول النهار فأثرى.', '« Ô Allah, bénis ma communauté dans ses matins. » Sakhr, un marchand, envoyait ses marchandises tôt et s’enrichit.'),
                    t('Abu Dawud 2606 (Sakhr al-Ghamidi)', 'أبو داود ٢٦٠٦ (صخر الغامدي)', 'Abou Daoud 2606 (Sakhr al-Ghamidi)')),
                H(t('“The buyer and the seller have the choice until they part; if they are truthful and make things clear, their sale is blessed; if they hide and lie, its blessing is wiped out.”', '«الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا، فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا».', '« L’acheteur et le vendeur ont le choix tant qu’ils ne se sont pas séparés ; s’ils sont véridiques et clairs, leur vente est bénie ; s’ils cachent et mentent, sa bénédiction est effacée. »'),
                    t('Bukhari 2079 (Hakim ibn Hizam)', 'البخاري ٢٠٧٩ (حكيم بن حزام)', 'Boukhari 2079 (Hakim ibn Hizam)')),
                { p: t('He ﷺ prayed for ʿUrwa al-Bariqi to be blessed in his trade, and after it “had he bought dust he would have made a profit in it” (Bukhari 3642). On entering the market, a hadith teaches «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ» (Tirmidhi 3428; scholars differ on its grading).', 'ودعا ﷺ لعروة البارقي بالبركة في بيعه، فكان «لَوِ اشْتَرَى التُّرَابَ لَرَبِحَ فِيهِ» (البخاري ٣٦٤٢). وعند دخول السوق ورد: «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ» (الترمذي ٣٤٢٨، واختُلف في تصحيحه).', 'Il ﷺ pria pour que ʿOurwa al-Bariqi soit béni dans son commerce, et après cela « s’il avait acheté de la poussière, il y aurait gagné » (Boukhari 3642). En entrant au marché, un hadith enseigne «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ حَيٌّ لَا يَمُوتُ، بِيَدِهِ الْخَيْرُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ» (Tirmidhi 3428 ; les savants divergent sur son authenticité).') },
                { links: [{ href: '/khatar-ar-riba/', icon: 'block', label: t('The danger of riba', 'خطر الربا', 'Le danger du riba') }, { href: '/as-sidq-wal-ghish/', icon: 'verified', label: t('Honesty and cheating', 'الصدق والغش', 'Honnêteté et tromperie') }] }
            ]
        },
        {
            id: 'joy', icon: 'celebration', title: t('Joy and good news', 'الفرح والبشرى', 'La joie et la bonne nouvelle'),
            blocks: [
                H(t('When something came to him that made him glad, he ﷺ fell down in prostration, thanking Allah.', 'كان ﷺ إذا أتاه أمر يسرّه أو بُشّر به خرّ ساجدًا شكرًا لله.', 'Quand une chose qui le réjouissait lui arrivait, il ﷺ tombait en prosternation, remerciant Allah.'),
                    t('Abu Dawud 2774 (Abu Bakra)', 'أبو داود ٢٧٧٤ (أبو بكرة)', 'Abou Daoud 2774 (Abou Bakra)')),
                H(t('When he saw something he liked he ﷺ said: “Praise be to Allah, by whose blessing good things are completed.”', 'كان ﷺ إذا رأى ما يحب قال: «الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ».', 'Quand il voyait ce qu’il aimait, il ﷺ disait : « Louange à Allah, par le bienfait duquel s’accomplissent les bonnes choses. »'),
                    t('Ibn Majah 3803 (ʿAʾisha)', 'ابن ماجه ٣٨٠٣ (عائشة)', 'Ibn Maja 3803 (ʿAʾicha)')),
                V(27, 19), V(14, 7),
                { tip: t('Share the joy with a gift or a charity: thanks is said, and also given.', 'وشارك فرحك بهدية أو صدقة: فالشكر قول وعمل.', 'Partage la joie par un cadeau ou une aumône : le remerciement se dit, et se donne aussi.'), icon: 'redeem' }
            ]
        },
        {
            id: 'birth', icon: 'pregnant_woman', title: t('A birth', 'الولادة', 'Une naissance'),
            blocks: [
                V(3, 38), V(25, 74), V(14, 40),
                H(t('Abu Musa brought his newborn to the Prophet ﷺ, who named him Ibrahim, softened a date and rubbed his palate with it, and prayed for blessing for him.', 'جاء أبو موسى بمولوده إلى النبي ﷺ فسمّاه إبراهيم، وحنّكه بتمرة، ودعا له بالبركة.', 'Abou Moussa amena son nouveau-né au Prophète ﷺ, qui le nomma Ibrahim, frotta son palais d’une datte mâchée, et pria pour qu’il soit béni.'),
                    t('Bukhari 5467', 'البخاري ٥٤٦٧', 'Boukhari 5467')),
                H(t('He ﷺ sought protection for al-Hasan and al-Husayn: “I seek protection for you in the perfect words of Allah from every devil and every harmful creature, and from every evil eye.”', 'كان ﷺ يعوّذ الحسن والحسين: «أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ».', 'Il ﷺ plaçait al-Hasan et al-Housayn sous protection : « Je vous place sous la protection des paroles parfaites d’Allah contre tout diable, toute bête nuisible et tout mauvais œil. »'),
                    t('Bukhari 3371 (Ibn ʿAbbas)', 'البخاري ٣٣٧١ (ابن عباس)', 'Boukhari 3371 (Ibn ʿAbbas)')),
                { p: t('On the seventh day: the ʿaqiqa, the shaving of the head, and the name (Abu Dawud 2838). To the parents one may say, as the salaf did: “May Allah bless you in what He has given you; may you thank the Giver, and may the child reach maturity and be dutiful to you.”', 'وفي اليوم السابع: العقيقة، وحلق الرأس، والتسمية (أبو داود ٢٨٣٨). ويُقال للوالدين كما قال السلف: «بارك الله لك في الموهوب لك، وشكرت الواهب، وبلغ أشدّه، ورُزقت برّه».', 'Le septième jour : la ʿaqiqa, le rasage de la tête et le nom (Abou Daoud 2838). Aux parents on peut dire, comme les salaf : « Qu’Allah te bénisse dans ce qu’Il t’a donné ; puisses-tu remercier le Donateur, que l’enfant atteigne la maturité et soit bon envers toi. »') },
                { links: [{ href: '/al-haml/', icon: 'pregnant_woman', label: t('Pregnancy', 'الحمل', 'La grossesse') }, { href: '/al-mawlud/', icon: 'child_care', label: t('The newborn', 'المولود', 'Le nouveau-né') }, { href: '/tarbiyat-al-abna/', icon: 'family_restroom', label: t('Raising children', 'تربية الأبناء', 'Éduquer les enfants') }] }
            ]
        },
        {
            id: 'prophets', icon: 'auto_awesome', title: t('Eight supplications of the prophets', 'ثمانية أدعية من القرآن دعا بها الأنبياء', 'Huit invocations des prophètes'),
            blocks: [
                { p: t('Eight supplications from the Quran, made by the prophets in their hardest moments — Yunus in the belly of the whale, Ayyub in his illness, Musa a stranger in need — and each time the answer came: «فَاسْتَجَبْنَا لَهُ», “So We answered him.” For every state, a supplication.',
                    'ثمانية أدعية من القرآن، دعا بها الأنبياء وهم في أصعب لحظاتهم: يونس في بطن الحوت، وأيوب في مرضه، وموسى وهو غريب ومحتاج.. وكان الرد في كل مرة: ﴿فَاسْتَجَبْنَا لَهُ﴾. لكل حالٍ دعاء.',
                    'Huit invocations du Coran, faites par les prophètes dans leurs moments les plus durs — Younous dans le ventre de la baleine, Ayyoub dans sa maladie, Moussa étranger et dans le besoin — et chaque fois la réponse vint : « Nous l’avons donc exaucé. » Pour chaque état, une invocation.') },
                { h: t('When you are worried and stifled', 'لو مهموم ومخنوق', 'Quand vous êtes soucieux et oppressé') },
                { p: t('The supplication of Yunus, peace be on him:', 'دعاء يونس عليه السلام:', 'L’invocation de Younous, paix sur lui :') },
                V(21, 87),
                { p: t('And the answer was:', 'وكان الرد:', 'Et la réponse fut :') },
                V(21, 88),
                { h: t('When you are tired or ill', 'لو تعبان أو مريض', 'Quand vous êtes fatigué ou malade') },
                { p: t('The supplication of Ayyub, peace be on him:', 'دعاء أيوب عليه السلام:', 'L’invocation d’Ayyoub, paix sur lui :') },
                V(21, 83),
                { p: t('And the answer was:', 'وكان الرد:', 'Et la réponse fut :') },
                V(21, 84),
                { h: t('When you need provision, or a door to open', 'لو محتاج رزق أو باب يتفتح', 'Quand vous avez besoin de subsistance, ou qu’une porte s’ouvre') },
                { p: t('The supplication of Musa, peace be on him:', 'دعاء موسى عليه السلام:', 'L’invocation de Moussa, paix sur lui :') },
                V(28, 24),
                { p: t('And what came right after:', 'والذي حصل بعدها على طول:', 'Et ce qui arriva juste après :') },
                V(28, 25),
                { h: t('When you long for children', 'لو نفسك في ذرية', 'Quand vous désirez des enfants') },
                { p: t('The supplication of Zakariyya, peace be on him:', 'دعاء زكريا عليه السلام:', 'L’invocation de Zakariyya, paix sur lui :') },
                V(21, 89),
                { p: t('And the answer was:', 'وكان الرد:', 'Et la réponse fut :') },
                V(21, 90),
                { h: t('Before an exam, an interview or anything hard', 'قبل امتحان أو مقابلة أو أي أمر صعب', 'Avant un examen, un entretien ou toute chose difficile') },
                { p: t('The supplication of Musa, peace be on him:', 'دعاء موسى عليه السلام:', 'L’invocation de Moussa, paix sur lui :') },
                V(20, 25, 26),
                { p: t('And the answer was:', 'وكان الرد:', 'Et la réponse fut :') },
                V(20, 36),
                { h: t('When you have slipped and feel your sin', 'لو غلطت وحاسس بالذنب', 'Quand vous avez fauté et sentez votre péché') },
                { p: t('The supplication of Adam and Hawwa, peace be on them:', 'دعاء آدم وحواء عليهما السلام:', 'L’invocation d’Adam et Hawwa, paix sur eux :') },
                V(7, 23),
                { p: t('And the answer was:', 'وكان الرد:', 'Et la réponse fut :') },
                V(2, 37),
                { h: t('When you are sad, with no one to complain to', 'لو حزين ومش لاقي حد تشتكي له', 'Quand vous êtes triste, sans personne à qui vous plaindre') },
                { p: t('The supplication of Yaʿqub, peace be on him:', 'دعاء يعقوب عليه السلام:', 'L’invocation de Yaʿqoub, paix sur lui :') },
                V(12, 86),
                { p: t('And in the end:', 'وفي الآخر:', 'Et à la fin :') },
                V(12, 96),
                { h: t('For your father and mother', 'لأبوك وأمك', 'Pour votre père et votre mère') },
                { p: t('The supplication of Ibrahim, peace be on him — say it for them, even when they are not beside you:', 'دعاء إبراهيم عليه السلام — وقولها لهم حتى لو مش جنبك:', 'L’invocation d’Ibrahim, paix sur lui — dites-la pour eux, même s’ils ne sont pas à vos côtés :') },
                V(14, 41),
                { tip: t('From a post by نقطة اكتشاف.', 'من منشور لصفحة «نقطة اكتشاف».', 'D’après une publication de نقطة اكتشاف.'), icon: 'info' }
            ]
        },
        {
            id: 'greatest-name', icon: 'key', title: t('The supplication with the greatest name', 'دعاء بالاسم الأعظم', 'L’invocation par le plus grand Nom'),
            blocks: [
                { p: t('The Prophet ﷺ heard a man supplicating with these words, and said: “He has asked Allah by His greatest name, by which, when He is asked, He gives, and when He is called upon, He answers.” Begin your day with it, and raise your hands whenever you call on Him.',
                    'سمع النبي ﷺ رجلاً يدعو بهذه الكلمات فقال: «لقد سأل اللهَ باسمه الأعظم، الذي إذا سُئل به أعطى، وإذا دُعي به أجاب». ابدأ بها يومك، وارفع يديك كلما دعوته.',
                    'Le Prophète ﷺ entendit un homme invoquer par ces mots et dit : « Il a demandé à Allah par Son plus grand Nom, par lequel, quand on Lui demande, Il donne, et quand on L’invoque, Il répond. » Commencez-en votre journée, et levez les mains chaque fois que vous L’invoquez.') },
                H(t('“O Allah, I ask You, for I bear witness that You are Allah; there is no god but You, the One, the Self-Sufficient, who neither begets nor is begotten, and to whom no one is equal.”',
                    '«اللَّهُمَّ إِنِّي أَسْأَلُكَ بِأَنِّي أَشْهَدُ أَنَّكَ أَنْتَ اللَّهُ، لَا إِلَهَ إِلَّا أَنْتَ، الْأَحَدُ الصَّمَدُ، الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ».',
                    '« Ô Allah, je Te demande, car je témoigne que Tu es Allah ; pas de dieu sauf Toi, l’Unique, Celui qui se suffit à Lui-même, qui n’a pas engendré et n’a pas été engendré, et nul ne Lui est égal. »'),
                    t('Abu Dawud 1493; al-Tirmidhi 3475 (Burayda), sahih', 'أبو داود ١٤٩٣؛ الترمذي ٣٤٧٥ (بريدة)، صحيح', 'Abou Daoud 1493 ; at-Tirmidhi 3475 (Bourayda), authentique')),
                { links: [{ href: '/al-asma-al-husna/', icon: 'auto_awesome', label: t('The 99 Names', 'الأسماء الحسنى', 'Les 99 Noms') }] }
            ]
        },
        {
            id: 'eight-refuges', icon: 'shield', title: t('Eight things to seek refuge from every day', 'ثمانية تعوّذ منها كل يوم', 'Huit maux dont chercher refuge chaque jour'),
            blocks: [
                { p: t('Eight calamities from which only Allah protects. They come in two authentic hadiths: four the Prophet ﷺ told us to seek refuge from, and four he sought refuge from himself.',
                    'ثمانٍ لا يحميك منها إلا الله، جاءت في حديثين صحيحين: أربعٌ أمرنا النبي ﷺ أن نتعوّذ منها، وأربعٌ كان يتعوّذ منها.',
                    'Huit malheurs dont seul Allah protège. Ils viennent de deux hadiths authentiques : quatre dont le Prophète ﷺ nous a dit de chercher refuge, et quatre dont il cherchait lui-même refuge.') },
                H(t('“Seek refuge in Allah from the severity of affliction, from being overtaken by misery, from an evil decree, and from the gloating of enemies.”',
                    '«تَعَوَّذُوا بِاللَّهِ مِنْ جَهْدِ الْبَلَاءِ، وَدَرَكِ الشَّقَاءِ، وَسُوءِ الْقَضَاءِ، وَشَمَاتَةِ الْأَعْدَاءِ».',
                    '« Cherchez refuge auprès d’Allah contre la dureté de l’épreuve, l’atteinte du malheur, le mauvais décret et la joie maligne des ennemis. »'),
                    t('Bukhari 6616 (Abu Hurayra)', 'البخاري ٦٦١٦ (أبو هريرة)', 'Boukhari 6616 (Abou Hourayra)')),
                { list: [
                    t('The severity of affliction: a trial heavier than you can bear.', 'جهد البلاء: بلاءٌ يثقل عليك فوق طاقتك.', 'La dureté de l’épreuve : une épreuve au-dessus de vos forces.'),
                    t('Being overtaken by misery: a wretchedness that catches up with you, in this life or the next.', 'درك الشقاء: شقاءٌ يلحقك في دنياك أو آخرتك.', 'L’atteinte du malheur : une misère qui vous rattrape, ici-bas ou dans l’au-delà.'),
                    t('An evil decree: what hurts you of what is decreed, in your religion, yourself, your family or your wealth.', 'سوء القضاء: ما يسوءك من المقدور في دينك أو نفسك أو أهلك أو مالك.', 'Le mauvais décret : ce qui, dans le destin, vous fait mal, dans votre religion, votre personne, votre famille ou vos biens.'),
                    t('The gloating of enemies: an enemy’s joy at your misfortune.', 'شماتة الأعداء: فرح عدوّك بمصيبتك.', 'La joie maligne des ennemis : leur plaisir devant votre malheur.')] },
                H(t('“O Allah, I seek refuge in You from the loss of Your blessing, the change of Your wellbeing, the suddenness of Your punishment and all Your anger.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre la disparition de Ton bienfait, le changement de Ton bien-être, la soudaineté de Ton châtiment et toute Ta colère. »'),
                    t('Muslim 2739 (Ibn ʿUmar)', 'مسلم ٢٧٣٩ (ابن عمر)', 'Mouslim 2739 (Ibn ʿOmar)')),
                { list: [
                    t('The loss of a blessing: one you grew used to, and it goes.', 'زوال النعمة: نعمةٌ اعتدتها ثم تذهب.', 'La perte d’un bienfait : on s’y était habitué, et il s’en va.'),
                    t('The change of wellbeing: the health you no longer notice turns into illness.', 'تحوّل العافية: عافيةٌ لا تشعر بها تنقلب بلاءً.', 'Le changement du bien-être : la santé qu’on ne remarque plus devient maladie.'),
                    t('A sudden punishment: it comes at once, leaving no time to repent.', 'فجاءة النقمة: عقوبةٌ تأتي بغتة بلا وقت للتوبة.', 'Le châtiment soudain : il vient d’un coup, sans laisser le temps de se repentir.'),
                    t('All His anger: everything that displeases Allah.', 'جميع السخط: كل ما يغضب الله.', 'Toute Sa colère : tout ce qui déplaît à Allah.')] },
                { tip: t('To say the first four as a supplication: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَهْدِ الْبَلَاءِ…». Gathering the eight together is a way to remember them; no hadith sets them as a daily number.',
                    'ولتدعو بالأربع الأولى قل: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَهْدِ الْبَلَاءِ…». وجمع الثمانية معًا ترتيب يعين على الحفظ، ولم يرد في حديث عددًا يوميًا.',
                    'Pour dire les quatre premiers en invocation : «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَهْدِ الْبَلَاءِ…». Réunir les huit est un moyen de les retenir ; aucun hadith n’en fait un nombre quotidien.'), icon: 'info' },
                { links: [{ href: '/al-arbaun-fil-istiadhat/', icon: 'shield', label: t('Forty hadiths on seeking refuge', 'الأربعون في الاستعاذات', 'Quarante hadiths sur la demande de refuge') }] }
            ]
        },
        {
            id: 'seven-crowns', icon: 'workspace_premium', title: t('Seven crowns of remembrance', 'التيجان السبعة', 'Les sept couronnes du rappel'),
            blocks: [
                { p: t('Seven short remembrances to learn by heart and teach to others. Each is established on its own; gathering them under the name “the seven crowns” is a way to remember them, not a hadith.',
                    'سبعة أذكار قصيرة تحفظها وتذكّر بها غيرك. كل واحد منها ثابت بمفرده، أما جمعها باسم «التيجان السبعة» فترتيب يعين على الحفظ، وليس حديثًا.',
                    'Sept rappels courts à apprendre et à transmettre. Chacun est établi à part ; les réunir sous le nom des « sept couronnes » est un moyen de les retenir, non un hadith.') },
                { p: t('1. The crown of remembrance — a hundred times in a day: the reward of freeing ten slaves, a hundred good deeds written, a hundred sins erased, and a protection from Satan until evening.',
                    '١. تاج الذكر — مئة مرة في اليوم: كعدل عشر رقاب، وتُكتب مئة حسنة وتُمحى مئة سيئة، وحرز من الشيطان حتى تمسي.',
                    '1. La couronne du rappel — cent fois dans la journée : la récompense de dix esclaves affranchis, cent bonnes actions inscrites, cent péchés effacés, et une protection contre Satan jusqu’au soir.') },
                H(t('“There is no god but Allah, alone, without partner. His is the dominion and His is the praise, and He has power over all things.”',
                    '«لَا إِلَهَ إِلَّا اللَّهُ، وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ».',
                    '« Pas de dieu sauf Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose. »'),
                    t('Bukhari 6403 (Abu Hurayra)', 'البخاري ٦٤٠٣ (أبو هريرة)', 'Boukhari 6403 (Abou Hourayra)')),
                { p: t('2. The crown of glorification — three times, in the morning: he ﷺ told Juwayriya that these words would outweigh all she had said since dawn.',
                    '٢. تاج التسبيح — ثلاث مرات في الصباح: قال ﷺ لجويرية إنها لو وُزنت بما قالته منذ الصبح لوزنته.',
                    '2. La couronne de la glorification — trois fois, le matin : il ﷺ dit à Jouwayriya que ces mots pèseraient plus que tout ce qu’elle avait dit depuis l’aube.') },
                H(t('“Glory and praise be to Allah, as many as His creation, as much as pleases Him, as heavy as His Throne, and as the ink of His words.”',
                    '«سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ».',
                    '« Gloire et louange à Allah, autant que Ses créatures, autant qu’Il en soit satisfait, autant que le poids de Son Trône et que l’encre de Ses paroles. »'),
                    t('Muslim 2726 (Juwayriya)', 'مسلم ٢٧٢٦ (جويرية)', 'Mouslim 2726 (Jouwayriya)')),
                { p: t('3. The crown of supplication — the good of both worlds in one verse; the Prophet ﷺ used to supplicate with it (Bukhari 4522).',
                    '٣. تاج الدعاء — خير الدنيا والآخرة في آية واحدة، وكان النبي ﷺ يدعو بها (البخاري ٤٥٢٢).',
                    '3. La couronne de l’invocation — le bien des deux mondes en un verset ; le Prophète ﷺ invoquait par lui (Boukhari 4522).') },
                V(2, 201),
                { p: t('4. The crown of seeking forgiveness — morning and evening: whoever says it with certainty and dies that day or that night is of the people of Paradise.',
                    '٤. تاج الاستغفار — صباحًا ومساءً: من قالها موقنًا بها فمات من يومه أو ليلته فهو من أهل الجنة.',
                    '4. La couronne de la demande de pardon — matin et soir : qui la dit avec certitude et meurt ce jour-là ou cette nuit-là est des gens du Paradis.') },
                H(t('“O Allah, You are my Lord, there is no god but You. You created me and I am Your servant, and I keep to Your covenant and promise as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me, and I acknowledge my sin; so forgive me, for none forgives sins but You.”',
                    '«اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ».',
                    '« Ô Allah, Tu es mon Seigneur, pas de dieu sauf Toi. Tu m’as créé et je suis Ton serviteur, et je tiens Ton pacte et Ta promesse autant que je le peux. Je cherche refuge auprès de Toi contre le mal que j’ai fait. Je reconnais Ton bienfait envers moi et je reconnais mon péché ; pardonne-moi donc, car nul autre que Toi ne pardonne les péchés. »'),
                    t('Bukhari 6306 (Shaddad ibn Aws)', 'البخاري ٦٣٠٦ (شداد بن أوس)', 'Boukhari 6306 (Chaddad ibn Aws)')),
                { p: t('5. The crown of protection — three times every morning and every evening: nothing will harm the one who says it.',
                    '٥. تاج التحصين — ثلاث مرات كل صباح ومساء: لا يضرّ من قالها شيء.',
                    '5. La couronne de la protection — trois fois chaque matin et chaque soir : rien ne nuira à qui la dit.') },
                H(t('“In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.”',
                    '«بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ».',
                    '« Au nom d’Allah, avec le nom duquel rien ne peut nuire sur terre ni au ciel, et Il est l’Audient, l’Omniscient. »'),
                    t('al-Tirmidhi 3388; Abu Dawud 5088 (ʿUthman), sahih', 'الترمذي ٣٣٨٨؛ أبو داود ٥٠٨٨ (عثمان)، صحيح', 'at-Tirmidhi 3388 ; Abou Daoud 5088 (ʿOuthman), authentique')),
                { p: t('6. The crown of relief from distress — the supplication of Yunus in the belly of the whale: no Muslim calls on Allah with it for anything but He answers (al-Tirmidhi 3505).',
                    '٦. تاج تفريج الكرب — دعوة يونس في بطن الحوت: ما دعا بها مسلم في شيء قط إلا استجاب الله له (الترمذي ٣٥٠٥).',
                    '6. La couronne de la délivrance — l’invocation de Younous dans le ventre de la baleine : aucun musulman n’invoque par elle pour quoi que ce soit sans qu’Allah l’exauce (at-Tirmidhi 3505).') },
                V(21, 87),
                { p: t('7. The crown of peace of mind — hand over what you cannot carry: he ﷺ called it one of the treasures of Paradise.',
                    '٧. تاج راحة البال — فوّض إلى الله ما لا تطيق حمله: سمّاها ﷺ كنزًا من كنوز الجنة.',
                    '7. La couronne de la paix de l’esprit — remets à Allah ce que tu ne peux porter : il ﷺ l’a appelée l’un des trésors du Paradis.') },
                H(t('“There is no might and no power except by Allah.”',
                    '«لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ».',
                    '« Il n’y a de force ni de puissance que par Allah. »'),
                    t('Bukhari 6384 (Abu Musa)', 'البخاري ٦٣٨٤ (أبو موسى)', 'Boukhari 6384 (Abou Moussa)')),
                { links: [{ href: '/sayyid-al-istighfar/', icon: 'workspace_premium', label: t('Sayyid al-Istighfar', 'سيد الاستغفار', 'Sayyid al-Istighfar') }, { href: '/dua-yunus/', icon: 'water', label: t('The dua of Yunus', 'دعاء يونس', 'L’invocation de Younous') }, { href: '/al-misbaha/', icon: 'adjust', label: t('The tasbih', 'المسبحة', 'Le chapelet') }] },
                { tip: t('The grouping is from a reel by عمر بن الحسين. The reel adds «يحيي ويميت» to the first; that comes in another narration, whose grading scholars differ on (al-Tirmidhi 3474), so the text here is al-Bukhari’s.', 'الجمع من مقطع لعمر بن الحسين. وفي المقطع زيادة «يحيي ويميت» في الأول، وهي في رواية أخرى اختُلف في تصحيحها (الترمذي ٣٤٧٤)، فأثبتنا لفظ البخاري.', 'Le regroupement vient d’une vidéo de عمر بن الحسين. Elle ajoute « yuhyi wa yumit » au premier ; cela vient d’une autre version, dont l’authenticité est discutée (at-Tirmidhi 3474) : le texte ici est celui d’al-Boukhari.'), icon: 'info' }
            ]
        }
    ]
};

makeGuideApp('collections', DOC, { ar: 'أدعية حسب الحال', en: 'Du’as by need', fr: 'Invocations selon le besoin' }, { saveProgress });
