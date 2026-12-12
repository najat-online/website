// The details under the steps of Umrah and the days of Hajj, as guides (<bb-guide>): virtue, the miqats,
// the Sunnahs and the rulings, women, and the common mistakes. Where the schools differ, it is said.
const t = (en, ar, fr) => ({ en, ar, fr });

export const UMRAH_MORE = {
    sections: [
        {
            id: 'virtue', icon: 'workspace_premium', title: t('The virtue of Umrah', 'فضل العمرة', 'Le mérite de la ʿOmra'),
            blocks: [
                { hadith: { text: t('“An Umrah to the next Umrah expiates what is between them, and an accepted Hajj has no reward but Paradise.”', '«الْعُمْرَةُ إِلَى الْعُمْرَةِ كَفَّارَةٌ لِمَا بَيْنَهُمَا، وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلَّا الْجَنَّةُ».', '« Une ʿOmra jusqu’à la suivante expie ce qui est entre elles, et le Hajj agréé n’a d’autre récompense que le Paradis. »'), ref: t('Bukhari 1773, Muslim 1349 (Abu Hurayra)', 'البخاري ١٧٧٣، مسلم ١٣٤٩ (أبو هريرة)', 'Boukhari 1773, Mouslim 1349 (Abou Hourayra)') } },
                { p: t('“An Umrah in Ramadan equals a Hajj” — in another wording “a Hajj with me” (Bukhari 1863, Muslim 1256). The Umrah is a Sunnah for the Maliki and Hanafi schools, an obligation once in a lifetime for the Shafiʿi and Hanbali schools.', '«عُمْرَةٌ فِي رَمَضَانَ تَعْدِلُ حَجَّةً» وفي رواية «حَجَّةً مَعِي» (البخاري ١٨٦٣، مسلم ١٢٥٦). والعمرة سنة عند المالكية والحنفية، وواجبة مرة في العمر عند الشافعية والحنابلة.', '« Une ʿOmra en Ramadan équivaut à un Hajj » — dans une autre version « un Hajj avec moi » (Boukhari 1863, Mouslim 1256). La ʿOmra est une sunna pour les malikites et hanafites, une obligation une fois dans la vie pour les chaféites et hanbalites.') }
            ]
        },
        {
            id: 'miqat', icon: 'place', title: t('The miqats', 'المواقيت', 'Les miqats'),
            blocks: [
                { cards: [
                    { icon: 'location_on', title: t('Dhu al-Hulayfa (Abyar ʿAli)', 'ذو الحليفة (أبيار علي)', 'Dhou al-Houlayfa (Abyar ʿAli)'), text: t('For the people of Medina and those passing by it.', 'لأهل المدينة ومن مرّ بها.', 'Pour les gens de Médine et ceux qui y passent.') },
                    { icon: 'location_on', title: t('Al-Juhfa (Rabigh)', 'الجحفة (رابغ)', 'Al-Jouhfa (Rabigh)'), text: t('For Syria, Egypt and the Maghreb — Tunisia among them.', 'لأهل الشام ومصر والمغرب، ومنها تونس.', 'Pour la Syrie, l’Égypte et le Maghreb — dont la Tunisie.') },
                    { icon: 'location_on', title: t('Qarn al-Manazil (al-Sayl al-Kabir)', 'قرن المنازل (السيل الكبير)', 'Qarn al-Manazil (as-Sayl al-Kabir)'), text: t('For Najd.', 'لأهل نجد.', 'Pour le Najd.') },
                    { icon: 'location_on', title: t('Yalamlam', 'يلملم', 'Yalamlam'), text: t('For Yemen.', 'لأهل اليمن.', 'Pour le Yémen.') },
                    { icon: 'location_on', title: t('Dhat ʿIrq', 'ذات عرق', 'Dhat ʿIrq'), text: t('For Iraq (Muslim 1183).', 'لأهل العراق (مسلم ١١٨٣).', 'Pour l’Irak (Mouslim 1183).') }] },
                { list: [
                    t('“They are for their people and for whoever comes to them from elsewhere intending Hajj or Umrah; whoever lives closer enters ihram from where he is, even the people of Mecca from Mecca” (Bukhari 1524).', '«هُنَّ لَهُنَّ وَلِمَنْ أَتَى عَلَيْهِنَّ مِنْ غَيْرِ أَهْلِهِنَّ مِمَّنْ أَرَادَ الْحَجَّ وَالْعُمْرَةَ، وَمَنْ كَانَ دُونَ ذَلِكَ فَمِنْ حَيْثُ أَنْشَأَ، حَتَّى أَهْلُ مَكَّةَ مِنْ مَكَّةَ» (البخاري ١٥٢٤).', '« Ils sont pour leurs gens et pour quiconque y passe venant d’ailleurs avec l’intention du Hajj ou de la ʿOmra ; qui habite plus près se met en ihram de chez lui, même les Mecquois depuis La Mecque » (Boukhari 1524).'),
                    t('In a plane, enter ihram when passing over or level with the miqat: put on the ihram clothes before boarding, and make the intention when the crew announces it.', 'في الطائرة يُحرم إذا حاذى الميقات: البس الإحرام قبل الركوب، وانوِ عند إعلان الطاقم.', 'En avion, entrez en ihram en survolant ou en longeant le miqat : mettez les habits d’ihram avant l’embarquement, et formulez l’intention à l’annonce de l’équipage.'),
                    t('Someone already in Mecca goes out to the nearest point outside the Haram, usually al-Tanʿim (ʿAʾisha’s mosque), for Umrah (Bukhari 1784).', 'ومن كان بمكة يخرج للعمرة إلى أدنى الحل، وهو غالباً التنعيم (مسجد عائشة) (البخاري ١٧٨٤).', 'Celui qui est déjà à La Mecque sort pour la ʿOmra au point le plus proche hors du Haram, d’ordinaire at-Tanʿim (mosquée de ʿAʾicha) (Boukhari 1784).'),
                    t('Passing the miqat without ihram while intending Umrah: go back to it, or a sacrifice is due.', 'من جاوز الميقات بلا إحرام وهو يريد العمرة رجع إليه، وإلا لزمه دم.', 'Dépasser le miqat sans ihram avec l’intention de la ʿOmra : y retourner, sinon un sacrifice est dû.')] }
            ]
        },
        {
            id: 'sunnah', icon: 'star', title: t('The Sunnahs, step by step', 'السنن في كل خطوة', 'Les sunnas, à chaque étape'),
            blocks: [
                { list: [
                    t('Ihram: ghusl (al-Tirmidhi 830), perfume on the body before (Bukhari 1539), cut nails and hair beforehand if needed. If you fear being stopped, add: «فَإِنْ حَبَسَنِي حَابِسٌ فَمَحِلِّي حَيْثُ حَبَسْتَنِي» (Bukhari 5089).', 'الإحرام: الاغتسال (الترمذي ٨٣٠)، والتطيّب في البدن قبله (البخاري ١٥٣٩)، والأخذ من الشعر والأظفار قبله عند الحاجة. ومن خاف عائقاً اشترط: «فَإِنْ حَبَسَنِي حَابِسٌ فَمَحِلِّي حَيْثُ حَبَسْتَنِي» (البخاري ٥٠٨٩).', 'Ihram : ghousl (at-Tirmidhi 830), parfum sur le corps avant (Boukhari 1539), ongles et poils coupés avant si besoin. Si vous craignez un empêchement, ajoutez : «فَإِنْ حَبَسَنِي حَابِسٌ فَمَحِلِّي حَيْثُ حَبَسْتَنِي» (Boukhari 5089).'),
                    t('The talbiya, aloud for men and softly for women, from the miqat until you begin the tawaf (al-Tirmidhi 919).', 'التلبية جهراً للرجال وسرّاً للنساء، من الميقات حتى الشروع في الطواف (الترمذي ٩١٩).', 'La talbiya, à voix haute pour les hommes et basse pour les femmes, du miqat jusqu’au début du tawaf (at-Tirmidhi 919).'),
                    t('Entering al-Masjid al-Haram: right foot first with the duʿa of entering a mosque.', 'دخول المسجد الحرام بالرجل اليمنى مع دعاء دخول المسجد.', 'Entrer à al-Masjid al-Haram du pied droit avec l’invocation d’entrée à la mosquée.'),
                    t('The Black Stone: kiss it, or touch it and kiss your hand, or point to it from afar saying «اللَّهُ أَكْبَرُ», at each round (Bukhari 1597, 1613). Touch the Yemeni corner without kissing it (Bukhari 1609). Never push to reach them.', 'الحجر الأسود: قبّله، أو استلمه وقبّل يدك، أو أشر إليه من بعيد مكبّراً في كل شوط (البخاري ١٥٩٧، ١٦١٣). واستلم الركن اليماني دون تقبيل (البخاري ١٦٠٩). ولا تزاحم.', 'La Pierre noire : embrassez-la, ou touchez-la et embrassez votre main, ou désignez-la de loin en disant «اللَّهُ أَكْبَرُ», à chaque tour (Boukhari 1597, 1613). Touchez le coin yéménite sans l’embrasser (Boukhari 1609). Ne bousculez jamais.'),
                    t('No duʿa is fixed for each round: remember Allah, recite and ask in your own words.', 'لا دعاء مخصوص لكل شوط: اذكر الله واقرأ وادعُ بما شئت.', 'Aucune invocation n’est fixée pour chaque tour : évoquez Allah, récitez et demandez avec vos mots.'),
                    t('On al-Safa the first time, recite «إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ», face the Kaaba and say three times, with duʿas between: «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ»; the same on al-Marwa (Muslim 1218).', 'على الصفا أول مرة اقرأ «إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ»، واستقبل الكعبة وقل ثلاثاً تدعو بينها: «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ»، وكذلك على المروة (مسلم ١٢١٨).', 'Sur as-Safa la première fois, récitez «إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ», tournez-vous vers la Kaaba et dites trois fois, avec des invocations entre : «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ» ; de même sur al-Marwa (Mouslim 1218).'),
                    t('Wudu is required for tawaf, not for saʿi.', 'الطهارة شرط للطواف لا للسعي.', 'Les ablutions sont requises pour le tawaf, pas pour le saʿi.')] }
            ]
        },
        {
            id: 'women', icon: 'woman', title: t('For women', 'للنساء', 'Pour les femmes'),
            blocks: [
                { list: [
                    t('A woman in her period or after childbirth enters ihram (ghusl is still recommended) and does everything except the tawaf until she is pure (Bukhari 305, Muslim 1211).', 'تُحرم الحائض والنفساء (ويُستحب لها الغسل) وتفعل كل شيء إلا الطواف حتى تطهر (البخاري ٣٠٥، مسلم ١٢١١).', 'La femme en règles ou en lochies entre en ihram (le ghousl reste recommandé) et fait tout sauf le tawaf jusqu’à sa purification (Boukhari 305, Mouslim 1211).'),
                    t('She keeps her ordinary modest clothes of any colour; she covers her face from men with a part of her veil without niqab (Abu Dawud 1833).', 'تلبس ثيابها الساترة المعتادة بأي لون، وتسدل على وجهها من غير نقاب عند الرجال (أبو داود ١٨٣٣).', 'Elle garde ses vêtements pudiques habituels, de toute couleur ; elle couvre son visage devant les hommes avec un pan de voile, sans niqab (Abou Daoud 1833).'),
                    t('No raml (brisk walk) and no hurrying between the green lights for women.', 'لا رمل على المرأة ولا سعي شديد بين العلمين.', 'Pas de raml (pas pressé) ni de course entre les lumières vertes pour les femmes.')] }
            ]
        },
        {
            id: 'mistakes', icon: 'report', title: t('Common mistakes', 'أخطاء شائعة', 'Erreurs fréquentes'),
            blocks: [
                { list: [
                    t('Passing the miqat, often by plane, without ihram.', 'مجاوزة الميقات بلا إحرام، وغالباً في الطائرة.', 'Dépasser le miqat sans ihram, souvent en avion.'),
                    t('Uncovering the right shoulder from the miqat on: it is only during the first tawaf.', 'كشف الكتف الأيمن من الميقات، وإنما هو في طواف القدوم فقط.', 'Découvrir l’épaule droite dès le miqat : c’est seulement pendant le premier tawaf.'),
                    t('Pushing and hurting people to kiss the Black Stone.', 'المزاحمة وإيذاء الناس لتقبيل الحجر.', 'Bousculer et blesser les gens pour embrasser la Pierre noire.'),
                    t('Reading a fixed booklet of duʿas for each round, or the talbiya in chorus.', 'قراءة كتيّب أدعية مخصوصة لكل شوط، أو التلبية الجماعية بصوت واحد.', 'Lire un livret d’invocations fixes par tour, ou la talbiya en chœur.'),
                    t('Cutting a few hairs only: men shorten from the whole head.', 'قصّ شعرات قليلة: والمشروع للرجل التقصير من جميع الرأس.', 'Couper quelques cheveux seulement : l’homme raccourcit sur toute la tête.'),
                    t('Thinking the visit to Medina is part of Umrah: it is a separate Sunnah (Bukhari 1189).', 'ظنّ أن زيارة المدينة من العمرة: وإنما هي سنة مستقلة (البخاري ١١٨٩).', 'Croire que la visite de Médine fait partie de la ʿOmra : c’est une sunna à part (Boukhari 1189).')] }
            ]
        }
    ]
};

