import { html, css } from '../lib/lit.js';
import { I18nElement, num } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { store, saveProgress, logActivity, countOwnActivity } from '../lib/store.js';
import { fetchJson } from '../lib/net.js';
import { shareContent } from '../lib/share.js';
import { verseRef } from '../lib/verse-links.js';
import { t } from '../lib/guide.js';

// Under the planner: why read the whole Quran, how long a khatma may take, how to pace it, the manners of reading,
// and the duʿa at its end, with what is and is not authentic about it. Hadith numbers checked in /api/hadith.
const INFO = { sections: [
    {
        id: 'virtue', icon: 'workspace_premium', title: t('The reward of reading', 'فضل التلاوة', 'La récompense de la lecture'),
        blocks: [
            { hadith: { text: t('“Whoever reads a letter of the Book of Allah has a good deed, and a good deed is worth ten like it. I do not say that alif-lam-mim is a letter: alif is a letter, lam is a letter and mim is a letter.”', '«مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ، وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا، لَا أَقُولُ الم حَرْفٌ، وَلَكِنْ أَلِفٌ حَرْفٌ وَلَامٌ حَرْفٌ وَمِيمٌ حَرْفٌ».', '« Celui qui lit une lettre du Livre d’Allah a une bonne action, et une bonne action vaut dix fois autant. Je ne dis pas que alif-lam-mim est une lettre : alif est une lettre, lam est une lettre et mim est une lettre. »'), ref: t('Tirmidhi 2910 (Ibn Masʿud)', 'الترمذي ٢٩١٠ (ابن مسعود)', 'Tirmidhi 2910 (Ibn Masʿoud)') } },
            { hadith: { text: t('“Read the Quran, for it will come on the Day of Resurrection as an intercessor for its companions.”', '«اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ».', '« Lisez le Coran, car il viendra le Jour de la Résurrection intercéder pour ses compagnons. »'), ref: t('Muslim 804 (Abu Umama)', 'مسلم ٨٠٤ (أبو أمامة)', 'Mouslim 804 (Abou Oumama)') } },
            { p: t('Reading with difficulty is no loss: “The one skilled in the Quran is with the noble, righteous scribes, and the one who reads it stumbling, finding it hard, has two rewards” (Bukhari 4937, Muslim 798).', 'ولا يحزنك التعتعة: «الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ، وَالَّذِي يَقْرَأُ الْقُرْآنَ وَيَتَتَعْتَعُ فِيهِ وَهُوَ عَلَيْهِ شَاقٌّ لَهُ أَجْرَانِ» (البخاري ٤٩٣٧، مسلم ٧٩٨).', 'Lire avec peine n’est pas une perte : « Celui qui maîtrise le Coran est avec les nobles scribes vertueux, et celui qui le lit en butant, avec difficulté, a deux récompenses » (Boukhari 4937, Mouslim 798).') }
        ]
    },
    {
        id: 'length', icon: 'date_range', title: t('How long a khatma takes', 'في كم يُختم القرآن', 'En combien de temps le terminer'),
        blocks: [
            { hadith: { text: t('He ﷺ told ʿAbdullah ibn ʿAmr: “Read the Quran in a month.” He said he could do more, until he ﷺ said: “Then read it in seven, and do not go beyond that.”', 'قال ﷺ لعبد الله بن عمرو: «اقْرَأِ الْقُرْآنَ فِي شَهْرٍ»، قال: إني أطيق أكثر، حتى قال: «فَاقْرَأْهُ فِي سَبْعٍ وَلَا تَزِدْ عَلَى ذَلِكَ».', 'Il ﷺ dit à ʿAbdallah ibn ʿAmr : « Lis le Coran en un mois. » Il dit pouvoir davantage, jusqu’à ce qu’il ﷺ dise : « Alors lis-le en sept jours, et ne va pas au-delà. »'), ref: t('Bukhari 5054', 'البخاري ٥٠٥٤', 'Boukhari 5054') } },
            { list: [
                t('A month is the measure he ﷺ gave first; seven days for the strong.', 'الشهر هو ما أرشد إليه ﷺ أولًا، والسبع لمن قوي.', 'Un mois est la mesure qu’il ﷺ donna d’abord ; sept jours pour qui en a la force.'),
                t('Not less than three: “Whoever reads the Quran in less than three days does not understand it” (Abu Dawud 1394, Tirmidhi 2949).', 'ولا يُختم في أقل من ثلاث: «لَا يَفْقَهُ مَنْ قَرَأَهُ فِي أَقَلَّ مِنْ ثَلَاثٍ» (أبو داود ١٣٩٤، الترمذي ٢٩٤٩).', 'Pas moins de trois jours : « Celui qui lit le Coran en moins de trois jours ne le comprend pas » (Abou Daoud 1394, Tirmidhi 2949).'),
                t('Jibril reviewed the Quran with the Prophet ﷺ once every Ramadan, and twice in the year he died (Bukhari 4998).', 'وكان جبريل يعارض النبيَّ ﷺ القرآن كل رمضان مرة، وعارضه مرتين في العام الذي قُبض فيه (البخاري ٤٩٩٨).', 'Jibril révisait le Coran avec le Prophète ﷺ une fois chaque Ramadan, et deux fois l’année de sa mort (Boukhari 4998).'),
                t('Better a slow khatma with understanding than a fast one without it: what lasts is what Allah loves most.', 'وختمة متأنية بتدبّر خير من سريعة بلا فهم، وأحبّ الأعمال إلى الله أدومها.', 'Mieux vaut une lecture lente avec compréhension qu’une rapide sans elle : ce qui dure est ce qu’Allah aime le plus.')] }
        ]
    },
    {
        id: 'pace', icon: 'speed', title: t('Pacing it', 'كيف توزّعه', 'Le rythme'),
        blocks: [
            { cards: [
                { icon: 'calendar_month', title: t('A month', 'شهر', 'Un mois'), text: t('One juz a day, about 20 pages: 4 pages after each prayer.', 'جزء في اليوم، نحو ٢٠ صفحة: ٤ صفحات بعد كل صلاة.', 'Un juz par jour, environ 20 pages : 4 pages après chaque prière.') },
                { icon: 'event_repeat', title: t('Two months', 'شهران', 'Deux mois'), text: t('Half a juz a day, about 10 pages: 2 after each prayer.', 'نصف جزء في اليوم، نحو ١٠ صفحات: صفحتان بعد كل صلاة.', 'Un demi-juz par jour, environ 10 pages : 2 après chaque prière.') },
                { icon: 'nightlight', title: t('Ramadan, twice', 'في رمضان مرتين', 'Deux fois en Ramadan'), text: t('Two juz a day, about 40 pages: 8 after each prayer, or part of it in the night prayer.', 'جزءان في اليوم، نحو ٤٠ صفحة: ٨ بعد كل صلاة، أو بعضها في قيام الليل.', 'Deux juz par jour, environ 40 pages : 8 après chaque prière, ou une partie dans la prière de nuit.') },
                { icon: 'self_improvement', title: t('A week', 'أسبوع', 'Une semaine'), text: t('About 86 pages a day. The Companions divided it into seven parts (hizb), a part each night.', 'نحو ٨٦ صفحة في اليوم. وكان الصحابة يحزّبونه سبعة أحزاب، حزبًا كل ليلة.', 'Environ 86 pages par jour. Les Compagnons le divisaient en sept parties (hizb), une chaque nuit.') }] },
            { tip: t('Tie the reading to the prayers: a portion after each one, and the plan keeps itself.', 'اربط وردك بالصلوات: نصيب بعد كل صلاة، فيحفظ الوردُ نفسه.', 'Attache la lecture aux prières : une part après chacune, et le plan se tient tout seul.'), icon: 'lightbulb' }
        ]
    },
    {
        id: 'adab', icon: 'menu_book', title: t('The manners of reading', 'آداب التلاوة', 'Les bonnes manières de la lecture'),
        blocks: [
            { list: [
                t('Purity: touching the mushaf needs wudu according to most scholars; reading by heart or from a phone does not.', 'الطهارة: مسّ المصحف يشترط له الوضوء عند الجمهور، أما القراءة غيبًا أو من الهاتف فلا.', 'La pureté : toucher le Moushaf demande les ablutions selon la plupart des savants ; lire par cœur ou sur un téléphone, non.'),
                t('Seek refuge before reading (16:98), and say the basmala at the start of each surah except al-Tawba.', 'الاستعاذة قبل القراءة (النحل ٩٨)، والبسملة أول كل سورة إلا براءة.', 'Demander refuge avant de lire (16:98), et dire la basmala au début de chaque sourate sauf at-Tawba.'),
                t('Read slowly and clearly: “and recite the Quran with measured recitation” (73:4).', 'رتّل ولا تهذّ: ﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾ (المزمل ٤).', 'Lis lentement et clairement : « et récite le Coran lentement » (73:4).'),
                t('Reflect: it was sent down “that they may ponder its verses” (38:29). Stop at a verse that moves you and repeat it.', 'تدبّر: أُنزل ﴿لِيَدَّبَّرُوا آيَاتِهِ﴾ (ص ٢٩)، وقف عند آية تحرّك قلبك وردّدها.', 'Médite : il a été révélé « pour qu’ils méditent ses versets » (38:29). Arrête-toi sur un verset qui te touche et répète-le.'),
                t('Prostrate at the verses of sajda, if you can.', 'واسجد عند آيات السجدة إن استطعت.', 'Prosterne-toi aux versets de prosternation, si tu peux.')] }
        ]
    },
    {
        id: 'dua', icon: 'front_hand', title: t('The duʿa at the end of the Quran', 'دعاء ختم القرآن', 'L’invocation à la fin du Coran'),
        blocks: [
            { p: t('Finishing the Quran is a time when duʿa is hoped to be answered. Anas ibn Malik, when he finished it, gathered his family and children and made duʿa (al-Darimi, from Anas). No fixed wording is authentic from the Prophet ﷺ: ask with what you love, and these duʿas of the Quran and the Sunnah are the best to ask with.', 'ختم القرآن من مواطن رجاء الإجابة. وكان أنس بن مالك إذا ختم القرآن جمع أهله وولده فدعا (رواه الدارمي عن أنس). ولم تثبت عن النبي ﷺ صيغة محددة لدعاء الختم، فادعُ بما تحب، وخير ما يُدعى به أدعية القرآن والسنة.', 'Terminer le Coran est un moment où l’on espère l’exaucement. Anas ibn Malik, quand il le terminait, réunissait sa famille et ses enfants et faisait des invocations (ad-Darimi, d’Anas). Aucune formule fixe n’est authentique du Prophète ﷺ : demande ce que tu aimes, et ces invocations du Coran et de la Sunna sont les meilleures.') },
            { steps: [
                { title: t('Praise Allah', 'احمد الله', 'Loue Allah'), text: t('Thank Him for letting you finish His Book.', 'اشكره أن بلّغك ختم كتابه.', 'Remercie-Le de t’avoir permis de finir Son Livre.') },
                { title: t('Pray on the Prophet ﷺ', 'صلِّ على النبي ﷺ', 'Prie sur le Prophète ﷺ'), text: t('Begin with praise, then the prayer on him, then ask (Tirmidhi 3477).', 'ابدأ بالحمد ثم الصلاة عليه ثم سل (الترمذي ٣٤٧٧).', 'Commence par la louange, puis la prière sur lui, puis demande (Tirmidhi 3477).') },
                { title: t('Ask, for yourself and others', 'سل لنفسك ولغيرك', 'Demande, pour toi et pour les autres'), text: t('For you, your parents, your family and the Muslims, with certainty and without haste.', 'لك ولوالديك وأهلك والمسلمين، موقنًا بالإجابة غير مستعجل.', 'Pour toi, tes parents, ta famille et les musulmans, avec certitude et sans hâte.') }] },
            { h: t('From the Quran', 'من القرآن', 'Du Coran') },
            { verse: [2, 127, 128] },
            { verse: [3, 8] },
            { verse: [2, 201] },
            { verse: [2, 286] },
            { verse: [25, 74] },
            { h: t('From the Sunnah', 'من السنة', 'De la Sunna') },
            { hadith: { text: t('“O Allah, I am Your servant, son of Your servant, son of Your maidservant; my forelock is in Your hand… I ask You by every name that is Yours… to make the Quran the spring of my heart, the light of my chest, the removal of my sadness and the going of my worry.”', '«اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ… أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجِلَاءَ حُزْنِي، وَذَهَابَ هَمِّي».', '« Ô Allah, je suis Ton serviteur, fils de Ton serviteur, fils de Ta servante ; mon toupet est dans Ta main… Je Te demande par chaque nom qui est Tien… de faire du Coran le printemps de mon cœur, la lumière de ma poitrine, la dissipation de ma tristesse et le départ de mon souci. »'),
                ref: t('Ahmad 3712 (Ibn Masʿud), graded sahih', 'أحمد ٣٧١٢ (ابن مسعود)، وصححه الألباني', 'Ahmad 3712 (Ibn Masʿoud), jugé authentique') } },
            { hadith: { text: t('“O Allah, forgive me all my sins: the small and the great, the first and the last, the open and the secret.”', '«اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ».', '« Ô Allah, pardonne-moi tous mes péchés : les petits et les grands, les premiers et les derniers, les apparents et les cachés. »'),
                ref: t('Muslim 483', 'مسلم ٤٨٣', 'Mouslim 483') } },
            { hadith: { text: t('“O Allah, I ask You for guidance, piety, chastity and self-sufficiency.”', '«اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى، وَالْعَفَافَ وَالْغِنَى».', '« Ô Allah, je Te demande la guidée, la piété, la chasteté et la suffisance. »'),
                ref: t('Muslim 2721', 'مسلم ٢٧٢١', 'Mouslim 2721') } },
            { h: t('The well-known duʿa of the khatm', 'الدعاء المشهور عند الختم', 'L’invocation connue de la fin du Coran') },
            { p: t('Many people say: «اللَّهُمَّ ارْحَمْنِي بِالْقُرْآنِ، وَاجْعَلْهُ لِي إِمَامًا وَنُورًا وَهُدًى وَرَحْمَةً، اللَّهُمَّ ذَكِّرْنِي مِنْهُ مَا نَسِيتُ، وَعَلِّمْنِي مِنْهُ مَا جَهِلْتُ، وَارْزُقْنِي تِلَاوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ، وَاجْعَلْهُ لِي حُجَّةً يَا رَبَّ الْعَالَمِينَ». Its meaning is good and you may ask with it, but it has no authentic chain to the Prophet ﷺ, so do not say it as his words. The long printed “duʿa of khatm al-Quran” attributed to Ibn Taymiyya is not established from him either.', 'يقول كثير من الناس: «اللَّهُمَّ ارْحَمْنِي بِالْقُرْآنِ، وَاجْعَلْهُ لِي إِمَامًا وَنُورًا وَهُدًى وَرَحْمَةً، اللَّهُمَّ ذَكِّرْنِي مِنْهُ مَا نَسِيتُ، وَعَلِّمْنِي مِنْهُ مَا جَهِلْتُ، وَارْزُقْنِي تِلَاوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ، وَاجْعَلْهُ لِي حُجَّةً يَا رَبَّ الْعَالَمِينَ». ومعناه حسن ولا بأس أن تدعو به، لكنه لا يثبت بإسناد صحيح عن النبي ﷺ فلا يُنسب إليه. وكذلك «دعاء ختم القرآن» الطويل المطبوع منسوبًا إلى ابن تيمية لا تثبت نسبته إليه.', 'Beaucoup disent : «اللَّهُمَّ ارْحَمْنِي بِالْقُرْآنِ، وَاجْعَلْهُ لِي إِمَامًا وَنُورًا وَهُدًى وَرَحْمَةً، اللَّهُمَّ ذَكِّرْنِي مِنْهُ مَا نَسِيتُ، وَعَلِّمْنِي مِنْهُ مَا جَهِلْتُ، وَارْزُقْنِي تِلَاوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ، وَاجْعَلْهُ لِي حُجَّةً يَا رَبَّ الْعَالَمِينَ». Son sens est bon et tu peux l’utiliser, mais il n’a pas de chaîne authentique jusqu’au Prophète ﷺ : ne le présente pas comme ses paroles. La longue « invocation de la fin du Coran » imprimée au nom d’Ibn Taymiyya ne lui est pas établie non plus.') },
            { tip: t('Then begin again: the best of deeds is the one that never stops. Many of the salaf began a new khatma as soon as they finished one.', 'ثم ابدأ ختمة جديدة: خير العمل ما دام، وكان كثير من السلف إذا ختم شرع في ختمة أخرى.', 'Puis recommence : la meilleure des œuvres est celle qui ne s’arrête pas. Beaucoup de salaf commençaient une nouvelle lecture dès qu’ils en finissaient une.'), icon: 'replay' },
            { links: [{ href: '/al-mushaf-ash-sharif/', icon: 'auto_stories', label: t('Read in the Mushaf', 'اقرأ في المصحف', 'Lire dans le Moushaf') }, { href: '/adiya-min-al-quran/', icon: 'front_hand', label: t('Duʿas from the Quran', 'أدعية من القرآن', 'Invocations du Coran') }, { href: '/adab-ad-dua/', icon: 'volunteer_activism', label: t('The manners of duʿa', 'آداب الدعاء', 'Les règles de la douʿa') }] }
        ]
    }
] };

