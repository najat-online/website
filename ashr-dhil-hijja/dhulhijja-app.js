import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The first ten days of Dhu al-Hijja: their virtue, what to do in them, the day of Arafah, the day of sacrifice,
// the days of Tashriq, and a list for each day. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const d = new Date();
const TODAY = `dhulhijja.day.${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

const DOC = {
    lead: t('The best days of the year: Allah swore by them, and no deed is dearer to Him than one done in them. Ten days, then the day of Arafah, the Eid and the days of Tashriq.',
        'أفضل أيام السنة: أقسم الله بها، وما من عمل أحبّ إليه من عمل فيها. عشرة أيام، فيها يوم عرفة، ثم العيد وأيام التشريق.',
        'Les meilleurs jours de l’année : Allah a juré par eux, et aucune œuvre ne Lui est plus chère que celle faite en eux. Dix jours, avec le jour de ʿArafa, puis l’Aïd et les jours de Tachriq.'),
    sections: [
        {
            id: 'virtue', icon: 'star', title: t('The best days of the world', 'أفضل أيام الدنيا', 'Les meilleurs jours du monde'),
            blocks: [
                { verse: [89, 1, 2] },
                { p: t('Ibn ʿAbbas, Ibn al-Zubayr and others said the “ten nights” are the first ten of Dhu al-Hijja (Ibn Kathir).', 'قال ابن عباس وابن الزبير وغيرهما: الليالي العشر هي عشر ذي الحجة (تفسير ابن كثير).', 'Ibn ʿAbbas, Ibn az-Zoubayr et d’autres ont dit que les « dix nuits » sont les dix premiers jours de Dhou al-Hijja (Ibn Kathir).') },
                H('“No deeds are better than those done in these days.” They said: “Not even jihad?” He said: “Not even jihad, except a man who goes out risking himself and his wealth and comes back with nothing.”',
                    '«مَا الْعَمَلُ فِي أَيَّامٍ أَفْضَلَ مِنْهَا فِي هَذِهِ» قَالُوا: وَلَا الْجِهَادُ؟ قَالَ: «وَلَا الْجِهَادُ، إِلَّا رَجُلٌ خَرَجَ يُخَاطِرُ بِنَفْسِهِ وَمَالِهِ فَلَمْ يَرْجِعْ بِشَيْءٍ».',
                    '« Aucune œuvre n’est meilleure que celle accomplie en ces jours. » Ils dirent : « Pas même le jihad ? » Il dit : « Pas même le jihad, sauf un homme qui sort en risquant sa personne et ses biens et ne revient avec rien. »',
                    t('Bukhari 969', 'البخاري ٩٦٩', 'Boukhari 969'))
            ]
        },
        {
            id: 'deeds', icon: 'checklist', title: t('What to do in them', 'ماذا أعمل فيها؟', 'Que faire en eux ?'),
            blocks: [
                { steps: [
                    { title: t('Takbir, tahlil and tahmid', 'التكبير والتهليل والتحميد', 'Takbir, tahlil et tahmid'), text: t('Ibn ʿUmar and Abu Hurayra went out to the market in the ten days saying takbir, and people said it with them (Bukhari, in the chapter before 969). Say it aloud at home, in the street and at work: «الله أكبر، الله أكبر، لا إله إلا الله، والله أكبر، الله أكبر ولله الحمد».', 'كان ابن عمر وأبو هريرة يخرجان إلى السوق في أيام العشر يكبّران، ويكبّر الناس بتكبيرهما (البخاري تعليقًا، قبل ٩٦٩). فاجهر به في البيت والطريق والعمل: «الله أكبر، الله أكبر، لا إله إلا الله، والله أكبر، الله أكبر ولله الحمد».', 'Ibn ʿOmar et Abou Hourayra sortaient au marché durant les dix jours en disant le takbir, et les gens le disaient avec eux (Boukhari, dans le chapitre avant 969). Dis-le à voix haute, chez toi, dans la rue et au travail : «الله أكبر، الله أكبر، لا إله إلا الله، والله أكبر، الله أكبر ولله الحمد».') },
                    { title: t('Fasting', 'الصيام', 'Le jeûne'), text: t('Fasting is among the best deeds. Some of the Prophet’s wives ﷺ reported that he fasted the nine days of Dhu al-Hijja (Abu Dawud 2437); at the least, do not miss the day of Arafah.', 'الصيام من أفضل الأعمال، وعن بعض أزواج النبي ﷺ أنه كان يصوم تسع ذي الحجة (أبو داود ٢٤٣٧)، وأقلّه ألّا يفوتك يوم عرفة.', 'Le jeûne est parmi les meilleures œuvres. Certaines épouses du Prophète ﷺ ont rapporté qu’il jeûnait les neuf jours de Dhou al-Hijja (Abou Daoud 2437) ; au moins, ne manque pas le jour de ʿArafa.') },
                    { title: t('The Quran and the night prayer', 'القرآن وقيام الليل', 'Le Coran et la prière de nuit'), text: t('A part each day, and two rakʿas at night before witr.', 'وِرد يومي، وركعتان في الليل قبل الوتر.', 'Une portion chaque jour, et deux rakʿas la nuit avant le witr.') },
                    { title: t('Charity and family ties', 'الصدقة وصلة الرحم', 'L’aumône et les liens de parenté'), text: t('A little each day, so that every one of the ten has its share.', 'ولو قليلًا كل يوم، ليكون لكل يوم من العشر نصيبه.', 'Un peu chaque jour, pour que chacun des dix jours ait sa part.') },
                    { title: t('Repentance', 'التوبة', 'Le repentir'), text: t('Leave a sin for good before the day of Arafah.', 'اترك ذنبًا قبل يوم عرفة، ولا تعد إليه.', 'Quitte un péché pour de bon avant le jour de ʿArafa.') },
                    { title: t('Hajj, for whoever can', 'الحج لمن استطاع', 'Le Hajj, pour qui le peut'), text: t('“An accepted Hajj has no reward but Paradise” (Bukhari 1773).', '«وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلَّا الْجَنَّةُ» (البخاري ١٧٧٣).', '« Le Hajj agréé n’a d’autre récompense que le Paradis » (Boukhari 1773).') }
                ] },
                { tip: t('Whoever means to sacrifice leaves his hair and nails from the first of Dhu al-Hijja until he has sacrificed (Muslim 1977).', 'ومن أراد أن يضحّي فلا يأخذ من شعره ولا أظفاره من أول ذي الحجة حتى يذبح (مسلم ١٩٧٧).', 'Celui qui compte sacrifier ne coupe ni ses cheveux ni ses ongles depuis le 1er Dhou al-Hijja jusqu’à son sacrifice (Mouslim 1977).') }
            ]
        },
        {
            id: 'arafah', icon: 'landscape', title: t('The day of Arafah (9th)', 'يوم عرفة (٩ ذو الحجة)', 'Le jour de ʿArafa (9)'),
            blocks: [
                H('“Fasting the day of Arafah, I hope from Allah, expiates the year before it and the year after it.”',
                    '«صِيَامُ يَوْمِ عَرَفَةَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ وَالسَّنَةَ الَّتِي بَعْدَهُ».',
                    '« Le jeûne du jour de ʿArafa, j’espère d’Allah qu’il expie l’année d’avant et l’année d’après. »',
                    t('Muslim 1162', 'مسلم ١١٦٢', 'Mouslim 1162')),
                H('“There is no day on which Allah frees more servants from the Fire than the day of Arafah; He draws near, then boasts of them before the angels.”',
                    '«مَا مِنْ يَوْمٍ أَكْثَرَ مِنْ أَنْ يُعْتِقَ اللَّهُ فِيهِ عَبْدًا مِنَ النَّارِ مِنْ يَوْمِ عَرَفَةَ، وَإِنَّهُ لَيَدْنُو ثُمَّ يُبَاهِي بِهِمُ الْمَلَائِكَةَ».',
                    '« Il n’est pas de jour où Allah affranchit du Feu plus de serviteurs que le jour de ʿArafa ; Il S’approche, puis Se félicite d’eux devant les anges. »',
                    t('Muslim 1348', 'مسلم ١٣٤٨', 'Mouslim 1348')),
                H('“The best supplication is the supplication of the day of Arafah, and the best thing I and the prophets before me said: there is no god but Allah alone, without partner; His is the dominion and His the praise, and He has power over all things.”',
                    '«خَيْرُ الدُّعَاءِ دُعَاءُ يَوْمِ عَرَفَةَ، وَخَيْرُ مَا قُلْتُ أَنَا وَالنَّبِيُّونَ مِنْ قَبْلِي: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ».',
                    '« La meilleure invocation est celle du jour de ʿArafa, et la meilleure parole que moi et les prophètes avant moi avons dite : il n’y a de divinité qu’Allah, Seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose. »',
                    t('al-Tirmidhi 3585, graded hasan by al-Albani', 'الترمذي ٣٥٨٥، وحسّنه الألباني', 'at-Tirmidhi 3585, jugé hasan par al-Albani')),
                { tip: t('The pilgrim at Arafah does not fast. For everyone else: fast, and keep the hours before sunset for duʿa, for yourself, your parents and the Ummah.', 'الحاج بعرفة لا يصوم. وأما غيره فليصم، وليجعل ما قبل المغرب للدعاء: لنفسه ولوالديه وللأمة.', 'Le pèlerin à ʿArafa ne jeûne pas. Pour tous les autres : jeûne, et garde les heures avant le coucher du soleil pour l’invocation, pour toi, tes parents et la Oumma.') }
            ]
        },
        {
            id: 'nahr', icon: 'celebration', title: t('The day of sacrifice and the days of Tashriq', 'يوم النحر وأيام التشريق', 'Le jour du sacrifice et les jours de Tachriq'),
            blocks: [
                { p: t('The 10th is the day of the Eid prayer and the sacrifice, called in the Sunnah the greatest day of the Hajj; the Prophet ﷺ slaughtered on it (Abu Dawud 1765). The 11th, 12th and 13th are the days of Tashriq.', 'العاشر يوم صلاة العيد والأضحية، وهو يوم الحج الأكبر، ونحر فيه النبي ﷺ (أبو داود ١٧٦٥). والحادي عشر والثاني عشر والثالث عشر أيام التشريق.', 'Le 10 est le jour de la prière de l’Aïd et du sacrifice, appelé dans la Sunna le grand jour du Hajj ; le Prophète ﷺ y a sacrifié (Abou Daoud 1765). Les 11, 12 et 13 sont les jours de Tachriq.') },
                H('“The days of Tashriq are days of eating, drinking and remembering Allah.”',
                    '«أَيَّامُ التَّشْرِيقِ أَيَّامُ أَكْلٍ وَشُرْبٍ وَذِكْرٍ لِلَّهِ».',
                    '« Les jours de Tachriq sont des jours où l’on mange, boit et se rappelle Allah. »',
                    t('Muslim 1141', 'مسلم ١١٤١', 'Mouslim 1141')),
                { list: [
                    t('No fasting on the Eid or the days of Tashriq.', 'لا صيام يوم العيد ولا أيام التشريق.', 'Pas de jeûne le jour de l’Aïd ni les jours de Tachriq.'),
                    t('The takbir after the prayers runs from the dawn of Arafah to the afternoon of the 13th.', 'والتكبير المقيّد بعد الصلوات من فجر يوم عرفة إلى عصر آخر أيام التشريق.', 'Le takbir après les prières va de l’aube de ʿArafa à l’après-midi du 13.'),
                    t('The sacrifice may be made until sunset on the 13th.', 'ويمتد وقت الذبح إلى غروب شمس الثالث عشر.', 'Le sacrifice peut se faire jusqu’au coucher du soleil le 13.')
                ] },
                { links: [
                    { href: '/al-udhiya/', icon: 'pets', label: t('The sacrifice', 'الأضحية', 'Le sacrifice') },
                    { href: '/takbirat-al-id/', icon: 'campaign', label: t('The Eid takbir', 'تكبيرات العيد', 'Le takbir de l’Aïd') },
                    { href: '/id-al-adha/', icon: 'celebration', label: t('Eid al-Adha', 'عيد الأضحى', 'L’Aïd al-Adha') },
                    { href: '/al-hajj/', icon: 'landscape', label: t('The Hajj', 'الحج', 'Le Hajj') }
                ] }
            ]
        },
        {
            id: 'today', icon: 'task_alt', title: t('My day in the ten', 'يومي في العشر', 'Ma journée dans les dix'),
            blocks: [
                { check: { id: TODAY, items: [
                    { text: t('Takbir, morning and evening', 'التكبير صباحًا ومساءً', 'Le takbir, matin et soir') },
                    { text: t('Fasting', 'الصيام', 'Le jeûne') },
                    { text: t('The five prayers on time, with their sunnahs', 'الصلوات الخمس في وقتها مع رواتبها', 'Les cinq prières à l’heure, avec leurs sunnas') },
                    { text: t('My part of the Quran', 'وردي من القرآن', 'Ma portion du Coran') },
                    { text: t('Charity, even a little', 'صدقة ولو قليلة', 'Une aumône, même petite') },
                    { text: t('A visit or a call to family', 'زيارة أو اتصال بالأرحام', 'Une visite ou un appel à la famille') },
                    { text: t('Two rakʿas at night', 'ركعتان من الليل', 'Deux rakʿas la nuit') },
                    { text: t('Duʿa for myself, my parents and the Ummah', 'الدعاء لنفسي ولوالديّ وللأمة', 'Invoquer pour moi, mes parents et la Oumma') }
                ] } }
            ]
        }
    ]
};

makeGuideApp('dhulhijja', DOC, { ar: 'عشر ذي الحجة', en: 'The ten days of Dhu al-Hijja', fr: 'Les dix jours de Dhou al-Hijja' }, { saveProgress });
