import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Ties of kinship (صلة الرحم): who the kin are, the command and the warning (4:1, 47:22–23; Muslim 2556), the reward
// (Bukhari 5986), its forms, the true joiner (Bukhari 5991), the relative who harms (Muslim 2558), the non-Muslim
// relative (Bukhari 2620), charity to kin (al-Tirmidhi 658), and a daily checklist kept on the device.
const DOC = {
    lead: t('“Whoever would love his provision to be widened and his life to be lengthened, let him keep his ties of kinship” (Bukhari 5986, Muslim 2557).',
        '«مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ» (البخاري ٥٩٨٦، مسلم ٢٥٥٧).',
        '« Que celui qui aimerait que sa subsistance soit élargie et sa vie prolongée entretienne ses liens de parenté » (Boukhari 5986, Mouslim 2557).'),
    sections: [
        {
            id: 'who', icon: 'diversity_3', title: t('Who are the kin?', 'من هم الأرحام؟', 'Qui sont les proches ?'),
            blocks: [
                { p: t('The arham are your relatives by blood, on your father’s side and your mother’s: parents and grandparents, children and grandchildren, brothers and sisters and their children, uncles and aunts on both sides and their children. The closer the tie, the greater the right.',
                    'الأرحام هم قرابتك من النسب من جهة الأب والأم: الآباء والأجداد، والأولاد وأولادهم، والإخوة والأخوات وأولادهم، والأعمام والعمّات والأخوال والخالات وأولادهم. وكلما قربت القرابة عظم الحق.',
                    'Les arham sont tes proches par le sang, du côté du père et de la mère : parents et grands-parents, enfants et petits-enfants, frères et sœurs et leurs enfants, oncles et tantes des deux côtés et leurs enfants. Plus le lien est proche, plus le droit est grand.') },
                { verse: [4, 1] }
            ]
        },
        {
            id: 'warning', icon: 'warning', title: t('Its weight', 'منزلتها والتحذير من قطعها', 'Son poids'),
            blocks: [
                { hadith: { text: t('“The one who cuts ties of kinship will not enter Paradise.”', '«لَا يَدْخُلُ الْجَنَّةَ قَاطِعٌ».', '« Celui qui rompt les liens de parenté n’entrera pas au Paradis. »'), ref: t('Muslim 2556 (Jubayr ibn Mutʿim)', 'مسلم ٢٥٥٦ (جبير بن مطعم)', 'Mouslim 2556 (Joubayr ibn Moutʿim)') } },
                { verse: [47, 22, 23] }
            ]
        },
        {
            id: 'forms', icon: 'category', title: t('Its forms', 'صورها', 'Ses formes'),
            blocks: [
                { cards: [
                    { icon: 'home', title: t('Visiting', 'الزيارة', 'La visite'), text: t('Above all parents, then the nearest; on Eid, in illness, in joy and in grief.', 'ولا سيما الوالدين ثم الأقرب فالأقرب، في العيد والمرض والفرح والحزن.', 'Surtout les parents, puis les plus proches ; à l’Aïd, dans la maladie, la joie et le deuil.') },
                    { icon: 'call', title: t('A call or a message', 'الاتصال والرسالة', 'Un appel ou un message'), text: t('For those far away: a voice, a few words, a greeting carried by someone.', 'لمن بعُد: صوتك، أو كلمات، أو سلام تحمّله غيرك.', 'Pour ceux qui sont loin : une voix, quelques mots, un salut transmis.') },
                    { icon: 'redeem', title: t('Gifts and money', 'الهدية والنفقة', 'Les cadeaux et l’argent'), text: t('“Charity to the poor is charity; to a relative it is two: charity and joining ties” (al-Tirmidhi 658).', '«الصدقة على المسكين صدقة، وهي على ذي الرحم ثنتان: صدقة وصلة» (الترمذي ٦٥٨).', '« L’aumône au pauvre est une aumône ; au proche elle en vaut deux : aumône et lien » (at-Tirmidhi 658).') },
                    { icon: 'handshake', title: t('Help and reconciliation', 'العون والإصلاح', 'L’aide et la réconciliation'), text: t('Standing by them in need, and mending what broke between relatives.', 'الوقوف معهم في الحاجة، وإصلاح ما فسد بين الأقارب.', 'Les soutenir dans le besoin, et réparer ce qui s’est brisé entre proches.') },
                    { icon: 'volunteer_activism', title: t('Duʿa', 'الدعاء', 'L’invocation'), text: t('For the living and the dead among them, in your prostration.', 'لأحيائهم وأمواتهم، في سجودك.', 'Pour les vivants et les morts d’entre eux, dans ta prosternation.') },
                    { icon: 'sentiment_satisfied', title: t('A good word and a smile', 'الكلمة الطيبة والبشاشة', 'Une bonne parole et un sourire'), text: t('Asking after them, remembering their news, forgiving their slips.', 'السؤال عنهم، وتذكّر أخبارهم، والعفو عن زلّاتهم.', 'Prendre de leurs nouvelles, se souvenir de ce qui les concerne, pardonner leurs écarts.') }
                ] }
            ]
        },
        {
            id: 'hard', icon: 'heart_broken', title: t('When they cut you off', 'إذا قطعوك', 'Quand ils rompent avec toi'),
            blocks: [
                { hadith: { text: t('“The one who joins ties is not the one who returns the favour; the one who joins is the one who, when his ties are cut, joins them.”', '«لَيْسَ الْوَاصِلُ بِالْمُكَافِئِ، وَلَكِنِ الْوَاصِلُ الَّذِي إِذَا قُطِعَتْ رَحِمُهُ وَصَلَهَا».', '« Celui qui entretient les liens n’est pas celui qui rend la pareille ; c’est celui qui, quand on rompt avec lui, les renoue. »'), ref: t('Bukhari 5991 (ʿAbdullah ibn ʿAmr)', 'البخاري ٥٩٩١ (عبد الله بن عمرو)', 'Boukhari 5991 (ʿAbdoullah ibn ʿAmr)') } },
                { p: t('A man said: “I have relatives I keep ties with and they cut me; I am good to them and they harm me.” He ﷺ said: “If you are as you say, it is as if you fed them hot ashes, and you will not be without a helper from Allah against them as long as you remain so” (Muslim 2558). And a non-Muslim relative is joined too: Asmaʾ was told, “Yes, keep ties with your mother” (Bukhari 2620).',
                    'قال رجل: إن لي قرابة أصلهم ويقطعونني، وأحسن إليهم ويسيئون إليّ، فقال ﷺ: «لئن كنت كما قلت فكأنما تُسفّهم الملّ، ولا يزال معك من الله ظهير عليهم ما دمت على ذلك» (مسلم ٢٥٥٨). ويوصل القريب غير المسلم: قيل لأسماء: «نعم، صِلي أمك» (البخاري ٢٦٢٠).',
                    'Un homme dit : « J’ai des proches avec qui j’entretiens les liens et ils rompent, je leur fais du bien et ils me font du mal. » Il ﷺ dit : « Si tu es tel que tu le dis, c’est comme si tu leur faisais avaler de la cendre brûlante, et tu ne manqueras pas d’un soutien d’Allah contre eux tant que tu resteras ainsi » (Mouslim 2558). Et le proche non musulman aussi : on dit à Asmaʾ : « Oui, entretiens le lien avec ta mère » (Boukhari 2620).') }
            ]
        },
        {
            id: 'daily', icon: 'checklist', title: t('In daily life', 'في حياتك اليومية', 'Au quotidien'),
            blocks: [
                { check: { id: 'silat.daily', items: [
                    { text: t('Call or visit my parents today', 'اتصل بوالديّ أو أزورهما اليوم', 'Appeler ou visiter mes parents aujourd’hui') },
                    { text: t('Send a message to a relative I have not spoken to for a while', 'أرسل رسالة إلى قريب لم أكلمه منذ مدة', 'Envoyer un message à un proche à qui je n’ai pas parlé depuis longtemps') },
                    { text: t('Ask after a sick or elderly relative', 'أسأل عن قريب مريض أو كبير', 'Prendre des nouvelles d’un proche malade ou âgé') },
                    { text: t('Make duʿa for my relatives, living and dead', 'أدعو لأقاربي الأحياء والأموات', 'Invoquer pour mes proches, vivants et morts') },
                    { text: t('Give something, even small, to a relative in need', 'أعطي قريباً محتاجاً ولو شيئاً يسيراً', 'Donner quelque chose, même peu, à un proche dans le besoin') },
                    { text: t('Take the first step with one who cut me off', 'أبادر بالصلة من قطعني', 'Faire le premier pas vers celui qui a rompu avec moi'), note: t('Bukhari 5991', 'البخاري ٥٩٩١', 'Boukhari 5991') }
                ] } },
                { links: [{ href: '/islah-dhat-al-bayn/', icon: 'handshake', label: t('Making peace', 'إصلاح ذات البين', 'Faire la paix') }, { href: '/birr-al-walidayn/', icon: 'elderly', label: t('Kindness to parents', 'بر الوالدين', 'La bonté envers les parents') }, { href: '/iyadat-al-marid/', icon: 'local_florist', label: t('Visiting the sick', 'عيادة المريض', 'Visiter le malade') }] }
            ]
        }
    ]
};

makeGuideApp('silat', DOC, { ar: 'صلة الرحم', en: 'Ties of kinship', fr: 'Les liens de parenté' }, { saveProgress });