// Khatma planner: finish the Quran in a number of days, counted in pages, juz or hizb.
// Inspired by falah.io's Khatam planner (MIT). The plan is kept on this device only
// (localStorage "bb.khatma": { unit, days, start: "2026-10-25", log: { "2026-10-25": 4 } }).
// The log is the only record of progress: the total, the streak and the week are derived
// from it. Today's portion is what remains spread over the days left, so a missed day
// is absorbed instead of making the plan unreachable.
const KEY = 'khatma';
const MAX_DAYS = 365;
const PRESETS = [7, 30, 90, 365];
const UNITS = ['page', 'juz', 'hizb'];
const TOTAL = { page: 604, juz: 30, hizb: 60 };
// First page of each hizb in the Madani mushaf (every other one starts a juz).
const HIZB_PAGES = [1, 11, 22, 32, 42, 51, 62, 72, 82, 92, 102, 111, 121, 132, 142, 151, 162, 173, 182, 192,
    201, 212, 222, 231, 242, 252, 262, 272, 282, 292, 302, 312, 322, 332, 342, 352, 362, 371, 382, 392,
    402, 413, 422, 431, 442, 451, 462, 472, 482, 491, 502, 513, 522, 531, 542, 553, 562, 572, 582, 591];
const JUZ_PAGES = HIZB_PAGES.filter((_, i) => i % 2 === 0);
const STARTS = { juz: JUZ_PAGES, hizb: HIZB_PAGES };

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
// Local noon, so a daylight-saving shift never moves a day.
const fromKey = key => {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1, 12);
};
const addDays = (key, n) => {
    const d = fromKey(key);
    d.setDate(d.getDate() + n);
    return dayKey(d);
};
const daysBetween = (from, to) => Math.round((fromKey(to) - fromKey(from)) / 86400000);

