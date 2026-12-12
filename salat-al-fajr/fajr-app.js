import { t } from '../lib/guide.js';
import { makePrayerApp, STEP, rakah } from '../lib/prayer-common.js';

// Fajr: two rakʿas aloud, from true dawn to sunrise, two rakʿas of Sunnah before it (Muslim 725), what the Prophet ﷺ
// recited in it (Bukhari 771, Muslim 457, 456; on Friday Bukhari 891), then the shared duʿas (lib/prayer-common.js).
makePrayerApp('fajr', { ar: 'صلاة الفجر', en: 'Fajr', fr: 'Fajr' }, {
    lead: t('The dawn prayer, witnessed by the angels: “and the Quran of dawn — the Quran of dawn is ever witnessed” (17:78).',
        'صلاة الصبح المشهودة: ﴿وَقُرْآنَ الْفَجْرِ إِنَّ قُرْآنَ الْفَجْرِ كَانَ مَشْهُودًا﴾ (الإسراء: ٧٨).',
        'La prière de l’aube, à laquelle assistent les anges : « et la récitation de l’aube, car la récitation de l’aube a des témoins » (17:78).'),
    about: [
        { cards: [
            { icon: 'schedule', title: t('Time', 'الوقت', 'Heure'), text: t('From true dawn, the light spreading across the horizon, until sunrise (Muslim 612).', 'من طلوع الفجر الصادق المنتشر في الأفق إلى طلوع الشمس (مسلم ٦١٢).', 'De l’aube véritable, la lumière qui s’étend sur l’horizon, jusqu’au lever du soleil (Mouslim 612).') },
            { icon: 'filter_2', title: t('Two rakʿas, aloud', 'ركعتان جهراً', 'Deux rakʿas, à voix haute'), text: t('Both rakʿas recited aloud, with one tashahhud at the end.', 'يُجهر بالقراءة في الركعتين، وفيها تشهد واحد في آخرها.', 'Les deux rakʿas récitées à voix haute, avec un seul tachahhoud à la fin.') },
            { icon: 'wb_twilight', title: t('Its Sunnah: two before', 'سنّتها: ركعتان قبلها', 'Sa sunna : deux avant'), text: t('“The two rakʿas of dawn are better than this world and all it holds” (Muslim 725). Light and short, never left, even when travelling.', '«ركعتا الفجر خير من الدنيا وما فيها» (مسلم ٧٢٥). خفيفتان، لا تُتركان ولا في السفر.', '« Les deux rakʿas de l’aube valent mieux que ce monde et ce qu’il contient » (Mouslim 725). Légères, jamais délaissées, même en voyage.') }
        ] },
        { hadith: { text: t('“Whoever prays the dawn prayer is under the protection of Allah.”', '«مَنْ صَلَّى الصُّبْحَ فَهُوَ فِي ذِمَّةِ اللَّهِ».', '« Qui prie la prière de l’aube est sous la protection d’Allah. »'), ref: t('Muslim 657 (Jundub)', 'مسلم ٦٥٧ (جندب)', 'Mouslim 657 (Joundoub)') } },
        { hadith: { text: t('“Whoever prays the two cool prayers (Fajr and ʿAsr) will enter Paradise.”', '«مَنْ صَلَّى الْبَرْدَيْنِ دَخَلَ الْجَنَّةَ».', '« Qui prie les deux prières fraîches (Fajr et ʿAsr) entrera au Paradis. »'), ref: t('Bukhari 574 (Abu Musa)', 'البخاري ٥٧٤ (أبو موسى)', 'Boukhari 574 (Abou Moussa)') } }
    ],
    steps: [STEP.takbir, STEP.opening, rakah(1, { aloud: true }), STEP.ruku, rakah(2, { aloud: true }), STEP.last],
    recite: [
        { p: t('The Prophet ﷺ made the recitation of Fajr long: he would recite between sixty and a hundred verses (Bukhari 771, Muslim 461).',
            'كان النبي ﷺ يطيل القراءة في الفجر، فيقرأ ما بين الستين إلى المائة آية (البخاري ٧٧١، مسلم ٤٦١).',
            'Le Prophète ﷺ allongeait la récitation de Fajr : il récitait entre soixante et cent versets (Boukhari 771, Mouslim 461).') },
        { list: [
            t('Surah Qaf (50) (Muslim 457).', 'سورة ق (٥٠) (مسلم ٤٥٧).', 'Sourate Qaf (50) (Mouslim 457).'),
            t('Surah al-Takwir (81) (Muslim 456).', 'سورة التكوير (٨١) (مسلم ٤٥٦).', 'Sourate at-Takwir (81) (Mouslim 456).'),
            t('On Friday: al-Sajda (32) in the first rakʿa and al-Insan (76) in the second (Bukhari 891, Muslim 880).', 'يوم الجمعة: السجدة (٣٢) في الأولى، والإنسان (٧٦) في الثانية (البخاري ٨٩١، مسلم ٨٨٠).', 'Le vendredi : as-Sajda (32) à la première rakʿa et al-Insan (76) à la seconde (Boukhari 891, Mouslim 880).'),
            t('In its Sunnah: al-Kafirun (109) and al-Ikhlas (112) (Muslim 726).', 'وفي سنّتها: الكافرون (١٠٩) والإخلاص (١١٢) (مسلم ٧٢٦).', 'Dans sa sunna : al-Kafiroun (109) et al-Ikhlas (112) (Mouslim 726).')
        ] },
        { tip: t('Recite what you know well: a shorter surah recited with presence is better than a long one rushed.', 'اقرأ ما تحسنه: سورة قصيرة بحضور قلب خير من طويلة على عجل.', 'Récite ce que tu connais bien : une courte sourate récitée avec présence vaut mieux qu’une longue précipitée.') }
    ],
    links: [{ href: '/dua-al-qunut/', icon: 'front_hand', label: t('Dua al-Qunoot', 'دعاء القنوت', 'Douʿa al-Qounout') }]
});
