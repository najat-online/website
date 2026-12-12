import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Sunnah prayers around the five (al-rawatib): the twelve, the two of Fajr, the others before and after,
// and the views of the schools. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const P = (en, ar, fr, ten, tar, tfr) => ({ title: t(en, ar, fr), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('Around each obligatory prayer, a few voluntary rakʿas before or after: they make up what was missing in the obligatory one, and twelve of them a day build a house in Paradise.',
        'حول كل فريضة ركعات نافلة قبلها أو بعدها: تجبر ما نقص منها، واثنتا عشرة منها في اليوم تبني بيتًا في الجنة.',
        'Autour de chaque prière prescrite, quelques rakʿas surérogatoires avant ou après : elles comblent ce qui manquait, et douze par jour bâtissent une maison au Paradis.'),
    sections: [
        {
            id: 'twelve', icon: 'home', title: t('The twelve', 'الاثنتا عشرة', 'Les douze'),
            blocks: [
                H('“Whoever prays twelve rakʿas in a day and a night, a house is built for him in Paradise: four before Dhuhr and two after it, two after Maghrib, two after ʿIsha, and two before Fajr.”',
                    '«مَنْ صَلَّى فِي يَوْمٍ وَلَيْلَةٍ ثِنْتَيْ عَشْرَةَ رَكْعَةً بُنِيَ لَهُ بَيْتٌ فِي الْجَنَّةِ: أَرْبَعًا قَبْلَ الظُّهْرِ، وَرَكْعَتَيْنِ بَعْدَهَا، وَرَكْعَتَيْنِ بَعْدَ الْمَغْرِبِ، وَرَكْعَتَيْنِ بَعْدَ الْعِشَاءِ، وَرَكْعَتَيْنِ قَبْلَ صَلَاةِ الْفَجْرِ».',
                    '« Celui qui prie douze rakʿas en un jour et une nuit, une maison lui est bâtie au Paradis : quatre avant Dhohr et deux après, deux après Maghrib, deux après ʿIcha, et deux avant Fajr. »',
                    t('al-Tirmidhi 415, Muslim 728 (Umm Habiba)', 'الترمذي ٤١٥، مسلم ٧٢٨ (أم حبيبة)', 'at-Tirmidhi 415, Mouslim 728 (Oumm Habiba)')),
                { steps: [
                    P('Fajr', 'الفجر', 'Fajr', '2 before.', 'ركعتان قبلها.', '2 avant.'),
                    P('Dhuhr', 'الظهر', 'Dhohr', '4 before (two by two) and 2 after. Ibn ʿUmar remembered 2 before (Bukhari 1180); ʿAʾisha: he never left the four before Dhuhr (Bukhari 1182).', 'أربع قبلها (مثنى مثنى) وركعتان بعدها. وحفظ ابن عمر ركعتين قبلها (البخاري ١١٨٠)، وقالت عائشة: كان لا يدع أربعًا قبل الظهر (البخاري ١١٨٢).', '4 avant (deux par deux) et 2 après. Ibn ʿOumar se souvenait de 2 avant (Boukhari 1180) ; ʿAʾicha : il ne laissait jamais les quatre avant Dhohr (Boukhari 1182).'),
                    P('ʿAsr', 'العصر', 'ʿAsr', 'None fixed; 4 before are recommended: “May Allah have mercy on one who prays four before ʿAsr” (Abu Dawud 1271). Nothing after it.', 'لا راتبة؛ ويُستحب أربع قبلها: «رَحِمَ اللَّهُ امْرَأً صَلَّى قَبْلَ الْعَصْرِ أَرْبَعًا» (أبو داود ١٢٧١). ولا صلاة بعدها.', 'Aucune fixe ; 4 avant sont recommandées : « Qu’Allah fasse miséricorde à qui prie quatre avant ʿAsr » (Abou Daoud 1271). Rien après.'),
                    P('Maghrib', 'المغرب', 'Maghrib', '2 after. Two before are allowed: “Pray before Maghrib — for whoever wishes” (Bukhari 1183).', 'ركعتان بعدها. وتجوز ركعتان قبلها: «صَلُّوا قَبْلَ صَلَاةِ الْمَغْرِبِ… لِمَنْ شَاءَ» (البخاري ١١٨٣).', '2 après. Deux avant sont permises : « Priez avant Maghrib — pour qui le veut » (Boukhari 1183).'),
                    P('ʿIsha', 'العشاء', 'ʿIcha', '2 after, then the night prayer and the Witr.', 'ركعتان بعدها، ثم قيام الليل والوتر.', '2 après, puis la prière de nuit et le Witr.')
                ] }
            ]
        },
        {
            id: 'fajr', icon: 'wb_twilight', title: t('The two rakʿas of Fajr', 'ركعتا الفجر', 'Les deux rakʿas du Fajr'),
            blocks: [
                H('“The two rakʿas of Fajr are better than this world and all it contains.”',
                    '«رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا».',
                    '« Les deux rakʿas du Fajr valent mieux que ce bas monde et tout ce qu’il contient. »',
                    t('Muslim 725 (ʿAʾisha)', 'مسلم ٧٢٥ (عائشة)', 'Mouslim 725 (ʿAʾicha)')),
                { list: [
                    t('ʿAʾisha: there was no voluntary prayer he kept more carefully than the two rakʿas of Fajr (Bukhari 1163). He prayed them even when travelling.', 'قالت عائشة: لم يكن النبي ﷺ على شيء من النوافل أشد تعاهدًا منه على ركعتي الفجر (البخاري ١١٦٣)، وكان يصليهما في السفر.', 'ʿAʾicha : il ne veillait sur aucune prière surérogatoire plus que sur les deux rakʿas du Fajr (Boukhari 1163). Il les priait même en voyage.'),
                    t('Light: al-Kafirun in the first and al-Ikhlas in the second (Muslim 726).', 'خفيفتان: يقرأ فيهما «قل يا أيها الكافرون» و«قل هو الله أحد» (مسلم ٧٢٦).', 'Légères : al-Kafiroun dans la première et al-Ikhlas dans la seconde (Mouslim 726).'),
                    t('After them he would lie down on his right side until the call to prayer (Bukhari 1160).', 'وكان يضطجع بعدهما على شقه الأيمن حتى يؤذَّن (البخاري ١١٦٠).', 'Après elles, il s’allongeait sur le côté droit jusqu’à l’appel (Boukhari 1160).'),
                    t('Missed? Pray them after Fajr or after sunrise. For the Malikis they are a raghiba, between the Sunnah and the voluntary.', 'وإن فاتتا صلاهما بعد الفجر أو بعد طلوع الشمس. وهما عند المالكية رغيبة، بين السنة والنافلة.', 'Manquées ? Priez-les après Fajr ou après le lever du soleil. Pour les malikites, c’est une raghiba, entre la Sunna et le surérogatoire.')
                ] }
            ]
        },
        {
            id: 'how', icon: 'checklist', title: t('How and where', 'كيف وأين', 'Comment et où'),
            blocks: [
                { list: [
                    t('Two by two, each with its intention; the ones before are prayed after the adhan, the ones after once the obligatory prayer is done.', 'مثنى مثنى، كلٌّ بنيته؛ القبلية بعد الأذان، والبعدية بعد الفريضة.', 'Deux par deux, chacune avec son intention ; celles d’avant après l’adhan, celles d’après une fois la prescrite accomplie.'),
                    t('At home is best for them, so the house is not a grave; in the mosque is also good.', 'وفي البيت أفضل، لئلا تكون البيوت قبورًا، وفي المسجد حسن أيضًا.', 'Chez soi est mieux, pour que la maison ne soit pas une tombe ; à la mosquée c’est bien aussi.'),
                    t('A traveller leaves the rawatib except the two of Fajr and the Witr.', 'المسافر يترك الرواتب إلا ركعتي الفجر والوتر.', 'Le voyageur laisse les rawatib sauf les deux du Fajr et le Witr.'),
                    t('The Hanafis hold 4 after the Friday prayer, and 4 before ʿIsha recommended; the Malikis do not fix their number, encouraging voluntary prayer around them.', 'وعند الحنفية أربع بعد الجمعة، وتُستحب أربع قبل العشاء؛ والمالكية لا يحددون عددًا، ويرغّبون في التنفل حولها.', 'Les hanafites retiennent 4 après la prière du vendredi et recommandent 4 avant ʿIcha ; les malikites n’en fixent pas le nombre, encourageant le surérogatoire autour.')
                ] },
                { check: { id: 'rawatib.today', items: [
                    { text: t('2 before Fajr', 'ركعتان قبل الفجر', '2 avant Fajr'), tag: 'sunnah' },
                    { text: t('4 before Dhuhr', 'أربع قبل الظهر', '4 avant Dhohr'), tag: 'sunnah' },
                    { text: t('2 after Dhuhr', 'ركعتان بعد الظهر', '2 après Dhohr'), tag: 'sunnah' },
                    { text: t('2 after Maghrib', 'ركعتان بعد المغرب', '2 après Maghrib'), tag: 'sunnah' },
                    { text: t('2 after ʿIsha', 'ركعتان بعد العشاء', '2 après ʿIcha'), tag: 'sunnah' },
                    { text: t('Shafʿ and Witr', 'الشفع والوتر', 'Chafʿ et Witr'), tag: 'sunnah' }
                ] } },
                { links: [
                    { href: '/ash-shaf-wal-witr/', icon: 'counter_1', label: t('Shafʿ and Witr', 'الشفع والوتر', 'Chafʿ et Witr') },
                    { href: '/salat-ad-duha/', icon: 'sunny', label: t('The Duha prayer', 'صلاة الضحى', 'La prière du Douha') },
                    { href: '/qiyam-al-layl/', icon: 'mode_night', label: t('Night prayer', 'قيام الليل', 'La prière de la nuit') },
                    { href: '/as-salat-imad-ad-din/', icon: 'looks_5', label: t('The prayer, pillar of the religion', 'الصلاة عماد الدين', 'La prière, pilier de la religion') }
                ] }
            ]
        }
    ]
};

makeGuideApp('rawatib', DOC, { ar: 'السنن الرواتب', en: 'The Sunnah prayers', fr: 'Les prières surérogatoires' }, { saveProgress });
