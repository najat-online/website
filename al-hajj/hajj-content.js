// Hajj and Umrah: the steps of Umrah, the days of Hajj (as tamattuʿ, the most common way), what ihram
// forbids, and a checklist to prepare. Hadiths are copied from /api/hadith (numbers checked there; those
// outside Bukhari and Muslim are graded sahih or hasan there). Where the schools differ, it is said.
const t = (en, ar, fr) => ({ en, ar, fr });

export const TALBIYA = {
    ar: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
    latin: 'Labbayka-llāhumma labbayk, labbayka lā sharīka laka labbayk, inna-l-ḥamda wa-n-niʿmata laka wa-l-mulk, lā sharīka lak',
    meaning: t('Here I am, O Allah, here I am. Here I am, You have no partner, here I am. All praise, all blessings and all dominion are Yours; You have no partner.',
               'أجبتك يا الله إجابةً بعد إجابة، لا شريك لك، إن الحمد والنعمة والملك لك وحدك.',
               'Me voici, ô Allah, me voici. Me voici, Tu n’as pas d’associé, me voici. La louange, le bienfait et la royauté sont à Toi ; Tu n’as pas d’associé.'),
    ref: t('Bukhari 1549', 'رواه البخاري (1549)', 'Boukhari 1549')
};

export const UMRAH = [
    { icon: 'checkroom', title: t('Ihram at the miqat', 'الإحرام من الميقات', 'L’ihram au miqat'),
      text: t('Before the miqat: a full bath (recommended), and for men perfume on the body, not on the clothes. Men wear two white unstitched cloths; women their ordinary modest clothes, without niqab or gloves. At the miqat, make the intention of Umrah and begin the talbiya, repeated until the tawaf.',
              'قبل الميقات: الاغتسال (مستحب)، ويتطيّب الرجل في بدنه لا في ثيابه. يلبس الرجل إزارًا ورداءً أبيضين غير مخيطين، وتلبس المرأة ثيابها الساترة المعتادة بلا نقاب ولا قفازين. وعند الميقات ينوي العمرة ويبدأ التلبية، ويكرّرها حتى يبدأ الطواف.',
              'Avant le miqat : un bain complet (recommandé), et pour l’homme du parfum sur le corps, pas sur les vêtements. L’homme porte deux étoffes blanches non cousues ; la femme ses vêtements pudiques habituels, sans niqab ni gants. Au miqat, on formule l’intention de la ʿOmra et on commence la talbiya, répétée jusqu’au tawaf.'),
      talbiya: true },
    { icon: 'autorenew', title: t('Tawaf: seven rounds of the Kaaba', 'الطواف: سبعة أشواط حول الكعبة', 'Le tawaf : sept tours de la Kaaba'),
      text: t('In a state of wudu, start at the Black Stone with the Kaaba on your left, and go round seven times. Men uncover the right shoulder during this tawaf and walk briskly in the first three rounds. Between the Yemeni corner and the Black Stone, say:',
              'على وضوء، ابدأ من الحجر الأسود والكعبة عن يسارك، وطُف سبعة أشواط. ويكشف الرجل كتفه الأيمن في هذا الطواف، ويُسرع في الأشواط الثلاثة الأولى. وبين الركن اليماني والحجر الأسود قل:',
              'En état d’ablutions, commencez à la Pierre noire, la Kaaba à votre gauche, et faites sept tours. Les hommes découvrent l’épaule droite pendant ce tawaf et pressent le pas dans les trois premiers tours. Entre le coin yéménite et la Pierre noire, dites :'),
      say: { ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', latin: 'Rabbanā ātinā fi-d-dunyā ḥasanatan wa fi-l-ākhirati ḥasanatan wa qinā ʿadhāba-n-nār',
             meaning: t('Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.', 'ربنا أعطنا في الدنيا خيرًا وفي الآخرة خيرًا، واحفظنا من عذاب النار.', 'Notre Seigneur, accorde-nous une belle part ici-bas et une belle part dans l’au-delà, et préserve-nous du châtiment du Feu.') },
      ref: t('Abu Dawud 1892 (hasan)', 'رواه أبو داود (1892)', 'Abou Daoud 1892 (hasan)') },
    { icon: 'self_improvement', title: t('Two rakʿas behind the Station of Ibrahim', 'ركعتان خلف مقام إبراهيم', 'Deux rakʿas derrière la Station d’Abraham'),
      text: t('Pray two rakʿas behind the Station of Ibrahim, or anywhere in the mosque if it is crowded — the Prophet ﷺ recited al-Kafirun and al-Ikhlas in them (Muslim 1218). Then drink from Zamzam.',
              'صلِّ ركعتين خلف مقام إبراهيم، أو في أي مكان من المسجد عند الزحام — وقرأ النبي ﷺ فيهما الكافرون والإخلاص (مسلم 1218). ثم اشرب من ماء زمزم.',
              'Priez deux rakʿas derrière la Station d’Abraham, ou n’importe où dans la mosquée s’il y a foule — le Prophète ﷺ y récita al-Kafiroun et al-Ikhlas (Mouslim 1218). Puis buvez de Zamzam.'),
      verse: [2, 125] },
    { icon: 'directions_walk', title: t('Saʿi between al-Safa and al-Marwa', 'السعي بين الصفا والمروة', 'Le saʿi entre as-Safa et al-Marwa'),
      text: t('Go up al-Safa, face the Kaaba, praise Allah and supplicate; then walk to al-Marwa and back, seven times in all, from al-Safa to al-Marwa being one. Men hurry between the green lights. The Prophet ﷺ began with al-Safa saying: “I begin with what Allah began with” (Muslim 1218).',
              'اصعد الصفا واستقبل الكعبة واحمد الله وادعُه، ثم امشِ إلى المروة وارجع، سبعة أشواط: من الصفا إلى المروة شوط. ويُسرع الرجل بين العلمين الأخضرين. وبدأ النبي ﷺ بالصفا وقال: «أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ» (مسلم 1218).',
              'Montez sur as-Safa, tournez-vous vers la Kaaba, louez Allah et invoquez-Le ; puis marchez vers al-Marwa et revenez, sept trajets en tout, d’as-Safa à al-Marwa comptant pour un. Les hommes pressent le pas entre les lumières vertes. Le Prophète ﷺ commença par as-Safa en disant : « Je commence par ce par quoi Allah a commencé » (Mouslim 1218).'),
      verse: [2, 158] },
    { icon: 'content_cut', title: t('Shave or shorten the hair', 'الحلق أو التقصير', 'Se raser ou se raccourcir les cheveux'),
      text: t('Men shave the head or shorten the hair from all of it — shaving is better: the Prophet ﷺ prayed three times for those who shave (Bukhari 1727). Women cut a fingertip’s length. The Umrah is complete and the restrictions of ihram are lifted.',
              'يحلق الرجل رأسه أو يقصّر من جميعه، والحلق أفضل: دعا النبي ﷺ للمحلّقين ثلاثًا (البخاري 1727). وتقصّ المرأة قدر أنملة. وبذلك تمّت العمرة وحلّ الإحرام.',
              'Les hommes se rasent la tête ou raccourcissent l’ensemble de leurs cheveux — se raser est mieux : le Prophète ﷺ invoqua trois fois pour ceux qui se rasent (Boukhari 1727). Les femmes coupent la longueur d’un bout de doigt. La ʿOmra est accomplie et les interdits de l’ihram sont levés.') }
]

