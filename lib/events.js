import { html, css } from './lit.js';
import { I18nElement, pick } from './i18n.js';
import { base, icon } from './ui.js';
import { hijri, formatHijri, CAL, DAY, utcDay, monthLength } from './hijri.js';
import { richText, loadSurahs, verseStyles } from './verse-links.js';
import { shareContent } from './share.js';
import { saveIcs } from './event-ics.js';

/**
 * <bb-events>: Islamic events and reminders — the fasting sunnahs, the virtuous days, the Eids and the seasons —
 * with what each is for, what to do (tips) and its source. Two tabs: what falls in the next seven days, and every reminder.
 * Dates follow the Umm al-Qura calendar of the browser (as the Calendar and Voluntary fasting apps).
 * `compact`: only the next seven days, for the home page.
 */
const t = (en, ar, fr) => ({ en, ar, fr });

export const EVENTS = [
    {
        id: 'white', group: 'fasting', icon: 'brightness_5', color: '#c79a3a',
        name: t('White days', 'الأيام البيض', 'Jours blancs'),
        text: t('Three days each month — fasting them equals fasting a lifetime.',
            'ثلاثة أيام من كل شهر، وصيامها كصيام الدهر.',
            'Trois jours chaque mois : les jeûner équivaut à jeûner toute la vie.'),
        ref: t('Bukhari 1979; Nasaʾi 2420', 'البخاري ١٩٧٩؛ النسائي ٢٤٢٠', 'Boukhari 1979 ; Nasaï 2420'),
        tips: [
            t('Make the intention the night before; a voluntary fast may also be intended in the morning before eating.', 'انوِ من الليل، ويجوز في النفل أن تنوي ضحى ما لم تأكل.', 'Formule l’intention la veille ; pour un jeûne surérogatoire, on peut aussi la formuler le matin avant d’avoir mangé.'),
            t('If you cannot fast these three, any three days of the month are good.', 'إن لم تتيسر هذه الثلاثة فثلاثة أيام من أي الشهر خير.', 'Si ces trois jours ne sont pas possibles, trois jours quelconques du mois sont bien.')
        ],
        on: (h) => h.d >= 13 && h.d <= 15 && !(h.m === 12 && h.d === 13)
    },
    {
        id: 'monthu', group: 'fasting', icon: 'event_repeat', color: '#2f8a5f',
        name: t('Monday and Thursday', 'الاثنين والخميس', 'Lundi et jeudi'),
        text: t('Two days when deeds are presented to Allah.',
            'يومان تُعرض فيهما الأعمال على الله.',
            'Deux jours où les actes sont présentés à Allah.'),
        ref: t('Tirmidhi 747; Muslim 1162', 'الترمذي ٧٤٧؛ مسلم ١١٦٢', 'Tirmidhi 747 ; Mouslim 1162'),
        tips: [
            t('“I love that my deeds be presented while I am fasting.” Start with one of the two days if both are hard.', '«فأحب أن يُعرض عملي وأنا صائم». ابدأ بأحدهما إن شقّ عليك الاثنان.', '« J’aime que mes actes soient présentés alors que je jeûne. » Commence par l’un des deux si les deux sont difficiles.'),
            t('Monday is also the day the Prophet ﷺ was born and received revelation (Muslim 1162).', 'والاثنين يوم وُلد فيه النبي ﷺ وأُنزل عليه فيه (مسلم ١١٦٢).', 'Le lundi est aussi le jour où le Prophète ﷺ est né et a reçu la révélation (Mouslim 1162).')
        ],
        on: (h, dow) => (dow === 1 || dow === 4) && h.m !== 9 && !(h.m === 10 && h.d === 1) && !(h.m === 12 && h.d >= 10 && h.d <= 13)
    },
    {
        id: 'shawwal', group: 'fasting', icon: 'filter_6', color: '#3c8a6e',
        name: t('Six days of Shawwal', 'ست من شوال', 'Six jours de Chawwal'),
        text: t('Fasted after Ramadan, they are like fasting the whole year.',
            'من صام رمضان ثم أتبعه ستاً من شوال كان كصيام الدهر.',
            'Jeûnés après le Ramadan, ils sont comme le jeûne de toute l’année.'),
        ref: t('Muslim 1164', 'مسلم ١١٦٤', 'Mouslim 1164'),
        tips: [
            t('Not on the day of Eid. They may be in a row or spread over the month.', 'لا تصم يوم العيد، ولك أن تتابعها أو تفرّقها في الشهر.', 'Pas le jour de l’Aïd. On peut les enchaîner ou les répartir dans le mois.'),
            t('Whoever owes days of Ramadan makes them up first, in the view of many scholars.', 'ومن عليه قضاء من رمضان فليقضِه أولًا عند كثير من العلماء.', 'Qui doit des jours du Ramadan les rattrape d’abord, selon beaucoup de savants.')
        ],
        on: h => h.m === 10 && h.d >= 2
    },
    {
        id: 'ashura', group: 'virtuous', icon: 'water', color: '#2c8fab',
        name: t('Ashura (10 Muharram)', 'عاشوراء (١٠ محرم)', 'Achoura (10 Mouharram)'),
        text: t('Its fast expiates the sins of the past year. Fast the 9th with it.',
            'صيامه يكفّر السنة التي قبله، ويُصام التاسع معه.',
            'Son jeûne expie les péchés de l’année passée. On jeûne aussi le 9.'),
        ref: t('Muslim 1162, 1134', 'مسلم ١١٦٢، ١١٣٤', 'Mouslim 1162, 1134'),
        tips: [
            t('Fast the 9th and the 10th, to differ from the People of the Book; the 10th alone is still rewarded.', 'صم التاسع والعاشر مخالفةً لأهل الكتاب، ويُؤجر من صام العاشر وحده.', 'Jeûne le 9 et le 10, pour te distinguer des Gens du Livre ; le 10 seul reste récompensé.'),
            t('It is a day of thanks: Allah saved Musa on it (Bukhari 2004). No mourning or special gathering is from the Sunnah.', 'يوم شكر نجّى الله فيه موسى (البخاري ٢٠٠٤)، وليس من السنة فيه مأتم ولا اجتماع مخصوص.', 'C’est un jour de gratitude : Allah y sauva Moussa (Boukhari 2004). Ni deuil ni rassemblement particulier ne viennent de la Sunna.')
        ],
        on: h => h.m === 1 && (h.d === 9 || h.d === 10)
    },
    {
        id: 'arafah', group: 'virtuous', icon: 'landscape', color: '#8a6b3f',
        name: t('Day of Arafah', 'يوم عرفة', 'Jour d’Arafat'),
        text: t('For non-pilgrims: its fast expiates two years, past and coming.',
            'لغير الحاج: صيامه يكفّر السنة الماضية والباقية.',
            'Pour qui n’est pas en pèlerinage : son jeûne expie deux années, la passée et la suivante.'),
        ref: t('Muslim 1162', 'مسلم ١١٦٢', 'Mouslim 1162'),
        tips: [
            t('“The best supplication is the supplication of the Day of Arafah” (Tirmidhi 3585): spend the afternoon until sunset in duʿa.', '«خير الدعاء دعاء يوم عرفة» (الترمذي ٣٥٨٥): اجعل عصره إلى المغرب للدعاء.', '« La meilleure invocation est celle du jour d’Arafat » (Tirmidhi 3585) : consacre l’après-midi jusqu’au coucher du soleil à l’invocation.'),
            t('Say often: lā ilāha illā-llāh waḥdahu lā sharīka lah…', 'وأكثر من: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.', 'Répète souvent : lā ilāha illā-llāh waḥdahu lā charīka lah…'),
            t('From its dawn, the takbir after each prayer until the ʿAsr of the 13th.', 'ومن فجره يبدأ التكبير المقيّد بعد الصلوات إلى عصر آخر أيام التشريق.', 'Dès son aube, le takbir après chaque prière, jusqu’au ʿAsr du 13.')
        ],
        on: h => h.m === 12 && h.d === 9
    },
    {
        id: 'dhulhijjah', group: 'virtuous', icon: 'star', color: '#b8892d',
        name: t('First ten days of Dhu al-Hijjah', 'العشر الأوائل من ذي الحجة', 'Les dix premiers jours de Dhou al-Hijja'),
        text: t('The year’s most beloved days to Allah for good deeds.',
            'أحبّ أيام السنة إلى الله للعمل الصالح.',
            'Les jours de l’année où les bonnes actions sont les plus aimées d’Allah.'),
        ref: t('Bukhari 969; Tirmidhi 757', 'البخاري ٩٦٩؛ الترمذي ٧٥٧', 'Boukhari 969 ; Tirmidhi 757'),
        tips: [
            t('Say the takbir, tahlil and tahmid often, at home, in the market and on the road.', 'أكثر من التكبير والتهليل والتحميد في البيت والسوق والطريق.', 'Dis souvent le takbir, le tahlil et le tahmid, chez toi, au marché et sur la route.'),
            t('Whoever will offer a sacrifice leaves his hair and nails from the 1st until he sacrifices (Muslim 1977).', 'من أراد أن يضحّي فلا يأخذ من شعره ولا من أظفاره من أول الشهر حتى يضحّي (مسلم ١٩٧٧).', 'Qui va sacrifier ne coupe ni cheveux ni ongles du 1er jusqu’à son sacrifice (Mouslim 1977).'),
            t('Fast what you can of the first nine days, above all Arafah; give charity; keep family ties.', 'صم ما تيسّر من التسع وآكدها عرفة، وتصدّق، وصِل رحمك.', 'Jeûne ce que tu peux des neuf premiers jours, surtout Arafat ; donne l’aumône ; garde les liens de parenté.')
        ],
        on: h => h.m === 12 && h.d <= 10
    },
    {
        id: 'lastten', group: 'virtuous', icon: 'nights_stay', color: '#5b4fa8',
        name: t('Last ten nights of Ramadan', 'العشر الأواخر من رمضان', 'Les dix dernières nuits du Ramadan'),
        text: t('Nights revived with prayer, seeking Laylat al-Qadr.',
            'ليالٍ تُحيا بالقيام تحرّياً لليلة القدر.',
            'Des nuits veillées en prière, à la recherche de Laylat al-Qadr.'),
        ref: t('Bukhari 2024', 'البخاري ٢٠٢٤', 'Boukhari 2024'),
        tips: [
            t('He ﷺ would tighten his waist-wrap, pray the night and wake his family (Bukhari 2024).', 'كان ﷺ يشدّ مئزره ويحيي ليله ويوقظ أهله (البخاري ٢٠٢٤).', 'Il ﷺ serrait son pagne, veillait la nuit en prière et réveillait sa famille (Boukhari 2024).'),
            t('Iʿtikaf in the mosque if you can, or a quiet time each night with the Quran.', 'اعتكف في المسجد إن استطعت، أو اجعل لك كل ليلة خلوة مع القرآن.', 'L’iʿtikaf à la mosquée si tu le peux, ou un moment calme chaque nuit avec le Coran.')
        ],
        on: h => h.m === 9 && h.d >= 20
    },
    {
        id: 'odd', group: 'virtuous', icon: 'auto_awesome', color: '#7b61c9',
        name: t('Odd nights', 'الليالي الوتر', 'Les nuits impaires'),
        text: t('In their odd nights lies a night better than a thousand months.',
            'في وترها ليلةٌ خير من ألف شهر.',
            'Parmi elles se trouve une nuit meilleure que mille mois.'),
        ref: t('Quran 97:3; Bukhari 2017', 'القدر: ٣؛ البخاري ٢٠١٧', 'Coran 97:3 ; Boukhari 2017'),
        // The night of the 21st begins at sunset on the 20th.
        tips: [
            t('Say often: “O Allah, You are pardoning and love to pardon, so pardon me” (Tirmidhi 3513).', 'أكثر من: «اللهم إنك عفوّ تحب العفو فاعفُ عني» (الترمذي ٣٥١٣).', 'Dis souvent : « Ô Allah, Tu es Celui qui pardonne et Tu aimes pardonner, pardonne-moi donc » (Tirmidhi 3513).'),
            t('Whoever prays it with faith and hope has his past sins forgiven (Bukhari 1901). Its date is not known for sure: seek it in every odd night.', 'من قامها إيمانًا واحتسابًا غُفر له ما تقدّم من ذنبه (البخاري ١٩٠١)، ولا يُجزم بتعيينها فالتمسها في كل وتر.', 'Qui la passe en prière avec foi et espérance voit ses péchés passés pardonnés (Boukhari 1901). Sa date n’est pas sûre : cherche-la à chaque nuit impaire.')
        ],
        on: h => h.m === 9 && [20, 22, 24, 26, 28].includes(h.d)
    },
    {
        id: 'rajab', group: 'virtuous', icon: 'dark_mode', color: '#6b5bb5',
        name: t('The first night of Rajab', 'أول ليلة من رجب', 'La première nuit de Rajab'),
        text: t('From sunset, the first night of Rajab, a sacred month: “do not wrong yourselves in them” (9:36), for a sin weighs more in it (Qatada). Turn back to Allah: keep every obligatory prayer and read some Quran each day. After Maghrib the Rajab crescent is sought; Ramadan is then two months away, so begin preparing for it. Al-Shafiʿi reported that supplication was said to be answered on five nights, this one among them; no authentic hadith singles it out, so pray as on any night, without a special prayer. Abu Bakr al-Warraq al-Balkhi said: “Rajab is the month of sowing, Shaʿban the month of watering, and Ramadan the month of harvest.” Sow now with what is legislated every day: charity, Quran, night prayer, fasting Mondays and Thursdays, and seeking forgiveness.',
            'من المغرب تبدأ أول ليلة من رجب، وهو من الأشهر الحرم: ﴿فَلَا تَظْلِمُوا فِيهِنَّ أَنفُسَكُمْ﴾ (التوبة ٣٦)، والذنب فيها أعظم (قتادة). فارجع إلى الله: حافظ على الفرائض واقرأ وِردك من القرآن كل يوم. وبعد المغرب يُستطلع هلال رجب، فلا يبقى على رمضان إلا شهران، فابدأ الاستعداد له: افتح مصحفك واهجر الذنوب. ونقل الشافعي أنه كان يقال إن الدعاء يُستجاب في خمس ليال منها هذه الليلة، ولم يصح في تخصيصها حديث، فادعُ فيها كسائر الليالي دون صلاة مخصوصة. قال أبو بكر الورّاق البلخي: «شهر رجب شهر للزرع، وشعبان شهر السقي للزرع، ورمضان شهر حصاد الزرع». فازرع الآن بالمشروع كل يوم: الصدقة والقرآن والقيام وصيام الاثنين والخميس والاستغفار.',
            'Dès le coucher du soleil, la première nuit de Rajab, un mois sacré : « ne vous faites pas de tort durant ces mois » (9:36), car la faute y pèse plus (Qatada). Reviens à Allah : garde chaque prière obligatoire et lis un peu de Coran chaque jour. Après le Maghrib on guette le croissant de Rajab ; Ramadan n’est plus qu’à deux mois : commence à t’y préparer. Al-Chafiʿi rapporte qu’on disait l’invocation exaucée en cinq nuits, dont celle-ci ; aucun hadith authentique ne la distingue : invoque comme toute autre nuit, sans prière particulière. Abou Bakr al-Warraq al-Balkhi a dit : « Rajab est le mois des semailles, Chaʿban celui de l’arrosage, et Ramadan celui de la moisson. » Sème dès maintenant ce qui est légiféré, chaque jour : aumône, Coran, prière de nuit, jeûne du lundi et du jeudi, demande de pardon.'),
        ref: t('Quran 9:36; Tafsir al-Tabari (Qatada); al-Shafiʿi, al-Umm (the two Eids); Ibn Rajab, Lataʾif al-Maʿarif', 'التوبة ٣٦؛ تفسير الطبري (قتادة)؛ الشافعي، الأم (كتاب صلاة العيدين)؛ ابن رجب، لطائف المعارف', 'Coran 9:36 ; Tafsir at-Tabari (Qatada) ; al-Chafiʿi, al-Oumm (les deux Aïds) ; Ibn Rajab, Lataʾif al-Maʿarif'),
        // The day before 1 Rajab: its evening begins the first night.
        on: (h, dow, date) => { const n = hijriOf(new Date(date.getTime() + 864e5)); return n.m === 7 && n.d === 1; }
    },
    {
        id: 'friday', group: 'virtuous', icon: 'mosque', color: '#2a7fd4',
        name: t('Friday', 'يوم الجمعة', 'Le vendredi'),
        text: t('The best day the sun rises upon — a weekly season of worship.',
            'خير يوم طلعت عليه الشمس، موسم أسبوعي للعبادة.',
            'Le meilleur jour sur lequel le soleil se lève : une saison d’adoration chaque semaine.'),
        ref: t('Muslim 854', 'مسلم ٨٥٤', 'Mouslim 854'),
        tips: [
            t('A bath, clean clothes, perfume, and go early to the mosque (Bukhari 877, 881).', 'اغتسل والبس أحسن ثيابك وتطيّب وبكّر إلى المسجد (البخاري ٨٧٧، ٨٨١).', 'Un bain, des vêtements propres, du parfum, et va tôt à la mosquée (Boukhari 877, 881).'),
            t('Send many prayers on the Prophet ﷺ (Abu Dawud 1047) and read Surat al-Kahf.', 'أكثر من الصلاة على النبي ﷺ (أبو داود ١٠٤٧) واقرأ سورة الكهف.', 'Multiplie les prières sur le Prophète ﷺ (Abou Daoud 1047) et lis la sourate al-Kahf.'),
            t('Seek the hour when supplication is answered, often hoped for in the last hour after ʿAsr (Bukhari 935).', 'تحرَّ ساعة الإجابة، وأرجى ما تكون آخر ساعة بعد العصر (البخاري ٩٣٥).', 'Cherche l’heure où l’invocation est exaucée, souvent espérée à la dernière heure après le ʿAsr (Boukhari 935).')
        ],
        on: (h, dow) => dow === 5
    },
    // ---- Eids and seasons (Sunni practice; dates by the Umm al-Qura calendar, a day either way with the moon).
    {
        id: 'newyear', group: 'seasons', icon: 'event', color: '#3d7a8c',
        name: t('Hijri New Year (1 Muharram)', 'رأس السنة الهجرية (١ محرم)', 'Nouvel an de l’Hégire (1 Mouharram)'),
        text: t('A new Hijri year begins, counted from the Prophet’s ﷺ emigration to Medina, in Muharram, a sacred month.',
            'تبدأ سنة هجرية جديدة، تؤرَّخ بهجرة النبي ﷺ إلى المدينة، في شهر محرم وهو من الأشهر الحرم.',
            'Une nouvelle année de l’Hégire commence, comptée depuis l’émigration du Prophète ﷺ à Médine, en Mouharram, un mois sacré.'),
        ref: t('Quran 9:36; Muslim 1163', 'التوبة ٣٦؛ مسلم ١١٦٣', 'Coran 9:36 ; Mouslim 1163'),
        tips: [
            t('“The best fasting after Ramadan is in Allah’s month, Muharram” (Muslim 1163): fast what you can of it.', '«أفضل الصيام بعد رمضان شهر الله المحرم» (مسلم ١١٦٣): صم منه ما تيسّر.', '« Le meilleur jeûne après le Ramadan est celui du mois d’Allah, Mouharram » (Mouslim 1163) : jeûnes-en ce que tu peux.'),
            t('Take stock of the past year and set an intention for the new one.', 'حاسب نفسك على العام الماضي، وجدّد النية للعام الجديد.', 'Fais le bilan de l’année passée et pose une intention pour la nouvelle.'),
            t('No special prayer or supplication for the year’s end or start comes in an authentic hadith.', 'لم يصح في وداع العام أو استقباله صلاة ولا دعاء مخصوص.', 'Aucune prière ni invocation particulière pour la fin ou le début de l’année n’est rapportée par un hadith authentique.')
        ],
        on: h => h.m === 1 && h.d === 1
    },
    {
        id: 'sacred', group: 'seasons', icon: 'shield_moon', color: '#6b5bb5',
        name: t('A sacred month begins', 'دخول شهر من الأشهر الحرم', 'Un mois sacré commence'),
        text: t('Four months are sacred: Dhu al-Qaʿdah, Dhu al-Hijjah, Muharram and Rajab. “Do not wrong yourselves in them.”',
            'أربعة أشهر حُرُم: ذو القعدة وذو الحجة ومحرم ورجب. ﴿فَلَا تَظْلِمُوا فِيهِنَّ أَنفُسَكُمْ﴾.',
            'Quatre mois sont sacrés : Dhou al-Qaʿda, Dhou al-Hijja, Mouharram et Rajab. « Ne vous faites pas de tort durant ces mois. »'),
        ref: t('Quran 9:36; Bukhari 4662', 'التوبة ٣٦؛ البخاري ٤٦٦٢', 'Coran 9:36 ; Boukhari 4662'),
        tips: [
            t('A sin weighs more in them, and a good deed too: keep away from wrongdoing, to others and to yourself.', 'الذنب فيها أعظم، والعمل الصالح كذلك: اجتنب الظلم لغيرك ولنفسك.', 'La faute y pèse plus, la bonne action aussi : évite toute injustice, envers autrui et envers toi-même.'),
            t('Add a little: a voluntary fast, more Quran, charity, mending a broken tie.', 'زِد شيئًا: صيام نافلة، ووِرد من القرآن، وصدقة، وصلة رحم مقطوعة.', 'Ajoute un peu : un jeûne surérogatoire, plus de Coran, une aumône, un lien rétabli.')
        ],
        on: h => h.d === 1 && [11, 12, 1, 7].includes(h.m)
    },
    {
        id: 'shaban', group: 'seasons', icon: 'hourglass_top', color: '#4a7f5d',
        name: t('Shaʿban, before Ramadan', 'شعبان قبل رمضان', 'Chaʿbane, avant le Ramadan'),
        text: t('The Prophet ﷺ fasted in no month more than in Shaʿban: the month in which deeds are raised, and the door to Ramadan.',
            'لم يكن النبي ﷺ يصوم في شهر أكثر من شعبان، وهو شهر تُرفع فيه الأعمال، وبابٌ إلى رمضان.',
            'Le Prophète ﷺ ne jeûnait en aucun mois plus qu’en Chaʿbane : le mois où les actes sont élevés, et la porte du Ramadan.'),
        ref: t('Bukhari 1969; Nasaʾi 2357', 'البخاري ١٩٦٩؛ النسائي ٢٣٥٧', 'Boukhari 1969 ; Nasaï 2357'),
        tips: [
            t('Make up the days you owe of last Ramadan before it ends.', 'اقضِ ما عليك من رمضان الماضي قبل أن ينقضي.', 'Rattrape les jours dus du dernier Ramadan avant qu’il ne finisse.'),
            t('Do not fast a day or two just before Ramadan, unless it is a fast you keep anyway (Bukhari 1914).', 'لا تتقدّم رمضان بصوم يوم أو يومين إلا صومًا كنت تصومه (البخاري ١٩١٤).', 'Ne jeûne pas un ou deux jours juste avant le Ramadan, sauf un jeûne que tu as l’habitude de faire (Boukhari 1914).'),
            t('The night of mid-Shaʿban: scholars differ on its hadiths; no special prayer is authentic for it, so keep it like other nights.', 'ليلة النصف من شعبان: اختلف العلماء في أحاديثها، ولم تصح لها صلاة مخصوصة، فاجعلها كسائر الليالي.', 'La nuit de la mi-Chaʿbane : les savants divergent sur ses hadiths ; aucune prière particulière n’est authentique : traite-la comme les autres nuits.')
        ],
        on: h => h.m === 8 && h.d <= 28
    },
    {
        id: 'ramadan', group: 'seasons', icon: 'nightlight', color: '#2f6f8f',
        name: t('Ramadan begins', 'دخول رمضان', 'Début du Ramadan'),
        text: t('The month of fasting and the Quran: “Whoever fasts Ramadan with faith and hope of reward, his past sins are forgiven.”',
            'شهر الصيام والقرآن: «من صام رمضان إيمانًا واحتسابًا غُفر له ما تقدّم من ذنبه».',
            'Le mois du jeûne et du Coran : « Qui jeûne le Ramadan avec foi et espérance voit ses péchés passés pardonnés. »'),
        ref: t('Quran 2:185; Bukhari 38', 'البقرة ١٨٥؛ البخاري ٣٨', 'Coran 2:185 ; Boukhari 38'),
        tips: [
            t('Intend the fast each night before dawn.', 'بيّت نية الصيام من الليل قبل الفجر.', 'Formule l’intention de jeûner chaque nuit avant l’aube.'),
            t('Take suhur, there is blessing in it, and break the fast as soon as the sun has set (Bukhari 1923, 1957).', 'تسحّر فإن في السحور بركة، وعجّل الفطر إذا غربت الشمس (البخاري ١٩٢٣، ١٩٥٧).', 'Prends le souhour, il y a en lui une bénédiction, et romps le jeûne dès le coucher du soleil (Boukhari 1923, 1957).'),
            t('Pray at night (tarawih) and set a daily share of Quran (Bukhari 2008).', 'قم الليل (التراويح)، واجعل لك وِردًا يوميًا من القرآن (البخاري ٢٠٠٨).', 'Prie la nuit (tarawih) et fixe-toi une part quotidienne de Coran (Boukhari 2008).')
        ],
        on: h => h.m === 9 && h.d === 1
    },
    {
        id: 'eidfitr', group: 'seasons', icon: 'celebration', color: '#c2702f',
        name: t('Eid al-Fitr (1 Shawwal)', 'عيد الفطر (١ شوال)', 'Aïd al-Fitr (1 Chawwal)'),
        text: t('The feast that ends Ramadan: a day of thanks, prayer and joy. Fasting it is forbidden.',
            'عيد يختم رمضان: يوم شكر وصلاة وفرح، ويحرم صومه.',
            'La fête qui clôt le Ramadan : un jour de gratitude, de prière et de joie. Le jeûner est interdit.'),
        ref: t('Bukhari 1990; Muslim 1140', 'البخاري ١٩٩٠؛ مسلم ١١٤٠', 'Boukhari 1990 ; Mouslim 1140'),
        tips: [
            t('Give zakat al-fitr before the Eid prayer (Bukhari 1503).', 'أخرج زكاة الفطر قبل صلاة العيد (البخاري ١٥٠٣).', 'Donne la zakat al-fitr avant la prière de l’Aïd (Boukhari 1503).'),
            t('Eat a few dates, an odd number, before going out to the prayer (Bukhari 953).', 'كُل تمرات وترًا قبل الخروج إلى الصلاة (البخاري ٩٥٣).', 'Mange quelques dattes, en nombre impair, avant de sortir pour la prière (Boukhari 953).'),
            t('Say the takbir from the sighting of the moon until the prayer, wash and wear your best, and return by another road (Bukhari 986).', 'كبّر من رؤية الهلال إلى الصلاة، واغتسل والبس أحسن ثيابك، وارجع من طريق آخر (البخاري ٩٨٦).', 'Dis le takbir de la vue du croissant jusqu’à la prière, lave-toi, mets tes plus beaux habits, et reviens par un autre chemin (Boukhari 986).')
        ],
        on: h => h.m === 10 && h.d === 1
    },
    {
        id: 'eidadha', group: 'seasons', icon: 'volunteer_activism', color: '#a4623a',
        name: t('Eid al-Adha (10 Dhu al-Hijjah)', 'عيد الأضحى (١٠ ذي الحجة)', 'Aïd al-Adha (10 Dhou al-Hijja)'),
        text: t('The feast of the sacrifice, the greatest day of Hajj. Fasting it is forbidden.',
            'عيد النحر، يوم الحج الأكبر، ويحرم صومه.',
            'La fête du sacrifice, le plus grand jour du Hajj. Le jeûner est interdit.'),
        ref: t('Bukhari 1990; Muslim 1140', 'البخاري ١٩٩٠؛ مسلم ١١٤٠', 'Boukhari 1990 ; Mouslim 1140'),
        tips: [
            t('Do not eat before the prayer; eat after it, from your sacrifice if you have one (Tirmidhi 542).', 'لا تأكل قبل الصلاة، وكُل بعدها من أضحيتك إن ضحّيت (الترمذي ٥٤٢).', 'Ne mange pas avant la prière ; mange après, de ton sacrifice si tu en as un (Tirmidhi 542).'),
            t('The sacrifice comes after the Eid prayer, not before (Bukhari 5545); it may be done until the sunset of the 13th.', 'الذبح بعد صلاة العيد لا قبلها (البخاري ٥٥٤٥)، ويمتد إلى غروب شمس الثالث عشر.', 'Le sacrifice vient après la prière de l’Aïd, pas avant (Boukhari 5545) ; il peut se faire jusqu’au coucher du soleil du 13.'),
            t('Keep saying the takbir after the prayers, and share the meat with family, neighbours and the poor.', 'واصل التكبير بعد الصلوات، ووزّع اللحم على الأهل والجيران والفقراء.', 'Continue le takbir après les prières, et partage la viande avec la famille, les voisins et les pauvres.')
        ],
        on: h => h.m === 12 && h.d === 10
    },
    {
        id: 'tashriq', group: 'seasons', icon: 'restaurant', color: '#8a6b3f',
        name: t('Days of Tashriq (11–13 Dhu al-Hijjah)', 'أيام التشريق (١١–١٣ ذي الحجة)', 'Jours de Tachriq (11–13 Dhou al-Hijja)'),
        text: t('“Days of eating, drinking and remembering Allah”: still Eid, and not days for fasting.',
            '«أيام أكل وشرب وذكر لله»: من أيام العيد، ولا تُصام.',
            '« Des jours où l’on mange, boit et se souvient d’Allah » : toujours l’Aïd, pas des jours de jeûne.'),
        ref: t('Muslim 1141', 'مسلم ١١٤١', 'Mouslim 1141'),
        tips: [
            t('Say the takbir after each prayer until the ʿAsr of the 13th.', 'كبّر بعد كل صلاة إلى عصر اليوم الثالث عشر.', 'Dis le takbir après chaque prière jusqu’au ʿAsr du 13.'),
            t('The last days to offer the sacrifice, until the sunset of the 13th.', 'آخر أيام ذبح الأضحية إلى غروب شمس الثالث عشر.', 'Les derniers jours pour le sacrifice, jusqu’au coucher du soleil du 13.')
        ],
        on: h => h.m === 12 && h.d >= 11 && h.d <= 13
    },
    {
        id: 'doubt', group: 'seasons', icon: 'visibility', color: '#2f6f8f',
        name: t('Seeking the Ramadan crescent (29 Shaʿban)', 'ترائي هلال رمضان (٢٩ شعبان)', 'Guetter le croissant du Ramadan (29 Chaʿbane)'),
        text: t('After sunset the new moon is sought: if it is seen, Ramadan begins; if not, Shaʿban is completed to thirty.',
            'بعد المغرب يُترأّى الهلال: فإن رُئي دخل رمضان، وإلا أُكمل شعبان ثلاثين.',
            'Après le coucher du soleil on guette le croissant : s’il est vu, le Ramadan commence ; sinon on complète Chaʿbane à trente jours.'),
        ref: t('Bukhari 1909; Abu Dawud 2334', 'البخاري ١٩٠٩؛ أبو داود ٢٣٣٤', 'Boukhari 1909 ; Abou Daoud 2334'),
        tips: [
            t('“Fast when you see it and break the fast when you see it” (Bukhari 1909): follow the announcement where you live.', '«صوموا لرؤيته وأفطروا لرؤيته» (البخاري ١٩٠٩): اتبع إعلان بلدك.', '« Jeûnez à sa vue et rompez à sa vue » (Boukhari 1909) : suis l’annonce de ton pays.'),
            t('Do not fast “the day of doubt”, the 30th, as a precaution for Ramadan (Abu Dawud 2334).', 'لا تصم «يوم الشك»، الثلاثين، احتياطًا لرمضان (أبو داود ٢٣٣٤).', 'Ne jeûne pas « le jour du doute », le 30, par précaution pour le Ramadan (Abou Daoud 2334).')
        ],
        on: h => h.m === 8 && h.d === 29
    },
    {
        id: 'tarwiyah', group: 'seasons', icon: 'landscape', color: '#8a6b3f',
        name: t('Day of Tarwiyah (8 Dhu al-Hijjah)', 'يوم التروية (٨ ذي الحجة)', 'Jour de Tarwiya (8 Dhou al-Hijja)'),
        text: t('The rites of Hajj begin: the pilgrims enter ihram and go out to Mina, then to Arafah the next morning.',
            'تبدأ مناسك الحج: يُحرم الحجاج ويخرجون إلى منى، ثم إلى عرفة صباح الغد.',
            'Les rites du Hajj commencent : les pèlerins entrent en ihram et sortent vers Mina, puis vers Arafat le lendemain matin.'),
        ref: t('Muslim 1218 (the Prophet’s ﷺ Hajj, Jabir)', 'مسلم ١٢١٨ (حجة النبي ﷺ، جابر)', 'Mouslim 1218 (le Hajj du Prophète ﷺ, Jabir)'),
        tips: [
            t('Not on Hajj? Keep up the takbir and good deeds of the ten days, and prepare for the fast of Arafah tomorrow.', 'لست حاجًا؟ واصل تكبير العشر وأعمالها، واستعدّ لصيام عرفة غدًا.', 'Pas en pèlerinage ? Continue le takbir et les bonnes actions des dix jours, et prépare le jeûne d’Arafat demain.')
        ],
        on: h => h.m === 12 && h.d === 8
    },
    // ---- Other occasions people mark. The Sunnah fixes no worship for them;
    // each says what happened, whether its date is established, and how scholars see marking it.
    {
        id: 'mawlid', group: 'other', icon: 'history_edu', color: '#3f7f6b',
        name: t('Mawlid: the Prophet’s ﷺ birth (12 Rabiʿ al-Awwal)', 'المولد النبوي (١٢ ربيع الأول)', 'Mawlid : la naissance du Prophète ﷺ (12 Rabiʿ al-Awwal)'),
        text: t('The Prophet ﷺ was born on a Monday in Rabiʿ al-Awwal, in the Year of the Elephant; the 12th is the date most often given, the 8th and 9th are also reported.',
            'وُلد النبي ﷺ يوم الاثنين من ربيع الأول عام الفيل، وأشهر ما قيل الثاني عشر، وقيل الثامن والتاسع.',
            'Le Prophète ﷺ est né un lundi de Rabiʿ al-Awwal, l’année de l’Éléphant ; le 12 est la date la plus citée, le 8 et le 9 sont aussi rapportés.'),
        ref: t('Muslim 1162 (“that is the day I was born”); Ibn Kathir, al-Sira', 'مسلم ١١٦٢ («ذاك يوم وُلدت فيه»)؛ ابن كثير، السيرة', 'Mouslim 1162 (« c’est le jour où je suis né ») ; Ibn Kathir, as-Sira'),
        tips: [
            t('Celebrating it was not done by the Companions; scholars differ: many hold it an innovation, others allow gatherings of remembrance and Sira free of wrongdoing.', 'لم يحتفل به الصحابة، واختلف العلماء: فكثير منهم عدّه بدعة، وأجاز آخرون مجالس الذكر والسيرة الخالية من المخالفات.', 'Les Compagnons ne le célébraient pas ; les savants divergent : beaucoup y voient une innovation, d’autres permettent des réunions d’évocation et de Sira sans transgression.'),
            t('The way the Prophet ﷺ marked it himself: fasting on Mondays. And love for him is following him: read his Sira.', 'وما سنّه النبي ﷺ بنفسه: صيام الاثنين. ومحبته اتباعه: اقرأ سيرته.', 'Ce que le Prophète ﷺ a fait lui-même : jeûner le lundi. Et l’aimer, c’est le suivre : lis sa Sira.')
        ],
        on: h => h.m === 3 && h.d === 12
    },
    {
        id: 'israa', group: 'other', icon: 'travel_explore', color: '#5b4fa8',
        name: t('Israʾ and Miʿraj (27 Rajab, by custom)', 'الإسراء والمعراج (٢٧ رجب عُرفًا)', 'Israʾ et Miʿraj (27 Rajab, par coutume)'),
        text: t('The Night Journey from Mecca to Jerusalem and the ascent through the heavens, when the five prayers were given, is certain; its date is not: the 27th of Rajab is a custom, and other months are reported.',
            'رحلة الإسراء من مكة إلى بيت المقدس والمعراج إلى السماوات، وفيها فُرضت الصلوات الخمس، ثابتة، أما تاريخها فلا: السابع والعشرون من رجب عُرف، ورُويت أشهر أخرى.',
            'Le Voyage nocturne de La Mecque à Jérusalem et l’ascension à travers les cieux, où les cinq prières furent prescrites, sont certains ; leur date ne l’est pas : le 27 Rajab est une coutume, d’autres mois sont rapportés.'),
        ref: t('Quran 17:1; Bukhari 3887; Ibn Hajar, Fath al-Bari', 'الإسراء ١؛ البخاري ٣٨٨٧؛ ابن حجر، فتح الباري', 'Coran 17:1 ; Boukhari 3887 ; Ibn Hajar, Fath al-Bari'),
        tips: [
            t('No special prayer or fast is reported for this night.', 'لم تُنقل لهذه الليلة صلاة ولا صيام مخصوص.', 'Aucune prière ni jeûne particulier n’est rapporté pour cette nuit.'),
            t('Its gift is the prayer: keep the five on time, with care.', 'وهديّتها الصلاة: حافظ على الخمس في وقتها بخشوع.', 'Son cadeau, c’est la prière : garde les cinq à l’heure, avec soin.')
        ],
        on: h => h.m === 7 && h.d === 27
    },
    {
        id: 'raghaib', group: 'other', icon: 'dark_mode', color: '#6b5bb5',
        name: t('Laylat al-Raghaʾib (first Thursday night of Rajab)', 'ليلة الرغائب (أول ليلة جمعة من رجب)', 'Laylat ar-Raghaʾib (première nuit de jeudi à vendredi de Rajab)'),
        text: t('A night some mark with a special prayer of twelve rakʿas; its hadith is fabricated by agreement of the hadith scholars.',
            'ليلة يخصّها بعضهم بصلاة من اثنتي عشرة ركعة، وحديثها موضوع باتفاق المحدّثين.',
            'Une nuit que certains marquent par une prière particulière de douze rakʿas ; son hadith est inventé, de l’avis unanime des spécialistes.'),
        ref: t('al-Nawawi, al-Majmuʿ; Ibn al-Jawzi, al-Mawduʿat', 'النووي، المجموع؛ ابن الجوزي، الموضوعات', 'an-Nawawi, al-Majmouʿ ; Ibn al-Jawzi, al-Mawdouʿat'),
        tips: [
            t('Pray at night as on any night; Rajab is a sacred month, so keep away from wrongdoing.', 'صلِّ من الليل كسائر الليالي، ورجب شهر حرام فاجتنب الظلم.', 'Prie la nuit comme toute autre nuit ; Rajab est un mois sacré : évite toute injustice.')
        ],
        // The night before the first Friday of Rajab: a Thursday from the 1st to the 7th.
        on: (h, dow) => h.m === 7 && h.d <= 7 && dow === 4
    },
    {
        id: 'nisf', group: 'other', icon: 'brightness_2', color: '#4a7f5d',
        name: t('The night of mid-Shaʿban (15 Shaʿban)', 'ليلة النصف من شعبان (١٥ شعبان)', 'La nuit de la mi-Chaʿbane (15 Chaʿbane)'),
        text: t('A hadith says Allah forgives all His creation that night, except one who associates partners with Him or holds hatred; scholars differ on its grading.',
            'في حديث أن الله يغفر لجميع خلقه تلك الليلة إلا لمشرك أو مشاحن، واختلف العلماء في تصحيحه.',
            'Un hadith dit qu’Allah pardonne cette nuit-là à toute Sa création, sauf à l’associateur et à celui qui garde de la rancune ; les savants divergent sur son authenticité.'),
        ref: t('Ibn Majah 1390', 'ابن ماجه ١٣٩٠', 'Ibn Maja 1390'),
        tips: [
            t('Mend your ties and let go of grudges, that you be among the forgiven.', 'أصلح ما بينك وبين الناس ودع الشحناء لتكون من المغفور لهم.', 'Répare tes liens et laisse les rancunes, pour être parmi les pardonnés.'),
            t('No special prayer of a hundred rakʿas or set fast for its day is authentic; the 15th is one of the white days anyway.', 'لم تصح لها صلاة مئة ركعة ولا صيام مخصوص لنهارها، والخامس عشر من الأيام البيض أصلًا.', 'Ni la prière de cent rakʿas ni un jeûne fixé pour son jour ne sont authentiques ; le 15 est de toute façon un des jours blancs.')
        ],
        on: h => h.m === 8 && (h.d === 14 || h.d === 15)
    },
    {
        id: 'widaa', group: 'other', icon: 'mosque', color: '#2a7fd4',
        name: t('The last Friday of Ramadan', 'آخر جمعة من رمضان', 'Le dernier vendredi du Ramadan'),
        text: t('Some call it “the farewell Friday” (al-jumuʿa al-yatima, jumuʿat al-widaʿ); it is a Friday in the last ten nights, with no worship of its own.',
            'يسمّيها بعضهم «الجمعة اليتيمة» أو «جمعة الوداع»، وهي جمعة في العشر الأواخر، وليس لها عبادة تخصّها.',
            'Certains l’appellent « le vendredi d’adieu » (joumouʿat al-widaʿ) ; c’est un vendredi des dix dernières nuits, sans adoration qui lui soit propre.'),
        ref: t('Muslim 854 (Friday); Bukhari 2024 (the last ten)', 'مسلم ٨٥٤ (الجمعة)؛ البخاري ٢٠٢٤ (العشر الأواخر)', 'Mouslim 854 (le vendredi) ; Boukhari 2024 (les dix derniers)'),
        tips: [
            t('No “prayer to make up missed prayers” exists for it: whoever owes prayers makes them up one by one.', 'لا صلاة فيها «تقضي الفوائت»: من عليه فوائت قضاها واحدة واحدة.', 'Aucune « prière qui rattrape les prières manquées » n’existe pour lui : qui doit des prières les rattrape une à une.')
        ],
        on: (h, dow) => h.m === 9 && h.d >= 23 && dow === 5
    },
    {
        id: 'christmas', group: 'other', icon: 'block', color: '#8a4b4b',
        name: t('Christmas (24–25 December): we do not celebrate it', 'عيد الميلاد «الكريسماس» (٢٤–٢٥ ديسمبر): لا نحتفل به', 'Noël (24–25 décembre) : nous ne le fêtons pas'),
        text: t('A religious feast of others, not ours. We love ʿIsa, peace be on him, and believe in him as the servant and Messenger of Allah, not as His son: “He neither begets nor is begotten” (112:3). Allah gave us two better days: “the day of sacrifice and the day of breaking the fast.”',
            'عيد ديني لغيرنا وليس من أعيادنا. ونحن نحب عيسى عليه السلام ونؤمن به عبدًا لله ورسولًا، لا ابنًا له: ﴿لَمْ يَلِدْ وَلَمْ يُولَدْ﴾ (الإخلاص ٣). وقد أبدلنا الله خيرًا من أعياد غيرنا: «يَوْمَ الْأَضْحَى وَيَوْمَ الْفِطْرِ».',
            'Une fête religieuse d’autrui, pas la nôtre. Nous aimons ʿIssa, paix sur lui, et croyons en lui comme serviteur et Messager d’Allah, non comme Son fils : « Il n’a pas engendré et n’a pas été engendré » (112:3). Allah nous a donné deux jours meilleurs : « le jour du sacrifice et le jour de la rupture du jeûne ».'),
        ref: t('Quran 112:3; Abu Dawud 1134, 4031', 'الإخلاص ٣؛ أبو داود ١١٣٤، ٤٠٣١', 'Coran 112:3 ; Abou Daoud 1134, 4031'),
        tips: [
            t('No tree, no party, no Christmas gifts: “Whoever imitates a people is one of them” (Abu Dawud 4031).', 'لا شجرة ولا حفلة ولا هدايا للكريسماس: «مَنْ تَشَبَّهَ بِقَوْمٍ فَهُوَ مِنْهُمْ» (أبو داود ٤٠٣١).', 'Ni sapin, ni fête, ni cadeaux de Noël : « Celui qui imite un peuple en fait partie » (Abou Daoud 4031).'),
            t('Stay kind and just to neighbours and colleagues of other faiths (60:8): not sharing the feast is not harshness.', 'وابقَ على البر والعدل مع الجيران والزملاء من غير المسلمين (الممتحنة ٨): فترك الاحتفال ليس جفاءً.', 'Reste bon et juste envers tes voisins et collègues d’autres religions (60:8) : ne pas partager la fête n’est pas de la dureté.'),
            t('Explain it gently to your children, and make the two Eids the days they wait for.', 'اشرح ذلك لأولادك برفق، واجعل العيدين هما ما ينتظرونه من الأيام.', 'Explique-le avec douceur à tes enfants, et fais des deux Aïds les jours qu’ils attendent.')
        ],
        on: (h, dow, date) => date.getUTCMonth() === 11 && [24, 25].includes(date.getUTCDate())
    },
    {
        id: 'yearend', group: 'other', icon: 'hourglass_bottom', color: '#4d5f8a',
        name: t('New Year (31 December – 1 January): we do not celebrate it', 'رأس السنة الميلادية (٣١ ديسمبر – ١ يناير): لا نحتفل به', 'Le Nouvel An (31 décembre – 1er janvier) : nous ne le fêtons pas'),
        text: t('Not one of our feasts, and the Sunnah gives it no worship of its own. But a year of your life has gone: “let every soul look to what it has sent ahead for tomorrow” (59:18). While people are busy celebrating, keep to your religion: “Worship in times of turmoil is like emigrating to me.”',
            'ليست من أعيادنا، ولم تخصّها السنة بعبادة. لكنها سنة مضت من عمرك: ﴿وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ﴾ (الحشر ١٨). فإذا انشغل الناس بالاحتفال فاثبت على دينك: «الْعِبَادَةُ فِي الْهَرْجِ كَهِجْرَةٍ إِلَيَّ».',
            'Ce n’est pas une de nos fêtes, et la Sunna ne lui fixe aucune adoration. Mais une année de ta vie s’en est allée : « que chaque âme voie ce qu’elle a avancé pour demain » (59:18). Quand les gens sont pris par la fête, tiens à ta religion : « Adorer Allah en période de troubles, c’est comme émigrer vers moi. »'),
        ref: t('Quran 59:18; Muslim 2948; the two feasts of Islam: Abu Dawud 1134', 'الحشر ١٨؛ مسلم ٢٩٤٨؛ عيدا الإسلام: أبو داود ١١٣٤', 'Coran 59:18 ; Mouslim 2948 ; les deux fêtes de l’islam : Abou Daoud 1134'),
        tips: [
            t('Not everything people do suits our religion, and not every celebration is ours to join: keep away from what displeases Allah.', 'ليس كل ما يفعله الناس يناسب ديننا، وليس كل احتفال نشارك فيه: فاجتنب ما لا يرضي الله.', 'Tout ce que font les gens ne convient pas à notre religion, et toute fête n’est pas la nôtre : évite ce qui déplaît à Allah.'),
            t('Take account of yourself and repent, on this night as on any night: pray ʿIsha and Fajr on time, with no special prayer for the date.', 'حاسب نفسك وتب إلى الله، الليلة كسائر الليالي: صلِّ العشاء والفجر في وقتهما، دون صلاة مخصوصة لهذا التاريخ.', 'Fais ton bilan et repens-toi, cette nuit comme toute autre : prie le ʿIcha et le Fajr à l’heure, sans prière particulière pour cette date.')
        ],
        // Gregorian dates, like Christmas above.
        on: (h, dow, date) => (date.getUTCMonth() === 11 && date.getUTCDate() === 31) || (date.getUTCMonth() === 0 && date.getUTCDate() === 1)
    }
];

