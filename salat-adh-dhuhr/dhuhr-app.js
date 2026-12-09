import { t } from '../lib/guide.js';
import { makePrayerApp, STEP, rakah } from '../lib/prayer-common.js';

// Dhuhr: four silent rakʿas, from the sun's decline until a thing's shadow equals it (Muslim 612); four rakʿas of
// Sunnah before and two after (al-Tirmidhi 415, Muslim 728); the first two rakʿas with a surah (Bukhari 776).
makePrayerApp('dhuhr', { ar: 'صلاة الظهر', en: 'Dhuhr', fr: 'Dhohr' }, {
    lead: t('The noon prayer, the first the Prophet ﷺ was shown by Jibril: four rakʿas when the sun has passed its height.',
        'صلاة الظهر، أول صلاة صلّاها جبريل بالنبي ﷺ: أربع ركعات بعد زوال الشمس.',
        'La prière de midi, la première que Jibril montra au Prophète ﷺ : quatre rakʿas quand le soleil a passé le zénith.'),
    about: [
        { cards: [
            { icon: 'schedule', title: t('Time', 'الوقت', 'Heure'), text: t('From the sun’s decline after noon until the shadow of a thing equals its length (Muslim 612). In great heat it may be delayed a little (Bukhari 536).', 'من زوال الشمس إلى أن يصير ظلّ كل شيء مثله (مسلم ٦١٢)، ويُستحب الإبراد بها في شدة الحر (البخاري ٥٣٦).', 'Du déclin du soleil après midi jusqu’à ce que l’ombre d’une chose égale sa longueur (Mouslim 612). Par forte chaleur, on peut la retarder un peu (Boukhari 536).') },
            { icon: 'filter_4', title: t('Four rakʿas, silent', 'أربع ركعات سرّاً', 'Quatre rakʿas, à voix basse'), text: t('A surah after al-Fatiha in the first two, al-Fatiha alone in the last two; a tashahhud after the second rakʿa and at the end.', 'سورة بعد الفاتحة في الأوليين، والفاتحة وحدها في الأخريين؛ وتشهد بعد الثانية وفي آخرها.', 'Une sourate après al-Fatiha dans les deux premières, al-Fatiha seule dans les deux dernières ; un tachahhoud après la deuxième et à la fin.') },
            { icon: 'nights_stay', title: t('Its Sunnah: four before, two after', 'سنّتها: أربع قبلها وركعتان بعدها', 'Sa sunna : quatre avant, deux après'), text: t('Part of the twelve rakʿas for which a house is built in Paradise (Muslim 728, al-Tirmidhi 415). On Friday the Friday prayer takes its place.', 'من الاثنتي عشرة ركعة التي يُبنى بها بيت في الجنة (مسلم ٧٢٨، الترمذي ٤١٥). ويوم الجمعة تقوم الجمعة مقامها.', 'Parmi les douze rakʿas pour lesquelles une maison est bâtie au Paradis (Mouslim 728, at-Tirmidhi 415). Le vendredi, la prière du vendredi la remplace.') }
        ] },
        { hadith: { text: t('“Whoever keeps to four rakʿas before Dhuhr and four after it, Allah forbids him to the Fire.”', '«مَنْ حَافَظَ عَلَى أَرْبَعِ رَكَعَاتٍ قَبْلَ الظُّهْرِ وَأَرْبَعٍ بَعْدَهَا حَرَّمَهُ اللَّهُ عَلَى النَّارِ».', '« Qui persévère dans quatre rakʿas avant Dhohr et quatre après, Allah l’interdit au Feu. »'), ref: t('Abu Dawud 1269, al-Tirmidhi 428 (Umm Habiba)', 'أبو داود ١٢٦٩، الترمذي ٤٢٨ (أم حبيبة)', 'Abou Daoud 1269, at-Tirmidhi 428 (Oumm Habiba)') } }
    ],
    steps: [STEP.takbir, STEP.opening, rakah(1), STEP.ruku, rakah(2), STEP.first, rakah(3, { surah: false }), rakah(4, { surah: false }), STEP.last],
    recite: [
        { p: t('He ﷺ recited al-Fatiha and a surah in the first two rakʿas of Dhuhr, making the first longer, and al-Fatiha alone in the last two (Bukhari 776).',
            'كان ﷺ يقرأ في الركعتين الأوليين من الظهر بفاتحة الكتاب وسورة، يطوّل في الأولى، وفي الأخريين بفاتحة الكتاب (البخاري ٧٧٦).',
            'Il ﷺ récitait al-Fatiha et une sourate dans les deux premières rakʿas de Dhohr, allongeant la première, et al-Fatiha seule dans les deux dernières (Boukhari 776).') },
        { list: [
            t('Al-Layl (92) (Muslim 459).', 'الليل (٩٢) (مسلم ٤٥٩).', 'Al-Layl (92) (Mouslim 459).'),
            t('Al-Aʿla (87) (Muslim 460).', 'الأعلى (٨٧) (مسلم ٤٦٠).', 'Al-Aʿla (87) (Mouslim 460).'),
            t('Al-Buruj (85) and al-Tariq (86) (Abu Dawud 805, al-Tirmidhi 307).', 'البروج (٨٥) والطارق (٨٦) (أبو داود ٨٠٥، الترمذي ٣٠٧).', 'Al-Bourouj (85) et at-Tariq (86) (Abou Daoud 805, at-Tirmidhi 307).')
        ] }
    ],
    links: [{ href: '/salat-al-jumua/', icon: 'campaign', label: t('The Friday prayer', 'صلاة الجمعة', 'La prière du vendredi') }]
});