export const HAJJ = [
    { day: t('8 Dhu al-Hijja — Tarwiya', '٨ ذي الحجة — يوم التروية', '8 Dhou al-Hijja — Tarwiya'), icon: 'holiday_village',
      text: t('Enter ihram for Hajj from where you are in Mecca and go to Mina. Pray there Dhuhr, ʿAsr, Maghrib, ʿIsha and the next Fajr, each at its time, shortening the four-rakʿa prayers to two.',
              'أحرم بالحج من مكانك بمكة واخرج إلى منى، وصلِّ فيها الظهر والعصر والمغرب والعشاء وفجر اليوم التالي، كلٌّ في وقتها، مع قصر الرباعية ركعتين.',
              'Entrez en ihram pour le Hajj depuis votre lieu à La Mecque et allez à Mina. Priez-y Dhohr, ʿAsr, Maghrib, ʿIcha et le Fajr suivant, chacune à son heure, en raccourcissant les prières de quatre rakʿas à deux.') },
    { day: t('9 Dhu al-Hijja — ʿArafah', '٩ ذي الحجة — يوم عرفة', '9 Dhou al-Hijja — ʿArafat'), icon: 'landscape',
      text: t('After sunrise, go to ʿArafah. Pray Dhuhr and ʿAsr together and shortened, then stay in remembrance and supplication until sunset — this is the heart of Hajj. After sunset, go to Muzdalifah, pray Maghrib and ʿIsha together, spend the night there and gather small pebbles.',
              'بعد طلوع الشمس سِر إلى عرفة، وصلِّ الظهر والعصر جمعًا وقصرًا، ثم الزم الذكر والدعاء حتى غروب الشمس — وهذا ركن الحج الأعظم. وبعد الغروب انصرف إلى مزدلفة، وصلِّ المغرب والعشاء جمعًا، وبِتْ بها، والتقط حصيات صغيرة.',
              'Après le lever du soleil, allez à ʿArafat. Priez Dhohr et ʿAsr ensemble et raccourcies, puis restez dans l’évocation et l’invocation jusqu’au coucher du soleil — c’est le cœur du Hajj. Après le coucher, allez à Mouzdalifa, priez Maghrib et ʿIcha ensemble, passez-y la nuit et ramassez de petits cailloux.'),
      hadith: { text: t('“Hajj is ʿArafah.”', '«الْحَجُّ عَرَفَةُ»', '« Le Hajj, c’est ʿArafat. »'), ref: t('Tirmidhi 889 (sahih)', 'رواه الترمذي (889)', 'Tirmidhi 889 (sahih)') } },
    { day: t('10 Dhu al-Hijja — the day of sacrifice (Eid)', '١٠ ذي الحجة — يوم النحر (العيد)', '10 Dhou al-Hijja — le jour du sacrifice (l’Aïd)'), icon: 'celebration',
      text: t('After Fajr at Muzdalifah, go to Mina. Throw seven pebbles at Jamrat al-ʿAqaba, saying Allahu akbar with each. Offer the sacrifice (due for tamattuʿ and qiran), shave or shorten the hair, then perform the tawaf of Ifada and the saʿi of Hajj. Doing these out of order is allowed: the Prophet ﷺ answered “Do it, there is no harm” (Bukhari 1736).',
              'بعد الفجر بمزدلفة انصرف إلى منى، وارمِ جمرة العقبة بسبع حصيات تكبّر مع كل حصاة، ثم اذبح الهدي (يجب على المتمتع والقارن)، واحلق أو قصّر، ثم طُف طواف الإفاضة واسعَ سعي الحج. ولا حرج في تقديم بعضها على بعض: قال النبي ﷺ: «افْعَلْ وَلاَ حَرَجَ» (البخاري 1736).',
              'Après le Fajr à Mouzdalifa, allez à Mina. Lancez sept cailloux sur Jamrat al-ʿAqaba en disant Allahou akbar à chacun. Offrez le sacrifice (dû pour le tamattouʿ et le qiran), rasez-vous ou raccourcissez les cheveux, puis faites le tawaf al-Ifada et le saʿi du Hajj. Changer cet ordre est permis : le Prophète ﷺ répondit « Fais-le, il n’y a pas de mal » (Boukhari 1736).'),
      verse: [2, 196] },
    { day: t('11–13 Dhu al-Hijja — the days of Tashriq', '١١–١٣ ذي الحجة — أيام التشريق', '11–13 Dhou al-Hijja — les jours de Tachriq'), icon: 'nights_stay',
      text: t('Spend the nights in Mina. Each day after noon, throw seven pebbles at each of the three jamarat: the small, the middle, then al-ʿAqaba. Whoever hurries may leave Mina on the 12th before sunset.',
              'بِتْ ليالي التشريق بمنى، وارمِ كل يوم بعد الزوال الجمرات الثلاث بسبع حصيات لكل واحدة: الصغرى ثم الوسطى ثم العقبة. ومن تعجّل فله أن يخرج من منى يوم الثاني عشر قبل الغروب.',
              'Passez les nuits à Mina. Chaque jour après midi, lancez sept cailloux sur chacune des trois jamarat : la petite, la moyenne, puis al-ʿAqaba. Qui se hâte peut quitter Mina le 12 avant le coucher du soleil.'),
      verse: [2, 203] },
    { day: t('Before leaving Mecca — the farewell tawaf', 'قبل مغادرة مكة — طواف الوداع', 'Avant de quitter La Mecque — le tawaf d’adieu'), icon: 'waving_hand',
      text: t('The last thing to do in Mecca is a tawaf of the Kaaba. A woman in her period or after childbirth is excused from it.',
              'آخر ما تفعله بمكة طواف بالبيت، ويسقط عن الحائض والنفساء.',
              'La dernière chose à faire à La Mecque est un tawaf de la Kaaba. La femme en période de règles ou de lochies en est dispensée.'),
      hadith: { text: t('“Let none of you leave until his last act is at the House.”', '«لاَ يَنْفِرَنَّ أَحَدٌ حَتَّى يَكُونَ آخِرُ عَهْدِهِ بِالْبَيْتِ»', '« Que nul ne parte avant que son dernier acte ne soit auprès de la Maison. »'), ref: t('Muslim 1327', 'رواه مسلم (1327)', 'Mouslim 1327') } }
]