const GROUPS = {
    fasting: { name: t('Fasting sunnahs', 'سنن الصيام', 'Jeûnes de la Sunna') },
    virtuous: { name: t('Virtuous days', 'أيام فاضلة', 'Jours de mérite') },
    seasons: { name: t('Eids and seasons', 'الأعياد والمواسم', 'Fêtes et saisons') },
    other: {
        name: t('Other occasions people mark', 'مناسبات أخرى يحييها الناس', 'Autres occasions que l’on marque'),
        text: t('Dates the Sunnah fixes no worship for: what happened, whether the date is established, and how scholars see marking it.',
            'تواريخ لم تخصّها السنة بعبادة: ما الذي حدث، وهل ثبت تاريخه، وكيف ينظر العلماء إلى إحيائه.',
            'Des dates pour lesquelles la Sunna ne fixe aucune adoration : ce qui s’est passé, si la date est établie, et comment les savants voient le fait de la marquer.')
    }
};

/** The page that explains each event (shown as «Learn more» under it, here and in /al-khatt-az-zamani/). */
const PAGES = {
    white: '/siyam-at-tatawwu/', monthu: '/siyam-at-tatawwu/', shawwal: '/siyam-at-tatawwu/', ashura: '/yawm-ashura/',
    arafah: '/ashr-dhil-hijja/', dhulhijjah: '/ashr-dhil-hijja/', lastten: '/al-ashr-al-awakhir/', odd: '/al-ashr-al-awakhir/',
    rajab: '/shahr-rajab/', friday: '/salat-al-jumua/', newyear: '/shahr-muharram/', shaban: '/shahr-shaban/', nisf: '/shahr-shaban/',
    doubt: '/shahr-shaban/', ramadan: '/ramadan-was-siyam/', eidfitr: '/id-al-fitr/', eidadha: '/id-al-adha/', tashriq: '/id-al-adha/',
    tarwiyah: '/al-hajj/', israa: '/al-isra-wal-miraj/', raghaib: '/shahr-rajab/', yearend: '/at-tawba/', christmas: '/muamalat-ghayr-al-muslimin/'
};
export const eventPage = e => PAGES[e.id] || null;

