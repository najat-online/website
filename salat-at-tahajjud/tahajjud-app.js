import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Salat at-Tahajjud: the voluntary prayer of the night after sleep. What it is, its virtue, its time, how to pray it
// (waking, the opening duʿas, two by two, the Witr), how to help yourself wake, and making it up by day.
// /qiyam-al-layl/ covers the night prayer as a whole (Tarawih included); this page is the prayer after sleep.
// Hadith numbers and verses checked in /api/hadith and /api/quran.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Tahajjud is to leave your sleep for Allah: you sleep, then rise in the night and pray. The best prayer after the obligatory ones, and the habit of the righteous before us.',
        'التهجد أن تترك نومك لله: تنام ثم تقوم من الليل فتصلي. هو أفضل الصلاة بعد الفريضة، ودأب الصالحين قبلنا.',
        'Le Tahajjoud, c’est quitter son sommeil pour Allah : on dort, puis on se lève dans la nuit pour prier. La meilleure prière après les obligatoires, et l’habitude des vertueux avant nous.'),
    sections: [
        {
            id: 'what', icon: 'help', title: t('What it is', 'ما هو التهجد', 'Ce qu’il est'),
            blocks: [
                { verse: [17, 79, 79] },
                { p: t('The word comes from hujud, sleep: tahajjud is leaving sleep to pray. Every prayer of the night is qiyam al-layl; the one prayed after sleeping is tahajjud, its highest form.',
                    'من الهجود وهو النوم: فالتهجد ترك النوم للصلاة. وكل صلاة في الليل قيام ليل، والتي بعد النوم هي التهجد، وهي أعلاه.',
                    'Le mot vient de hujud, le sommeil : le tahajjoud, c’est quitter le sommeil pour prier. Toute prière de la nuit est qiyam al-layl ; celle qui suit le sommeil est le tahajjoud, sa forme la plus haute.') },
                { verse: [32, 16, 16] },
                { verse: [51, 17, 18] }
            ]
        },
        {
            id: 'virtue', icon: 'star', title: t('Its virtue', 'فضله', 'Son mérite'),
            blocks: [
                H('“The best prayer after the obligatory prayer is the prayer of the night.”',
                    '«أَفْضَلُ الصَّلَاةِ بَعْدَ الْفَرِيضَةِ صَلَاةُ اللَّيْلِ».',
                    '« La meilleure prière après la prière obligatoire est la prière de la nuit. »',
                    t('Muslim 1163 (Abu Hurayra)', 'مسلم ١١٦٣ (أبو هريرة)', 'Mouslim 1163 (Abou Hourayra)')),
                { list: [
                    t('In the last third Allah descends to the lowest heaven and says: “Who is calling Me, that I may answer him? Who is asking Me, that I may give him? Who is asking My forgiveness, that I may forgive him?” (Bukhari 1145).', 'ينزل ربنا في الثلث الأخير إلى السماء الدنيا فيقول: «مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ؟ مَنْ يَسْأَلُنِي فَأُعْطِيَهُ؟ مَنْ يَسْتَغْفِرُنِي فَأَغْفِرَ لَهُ؟» (البخاري ١١٤٥).', 'Au dernier tiers, Allah descend au ciel le plus proche et dit : « Qui M’invoque, que Je l’exauce ? Qui Me demande, que Je lui donne ? Qui Me demande pardon, que Je lui pardonne ? » (Boukhari 1145).'),
                    t('He ﷺ stood until his feet swelled, and said: “Should I not be a grateful servant?” (Bukhari 1130).', 'قام ﷺ حتى تورّمت قدماه، وقال: «أَفَلَا أَكُونُ عَبْدًا شَكُورًا؟» (البخاري ١١٣٠).', 'Il ﷺ priait jusqu’à ce que ses pieds enflent, et disait : « Ne serais-je pas un serviteur reconnaissant ? » (Boukhari 1130).'),
                    t('“What a fine man ʿAbdullah is, if only he prayed at night” — and after that Ibn ʿUmar slept only a little of the night (Bukhari 1122).', '«نِعْمَ الرَّجُلُ عَبْدُ اللَّهِ لَوْ كَانَ يُصَلِّي مِنَ اللَّيْلِ»، فكان ابن عمر بعدُ لا ينام من الليل إلا قليلًا (البخاري ١١٢٢).', '« Quel homme excellent est ʿAbdallah, s’il priait la nuit » — après cela Ibn ʿOmar ne dormait que peu de la nuit (Boukhari 1122).')
                ] }
            ]
        },
        {
            id: 'time', icon: 'schedule', title: t('Its time', 'وقته', 'Son heure'),
            blocks: [
                { cards: [
                    { icon: 'bedtime', title: t('From ʿIsha to Fajr', 'من العشاء إلى الفجر', 'De ʿIcha au Fajr'), text: t('Any time of the night after the ʿIsha prayer, once you have slept.', 'في أي وقت من الليل بعد صلاة العشاء، بعد نوم.', 'À tout moment de la nuit après ʿIcha, une fois qu’on a dormi.') },
                    { icon: 'nights_stay', title: t('Best: the last third', 'أفضله: الثلث الأخير', 'Le mieux : le dernier tiers'), text: t('The time of the descent and of answered duʿa (Bukhari 1145). The Now page shows when it begins tonight.', 'وقت النزول الإلهي وإجابة الدعاء (البخاري ١١٤٥). وتعرض صفحة «الآن» متى يبدأ الليلة.', 'L’heure de la descente et de l’invocation exaucée (Boukhari 1145). La page « Maintenant » montre quand il commence ce soir.') },
                    { icon: 'balance', title: t('The prayer of Dawud', 'صلاة داود', 'La prière de Dawoud'), text: t('“He slept half the night, stood a third, and slept a sixth” (Bukhari 1131).', '«كَانَ يَنَامُ نِصْفَ اللَّيْلِ وَيَقُومُ ثُلُثَهُ وَيَنَامُ سُدُسَهُ» (البخاري ١١٣١).', '« Il dormait la moitié de la nuit, priait un tiers et dormait un sixième » (Boukhari 1131).') }
                ] },
                { tip: t('Afraid you will not wake? Pray the Witr before you sleep; trust yourself to wake? Make it the last of your night (Muslim 755).', 'تخشى ألّا تقوم؟ أوتر قبل أن تنام؛ وإن وثقت بالقيام فاجعله آخر ليلك (مسلم ٧٥٥).', 'Vous craignez de ne pas vous réveiller ? Priez le Witr avant de dormir ; vous êtes sûr de vous lever ? Faites-en la fin de votre nuit (Mouslim 755).') }
            ]
        },
        {
            id: 'how', icon: 'format_list_numbered', title: t('How to pray it', 'كيف تصليه', 'Comment le prier'),
            blocks: [
                { steps: [
                    { title: t('On waking, remember Allah', 'عند الاستيقاظ اذكر الله', 'Au réveil, rappelez-vous d’Allah'), text: t('Whoever wakes in the night and says «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ», then asks forgiveness or makes duʿa, is answered; and if he makes wudu and prays, his prayer is accepted (Bukhari 1154).', 'من تعارّ من الليل فقال: «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ»، ثم استغفر أو دعا استُجيب له، فإن توضأ وصلى قُبلت صلاته (البخاري ١١٥٤).', 'Celui qui se réveille la nuit et dit «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ», puis demande pardon ou invoque, est exaucé ; s’il fait ses ablutions et prie, sa prière est acceptée (Boukhari 1154).') },
                    { title: t('Wudu, then two light rakʿas', 'الوضوء ثم ركعتان خفيفتان', 'Les ablutions, puis deux rakʿas légères'), text: t('He ﷺ opened his night prayer with two short rakʿas (Muslim 768).', 'كان ﷺ يفتتح صلاته من الليل بركعتين خفيفتين (مسلم ٧٦٨).', 'Il ﷺ ouvrait sa prière de nuit par deux rakʿas brèves (Mouslim 768).') },
                    { title: t('An opening duʿa of the night', 'دعاء استفتاح صلاة الليل', 'Une invocation d’ouverture de la nuit'), text: t('«اللَّهُمَّ رَبَّ جَبْرَائِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، أَنْتَ تَحْكُمُ بَيْنَ عِبَادِكَ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ، اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ، إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ» (Muslim 770); or «اللَّهُمَّ لَكَ الْحَمْدُ، أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ…» (Bukhari 1120).', '«اللَّهُمَّ رَبَّ جَبْرَائِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، أَنْتَ تَحْكُمُ بَيْنَ عِبَادِكَ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ، اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ، إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ» (مسلم ٧٧٠)؛ أو «اللَّهُمَّ لَكَ الْحَمْدُ، أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ…» (البخاري ١١٢٠).', '«اللَّهُمَّ رَبَّ جَبْرَائِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، أَنْتَ تَحْكُمُ بَيْنَ عِبَادِكَ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ، اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ، إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ» (Mouslim 770) ; ou «اللَّهُمَّ لَكَ الْحَمْدُ، أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ…» (Boukhari 1120).') },
                    { title: t('Two by two, as long as you can', 'مثنى مثنى ما استطعت', 'Deux par deux, autant que possible'), text: t('“The prayer of the night is two by two” (Bukhari 1137): recite at length, bow and prostrate long, and ask in your sujud.', '«صَلَاةُ اللَّيْلِ مَثْنَى مَثْنَى» (البخاري ١١٣٧): أطل القراءة والركوع والسجود، وادعُ في سجودك.', '« La prière de la nuit se fait deux par deux » (Boukhari 1137) : récitez longuement, inclinez-vous et prosternez-vous longtemps, et invoquez dans la prosternation.') },
                    { title: t('Eleven rakʿas was his habit', 'إحدى عشرة ركعة كانت عادته', 'Onze rakʿas, son habitude'), text: t('He did not pray more than eleven rakʿas, in Ramadan or outside it (Bukhari 1147). Two are enough to begin; there is no fixed number.', 'ما كان يزيد في رمضان ولا في غيره على إحدى عشرة ركعة (البخاري ١١٤٧). وتكفي ركعتان للبداية، ولا حدّ للعدد.', 'Il ne dépassait pas onze rakʿas, en Ramadan ou non (Boukhari 1147). Deux suffisent pour commencer ; il n’y a pas de nombre fixé.') },
                    { title: t('Close with the Witr', 'اختم بالوتر', 'Terminez par le Witr'), text: t('“Make Witr the last of your prayer at night” (Bukhari 998).', '«اجْعَلُوا آخِرَ صَلَاتِكُمْ بِاللَّيْلِ وِتْرًا» (البخاري ٩٩٨).', '« Faites du Witr la fin de votre prière de la nuit » (Boukhari 998).') }
                ] }
            ]
        },
        {
            id: 'wake', icon: 'alarm', title: t('Helping yourself wake', 'ما يعين على القيام', 'S’aider à se lever'),
            blocks: [
                H('“Satan ties three knots at the back of your head when you sleep… If you wake and remember Allah, one knot is undone; if you make wudu, another; if you pray, the last, and you wake lively and in good spirits.”',
                    '«يَعْقِدُ الشَّيْطَانُ عَلَى قَافِيَةِ رَأْسِ أَحَدِكُمْ إِذَا هُوَ نَامَ ثَلَاثَ عُقَدٍ… فَإِنِ اسْتَيْقَظَ فَذَكَرَ اللَّهَ انْحَلَّتْ عُقْدَةٌ، فَإِنْ تَوَضَّأَ انْحَلَّتْ عُقْدَةٌ، فَإِنْ صَلَّى انْحَلَّتْ عُقَدُهُ، فَأَصْبَحَ نَشِيطًا طَيِّبَ النَّفْسِ».',
                    '« Satan noue trois nœuds à l’arrière de la tête de l’un de vous quand il dort… S’il se réveille et se rappelle d’Allah, un nœud se défait ; s’il fait ses ablutions, un autre ; s’il prie, le dernier, et il se lève plein d’entrain et l’âme bonne. »',
                    t('Bukhari 1142 (Abu Hurayra)', 'البخاري ١١٤٢ (أبو هريرة)', 'Boukhari 1142 (Abou Hourayra)')),
                { list: [
                    t('Sleep early, soon after ʿIsha, with wudu and the duʿas of sleep; a short midday nap helps.', 'نم مبكرًا بعد العشاء، على وضوء وبأذكار النوم؛ والقيلولة تعين.', 'Couchez-vous tôt après ʿIcha, avec les ablutions et les invocations du sommeil ; une courte sieste aide.'),
                    t('Eat lightly in the evening: a full stomach is a heavy sleep.', 'خفّف عشاءك: فالبطن الممتلئ نوم ثقيل.', 'Dînez léger : un ventre plein fait un sommeil lourd.'),
                    t('Intend it before you sleep and set an alarm for the last third (the Bedtime companion does it).', 'انوِه قبل نومك وضع منبهًا للثلث الأخير (يضبطه رفيق النوم).', 'Ayez-en l’intention avant de dormir et réglez une alarme pour le dernier tiers (le Compagnon du coucher le fait).'),
                    t('Wake your family: “May Allah have mercy on a man who rises at night, prays, and wakes his wife… and on a woman who does the same” (Abu Dawud 1308).', 'أيقظ أهلك: «رَحِمَ اللَّهُ رَجُلًا قَامَ مِنَ اللَّيْلِ فَصَلَّى وَأَيْقَظَ امْرَأَتَهُ… وَرَحِمَ اللَّهُ امْرَأَةً…» (أبو داود ١٣٠٨).', 'Réveillez votre famille : « Qu’Allah fasse miséricorde à l’homme qui se lève la nuit, prie et réveille sa femme… et à la femme qui fait de même » (Abou Daoud 1308).'),
                    t('Missed it through sleep or illness? He ﷺ would pray twelve rakʿas in the day (Muslim 746).', 'فاتك بنوم أو مرض؟ كان ﷺ يصلي من النهار ثنتي عشرة ركعة (مسلم ٧٤٦).', 'Manqué par sommeil ou maladie ? Il ﷺ priait douze rakʿas dans la journée (Mouslim 746).')
                ] },
                { check: { id: 'tahajjud.night', items: [
                    { text: t('I intended it and slept early', 'نويته ونمت مبكرًا', 'J’en ai eu l’intention et je me suis couché tôt'), tag: 'sunnah' },
                    { text: t('I remembered Allah on waking', 'ذكرت الله عند الاستيقاظ', 'Je me suis rappelé d’Allah au réveil'), tag: 'sunnah' },
                    { text: t('I prayed two rakʿas or more', 'صليت ركعتين أو أكثر', 'J’ai prié deux rakʿas ou plus'), tag: 'sunnah' },
                    { text: t('I made duʿa in the last third', 'دعوت في الثلث الأخير', 'J’ai invoqué au dernier tiers'), tag: 'sunnah' },
                    { text: t('I ended with the Witr', 'ختمت بالوتر', 'J’ai terminé par le Witr'), tag: 'sunnah' }
                ] } },
                { links: [
                    { href: '/qiyam-al-layl/', icon: 'mode_night', label: t('Night prayer', 'قيام الليل', 'La prière de la nuit') },
                    { href: '/ash-shaf-wal-witr/', icon: 'dark_mode', label: t('Shafʿ and Witr', 'الشفع والوتر', 'Chafʿ et Witr') },
                    { href: '/rafiq-an-nawm/', icon: 'bedtime', label: t('Bedtime companion', 'رفيق النوم', 'Compagnon du coucher') },
                    { href: '/al-an/', icon: 'schedule', label: t('Now', 'الآن', 'Maintenant') }
                ] }
            ]
        }
    ]
};

makeGuideApp('tahajjud', DOC, { ar: 'صلاة التهجد', en: 'The Tahajjud prayer', fr: 'La prière du Tahajjoud' }, { saveProgress });
