import { t } from '../lib/guide.js';
import { makePrayerApp, STEP, rakah } from '../lib/prayer-common.js';

// Maghrib: three rakʿas, the first two aloud, from sunset until the red twilight is gone (Muslim 612); two rakʿas of
// Sunnah after it (al-Tirmidhi 415); what he ﷺ recited in it (Bukhari 765, 763).
makePrayerApp('maghrib', { ar: 'صلاة المغرب', en: 'Maghrib', fr: 'Maghrib' }, {
    lead: t('The sunset prayer, the witr of the day: three rakʿas as soon as the sun has set.',
        'صلاة المغرب، وتر النهار: ثلاث ركعات بعد غروب الشمس مباشرة.',
        'La prière du coucher du soleil, le witr du jour : trois rakʿas dès que le soleil s’est couché.'),
    about: [
        { cards: [
            { icon: 'schedule', title: t('Time', 'الوقت', 'Heure'), text: t('From sunset until the red twilight disappears (Muslim 612). Pray it early: “My community will remain well as long as they do not delay Maghrib until the stars crowd” (Abu Dawud 418).', 'من غروب الشمس إلى مغيب الشفق الأحمر (مسلم ٦١٢)، وتُعجَّل: «لا تزال أمتي بخير ما لم يؤخّروا المغرب حتى تشتبك النجوم» (أبو داود ٤١٨).', 'Du coucher du soleil jusqu’à la disparition du crépuscule rouge (Mouslim 612). Prie-la tôt : « Ma communauté restera dans le bien tant qu’elle ne retardera pas Maghrib jusqu’à ce que les étoiles se pressent » (Abou Daoud 418).') },
            { icon: 'filter_3', title: t('Three rakʿas', 'ثلاث ركعات', 'Trois rakʿas'), text: t('The first two aloud with a surah, a tashahhud after the second, the third silent with al-Fatiha alone, then the last tashahhud.', 'الأوليان جهراً مع سورة، وتشهد بعد الثانية، والثالثة سرّاً بالفاتحة وحدها، ثم التشهد الأخير.', 'Les deux premières à voix haute avec une sourate, un tachahhoud après la deuxième, la troisième à voix basse avec al-Fatiha seule, puis le dernier tachahhoud.') },
            { icon: 'nights_stay', title: t('Its Sunnah: two after', 'سنّتها: ركعتان بعدها', 'Sa sunna : deux après'), text: t('Two rakʿas after it (al-Tirmidhi 415); and two before it for whoever wishes (Bukhari 1183).', 'ركعتان بعدها (الترمذي ٤١٥)، وركعتان قبلها لمن شاء (البخاري ١١٨٣).', 'Deux rakʿas après (at-Tirmidhi 415) ; et deux avant pour qui le veut (Boukhari 1183).') }
        ] }
    ],
    steps: [STEP.takbir, STEP.opening, rakah(1, { aloud: true }), STEP.ruku, rakah(2, { aloud: true }), STEP.first, rakah(3, { surah: false }), STEP.last],
    recite: [
        { p: t('Mostly short surahs, and at times long ones:', 'غالباً بقصار السور، وأحياناً بطوالها:', 'Le plus souvent de courtes sourates, et parfois de longues :') },
        { list: [
            t('Al-Tur (52) (Bukhari 765, Jubayr ibn Mutʿim).', 'الطور (٥٢) (البخاري ٧٦٥، جبير بن مطعم).', 'At-Tour (52) (Boukhari 765, Joubayr ibn Moutʿim).'),
            t('Al-Mursalat (77) (Bukhari 763, Umm al-Fadl).', 'المرسلات (٧٧) (البخاري ٧٦٣، أم الفضل).', 'Al-Moursalat (77) (Boukhari 763, Oumm al-Fadl).'),
            t('In its Sunnah after: al-Kafirun (109) and al-Ikhlas (112) (al-Tirmidhi 431).', 'وفي سنّتها البعدية: الكافرون (١٠٩) والإخلاص (١١٢) (الترمذي ٤٣١).', 'Dans sa sunna d’après : al-Kafiroun (109) et al-Ikhlas (112) (at-Tirmidhi 431).')
        ] }
    ]
});