/** Hijri {y, m, d} of a UTC-midnight date, the months as announced (lib/hijri.js). */
export const hijriOf = hijri;

/** The events of each of the next `n` days: [{ i, date, events }], days without events left out. */
export function upcomingEvents(n = 7) {
    const now = new Date();
    const base = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const out = [];
    for (let i = 0; i < n; i++) {
        const date = new Date(base + i * 864e5);
        const h = hijriOf(date);
        const events = EVENTS.filter(e => e.on(h, date.getUTCDay(), date));
        if (events.length) out.push({ i, date, h, events });
    }
    return out;
}

/** The days that come every week: listed after the occasions of the year, and never exported one by one. */
export const WEEKLY = new Set(['monthu', 'friday']);

/** The runs of each event over the next `n` days: [{ e, from, to }] (day indexes), sorted by their first day, the weekly days last. */
export function eventRuns(n = 365) {
    const today = utcDay();
    const open = new Map(), out = [];
    for (let i = 0; i <= n; i++) {
        const date = new Date(today.getTime() + i * DAY);
        const h = hijri(date);
        const on = i < n ? new Set(EVENTS.filter(e => e.on(h, date.getUTCDay(), date)).map(e => e.id)) : new Set();
        for (const [id, r] of open) if (!on.has(id)) { out.push(r); open.delete(id); }
        for (const id of on) {
            if (open.has(id)) open.get(id).to = i;
            else open.set(id, { e: EVENTS.find(x => x.id === id), from: i, to: i });
        }
    }
    // Ramadan is a one-day reminder on the home page («Ramadan begins»); here it spans the whole month.
    for (const r of out) if (r.e.id === 'ramadan') {
        const h = hijri(new Date(today.getTime() + r.from * DAY));
        r.to = r.from + monthLength(h.y, h.m) - h.d;
    }
    return out.sort((a, b) => a.from - b.from || WEEKLY.has(a.e.id) - WEEKLY.has(b.e.id) || (b.to - b.from) - (a.to - a.from));
}

