import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Dhu al-Hijja (12), the whole month: the ten days, ʿArafa, Eid and the sacrifice, the days of
// tashriq, and the Farewell Hajj. Hadith numbers checked in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Dhu al-Hijja, the month of Hajj, closes the year. It holds the best days of the year, the day of ʿArafa, the greater Eid and the days of tashriq.',
        'ذو الحجة، شهر الحج، يختم العام. فيه أفضل أيام السنة، ويوم عرفة، والعيد الأكبر، وأيام التشريق.',
        'Dhou al-Hijja, le mois du Hajj, clôt l’année. Il contient les meilleurs jours de l’année, le jour de ʿArafa, la grande fête et les jours de tachriq.'),
    sections: [
        {
            id: 'ten', icon: 'wb_sunny', title: t('The ten days (1–10)', 'العشر (١–١٠)', 'Les dix jours (1–10)'),
            blocks: [
                H('“No deeds are better than deeds done in these days.” They said: “Not even jihad?” He said: “Not even jihad, except a man who goes out risking himself and his wealth and comes back with nothing.”', '«مَا الْعَمَلُ فِي أَيَّامٍ أَفْضَلَ مِنْهَا فِي هَذِهِ». قالوا: ولا الجهاد؟ قال: «وَلَا الْجِهَادُ، إِلَّا رَجُلٌ خَرَجَ يُخَاطِرُ بِنَفْسِهِ وَمَالِهِ فَلَمْ يَرْجِعْ بِشَيْءٍ».', '« Aucune œuvre n’est meilleure que celle faite en ces jours. » Ils dirent : « Pas même le jihad ? » Il dit : « Pas même le jihad, sauf un homme qui part en risquant sa personne et ses biens et ne revient avec rien. »', t('Bukhari 969 (Ibn ʿAbbas)', 'البخاري ٩٦٩ (ابن عباس)', 'Boukhari 969 (Ibn ʿAbbas)')),
                H('“Fasting the day of ʿArafa, I hope from Allah, expiates the year before it and the year after it.”', '«صِيَامُ يَوْمِ عَرَفَةَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ وَالسَّنَةَ الَّتِي بَعْدَهُ».', '« Le jeûne du jour de ʿArafa, j’espère d’Allah qu’il expie l’année d’avant et l’année d’après. »', t('Muslim 1162 (Abu Qatada)', 'مسلم ١١٦٢ (أبو قتادة)', 'Mouslim 1162 (Abou Qatada)')),
                { links: [{ href: '/ashr-dhil-hijja/', icon: 'wb_sunny', label: t('The ten days, day by day', 'عشر ذي الحجة يومًا بيوم', 'Les dix jours, jour par jour') }, { href: '/al-hajj/', icon: 'terrain', label: t('Hajj', 'الحج', 'Le Hajj') }] }
            ]
        },
        {
            id: 'eid', icon: 'celebration', title: t('Eid and the days of tashriq (10–13)', 'العيد وأيام التشريق (١٠–١٣)', 'L’Aïd et les jours de tachriq (10–13)'),
            blocks: [
                H('“The days of tashriq are days of eating and drinking”, and in another narration: “and of remembering Allah.”', '«أَيَّامُ التَّشْرِيقِ أَيَّامُ أَكْلٍ وَشُرْبٍ»، وفي رواية: «وَذِكْرٍ لِلَّهِ».', '« Les jours de tachriq sont des jours où l’on mange et boit », et dans une version : « et où l’on se souvient d’Allah ».', t('Muslim 1141 (Nubaysha al-Hudhali)', 'مسلم ١١٤١ (نبيشة الهذلي)', 'Mouslim 1141 (Noubaycha al-Houdhali)')),
                { list: [
                    t('No fasting on the day of Eid or the three days after it.', 'لا صيام يوم العيد ولا الأيام الثلاثة بعده.', 'Pas de jeûne le jour de l’Aïd ni les trois jours qui le suivent.'),
                    t('The takbir: from the dawn of ʿArafa until the ʿAsr of the 13th, after the prayers and at all times.', 'التكبير: من فجر عرفة إلى عصر الثالث عشر، دبر الصلوات وفي كل وقت.', 'Le takbir : de l’aube de ʿArafa jusqu’au ʿAsr du 13, après les prières et à tout moment.'),
                    t('The sacrifice: after the Eid prayer, until sunset of the 13th.', 'الأضحية: بعد صلاة العيد إلى غروب شمس الثالث عشر.', 'Le sacrifice : après la prière de l’Aïd, jusqu’au coucher du soleil du 13.')
                ] },
                { links: [{ href: '/id-al-adha/', icon: 'celebration', label: t('Eid al-Adha', 'عيد الأضحى', 'L’Aïd al-Adha') }] }
            ]
        },
        {
            id: 'wada', icon: 'campaign', title: t('10 AH: the Farewell Hajj', '١٠هـ: حجة الوداع', '10 H : le Hajj d’adieu'),
            blocks: [
                { p: t('The only Hajj of the Prophet ﷺ, with more than a hundred thousand Companions. On the day of ʿArafa came «الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ» (5:3), and he gave the sermon in which he said: “Your blood and your wealth are sacred to you” (Bukhari 1739).', 'حجة النبي ﷺ الوحيدة، ومعه أكثر من مائة ألف صحابي. ونزل يوم عرفة: ﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ﴾ (المائدة ٣)، وخطب فقال: «إِنَّ دِمَاءَكُمْ وَأَمْوَالَكُمْ حَرَامٌ عَلَيْكُمْ» (البخاري ١٧٣٩).', 'Le seul Hajj du Prophète ﷺ, avec plus de cent mille Compagnons. Le jour de ʿArafa descendit «الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ» (5:3), et il fit le sermon où il dit : « Votre sang et vos biens vous sont sacrés » (Boukhari 1739).') },
                { links: [{ href: '/khutbat-al-wada/', icon: 'campaign', label: t('The Farewell Sermon', 'خطبة الوداع', 'Le sermon d’adieu') }] }
            ]
        },
        {
            id: 'yearend', icon: 'hourglass_bottom', title: t('The end of the year', 'ختام العام', 'La fin de l’année'),
            blocks: [
                { p: t('No special deed or duʿa is established for the last day of the year. But the end of a year is a good moment to take stock of yourself, repent, and resolve on the year to come, which opens with Muharram, “the month of Allah”, whose fasting is the best after Ramadan (Muslim 1163).', 'لم يثبت عمل ولا دعاء خاص بآخر يوم من العام. لكن ختام العام فرصة لمحاسبة النفس والتوبة والعزم للعام المقبل، الذي يبدأ بمحرّم «شهر الله» الذي صيامه أفضل الصيام بعد رمضان (مسلم ١١٦٣).', 'Aucune œuvre ni invocation particulière n’est établie pour le dernier jour de l’année. Mais la fin d’une année est un bon moment pour faire ton bilan, te repentir et prendre tes résolutions pour l’année qui vient, qui s’ouvre sur Mouharram, « le mois d’Allah », dont le jeûne est le meilleur après le Ramadan (Mouslim 1163).') },
                { links: [{ href: '/tazkiyat-an-nafs/', icon: 'nature', label: t('Purifying the soul', 'تزكية النفس', 'Purifier l’âme') }] }
            ]
        },
        everyMonth(12)
    ]
};

makeGuideApp('shahrhijja', DOC, { ar: '١٢ · شهر ذي الحجة', en: '12 · The month of Dhu al-Hijja', fr: '12 · Le mois de Dhou al-Hijja' }, { saveProgress });
