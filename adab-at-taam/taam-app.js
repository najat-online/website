import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Sunnah of food and drink: eating little, the manners of the table, drinking, the guest and the host.
// Split from /sunan-at-taam-wan-nawm/ (now sleep and the night). Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Food is a blessing and eating can be worship: say His name before, eat with the right hand, take little, waste nothing, and praise Him after.',
        'الطعام نعمة، والأكل يكون عبادة: سمِّ الله قبله، وكل بيمينك، وخذ قليلًا، ولا تُضع شيئًا، واحمده بعده.',
        'La nourriture est un bienfait et manger peut être une adoration : dites Son nom avant, mangez de la main droite, prenez peu, ne gaspillez rien, et louez-Le après.'),
    sections: [
        {
            id: 'little', icon: 'restaurant', title: t('Eat little', 'قلة الطعام', 'Manger peu'),
            blocks: [
                H('“No human ever filled a vessel worse than his stomach. A few morsels that keep his back straight are enough for the son of Adam; if he must, then a third for his food, a third for his drink and a third for his breath.”',
                    '«مَا مَلَأَ آدَمِيٌّ وِعَاءً شَرًّا مِنْ بَطْنٍ، بِحَسْبِ ابْنِ آدَمَ أُكُلَاتٌ يُقِمْنَ صُلْبَهُ، فَإِنْ كَانَ لَا مَحَالَةَ فَثُلُثٌ لِطَعَامِهِ وَثُلُثٌ لِشَرَابِهِ وَثُلُثٌ لِنَفَسِهِ».',
                    '« L’homme n’a jamais rempli de récipient pire que son ventre. Quelques bouchées qui lui tiennent le dos droit suffisent au fils d’Adam ; s’il le faut, un tiers pour sa nourriture, un tiers pour sa boisson et un tiers pour son souffle. »',
                    t('al-Tirmidhi 2380 (al-Miqdam ibn Maʿdikarib)', 'الترمذي ٢٣٨٠ (المقدام بن معديكرب)', 'at-Tirmidhi 2380 (al-Miqdam ibn Maʿdikarib)')),
                { verse: [7, 31, 31] },
                { list: [
                    t('“The believer eats in one stomach, the disbeliever in seven” (Bukhari 5393).', '«الْمُؤْمِنُ يَأْكُلُ فِي مِعًى وَاحِدٍ» (البخاري ٥٣٩٣).', '« Le croyant mange dans un seul intestin » (Boukhari 5393).'),
                    t('“The food of two is enough for three, and the food of three is enough for four” (Bukhari 5392): eat together and share.', '«طَعَامُ الِاثْنَيْنِ كَافِي الثَّلَاثَةِ، وَطَعَامُ الثَّلَاثَةِ كَافِي الْأَرْبَعَةِ» (البخاري ٥٣٩٢): كلوا مجتمعين.', '« La nourriture de deux suffit à trois, et celle de trois à quatre » (Boukhari 5392) : mangez ensemble et partagez.'),
                    t('Stop while you still want a little more; a light stomach makes worship, and the night prayer, easy.', 'قم وأنت تشتهي؛ فالبطن الخفيف يُيسّر العبادة وقيام الليل.', 'Arrêtez-vous en ayant encore un peu faim ; un ventre léger rend l’adoration, et la prière de nuit, faciles.')
                ] }
            ]
        },
        {
            id: 'table', icon: 'local_dining', title: t('At the table', 'آداب المائدة', 'À table'),
            blocks: [
                { steps: [
                    { title: t('Bismillah, the right hand, what is near you', 'التسمية واليمين ومما يليك', 'Bismillah, la main droite, ce qui est devant soi'), text: t('“Say bismillah, eat with your right hand, and eat from what is in front of you” (Bukhari 5376).', '«سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ» (البخاري ٥٣٧٦).', '« Dis bismillah, mange de la main droite, et ce qui est devant toi » (Boukhari 5376).') },
                    { title: t('If you forgot the bismillah', 'إن نسيت التسمية', 'Si vous avez oublié la bismillah'), text: t('Say when you remember: «بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ» (Abu Dawud 3767).', 'قل إذا ذكرت: «بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ» (أبو داود ٣٧٦٧).', 'Dites en vous en souvenant : «بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ» (Abou Daoud 3767).') },
                    { title: t('Not with the left hand', 'لا بالشمال', 'Pas de la main gauche'), text: t('“Let none of you eat or drink with his left hand, for Satan eats and drinks with his left” (Muslim 2020).', '«لَا يَأْكُلَنَّ أَحَدُكُمْ بِشِمَالِهِ، وَلَا يَشْرَبَنَّ بِهَا، فَإِنَّ الشَّيْطَانَ يَأْكُلُ بِشِمَالِهِ وَيَشْرَبُ بِهَا» (مسلم ٢٠٢٠).', '« Qu’aucun de vous ne mange ni ne boive de la main gauche, car Satan mange et boit de la gauche » (Mouslim 2020).') },
                    { title: t('Sitting, not reclining', 'جالسًا لا متكئًا', 'Assis, sans s’accouder'), text: t('“I do not eat reclining” (Bukhari 5398).', '«لَا آكُلُ مُتَّكِئًا» (البخاري ٥٣٩٨).', '« Je ne mange pas accoudé » (Boukhari 5398).') },
                    { title: t('Never criticise food', 'لا تعب طعامًا', 'Ne jamais critiquer un plat'), text: t('“The Prophet ﷺ never found fault with food: if he liked it he ate it, and if not he left it” (Bukhari 3563).', '«مَا عَابَ النَّبِيُّ ﷺ طَعَامًا قَطُّ، إِنِ اشْتَهَاهُ أَكَلَهُ، وَإِلَّا تَرَكَهُ» (البخاري ٣٥٦٣).', '« Le Prophète ﷺ n’a jamais critiqué un plat : s’il l’aimait il le mangeait, sinon il le laissait » (Boukhari 3563).') },
                    { title: t('Waste nothing', 'لا تُضع شيئًا', 'Ne rien gaspiller'), text: t('Pick up a fallen morsel, lick your fingers and clean the plate: you do not know which part holds the blessing (Muslim 2033).', 'ارفع اللقمة إذا سقطت، والعق أصابعك وامسح الصحفة: فإنك لا تدري في أي طعامك البركة (مسلم ٢٠٣٣).', 'Ramassez la bouchée tombée, léchez vos doigts et nettoyez l’assiette : vous ne savez pas où se trouve la bénédiction (Mouslim 2033).') },
                    { title: t('Praise Him after', 'احمد الله بعده', 'Le louer après'), text: t('“Allah is pleased with the servant who eats and praises Him for it” (Muslim 2734).', '«إِنَّ اللَّهَ لَيَرْضَى عَنِ الْعَبْدِ أَنْ يَأْكُلَ الْأَكْلَةَ فَيَحْمَدَهُ عَلَيْهَا» (مسلم ٢٧٣٤).', '« Allah agrée le serviteur qui mange et L’en loue » (Mouslim 2734).') }
                ] }
            ]
        },
        {
            id: 'duas', icon: 'volunteer_activism', title: t('The duʿas of the meal', 'أدعية الطعام', 'Les invocations du repas'),
            blocks: [
                { cards: [
                    { icon: 'play_circle', title: t('Before', 'قبله', 'Avant'), text: t('«بِسْمِ اللَّهِ» (Bukhari 5376).', '«بِسْمِ اللَّهِ» (البخاري ٥٣٧٦).', '«بِسْمِ اللَّهِ» (Boukhari 5376).') },
                    { icon: 'check_circle', title: t('After', 'بعده', 'Après'), text: t('«الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ» (al-Tirmidhi 3458).', '«الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ» (الترمذي ٣٤٥٨).', '«الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ» (at-Tirmidhi 3458).') },
                    { icon: 'table_restaurant', title: t('When the table is cleared', 'إذا رُفعت المائدة', 'Quand on débarrasse'), text: t('«الْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ وَلَا مُوَدَّعٍ وَلَا مُسْتَغْنًى عَنْهُ رَبَّنَا» (Bukhari 5458).', '«الْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ وَلَا مُوَدَّعٍ وَلَا مُسْتَغْنًى عَنْهُ رَبَّنَا» (البخاري ٥٤٥٨).', '«الْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ وَلَا مُوَدَّعٍ وَلَا مُسْتَغْنًى عَنْهُ رَبَّنَا» (Boukhari 5458).') },
                    { icon: 'home', title: t('For your host', 'لمن أطعمك', 'Pour votre hôte'), text: t('«اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ» (Muslim 2042); and «اللَّهُمَّ أَطْعِمْ مَنْ أَطْعَمَنِي، وَاسْقِ مَنْ سَقَانِي» (Muslim 2055).', '«اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ» (مسلم ٢٠٤٢)؛ و«اللَّهُمَّ أَطْعِمْ مَنْ أَطْعَمَنِي، وَاسْقِ مَنْ سَقَانِي» (مسلم ٢٠٥٥).', '«اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ» (Mouslim 2042) ; et «اللَّهُمَّ أَطْعِمْ مَنْ أَطْعَمَنِي، وَاسْقِ مَنْ سَقَانِي» (Mouslim 2055).') }
                ] }
            ]
        },
        {
            id: 'drink', icon: 'water_full', title: t('Drinking', 'آداب الشرب', 'Boire'),
            blocks: [
                { list: [
                    t('In three breaths, outside the cup: “He would breathe three times while drinking” (Muslim 2028), and he forbade breathing into the vessel (Bukhari 5630).', 'على ثلاثة أنفاس خارج الإناء: «كَانَ يَتَنَفَّسُ فِي الشَّرَابِ ثَلَاثًا» (مسلم ٢٠٢٨)، ونهى عن التنفس في الإناء (البخاري ٥٦٣٠).', 'En trois respirations, hors du récipient : « Il respirait trois fois en buvant » (Mouslim 2028), et il interdit de souffler dans le récipient (Boukhari 5630).'),
                    t('Sitting is the Sunnah: he discouraged drinking standing (Muslim 2024); ʿAli drank standing and said he had seen the Prophet ﷺ do so (Bukhari 5615), so it is allowed.', 'والسنة الشرب جالسًا: زجر عن الشرب قائمًا (مسلم ٢٠٢٤)؛ وشرب عليٌّ قائمًا وقال: رأيت النبي ﷺ فعل كما رأيتموني فعلت (البخاري ٥٦١٥)، فهو جائز.', 'Assis est la Sunna : il a déconseillé de boire debout (Mouslim 2024) ; ʿAli but debout en disant l’avoir vu faire au Prophète ﷺ (Boukhari 5615) : c’est donc permis.'),
                    t('Not from vessels of gold or silver (Bukhari 5426).', 'ولا يُشرب في آنية الذهب والفضة (البخاري ٥٤٢٦).', 'Pas dans des récipients d’or ou d’argent (Boukhari 5426).')
                ] }
            ]
        },
        {
            id: 'guest', icon: 'groups', title: t('Invited and inviting', 'الدعوة والضيافة', 'Invité et invitant'),
            blocks: [
                { list: [
                    t('Answer an invitation: “When one of you is invited to a wedding feast, let him go” (Bukhari 5173).', 'أجب الدعوة: «إِذَا دُعِيَ أَحَدُكُمْ إِلَى الْوَلِيمَةِ فَلْيَأْتِهَا» (البخاري ٥١٧٣).', 'Répondez à l’invitation : « Quand l’un de vous est invité à un repas de noces, qu’il y aille » (Boukhari 5173).'),
                    t('Eat together rather than alone; the blessing is in the shared dish (Bukhari 5392).', 'كلوا جميعًا لا متفرقين؛ فالبركة في الطعام المشترك (البخاري ٥٣٩٢).', 'Mangez ensemble plutôt que seuls ; la bénédiction est dans le plat partagé (Boukhari 5392).'),
                    t('Make duʿa for the one who fed you before leaving (Muslim 2042).', 'وادعُ لمن أطعمك قبل أن تنصرف (مسلم ٢٠٤٢).', 'Invoquez pour celui qui vous a nourri avant de partir (Mouslim 2042).')
                ] },
                { check: { id: 'taam.day', items: [
                    { text: t('I said bismillah and ate with my right hand', 'سمّيت الله وأكلت بيميني', 'J’ai dit bismillah et mangé de la main droite'), tag: 'sunnah' },
                    { text: t('I stopped eating before I was full', 'قمت عن الطعام قبل الشبع', 'J’ai arrêté de manger avant d’être rassasié'), tag: 'sunnah' },
                    { text: t('I left nothing on my plate', 'لم أترك شيئًا في صحني', 'Je n’ai rien laissé dans mon assiette'), tag: 'sunnah' },
                    { text: t('I drank sitting, in three breaths', 'شربت جالسًا على ثلاثة أنفاس', 'J’ai bu assis, en trois respirations'), tag: 'sunnah' },
                    { text: t('I praised Allah after the meal', 'حمدت الله بعد الطعام', 'J’ai loué Allah après le repas'), tag: 'sunnah' }
                ] } },
                { links: [
                    { href: '/at-taam-al-halal/', icon: 'restaurant', label: t('Halal food', 'الطعام الحلال', 'La nourriture halal') },
                    { href: '/sunan-at-taam-wan-nawm/', icon: 'bedtime', label: t('Sleep and the night', 'سنن النوم والليل', 'Le sommeil et la nuit') },
                    { href: '/at-tibb-an-nabawi/', icon: 'medical_services', label: t('Prophetic medicine', 'الطب النبوي', 'La médecine prophétique') }
                ] }
            ]
        }
    ]
};

makeGuideApp('taam', DOC, { ar: 'آداب الطعام والشراب', en: 'The etiquette of eating and drinking', fr: 'Les règles du manger et du boire' }, { saveProgress });