/** The occasion to announce on the home page: today's, else tomorrow's; the shortest first, and never a season of weeks. */
export function nearestOccasion() {
    const near = eventRuns(32).filter(r => r.from <= 1 && r.to - r.from < 10 && !WEEKLY.has(r.e.id));
    return near.sort((a, b) => a.from - b.from || (a.to - a.from) - (b.to - b.from))[0] || null;
}

/** An event as plain text, for sharing and for the calendar file. */
function eventText(e, lang) {
    return [pick(e.text, lang), ...(e.tips || []).map(x => `• ${pick(x, lang)}`), pick(e.ref, lang)].join('\n');
}

/** Shares an event with the page that explains it (or the calendar's events). */
export function shareEvent(e, lang) {
    const title = pick(e.name, lang);
    return shareContent({ title, text: `${title}\n\n${eventText(e, lang)}`, url: new URL(eventPage(e) || '/at-taqwim-al-hijri/#events', location.origin).href });
}

/** Saves the coming year's dates of an event to the phone's calendar; from tomorrow on, so that no reminder is already past. */
export function saveEvent(e, lang) {
    const base = utcDay().getTime();
    // Looked for beyond the year, so that an occasion beginning on its last days is not cut short.
    saveIcs(e.id, eventRuns(400).filter(r => r.e === e && r.from > 0 && r.from <= 366).map(r => ({
        id: e.id, start: new Date(base + r.from * DAY), end: new Date(base + r.to * DAY), title: pick(e.name, lang), text: eventText(e, lang)
    })));
}

