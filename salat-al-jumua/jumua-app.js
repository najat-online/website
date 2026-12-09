import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Friday prayer (al-jumuʿa): the best day, who must attend, the sunnah of preparing and coming
// early, the sermon and its etiquette, the prayer, what follows, and the other deeds of Friday.
// Where the schools differ the Maliki view (followed in Tunisia) is given with the others.
// Hadith wording checked in /api/hadith (except al-Hakim, not hosted); Muslim by its usual numbers.
const DOC = {
    lead: t('The best day of the week, and its prayer: how to prepare, how to listen, how to pray — and what else to do on Friday.',
        'خير أيام الأسبوع وصلاته: كيف تستعدّ، وكيف تستمع، وكيف تصلي، وما تفعله في يوم الجمعة.',
        'Le meilleur jour de la semaine, et sa prière : comment se préparer, écouter, prier — et quoi faire d’autre le vendredi.'),
    sections: [
        {
            id: 'day', icon: 'event', title: t('The best day', 'خير يوم', 'Le meilleur jour'),
            blocks: [
                { verse: [62, 9, 10] },
                { hadith: { text: t('“Among the best of your days is Friday: in it Adam was created… so send many blessings on me on it, for your blessings are shown to me.”', '«إِنَّ مِنْ أَفْضَلِ أَيَّامِكُمْ يَوْمَ الْجُمُعَةِ، فِيهِ خُلِقَ آدَمُ… فَأَكْثِرُوا عَلَيَّ مِنَ الصَّلاَةِ فِيهِ، فَإِنَّ صَلاَتَكُمْ مَعْرُوضَةٌ عَلَيَّ».', '« Parmi les meilleurs de vos jours est le vendredi : Adam y fut créé… multipliez donc les prières sur moi ce jour-là, car vos prières me sont présentées. »'), ref: t('Abu Dawud 1047', 'أبو داود ١٠٤٧', 'Abou Daoud 1047') } },
                { p: t('“The best day on which the sun has risen is Friday.” (Muslim 854)', '«خَيْرُ يَوْمٍ طَلَعَتْ عَلَيْهِ الشَّمْسُ يَوْمُ الْجُمُعَةِ» (مسلم ٨٥٤).', '« Le meilleur jour sur lequel le soleil s’est levé est le vendredi. » (Mouslim 854)') }
            ]
        },
        {
            id: 'who', icon: 'groups', title: t('Who must attend', 'على من تجب', 'Qui doit y assister'),
            blocks: [
                { hadith: { text: t('“The Friday prayer is a binding duty on every Muslim in congregation, except four: a slave, a woman, a child or a sick person.”', '«الْجُمُعَةُ حَقٌّ وَاجِبٌ عَلَى كُلِّ مُسْلِمٍ فِي جَمَاعَةٍ إِلاَّ أَرْبَعَةً: عَبْدٌ مَمْلُوكٌ، أَوِ امْرَأَةٌ، أَوْ صَبِيٌّ، أَوْ مَرِيضٌ».', '« La prière du vendredi est un devoir obligatoire pour tout musulman en assemblée, sauf quatre : l’esclave, la femme, l’enfant et le malade. »'), ref: t('Abu Dawud 1067', 'أبو داود ١٠٦٧', 'Abou Daoud 1067') } },
                { p: t('The traveller is not obliged either. Whoever is excused prays Dhuhr; a woman, a child or a traveller who attends the Friday prayer has prayed, and does not pray Dhuhr.',
                    'ولا تجب على المسافر. ومن عُذر صلى الظهر، ومن حضرها من النساء والصبيان والمسافرين أجزأته عن الظهر.',
                    'Le voyageur n’y est pas tenu non plus. Celui qui est excusé prie le Dhohr ; la femme, l’enfant ou le voyageur qui assiste à la prière du vendredi l’a accomplie, et ne prie pas le Dhohr.') },
                { hadith: { text: t('“Whoever leaves three Friday prayers out of neglect, Allah seals his heart.”', '«مَنْ تَرَكَ ثَلاَثَ جُمَعٍ تَهَاوُنًا بِهَا طَبَعَ اللَّهُ عَلَى قَلْبِهِ».', '« Celui qui délaisse trois prières du vendredi par négligence, Allah scelle son cœur. »'), ref: t('Abu Dawud 1052; Tirmidhi 500', 'أبو داود ١٠٥٢؛ الترمذي ٥٠٠', 'Abou Daoud 1052 ; Tirmidhi 500') } }
            ]
        },
        {
            id: 'prepare', icon: 'shower', title: t('Preparing and coming early', 'الاستعداد والتبكير', 'Se préparer et venir tôt'),
            blocks: [
                { list: [
                    t('A bath: “When one of you comes to the Friday prayer, let him take a bath.” (Bukhari 877)', 'الاغتسال: «إِذَا جَاءَ أَحَدُكُمُ الْجُمُعَةَ فَلْيَغْتَسِلْ» (البخاري ٨٧٧).', 'Le bain : « Quand l’un de vous vient à la prière du vendredi, qu’il se lave. » (Boukhari 877)'),
                    t('The siwak, perfume and your best clothes (Bukhari 880).', 'السواك والطيب وأحسن الثياب (البخاري ٨٨٠).', 'Le siwak, le parfum et vos plus beaux habits (Boukhari 880).'),
                    t('Walk early, sit near the imam, and do not step over people’s necks (Abu Dawud 1118).', 'بكّر ماشياً، واقترب من الإمام، ولا تتخطّ رقاب الناس (أبو داود ١١١٨).', 'Venez tôt à pied, asseyez-vous près de l’imam, et n’enjambez pas les nuques des gens (Abou Daoud 1118).')] },
                { hadith: { text: t('“Whoever takes a bath on Friday like the bath of janaba and then goes [in the first hour], it is as if he offered a camel; in the second hour a cow; in the third a horned ram; in the fourth a hen; in the fifth an egg. When the imam comes out, the angels come to listen to the reminder.”', '«مَنِ اغْتَسَلَ يَوْمَ الْجُمُعَةِ غُسْلَ الْجَنَابَةِ ثُمَّ رَاحَ فَكَأَنَّمَا قَرَّبَ بَدَنَةً، وَمَنْ رَاحَ فِي السَّاعَةِ الثَّانِيَةِ فَكَأَنَّمَا قَرَّبَ بَقَرَةً، وَمَنْ رَاحَ فِي السَّاعَةِ الثَّالِثَةِ فَكَأَنَّمَا قَرَّبَ كَبْشًا أَقْرَنَ…»', '« Celui qui se lave le vendredi comme pour la janaba puis s’y rend [à la première heure], c’est comme s’il offrait un chameau ; à la deuxième heure une vache ; à la troisième un bélier à cornes ; à la quatrième une poule ; à la cinquième un œuf. Quand l’imam sort, les anges viennent écouter le rappel. »'), ref: t('Bukhari 881', 'البخاري ٨٨١', 'Boukhari 881') } }
            ]
        },
        {
            id: 'khutba', icon: 'campaign', title: t('The sermon', 'الخطبة', 'Le sermon'),
            blocks: [
                { hadith: { text: t('“If you say to your companion on Friday ‘Be quiet!’ while the imam is giving the sermon, you have spoken idly.”', '«إِذَا قُلْتَ لِصَاحِبِكَ يَوْمَ الْجُمُعَةِ: أَنْصِتْ، وَالإِمَامُ يَخْطُبُ، فَقَدْ لَغَوْتَ».', '« Si tu dis à ton compagnon le vendredi “Tais-toi !” pendant que l’imam prêche, tu as parlé en vain. »'), ref: t('Bukhari 934', 'البخاري ٩٣٤', 'Boukhari 934') } },
                { list: [
                    t('Listen in silence; no talking, no phone.', 'أنصت، فلا كلام ولا هاتف.', 'Écoutez en silence ; ni parole, ni téléphone.'),
                    t('The imam gives two sermons, sitting briefly between them.', 'يخطب الإمام خطبتين يجلس بينهما جلسة خفيفة.', 'L’imam fait deux sermons, avec une courte assise entre eux.')] },
                { tip: t('Arriving during the sermon: al-Shafiʿi and Ahmad say pray two short rakʿas (“…let him pray two rakʿas and keep them short”, Muslim 875; Bukhari 930). Malik and Abu Hanifa say sit down and listen without praying once the imam is on the minbar — the practice in Tunisia. Follow the custom of your mosque.',
                    'إن دخلتَ والإمام يخطب: قال الشافعي وأحمد: صلِّ ركعتين خفيفتين («فَلْيَرْكَعْ رَكْعَتَيْنِ وَلْيَتَجَوَّزْ فِيهِمَا»، مسلم ٨٧٥؛ البخاري ٩٣٠). وقال مالك وأبو حنيفة: اجلس واستمع ولا تصلِّ إذا صعد الإمام المنبر، وعليه العمل في تونس. فاتبع عمل مسجدك.',
                    'Si vous arrivez pendant le sermon : al-Chafiʿi et Ahmad disent de prier deux rakʿas brèves (« …qu’il prie deux rakʿas en les abrégeant », Mouslim 875 ; Boukhari 930). Malik et Abou Hanifa disent de s’asseoir et d’écouter sans prier une fois l’imam sur le minbar — la pratique en Tunisie. Suivez l’usage de votre mosquée.') }
            ]
        },
        {
            id: 'prayer', icon: 'mosque', title: t('The prayer, and after it', 'الصلاة وما بعدها', 'La prière, et après'),
            blocks: [
                { steps: [
                    { title: t('Two rakʿas aloud', 'ركعتان جهراً', 'Deux rakʿas à voix haute'), text: t('In place of Dhuhr. The imam often recites al-Jumuʿa and al-Munafiqun (Muslim 877), or al-Aʿla and al-Ghashiya (Muslim 878).', 'بدل الظهر، ويقرأ الإمام غالباً بالجمعة والمنافقون (مسلم ٨٧٧)، أو بسبّح والغاشية (مسلم ٨٧٨).', 'À la place du Dhohr. L’imam récite souvent al-Joumouʿa et al-Mounafiqoun (Mouslim 877), ou al-Aʿla et al-Ghachiya (Mouslim 878).') },
                    { title: t('If you are late', 'إن تأخرت', 'Si vous êtes en retard'), text: t('Whoever catches a full rakʿa with the imam adds one more; whoever catches less prays four, as Dhuhr. “Whoever catches a rakʿa of the prayer has caught the prayer.” (Bukhari 580)', 'من أدرك ركعة مع الإمام أضاف إليها أخرى، ومن أدرك أقلّ صلى أربعاً ظهراً: «مَنْ أَدْرَكَ رَكْعَةً مِنَ الصَّلاَةِ فَقَدْ أَدْرَكَ الصَّلاَةَ» (البخاري ٥٨٠).', 'Celui qui rattrape une rakʿa complète avec l’imam en ajoute une ; celui qui rattrape moins prie quatre, comme le Dhohr. « Qui rattrape une rakʿa de la prière a rattrapé la prière. » (Boukhari 580)') },
                    { title: t('After it', 'بعدها', 'Après'), text: t('Four rakʿas in the mosque (Muslim 881), or two at home as he ﷺ did (Bukhari 937).', 'أربع ركعات في المسجد (مسلم ٨٨١)، أو ركعتان في البيت كما كان يفعل ﷺ (البخاري ٩٣٧).', 'Quatre rakʿas à la mosquée (Mouslim 881), ou deux à la maison comme il ﷺ le faisait (Boukhari 937).') }] }
            ]
        },
        {
            id: 'deeds', icon: 'checklist', title: t('The deeds of Friday', 'أعمال يوم الجمعة', 'Les œuvres du vendredi'),
            blocks: [
                { hadith: { text: t('“In it there is an hour: no Muslim servant who meets it standing in prayer and asks Allah for something but He gives it to him” — and he showed with his hand how short it is.', '«فِيهِ سَاعَةٌ لاَ يُوَافِقُهَا عَبْدٌ مُسْلِمٌ وَهُوَ قَائِمٌ يُصَلِّي، يَسْأَلُ اللَّهَ تَعَالَى شَيْئًا إِلاَّ أَعْطَاهُ إِيَّاهُ» وَأَشَارَ بِيَدِهِ يُقَلِّلُهَا.', '« Il y a en lui une heure : aucun serviteur musulman qui la rencontre debout en prière et demande quelque chose à Allah sans qu’Il le lui donne » — et il montra de la main combien elle est courte.'), ref: t('Bukhari 935', 'البخاري ٩٣٥', 'Boukhari 935') } },
                { check: { id: 'jumua.deeds', items: [
                    { text: t('Fajr with as-Sajda and al-Insan (Bukhari 891)', 'الفجر بالسجدة والإنسان (البخاري ٨٩١)', 'Le Fajr avec as-Sajda et al-Insan (Boukhari 891)') },
                    { text: t('Read Surah al-Kahf', 'اقرأ سورة الكهف', 'Lisez la sourate al-Kahf'), note: t('al-Hakim; al-Bayhaqi — graded sahih by later scholars', 'الحاكم؛ البيهقي، وصحّحه بعض المتأخرين', 'al-Hakim ; al-Bayhaqi — jugé authentique par des savants tardifs') },
                    { text: t('Send many blessings on the Prophet ﷺ', 'أكثر من الصلاة على النبي ﷺ', 'Multipliez les prières sur le Prophète ﷺ') },
                    { text: t('Bath, siwak, perfume and best clothes', 'الغسل والسواك والطيب وأحسن الثياب', 'Bain, siwak, parfum et beaux habits') },
                    { text: t('Groom: nails, moustache, armpits — within forty days', 'تعاهد الفطرة: الأظفار والشارب والإبط، ولا تتجاوز الأربعين', 'Soins de la fitra : ongles, moustache, aisselles — sous quarante jours'), note: t('Muslim 258', 'مسلم ٢٥٨', 'Mouslim 258') },
                    { text: t('Go early and listen in silence', 'بكّر وأنصت', 'Venez tôt et écoutez en silence') },
                    { text: t('Seek the hour of response with supplication', 'تحرَّ ساعة الإجابة بالدعاء', 'Cherchez l’heure d’exaucement par l’invocation') }] } },
                { links: [
                    { href: '/surat-al-kahf/', icon: 'bookmark', label: t('Surah al-Kahf', 'سورة الكهف', 'Sourate al-Kahf') },
                    { href: '/sunan-al-fitra/', icon: 'content_cut', label: t('Sunnah of fitra', 'سنن الفطرة', 'La fitra') },
                    { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') },
                    { href: '/al-mashy-ilal-masjid/', icon: 'directions_walk', label: t('To the mosque', 'المشي إلى المسجد', 'Vers la mosquée') }] }
            ]
        }
    ]
};

makeGuideApp('jumua', DOC, { ar: 'صلاة الجمعة', en: 'The Friday prayer', fr: 'La prière du vendredi' }, { saveProgress });