/** First and last mushaf page of unit number n. */
function pagesOf(unit, n) {
    if (unit === 'page') return [n, n];
    const starts = STARTS[unit];
    return [starts[n - 1], (starts[n] ?? TOTAL.page + 1) - 1];
}

/** The unit number a mushaf page falls in. */
function unitOfPage(unit, page) {
    if (unit === 'page') return page;
    return STARTS[unit].filter(p => p <= page).length;
}

const asPages = (unit, n) => (unit === 'page' ? n : Math.round((n * TOTAL.page) / TOTAL[unit]));

function loadPlan() {
    const p = store.get(KEY, null);
    if (!p || !UNITS.includes(p.unit) || !(p.days >= 1) || typeof p.start !== 'string') return null;
    return { unit: p.unit, days: Math.round(p.days), start: p.start, log: p.log || {} };
}

const doneOf = plan => clamp(Object.values(plan.log).reduce((s, n) => s + (n || 0), 0), 0, TOTAL[plan.unit]);

/** Move the running total to `target`: reading is written into today, undoing takes from the latest days. */
function setDone(plan, target, today = dayKey()) {
    const log = { ...plan.log };
    let diff = clamp(Math.round(target), 0, TOTAL[plan.unit]) - doneOf(plan);
    if (diff === 0) return plan;
    if (diff > 0) log[today] = (log[today] || 0) + diff;
    else {
        for (const key of Object.keys(log).sort().reverse()) {
            if (diff === 0) break;
            const take = Math.min(log[key], -diff);
            log[key] -= take;
            diff += take;
            if (log[key] <= 0) delete log[key];
        }
    }
    return { ...plan, log };
}

/** Days in a row with some reading. An unread today does not break the run yet. */
function streakOf(log, today = dayKey()) {
    let n = 0;
    let cursor = log[today] > 0 ? today : addDays(today, -1);
    while (log[cursor] > 0) {
        n++;
        cursor = addDays(cursor, -1);
    }
    return n;
}