/** When each event comes next, within a year: { id: dayIndex }. */
function nextOccurrence() {
    const now = new Date();
    const base = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const next = {};
    for (let i = 0; i < 366 && Object.keys(next).length < EVENTS.length; i++) {
        const date = new Date(base + i * 864e5);
        const h = hijriOf(date);
        for (const e of EVENTS) if (next[e.id] === undefined && e.on(h, date.getUTCDay(), date)) next[e.id] = i;
    }
    return next;
}

export class BbEvents extends I18nElement {
    static properties = { tab: { state: true }, opened: { state: true }, compact: { type: Boolean } };

    static strings = {
        en: {
            title: 'Islamic events', week: 'Next 7 days', all: 'All reminders', today: 'Today', tomorrow: 'Tomorrow',
            inDays: 'In {n} days', none: 'No special day in the coming week.', next: 'Next: {w}', two: 'Two sunnahs in one fast',
            more: 'All events', learn: 'Learn more', share: 'Share', save: 'Add to my calendar'
        },
        ar: {
            title: 'مناسبات إسلامية', week: 'الأيام السبعة القادمة', all: 'كل التذكيرات', today: 'اليوم', tomorrow: 'غداً',
            inDays: { one: 'بعد يوم', two: 'بعد يومين', few: 'بعد {n} أيام', many: 'بعد {n} يوماً' },
            none: 'لا يوم مخصوص في الأسبوع القادم.', next: 'القادم: {w}', two: 'سنّتان في صيام واحد', more: 'كل المناسبات', learn: 'اقرأ المزيد', share: 'مشاركة', save: 'أضف إلى تقويمي'
        },
        fr: {
            title: 'Événements islamiques', week: '7 prochains jours', all: 'Tous les rappels', today: 'Aujourd’hui', tomorrow: 'Demain',
            inDays: 'Dans {n} jours', none: 'Aucun jour particulier cette semaine.', next: 'Prochain : {w}', two: 'Deux sunnas en un seul jeûne',
            more: 'Tous les événements', learn: 'En savoir plus', share: 'Partager', save: 'Ajouter à mon agenda'
        }
    };

