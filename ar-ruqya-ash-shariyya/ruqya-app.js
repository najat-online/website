import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Ruqya (الرقية الشرعية): healing by the Quran and the duʿas of the Prophet ﷺ, recited over oneself or
// another. What it is and its three conditions, the verses, the Prophetic words, how to do it, the evil
// eye, magic and protection, and what is forbidden (amulets, soothsayers). Every hadith checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Ruqya is reciting the Quran and the duʿas of the Prophet ﷺ over the sick, the one struck by the eye or by magic, or over yourself. The cure is from Allah alone; the words are the means.',
        'الرقية قراءة القرآن وأدعية النبي ﷺ على المريض والمعين والمسحور، أو على نفسك. والشفاء من الله وحده، والكلمات سبب.',
        'La roqya est la récitation du Coran et des invocations du Prophète ﷺ sur le malade, la personne atteinte par le mauvais œil ou la sorcellerie, ou sur soi-même. La guérison vient d’Allah seul ; les paroles sont un moyen.'),
    sections: [
        {
            id: 'what', icon: 'help', title: t('What ruqya is', 'ما الرقية؟', 'Qu’est-ce que la roqya ?'),
            blocks: [
                { verse: [17, 82] },
                H('“Show me your ruqyas. There is no harm in ruqya as long as it contains no shirk.”',
                    '«اعْرِضُوا عَلَيَّ رُقَاكُمْ، لَا بَأْسَ بِالرُّقَى مَا لَمْ يَكُنْ فِيهِ شِرْكٌ».',
                    '« Présentez-moi vos roqyas. Il n’y a pas de mal à la roqya tant qu’elle ne contient pas d’association. »',
                    t('Muslim 2200 (ʿAwf ibn Malik)', 'مسلم ٢٢٠٠ (عوف بن مالك)', 'Mouslim 2200 (ʿAwf ibn Malik)')),
                { p: t('The scholars agree that ruqya is allowed when three conditions are met:', 'وأجمع العلماء على جواز الرقية إذا اجتمعت فيها ثلاثة شروط:', 'Les savants s’accordent sur sa licéité à trois conditions :') },
                { cards: [
                    { icon: 'menu_book', title: t('Words of Allah', 'بكلام الله', 'Paroles d’Allah'), text: t('The Quran, the names and attributes of Allah, or the duʿas reported from the Prophet ﷺ.', 'بالقرآن أو بأسماء الله وصفاته أو بالأدعية المأثورة.', 'Le Coran, les noms et attributs d’Allah, ou les invocations rapportées du Prophète ﷺ.') },
                    { icon: 'translate', title: t('Understood words', 'بكلام مفهوم', 'Des mots compris'), text: t('In Arabic or a language whose meaning is known: no talismans, unknown names or letters.', 'بالعربية أو بما يُعرف معناه، لا طلاسم ولا أسماء مجهولة.', 'En arabe ou dans une langue comprise : ni talismans, ni noms ou lettres inconnus.') },
                    { icon: 'favorite', title: t('Trust in Allah', 'الاعتقاد أنها سبب', 'La confiance en Allah'), text: t('Believing that the ruqya has no power of its own: Allah is the One who heals.', 'أن يعتقد أنها لا تؤثر بذاتها، بل بتقدير الله، فهو الشافي.', 'Croire que la roqya n’a aucun pouvoir propre : c’est Allah qui guérit.') }
                ] },
                H('Abu Saʿid recited al-Fatiha over a chief stung by a scorpion and he recovered. The Prophet ﷺ said: “How did you know that it is a ruqya?”',
                    'رقى أبو سعيد سيّد قومٍ لُدغ بفاتحة الكتاب فبرأ، فقال النبي ﷺ: «وَمَا أَدْرَاكَ أَنَّهَا رُقْيَةٌ؟».',
                    'Abou Saʿid récita al-Fatiha sur un chef piqué par un scorpion, et il guérit. Le Prophète ﷺ dit : « Comment as-tu su que c’est une roqya ? »',
                    t('Bukhari 5736, Muslim 2201 (Abu Saʿid al-Khudri)', 'البخاري ٥٧٣٦، مسلم ٢٢٠١ (أبو سعيد الخدري)', 'Boukhari 5736, Mouslim 2201 (Abou Saʿid al-Khoudri)')),
                { tip: t('Doing ruqya for others is a kindness: “Whoever of you can benefit his brother, let him do so” (Muslim 2199). But the seventy thousand who enter Paradise without reckoning are those “who do not ask for ruqya… and rely on their Lord” (Bukhari 5705): reciting over yourself is best.',
                    'والرقية للغير إحسان: «مَنِ اسْتَطَاعَ مِنْكُمْ أَنْ يَنْفَعَ أَخَاهُ فَلْيَفْعَلْ» (مسلم ٢١٩٩). لكن السبعين ألفاً الذين يدخلون الجنة بغير حساب هم «الَّذِينَ لَا يَسْتَرْقُونَ… وَعَلَى رَبِّهِمْ يَتَوَكَّلُونَ» (البخاري ٥٧٠٥): فأن ترقي نفسك أفضل.',
                    'Faire la roqya pour autrui est un bienfait : « Que celui d’entre vous qui peut être utile à son frère le fasse » (Mouslim 2199). Mais les soixante-dix mille qui entrent au Paradis sans jugement sont ceux « qui ne demandent pas de roqya… et s’en remettent à leur Seigneur » (Boukhari 5705) : se la faire soi-même est meilleur.') }
            ]
        },
        {
            id: 'verses', icon: 'auto_stories', title: t('The verses', 'آيات الرقية', 'Les versets'),
            blocks: [
                { p: t('Recite with presence of heart, slowly, blowing lightly after the recitation. Al-Fatiha may be repeated seven times; the others once or three times.', 'اقرأ بحضور قلب وتمهّل، وانفث نفثاً خفيفاً بعد القراءة. وتُكرَّر الفاتحة سبعاً إن شئت، وغيرها مرة أو ثلاثاً.', 'Récitez avec présence du cœur, lentement, en soufflant légèrement après la récitation. Al-Fatiha peut être répétée sept fois ; le reste une ou trois fois.') },
                { verse: [1, 1, 7] },
                { verse: [2, 255] },
                { p: t('Ayat al-Kursi at night: “a guardian from Allah will stay with you and no devil will come near you until morning” (Bukhari 2311).', 'آية الكرسي عند النوم: «لَنْ يَزَالَ عَلَيْكَ مِنَ اللَّهِ حَافِظٌ، وَلَا يَقْرَبُكَ شَيْطَانٌ حَتَّى تُصْبِحَ» (البخاري ٢٣١١).', 'Ayat al-Koursi la nuit : « un gardien d’Allah restera auprès de toi et aucun démon ne t’approchera jusqu’au matin » (Boukhari 2311).') },
                { verse: [2, 285, 286] },
                { p: t('“Whoever recites the last two verses of al-Baqara at night, they will suffice him” (Bukhari 5009).', '«مَنْ قَرَأَ بِالْآيَتَيْنِ مِنْ آخِرِ سُورَةِ الْبَقَرَةِ فِي لَيْلَةٍ كَفَتَاهُ» (البخاري ٥٠٠٩).', '« Celui qui récite les deux derniers versets d’al-Baqara la nuit, ils lui suffiront » (Boukhari 5009).') },
                { verse: [7, 117, 122] },
                { verse: [10, 81, 82] },
                { verse: [20, 69] },
                { verse: [112, 1, 4] },
                { verse: [113, 1, 5] },
                { verse: [114, 1, 6] },
                H('When he ﷺ was ill he would recite the muʿawwidhat over himself and blow; when it became heavy, ʿAʾisha recited them and wiped him with his own hand, for its blessing.',
                    'كان ﷺ ينفث على نفسه في مرضه بالمعوّذات، فلما ثقل كانت عائشة تنفث عليه بهنّ وتمسح بيده لبركتها.',
                    'Malade, il ﷺ récitait les muʿawwidhat sur lui-même et soufflait ; quand cela devint lourd, ʿAʾicha les récitait et le passait de sa propre main, pour sa bénédiction.',
                    t('Bukhari 5735 (ʿAʾisha)', 'البخاري ٥٧٣٥ (عائشة)', 'Boukhari 5735 (ʿAʾicha)')),
                { p: t('Surat al-Baqara in the house drives the devil away (Muslim 780), and “the sorcerers cannot withstand it” (Muslim 804).', 'وسورة البقرة في البيت تطرد الشيطان (مسلم ٧٨٠)، «وَلَا تَسْتَطِيعُهَا الْبَطَلَةُ» أي السحرة (مسلم ٨٠٤).', 'La sourate al-Baqara dans la maison chasse le démon (Mouslim 780), et « les sorciers ne peuvent lui résister » (Mouslim 804).') }
            ]
        },
        {
            id: 'duas', icon: 'back_hand', title: t('The words of the Prophet ﷺ', 'الرقى النبوية', 'Les paroles du Prophète ﷺ'),
            blocks: [
                H('Hand on the place of pain, say «بِسْمِ اللَّهِ» three times, then seven times: «أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ» “I seek refuge in Allah and His power from the evil of what I feel and fear.”',
                    'ضع يدك على الذي تألم من جسدك وقل: «بِسْمِ اللَّهِ» ثلاثاً، وقل سبع مرات: «أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ».',
                    'La main sur l’endroit douloureux, dites «بِسْمِ اللَّهِ» trois fois, puis sept fois : «أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ» « Je cherche refuge auprès d’Allah et de Sa puissance contre le mal que je ressens et que je crains. »',
                    t('Muslim 2202 (ʿUthman ibn Abi al-ʿAs)', 'مسلم ٢٢٠٢ (عثمان بن أبي العاص)', 'Mouslim 2202 (ʿOthman ibn Abi al-ʿAs)')),
                H('Wiping with the right hand: «اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا» “O Allah, Lord of mankind, remove the harm and heal, You are the Healer; there is no healing but Yours, a healing that leaves no illness.”',
                    'يمسح بيده اليمنى ويقول: «اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا».',
                    'En passant la main droite : «اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا» « Ô Allah, Seigneur des hommes, ôte le mal et guéris, Tu es le Guérisseur ; il n’est de guérison que la Tienne, une guérison qui ne laisse aucune maladie. »',
                    t('Bukhari 5743, Muslim 2191 (ʿAʾisha)', 'البخاري ٥٧٤٣، مسلم ٢١٩١ (عائشة)', 'Boukhari 5743, Mouslim 2191 (ʿAʾicha)')),
                H('The ruqya of Jibril: «بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ» “In the name of Allah I do ruqya over you, from everything that harms you, from the evil of every soul or envious eye; may Allah heal you.”',
                    'رقية جبريل: «بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ».',
                    'La roqya de Jibril : «بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ» « Au nom d’Allah je te fais la roqya, contre tout ce qui te nuit, contre le mal de toute âme ou de tout œil envieux ; qu’Allah te guérisse. »',
                    t('Muslim 2186 (Abu Saʿid)', 'مسلم ٢١٨٦ (أبو سعيد)', 'Mouslim 2186 (Abou Saʿid)')),
                H('Over children: «أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ» “I seek refuge for you both in the perfect words of Allah, from every devil and poisonous creature, and from every harmful eye.” (For one child: «أُعِيذُكَ».)',
                    'كان يعوّذ الحسن والحسين: «أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ» (وللواحد: «أُعِيذُكَ»).',
                    'Sur les enfants : «أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ» « Je vous place sous la protection des paroles parfaites d’Allah, contre tout démon et toute bête venimeuse, et contre tout œil nuisible. » (Pour un seul : «أُعِيذُكَ».)',
                    t('Bukhari 3371 (Ibn ʿAbbas)', 'البخاري ٣٣٧١ (ابن عباس)', 'Boukhari 3371 (Ibn ʿAbbas)')),
                H('With a little saliva on the finger and earth: «بِسْمِ اللَّهِ، تُرْبَةُ أَرْضِنَا، بِرِيقَةِ بَعْضِنَا، يُشْفَى سَقِيمُنَا بِإِذْنِ رَبِّنَا».',
                    'يضع إصبعه بريقه على التراب ثم على موضع الألم ويقول: «بِسْمِ اللَّهِ، تُرْبَةُ أَرْضِنَا، بِرِيقَةِ بَعْضِنَا، يُشْفَى سَقِيمُنَا بِإِذْنِ رَبِّنَا».',
                    'Avec un peu de salive sur le doigt et de la terre : «بِسْمِ اللَّهِ، تُرْبَةُ أَرْضِنَا، بِرِيقَةِ بَعْضِنَا، يُشْفَى سَقِيمُنَا بِإِذْنِ رَبِّنَا».',
                    t('Bukhari 5745 (ʿAʾisha)', 'البخاري ٥٧٤٥ (عائشة)', 'Boukhari 5745 (ʿAʾicha)')),
                H('Visiting the sick, seven times: «أَسْأَلُ اللَّهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَكَ» “I ask Allah the Mighty, Lord of the mighty Throne, to heal you.”',
                    'عند المريض سبع مرات: «أَسْأَلُ اللَّهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَكَ».',
                    'Auprès du malade, sept fois : «أَسْأَلُ اللَّهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَكَ» « Je demande à Allah l’Immense, Seigneur du Trône immense, de te guérir. »',
                    t('Abu Dawud 3106 (Ibn ʿAbbas), sahih', 'أبو داود ٣١٠٦ (ابن عباس)، صحيح', 'Abou Daoud 3106 (Ibn ʿAbbas), authentique'))
            ]
        },
        {
            id: 'how', icon: 'checklist', title: t('How to do it', 'كيف ترقي', 'Comment faire'),
            blocks: [
                { steps: [
                    { title: t('Purity and intention', 'الطهارة والنية', 'Pureté et intention'), text: t('Wudu is better but not required. Turn to Allah, certain that He alone heals.', 'الوضوء أفضل وليس بشرط. أقبِل على الله موقناً أنه وحده الشافي.', 'Les ablutions sont meilleures mais pas obligatoires. Tournez-vous vers Allah, certain qu’Il est seul à guérir.') },
                    { title: t('Recite', 'اقرأ', 'Récitez'), text: t('The verses, then the Prophetic words, aloud and slowly.', 'الآيات ثم الرقى النبوية، بصوت مسموع وتمهّل.', 'Les versets puis les paroles prophétiques, à voix audible et lentement.') },
                    { title: t('Blow lightly', 'انفث', 'Soufflez légèrement'), text: t('Into the palms, with a little breath and no spitting, then wipe the head, the face and as much of the body as you can, three times (Bukhari 5017).', 'في الكفّين نفثاً خفيفاً بلا بصاق، ثم امسح بهما رأسك ووجهك وما استطعت من جسدك، ثلاث مرات (البخاري ٥٠١٧).', 'Dans les paumes, d’un léger souffle sans crachat, puis passez-les sur la tête, le visage et ce que vous pouvez du corps, trois fois (Boukhari 5017).') },
                    { title: t('Hand on the pain', 'اليد على الألم', 'La main sur la douleur'), text: t('With the duʿa of ʿUthman ibn Abi al-ʿAs (Muslim 2202).', 'مع دعاء عثمان بن أبي العاص (مسلم ٢٢٠٢).', 'Avec l’invocation de ʿOthman ibn Abi al-ʿAs (Mouslim 2202).') },
                    { title: t('Water', 'الماء', 'L’eau'), text: t('Many scholars allow reciting into water and drinking it or washing with it; the Sunnah of the eye is below.', 'وأجاز كثير من العلماء القراءة في الماء وشربه أو الاغتسال به، وسنة العين في القسم التالي.', 'Beaucoup de savants permettent de réciter sur de l’eau puis de la boire ou de s’en laver ; la Sunna du mauvais œil est plus bas.') },
                    { title: t('Keep going, and take the means', 'داوم وخذ بالأسباب', 'Persévérez, et soignez-vous'), text: t('Repeat daily with patience, and see a doctor too: ruqya and medicine go together.', 'كرّر كل يوم بصبر، وراجع الطبيب أيضاً: الرقية والدواء لا يتعارضان.', 'Répétez chaque jour avec patience, et consultez aussi un médecin : roqya et médecine vont ensemble.') }
                ] },
                { check: { id: 'ruqya.self', items: [
                    { text: t('Al-Fatiha (seven times)', 'الفاتحة (سبعاً)', 'Al-Fatiha (sept fois)') },
                    { text: t('Ayat al-Kursi', 'آية الكرسي', 'Ayat al-Koursi') },
                    { text: t('The end of al-Baqara', 'خواتيم البقرة', 'La fin d’al-Baqara') },
                    { text: t('Al-Ikhlas, al-Falaq, an-Nas (three times)', 'الإخلاص والمعوذتان (ثلاثاً)', 'Al-Ikhlas, al-Falaq, an-Nas (trois fois)'), tag: 'sunnah' },
                    { text: t('Hand on the pain: bismillah ×3, aʿudhu ×7', 'اليد على الألم: بسم الله ٣ وأعوذ ٧', 'La main sur la douleur : bismillah ×3, aʿoudhou ×7'), tag: 'sunnah' },
                    { text: t('Allahumma rabba n-nas…', 'اللهم رب الناس…', 'Allahoumma rabba n-nas…'), tag: 'sunnah' }
                ] } }
            ]
        },
        {
            id: 'eye', icon: 'visibility', title: t('The evil eye', 'العين', 'Le mauvais œil'),
            blocks: [
                H('“The eye is real. If anything were to overtake destiny, the eye would. And when you are asked to wash, then wash.”',
                    '«الْعَيْنُ حَقٌّ، وَلَوْ كَانَ شَيْءٌ سَابَقَ الْقَدَرَ سَبَقَتْهُ الْعَيْنُ، وَإِذَا اسْتُغْسِلْتُمْ فَاغْسِلُوا».',
                    '« Le mauvais œil est réel. Si quelque chose devait devancer le destin, ce serait l’œil. Et si l’on vous demande de vous laver, lavez-vous. »',
                    t('Muslim 2188 (Ibn ʿAbbas)', 'مسلم ٢١٨٨ (ابن عباس)', 'Mouslim 2188 (Ibn ʿAbbas)')),
                { p: t('He ﷺ ordered ruqya for the eye (Bukhari 5738) and allowed it for the eye, stings and sores (Muslim 2196).', 'وأمر ﷺ بالاسترقاء من العين (البخاري ٥٧٣٨)، ورخّص في الرقية من العين والحُمة والنملة (مسلم ٢١٩٦).', 'Il ﷺ ordonna la roqya contre l’œil (Boukhari 5738) et la permit pour l’œil, les piqûres et les plaies (Mouslim 2196).') },
                H('When ʿAmir’s eye struck Sahl: “Why would one of you kill his brother? When one of you sees in his brother something that pleases him, let him pray for blessing for him.” Then ʿAmir washed and the water was poured over Sahl.',
                    'لما أصاب عامرُ بن ربيعة سهلاً بعينه قال ﷺ: «عَلَامَ يَقْتُلُ أَحَدُكُمْ أَخَاهُ؟ إِذَا رَأَى أَحَدُكُمْ مِنْ أَخِيهِ مَا يُعْجِبُهُ فَلْيَدْعُ لَهُ بِالْبَرَكَةِ»، ثم أمر عامراً أن يتوضأ فصُبّ الماء على سهل.',
                    'Quand l’œil de ʿAmir atteignit Sahl : « Pourquoi l’un de vous tuerait-il son frère ? Si l’un de vous voit chez son frère ce qui lui plaît, qu’il invoque la bénédiction pour lui. » Puis ʿAmir fit ses ablutions et l’eau fut versée sur Sahl.',
                    t('Ibn Majah 3509 (Abu Umama ibn Sahl), sahih', 'ابن ماجه ٣٥٠٩ (أبو أمامة بن سهل)، صحيح', 'Ibn Maja 3509 (Abou Oumama ibn Sahl), authentique')),
                { list: [
                    t('When something pleases you, say «بَارَكَ اللَّهُ فِيهِ» or «مَا شَاءَ اللَّهُ، لَا قُوَّةَ إِلَّا بِاللَّهِ» (Al-Kahf 18:39).', 'إذا أعجبك شيء فقل: «بَارَكَ اللَّهُ فِيهِ» أو ﴿مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ﴾ (الكهف: ٣٩).', 'Quand quelque chose vous plaît, dites «بَارَكَ اللَّهُ فِيهِ» ou «مَا شَاءَ اللَّهُ، لَا قُوَّةَ إِلَّا بِاللَّهِ» (Al-Kahf 18:39).'),
                    t('If you know who struck, ask them kindly to wash; they should not refuse.', 'إن عُرف العائن طُلب منه برفق أن يغتسل، ولا ينبغي له أن يأبى.', 'Si l’on sait qui a frappé, on lui demande avec douceur de se laver ; il ne doit pas refuser.'),
                    t('Do not accuse people without proof: suspicion breaks bonds and is itself a sin.', 'ولا تتّهم الناس بغير بيّنة، فسوء الظن يقطع الأرحام وهو إثم.', 'N’accusez personne sans preuve : le soupçon brise les liens et c’est un péché.')
                ] }
            ]
        },
        {
            id: 'protect', icon: 'shield', title: t('Daily protection', 'التحصين اليومي', 'La protection quotidienne'),
            blocks: [
                { p: t('Prevention is easier than cure. Keep these each day:', 'الوقاية أيسر من العلاج. حافظ كل يوم على:', 'Prévenir est plus facile que guérir. Gardez chaque jour :') },
                H('“Say Qul huwa Allahu ahad and the two muʿawwidhatayn in the evening and the morning, three times: they will suffice you against everything.”',
                    '«قُلْ: قُلْ هُوَ اللَّهُ أَحَدٌ وَالْمُعَوِّذَتَيْنِ حِينَ تُمْسِي وَحِينَ تُصْبِحُ ثَلَاثَ مَرَّاتٍ تَكْفِيكَ مِنْ كُلِّ شَيْءٍ».',
                    '« Dis : Qoul houwa Allahou ahad et les deux muʿawwidhatayn le soir et le matin, trois fois : elles te suffiront contre toute chose. »',
                    t('Tirmidhi 3575 (ʿAbdullah ibn Khubayb), hasan sahih', 'الترمذي ٣٥٧٥ (عبد الله بن خبيب)، حسن صحيح', 'Tirmidhi 3575 (ʿAbdallah ibn Khoubayb), hasan sahih')),
                H('Three times morning and evening: «بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ» — “no sudden affliction will strike him.”',
                    'ثلاثاً صباحاً ومساءً: «بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ»، «لَمْ تُصِبْهُ فَجْأَةُ بَلَاءٍ».',
                    'Trois fois matin et soir : «بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ» — « aucun malheur soudain ne le frappera. »',
                    t('Abu Dawud 5088 (ʿUthman ibn ʿAffan), sahih', 'أبو داود ٥٠٨٨ (عثمان بن عفان)، صحيح', 'Abou Daoud 5088 (ʿOthman ibn ʿAffan), authentique')),
                H('Stopping anywhere: «أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ» — “nothing will harm him until he leaves that place.”',
                    'إذا نزل منزلاً: «أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ»، «لَمْ يَضُرَّهُ شَيْءٌ حَتَّى يَرْتَحِلَ مِنْ مَنْزِلِهِ ذَلِكَ».',
                    'En s’arrêtant quelque part : «أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ» — « rien ne lui nuira jusqu’à ce qu’il quitte ce lieu. »',
                    t('Muslim 2708 (Khawla bint Hakim)', 'مسلم ٢٧٠٨ (خولة بنت حكيم)', 'Mouslim 2708 (Khawla bint Hakim)')),
                { p: t('And seven ʿajwa dates in the morning: “neither poison nor magic will harm him that day” (Bukhari 5445). Ayat al-Kursi and the end of al-Baqara at night, al-Baqara in the house.', 'وسبع تمرات عجوة صباحاً: «لَمْ يَضُرَّهُ فِي ذَلِكَ الْيَوْمِ سُمٌّ وَلَا سِحْرٌ» (البخاري ٥٤٤٥). وآية الكرسي وخواتيم البقرة ليلاً، وسورة البقرة في البيت.', 'Et sept dattes ʿajwa le matin : « ni poison ni sorcellerie ne lui nuiront ce jour-là » (Boukhari 5445). Ayat al-Koursi et la fin d’al-Baqara la nuit, al-Baqara dans la maison.') },
                { links: [
                    { href: '/adhkar-as-sabah-wal-masa/', icon: 'wb_sunny', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Invocations du matin et du soir') },
                    { href: '/tafsir-ayat-al-kursi/', icon: 'shield', label: t('Ayat al-Kursi', 'آية الكرسي', 'Ayat al-Koursi') },
                    { href: '/rafiq-an-nawm/', icon: 'bedtime', label: t('Bedtime companion', 'رفيق النوم', 'Compagnon du coucher') }
                ] }
            ]
        },
        {
            id: 'forbidden', icon: 'block', title: t('What is forbidden', 'ما يُحذَر منه', 'Ce qui est interdit'),
            blocks: [
                H('“Ruqyas, amulets and love-charms are shirk.” (The ruqya meant here is the one of the Jahiliyya, with words of shirk.)',
                    '«إِنَّ الرُّقَى وَالتَّمَائِمَ وَالتِّوَلَةَ شِرْكٌ» (والمراد رقى الجاهلية التي فيها شرك).',
                    '« Les roqyas, les amulettes et les philtres d’amour sont de l’association. » (Il s’agit des roqyas de la Jahiliyya, aux paroles d’association.)',
                    t('Abu Dawud 3883 (Ibn Masʿud), sahih', 'أبو داود ٣٨٨٣ (ابن مسعود)، صحيح', 'Abou Daoud 3883 (Ibn Masʿoud), authentique')),
                H('“Whoever goes to a fortune-teller and asks him about anything, his prayer will not be accepted for forty nights.”',
                    '«مَنْ أَتَى عَرَّافًا فَسَأَلَهُ عَنْ شَيْءٍ لَمْ تُقْبَلْ لَهُ صَلَاةٌ أَرْبَعِينَ لَيْلَةً».',
                    '« Celui qui va voir un devin et l’interroge sur quoi que ce soit, sa prière n’est pas acceptée pendant quarante nuits. »',
                    t('Muslim 2230 (a wife of the Prophet ﷺ)', 'مسلم ٢٢٣٠ (بعض أزواج النبي ﷺ)', 'Mouslim 2230 (une épouse du Prophète ﷺ)')),
                { list: [
                    t('Amulets, threads, blue eyes, horseshoes and hands hung for protection.', 'التمائم والخيوط والخرز الأزرق والحدوة والكفّ المعلّقة للحماية.', 'Amulettes, fils, perles bleues, fers à cheval et mains suspendus pour se protéger.'),
                    t('Anyone who asks your mother’s name, for an animal to be slaughtered, writes squares and numbers, or claims to know the unseen.', 'من يسأل عن اسم الأم، أو يطلب ذبيحة، أو يكتب مربّعات وأرقاماً، أو يدّعي علم الغيب.', 'Celui qui demande le nom de votre mère, exige un sacrifice, écrit des carrés et des chiffres, ou prétend connaître l’invisible.'),
                    t('Mumbled or unknown words, and anyone who seeks to be alone with a woman or touch her under the name of ruqya.', 'الكلام المبهم أو المجهول، ومن يخلو بالمرأة أو يمسّها باسم الرقية.', 'Des paroles marmonnées ou inconnues, et celui qui cherche à s’isoler avec une femme ou à la toucher au nom de la roqya.'),
                    t('Making ruqya a trade of fear: a raqi who frightens you to make you come back.', 'جعل الرقية تجارة بالخوف: راقٍ يخوّفك لتعود إليه.', 'Faire de la roqya un commerce de la peur : un raqi qui vous effraie pour que vous reveniez.')
                ] },
                { tip: t('Not every ache, sadness or failure is the eye or magic. Most illness has a cause a doctor can treat; seeing a jinn behind everything is itself a harm. Recite, take the means, and trust Allah.',
                    'ليس كل وجع أو حزن أو فشل عيناً أو سحراً. فأكثر الأمراض لها أسباب يعالجها الطبيب، وردّ كل شيء إلى الجن ضررٌ في ذاته. فاقرأ، وخذ بالأسباب، وتوكّل على الله.',
                    'Toute douleur, tristesse ou échec n’est pas l’œil ou la sorcellerie. La plupart des maladies ont une cause qu’un médecin peut soigner ; voir un djinn derrière tout est déjà un mal. Récitez, soignez-vous, et faites confiance à Allah.') }
            ]
        }
    ]
};

makeGuideApp('ruqya', DOC, { ar: 'الرقية الشرعية', en: 'Ruqya', fr: 'La roqya' }, { saveProgress });