function planStats(plan, today = dayKey()) {
    const total = TOTAL[plan.unit];
    const done = doneOf(plan);
    const remaining = total - done;
    const elapsed = daysBetween(plan.start, today);
    const day = clamp(elapsed + 1, 1, plan.days);
    const daysLeft = clamp(plan.days - elapsed, 0, plan.days);
    // Today's portion is fixed from where the day started, so reading part of it
    // shortens what is left of it rather than the portion itself.
    const doneToday = Math.min(plan.log[today] || 0, done);
    const outstanding = total - (done - doneToday);
    const todayTarget = outstanding === 0 ? 0 : daysLeft > 0 ? Math.ceil(outstanding / daysLeft) : outstanding;
    const average = done / day;
    // Anywhere between last night's and tonight's point of the schedule is on track.
    const byYesterday = Math.min(total, Math.round((total * (day - 1)) / plan.days));
    const byTonight = Math.min(total, Math.round((total * day) / plan.days));
    return {
        total, done, remaining, day, daysLeft, todayTarget, doneToday,
        percent: (done / total) * 100,
        perDay: Math.ceil(total / plan.days),
        todayLeft: Math.max(0, todayTarget - doneToday),
        from: Math.min(done + 1, total),
        to: Math.min(done - doneToday + todayTarget, total),
        drift: done > byTonight ? done - byTonight : done < byYesterday ? done - byYesterday : 0,
        streak: streakOf(plan.log, today),
        finished: remaining === 0,
        endDate: addDays(plan.start, plan.days - 1),
        paceDate: average > 0 ? addDays(today, Math.ceil(remaining / average)) : null
    };
}

const plural = (one, two, few, many) => ({ one, two, few, many });

// Activity history counts the units read, not each change of the plan.
countOwnActivity(KEY);

export class KhatmaApp extends I18nElement {
    static properties = {
        plan: { state: true }, editing: { state: true }, confirming: { state: true }, form: { state: true },
        pages: { state: true }, surahs: { state: true }
    };