    static styles = [base, verseStyles, css`
        :host { display: block; }
        .head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 10px; }
        h2 { font-size: var(--bb-h2, 1.05rem); }
        .seg { font-size: .85rem; }
        ul { list-style: none; display: grid; gap: 8px; }
        li { display: flex; gap: 12px; align-items: flex-start; padding: 12px 14px; }
        .badge { flex: none; width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center;
            color: var(--k); background: color-mix(in srgb, var(--k) 14%, transparent); }
        .txt { flex: 1; min-width: 0; display: grid; gap: 3px; }
        .txt strong { font-size: .98rem; }
        /* The name opens and closes the entry; the whole line is the target. */
        .toggle { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 38px; padding: 0; border: 0; background: none;
            font: inherit; color: inherit; text-align: start; cursor: pointer; }
        .toggle strong { flex: 1; min-width: 0; }
        .toggle .icon { flex: none; color: var(--bb-muted); transition: transform .2s; }
        .toggle[aria-expanded="true"] .icon { transform: rotate(180deg); }
        @media (prefers-reduced-motion: reduce) { .toggle .icon { transition: none; } }
        li.today { border-color: var(--k); box-shadow: inset 0 0 0 1px var(--k); }
        :host([compact]) li.today { box-shadow: none; }
        .acts { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
        .acts .chip { min-height: 38px; }
        .txt strong small { color: var(--k); font-weight: 600; font-size: .82rem; }
        .txt p { color: var(--bb-text); opacity: .85; font-size: .9rem; line-height: 1.6; }
        .txt small { color: var(--bb-muted); font-size: .78rem; }
        /* What to do: the advice under each event (not on the home page's short list). */
        /* On the home page the list sits in a card already: its entries are rows, not cards inside the card. */
        :host([compact]) li.card { background: none; border: 0; box-shadow: none; padding-inline: 0; }
        :host([compact]) li.card + li.card { border-top: 1px solid var(--bb-border); border-radius: 0; }
        ul.tips { display: grid; gap: 4px; padding-inline-start: 1.1em; margin: 2px 0 2px; list-style: disc; font-size: .88rem; line-height: 1.7; }
        ul.tips li { display: list-item; padding: 0; }
        ul.tips li::marker { color: var(--k); }
        .pill { display: inline-block; font-size: .75rem; font-weight: 600; padding: 1px 8px; border-radius: 999px;
            color: var(--bb-accent); border: 1px solid currentColor; justify-self: start; }
        h3 { font-size: .85rem; color: var(--bb-muted); text-transform: uppercase; letter-spacing: .04em; margin: 14px 0 8px; }
        h3:first-of-type { margin-top: 0; }
        .group-text { color: var(--bb-muted); font-size: .88rem; margin: -4px 0 8px; }
        .none { color: var(--bb-muted); padding: 12px 0; }
        .more { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; margin-top: 6px; color: var(--bb-primary); font-weight: 600; font-size: .9rem; }
    `];