export const HAJJ_MORE = {
    sections: [
        {
            id: 'virtue', icon: 'workspace_premium', title: t('The virtue of Hajj', 'فضل الحج', 'Le mérite du Hajj'),
            blocks: [
                { verse: [3, 97] },
                { hadith: { text: t('“Whoever performs Hajj and avoids obscenity and sin returns like the day his mother bore him.”', '«مَنْ حَجَّ لِلَّهِ فَلَمْ يَرْفُثْ وَلَمْ يَفْسُقْ رَجَعَ كَيَوْمِ وَلَدَتْهُ أُمُّهُ».', '« Celui qui accomplit le Hajj sans obscénité ni péché revient comme au jour où sa mère l’a mis au monde. »'), ref: t('Bukhari 1521, Muslim 1350 (Abu Hurayra)', 'البخاري ١٥٢١، مسلم ١٣٥٠ (أبو هريرة)', 'Boukhari 1521, Mouslim 1350 (Abou Hourayra)') } },
                { p: t('Hajj is obligatory once in a lifetime on every adult Muslim who is able — in health, money and a safe road (Muslim 1337). Hasten to it: no one knows what may come.', 'الحج فرض مرة في العمر على كل مسلم بالغ مستطيع بدناً ومالاً وأمناً للطريق (مسلم ١٣٣٧)، فتعجّل به فإنك لا تدري ما يعرض لك.', 'Le Hajj est obligatoire une fois dans la vie pour tout musulman adulte qui en a les moyens — santé, argent et route sûre (Mouslim 1337). Hâtez-vous : nul ne sait ce qui peut survenir.') }
            ]
        },
        {
            id: 'pillars', icon: 'account_balance', title: t('Pillars and obligations', 'الأركان والواجبات', 'Piliers et obligations'),
            blocks: [
                { cards: [
                    { icon: 'foundation', title: t('The pillars (arkan)', 'الأركان', 'Les piliers (arkan)'), text: t('Ihram, standing at ʿArafah, the tawaf of Ifada and the saʿi. Without one of them there is no Hajj; nothing replaces them. (The Hanafi school counts two: ʿArafah and the tawaf.)', 'الإحرام والوقوف بعرفة وطواف الإفاضة والسعي. لا يتم الحج إلا بها ولا يُجبر تركها بدم. (والأركان عند الحنفية اثنان: الوقوف والطواف.)', 'L’ihram, la station à ʿArafat, le tawaf al-ifada et le saʿi. Sans l’un d’eux, pas de Hajj ; rien ne les remplace. (Les hanafites en comptent deux : ʿArafat et le tawaf.)') },
                    { icon: 'rule', title: t('The obligations (wajibat)', 'الواجبات', 'Les obligations (wajibat)'), text: t('Ihram from the miqat, staying at ʿArafah until sunset, the night at Muzdalifah, the nights at Mina, the stoning, shaving or shortening, and the farewell tawaf. One missed is made up with a sacrifice.', 'الإحرام من الميقات، والبقاء بعرفة إلى الغروب، والمبيت بمزدلفة، والمبيت بمنى، والرمي، والحلق أو التقصير، وطواف الوداع. ومن ترك واجباً جبره بدم.', 'L’ihram au miqat, rester à ʿArafat jusqu’au coucher du soleil, la nuit à Mouzdalifa, les nuits à Mina, la lapidation, le rasage ou raccourcissement, et le tawaf d’adieu. Un manquement se compense par un sacrifice.') }] }
            ]
        },
        {
            id: 'arafah', icon: 'landscape', title: t('The day of ʿArafah', 'يوم عرفة', 'Le jour de ʿArafat'),
            blocks: [
                { hadith: { text: t('“There is no day on which Allah frees more servants from the Fire than the day of ʿArafah. He draws near, then boasts of them to the angels.”', '«مَا مِنْ يَوْمٍ أَكْثَرَ مِنْ أَنْ يُعْتِقَ اللَّهُ فِيهِ عَبْدًا مِنَ النَّارِ مِنْ يَوْمِ عَرَفَةَ، وَإِنَّهُ لَيَدْنُو ثُمَّ يُبَاهِي بِهِمُ الْمَلَائِكَةَ».', '« Il n’est pas de jour où Allah affranchit du Feu plus de serviteurs que le jour de ʿArafat. Il S’approche, puis Se félicite d’eux devant les anges. »'), ref: t('Muslim 1348 (ʿAʾisha)', 'مسلم ١٣٤٨ (عائشة)', 'Mouslim 1348 (ʿAʾicha)') } },
                { list: [
                    t('Make sure you are inside the boundaries of ʿArafah (the signs): ʿUrana valley is outside it.', 'تأكد أنك داخل حدود عرفة (اللوحات)، فوادي عُرَنة ليس منها.', 'Assurez-vous d’être dans les limites de ʿArafat (les panneaux) : la vallée de ʿOurana en est exclue.'),
                    t('Face the qibla, raise your hands, and spend the afternoon in duʿa: «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ» (al-Tirmidhi 3585).', 'استقبل القبلة وارفع يديك واقضِ العشيّة في الدعاء: «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ» (الترمذي ٣٥٨٥).', 'Tournez-vous vers la qibla, levez les mains, et passez l’après-midi en invocations : «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ» (at-Tirmidhi 3585).'),
                    t('Do not leave before sunset. The weak, women and their companions may leave Muzdalifah after midnight (Bukhari 1676, 1681).', 'لا تنصرف قبل الغروب. ويجوز للضعفة والنساء ومن معهم الدفع من مزدلفة بعد منتصف الليل (البخاري ١٦٧٦، ١٦٨١).', 'Ne partez pas avant le coucher du soleil. Les faibles, les femmes et leurs accompagnateurs peuvent quitter Mouzdalifa après minuit (Boukhari 1676, 1681).')] }
            ]
        },
        {
            id: 'nahr', icon: 'celebration', title: t('The day of sacrifice and the release', 'يوم النحر والتحلّل', 'Le jour du sacrifice et la sortie d’ihram'),
            blocks: [
                { p: t('Four rites on the 10th: stoning Jamrat al-ʿAqaba, the sacrifice, shaving, the tawaf (with the saʿi). Their order is the Sunnah, but asked about doing one before another he ﷺ said: “Do it, there is no harm” (Bukhari 83, Muslim 1306).', 'أعمال يوم النحر أربعة: رمي جمرة العقبة، والنحر، والحلق، والطواف (مع السعي). وترتيبها سنة، وما سُئل ﷺ عن شيء قُدّم ولا أُخّر إلا قال: «افْعَلْ وَلَا حَرَجَ» (البخاري ٨٣، مسلم ١٣٠٦).', 'Quatre rites le 10 : la lapidation de Jamrat al-ʿAqaba, le sacrifice, le rasage, le tawaf (avec le saʿi). Leur ordre est la sunna, mais interrogé sur l’un fait avant l’autre il ﷺ dit : « Fais-le, il n’y a pas de mal » (Boukhari 83, Mouslim 1306).') },
                { cards: [
                    { icon: 'lock_open', title: t('The first release', 'التحلل الأول', 'La première sortie'), text: t('After two of the three — stoning, shaving, tawaf — all is allowed again except intimacy.', 'بفعل اثنين من ثلاثة — الرمي والحلق والطواف — يحلّ كل شيء إلا النساء.', 'Après deux des trois — lapidation, rasage, tawaf — tout redevient permis sauf l’intimité.') },
                    { icon: 'done_all', title: t('The full release', 'التحلل الثاني', 'La sortie complète'), text: t('After all three, everything is allowed.', 'بفعل الثلاثة يحلّ كل شيء.', 'Après les trois, tout est permis.') }] }
            ]
        },
        {
            id: 'stoning', icon: 'scatter_plot', title: t('The stoning', 'رمي الجمرات', 'La lapidation'),
            blocks: [
                { list: [
                    t('Pebbles a little bigger than a chickpea, picked up anywhere (al-Nasaʾi 3057): “Beware of excess in religion.”', 'حصى أكبر من الحمّص قليلاً، يُلتقط من أي مكان (النسائي ٣٠٥٧): «إِيَّاكُمْ وَالْغُلُوَّ فِي الدِّينِ».', 'Des cailloux un peu plus gros qu’un pois chiche, ramassés n’importe où (an-Nasaʾi 3057) : « Gardez-vous de l’excès en religion. »'),
                    t('On the 10th, Jamrat al-ʿAqaba alone, from after sunrise. On the days of Tashriq, the three, after noon: after the small and the middle, stand facing the qibla and make a long duʿa (Bukhari 1751).', 'يوم النحر جمرة العقبة وحدها من بعد طلوع الشمس، وأيام التشريق الثلاث بعد الزوال، ويقف بعد الصغرى والوسطى مستقبلاً القبلة يدعو طويلاً (البخاري ١٧٥١).', 'Le 10, Jamrat al-ʿAqaba seule, après le lever du soleil. Les jours de Tachriq, les trois, après midi : après la petite et la moyenne, tenez-vous face à la qibla et invoquez longuement (Boukhari 1751).'),
                    t('The sick, the elderly and children may have someone stone for them, who first stones for himself.', 'يجوز للمريض والكبير والصغير أن يُنيب من يرمي عنه، ويرمي النائب عن نفسه أولاً.', 'Le malade, le vieillard et l’enfant peuvent déléguer quelqu’un qui lapide d’abord pour lui-même.'),
                    t('The stoning is remembrance of Allah, not a fight with Shaytan: no shoes, big stones or insults.', 'الرمي ذكر لله، لا قتال للشيطان: فلا نعال ولا حجارة كبيرة ولا سباب.', 'La lapidation est une évocation d’Allah, pas un combat contre Satan : ni chaussures, ni grosses pierres, ni insultes.')] }
            ]
        },
        {
            id: 'women', icon: 'woman', title: t('For women', 'للنساء', 'Pour les femmes'),
            blocks: [
                { list: [
                    t('Menses do not stop the Hajj: she does everything except the tawaf. The tawaf of Ifada waits until she is pure (Bukhari 1757, Safiyya); the farewell tawaf is waived for her (Bukhari 1755).', 'الحيض لا يمنع الحج: تفعل كل شيء إلا الطواف، وتنتظر لطواف الإفاضة حتى تطهر (البخاري ١٧٥٧، صفية)، ويسقط عنها طواف الوداع (البخاري ١٧٥٥).', 'Les règles n’empêchent pas le Hajj : elle fait tout sauf le tawaf. Le tawaf al-ifada attend sa purification (Boukhari 1757, Safiyya) ; le tawaf d’adieu lui est remis (Boukhari 1755).'),
                    t('A woman travels for Hajj with a mahram for most scholars; the Maliki and Shafiʿi schools allow a safe company of women for the obligatory Hajj.', 'تسافر المرأة للحج مع محرم عند الجمهور، وأجاز المالكية والشافعية لها الرفقة المأمونة في حج الفريضة.', 'La femme voyage pour le Hajj avec un mahram selon la majorité ; malikites et chaféites admettent une compagnie sûre de femmes pour le Hajj obligatoire.')] }
            ]
        },
        {
            id: 'behalf', icon: 'volunteer_activism', title: t('Hajj for someone else', 'الحج عن الغير', 'Le Hajj pour autrui'),
            blocks: [
                { p: t('A woman asked about her father, too old to sit on a mount: “Shall I perform Hajj for him?” He ﷺ said: “Yes” (Bukhari 1513). It is done for the dead or the unable, by someone who has already performed his own Hajj (Abu Dawud 1811).', 'سألت امرأة عن أبيها لا يثبت على الراحلة: أفأحج عنه؟ قال ﷺ: «نَعَمْ» (البخاري ١٥١٣). ويُحج عن الميت والعاجز ممن حج عن نفسه أولاً (أبو داود ١٨١١).', 'Une femme demanda pour son père, trop âgé pour tenir sur une monture : « Puis-je faire le Hajj pour lui ? » Il ﷺ dit : « Oui » (Boukhari 1513). Il se fait pour le défunt ou l’incapable, par quelqu’un qui a déjà fait son propre Hajj (Abou Daoud 1811).') }
            ]
        },
        {
            id: 'mistakes', icon: 'report', title: t('Common mistakes', 'أخطاء شائعة', 'Erreurs fréquentes'),
            blocks: [
                { list: [
                    t('Standing outside the boundaries of ʿArafah, or leaving it before sunset.', 'الوقوف خارج حدود عرفة، أو الانصراف منها قبل الغروب.', 'Se tenir hors des limites de ʿArafat, ou la quitter avant le coucher du soleil.'),
                    t('Climbing the Mount of Mercy believing it is required: all of ʿArafah is a place of standing (Muslim 1218).', 'صعود جبل الرحمة اعتقاداً بوجوبه، وعرفة كلها موقف (مسلم ١٢١٨).', 'Gravir le mont de la Miséricorde en le croyant obligatoire : tout ʿArafat est lieu de station (Mouslim 1218).'),
                    t('Throwing all seven pebbles at once: they are thrown one by one with a takbir.', 'رمي الحصيات السبع دفعة واحدة، والمشروع واحدة واحدة مع التكبير.', 'Lancer les sept cailloux d’un coup : on les lance un par un avec un takbir.'),
                    t('Delegating the stoning without excuse, or leaving before the farewell tawaf.', 'التوكيل في الرمي بلا عذر، أو السفر قبل طواف الوداع.', 'Déléguer la lapidation sans excuse, ou partir avant le tawaf d’adieu.'),
                    t('Disputes and anger in the crowds: “no sexual relations, no sin, no disputing in Hajj” (2:197).', 'الجدال والغضب في الزحام: «فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ» (البقرة: ١٩٧).', 'Les disputes et la colère dans la foule : « pas de rapports, pas de péché, pas de dispute pendant le Hajj » (2:197).')] },
                { links: [{ href: '/al-umra/', icon: 'autorenew', label: t('Umrah step by step', 'العمرة خطوة خطوة', 'La ʿOmra pas à pas') }, { href: '/id-al-adha/', icon: 'festival', label: t('Eid al-Adha', 'عيد الأضحى', 'L’Aïd al-Adha') }, { href: '/tahdiat-al-ghadab/', icon: 'air', label: t('Calm your anger', 'تهدئة الغضب', 'Calmer sa colère') }] }
            ]
        }
    ]
};