    static strings = {
        en: {
            intro: 'Choose how long you want to take: the planner splits the mushaf into a daily portion you can open and read straight away. If you miss a day or read ahead, what is left is spread again over the days that remain.',
            setupTitle: 'Plan your khatma', readBy: 'Count my reading in',
            unitsLabel_page: 'Pages', unitsLabel_juz: 'Juz', unitsLabel_hizb: 'Hizb',
            unitName_page: 'pages', unitName_juz: 'juz', unitName_hizb: 'hizb',
            unitOne_page: 'Page', unitOne_juz: 'Juz', unitOne_hizb: 'Hizb',
            n_page: { one: '1 page', other: '{n} pages' }, n_juz: { one: '1 juz', other: '{n} juz' }, n_hizb: { one: '1 hizb', other: '{n} hizb' },
            goalType: 'Set the length', byDays: 'Number of days', byDate: 'Target date', presets: 'Common plans',
            p7: 'A week', p30: 'A month', p90: '3 months', p365: 'A year',
            totalDays: 'Days to finish', startDate: 'Start on', endDate: 'Finish by', aDay: 'a day',
            aboutPages: { one: 'about 1 page a day', other: 'about {n} pages a day' },
            perPrayer: { one: '≈ 1 page after each prayer', other: '≈ {n} pages after each prayer' },
            myKhatma: 'My khatma', finishesOn: 'Finishes on', startKhatma: 'Start this khatma', keepPlan: 'Keep the current plan',
            savedLocally: 'Kept only on this device.',
            invalidDate: 'The finish date has to come after the start date.',
            tooFast: 'A khatma needs at least one day.', tooSlow: 'Try a shorter plan: 365 days is the longest you can set.',
            ofTotal: '{a} of {b}', dayOf: 'Day {a} of {b}',
            daysLeft: { one: '1 day left', other: '{n} days left' }, overdue: 'Past the target date',
            onTrack: 'On track', ahead: '{x} ahead', behind: '{x} behind',
            todayPortion: 'Today’s portion', todayDone: 'Today’s portion is done', readToday: '{x} today',
            fromTo: 'From {a} to {b}', readNow: 'Read now', readAhead: 'Read ahead', markRead: 'Mark {x} as read',
            undo: 'One less', more: 'One more',
            finishedTitle: 'Khatma complete', finishedBody: 'You have read the Quran from cover to cover. May Allah accept it from you.',
            newKhatma: 'Start a new khatma', khatmDua: 'The duʿa of the khatm', resumeTitle: 'You were reading', syncFromReader: 'Count up to {u} {n} as read',
            thisWeek: 'This week', streak: { one: '1 day in a row', other: '{n} days in a row' },
            atThisPace: 'At this pace', nothingYet: 'Nothing logged yet',
            changePlan: 'Change plan', deletePlan: 'Delete plan', deleteConfirm: 'Delete this plan and all its progress?', keep: 'Keep it',
            progress: 'Day {a} of {b}'
        },
        ar: {
            intro: 'اختر المدة التي تريد أن تختم فيها، فيقسّم لك المخطط المصحف وِردًا يوميًا تفتحه وتقرؤه في الحال. وإن فاتك يوم أو تقدّمت، أُعيد توزيع ما بقي على الأيام الباقية.',
            setupTitle: 'خطّط لختمتك', readBy: 'احسب قراءتي بـ',
            unitsLabel_page: 'الصفحات', unitsLabel_juz: 'الأجزاء', unitsLabel_hizb: 'الأحزاب',
            unitName_page: 'صفحة', unitName_juz: 'جزء', unitName_hizb: 'حزب',
            unitOne_page: 'صفحة', unitOne_juz: 'الجزء', unitOne_hizb: 'الحزب',
            n_page: plural('صفحة واحدة', 'صفحتان', '{n} صفحات', '{n} صفحة'),
            n_juz: plural('جزء واحد', 'جزءان', '{n} أجزاء', '{n} جزءًا'),
            n_hizb: plural('حزب واحد', 'حزبان', '{n} أحزاب', '{n} حزبًا'),
            goalType: 'حدّد المدة', byDays: 'بعدد الأيام', byDate: 'بتاريخ الختم', presets: 'خطط شائعة',
            p7: 'أسبوع', p30: 'شهر', p90: '٣ أشهر', p365: 'سنة',
            totalDays: 'عدد أيام الختمة', startDate: 'تاريخ البدء', endDate: 'تاريخ الختم', aDay: 'في اليوم',
            aboutPages: plural('نحو صفحة واحدة يوميًا', 'نحو صفحتين يوميًا', 'نحو {n} صفحات يوميًا', 'نحو {n} صفحة يوميًا'),
            perPrayer: plural('≈ صفحة واحدة بعد كل صلاة', '≈ صفحتان بعد كل صلاة', '≈ {n} صفحات بعد كل صلاة', '≈ {n} صفحة بعد كل صلاة'),
            myKhatma: 'ختمتي', finishesOn: 'الختم يوم', startKhatma: 'ابدأ هذه الختمة', keepPlan: 'الإبقاء على الخطة الحالية',
            savedLocally: 'تُحفظ على هذا الجهاز فقط.',
            invalidDate: 'يجب أن يكون تاريخ الختم بعد تاريخ البدء.',
            tooFast: 'لا بدّ للختمة من يوم واحد على الأقل.', tooSlow: 'اختر مدة أقصر: أطول خطة ممكنة ٣٦٥ يومًا.',
            ofTotal: '{a} من {b}', dayOf: 'اليوم {a} من {b}',
            daysLeft: plural('بقي يوم واحد', 'بقي يومان', 'بقيت {n} أيام', 'بقي {n} يومًا'), overdue: 'تجاوزت تاريخ الختم',
            onTrack: 'أنت في الموعد', ahead: 'متقدّم بـ{x}', behind: 'متأخّر بـ{x}',
            todayPortion: 'وِرد اليوم', todayDone: 'أتممت وِرد اليوم', readToday: '{x} اليوم',
            fromTo: 'من {a} إلى {b}', readNow: 'اقرأ الآن', readAhead: 'تابع القراءة', markRead: 'سجّل {x}',
            undo: 'أنقص واحدًا', more: 'زد واحدًا',
            finishedTitle: 'تمّت الختمة', finishedBody: 'قرأت القرآن كاملًا من أوله إلى آخره. تقبّل الله منك.',
            newKhatma: 'ابدأ ختمة جديدة', khatmDua: 'دعاء الختم', resumeTitle: 'توقّفت عند', syncFromReader: 'اعتبر ما قرأته حتى {u} {n}',
            thisWeek: 'هذا الأسبوع', streak: plural('مواظبة يوم واحد', 'مواظبة يومين', 'مواظبة {n} أيام', 'مواظبة {n} يومًا'),
            atThisPace: 'بهذه الوتيرة', nothingYet: 'لم تسجّل قراءة بعد',
            changePlan: 'تعديل الخطة', deletePlan: 'حذف الخطة', deleteConfirm: 'هل تحذف هذه الخطة وكل تقدّمها؟', keep: 'الإبقاء عليها',
            progress: 'اليوم {a} من {b}'
        },
        fr: {
            intro: 'Choisissez en combien de temps lire le Coran : le planificateur découpe le mushaf en une portion quotidienne à ouvrir et lire aussitôt. Si vous manquez un jour ou prenez de l’avance, le reste est réparti à nouveau sur les jours restants.',
            setupTitle: 'Planifiez votre khatma', readBy: 'Compter ma lecture en',
            unitsLabel_page: 'Pages', unitsLabel_juz: 'Juz', unitsLabel_hizb: 'Hizb',
            unitName_page: 'pages', unitName_juz: 'juz', unitName_hizb: 'hizb',
            unitOne_page: 'Page', unitOne_juz: 'Juz', unitOne_hizb: 'Hizb',
            n_page: { one: '{n} page', other: '{n} pages' }, n_juz: { one: '{n} juz', other: '{n} juz' }, n_hizb: { one: '{n} hizb', other: '{n} hizb' },
            goalType: 'Fixer la durée', byDays: 'Nombre de jours', byDate: 'Date cible', presets: 'Plans courants',
            p7: 'Une semaine', p30: 'Un mois', p90: '3 mois', p365: 'Un an',
            totalDays: 'Jours pour terminer', startDate: 'Début le', endDate: 'Fin le', aDay: 'par jour',
            aboutPages: { one: 'environ 1 page par jour', other: 'environ {n} pages par jour' },
            perPrayer: { one: '≈ 1 page après chaque prière', other: '≈ {n} pages après chaque prière' },
            myKhatma: 'Ma khatma', finishesOn: 'Se termine le', startKhatma: 'Commencer cette khatma', keepPlan: 'Garder le plan actuel',
            savedLocally: 'Gardé seulement sur cet appareil.',
            invalidDate: 'La date de fin doit venir après la date de début.',
            tooFast: 'Une khatma demande au moins un jour.', tooSlow: 'Choisissez un plan plus court : 365 jours au maximum.',
            ofTotal: '{a} sur {b}', dayOf: 'Jour {a} sur {b}',
            daysLeft: { one: '{n} jour restant', other: '{n} jours restants' }, overdue: 'Date cible dépassée',
            onTrack: 'Dans les temps', ahead: '{x} d’avance', behind: '{x} de retard',
            todayPortion: 'Portion du jour', todayDone: 'Portion du jour terminée', readToday: '{x} aujourd’hui',
            fromTo: 'De {a} à {b}', readNow: 'Lire maintenant', readAhead: 'Lire la suite', markRead: 'Marquer {x} comme lu',
            undo: 'Un de moins', more: 'Un de plus',
            finishedTitle: 'Khatma terminée', finishedBody: 'Vous avez lu le Coran du début à la fin. Qu’Allah l’accepte de vous.',
            newKhatma: 'Commencer une nouvelle khatma', khatmDua: 'L’invocation de la fin', resumeTitle: 'Vous lisiez', syncFromReader: 'Compter jusqu’à {u} {n} comme lu',
            thisWeek: 'Cette semaine', streak: { one: '{n} jour de suite', other: '{n} jours de suite' },
            atThisPace: 'À ce rythme', nothingYet: 'Rien de noté pour l’instant',
            changePlan: 'Modifier le plan', deletePlan: 'Supprimer le plan', deleteConfirm: 'Supprimer ce plan et toute sa progression ?', keep: 'Le garder',
            progress: 'Jour {a} sur {b}'
        }
    };

