import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Dhu al-Qaʿda (11): the first of three sacred months in a row, the month of the Prophet’s ﷺ ʿumras,
// al-Hudaybiyya, and getting ready for Hajj and the sacrifice. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Dhu al-Qaʿda opens three sacred months in a row. Its name comes from qaʿada, “to sit”: the Arabs sat back from war and travel in it. It is the month in which the Prophet ﷺ made his ʿumras.',
        'ذو القعدة أول ثلاثة أشهر حرم متوالية، وسُمّي من القعود لأن العرب كانوا يقعدون فيه عن القتال والترحال. وهو الشهر الذي اعتمر فيه النبي ﷺ عُمَره.',
        'Dhou al-Qaʿda ouvre trois mois sacrés à la suite. Son nom vient de qaʿada, « s’asseoir » : les Arabes s’y abstenaient de guerre et de voyage. C’est le mois où le Prophète ﷺ fit ses ʿoumras.'),
    sections: [
        {
            id: 'sacred', icon: 'shield', title: t('A sacred month', 'شهر حرام', 'Un mois sacré'),
            blocks: [
                H('“The year is twelve months, of which four are sacred: three in a row — Dhu al-Qaʿda, Dhu al-Hijja and Muharram — and Rajab of Mudar, between Jumada and Shaʿban.”', '«السَّنَةُ اثْنَا عَشَرَ شَهْرًا، مِنْهَا أَرْبَعَةٌ حُرُمٌ، ثَلَاثٌ مُتَوَالِيَاتٌ: ذُو الْقَعْدَةِ وَذُو الْحِجَّةِ وَالْمُحَرَّمُ، وَرَجَبُ مُضَرَ الَّذِي بَيْنَ جُمَادَى وَشَعْبَانَ».', '« L’année compte douze mois, dont quatre sacrés : trois à la suite — Dhou al-Qaʿda, Dhou al-Hijja et Mouharram — et Rajab de Moudar, entre Joumada et Chaʿban. »', t('Bukhari 4662 (Abu Bakra)', 'البخاري ٤٦٦٢ (أبو بكرة)', 'Boukhari 4662 (Abou Bakra)')),
                { verse: [9, 36, 36] },
                { tip: t('“So do not wrong yourselves in them”: a sin weighs more in a sacred month, and a good deed is greater.', '﴿فَلَا تَظْلِمُوا فِيهِنَّ أَنفُسَكُمْ﴾: فالمعصية فيها أعظم، والطاعة أعظم أجرًا.', '« N’y soyez pas injustes envers vous-mêmes » : le péché pèse plus lourd dans un mois sacré, et la bonne œuvre est plus grande.') }
            ]
        },
        {
            id: 'umra', icon: 'mosque', title: t('The month of his ʿumras', 'شهر عُمَره ﷺ', 'Le mois de ses ʿoumras'),
            blocks: [
                { p: t('Anas reported that the Prophet ﷺ made four ʿumras, all in Dhu al-Qaʿda except the one with his Hajj: that of al-Hudaybiyya, the one the year after, the one from al-Jiʿrana, and the one with his Hajj (Bukhari 1778).', 'ذكر أنس أن النبي ﷺ اعتمر أربع عُمَر كلها في ذي القعدة إلا التي مع حجته: عمرة الحديبية، وعمرة العام المقبل، وعمرة الجعرانة، والتي مع حجته (البخاري ١٧٧٨).', 'Anas rapporte que le Prophète ﷺ fit quatre ʿoumras, toutes en Dhou al-Qaʿda sauf celle de son Hajj : celle d’al-Houdaybiya, celle de l’année suivante, celle d’al-Jiʿrana, et celle de son Hajj (Boukhari 1778).') },
                { steps: [
                    { title: t('6 AH: al-Hudaybiyya', '٦هـ: صلح الحديبية', '6 H : al-Houdaybiya'), text: t('Prevented from reaching the Kaʿba, the Muslims made a truce that seemed a loss; Allah called it “a clear victory” (48:1).', 'صُدّ المسلمون عن البيت، فعقدوا صلحًا بدا خسارة، وسمّاه الله ﴿فَتْحًا مُّبِينًا﴾ (الفتح ١).', 'Empêchés d’atteindre la Kaʿba, les musulmans conclurent une trêve qui semblait une perte ; Allah l’appela « une victoire éclatante » (48:1).') },
                    { title: t('7 AH: the ʿUmra of fulfilment', '٧هـ: عمرة القضاء', '7 H : la ʿOumra de l’accomplissement'), text: t('The year after, as agreed, they entered Mecca and made ʿumra.', 'وفي العام التالي دخلوا مكة واعتمروا كما اتُّفق.', 'L’année suivante, comme convenu, ils entrèrent à La Mecque et firent la ʿoumra.') }
                ] },
                { links: [{ href: '/al-umra/', icon: 'mosque', label: t('ʿUmra', 'العمرة', 'La ʿOumra') }] }
            ]
        },
        {
            id: 'ready', icon: 'checklist', title: t('Getting ready', 'الاستعداد', 'Se préparer'),
            blocks: [
                { list: [
                    t('If you go on Hajj: learn its rites now, settle your debts and rights, and write your will.', 'إن كنت حاجًّا: تعلّم المناسك الآن، وأدِّ الديون والحقوق، واكتب وصيتك.', 'Si tu pars au Hajj : apprends ses rites maintenant, règle tes dettes et tes droits, et écris ton testament.'),
                    t('If you will offer a sacrifice: plan it now; from the start of Dhu al-Hijja you leave your hair and nails.', 'إن كنت ستضحي: رتّب لها الآن، فمن دخول ذي الحجة تمسك عن شعرك وأظفارك.', 'Si tu offres un sacrifice : prévois-le maintenant ; dès le début de Dhou al-Hijja tu laisses tes cheveux et tes ongles.'),
                    t('Plan the ten days of Dhu al-Hijja: fasting, dhikr, charity, and the day of ʿArafa.', 'خطّط للعشر من ذي الحجة: الصيام والذكر والصدقة ويوم عرفة.', 'Prépare les dix jours de Dhou al-Hijja : jeûne, dhikr, aumône, et le jour de ʿArafa.')
                ] },
                { links: [{ href: '/al-hajj/', icon: 'terrain', label: t('Hajj', 'الحج', 'Le Hajj') }, { href: '/ashr-dhil-hijja/', icon: 'wb_sunny', label: t('The ten days of Dhu al-Hijja', 'عشر ذي الحجة', 'Les dix jours de Dhou al-Hijja') }] }
            ]
        },
        everyMonth(11)
    ]
};

makeGuideApp('dhulqada', DOC, { ar: '١١ · شهر ذي القعدة', en: '11 · The month of Dhu al-Qaʿda', fr: '11 · Le mois de Dhou al-Qaʿda' }, { saveProgress });