export const TYPES = t(
    'Three ways of Hajj: tamattuʿ — Umrah in the months of Hajj, out of ihram, then Hajj, with a sacrifice (the way described here); qiran — Umrah and Hajj in one ihram, with a sacrifice; ifrad — Hajj alone.',
    'أنساك الحج ثلاثة: التمتع — عمرة في أشهر الحج ثم التحلّل ثم الحج، وعليه هدي (وهو الموصوف هنا)؛ والقِران — العمرة والحج بإحرام واحد، وعليه هدي؛ والإفراد — الحج وحده.',
    'Trois façons de faire le Hajj : le tamattouʿ — la ʿOmra dans les mois du Hajj, sortie de l’ihram, puis le Hajj, avec un sacrifice (la façon décrite ici) ; le qiran — ʿOmra et Hajj dans un même ihram, avec un sacrifice ; l’ifrad — le Hajj seul.'
);

export const IHRAM = [
    t('Removing hair and cutting nails.', 'إزالة الشعر وتقليم الأظفار.', 'Enlever des poils ou couper les ongles.'),
    t('Using perfume, on the body or the clothes, after entering ihram.', 'التطيّب في البدن أو الثوب بعد الإحرام.', 'Se parfumer, le corps ou les vêtements, après l’entrée en ihram.'),
    t('For men: stitched clothes shaped to the body (shirts, trousers) and covering the head.', 'للرجل: لبس المخيط المفصَّل على البدن (كالقميص والسراويل)، وتغطية الرأس.', 'Pour l’homme : les vêtements cousus à la forme du corps (chemise, pantalon) et se couvrir la tête.'),
    t('For women: the niqab and gloves (Bukhari 1838).', 'للمرأة: النقاب والقفازان (البخاري 1838).', 'Pour la femme : le niqab et les gants (Boukhari 1838).'),
    t('Hunting land animals (5:95).', 'صيد البرّ (المائدة 95).', 'Chasser le gibier terrestre (5:95).'),
    t('A marriage contract (Muslim 1409).', 'عقد النكاح (مسلم 1409).', 'Le contrat de mariage (Mouslim 1409).'),
    t('Intimacy, indecent talk, sin and disputes (2:197).', 'الجماع ومقدّماته، والرفث والفسوق والجدال (البقرة 197).', 'Les rapports intimes, les propos indécents, le péché et les disputes (2:197).')
];