    static styles = [base, css`
        :host { display: block; min-height: 100vh; --c: var(--bb-success); }
        .info { max-width: 720px; margin: 0 auto; padding: 0 var(--bb-gutter) 48px; }
        /* The guide follows the tool: no end-of-page space between them. */
        main:has(+ .info) { padding-bottom: 8px; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .note { color: var(--bb-muted); text-align: center; line-height: 1.7; }
        .note { font-size: .85rem; }
        h2 { font-size: var(--bb-h2, 1.05rem); }
        .form { padding: 16px; display: grid; gap: 16px; }
        .field { display: grid; gap: 6px; }
        .field > span { font-size: .85rem; font-weight: 600; color: var(--bb-muted); }
        .field small { color: var(--bb-muted); font-size: .8rem; }
        .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .chips { display: flex; flex-wrap: wrap; gap: 8px; }
        input { width: 100%; min-height: 44px; padding: 0 12px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border);
            background: var(--bb-surface); color: var(--bb-text); font-size: 1rem; font-variant-numeric: tabular-nums; }
        input:focus { outline: 0; border-color: var(--c); }
        input[aria-invalid="true"] { border-color: var(--bb-danger); }
        .chip.active { background: var(--c); border-color: var(--c); }
        .preview { padding: 22px 18px; border-radius: var(--bb-radius); background: var(--c); color: #fff; display: grid; gap: 16px; text-align: center; }
        .preview .big { font-size: 3.4rem; font-weight: 700; line-height: 1; font-variant-numeric: tabular-nums; }
        .preview .sub { opacity: .85; font-size: .9rem; }
        .preview ul { list-style: none; display: grid; gap: 8px; padding: 12px 14px; border-radius: var(--bb-radius-sm); background: rgb(0 0 0 / .15); text-align: start; font-size: .92rem; }
        .preview li { display: flex; align-items: center; gap: 10px; }
        .preview li .icon { font-size: 18px; opacity: .85; }
        .preview .btn { background: #fff; color: var(--ct); }
        .preview .btn:hover { background: #f1f1f1; }
        .preview .link { color: #fff; opacity: .85; text-decoration: underline; font-size: .9rem; justify-self: center; }
        .preview .error { display: grid; justify-items: center; gap: 10px; padding: 28px 0; font-weight: 600; }
        .preview .error .icon { font-size: 40px; }

        .summary { padding: 18px; display: flex; align-items: center; gap: 20px; flex-wrap: wrap; justify-content: center; position: relative; }
        .summary .share { position: absolute; top: 8px; inset-inline-end: 8px; }
        .ring { --p: 0; width: 128px; height: 128px; border-radius: 50%; flex: none; display: grid; place-items: center; font-size: 1.7rem; font-weight: 700;
            background: radial-gradient(closest-side, var(--bb-elevated) 80%, transparent 82% 100%), conic-gradient(var(--c) calc(var(--p) * 1%), var(--bb-surface-2) 0); }
        .summary .info { flex: 1; min-width: 220px; display: grid; gap: 10px; }
        .status { justify-self: start; display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 999px; font-size: .88rem; font-weight: 600;
            background: color-mix(in srgb, var(--c) 15%, transparent); color: var(--ct); }
        .status.warn { background: color-mix(in srgb, #c58a1b 18%, transparent); color: #b07400; }
        .status .icon { font-size: 18px; }
        .total { font-size: 1.35rem; font-weight: 700; }
        .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
        .stats dt { font-size: .78rem; color: var(--bb-muted); }
        .stats dd { font-weight: 600; font-size: .92rem; }

        .today { padding: 18px; display: grid; gap: 14px; border-color: color-mix(in srgb, var(--c) 35%, var(--bb-border));
            background: color-mix(in srgb, var(--c) 7%, var(--bb-elevated)); }
        .today .head { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 8px; }
        .today small { color: var(--bb-muted); }
        .today .range { font-size: 1.6rem; font-weight: 700; }
        .today .verses { color: var(--bb-muted); font-size: .9rem; }
        .done-today { display: inline-flex; align-items: center; gap: 4px; color: var(--ct); font-weight: 600; font-size: .9rem; }
        .done-today .icon { font-size: 18px; }
        .actions { display: flex; gap: 10px; flex-wrap: wrap; }
        .actions .btn { flex: 1; min-width: 160px; }
        .btn.main { background: var(--c); }
        .stepper { display: flex; align-items: center; justify-content: center; gap: 10px; color: var(--bb-muted); font-size: .9rem; font-variant-numeric: tabular-nums; }
        .stepper .icon-btn { width: 34px; height: 34px; border: 1px solid var(--bb-border); }
        .stepper .icon-btn:disabled { opacity: .4; cursor: not-allowed; }

        .finished { padding: 26px 18px; text-align: center; display: grid; gap: 10px; justify-items: center; }
        .finished .row { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
        .finished > .icon { font-size: 42px; color: var(--ct); }
        .finished p { color: var(--bb-muted); max-width: 420px; line-height: 1.7; }

        .resume { padding: 14px 16px; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
        .resume > .icon { color: var(--ct); }
        .resume span:not(.icon) { flex: 1; display: grid; }
        .resume small { color: var(--bb-muted); font-size: .8rem; }

        .week { padding: 16px; display: grid; gap: 12px; }
        .week .head { display: flex; justify-content: space-between; align-items: center; }
        .streak { display: inline-flex; align-items: center; gap: 4px; color: #d0702a; font-weight: 600; font-size: .88rem; }
        .streak .icon { font-size: 18px; }
        .bars { display: flex; gap: 8px; height: 110px; align-items: stretch; }
        .bar { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .bar .track { flex: 1; width: 100%; display: flex; align-items: flex-end; border-radius: var(--bb-radius-sm); background: var(--bb-surface-2); overflow: hidden; }
        .bar .fill { width: 100%; border-radius: var(--bb-radius-sm); background: color-mix(in srgb, var(--c) 45%, var(--bb-surface-2)); transition: height .4s ease-out; }
        .bar .fill.met { background: var(--c); }
        .bar small { font-size: .7rem; color: var(--bb-muted); text-transform: uppercase; }
        .bar small.now { color: var(--bb-text); font-weight: 700; }

        .footer { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; font-size: .9rem; color: var(--bb-muted); }
        .footer button { display: inline-flex; align-items: center; gap: 6px; color: inherit; }
        .footer button:hover { color: var(--bb-text); }
        .footer .danger { color: var(--bb-danger); font-weight: 600; }
        .footer .icon { font-size: 18px; }
        @media (max-width: 480px) { .stats { grid-template-columns: 1fr 1fr; } }
    `];

    constructor() {
        super();
        this.plan = loadPlan();
        this.editing = false;
        this.confirming = false;
        this.form = null;
        this.pages = null;
        this.surahs = null;
    }

    connectedCallback() {
        super.connectedCallback();
        // Only used to name the verses of a portion and to open it in the reader.
        Promise.all([fetchJson('/api/quran/pages.json'), fetchJson('/api/quran/surahs.json')])
            .then(([p, s]) => {
                this.pages = p.pages;
                this.surahs = s.surahs;
            })
            .catch(() => {});
    }

    commit(plan) {
        this.plan = plan;
        if (plan) store.set(KEY, plan);
        else store.remove(KEY);
        if (plan) {
            const s = planStats(plan);
            saveProgress(KEY, {
                ar: this.fmtFor('ar', 'progress', s, plan), en: this.fmtFor('en', 'progress', s, plan), fr: this.fmtFor('fr', 'progress', s, plan)
            }, '/mukhattat-al-khatma/');
        }
    }

    fmtFor(lang, key, s, plan) {
        return KhatmaApp.strings[lang][key].replace('{a}', num(s.day, lang)).replace('{b}', num(plan.days, lang));
    }

    count(unit, n) {
        return this.tn(`n_${unit}`, n);
    }

    fmtDay(key) {
        return new Intl.DateTimeFormat(this.locale('gregory'), { day: 'numeric', month: 'short', year: 'numeric' }).format(fromKey(key));
    }

    /* ── setup ─────────────────────────────────────────── */

    defaultForm(current) {
        const today = dayKey();
        const days = current?.days ?? 30;
        return { unit: current?.unit ?? 'page', mode: 'days', days, start: today, end: addDays(today, days - 1) };
    }

    openSetup(current) {
        this.form = this.defaultForm(current);
        this.editing = true;
    }

    setForm(change) {
        this.form = { ...(this.form ?? this.defaultForm(null)), ...change };
    }

