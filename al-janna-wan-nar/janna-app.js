import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Paradise and the Fire: what the Quran and the Sunnah describe of each, the road to each, and the end of death.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Two abodes, forever. Allah described them so that hearts long for one and flee the other: hope and fear, the two wings of the believer.',
        'داران إلى الأبد. وصفهما الله لتشتاق القلوب إلى إحداهما وتفرّ من الأخرى: الرجاء والخوف جناحا المؤمن.',
        'Deux demeures, pour toujours. Allah les a décrites pour que les cœurs aspirent à l’une et fuient l’autre : l’espoir et la crainte, les deux ailes du croyant.'),
    sections: [
        {
            id: 'janna', icon: 'park', title: t('Paradise', 'الجنة', 'Le Paradis'),
            blocks: [
                { verse: [32, 17, 17] },
                H('Allah said: “I have prepared for My righteous servants what no eye has seen, no ear has heard, and has never occurred to a human heart.”',
                    'قال الله تعالى: «أَعْدَدْتُ لِعِبَادِيَ الصَّالِحِينَ مَا لَا عَيْنٌ رَأَتْ، وَلَا أُذُنٌ سَمِعَتْ، وَلَا خَطَرَ عَلَى قَلْبِ بَشَرٍ».',
                    'Allah a dit : « J’ai préparé pour Mes serviteurs vertueux ce qu’aucun œil n’a vu, aucune oreille n’a entendu, et qui n’est jamais venu à l’esprit d’un humain. »',
                    t('Bukhari 3244', 'البخاري ٣٢٤٤', 'Boukhari 3244')),
                { list: [
                    t('A hundred levels, between each two the distance of heaven and earth: “When you ask Allah, ask for al-Firdaws” (Bukhari 2790).', 'مائة درجة، ما بين كل درجتين كما بين السماء والأرض: «فَإِذَا سَأَلْتُمُ اللَّهَ فَاسْأَلُوهُ الْفِرْدَوْسَ» (البخاري ٢٧٩٠).', 'Cent degrés, entre chacun la distance du ciel et de la terre : « Quand vous demandez à Allah, demandez-Lui al-Firdaws » (Boukhari 2790).'),
                    t('The first group to enter will be like the full moon (Bukhari 3254).', 'أول زمرة تدخلها على صورة القمر ليلة البدر (البخاري ٣٢٥٤).', 'Le premier groupe à y entrer sera comme la pleine lune (Boukhari 3254).'),
                    t('A single dip in it makes the most miserable of people forget every hardship (Muslim 2807).', 'وغمسة واحدة فيها تُنسي أبأس الناس كل بؤس (مسلم ٢٨٠٧).', 'Une seule immersion fait oublier au plus malheureux toute misère (Mouslim 2807).'),
                    t('And the greatest bliss: seeing Allah, when the veil is lifted (Muslim 181; 75:22–23).', 'وأعظم النعيم: رؤية الله حين يُكشف الحجاب (مسلم ١٨١؛ القيامة: ٢٢–٢٣).', 'Et la plus grande félicité : voir Allah, quand le voile est levé (Mouslim 181 ; 75:22–23).')
                ] }
            ]
        },
        {
            id: 'nar', icon: 'local_fire_department', title: t('The Fire', 'النار', 'Le Feu'),
            blocks: [
                { verse: [66, 6, 6] },
                H('“Your fire is one part of seventy parts of the fire of Hell.”',
                    '«نَارُكُمْ جُزْءٌ مِنْ سَبْعِينَ جُزْءًا مِنْ نَارِ جَهَنَّمَ».',
                    '« Votre feu est une part sur soixante-dix du feu de l’Enfer. »',
                    t('Bukhari 3265', 'البخاري ٣٢٦٥', 'Boukhari 3265')),
                H('“The one punished least among the people of the Fire on the Day of Resurrection is a man under the soles of whose feet an ember is placed, from which his brain boils.”',
                    '«إِنَّ أَهْوَنَ أَهْلِ النَّارِ عَذَابًا يَوْمَ الْقِيَامَةِ لَرَجُلٌ تُوضَعُ فِي أَخْمَصِ قَدَمَيْهِ جَمْرَةٌ يَغْلِي مِنْهَا دِمَاغُهُ».',
                    '« Le moins châtié des gens du Feu au Jour de la Résurrection est un homme sous la plante des pieds duquel on place une braise dont son cerveau bout. »',
                    t('Bukhari 6561', 'البخاري ٦٥٦١', 'Boukhari 6561')),
                { p: t('A single dip in the Fire makes the most comfortable of people forget every ease (Muslim 2807).', 'وغمسة واحدة في النار تُنسي أنعم الناس كل نعيم (مسلم ٢٨٠٧).', 'Une seule immersion dans le Feu fait oublier au plus comblé toute aisance (Mouslim 2807).') }
            ]
        },
        {
            id: 'road', icon: 'alt_route', title: t('The road to each', 'الطريق إلى كل منهما', 'Le chemin vers chacune'),
            blocks: [
                H('“Paradise is surrounded by hardships, and the Fire is surrounded by desires.”',
                    '«حُفَّتِ الْجَنَّةُ بِالْمَكَارِهِ، وَحُفَّتِ النَّارُ بِالشَّهَوَاتِ».',
                    '« Le Paradis est entouré de choses pénibles, et le Feu de désirs. »',
                    t('Muslim 2822', 'مسلم ٢٨٢٢', 'Mouslim 2822')),
                { p: t('“Whoever asks Allah for Paradise three times, Paradise says: O Allah, admit him into Paradise. And whoever seeks refuge from the Fire three times, the Fire says: O Allah, protect him from the Fire” (al-Tirmidhi 2572, graded sahih).', '«مَنْ سَأَلَ اللَّهَ الْجَنَّةَ ثَلَاثَ مَرَّاتٍ قَالَتِ الْجَنَّةُ: اللَّهُمَّ أَدْخِلْهُ الْجَنَّةَ، وَمَنِ اسْتَجَارَ مِنَ النَّارِ ثَلَاثَ مَرَّاتٍ قَالَتِ النَّارُ: اللَّهُمَّ أَجِرْهُ مِنَ النَّارِ» (الترمذي ٢٥٧٢، وصححه).', '« Celui qui demande le Paradis à Allah trois fois, le Paradis dit : Ô Allah, fais-le entrer au Paradis. Et celui qui cherche refuge contre le Feu trois fois, le Feu dit : Ô Allah, protège-le du Feu » (at-Tirmidhi 2572, jugé authentique).') },
                { check: { id: 'janna.ask', items: [
                    { text: t('«اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ» ×3', '«اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ» ×٣', '«اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ» ×3') },
                    { text: t('«اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ» ×3', '«اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ» ×٣', '«اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ» ×3') }
                ] } }
            ]
        },
        {
            id: 'forever', icon: 'all_inclusive', title: t('Forever', 'خلود بلا موت', 'Pour toujours'),
            blocks: [
                H('Death is brought in the form of a ram and slaughtered between Paradise and the Fire, and it is said: “People of Paradise, eternity without death; people of the Fire, eternity without death.”',
                    'يؤتى بالموت كهيئة كبش فيُذبح بين الجنة والنار، ثم يقال: «يَا أَهْلَ الْجَنَّةِ خُلُودٌ لَا مَوْتَ، وَيَا أَهْلَ النَّارِ خُلُودٌ لَا مَوْتَ».',
                    'La mort est amenée sous la forme d’un bélier et égorgée entre le Paradis et le Feu, et l’on dit : « Gens du Paradis, éternité sans mort ; gens du Feu, éternité sans mort. »',
                    t('Bukhari 6548', 'البخاري ٦٥٤٨', 'Boukhari 6548')),
                { links: [
                    { href: '/yawm-al-qiyama/', icon: 'gavel', label: t('The Day of Resurrection', 'يوم القيامة', 'Le Jour de la Résurrection') },
                    { href: '/al-qabr-wal-barzakh/', icon: 'hourglass_empty', label: t('The grave and the Barzakh', 'القبر والبرزخ', 'La tombe et le Barzakh') }
                ] }
            ]
        }
    ]
};

makeGuideApp('janna', DOC, { ar: 'الجنة والنار', en: 'Paradise and the Fire', fr: 'Le Paradis et le Feu' }, { saveProgress });
