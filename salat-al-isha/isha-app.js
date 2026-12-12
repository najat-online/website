import { t } from '../lib/guide.js';
import { makePrayerApp, STEP, rakah } from '../lib/prayer-common.js';

// ʿIsha: four rakʿas, the first two aloud, from the end of twilight until the middle of the night (Muslim 612); two
// rakʿas of Sunnah after it (al-Tirmidhi 415), then the witr; what he ﷺ recited in it (Bukhari 767, 705; Muslim 465).
makePrayerApp('isha', { ar: 'صلاة العشاء', en: 'ʿIsha', fr: 'ʿIcha' }, {
    lead: t('The night prayer: “If they knew what is in ʿIsha and Fajr, they would come to them even crawling” (Bukhari 615, Muslim 437).',
        'صلاة العشاء: «ولو يعلمون ما في العتمة والصبح لأتوهما ولو حبواً» (البخاري ٦١٥، مسلم ٤٣٧).',
        'La prière de la nuit : « S’ils savaient ce qu’il y a dans ʿIcha et Fajr, ils y viendraient même en rampant » (Boukhari 615, Mouslim 437).'),
    about: [
        { cards: [
            { icon: 'schedule', title: t('Time', 'الوقت', 'Heure'), text: t('From the disappearance of the red twilight until the middle of the night (Muslim 612); delaying it within that time is better when it is not hard on people (Bukhari 571).', 'من مغيب الشفق الأحمر إلى نصف الليل (مسلم ٦١٢)، وتأخيرها في وقتها أفضل ما لم يشقّ على الناس (البخاري ٥٧١).', 'De la disparition du crépuscule rouge jusqu’au milieu de la nuit (Mouslim 612) ; la retarder dans ce temps est meilleur tant que ce n’est pas pénible pour les gens (Boukhari 571).') },
            { icon: 'filter_4', title: t('Four rakʿas', 'أربع ركعات', 'Quatre rakʿas'), text: t('The first two aloud with a surah, a tashahhud after the second, the last two silent with al-Fatiha alone, then the last tashahhud.', 'الأوليان جهراً مع سورة، وتشهد بعد الثانية، والأخريان سرّاً بالفاتحة وحدها، ثم التشهد الأخير.', 'Les deux premières à voix haute avec une sourate, un tachahhoud après la deuxième, les deux dernières à voix basse avec al-Fatiha seule, puis le dernier tachahhoud.') },
            { icon: 'nights_stay', title: t('Two after, then the witr', 'ركعتان بعدها ثم الوتر', 'Deux après, puis le witr'), text: t('Two rakʿas of Sunnah after it (al-Tirmidhi 415), and the night ends with the witr: “Make the witr the last of your prayer at night” (Bukhari 998).', 'ركعتان بعدها (الترمذي ٤١٥)، ويُختم الليل بالوتر: «اجعلوا آخر صلاتكم بالليل وتراً» (البخاري ٩٩٨).', 'Deux rakʿas de sunna après (at-Tirmidhi 415), et la nuit se clôt par le witr : « Faites du witr la dernière de vos prières la nuit » (Boukhari 998).') }
        ] },
        { hadith: { text: t('“Whoever prays ʿIsha in congregation, it is as if he stood half the night.”', '«مَنْ صَلَّى الْعِشَاءَ فِي جَمَاعَةٍ فَكَأَنَّمَا قَامَ نِصْفَ اللَّيْلِ».', '« Qui prie ʿIcha en assemblée, c’est comme s’il avait veillé la moitié de la nuit. »'), ref: t('Muslim 656 (ʿUthman)', 'مسلم ٦٥٦ (عثمان)', 'Mouslim 656 (ʿOuthman)') } }
    ],
    steps: [STEP.takbir, STEP.opening, rakah(1, { aloud: true }), STEP.ruku, rakah(2, { aloud: true }), STEP.first, rakah(3, { surah: false }), rakah(4, { surah: false }), STEP.last],
    recite: [
        { p: t('Middle-length surahs. He ﷺ told Muʿadh, who had made it long: “Recite al-Shams, al-Aʿla and al-Layl” (Bukhari 705, Muslim 465).',
            'من أوساط السور. وقال ﷺ لمعاذ لما أطال: «اقرأ بالشمس وضحاها، وسبّح اسم ربك الأعلى، والليل إذا يغشى» (البخاري ٧٠٥، مسلم ٤٦٥).',
            'Des sourates de longueur moyenne. Il ﷺ dit à Muʿadh, qui l’avait allongée : « Récite ach-Chams, al-Aʿla et al-Layl » (Boukhari 705, Mouslim 465).') },
        { list: [
            t('Al-Tin (95) (Bukhari 767, al-Baraʾ).', 'التين (٩٥) (البخاري ٧٦٧، البراء).', 'At-Tin (95) (Boukhari 767, al-Baraʾ).'),
            t('Al-Shams (91), al-Aʿla (87), al-Layl (92) (Bukhari 705, Muslim 465).', 'الشمس (٩١)، الأعلى (٨٧)، الليل (٩٢) (البخاري ٧٠٥، مسلم ٤٦٥).', 'Ach-Chams (91), al-Aʿla (87), al-Layl (92) (Boukhari 705, Mouslim 465).')
        ] }
    ],
    links: [{ href: '/ash-shaf-wal-witr/', icon: 'counter_1', label: t('Shafʿ and Witr', 'الشفع والوتر', 'Chafʿ et Witr') }, { href: '/qiyam-al-layl/', icon: 'mode_night', label: t('Night prayer', 'قيام الليل', 'Prière de la nuit') }]
});