    renderSetup() {
        const f = this.form ?? this.defaultForm(null);
        const today = dayKey();
        const length = f.mode === 'days' ? Number(f.days) : daysBetween(f.start, f.end) + 1;
        const error = f.mode === 'date' && (!f.start || !f.end || daysBetween(f.start, f.end) < 0) ? this.t('invalidDate')
            : !(length >= 1) ? this.t('tooFast')
            : length > MAX_DAYS ? this.t('tooSlow') : '';
        const total = TOTAL[f.unit];
        const perDay = error ? 0 : Math.ceil(total / length);
        const pages = asPages(f.unit, perDay);
        const finish = f.mode === 'days' ? addDays(today, Math.max(0, length - 1)) : f.end;
        const current = this.editing ? this.plan : null;
        // Changing only the length keeps what was read; another unit, or a new khatma after finishing, starts at zero.
        const keepLog = current && current.unit === f.unit && doneOf(current) < total;
        const start = () => {
            this.commit({ unit: f.unit, days: Math.round(length), start: f.mode === 'days' ? today : f.start, log: keepLog ? current.log : {} });
            this.editing = false;
            this.form = null;
        };
        return html`
            ${current ? '' : html`<p class="intro">${this.t('intro')}</p>`}
            <section class="form card">
                <h2>${this.t('setupTitle')}</h2>
                <div class="field">
                    <span>${this.t('readBy')}</span>
                    <div class="seg">
                        ${UNITS.map(u => html`<button aria-pressed=${f.unit === u} @click=${() => this.setForm({ unit: u })}>${this.t(`unitsLabel_${u}`)}</button>`)}
                    </div>
                    <small>${this.count(f.unit, total)}</small>
                </div>
                <div class="field">
                    <span>${this.t('goalType')}</span>
                    <div class="seg">
                        <button aria-pressed=${f.mode === 'days'} @click=${() => this.setForm({ mode: 'days' })}>${icon('tag')}<span>${this.t('byDays')}</span></button>
                        <button aria-pressed=${f.mode === 'date'} @click=${() => this.setForm({ mode: 'date' })}>${icon('event')}<span>${this.t('byDate')}</span></button>
                    </div>
                </div>
                ${f.mode === 'days' ? html`
                    <div class="field">
                        <span>${this.t('presets')}</span>
                        <div class="chips">
                            ${PRESETS.map(n => html`<button class="chip ${Number(f.days) === n ? 'active' : ''}" aria-pressed=${Number(f.days) === n}
                                @click=${() => this.setForm({ days: n })}>${this.t(`p${n}`)}</button>`)}
                        </div>
                    </div>
                    <label class="field"><span>${this.t('totalDays')}</span>
                        <input type="number" min="1" max=${MAX_DAYS} inputmode="numeric" dir="ltr" .value=${String(f.days)}
                            aria-invalid=${error ? 'true' : 'false'} @input=${e => this.setForm({ days: e.target.value })} /></label>
                ` : html`
                    <div class="pair">
                        <label class="field"><span>${this.t('startDate')}</span>
                            <input type="date" dir="ltr" .value=${f.start} @input=${e => this.setForm({ start: e.target.value })} /></label>
                        <label class="field"><span>${this.t('endDate')}</span>
                            <input type="date" dir="ltr" min=${f.start} .value=${f.end} aria-invalid=${error ? 'true' : 'false'}
                                @input=${e => this.setForm({ end: e.target.value })} /></label>
                    </div>
                `}
            </section>
            <section class="preview" aria-live="polite">
                ${error ? html`<p class="error">${icon('error')}${error}</p>` : html`
                    <div>
                        <div class="big">${this.num(perDay)}</div>
                        <div>${this.t(`unitName_${f.unit}`)} ${this.t('aDay')}</div>
                        ${f.unit !== 'page' ? html`<div class="sub">${this.tn('aboutPages', pages)}</div>` : ''}
                    </div>
                    <ul>
                        <li>${icon('mosque')}${this.tn('perPrayer', Math.ceil(pages / 5))}</li>
                        <li>${icon('flag')}${this.t('finishesOn')} ${this.fmtDay(finish)}</li>
                        <li>${icon('menu_book')}${this.count(f.unit, total)}</li>
                    </ul>
                    <button class="btn" @click=${start}>${icon('play_arrow', 'flip')}${this.t('startKhatma')}</button>
                    ${current ? html`<button class="link" @click=${() => { this.editing = false; this.form = null; }}>${this.t('keepPlan')}</button>` : ''}
                    <p class="sub">${this.t('savedLocally')}</p>
                `}
            </section>
        `;
    }

    /* ── tracker ───────────────────────────────────────── */

    move(to) {
        const before = doneOf(this.plan);
        this.commit(setDone(this.plan, to));
        const n = doneOf(this.plan) - before;
        const unit = this.plan.unit;
        if (n > 0) logActivity(KEY, n, { label: this.t(`unitOne_${unit}`) + ' ' + this.num(doneOf(this.plan)), url: '/mukhattat-al-khatma/' });
    }

    /** Surah and verse at the start of a page, as [chapter, verse]. */
    pageStart(page) {
        const p = this.pages?.[page - 1];
        return p ? [p[0], p[1]] : null;
    }

    verseLabel(c, v) {
        const s = this.surahs?.[c - 1];
        if (!s) return '';
        return verseRef(s, v, v, this.lang);
    }

    /** "From al-Baqara 2:6 to al-Baqara 2:29" for units from..to. */
    versesOf(unit, from, to) {
        if (!this.pages || !this.surahs) return '';
        const first = this.pages[pagesOf(unit, from)[0] - 1];
        const last = this.pages[pagesOf(unit, to)[1] - 1];
        return this.t('fromTo', { a: this.verseLabel(first[0], first[1]), b: this.verseLabel(last[2], last[3]) });
    }

    readerLink(unit, n) {
        const start = this.pageStart(pagesOf(unit, n)[0]);
        if (!start) return '/al-quran-al-karim/';
        return start[1] > 1 ? `/al-quran-al-karim/?chapter=${start[0]}&verse=${start[1]}` : `/al-quran-al-karim/?chapter=${start[0]}`;
    }

    /** The page last opened in the Quran reader or the memorisation mushaf, whichever is more recent. */
    bookmarkPage() {
        const all = store.get('progress', {});
        const found = [];
        for (const app of ['quran', 'hifz']) {
            const p = all[app];
            if (!p?.url) continue;
            const q = new URLSearchParams(p.url.split('?')[1] || '');
            if (app === 'hifz') found.push({ at: p.at, page: Number(q.get('page')) || 1 });
            else if (this.pages && Number(q.get('chapter'))) {
                const c = Number(q.get('chapter')), v = Number(q.get('verse')) || 1;
                const i = this.pages.findLastIndex(([sc, sv]) => sc < c || (sc === c && sv <= v));
                if (i >= 0) found.push({ at: p.at, page: i + 1 });
            }
        }
        return found.sort((a, b) => b.at - a.at)[0]?.page ?? 0;
    }

