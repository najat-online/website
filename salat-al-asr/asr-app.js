import { t } from '../lib/guide.js';
import { makePrayerApp, STEP, rakah } from '../lib/prayer-common.js';

// ʿAsr: four silent rakʿas, the middle prayer (2:238, Muslim 627), from the shadow equalling a thing until the sun
// yellows (Muslim 612); four rakʿas before it are recommended (Abu Dawud 1271); warning on leaving it (Bukhari 553).
makePrayerApp('asr', { ar: 'صلاة العصر', en: 'ʿAsr', fr: 'ʿAsr' }, {
    lead: t('The middle prayer: “Guard the prayers, and the middle prayer” (2:238); the Prophet ﷺ named it the ʿAsr prayer (Muslim 627).',
        'الصلاة الوسطى: ﴿حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَى﴾ (البقرة: ٢٣٨)، وقد سمّاها النبي ﷺ صلاة العصر (مسلم ٦٢٧).',
        'La prière médiane : « Préservez les prières, et la prière médiane » (2:238) ; le Prophète ﷺ l’a nommée la prière de ʿAsr (Mouslim 627).'),
    about: [
        { cards: [
            { icon: 'schedule', title: t('Time', 'الوقت', 'Heure'), text: t('From when a thing’s shadow equals its length until the sun turns yellow; delaying it until then without need is blamed (Muslim 612, 622).', 'من مصير ظلّ الشيء مثله إلى اصفرار الشمس، ويُذمّ تأخيرها إليه بلا عذر (مسلم ٦١٢، ٦٢٢).', 'Dès que l’ombre d’une chose égale sa longueur, jusqu’à ce que le soleil jaunisse ; la retarder jusque-là sans besoin est blâmé (Mouslim 612, 622).') },
            { icon: 'filter_4', title: t('Four rakʿas, silent', 'أربع ركعات سرّاً', 'Quatre rakʿas, à voix basse'), text: t('Like Dhuhr: a surah in the first two, al-Fatiha alone in the last two, a tashahhud after the second and at the end.', 'كالظهر: سورة في الأوليين، والفاتحة وحدها في الأخريين، وتشهد بعد الثانية وفي آخرها.', 'Comme Dhohr : une sourate dans les deux premières, al-Fatiha seule dans les deux dernières, un tachahhoud après la deuxième et à la fin.') },
            { icon: 'nights_stay', title: t('Four before it', 'أربع قبلها', 'Quatre avant'), text: t('“May Allah have mercy on one who prays four before ʿAsr” (Abu Dawud 1271, al-Tirmidhi 430). No voluntary prayer after it until sunset (Bukhari 586).', '«رحم الله امرأً صلّى قبل العصر أربعاً» (أبو داود ١٢٧١، الترمذي ٤٣٠). ولا صلاة بعدها حتى تغرب الشمس (البخاري ٥٨٦).', '« Qu’Allah fasse miséricorde à qui prie quatre rakʿas avant ʿAsr » (Abou Daoud 1271, at-Tirmidhi 430). Pas de prière surérogatoire après elle jusqu’au coucher du soleil (Boukhari 586).') }
        ] },
        { hadith: { text: t('“Whoever leaves the ʿAsr prayer, his deeds are void.”', '«مَنْ تَرَكَ صَلَاةَ الْعَصْرِ فَقَدْ حَبِطَ عَمَلُهُ».', '« Qui délaisse la prière de ʿAsr, ses œuvres sont réduites à néant. »'), ref: t('Bukhari 553 (Burayda)', 'البخاري ٥٥٣ (بريدة)', 'Boukhari 553 (Bourayda)') } }
    ],
    steps: [STEP.takbir, STEP.opening, rakah(1), STEP.ruku, rakah(2), STEP.first, rakah(3, { surah: false }), rakah(4, { surah: false }), STEP.last],
    recite: [
        { p: t('He ﷺ recited in ʿAsr as in Dhuhr, a little shorter (Muslim 452).', 'كان ﷺ يقرأ في العصر نحو قراءته في الظهر، أخفّ منها (مسلم ٤٥٢).', 'Il ﷺ récitait à ʿAsr comme à Dhohr, un peu plus court (Mouslim 452).') },
        { list: [
            t('Al-Buruj (85) and al-Tariq (86) (Abu Dawud 805, al-Tirmidhi 307).', 'البروج (٨٥) والطارق (٨٦) (أبو داود ٨٠٥، الترمذي ٣٠٧).', 'Al-Bourouj (85) et at-Tariq (86) (Abou Daoud 805, at-Tirmidhi 307).'),
            t('Al-Layl (92) and suras of that length (Muslim 459).', 'الليل (٩٢) ونحوها (مسلم ٤٥٩).', 'Al-Layl (92) et les sourates de cette longueur (Mouslim 459).')
        ] }
    ]
});
