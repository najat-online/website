import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Sayyid al-Istighfar (Bukhari 6306) and what its words mean, the fruits of istighfar, its other forms (and the
// prophets' in the Quran), its best times, repentance and its conditions, and the prayer for every sin (Muslim 483).
// Hadith numbers checked in /api/hadith.
const DOC = {
    lead: t('Two prayers for forgiveness: the “master” of them all, with Paradise promised to whoever says it with certainty, and the one that asks pardon for every sin, small or great, known or forgotten.',
        'دعاءان للاستغفار: سيّده، ومن قاله موقناً فهو من أهل الجنة، والدعاء الذي يسأل مغفرة كل ذنب، دقيقه وجليله، ما ذكرته وما نسيته.',
        'Deux demandes de pardon : la « maîtresse » de toutes, avec le Paradis promis à qui la dit avec certitude, et celle qui demande pardon de chaque péché, petit ou grand, connu ou oublié.'),
    sections: [
        {
            id: 'sayyid', icon: 'workspace_premium', title: t('Sayyid al-Istighfar', 'سيد الاستغفار', 'Sayyid al-Istighfar'),
            blocks: [
                { hadith: { text: t('“O Allah, You are my Lord; there is no god but You. You created me and I am Your servant, and I keep Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You.”',
                    '«اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ».',
                    '« Ô Allah, Tu es mon Seigneur, il n’y a de dieu que Toi. Tu m’as créé et je suis Ton serviteur, je tiens Ton pacte et Ta promesse autant que je peux. Je cherche refuge auprès de Toi contre le mal que j’ai fait. Je reconnais Ton bienfait envers moi et je reconnais mon péché ; pardonne-moi donc, car nul ne pardonne les péchés sinon Toi. »'),
                    ref: t('Bukhari 6306 (Shaddad ibn Aws)', 'البخاري ٦٣٠٦ (شداد بن أوس)', 'Boukhari 6306 (Chaddad ibn Aws)') } },
                { hadith: { text: t('“Whoever says it in the day with certainty and dies that day before evening is of the people of Paradise; and whoever says it at night with certainty and dies before morning is of the people of Paradise.”',
                    '«مَنْ قَالَهَا مِنَ النَّهَارِ مُوقِنًا بِهَا فَمَاتَ مِنْ يَوْمِهِ قَبْلَ أَنْ يُمْسِيَ فَهُوَ مِنْ أَهْلِ الْجَنَّةِ، وَمَنْ قَالَهَا مِنَ اللَّيْلِ وَهُوَ مُوقِنٌ بِهَا فَمَاتَ قَبْلَ أَنْ يُصْبِحَ فَهُوَ مِنْ أَهْلِ الْجَنَّةِ».',
                    '« Qui la dit le jour avec certitude et meurt ce jour-là avant le soir est des gens du Paradis ; et qui la dit la nuit avec certitude et meurt avant le matin est des gens du Paradis. »'),
                    ref: t('Bukhari 6306', 'البخاري ٦٣٠٦', 'Boukhari 6306') } },
                { tip: t('Say it once in the morning and once in the evening; it is among the morning and evening adhkar.', 'قله مرة في الصباح ومرة في المساء، وهو من أذكارهما.', 'Dites-la une fois le matin et une fois le soir ; elle fait partie des adhkar du matin et du soir.') }
            ]
        },
        {
            id: 'meaning', icon: 'lightbulb', title: t('What its words say', 'معاني كلماته', 'Ce que disent ses mots'),
            blocks: [
                { p: t('It is called the “master” because it gathers everything repentance needs: affirming Allah’s oneness, admitting His favour, admitting the sin, and asking Him alone.', 'سُمّي سيّد الاستغفار لأنه جمع معاني التوبة كلها: توحيد الله، والإقرار بنعمته، والاعتراف بالذنب، وسؤاله وحده المغفرة.', 'On l’appelle la « maîtresse » parce qu’elle réunit tout ce dont le repentir a besoin : affirmer l’unicité d’Allah, reconnaître Son bienfait, reconnaître le péché, et ne demander qu’à Lui.') },
                { steps: [
                    { title: t('«أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ»', '«أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ»', '«أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ»'), text: t('You begin with tawhid: He is the Lord who created and cares for you, and the only one worthy of worship.', 'تبدأ بالتوحيد: هو الرب الخالق المربّي، والإله الذي لا يُعبد بحق سواه.', 'Tu commences par le tawhid : Il est le Seigneur qui crée et prend soin, et le seul digne d’adoration.') },
                    { title: t('«خَلَقْتَنِي وَأَنَا عَبْدُكَ»', '«خَلَقْتَنِي وَأَنَا عَبْدُكَ»', '«خَلَقْتَنِي وَأَنَا عَبْدُكَ»'), text: t('You stand before Him as a servant: He made you, and you belong to Him.', 'تقف بين يديه عبدًا: هو خلقك، وأنت ملكه.', 'Tu te tiens devant Lui en serviteur : Il t’a créé, et tu Lui appartiens.') },
                    { title: t('«وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ»', '«وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ»', '«وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ»'), text: t('You renew your covenant of faith and obedience, and believe His promise of reward, as far as you are able: no soul is charged beyond its capacity (2:286).', 'تجدّد عهد الإيمان والطاعة، وتصدّق بوعده بالثواب، على قدر طاقتك، فلا يكلف الله نفسًا إلا وسعها (البقرة ٢٨٦).', 'Tu renouvelles ton pacte de foi et d’obéissance, et crois à Sa promesse de récompense, autant que tu peux : nulle âme n’est chargée au-delà de sa capacité (2:286).') },
                    { title: t('«أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ»', '«أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ»', '«أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ»'), text: t('You ask protection from the consequences of your own deeds, in this world and the next.', 'تستعيذ به من عاقبة ما عملت في الدنيا والآخرة.', 'Tu demandes protection contre les suites de tes propres actes, ici-bas et dans l’au-delà.') },
                    { title: t('«أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي»', '«أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي»', '«أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي»'), text: t('“Abuʾu” means: I admit and carry it. You see His favours on one side and your shortcomings on the other, and that sight breaks pride.', '«أبوء» أي: أُقِرّ وأعترف. ترى نعمه من جهة وتقصيرك من جهة، فينكسر الكبر في القلب.', '« Abouʾou » signifie : je reconnais et j’assume. Tu vois Ses bienfaits d’un côté et tes manquements de l’autre, et cette vue brise l’orgueil.') },
                    { title: t('«فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ»', '«فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ»', '«فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ»'), text: t('Then you ask, knowing that no one else can forgive: “and who forgives sins except Allah?” (3:135).', 'ثم تسأل وأنت تعلم أنه لا يغفر سواه: ﴿وَمَنْ يَغْفِرُ الذُّنُوبَ إِلَّا اللَّهُ﴾ (آل عمران ١٣٥).', 'Puis tu demandes, sachant que nul autre ne pardonne : « et qui pardonne les péchés sinon Allah ? » (3:135).') }] }
            ]
        },
        {
            id: 'virtue', icon: 'favorite', title: t('The fruits of istighfar', 'ثمرات الاستغفار', 'Les fruits de l’istighfar'),
            blocks: [
                { verse: [71, 10, 12] },
                { list: [
                    t('Allah does not punish a people while they seek forgiveness (8:33).', 'أمان من العذاب: ﴿وَمَا كَانَ اللَّهُ مُعَذِّبَهُمْ وَهُمْ يَسْتَغْفِرُونَ﴾ (الأنفال ٣٣).', 'Allah ne châtie pas un peuple tant qu’il demande pardon (8:33).'),
                    t('A good life: “seek your Lord’s forgiveness, then turn to Him; He will let you enjoy a good provision” (11:3).', 'متاع حسن: ﴿وَأَنِ اسْتَغْفِرُوا رَبَّكُمْ ثُمَّ تُوبُوا إِلَيْهِ يُمَتِّعْكُمْ مَتَاعًا حَسَنًا﴾ (هود ٣).', 'Une belle vie : « demandez pardon à votre Seigneur, puis repentez-vous ; Il vous fera jouir d’une belle jouissance » (11:3).'),
                    t('“Glad tidings to whoever finds much istighfar in his record” (Ibn Majah 3818).', '«طُوبَى لِمَنْ وَجَدَ فِي صَحِيفَتِهِ اسْتِغْفَارًا كَثِيرًا» (ابن ماجه ٣٨١٨).', '« Heureux celui qui trouve beaucoup d’istighfar dans son registre » (Ibn Maja 3818).'),
                    t('“O son of Adam, as long as you call on Me and hope in Me, I forgive you whatever you have done, and I do not mind… if your sins reached the clouds of the sky and you then asked My forgiveness, I would forgive you” (Tirmidhi 3540).', '«يَا ابْنَ آدَمَ، إِنَّكَ مَا دَعَوْتَنِي وَرَجَوْتَنِي غَفَرْتُ لَكَ عَلَى مَا كَانَ فِيكَ وَلَا أُبَالِي… لَوْ بَلَغَتْ ذُنُوبُكَ عَنَانَ السَّمَاءِ ثُمَّ اسْتَغْفَرْتَنِي غَفَرْتُ لَكَ» (الترمذي ٣٥٤٠).', '« Ô fils d’Adam, tant que tu M’invoques et espères en Moi, Je te pardonne ce que tu as fait, sans M’en soucier… si tes péchés atteignaient les nuages du ciel puis que tu Me demandais pardon, Je te pardonnerais » (Tirmidhi 3540).'),
                    t('A servant sinned, then said “O Allah, forgive me”, again and again; Allah said: “My servant knew he has a Lord who forgives sin… I have forgiven My servant” (Muslim 2758). Never despair of returning.', 'أذنب عبد ذنبًا فقال: اللهم اغفر لي، ثم عاد مرة بعد مرة، فقال الله: «عَلِمَ عَبْدِي أَنَّ لَهُ رَبًّا يَغْفِرُ الذَّنْبَ… قَدْ غَفَرْتُ لِعَبْدِي» (مسلم ٢٧٥٨). فلا تيأس من الرجوع.', 'Un serviteur pécha puis dit « Ô Allah, pardonne-moi », encore et encore ; Allah dit : « Mon serviteur a su qu’il a un Seigneur qui pardonne le péché… J’ai pardonné à Mon serviteur » (Mouslim 2758). Ne désespère jamais du retour.')] }
            ]
        },
        {
            id: 'forms', icon: 'format_quote', title: t('Other words of istighfar', 'صيغ أخرى للاستغفار', 'Autres formules d’istighfar'),
            blocks: [
                { cards: [
                    { icon: 'auto_awesome', title: t('With the Living, the Sustainer', 'بالحي القيوم', 'Par le Vivant, le Subsistant'), text: t('«أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ»: forgiven, even if he had fled from the battle line (Abu Dawud 1517).', '«أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ»: غُفر له وإن كان فرّ من الزحف (أبو داود ١٥١٧).', '«أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ» : pardonné, même s’il avait fui le combat (Abou Daoud 1517).') },
                    { icon: 'groups', title: t('A hundred times in one sitting', 'مئة مرة في المجلس', 'Cent fois en une séance'), text: t('«رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ، إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ»: the Companions counted it from him a hundred times in one gathering (Abu Dawud 1516).', '«رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ، إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ»: عدّها الصحابة له ﷺ مئة مرة في المجلس الواحد (أبو داود ١٥١٦).', '«رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ، إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ» : les Compagnons la comptèrent de lui cent fois en une réunion (Abou Daoud 1516).') },
                    { icon: 'mosque', title: t('The duʿa he taught Abu Bakr', 'دعاء أبي بكر في الصلاة', 'La douʿa enseignée à Abou Bakr'), text: t('«اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ» (Bukhari 834).', '«اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ» (البخاري ٨٣٤).', '«اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ» (Boukhari 834).') },
                    { icon: 'self_improvement', title: t('In rukuʿ and sujud', 'في الركوع والسجود', 'Au roukouʿ et au soujoud'), text: t('«سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ، اللَّهُمَّ اغْفِرْ لِي», which he ﷺ said often (Bukhari 817).', '«سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ، اللَّهُمَّ اغْفِرْ لِي»، وكان ﷺ يكثر منه (البخاري ٨١٧).', '«سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ، اللَّهُمَّ اغْفِرْ لِي», qu’il ﷺ disait souvent (Boukhari 817).') }] },
                { h: t('The prophets’ istighfar in the Quran', 'استغفار الأنبياء في القرآن', 'L’istighfar des prophètes dans le Coran') },
                { verse: [7, 23] }, { verse: [21, 87] }, { verse: [28, 16] }
            ]
        },
        {
            id: 'times', icon: 'schedule', title: t('Its best times', 'أوقاته الفاضلة', 'Ses meilleurs moments'),
            blocks: [
                { list: [
                    t('Before dawn: “and those who seek forgiveness before dawn” (3:17; 51:18).', 'في السَّحَر: ﴿وَالْمُسْتَغْفِرِينَ بِالْأَسْحَارِ﴾ (آل عمران ١٧؛ الذاريات ١٨).', 'Avant l’aube : « et ceux qui demandent pardon avant l’aube » (3:17 ; 51:18).'),
                    t('Right after the prayer: «أَسْتَغْفِرُ اللَّهَ» three times (Muslim 591), for its shortcomings.', 'بعد السلام من الصلاة: «أستغفر الله» ثلاثًا (مسلم ٥٩١)، جبرًا لتقصيرها.', 'Juste après la prière : «أَسْتَغْفِرُ اللَّهَ» trois fois (Mouslim 591), pour ses manquements.'),
                    t('At the end of a gathering: «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ», which wipes out what was said in it (Tirmidhi 3433).', 'في ختام المجلس: «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ»، كفارة لما كان فيه (الترمذي ٣٤٣٣).', 'À la fin d’une réunion : «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ», qui efface ce qui s’y est dit (Tirmidhi 3433).'),
                    t('After acts of worship: after the Hajj (2:199) and at the close of the night prayer, to cover what fell short.', 'بعد الطاعات: بعد الحج (البقرة ١٩٩)، وفي ختام قيام الليل، جبرًا للنقص.', 'Après les adorations : après le Hajj (2:199) et à la fin de la prière de nuit, pour combler les manques.'),
                    t('Right after a sin: “those who, when they commit an indecency or wrong themselves, remember Allah and ask forgiveness” (3:135).', 'عقب الذنب مباشرة: ﴿وَالَّذِينَ إِذَا فَعَلُوا فَاحِشَةً أَوْ ظَلَمُوا أَنْفُسَهُمْ ذَكَرُوا اللَّهَ فَاسْتَغْفَرُوا لِذُنُوبِهِمْ﴾ (آل عمران ١٣٥).', 'Juste après un péché : « ceux qui, s’ils commettent une turpitude ou se font du tort, se souviennent d’Allah et demandent pardon » (3:135).')] }
            ]
        },
        {
            id: 'tawba', icon: 'replay', title: t('Istighfar and repentance', 'الاستغفار والتوبة', 'Istighfar et repentir'),
            blocks: [
                { p: t('Istighfar is asking to be forgiven; tawba is turning back. The tongue asks, and the heart and the deeds return. Scholars name the conditions of a sincere repentance:', 'الاستغفار طلب المغفرة، والتوبة رجوع. يسأل اللسان، ويرجع القلب والعمل. وذكر العلماء شروط التوبة الصادقة:', 'L’istighfar est demander pardon ; la tawba est revenir. La langue demande, le cœur et les actes reviennent. Les savants citent les conditions d’un repentir sincère :') },
                { steps: [
                    { title: t('Stop the sin', 'الإقلاع عن الذنب', 'Cesser le péché'), text: t('Leave it now, not tomorrow.', 'اتركه الآن لا غدًا.', 'Le quitter maintenant, pas demain.') },
                    { title: t('Regret it', 'الندم عليه', 'Le regretter'), text: t('A heart that is sorry for what it did.', 'قلب يتألم لما فعل.', 'Un cœur peiné de ce qu’il a fait.') },
                    { title: t('Resolve not to return', 'العزم على ألا تعود', 'Décider de ne pas y revenir'), text: t('A sincere intention, even if you later slip; then repent again.', 'نية صادقة، وإن زللت بعدُ فتُب من جديد.', 'Une intention sincère, même si tu rechutes ensuite ; alors repens-toi encore.') },
                    { title: t('Return what is owed', 'ردّ الحقوق', 'Rendre ce qui est dû'), text: t('If the sin wronged a person: give back their right or ask them to pardon you.', 'إن كان الذنب في حق إنسان: فردّ إليه حقه أو استحلّه.', 'Si le péché a lésé quelqu’un : lui rendre son droit ou lui demander pardon.') }] },
                { tip: t('“By Him in whose hand is my soul, if you did not sin, Allah would replace you with a people who sin, then seek forgiveness, and He forgives them” (Muslim 2749). The door is open: knock on it.', '«وَالَّذِي نَفْسِي بِيَدِهِ لَوْ لَمْ تُذْنِبُوا لَذَهَبَ اللَّهُ بِكُمْ، وَلَجَاءَ بِقَوْمٍ يُذْنِبُونَ فَيَسْتَغْفِرُونَ اللَّهَ فَيَغْفِرُ لَهُمْ» (مسلم ٢٧٤٩). الباب مفتوح فاطرقه.', '« Par Celui qui tient mon âme, si vous ne péchiez pas, Allah vous remplacerait par des gens qui pèchent, puis demandent pardon, et Il leur pardonne » (Mouslim 2749). La porte est ouverte : frappe.'), icon: 'door_open' },
                { links: [{ href: '/salat-at-tawba/', icon: 'replay', label: t('The prayer of repentance', 'صلاة التوبة', 'La prière du repentir') }, { href: '/as-saghair-wal-mukaffirat/', icon: 'water_drop', label: t('What wipes out sins', 'الصغائر والمكفّرات', 'Ce qui efface les péchés') }] }
            ]
        },
        {
            id: 'every-sin', icon: 'history', title: t('For sins you have forgotten', 'لذنوب نسيتها', 'Pour les péchés oubliés'),
            blocks: [
                { p: t('Afraid to meet, on the Day of Judgement, many sins you did and forgot? The Prophet ﷺ used to say in his prostration:',
                    'خايف تتفاجأ يوم القيامة بذنوب كثيرة عملتها ونسيتها؟ كان النبي ﷺ يقول في سجوده:',
                    'Vous craignez de retrouver, au Jour du Jugement, des péchés commis puis oubliés ? Le Prophète ﷺ disait dans sa prosternation :') },
                { hadith: { text: t('“O Allah, forgive me all my sins: the small and the great, the first and the last, the open and the secret.”',
                    '«اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ».',
                    '« Ô Allah, pardonne-moi tous mes péchés : les petits et les grands, les premiers et les derniers, les apparents et les cachés. »'),
                    ref: t('Muslim 483 (Abu Hurayra)', 'مسلم ٤٨٣ (أبو هريرة)', 'Mouslim 483 (Abou Hourayra)') } },
                { p: t('The words «مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ» (what I know of it and what I do not), often added at the end, are not in this narration; they come in other supplications of the Prophet ﷺ, such as «…مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ» (Ibn Majah 3846). Asking for both together is fine as a personal supplication.',
                    'وزيادة «مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ» التي تُضاف كثيراً ليست في هذه الرواية، وإنما جاءت في أدعية أخرى للنبي ﷺ، كقوله: «…مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ» (ابن ماجه ٣٨٤٦). ولا بأس أن تجمع بينهما في دعائك.',
                    'Les mots «مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ» (ce que j’en sais et ce que je n’en sais pas), souvent ajoutés, ne sont pas dans cette narration ; ils viennent dans d’autres invocations du Prophète ﷺ, comme «…مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ» (Ibn Maja 3846). Les réunir dans une invocation personnelle ne pose pas de problème.') },
                { hadith: { text: t('“Whoever guides to good has a reward like that of the one who does it.” Remind others, and share the reward.',
                    '«مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ». ذكّر غيرك ولك الأجر!',
                    '« Qui indique un bien a la même récompense que celui qui le fait. » Rappelez-le aux autres, et partagez la récompense.'),
                    ref: t('Muslim 1893', 'مسلم ١٨٩٣', 'Mouslim 1893') } }
            ]
        },
        {
            id: 'more', icon: 'all_inclusive', title: t('Keep asking', 'أكثِر منه', 'Demandez sans cesse'),
            blocks: [
                { hadith: { text: t('“By Allah, I ask Allah’s forgiveness and turn to Him more than seventy times a day.”', '«وَاللَّهِ إِنِّي لَأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً».', '« Par Allah, je demande pardon à Allah et me repens à Lui plus de soixante-dix fois par jour. »'), ref: t('Bukhari 6307', 'البخاري ٦٣٠٧', 'Boukhari 6307') } },
                { p: t('And in Muslim: “a covering comes over my heart, and I seek Allah’s forgiveness a hundred times a day” (Muslim 2702). If this is the Prophet ﷺ, forgiven his past and future, what of us?', 'وفي مسلم: «إِنَّهُ لَيُغَانُ عَلَى قَلْبِي، وَإِنِّي لَأَسْتَغْفِرُ اللَّهَ فِي الْيَوْمِ مِائَةَ مَرَّةٍ» (مسلم ٢٧٠٢). فإن كان هذا حال النبي ﷺ وقد غُفر له ما تقدم وما تأخر، فكيف بنا؟', 'Et chez Mouslim : « un voile couvre mon cœur, et je demande pardon à Allah cent fois par jour » (Mouslim 2702). Si tel est le Prophète ﷺ, pardonné de son passé et de son avenir, qu’en est-il de nous ?') },
                { links: [{ href: '/adhkar-as-sabah-wal-masa/', icon: 'wb_twilight', label: t('Morning & evening adhkar', 'أذكار الصباح والمساء', 'Adhkar du matin et du soir') },
                    { href: '/al-misbaha/?d=istighfar&t=100', icon: 'adjust', label: t('Count a hundred in the tasbih', 'عُدّ مئة في المسبحة', 'En compter cent au chapelet') }] }
            ]
        }
    ]
};

makeGuideApp('istighfar', DOC, { ar: 'سيد الاستغفار', en: 'Sayyid al-Istighfar', fr: 'Sayyid al-Istighfar' }, { saveProgress });
