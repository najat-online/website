import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Eid al-Adha (عيد الأضحى): the ten days, ʿArafa, the day of sacrifice and the days of Tashriq, with a
// checklist. The sacrifice, the takbir, the prayer and Hajj have their own apps, linked here.
const DOC = {
    lead: t('The best days of the year, the day of ʿArafa, and the greatest day: the day of sacrifice. Prepare from the first of Dhu al-Hijja.',
        'أفضل أيام السنة، ويوم عرفة، وأعظم الأيام: يوم النحر. استعدّ من أول ذي الحجة.',
        'Les meilleurs jours de l’année, le jour de ʿArafa, et le plus grand des jours : le jour du sacrifice. Préparez-vous dès le premier Dhou al-Hijja.'),
    sections: [
        {
            id: 'ten', icon: 'event', title: t('The ten days of Dhu al-Hijja', 'العشر من ذي الحجة', 'Les dix jours de Dhou al-Hijja'),
            blocks: [
                { hadith: { text: t('“No good deeds are done on any days better than on these.” They said: “Not even jihad?” He said: “Not even jihad, except a man who went out risking himself and his wealth and came back with nothing.”', '«مَا الْعَمَلُ فِي أَيَّامٍ أَفْضَلَ مِنْهَا فِي هَذِهِ». قالوا: ولا الجهاد؟ قال: «وَلَا الْجِهَادُ، إِلَّا رَجُلٌ خَرَجَ يُخَاطِرُ بِنَفْسِهِ وَمَالِهِ فَلَمْ يَرْجِعْ بِشَيْءٍ».', '« Aucune œuvre n’est meilleure qu’en ces jours-ci. » Ils dirent : « Pas même le jihad ? » Il dit : « Pas même le jihad, sauf un homme parti risquer sa vie et ses biens et qui n’en est rien revenu. »'), ref: t('Bukhari 969 (Ibn ʿAbbas)', 'البخاري ٩٦٩ (ابن عباس)', 'Boukhari 969 (Ibn ʿAbbas)') } },
                { list: [
                    t('Whoever will sacrifice leaves his hair and nails from the first night until he has sacrificed (Muslim 1977).', 'من أراد أن يضحّي أمسك عن شعره وأظفاره من أول ليلة حتى يضحّي (مسلم ١٩٧٧).', 'Celui qui va sacrifier ne coupe ni cheveux ni ongles dès la première nuit jusqu’au sacrifice (Mouslim 1977).'),
                    t('Say the takbir freely, in the markets and at home: Ibn ʿUmar and Abu Hurayra went out to the market saying it (Bukhari, chapter on the days of Tashriq).', 'كبّر تكبيراً مطلقاً في الأسواق والبيوت، فقد كان ابن عمر وأبو هريرة يخرجان إلى السوق يكبّران (البخاري، باب فضل العمل في أيام التشريق).', 'Dites le takbir librement, au marché et à la maison : Ibn ʿOumar et Abou Hourayra sortaient au marché en le disant (Boukhari, chapitre des jours de Tachriq).'),
                    t('Fast, give charity, read the Quran and do every good deed you can.', 'صُم وتصدّق واقرأ القرآن وأكثر من كل خير.', 'Jeûnez, faites l’aumône, lisez le Coran et multipliez tout le bien possible.')] }
            ]
        },
        {
            id: 'arafa', icon: 'landscape', title: t('The day of ʿArafa (9th)', 'يوم عرفة (التاسع)', 'Le jour de ʿArafa (9)'),
            blocks: [
                { hadith: { text: t('“Fasting the day of ʿArafa, I hope from Allah, expiates the year before it and the year after it.”', '«صِيَامُ يَوْمِ عَرَفَةَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ وَالسَّنَةَ الَّتِي بَعْدَهُ».', '« Le jeûne du jour de ʿArafa, j’espère d’Allah qu’il expie l’année d’avant et l’année d’après. »'), ref: t('Muslim 1162 (Abu Qatada)', 'مسلم ١١٦٢ (أبو قتادة)', 'Mouslim 1162 (Abou Qatada)') } },
                { p: t('“The best duʿa is the duʿa of the day of ʿArafa, and the best that I and the prophets before me said: «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ»” (al-Tirmidhi 3585). From its Fajr, the takbir after each prayer begins, until ʿAsr of the 13th.', '«خَيْرُ الدُّعَاءِ دُعَاءُ يَوْمِ عَرَفَةَ، وَخَيْرُ مَا قُلْتُ أَنَا وَالنَّبِيُّونَ مِنْ قَبْلِي: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ» (الترمذي ٣٥٨٥). ومن فجره يبدأ التكبير المقيّد بعد الصلوات إلى عصر الثالث عشر.', '« La meilleure invocation est celle du jour de ʿArafa, et le meilleur de ce que moi et les prophètes avant moi avons dit : «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ» » (at-Tirmidhi 3585). Dès son Fajr commence le takbir après chaque prière, jusqu’au ʿAsr du 13.') }
            ]
        },
        {
            id: 'nahr', icon: 'celebration', title: t('The day of sacrifice (10th)', 'يوم النحر (العاشر)', 'Le jour du sacrifice (10)'),
            blocks: [
                { steps: [
                    { title: t('Ghusl, perfume and best clothes', 'الغسل والطيب وأحسن الثياب', 'Ghousl, parfum et beaux habits'), text: t('As for Eid al-Fitr.', 'كما في عيد الفطر.', 'Comme pour l’Aïd al-Fitr.') },
                    { title: t('Do not eat before the prayer', 'لا تأكل قبل الصلاة', 'Ne mangez pas avant la prière'), text: t('He ﷺ did not eat on the day of al-Adha until he returned, and ate from his sacrifice (al-Tirmidhi 542).', 'كان ﷺ لا يطعم يوم الأضحى حتى يرجع فيأكل من أضحيته (الترمذي ٥٤٢).', 'Il ﷺ ne mangeait pas le jour d’al-Adha avant de revenir, et mangeait de son sacrifice (at-Tirmidhi 542).') },
                    { title: t('The Eid prayer, with the takbir on the way', 'صلاة العيد والتكبير في الطريق', 'La prière, avec le takbir en chemin'), text: t('Then return by another way (Bukhari 986).', 'ثم ارجع من طريق آخر (البخاري ٩٨٦).', 'Puis rentrez par un autre chemin (Boukhari 986).') },
                    { title: t('Sacrifice after the prayer', 'اذبح بعد الصلاة', 'Sacrifiez après la prière'), text: t('“Whoever slaughters before the prayer has only slaughtered for himself” (Bukhari 5546). He ﷺ sacrificed two rams with his own hand, saying «بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ» (Bukhari 5565, Muslim 1966).', '«مَنْ ذَبَحَ قَبْلَ الصَّلَاةِ فَإِنَّمَا ذَبَحَ لِنَفْسِهِ» (البخاري ٥٥٤٦). وضحّى ﷺ بكبشين ذبحهما بيده وقال: «بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ» (البخاري ٥٥٦٥، مسلم ١٩٦٦).', '« Celui qui égorge avant la prière n’a égorgé que pour lui-même » (Boukhari 5546). Il ﷺ sacrifia deux béliers de sa main en disant «بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ» (Boukhari 5565, Mouslim 1966).') },
                    { title: t('Eat, give and share', 'كُل وأهدِ وتصدّق', 'Mangez, offrez et partagez'), text: t('“Eat, feed others and store” (Bukhari 5569): many divide it in thirds, for the family, gifts and the poor.', '«كُلُوا وَأَطْعِمُوا وَادَّخِرُوا» (البخاري ٥٥٦٩)، ويقسمها كثيرون أثلاثاً: للأهل والهدية والفقراء.', '« Mangez, nourrissez et gardez » (Boukhari 5569) : beaucoup la partagent en trois, pour la famille, les cadeaux et les pauvres.') }] }
            ]
        },
        {
            id: 'tashriq', icon: 'restaurant', title: t('The days of Tashriq (11th–13th)', 'أيام التشريق (١١–١٣)', 'Les jours de Tachriq (11–13)'),
            blocks: [
                { hadith: { text: t('“The days of Tashriq are days of eating, drinking and remembering Allah.”', '«أَيَّامُ التَّشْرِيقِ أَيَّامُ أَكْلٍ وَشُرْبٍ وَذِكْرٍ لِلَّهِ».', '« Les jours de Tachriq sont des jours où l’on mange, boit et se souvient d’Allah. »'), ref: t('Muslim 1141 (Nubaysha)', 'مسلم ١١٤١ (نبيشة)', 'Mouslim 1141 (Noubaycha)') } },
                { p: t('No fasting on them (except for a pilgrim without a sacrifice); the sacrifice may still be made until sunset on the 13th for most scholars (the Maliki and Hanafi schools: until the 12th).', 'لا يُصام فيها إلا لحاجّ لم يجد الهدي، ويمتد وقت الذبح إلى غروب الثالث عشر عند كثير من العلماء (وعند المالكية والحنفية إلى الثاني عشر).', 'On n’y jeûne pas (sauf le pèlerin sans sacrifice) ; le sacrifice reste possible jusqu’au coucher du soleil du 13 pour beaucoup de savants (malikites et hanafites : jusqu’au 12).') }
            ]
        },
        {
            id: 'check', icon: 'task_alt', title: t('My Eid al-Adha', 'عيد أضحاي', 'Mon Aïd al-Adha'),
            blocks: [
                { check: { id: 'days', items: [
                    { text: t('Hair and nails left from the 1st', 'أمسكت عن شعري وأظفاري من الأول', 'Cheveux et ongles laissés dès le 1er') },
                    { text: t('Takbir through the ten days', 'كبّرت في الأيام العشر', 'Takbir pendant les dix jours'), tag: 'sunnah' },
                    { text: t('Fasted the day of ʿArafa', 'صمت يوم عرفة', 'Jeûné le jour de ʿArafa'), tag: 'sunnah' },
                    { text: t('Nothing eaten before the prayer', 'لم آكل قبل الصلاة', 'Rien mangé avant la prière'), tag: 'sunnah' },
                    { text: t('The Eid prayer and sermon', 'صلاة العيد والخطبة', 'La prière et le sermon de l’Aïd') },
                    { text: t('The sacrifice, after the prayer', 'الأضحية بعد الصلاة', 'Le sacrifice, après la prière') },
                    { text: t('Shared the meat with the poor', 'تصدّقت من اللحم', 'Partagé la viande avec les pauvres') }] } },
                { links: [
                    { href: '/al-udhiya/', icon: 'pets', label: t('The sacrifice', 'الأضحية', 'Le sacrifice') },
                    { href: '/takbirat-al-id/', icon: 'celebration', label: t('Eid takbir', 'تكبيرات العيد', 'Le takbir de l’Aïd') },
                    { href: '/salat-al-idayn/', icon: 'diversity_2', label: t('The Eid prayer', 'صلاة العيد', 'La prière de l’Aïd') },
                    { href: '/al-hajj/', icon: 'landscape', label: t('Hajj', 'الحج', 'Le Hajj') }] }
            ]
        }
    ]
};

makeGuideApp('adha', DOC, { ar: 'عيد الأضحى', en: 'Eid al-Adha', fr: 'L’Aïd al-Adha' }, { saveProgress });