    constructor() {
        super();
        loadSurahs().then(() => this.requestUpdate(), () => {});
        this.tab = 'week';
        this.opened = new Set();
        this.compact = false;
    }

    when(i) {
        return i === 0 ? this.t('today') : i === 1 ? this.t('tomorrow') : this.tn('inDays', i);
    }

    date(d) {
        return formatHijri(this.locale(CAL), d, { weekday: 'long', day: 'numeric', month: 'long' });
    }

    toggle(id) {
        const next = new Set(this.opened);
        next.has(id) ? next.delete(id) : next.add(id);
        this.opened = next;
    }

    /** `brief`: only the name and the date until it is opened (the list of every event). */
    item(e, sub, { extra = '', brief = false, today = false } = {}) {
        const L = this.lang, open = !this.compact && this.opened.has(e.id);
        const name = html`<strong>${pick(e.name, L)}${sub ? html` · <small>${sub}</small>` : ''}</strong>`;
        return html`
            <li class="card ${today ? 'today' : ''}" style="--k:${e.color}">
                <span class="badge">${icon(e.icon)}</span>
                <div class="txt">
                    ${this.compact ? name : html`<button class="toggle" aria-expanded=${open} @click=${() => this.toggle(e.id)}>${name}${icon('expand_more')}</button>`}
                    ${brief && !open ? '' : html`<p>${richText(pick(e.text, L))}</p>`}
                    ${extra}
                    ${open && e.tips?.length ? html`<ul class="tips">${e.tips.map(x => html`<li>${richText(pick(x, L))}</li>`)}</ul>` : ''}
                    ${open || this.compact ? html`<small>${richText(pick(e.ref, L))}</small>` : ''}
                    ${open ? html`<div class="acts">
                        ${eventPage(e) ? html`<a class="chip" href=${eventPage(e)}>${this.t('learn')}</a>` : ''}
                        ${WEEKLY.has(e.id) ? '' : html`<button class="chip" @click=${() => saveEvent(e, L)}>${this.t('save')}</button>`}
                        <button class="chip" @click=${() => shareEvent(e, L)}>${this.t('share')}</button>
                    </div>` : ''}
                </div>
            </li>`;
    }