    renderTracker() {
        const plan = this.plan;
        const s = planStats(plan);
        const unit = plan.unit;
        const one = this.t(`unitOne_${unit}`);
        const range = (a, b) => (a === b ? `${one} ${this.num(a)}` : `${one} ${this.num(a)}–${this.num(b)}`);
        const page = this.bookmarkPage();
        const bookmark = page ? unitOfPage(unit, page) : 0;
        const status = s.finished ? { cls: '', icon: 'check_circle', text: this.t('finishedTitle') }
            : s.drift >= 0 ? { cls: '', icon: 'trending_up', text: s.drift > 0 ? this.t('ahead', { x: this.count(unit, s.drift) }) : this.t('onTrack') }
            : { cls: 'warn', icon: 'trending_down', text: this.t('behind', { x: this.count(unit, -s.drift) }) };
        const today = dayKey();
        const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
        const peak = Math.max(s.perDay, ...week.map(d => plan.log[d] || 0));
        const weekday = new Intl.DateTimeFormat(this.locale('gregory'), { weekday: 'narrow' });
        const doneFrom = s.to - s.todayTarget + 1;

        return html`
            <section class="summary card">
                <button class="icon-btn share" title=${this.t('share')} aria-label=${this.t('share')} @click=${() => shareContent({
                    title: this.t('myKhatma'),
                    text: [`${this.t('myKhatma')} · ${this.num(Math.round(s.percent))}%`, this.t('ofTotal', { a: this.num(s.done), b: this.count(unit, s.total) }),
                        `${this.t('finishesOn')} ${this.fmtDay(s.endDate)}`].join('\n'),
                    url: `${location.origin}/mukhattat-al-khatma/`
                })}>${icon('share')}</button>
                <span class="ring" style="--p:${Math.min(100, s.percent)}" role="img" aria-label="${Math.round(s.percent)}%">${this.num(Math.round(s.percent))}%</span>
                <div class="info">
                    <span class="status ${status.cls}">${icon(status.icon)}${status.text}</span>
                    <span class="total">${this.t('ofTotal', { a: this.num(s.done), b: this.count(unit, s.total) })}</span>
                    <dl class="stats">
                        <div><dt>${this.t('dayOf', { a: this.num(s.day), b: this.num(plan.days) })}</dt>
                            <dd>${s.daysLeft > 0 ? this.tn('daysLeft', s.daysLeft) : this.t('overdue')}</dd></div>
                        <div><dt>${this.t('finishesOn')}</dt><dd>${this.fmtDay(s.endDate)}</dd></div>
                        <div><dt>${this.t('atThisPace')}</dt><dd>${s.paceDate ? this.fmtDay(s.paceDate) : this.t('nothingYet')}</dd></div>
                    </dl>
                </div>
            </section>

            ${s.finished ? html`
                <section class="finished card">
                    ${icon('auto_awesome', 'fill')}
                    <h2>${this.t('finishedTitle')}</h2>
                    <p>${this.t('finishedBody')}</p>
                    <div class="row">
                        <button class="btn" @click=${() => this.renderRoot.querySelector('bb-guide')?.jump('dua')}>${icon('front_hand')}${this.t('khatmDua')}</button>
                        <button class="btn main" @click=${() => this.openSetup(plan)}>${icon('restart_alt')}${this.t('newKhatma')}</button>
                    </div>
                </section>
            ` : html`
                <section class="today card">
                    <div class="head">
                        <div>
                            <small>${this.t('todayPortion')}</small>
                            <div class="range">${s.todayLeft === 0 ? this.t('todayDone') : range(s.from, s.to)}</div>
                            <div class="verses">${s.todayLeft === 0 ? range(doneFrom, s.to) : this.versesOf(unit, s.from, s.to)}</div>
                            ${s.todayLeft > 0 && unit !== 'page' ? html`<div class="verses">${this.tn('aboutPages', asPages(unit, s.todayLeft))}</div>` : ''}
                        </div>
                        ${s.doneToday > 0 ? html`<span class="done-today">${icon('check_circle', 'fill')}${this.t('readToday', { x: this.count(unit, s.doneToday) })}</span>` : ''}
                    </div>
                    <div class="actions">
                        <a class="btn main" href=${this.readerLink(unit, s.from)}>${icon('menu_book')}${s.todayLeft === 0 ? this.t('readAhead') : this.t('readNow')}</a>
                        ${s.todayLeft > 0 ? html`<button class="btn ghost" @click=${() => this.move(s.done + s.todayLeft)}>${icon('check')}${this.t('markRead', { x: this.count(unit, s.todayLeft) })}</button>` : ''}
                    </div>
                    <div class="stepper">
                        <button class="icon-btn" ?disabled=${s.done === 0} @click=${() => this.move(s.done - 1)} aria-label=${this.t('undo')} title=${this.t('undo')}>${icon('remove')}</button>
                        <span>${this.t('ofTotal', { a: this.num(s.done), b: this.count(unit, s.total) })}</span>
                        <button class="icon-btn" @click=${() => this.move(s.done + 1)} aria-label=${this.t('more')} title=${this.t('more')}>${icon('add')}</button>
                    </div>
                </section>
            `}

            ${bookmark > s.done ? html`
                <section class="resume card">
                    ${icon('bookmark')}
                    <span><small>${this.t('resumeTitle')}</small><strong>${range(bookmark, bookmark)}</strong></span>
                    <button class="btn ghost" @click=${() => this.move(bookmark)}>${this.t('syncFromReader', { u: this.t(`unitOne_${unit}`), n: this.num(bookmark) })}</button>
                </section>
            ` : ''}

            <section class="week card">
                <div class="head">
                    <h2>${this.t('thisWeek')}</h2>
                    ${s.streak ? html`<span class="streak">${icon('local_fire_department', 'fill')}${this.tn('streak', s.streak)}</span>` : ''}
                </div>
                <div class="bars">
                    ${week.map(d => {
                        const n = plan.log[d] || 0;
                        return html`<div class="bar" title=${`${this.fmtDay(d)} · ${this.count(unit, n)}`}>
                            <div class="track"><div class="fill ${n >= s.perDay ? 'met' : ''}" style="height:${n > 0 ? Math.max(6, (n / peak) * 100) : 0}%"></div></div>
                            <small class=${d === today ? 'now' : ''}>${weekday.format(fromKey(d))}</small>
                        </div>`;
                    })}
                </div>
            </section>

            <div class="footer">
                <button @click=${() => this.openSetup(plan)}>${icon('edit')}${this.t('changePlan')}</button>
                ${this.confirming ? html`
                    <span class="footer">
                        <span>${this.t('deleteConfirm')}</span>
                        <button class="danger" @click=${() => { this.confirming = false; this.commit(null); }}>${this.t('deletePlan')}</button>
                        <button @click=${() => (this.confirming = false)}>${this.t('keep')}</button>
                    </span>
                ` : html`<button @click=${() => (this.confirming = true)}>${icon('delete')}${this.t('deletePlan')}</button>`}
            </div>
            <p class="note">${this.t('savedLocally')}</p>
        `;
    }

    render() {
        const s = this.plan && planStats(this.plan);
        const sub = s && !this.editing ? this.t('dayOf', { a: this.num(s.day), b: this.num(this.plan.days) }) : '';
        return html`
            <bb-app-bar app="khatma" subheading=${sub}></bb-app-bar>
            <main>${!this.plan || this.editing ? this.renderSetup() : this.renderTracker()}</main>
            <div class="info"><bb-guide .doc=${INFO} key="khatma.info"></bb-guide></div>
        `;
    }
}

customElements.get('khatma-app') || customElements.define('khatma-app', KhatmaApp);