export const CHECKLIST = [
    { group: t('Papers and health', 'الأوراق والصحة', 'Papiers et santé'), items: [
        t('Passport valid for the trip', 'جواز سفر صالح للرحلة', 'Passeport valide pour le voyage'),
        t('Visa or Hajj permit', 'التأشيرة أو تصريح الحج', 'Visa ou permis de Hajj'),
        t('The vaccinations required by the Saudi authorities', 'التطعيمات التي تشترطها السلطات السعودية', 'Les vaccins exigés par les autorités saoudiennes'),
        t('Your medicines, with their prescriptions', 'أدويتك مع وصفاتها', 'Vos médicaments, avec leurs ordonnances'),
        t('Copies of your documents, on paper and on your phone', 'نسخ من وثائقك، ورقية وعلى الهاتف', 'Des copies de vos documents, sur papier et sur le téléphone')] },
    { group: t('Clothes and things to carry', 'الثياب والأغراض', 'Vêtements et affaires'), items: [
        t('Ihram cloths (two sets) for men; modest loose clothes for women', 'لباس الإحرام (طقمان) للرجل، وثياب ساترة واسعة للمرأة', 'Étoffes d’ihram (deux jeux) pour l’homme ; vêtements amples et pudiques pour la femme'),
        t('Comfortable sandals that leave the ankles uncovered', 'نعال مريحة تكشف الكعبين', 'Des sandales confortables qui laissent les chevilles découvertes'),
        t('Unscented soap, shampoo and deodorant', 'صابون وشامبو ومزيل عرق بلا رائحة', 'Savon, shampoing et déodorant sans parfum'),
        t('A small bag for the pebbles', 'كيس صغير للحصى', 'Un petit sac pour les cailloux'),
        t('A water bottle, an umbrella and sun protection', 'قارورة ماء ومظلة وواقٍ من الشمس', 'Une gourde, un parapluie et une protection solaire'),
        t('Phone charger and power bank', 'شاحن الهاتف وبطارية احتياطية', 'Chargeur et batterie de secours'),
        t('Some cash and a bank card', 'قليل من النقود وبطاقة بنكية', 'Un peu d’argent liquide et une carte bancaire')] },
    { group: t('Before you go', 'قبل السفر', 'Avant de partir'), items: [
        t('Learn the rites and their order', 'تعلّم المناسك وترتيبها', 'Apprendre les rites et leur ordre'),
        t('Repay debts or arrange them, and settle disputes', 'سداد الديون أو ترتيبها، ورد المظالم', 'Rembourser ou organiser ses dettes, régler les différends'),
        t('Write your will (Bukhari 2738)', 'كتابة الوصية (البخاري 2738)', 'Rédiger son testament (Boukhari 2738)'),
        t('Arrange what your family needs while you are away', 'تدبير ما يحتاجه أهلك في غيابك', 'Prévoir ce dont votre famille a besoin pendant votre absence'),
        t('Ask forgiveness of family and friends, and renew your intention', 'طلب المسامحة من الأهل والأصحاب، وتجديد النية', 'Demander pardon à la famille et aux amis, et renouveler son intention')] }
];