    // One entry per event, with the days it falls on («Today, Tomorrow»).
    renderWeek() {
        const days = upcomingEvents(7);
        if (!days.length) return html`<p class="none">${this.t('none')}</p>`;
        const isFast = e => e.group === 'fasting' || ['ashura', 'arafah'].includes(e.id);
        const byEvent = new Map();
        for (const d of days) {
            for (const e of d.events) {
                const entry = byEvent.get(e) || { days: [], both: false };
                entry.days.push(d.i);
                // A day that is a white day and a Monday, say: one fast keeps two sunnahs.
                if (isFast(e) && d.events.filter(isFast).length > 1) entry.both = true;
                byEvent.set(e, entry);
            }
        }
        // The soonest first; on the same day an occasion of the year comes before the weekly days.
        const list = [...byEvent].sort(([a, x], [b, y]) => x.days[0] - y.days[0] || WEEKLY.has(a.id) - WEEKLY.has(b.id));
        return html`<ul>${list.map(([e, { days: when, both }]) => this.item(e,
            when.map(i => this.when(i)).join(this.lang === 'ar' ? '، ' : ', '),
            { today: when[0] === 0 && !WEEKLY.has(e.id), extra: both ? html`<span class="pill">${this.t('two')}</span>` : '' }))}</ul>`;
    }

    renderAll() {
        const next = nextOccurrence();
        return Object.entries(GROUPS).map(([g, info]) => html`
            <h3>${pick(info.name, this.lang)}</h3>
            ${info.text ? html`<p class="group-text">${richText(pick(info.text, this.lang))}</p>` : ''}
            <ul>${EVENTS.filter(e => e.group === g).sort((a, b) => (next[a.id] ?? 999) - (next[b.id] ?? 999))
                .map(e => this.item(e, next[e.id] !== undefined ? this.when(next[e.id]) : '', { brief: true, today: next[e.id] === 0 && !WEEKLY.has(e.id) }))}</ul>`);
    }

    render() {
        return html`
            <div class="head">
                <h2>${this.t('title')}</h2>
                ${this.compact ? '' : html`
                    <span class="seg" role="group">
                        <button aria-pressed=${this.tab === 'week'} @click=${() => (this.tab = 'week')}>${this.t('week')}</button>
                        <button aria-pressed=${this.tab === 'all'} @click=${() => (this.tab = 'all')}>${this.t('all')}</button>
                    </span>`}
            </div>
            ${this.tab === 'week' || this.compact ? this.renderWeek() : this.renderAll()}
            ${this.compact ? html`<a class="more" href="/at-taqwim-al-hijri/#events">${this.t('more')}${icon('arrow_forward', 'flip')}</a>` : ''}
        `;
    }
}

customElements.get('bb-events') || customElements.define('bb-events', BbEvents);
