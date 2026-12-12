import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// الأربعون في الاستعاذات النبوية, by Muhammad Salih al-Munajjid (Zad Group): forty authentic hadiths in which the
// Prophet ﷺ sought refuge with Allah, or taught it. The wordings and narrators are the book's, grouped here by
// occasion; the English and French are our own. Numbers were checked against /api/hadith; the few outside it
// (Ahmad, al-Adab al-Mufrad, al-Tabarani) are given as the book grades them.
const H = (text, ref) => ({ hadith: { text, ref } });

const DOC = {
    lead: t('The Prophet ﷺ sought refuge with Allah from every harm, morning and evening, entering and leaving, in prayer and on journeys, and taught his Companions to do the same. Forty of these supplications, to learn and to say.',
        'كان النبي ﷺ يستعيذ بالله من كل شرّ، في الصباح والمساء، وعند الدخول والخروج، وفي الصلاة والسفر، ويعلّم أصحابه ذلك. وهذه أربعون من استعاذاته، لتُحفظ وتُقال.',
        'Le Prophète ﷺ cherchait refuge auprès d’Allah contre tout mal, matin et soir, en entrant et en sortant, dans la prière et en voyage, et l’enseignait à ses Compagnons. Quarante de ces invocations, à apprendre et à dire.'),
    sections: [
        {
            id: 'why', icon: 'fort', title: t('Seeking refuge', 'معنى الاستعاذة', 'Chercher refuge'),
            blocks: [
                { verse: [39, 38] },
                { p: t('To seek refuge (istiʿadha) is to turn to Allah for protection from what you fear, knowing that only He can ward it off. It is worship, part of tawhid and of trust in Him: it is asked of Allah alone, never of the jinn, a grave or an amulet.',
                    'الاستعاذة: الالتجاء إلى الله والاعتصام به من شرّ ما تخاف، مع اليقين أنه وحده يدفعه. وهي عبادة من تمام التوحيد والتوكل، فلا تُطلب إلا من الله، لا من جنّ ولا قبر ولا تميمة.',
                    'Chercher refuge (istiʿadha), c’est se tourner vers Allah pour être protégé de ce qu’on craint, en sachant que Lui seul peut l’écarter. C’est une adoration, partie du tawhid et de la confiance en Lui : on ne la demande qu’à Allah, jamais aux djinns, à une tombe ou à une amulette.') }
            ]
        },
        {
            id: 'prayer', icon: 'mosque', title: t('In the prayer and at the mosque', 'في الصلاة والمسجد', 'Dans la prière et à la mosquée'),
            blocks: [
                H(t('When he rose at night to pray, he said the opening supplication, then: “I seek refuge with Allah, the All-Hearing, the All-Knowing, from the accursed devil: from his madness, his pride and his poetry.”',
                    'كان ﷺ إذا قام من الليل كبّر ثم استفتح، ثم قال: «أَعُوذُ بِاللَّهِ السَّمِيعِ الْعَلِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ، مِنْ هَمْزِهِ، وَنَفْخِهِ، وَنَفْثِهِ»، ثُمَّ يَقْرَأُ.',
                    'Quand il se levait la nuit pour prier, il disait l’invocation d’ouverture, puis : « Je cherche refuge auprès d’Allah, l’Audient, l’Omniscient, contre le diable maudit : contre sa folie, son orgueil et sa poésie. »'),
                    t('Abu Dawud 775, al-Tirmidhi 242 (Abu Saʿid al-Khudri)', 'أبو داود ٧٧٥، الترمذي ٢٤٢ (أبو سعيد الخدري)', 'Abou Dawoud 775, at-Tirmidhi 242 (Abou Saʿid al-Khoudri)')),
                H(t('At night he would say “Allahu akbar” ten times, “Subhan Allah” ten times, “La ilaha illa Allah” ten times, ask forgiveness ten times, say “O Allah, forgive me, guide me and provide for me” ten times, and “O Allah, I seek refuge with You from the narrowness of the Day of Reckoning” ten times.',
                    'كان ﷺ يكبّر عشراً، ويسبّح عشراً، ويهلّل عشراً، ويستغفر عشراً، ويقول: «اللَّهُمَّ اغْفِرْ لِي، وَاهْدِنِي، وَارْزُقْنِي» عشراً، ويقول: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الضِّيقِ يَوْمَ الْحِسَابِ» عشراً.',
                    'La nuit, il disait « Allahou akbar » dix fois, « Soubhan Allah » dix fois, « La ilaha illa Allah » dix fois, demandait pardon dix fois, disait « Ô Allah, pardonne-moi, guide-moi et accorde-moi ma subsistance » dix fois, et « Ô Allah, je cherche refuge auprès de Toi contre l’étroitesse du Jour des comptes » dix fois.'),
                    t('al-Nasaʾi 1617 (ʿAʾisha)', 'النسائي ١٦١٧ (عائشة)', 'an-Nasaʾi 1617 (ʿAʾicha)')),
                H(t('On entering the mosque he said: “I seek refuge with Allah the Almighty, with His noble Face and His eternal authority, from the accursed devil.” When one says it, the devil says: “He is protected from me for the rest of the day.”',
                    'كان ﷺ إذا دخل المسجد قال: «أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ»، فإذا قال ذلك قال الشيطان: حُفظ مني سائر اليوم.',
                    'En entrant à la mosquée, il disait : « Je cherche refuge auprès d’Allah le Très-Grand, de Sa noble Face et de Son autorité éternelle, contre le diable maudit. » Quand on le dit, le diable dit : « Il est protégé de moi pour le reste du jour. »'),
                    t('Abu Dawud 466 (ʿAbd Allah ibn ʿAmr)', 'أبو داود ٤٦٦ (عبد الله بن عمرو)', 'Abou Dawoud 466 (ʿAbd Allah ibn ʿAmr)')),
                H(t('“When one of you finishes the last tashahhud, let him seek refuge with Allah from four: from the punishment of Hell, from the punishment of the grave, from the trial of life and death, and from the evil of the False Messiah.”',
                    '«إِذَا فَرَغَ أَحَدُكُمْ مِنَ التَّشَهُّدِ الْآخِرِ، فَلْيَتَعَوَّذْ بِاللَّهِ مِنْ أَرْبَعٍ: مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ الْمَسِيحِ الدَّجَّالِ».',
                    '« Quand l’un de vous a fini le dernier tachahhoud, qu’il cherche refuge auprès d’Allah contre quatre choses : le châtiment de l’Enfer, le châtiment de la tombe, l’épreuve de la vie et de la mort, et le mal du faux Messie. »'),
                    t('Muslim 588 (Abu Hurayra)', 'مسلم ٥٨٨ (أبو هريرة)', 'Mouslim 588 (Abou Hourayra)')),
                H(t('After every prayer he sought refuge from four: “O Allah, I seek refuge with You from the punishment of the grave; O Allah, I seek refuge with You from the punishment of the Fire; O Allah, I seek refuge with You from trials, the open and the hidden; O Allah, I seek refuge with You from the trial of the one-eyed liar.”',
                    'كان ﷺ يتعوّذ دبر كل صلاة من أربع: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ النَّارِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْفِتَنِ مَا ظَهَرَ مِنْهَا وَمَا بَطَنَ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ فِتْنَةِ الْأَعْوَرِ الْكَذَّابِ».',
                    'Après chaque prière, il cherchait refuge contre quatre choses : « Ô Allah, je cherche refuge auprès de Toi contre le châtiment de la tombe ; ô Allah, contre le châtiment du Feu ; ô Allah, contre les épreuves, apparentes et cachées ; ô Allah, contre l’épreuve du borgne menteur. »'),
                    t('Ahmad (Ibn ʿAbbas; sahih by its supports, say the editors of the Musnad); “seek refuge with Allah from trials, the open and the hidden”: Muslim 2867', 'أحمد (ابن عباس؛ صححه محققو المسند لغيره)، و«تَعَوَّذُوا بِاللَّهِ مِنَ الْفِتَنِ مَا ظَهَرَ مِنْهَا وَمَا بَطَنَ»: مسلم ٢٨٦٧', 'Ahmad (Ibn ʿAbbas ; authentique par ses appuis selon les éditeurs du Mousnad) ; « cherchez refuge auprès d’Allah contre les épreuves, apparentes et cachées » : Mouslim 2867')),
                H(t('At the end of his witr he said: “O Allah, I seek refuge in Your pleasure from Your anger, in Your pardon from Your punishment, and I seek refuge with You from You. I cannot count Your praises: You are as You have praised Yourself.”',
                    'كان ﷺ يقول في آخر وتره: «اللَّهُمَّ إِنِّي أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ، وَبِمُعَافَاتِكَ مِنْ عُقُوبَتِكَ، وَأَعُوذُ بِكَ مِنْكَ، لَا أُحْصِي ثَنَاءً عَلَيْكَ، أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ».',
                    'À la fin de son witr, il disait : « Ô Allah, je cherche refuge dans Ton agrément contre Ta colère, dans Ton pardon contre Ton châtiment, et je cherche refuge auprès de Toi contre Toi. Je ne peux dénombrer Tes louanges : Tu es tel que Tu T’es loué Toi-même. »'),
                    t('Abu Dawud 1427, al-Tirmidhi 3566 (ʿAli); in prostration: Muslim 486 (ʿAʾisha)', 'أبو داود ١٤٢٧، الترمذي ٣٥٦٦ (علي)، وفي السجود: مسلم ٤٨٦ (عائشة)', 'Abou Dawoud 1427, at-Tirmidhi 3566 (ʿAli) ; en prosternation : Mouslim 486 (ʿAʾicha)'))
            ]
        },
        {
            id: 'day', icon: 'wb_twilight', title: t('Morning, evening and sleep', 'الصباح والمساء والنوم', 'Matin, soir et sommeil'),
            blocks: [
                H(t('In the evening he said: “We have reached the evening and the dominion belongs to Allah; praise be to Allah; there is no god but Allah alone, without partner; His is the dominion and His the praise, and He has power over all things. My Lord, I ask You for the good of this night and what follows it, and I seek refuge with You from the evil of this night and what follows it. My Lord, I seek refuge with You from laziness and the misery of old age. My Lord, I seek refuge with You from a punishment in the Fire and a punishment in the grave.” And in the morning the same, with “We have reached the morning”.',
                    'كان ﷺ إذا أمسى قال: «أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ»، وإذا أصبح قال ذلك أيضاً: «أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ».',
                    'Le soir, il disait : « Nous voici au soir et la royauté appartient à Allah ; louange à Allah ; nul dieu qu’Allah, Seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose. Seigneur, je Te demande le bien de cette nuit et de ce qui la suit, et je cherche refuge auprès de Toi contre le mal de cette nuit et de ce qui la suit. Seigneur, je cherche refuge auprès de Toi contre la paresse et les maux de la vieillesse. Seigneur, je cherche refuge auprès de Toi contre un châtiment dans le Feu et un châtiment dans la tombe. » Et le matin de même, avec « Nous voici au matin ».'),
                    t('Muslim 2723 (Ibn Masʿud)', 'مسلم ٢٧٢٣ (ابن مسعود)', 'Mouslim 2723 (Ibn Masʿoud)')),
                H(t('Abu Bakr asked to be taught what to say morning and evening. He said: “Say: O Allah, Creator of the heavens and the earth, Knower of the unseen and the seen, there is no god but You, Lord and Owner of all things; I seek refuge with You from the evil of my soul, and from the evil of Satan and his call to associate others with You.”',
                    'قال أبو بكر: يا رسول الله، علّمني ما أقول إذا أصبحت وإذا أمسيت، فقال: «يَا أَبَا بَكْرٍ، قُلِ: اللَّهُمَّ فَاطِرَ السَّمَوَاتِ وَالْأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، لَا إِلَهَ إِلَّا أَنْتَ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ».',
                    'Abou Bakr demanda qu’on lui enseigne quoi dire matin et soir. Il dit : « Dis : Ô Allah, Créateur des cieux et de la terre, Connaisseur de l’invisible et du visible, nul dieu que Toi, Seigneur et Possesseur de toute chose ; je cherche refuge auprès de Toi contre le mal de mon âme, et contre le mal de Satan et son appel à l’association. »'),
                    t('al-Tirmidhi 3529 (ʿAbd Allah ibn ʿAmr); Abu Dawud 5067', 'الترمذي ٣٥٢٩ (عبد الله بن عمرو)، أبو داود ٥٠٦٧', 'at-Tirmidhi 3529 (ʿAbd Allah ibn ʿAmr) ; Abou Dawoud 5067')),
                H(t('He never left these words, morning and evening: “O Allah, I ask You for well-being in this world and the next. O Allah, I ask You for pardon and well-being in my religion and my worldly life, my family and my wealth. O Allah, cover my faults and calm my fears. O Allah, guard me from in front of me and behind me, from my right and my left and from above me, and I seek refuge in Your greatness from being struck down from beneath me.”',
                    'لم يكن ﷺ يدع هؤلاء الدعوات حين يمسي وحين يصبح: «اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي».',
                    'Il ne délaissait jamais ces invocations, matin et soir : « Ô Allah, je Te demande le salut ici-bas et dans l’au-delà. Ô Allah, je Te demande le pardon et le salut dans ma religion et ma vie, ma famille et mes biens. Ô Allah, couvre mes défauts et apaise mes craintes. Ô Allah, protège-moi par devant et par derrière, à ma droite, à ma gauche et par au-dessus, et je cherche refuge dans Ta grandeur contre le fait d’être frappé par en dessous. »'),
                    t('Abu Dawud 5074, Ibn Majah 3871 (Ibn ʿUmar)', 'أبو داود ٥٠٧٤، ابن ماجه ٣٨٧١ (ابن عمر)', 'Abou Dawoud 5074, Ibn Maja 3871 (Ibn ʿOumar)')),
                H(t('Before sleeping, lying on the right side: “O Allah, Lord of the heavens, Lord of the earth and Lord of the mighty Throne, our Lord and Lord of all things, Splitter of the seed and the date-stone, Revealer of the Torah, the Gospel and the Criterion, I seek refuge with You from the evil of everything You hold by its forelock. O Allah, You are the First, nothing is before You; You are the Last, nothing is after You; You are the Manifest, nothing is above You; You are the Hidden, nothing is beyond You. Settle our debts for us and free us from poverty.”',
                    'إذا أراد أحدنا أن ينام اضطجع على شقه الأيمن ثم قال: «اللَّهُمَّ رَبَّ السَّمَاوَاتِ، وَرَبَّ الْأَرْضِ، وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالْفُرْقَانِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ، اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ، اقْضِ عَنَّا الدَّيْنَ، وَأَغْنِنَا مِنَ الْفَقْرِ».',
                    'Avant de dormir, couché sur le côté droit : « Ô Allah, Seigneur des cieux, Seigneur de la terre et Seigneur du Trône immense, notre Seigneur et Seigneur de toute chose, Celui qui fend la graine et le noyau, qui a révélé la Torah, l’Évangile et le Discernement, je cherche refuge auprès de Toi contre le mal de toute chose que Tu tiens par le toupet. Ô Allah, Tu es le Premier, rien n’est avant Toi ; Tu es le Dernier, rien n’est après Toi ; Tu es l’Apparent, rien n’est au-dessus de Toi ; Tu es le Caché, rien n’est en deçà de Toi. Acquitte nos dettes et délivre-nous de la pauvreté. »'),
                    t('Muslim 2713 (Abu Hurayra)', 'مسلم ٢٧١٣ (أبو هريرة)', 'Mouslim 2713 (Abou Hourayra)'))
            ]
        },
        {
            id: 'places', icon: 'place', title: t('Going out, travelling, places and weather', 'الخروج والسفر والمنازل والريح', 'Sortir, voyager, lieux et vent'),
            blocks: [
                H(t('He never left his house without saying: “O Allah, I seek refuge with You lest I stray or be led astray, lest I slip or be made to slip, lest I wrong or be wronged, lest I act foolishly or be treated foolishly.”',
                    'ما خرج ﷺ من بيته قطّ إلا قال: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ».',
                    'Il ne sortait jamais de chez lui sans dire : « Ô Allah, je cherche refuge auprès de Toi contre le fait de m’égarer ou d’être égaré, de trébucher ou d’être fait trébucher, d’être injuste ou de subir l’injustice, d’agir sottement ou d’en être victime. »'),
                    t('Abu Dawud 5094, al-Tirmidhi 3427 (Umm Salama)', 'أبو داود ٥٠٩٤، الترمذي ٣٤٢٧ (أم سلمة)', 'Abou Dawoud 5094, at-Tirmidhi 3427 (Oumm Salama)')),
                H(t('On entering the toilet he said: “O Allah, I seek refuge with You from the male and female devils.”',
                    'كان ﷺ إذا دخل الخلاء قال: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ».',
                    'En entrant aux toilettes, il disait : « Ô Allah, je cherche refuge auprès de Toi contre les démons mâles et femelles. »'),
                    t('Bukhari 142, Muslim 375 (Anas)', 'البخاري ١٤٢، مسلم ٣٧٥ (أنس)', 'Boukhari 142, Mouslim 375 (Anas)')),
                H(t('When he travelled he sought refuge from the hardship of the journey, a sorrowful return, decline after increase, the prayer of the wronged, and a bad sight in family and wealth.',
                    'كان ﷺ إذا سافر يتعوّذ «مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمُنْقَلَبِ، وَالْحَوْرِ بَعْدَ الْكَوْرِ، وَدَعْوَةِ الْمَظْلُومِ، وَسُوءِ الْمَنْظَرِ فِي الْأَهْلِ وَالْمَالِ».',
                    'En voyage, il cherchait refuge contre la fatigue du voyage, un retour affligeant, le déclin après l’essor, l’invocation de l’opprimé, et un triste spectacle dans la famille et les biens.'),
                    t('Muslim 1343 (ʿAbd Allah ibn Sarjis)', 'مسلم ١٣٤٣ (عبد الله بن سرجس)', 'Mouslim 1343 (ʿAbd Allah ibn Sarjis)')),
                H(t('“Whoever stops at a place and says: I seek refuge in the perfect words of Allah from the evil of what He created, nothing will harm him until he leaves that place.”',
                    '«مَنْ نَزَلَ مَنْزِلًا ثُمَّ قَالَ: أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ، لَمْ يَضُرَّهُ شَيْءٌ حَتَّى يَرْتَحِلَ مِنْ مَنْزِلِهِ ذَلِكَ».',
                    '« Celui qui s’arrête en un lieu et dit : Je cherche refuge dans les paroles parfaites d’Allah contre le mal de ce qu’Il a créé, rien ne lui nuira jusqu’à ce qu’il quitte ce lieu. »'),
                    t('Muslim 2708 (Khawla bint Hakim)', 'مسلم ٢٧٠٨ (خولة بنت حكيم)', 'Mouslim 2708 (Khawla bint Hakim)')),
                H(t('When the wind blew strongly he said: “O Allah, I ask You for its good, the good of what is in it and the good of what it was sent with; and I seek refuge with You from its evil, the evil of what is in it and the evil of what it was sent with.”',
                    'كان ﷺ إذا عصفت الريح قال: «اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَخَيْرَ مَا فِيهَا، وَخَيْرَ مَا أُرْسِلَتْ بِهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا، وَشَرِّ مَا فِيهَا، وَشَرِّ مَا أُرْسِلَتْ بِهِ».',
                    'Quand le vent soufflait fort, il disait : « Ô Allah, je Te demande son bien, le bien de ce qu’il contient et le bien de ce avec quoi il a été envoyé ; et je cherche refuge auprès de Toi contre son mal, le mal de ce qu’il contient et le mal de ce avec quoi il a été envoyé. »'),
                    t('Muslim 899 (ʿAʾisha)', 'مسلم ٨٩٩ (عائشة)', 'Mouslim 899 (ʿAʾicha)'))
            ]
        },
        {
            id: 'protect', icon: 'shield', title: t('Protection from what we fear', 'التحصّن مما نخاف', 'Se protéger de ce qu’on craint'),
            blocks: [
                H(t('He used to seek protection for al-Hasan and al-Husayn, saying: “Your father (Ibrahim) used it for Ismaʿil and Ishaq: I seek refuge for you both in the perfect words of Allah from every devil and every poisonous creature, and from every evil eye.”',
                    'كان ﷺ يعوّذ الحسن والحسين ويقول: «إِنَّ أَبَاكُمَا كَانَ يُعَوِّذُ بِهَا إِسْمَاعِيلَ وَإِسْحَاقَ: أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ».',
                    'Il demandait la protection pour al-Hasan et al-Houssayn, en disant : « Votre père (Ibrahim) l’utilisait pour Ismaʿil et Ishaq : Je cherche refuge pour vous dans les paroles parfaites d’Allah contre tout diable et toute bête venimeuse, et contre tout mauvais œil. »'),
                    t('Bukhari 3371 (Ibn ʿAbbas)', 'البخاري ٣٣٧١ (ابن عباس)', 'Boukhari 3371 (Ibn ʿAbbas)')),
                H(t('He used to seek refuge from the jinn and from the human eye, until the two Muʿawwidhat (al-Falaq and al-Nas) were revealed; then he took them and left everything else.',
                    'كان ﷺ يتعوّذ من الجانّ وعين الإنسان، حتى نزلت المعوّذتان، فلما نزلتا أخذ بهما وترك ما سواهما.',
                    'Il cherchait refuge contre les djinns et l’œil humain, jusqu’à la révélation des deux Muʿawwidhat (al-Falaq et an-Nas) ; alors il les prit et laissa tout le reste.'),
                    t('al-Tirmidhi 2058, Ibn Majah 3511 (Abu Saʿid)', 'الترمذي ٢٠٥٨، ابن ماجه ٣٥١١ (أبو سعيد)', 'at-Tirmidhi 2058, Ibn Maja 3511 (Abou Saʿid)')),
                H(t('When he feared a people he said: “O Allah, we place You before them, and we seek refuge with You from their evils.”',
                    'كان ﷺ إذا خاف قوماً قال: «اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ، وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ».',
                    'Quand il craignait des gens, il disait : « Ô Allah, nous Te plaçons face à eux, et nous cherchons refuge auprès de Toi contre leurs méfaits. »'),
                    t('Abu Dawud 1537 (Abu Musa)', 'أبو داود ١٥٣٧ (أبو موسى)', 'Abou Dawoud 1537 (Abou Moussa)')),
                H(t('Shakal ibn Humayd asked to be taught a refuge. He took his hand and said: “Say: O Allah, I seek refuge with You from the evil of my hearing, the evil of my sight, the evil of my tongue, the evil of my heart and the evil of my desire.”',
                    'قال شَكَل بن حميد: يا رسول الله، علّمني تعوّذاً أتعوّذ به، فأخذ بكفّي فقال: «قُلْ: اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ سَمْعِي، وَمِنْ شَرِّ بَصَرِي، وَمِنْ شَرِّ لِسَانِي، وَمِنْ شَرِّ قَلْبِي، وَمِنْ شَرِّ مَنِيِّي».',
                    'Chakal ibn Houmayd demanda qu’on lui enseigne une formule de refuge. Il lui prit la main et dit : « Dis : Ô Allah, je cherche refuge auprès de Toi contre le mal de mon ouïe, de ma vue, de ma langue, de mon cœur et de mon désir. »'),
                    t('Abu Dawud 1551, al-Tirmidhi 3492', 'أبو داود ١٥٥١، الترمذي ٣٤٩٢', 'Abou Dawoud 1551, at-Tirmidhi 3492')),
                H(t('He said to Abu Bakr: “By the One in whose hand is my soul, shirk is more hidden than the creeping of an ant. Shall I show you something that removes it, little and much? Say: O Allah, I seek refuge with You from associating anything with You knowingly, and I ask Your forgiveness for what I do not know.”',
                    'قال ﷺ لأبي بكر: «وَالَّذِي نَفْسِي بِيَدِهِ، لَلشِّرْكُ أَخْفَى مِنْ دَبِيبِ النَّمْلِ، أَلَا أَدُلُّكَ عَلَى شَيْءٍ إِذَا قُلْتَهُ ذَهَبَ عَنْكَ قَلِيلُهُ وَكَثِيرُهُ؟ قُلِ: اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ».',
                    'Il dit à Abou Bakr : « Par Celui qui tient mon âme dans Sa main, l’association est plus discrète que le pas d’une fourmi. Veux-tu que je t’indique une chose qui l’ôte, peu ou prou ? Dis : Ô Allah, je cherche refuge auprès de Toi contre le fait de T’associer quoi que ce soit en le sachant, et je Te demande pardon pour ce que je ne sais pas. »'),
                    t('al-Bukhari in al-Adab al-Mufrad 716 (Maʿqil ibn Yasar; graded sahih by al-Albani)', 'البخاري في الأدب المفرد ٧١٦ (معقل بن يسار؛ صححه الألباني)', 'al-Boukhari dans al-Adab al-Moufrad 716 (Maʿqil ibn Yasar ; jugé authentique par al-Albani)'))
            ]
        },
        {
            id: 'heart', icon: 'favorite', title: t('Faith, the heart and character', 'الإيمان والقلب والأخلاق', 'La foi, le cœur et le caractère'),
            blocks: [
                H(t('“O Allah, to You I have submitted, in You I believe, on You I rely, to You I turn, and by You I argue. O Allah, I seek refuge in Your might — there is no god but You — lest You let me go astray. You are the Living who does not die, while jinn and humans die.”',
                    '«اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، وَبِكَ خَاصَمْتُ، اللَّهُمَّ إِنِّي أَعُوذُ بِعِزَّتِكَ، لَا إِلَهَ إِلَّا أَنْتَ، أَنْ تُضِلَّنِي، أَنْتَ الْحَيُّ الَّذِي لَا يَمُوتُ، وَالْجِنُّ وَالْإِنْسُ يَمُوتُونَ».',
                    '« Ô Allah, à Toi je me suis soumis, en Toi je crois, sur Toi je m’appuie, vers Toi je reviens, et par Toi je dispute. Ô Allah, je cherche refuge dans Ta puissance — nul dieu que Toi — contre le fait que Tu m’égares. Tu es le Vivant qui ne meurt pas, alors que djinns et humains meurent. »'),
                    t('Muslim 2717, Bukhari 7383 (Ibn ʿAbbas)', 'مسلم ٢٧١٧، البخاري ٧٣٨٣ (ابن عباس)', 'Mouslim 2717, Boukhari 7383 (Ibn ʿAbbas)')),
                H(t('“O Allah, I seek refuge with You from the evil of what I have done and the evil of what I have not done.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ مَا عَمِلْتُ، وَمِنْ شَرِّ مَا لَمْ أَعْمَلْ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre le mal de ce que j’ai fait et le mal de ce que je n’ai pas fait. »'),
                    t('Muslim 2716 (ʿAʾisha)', 'مسلم ٢٧١٦ (عائشة)', 'Mouslim 2716 (ʿAʾicha)')),
                H(t('“O Allah, I seek refuge with You from evil character, evil deeds and evil desires.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ مُنْكَرَاتِ الْأَخْلَاقِ، وَالْأَعْمَالِ، وَالْأَهْوَاءِ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre les mauvais caractères, les mauvaises actions et les mauvaises passions. »'),
                    t('al-Tirmidhi 3591 (Qutba ibn Malik)', 'الترمذي ٣٥٩١ (قطبة بن مالك)', 'at-Tirmidhi 3591 (Qoutba ibn Malik)')),
                H(t('Abu Bakra said after every prayer: “O Allah, I seek refuge with You from disbelief, poverty and the punishment of the grave”, and told his son: “Hold to them, my son, for the Messenger of Allah ﷺ used to say them after every prayer.”',
                    'كان أبو بكرة يدعو دبر كل صلاة: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَعَذَابِ الْقَبْرِ»، وقال لابنه: «فالزمهنّ يا بنيّ، فإن رسول الله ﷺ كان يدعو بهنّ في دبر كل صلاة».',
                    'Abou Bakra disait après chaque prière : « Ô Allah, je cherche refuge auprès de Toi contre la mécréance, la pauvreté et le châtiment de la tombe », et dit à son fils : « Tiens-t’y, mon fils, car le Messager d’Allah ﷺ les disait après chaque prière. »'),
                    t('al-Nasaʾi 1347 (Abu Bakra)', 'النسائي ١٣٤٧ (أبو بكرة)', 'an-Nasaʾi 1347 (Abou Bakra)')),
                H(t('“O Allah, I seek refuge with You from the passing of Your blessing, the change of Your protection, the suddenness of Your punishment, and all Your displeasure.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre la disparition de Ton bienfait, le changement de Ta protection, la soudaineté de Ton châtiment, et tout ce qui Te courrouce. »'),
                    t('Muslim 2739 (Ibn ʿUmar)', 'مسلم ٢٧٣٩ (ابن عمر)', 'Mouslim 2739 (Ibn ʿOumar)')),
                H(t('“O Allah, I seek refuge with You from incapacity and laziness, cowardice and miserliness, decrepitude and the punishment of the grave. O Allah, give my soul its piety and purify it, You are the best to purify it, You are its Guardian and Master. O Allah, I seek refuge with You from knowledge that does not benefit, a heart that is not humble, a soul that is never satisfied, and a prayer that is not answered.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ، وَالْكَسَلِ، وَالْجُبْنِ، وَالْبُخْلِ، وَالْهَرَمِ، وَعَذَابِ الْقَبْرِ، اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre l’incapacité et la paresse, la lâcheté et l’avarice, la décrépitude et le châtiment de la tombe. Ô Allah, donne à mon âme sa piété et purifie-la, Tu es le meilleur à la purifier, Tu es son Protecteur et son Maître. Ô Allah, je cherche refuge auprès de Toi contre une science qui ne profite pas, un cœur qui ne s’humilie pas, une âme jamais rassasiée, et une invocation qui n’est pas exaucée. »'),
                    t('Muslim 2722 (Zayd ibn Arqam)', 'مسلم ٢٧٢٢ (زيد بن أرقم)', 'Mouslim 2722 (Zayd ibn Arqam)')),
                H(t('He taught ʿAʾisha: “O Allah, I ask You for all good, now and later, what I know of it and what I do not know; and I seek refuge with You from all evil, now and later, what I know of it and what I do not know…”',
                    'علّمها ﷺ هذا الدعاء: «اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ، عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، وَأَعُوذُ بِكَ مِنَ الشَّرِّ كُلِّهِ، عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ…».',
                    'Il enseigna à ʿAʾicha : « Ô Allah, je Te demande tout le bien, présent et futur, ce que j’en sais et ce que je n’en sais pas ; et je cherche refuge auprès de Toi contre tout le mal, présent et futur, ce que j’en sais et ce que je n’en sais pas… »'),
                    t('Ibn Majah 3846 (ʿAʾisha)', 'ابن ماجه ٣٨٤٦ (عائشة)', 'Ibn Maja 3846 (ʿAʾicha)'))
            ]
        },
        {
            id: 'trials', icon: 'healing', title: t('The trials of life', 'شدائد الحياة', 'Les épreuves de la vie'),
            blocks: [
                H(t('He sought refuge from the strain of affliction, the reach of misery, an evil decree, and the gloating of enemies.',
                    'كان ﷺ يتعوّذ «مِنْ جَهْدِ الْبَلَاءِ، وَدَرَكِ الشَّقَاءِ، وَسُوءِ الْقَضَاءِ، وَشَمَاتَةِ الْأَعْدَاءِ».',
                    'Il cherchait refuge contre l’accablement de l’épreuve, l’atteinte du malheur, le mauvais décret, et la joie maligne des ennemis.'),
                    t('Bukhari 6347, Muslim 2707 (Abu Hurayra)', 'البخاري ٦٣٤٧، مسلم ٢٧٠٧ (أبو هريرة)', 'Boukhari 6347, Mouslim 2707 (Abou Hourayra)')),
                H(t('“O Allah, I seek refuge with You from worry and grief, incapacity and laziness, cowardice and miserliness, the burden of debt and being overpowered by men.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l’incapacité et la paresse, la lâcheté et l’avarice, le poids de la dette et la domination des hommes. »'),
                    t('Bukhari 6369 (Anas)', 'البخاري ٦٣٦٩ (أنس)', 'Boukhari 6369 (Anas)')),
                H(t('“O Allah, I seek refuge with You from incapacity and laziness, cowardice, decrepitude and miserliness; I seek refuge with You from the punishment of the grave, and from the trial of life and death.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ، وَالْكَسَلِ، وَالْجُبْنِ، وَالْبُخْلِ، وَالْهَرَمِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre l’incapacité et la paresse, la lâcheté, l’avarice et la décrépitude ; contre le châtiment de la tombe, et contre l’épreuve de la vie et de la mort. »'),
                    t('Bukhari 6367, Muslim 2706 (Anas)', 'البخاري ٦٣٦٧، مسلم ٢٧٠٦ (أنس)', 'Boukhari 6367, Mouslim 2706 (Anas)')),
                H(t('“O Allah, I seek refuge with You from laziness and decrepitude, sin and debt, the trial and punishment of the grave, the trial and punishment of the Fire, the evil of the trial of wealth; and I seek refuge with You from the trial of poverty…”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكَسَلِ، وَالْهَرَمِ، وَالْمَأْثَمِ، وَالْمَغْرَمِ، وَمِنْ فِتْنَةِ الْقَبْرِ، وَعَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ النَّارِ، وَعَذَابِ النَّارِ، وَمِنْ شَرِّ فِتْنَةِ الْغِنَى، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْفَقْرِ…».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre la paresse et la décrépitude, le péché et la dette, l’épreuve et le châtiment de la tombe, l’épreuve et le châtiment du Feu, le mal de l’épreuve de la richesse ; et contre l’épreuve de la pauvreté… »'),
                    t('Bukhari 6368, Muslim 589 (ʿAʾisha)', 'البخاري ٦٣٦٨، مسلم ٥٨٩ (عائشة)', 'Boukhari 6368, Mouslim 589 (ʿAʾicha)')),
                H(t('He taught these words as writing is taught: “O Allah, I seek refuge with You from miserliness, from cowardice, from being returned to the worst of old age, and from the trial of this world and the punishment of the grave.”',
                    'كان ﷺ يعلّمنا هؤلاء الكلمات كما تُعلَّم الكتابة: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبُخْلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ، وَأَعُوذُ بِكَ مِنْ أَنْ نُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا وَعَذَابِ الْقَبْرِ».',
                    'Il enseignait ces mots comme on enseigne l’écriture : « Ô Allah, je cherche refuge auprès de Toi contre l’avarice, contre la lâcheté, contre le retour à l’âge le plus vil, et contre l’épreuve de ce monde et le châtiment de la tombe. »'),
                    t('Bukhari 6365 (Saʿd ibn Abi Waqqas)', 'البخاري ٦٣٦٥ (سعد بن أبي وقاص)', 'Boukhari 6365 (Saʿd ibn Abi Waqqas)')),
                H(t('He sought refuge from five: cowardice, miserliness, a bad old age, the trial of the heart, and the punishment of the grave.',
                    'كان ﷺ يتعوّذ من خمس: «مِنَ الْجُبْنِ، وَالْبُخْلِ، وَسُوءِ الْعُمُرِ، وَفِتْنَةِ الصَّدْرِ، وَعَذَابِ الْقَبْرِ».',
                    'Il cherchait refuge contre cinq choses : la lâcheté, l’avarice, une mauvaise vieillesse, l’épreuve du cœur, et le châtiment de la tombe.'),
                    t('Abu Dawud 1539, al-Nasaʾi 5443 (ʿUmar)', 'أبو داود ١٥٣٩، النسائي ٥٤٤٣ (عمر)', 'Abou Dawoud 1539, an-Nasaʾi 5443 (ʿOumar)')),
                H(t('“O Allah, I seek refuge with You from the burden of debt, from being overpowered by the enemy, and from the gloating of enemies.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ، وَغَلَبَةِ الْعَدُوِّ، وَشَمَاتَةِ الْأَعْدَاءِ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre le poids de la dette, la domination de l’ennemi, et la joie maligne des ennemis. »'),
                    t('al-Nasaʾi 5475 (ʿAbd Allah ibn ʿAmr)', 'النسائي ٥٤٧٥ (عبد الله بن عمرو)', 'an-Nasaʾi 5475 (ʿAbd Allah ibn ʿAmr)')),
                H(t('“O Allah, I seek refuge with You from poverty, scarcity and humiliation, and I seek refuge with You from wronging or being wronged.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْفَقْرِ، وَالْقِلَّةِ، وَالذِّلَّةِ، وَأَعُوذُ بِكَ مِنْ أَنْ أَظْلِمَ أَوْ أُظْلَمَ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre la pauvreté, le manque et l’humiliation, et contre le fait d’être injuste ou de subir l’injustice. »'),
                    t('Abu Dawud 1544, al-Nasaʾi 5460 (Abu Hurayra)', 'أبو داود ١٥٤٤، النسائي ٥٤٦٠ (أبو هريرة)', 'Abou Dawoud 1544, an-Nasaʾi 5460 (Abou Hourayra)')),
                H(t('“O Allah, I seek refuge with You from hunger, for it is a bad bedfellow, and I seek refuge with You from betrayal, for it is a bad inner companion.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْجُوعِ، فَإِنَّهُ بِئْسَ الضَّجِيعُ، وَأَعُوذُ بِكَ مِنَ الْخِيَانَةِ، فَإِنَّهَا بِئْسَتِ الْبِطَانَةُ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre la faim, car c’est un mauvais compagnon de lit, et contre la trahison, car c’est une mauvaise confidente. »'),
                    t('Abu Dawud 1547, al-Nasaʾi 5468 (Abu Hurayra)', 'أبو داود ١٥٤٧، النسائي ٥٤٦٨ (أبو هريرة)', 'Abou Dawoud 1547, an-Nasaʾi 5468 (Abou Hourayra)')),
                H(t('“O Allah, I seek refuge with You from leprosy, madness, elephantiasis and all evil diseases.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ، وَالْجُنُونِ، وَالْجُذَامِ، وَمِنْ سَيِّئِ الْأَسْقَامِ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre la lèpre blanche, la folie, la lèpre et toutes les mauvaises maladies. »'),
                    t('Abu Dawud 1554 (Anas)', 'أبو داود ١٥٥٤ (أنس)', 'Abou Dawoud 1554 (Anas)')),
                H(t('“O Allah, I seek refuge with You from a bad neighbour in the place where one stays, for the neighbour in the desert moves on.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَارِ السَّوْءِ فِي دَارِ الْمُقَامَةِ، فَإِنَّ جَارَ الْبَادِيَةِ يَتَحَوَّلُ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre le mauvais voisin là où l’on réside, car le voisin du désert, lui, s’en va. »'),
                    t('al-Nasaʾi 5502 (Abu Hurayra)', 'النسائي ٥٥٠٢ (أبو هريرة)', 'an-Nasaʾi 5502 (Abou Hourayra)')),
                H(t('“O Allah, I seek refuge with You from a bad day, a bad night, a bad hour, a bad companion, and a bad neighbour in the place where one stays.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ يَوْمِ السُّوءِ، وَمِنْ لَيْلَةِ السُّوءِ، وَمِنْ سَاعَةِ السُّوءِ، وَمِنْ صَاحِبِ السُّوءِ، وَمِنْ جَارِ السُّوءِ فِي دَارِ الْمُقَامَةِ».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre un mauvais jour, une mauvaise nuit, une mauvaise heure, un mauvais compagnon, et un mauvais voisin là où l’on réside. »'),
                    t('al-Tabarani, al-Muʿjam al-Kabir (ʿUqba ibn ʿAmir; graded hasan by al-Albani)', 'الطبراني في الكبير (عقبة بن عامر؛ حسّنه الألباني)', 'at-Tabarani, al-Moʿjam al-Kabir (ʿOuqba ibn ʿAmir ; jugé bon par al-Albani)')),
                H(t('“O Allah, I seek refuge with You from being crushed by a building, from falling from a height, from drowning, burning and decrepitude; I seek refuge with You lest Satan confound me at death, lest I die fleeing in Your path, and lest I die stung by a venomous creature.”',
                    '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَدْمِ، وَأَعُوذُ بِكَ مِنَ التَّرَدِّي، وَأَعُوذُ بِكَ مِنَ الْغَرَقِ، وَالْحَرَقِ، وَالْهَرَمِ، وَأَعُوذُ بِكَ أَنْ يَتَخَبَّطَنِي الشَّيْطَانُ عِنْدَ الْمَوْتِ، وَأَعُوذُ بِكَ أَنْ أَمُوتَ فِي سَبِيلِكَ مُدْبِرًا، وَأَعُوذُ بِكَ أَنْ أَمُوتَ لَدِيغًا».',
                    '« Ô Allah, je cherche refuge auprès de Toi contre l’effondrement d’un bâtiment, la chute d’une hauteur, la noyade, le feu et la décrépitude ; contre le fait que Satan me trouble à la mort, que je meure en fuyant dans Ton sentier, et que je meure piqué par une bête venimeuse. »'),
                    t('Abu Dawud 1552, al-Nasaʾi 5531 (Abu al-Yasar)', 'أبو داود ١٥٥٢، النسائي ٥٥٣١ (أبو اليسر)', 'Abou Dawoud 1552, an-Nasaʾi 5531 (Abou al-Yasar)')),
                { links: [{ href: '/adhkar-as-sabah-wal-masa/', icon: 'wb_twilight', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Invocations du matin et du soir') }, { href: '/hisn-al-muslim/', icon: 'shield_moon', label: t('Hisn al-Muslim', 'حصن المسلم', 'Hisn al-Mouslim') }, { href: '/ar-ruqya-ash-shariyya/', icon: 'healing', label: t('Ruqya', 'الرقية الشرعية', 'La roqya') }] }
            ]
        }
    ]
};

makeGuideApp('istiadhat', DOC, { ar: 'الأربعون في الاستعاذات النبوية', en: 'Forty prophetic refuges', fr: 'Quarante refuges prophétiques' }, { saveProgress });
