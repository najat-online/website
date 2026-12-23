import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Rabiʿ al-Awwal (3): the month of the Prophet’s ﷺ birth, his arrival in Medina and his death;
// how the Sunnah marks the birth (fasting Monday), and the scholars’ views on the mawlid. Hadith numbers checked
// in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Rabiʿ al-Awwal, “the first spring”, holds three great events of the Prophet’s ﷺ life: his birth, his arrival in Medina, and his death, all on a Monday.',
        'ربيع الأول شهر فيه ثلاثة أحداث عظيمة من حياة النبي ﷺ: مولده، وقدومه المدينة، ووفاته، وكلها يوم الاثنين.',
        'Rabiʿ al-Awwal, « le premier printemps », réunit trois grands événements de la vie du Prophète ﷺ : sa naissance, son arrivée à Médine, et sa mort, tous un lundi.'),
    sections: [
        {
            id: 'birth', icon: 'auto_awesome', title: t('His birth', 'مولده ﷺ', 'Sa naissance'),
            blocks: [
                { p: t('He ﷺ was born in Mecca in the Year of the Elephant (around 570), on a Monday of Rabiʿ al-Awwal. The day of the month is not certain: the 12th is the best known, and the 9th and other dates were also given by historians.',
                    'وُلد ﷺ في مكة عام الفيل (نحو ٥٧٠م) يوم الاثنين من ربيع الأول. واليوم من الشهر غير مقطوع به: فالثاني عشر أشهرها، وذكر المؤرخون التاسع وغيره.',
                    'Il ﷺ naquit à La Mecque l’Année de l’Éléphant (vers 570), un lundi de Rabiʿ al-Awwal. Le jour du mois n’est pas certain : le 12 est le plus connu, et le 9 et d’autres dates ont aussi été donnés par les historiens.') },
                H('He ﷺ was asked about fasting on Monday and said: “That is the day I was born, and the day I was sent (or revelation came to me).”', 'سُئل ﷺ عن صوم يوم الاثنين فقال: «ذَاكَ يَوْمٌ وُلِدْتُ فِيهِ، وَيَوْمٌ بُعِثْتُ أَوْ أُنْزِلَ عَلَيَّ فِيهِ».', 'On l’interrogea ﷺ sur le jeûne du lundi et il dit : « C’est le jour où je suis né, et le jour où j’ai été envoyé (ou la révélation m’est venue). »', t('Muslim 1162 (Abu Qatada)', 'مسلم ١١٦٢ (أبو قتادة)', 'Mouslim 1162 (Abou Qatada)')),
                { tip: t('So the Sunnah way to mark his birth is weekly, not yearly: fasting every Monday, with gratitude.', 'فالسنة في شكر مولده أسبوعية لا سنوية: صوم كل اثنين شكرًا لله.', 'La façon sunnite de marquer sa naissance est donc hebdomadaire, non annuelle : jeûner chaque lundi, avec gratitude.') }
            ]
        },
        {
            id: 'hijra', icon: 'route', title: t('His arrival in Medina', 'قدومه المدينة', 'Son arrivée à Médine'),
            blocks: [
                { p: t('After the Hijra he reached Quba on a Monday in Rabiʿ al-Awwal of the year 1 (Bukhari 3906), then entered Medina, where the people came out rejoicing.', 'وصل ﷺ بعد الهجرة إلى قباء يوم الاثنين من ربيع الأول من السنة الأولى (البخاري ٣٩٠٦)، ثم دخل المدينة وخرج أهلها فرحين.', 'Après l’Hégire, il atteignit Qouba un lundi de Rabiʿ al-Awwal de l’an 1 (Boukhari 3906), puis entra à Médine, dont les habitants sortirent en se réjouissant.') },
                { links: [{ href: '/al-hijra/', icon: 'route', label: t('The Hijra, step by step', 'الهجرة النبوية', 'L’Hégire, pas à pas') }] }
            ]
        },
        {
            id: 'death', icon: 'hourglass_bottom', title: t('His death', 'وفاته ﷺ', 'Sa mort'),
            blocks: [
                { p: t('He ﷺ died in Medina on a Monday of Rabiʿ al-Awwal, 11 AH, aged sixty-three, in the house of ʿAʾisha. Abu Bakr asked her on which day he had died; she said: “Monday” (Bukhari 1387).', 'توفي ﷺ في المدينة يوم الاثنين من ربيع الأول سنة ١١هـ، وله ثلاث وستون سنة، في بيت عائشة. وسأل أبو بكر عائشة: في أي يوم توفي؟ قالت: يوم الاثنين (البخاري ١٣٨٧).', 'Il ﷺ mourut à Médine un lundi de Rabiʿ al-Awwal, en 11 H, à soixante-trois ans, dans la maison de ʿAʾicha. Abou Bakr lui demanda quel jour il était mort ; elle dit : « Lundi » (Boukhari 1387).') },
                { p: t('Abu Bakr stood and said: “Whoever worshipped Muhammad, Muhammad has died; whoever worships Allah, Allah is Living and does not die,” and recited «وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ» (3:144).', 'فقام أبو بكر فقال: «من كان يعبد محمدًا فإن محمدًا قد مات، ومن كان يعبد الله فإن الله حي لا يموت»، وتلا: ﴿وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ﴾ (آل عمران ١٤٤).', 'Abou Bakr se leva et dit : « Quiconque adorait Muhammad, Muhammad est mort ; quiconque adore Allah, Allah est Vivant et ne meurt pas », et récita «وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ» (3:144).') }
            ]
        },
        {
            id: 'mawlid', icon: 'balance', title: t('The mawlid', 'المولد', 'Le mawlid'),
            blocks: [
                { p: t('The Companions, who loved him most, did not hold a yearly celebration of his birth; it began centuries later. Many scholars therefore count it among the innovations, especially with what is forbidden in it. Others accepted gatherings to read his Seerah, praise him and feed people, as long as nothing contrary to the Sharia is added. All agree on what is better than any day: loving him by following him all year.',
                    'لم يحتفل الصحابة — وهم أشد الناس حبًّا له — بمولده احتفالًا سنويًّا، وإنما حدث ذلك بعد قرون. فعدّه كثير من العلماء من البدع، ولا سيما ما يقترن به من منكرات. وأجاز آخرون مجالس قراءة السيرة والثناء عليه وإطعام الطعام ما لم يُضف إليها ما يخالف الشرع. واتفقوا على ما هو خير من أي يوم: محبته باتباعه طوال العام.',
                    'Les Compagnons, qui l’aimaient le plus, ne célébraient pas sa naissance chaque année ; cela commença des siècles plus tard. Beaucoup de savants le comptent donc parmi les innovations, surtout avec ce qui s’y mêle d’interdit. D’autres ont accepté des réunions pour lire sa Sira, faire son éloge et nourrir les gens, tant qu’on n’y ajoute rien de contraire à la Charia. Tous s’accordent sur ce qui vaut mieux que n’importe quel jour : l’aimer en le suivant toute l’année.') },
                { list: [
                    t('Fast on Mondays, as he did.', 'صُم يوم الاثنين كما صام.', 'Jeûne le lundi, comme lui.'),
                    t('Read a part of his Seerah with your family.', 'اقرأ جزءًا من سيرته مع أهلك.', 'Lis une partie de sa Sira avec ta famille.'),
                    t('Send many salawat on him, and revive one of his Sunnahs.', 'أكثر من الصلاة عليه، وأحيِ سنة من سننه.', 'Multiplie les salawat sur lui, et fais revivre l’une de ses Sunnas.')
                ] },
                { links: [{ href: '/mahabbat-an-nabi/', icon: 'favorite_border', label: t('Love of the Prophet ﷺ', 'محبة النبي ﷺ', 'L’amour du Prophète ﷺ') }, { href: '/as-sira-an-nabawiyya/', icon: 'history', label: t('The Seerah', 'السيرة النبوية', 'La Sira') }, { href: '/as-sunna-wal-bida/', icon: 'route', label: t('Following the Sunnah', 'اتباع السنة', 'Suivre la Sunna') }] }
            ]
        },
        everyMonth(3)
    ]
};

makeGuideApp('rabi1', DOC, { ar: '٠٣ · شهر ربيع الأول', en: '03 · The month of Rabiʿ al-Awwal', fr: '03 · Le mois de Rabiʿ al-Awwal' }, { saveProgress });
