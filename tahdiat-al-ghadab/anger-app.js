import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, toast } from '../lib/ui.js';
import { richText, loadSurahs, verseStyles } from '../lib/verse-links.js';
import { store, setQuery, getQuery, saveProgress, logActivity, dayKey } from '../lib/store.js';
import { t } from '../lib/guide.js';

// Calm your anger (تهدئة الغضب), after the idea of habibichill.com (MIT): offline tools grounded in the Quran
// and Sunnah. Four tabs:
// - Calm now: an emergency flow, one step per screen (silence, seek refuge, change position, breathe, wudu,
//   pray or make duʿa), and breathing with dhikr;
// - Journal: how you feel, what set it off and what you did, kept on this device, with the last 14 days;
// - Dhikr: a small counter for the words that put out anger;
// - Lessons: the verses and hadiths, as a guide.
const MOODS = [
    { id: 'calm', icon: 'sentiment_very_satisfied', c: '#3f9e6a', name: t('Calm', 'هادئ', 'Calme') },
    { id: 'ok', icon: 'sentiment_satisfied', c: '#8aa63c', name: t('Fine', 'بخير', 'Bien') },
    { id: 'tense', icon: 'sentiment_neutral', c: '#c9a227', name: t('Tense', 'متوتر', 'Tendu') },
    { id: 'angry', icon: 'sentiment_dissatisfied', c: '#d9792b', name: t('Angry', 'غاضب', 'En colère') },
    { id: 'furious', icon: 'sentiment_extremely_dissatisfied', c: '#c2454d', name: t('Furious', 'غاضب جداً', 'Furieux') }
];
const TRIGGERS = [
    { id: 'family', name: t('Family', 'الأهل', 'Famille') }, { id: 'spouse', name: t('Spouse', 'الزوج/الزوجة', 'Conjoint') },
    { id: 'children', name: t('Children', 'الأولاد', 'Enfants') }, { id: 'work', name: t('Work or study', 'العمل أو الدراسة', 'Travail ou études') },
    { id: 'road', name: t('The road', 'الطريق', 'La route') }, { id: 'online', name: t('Online', 'الإنترنت', 'En ligne') },
    { id: 'tired', name: t('Tired or hungry', 'تعب أو جوع', 'Fatigue ou faim') }, { id: 'other', name: t('Other', 'غير ذلك', 'Autre') }
];
const PROMPTS = [
    { id: 'what', q: t('What happened?', 'ماذا حدث؟', 'Que s’est-il passé ?') },
    { id: 'did', q: t('What did I say or do?', 'ماذا قلتُ أو فعلت؟', 'Qu’ai-je dit ou fait ?') },
    { id: 'better', q: t('What would the Sunnah have me do next time?', 'ماذا تدعوني السنة أن أفعل في المرة القادمة؟', 'Que me demanderait la Sunna la prochaine fois ?') },
    { id: 'repair', q: t('Whom should I ask forgiveness from, or forgive?', 'ممن أطلب العفو، أو من أعفو عنه؟', 'À qui demander pardon, ou qui pardonner ?') }
];
const DHIKR = [
    { ar: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ', tr: t('I seek refuge in Allah from Shaytan, the accursed', 'أعوذ بالله من الشيطان الرجيم', 'Je cherche refuge auprès d’Allah contre Satan le maudit') },
    { ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', tr: t('There is no might nor power except by Allah', 'لا حول ولا قوة إلا بالله', 'Il n’y a de force ni de puissance qu’en Allah') },
    { ar: 'أَسْتَغْفِرُ اللَّهَ', tr: t('I ask Allah’s forgiveness', 'أستغفر الله', 'Je demande pardon à Allah') },
    { ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', tr: t('Glory and praise be to Allah', 'سبحان الله وبحمده', 'Gloire et louange à Allah') },
    { ar: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', tr: t('Allah is enough for us, the best Guardian', 'حسبنا الله ونعم الوكيل', 'Allah nous suffit, quel excellent Garant') }
];
// Breathing: in, hold, out, with a word of dhikr on the out-breath (seconds).
const BREATH = [
    { id: 'in', s: 4, say: t('Breathe in…', 'شهيق…', 'Inspirez…') },
    { id: 'hold', s: 4, say: t('Hold', 'احبس', 'Retenez') },
    { id: 'out', s: 6, say: t('Breathe out:', 'زفير:', 'Expirez :') }
];
const OUT_WORDS = ['أَسْتَغْفِرُ اللَّهَ', 'سُبْحَانَ اللَّهِ', 'الْحَمْدُ لِلَّهِ', 'اللَّهُ أَكْبَرُ'];

const STEPS = [
    { icon: 'do_not_disturb_on', title: t('Stop. Say nothing.', 'توقّف ولا تتكلم', 'Arrêtez. Ne dites rien.'),
      text: t('“If one of you becomes angry, let him be silent.” Words said in anger cannot be taken back.', '«إِذَا غَضِبَ أَحَدُكُمْ فَلْيَسْكُتْ». الكلمة في الغضب لا تُسترد.', '« Si l’un de vous se met en colère, qu’il se taise. » Les mots dits dans la colère ne se reprennent pas.'),
      ref: t('Ahmad 2136, al-Bukhari in al-Adab al-Mufrad 245 (Ibn ʿAbbas)', 'أحمد ٢١٣٦، البخاري في الأدب المفرد ٢٤٥ (ابن عباس)', 'Ahmad 2136, al-Boukhari dans al-Adab al-Moufrad 245 (Ibn ʿAbbas)') },
    { icon: 'shield', title: t('Seek refuge in Allah', 'استعذ بالله', 'Cherchez refuge auprès d’Allah'), say: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
      text: t('Two men quarrelled, one red with rage. He ﷺ said: “I know a word that, if he said it, what he feels would go: I seek refuge in Allah from Shaytan.”', 'استبّ رجلان وأحدهما قد احمرّ وجهه، فقال ﷺ: «إِنِّي لَأَعْلَمُ كَلِمَةً لَوْ قَالَهَا لَذَهَبَ عَنْهُ مَا يَجِدُ، لَوْ قَالَ: أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ ذَهَبَ عَنْهُ مَا يَجِدُ».', 'Deux hommes se disputaient, l’un rouge de colère. Il ﷺ dit : « Je connais une parole qui, s’il la disait, ferait partir ce qu’il ressent : je cherche refuge auprès d’Allah contre Satan. »'),
      ref: t('Bukhari 3282, Muslim 2610 (Sulayman ibn Surad)', 'البخاري ٣٢٨٢، مسلم ٢٦١٠ (سليمان بن صرد)', 'Boukhari 3282, Mouslim 2610 (Soulayman ibn Sourad)') },
    { icon: 'chair', title: t('Sit down, or lie down', 'اجلس أو اضطجع', 'Asseyez-vous, ou allongez-vous'),
      text: t('“If one of you becomes angry while standing, let him sit; if the anger leaves him, good; otherwise let him lie down.” Leave the place if you need to.', '«إِذَا غَضِبَ أَحَدُكُمْ وَهُوَ قَائِمٌ فَلْيَجْلِسْ، فَإِنْ ذَهَبَ عَنْهُ الْغَضَبُ وَإِلَّا فَلْيَضْطَجِعْ». وغادر المكان إن احتجت.', '« Si l’un de vous se met en colère debout, qu’il s’asseye ; si la colère part, tant mieux, sinon qu’il s’allonge. » Quittez l’endroit si besoin.'),
      ref: t('Abu Dawud 4782 (Abu Dharr)', 'أبو داود ٤٧٨٢ (أبو ذر)', 'Abou Daoud 4782 (Abou Dharr)') },
    { icon: 'air', title: t('Breathe, slowly', 'تنفّس ببطء', 'Respirez, lentement'), breathe: true,
      text: t('Three slow breaths, the out-breath longer than the in-breath, with a word of dhikr.', 'ثلاثة أنفاس بطيئة، الزفير أطول من الشهيق، مع كلمة ذكر.', 'Trois respirations lentes, l’expiration plus longue que l’inspiration, avec un mot de dhikr.') },
    { icon: 'water_drop', title: t('Cool it with water', 'أطفئه بالماء', 'Refroidissez-la avec l’eau'), link: '/al-wudu/',
      text: t('“Anger is from Shaytan, Shaytan was created from fire, and fire is put out with water: so if one of you is angry, let him make wudu.” Graded weak by al-Albani and others, but water calms, and wudu is always good.', '«إِنَّ الْغَضَبَ مِنَ الشَّيْطَانِ، وَإِنَّ الشَّيْطَانَ خُلِقَ مِنَ النَّارِ، وَإِنَّمَا تُطْفَأُ النَّارُ بِالْمَاءِ، فَإِذَا غَضِبَ أَحَدُكُمْ فَلْيَتَوَضَّأْ». ضعّفه الألباني وغيره، لكن الماء يُهدّئ، والوضوء خير دائماً.', '« La colère vient de Satan, Satan a été créé du feu, et le feu s’éteint avec l’eau : si l’un de vous est en colère, qu’il fasse ses ablutions. » Jugé faible par al-Albani et d’autres, mais l’eau apaise, et les ablutions sont toujours un bien.'),
      ref: t('Abu Dawud 4784 (ʿAtiyya al-Saʿdi)', 'أبو داود ٤٧٨٤ (عطية السعدي)', 'Abou Daoud 4784 (ʿAtiyya as-Saʿdi)') },
    { icon: 'self_improvement', title: t('Pray, then ask', 'صلِّ ثم ادعُ', 'Priez, puis demandez'),
      text: t('Two rakʿas or a duʿa: «اللَّهُمَّ إِنِّي أَسْأَلُكَ كَلِمَةَ الْحَقِّ فِي الْغَضَبِ وَالرِّضَا» “O Allah, I ask You for the word of truth in anger and in contentment.”', 'ركعتان أو دعاء: «اللَّهُمَّ إِنِّي أَسْأَلُكَ كَلِمَةَ الْحَقِّ فِي الْغَضَبِ وَالرِّضَا».', 'Deux rakʿas ou une invocation : «اللَّهُمَّ إِنِّي أَسْأَلُكَ كَلِمَةَ الْحَقِّ فِي الْغَضَبِ وَالرِّضَا» « Ô Allah, je Te demande la parole de vérité dans la colère et dans le contentement. »'),
      ref: t('al-Nasaʾi 1305 (ʿAmmar ibn Yasir)', 'النسائي ١٣٠٥ (عمار بن ياسر)', 'an-Nasaʾi 1305 (ʿAmmar ibn Yasir)') }
];

const LESSONS = { sections: [
    {
        id: 'strong', icon: 'fitness_center', title: t('The strong one', 'الشديد', 'Le fort'),
        blocks: [
            { hadith: { text: t('“The strong one is not the good wrestler; the strong one is he who controls himself when angry.”', '«لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ».', '« Le fort n’est pas le bon lutteur ; le fort est celui qui se maîtrise dans la colère. »'), ref: t('Bukhari 6114, Muslim 2609 (Abu Hurayra)', 'البخاري ٦١١٤، مسلم ٢٦٠٩ (أبو هريرة)', 'Boukhari 6114, Mouslim 2609 (Abou Hourayra)') } },
            { hadith: { text: t('A man said: “Advise me.” He ﷺ said: “Do not get angry.” The man asked again several times, and each time he said: “Do not get angry.”', 'قال رجل: أوصني، قال ﷺ: «لَا تَغْضَبْ»، فردّد مراراً، قال: «لَا تَغْضَبْ».', 'Un homme dit : « Conseille-moi. » Il ﷺ dit : « Ne te mets pas en colère. » L’homme répéta plusieurs fois, et chaque fois : « Ne te mets pas en colère. »'), ref: t('Bukhari 6116 (Abu Hurayra)', 'البخاري ٦١١٦ (أبو هريرة)', 'Boukhari 6116 (Abou Hourayra)') } }
        ]
    },
    {
        id: 'quran', icon: 'menu_book', title: t('Those who restrain anger', 'الكاظمين الغيظ', 'Ceux qui contiennent leur colère'),
        blocks: [
            { verse: [3, 133, 134] },
            { verse: [42, 37] },
            { verse: [7, 199, 200] },
            { verse: [41, 34] }
        ]
    },
    {
        id: 'reward', icon: 'workspace_premium', title: t('The reward of holding it in', 'أجر كظم الغيظ', 'La récompense de la retenue'),
        blocks: [
            { hadith: { text: t('“Whoever holds in his anger when he could act on it, Allah will call him before all creation on the Day of Resurrection and let him choose of the houris whichever he wishes.”', '«مَنْ كَظَمَ غَيْظًا وَهُوَ قَادِرٌ عَلَى أَنْ يُنْفِذَهُ دَعَاهُ اللَّهُ عَزَّ وَجَلَّ عَلَى رُءُوسِ الْخَلَائِقِ يَوْمَ الْقِيَامَةِ حَتَّى يُخَيِّرَهُ اللَّهُ مِنَ الْحُورِ مَا شَاءَ».', '« Celui qui contient sa colère alors qu’il pourrait la laisser éclater, Allah l’appellera devant toutes les créatures au Jour de la Résurrection pour qu’il choisisse les houris qu’il veut. »'), ref: t('Abu Dawud 4777, al-Tirmidhi 2021 (Muʿadh ibn Anas)', 'أبو داود ٤٧٧٧، الترمذي ٢٠٢١ (معاذ بن أنس)', 'Abou Daoud 4777, at-Tirmidhi 2021 (Mouʿadh ibn Anas)') } },
            { hadith: { text: t('To al-Ashajj: “You have two qualities that Allah loves: forbearance and deliberation.”', 'قال ﷺ للأشجّ: «إِنَّ فِيكَ خَصْلَتَيْنِ يُحِبُّهُمَا اللَّهُ: الْحِلْمُ وَالْأَنَاةُ».', 'À al-Achajj : « Tu as deux qualités qu’Allah aime : la longanimité et la réflexion. »'), ref: t('Muslim 17 (Ibn ʿAbbas)', 'مسلم ١٧ (ابن عباس)', 'Mouslim 17 (Ibn ʿAbbas)') } },
            { p: t('“Gentleness is not in anything but it adorns it, and it is not taken from anything but it disfigures it” (Muslim 2594).', '«إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ» (مسلم ٢٥٩٤).', '« La douceur n’est en rien sans l’embellir, et n’est ôtée de rien sans l’enlaidir » (Mouslim 2594).') }
        ]
    },
    {
        id: 'prophet', icon: 'favorite', title: t('His example ﷺ', 'قدوتنا ﷺ', 'Son exemple ﷺ'),
        blocks: [
            { list: [
                t('He never took revenge for himself; he was angry only when the limits of Allah were violated (Bukhari 6126, Muslim 2327).', 'ما انتقم لنفسه قط، إلا أن تُنتهك حرمة الله (البخاري ٦١٢٦، مسلم ٢٣٢٧).', 'Il ne se vengea jamais pour lui-même ; il ne se fâchait que lorsque les limites d’Allah étaient violées (Boukhari 6126, Mouslim 2327).'),
                t('Anas served him ten years: he never once said “uff” to him, nor “why did you do that?” (Bukhari 6038, Muslim 2309).', 'خدمه أنس عشر سنين فما قال له أفٍّ قط، ولا لمَ صنعت (البخاري ٦٠٣٨، مسلم ٢٣٠٩).', 'Anas le servit dix ans : il ne lui dit jamais « ouf », ni « pourquoi as-tu fait cela ? » (Boukhari 6038, Mouslim 2309).'),
                t('Musa threw down the tablets in anger, and “when the anger subsided from Musa, he took up the tablets” (7:154): decide nothing until it has passed.', 'ألقى موسى الألواح غضباً، «وَلَمَّا سَكَتَ عَنْ مُوسَى الْغَضَبُ أَخَذَ الْأَلْوَاحَ» (الأعراف: ١٥٤): فلا تقرّر شيئاً حتى يسكن.', 'Moussa jeta les tablettes de colère, et « quand la colère de Moussa se fut calmée, il reprit les tablettes » (7:154) : ne décidez rien avant qu’elle passe.')] }
        ]
    },
    {
        id: 'prevent', icon: 'health_and_safety', title: t('Before it comes', 'قبل أن يأتي', 'Avant qu’elle vienne'),
        blocks: [
            { list: [
                t('Know your triggers: the journal shows what sets you off, and when.', 'اعرف مثيراتك: يُريك السجل ما يُغضبك ومتى.', 'Connaissez vos déclencheurs : le journal montre ce qui vous fait réagir, et quand.'),
                t('Sleep, eat and rest: hunger and tiredness shorten patience.', 'نم وكُل واسترح: الجوع والتعب يقصّران الصبر.', 'Dormez, mangez, reposez-vous : la faim et la fatigue raccourcissent la patience.'),
                t('Keep your tongue busy with dhikr and your heart with the prayer.', 'اشغل لسانك بالذكر وقلبك بالصلاة.', 'Occupez la langue par le dhikr et le cœur par la prière.'),
                t('After the storm, repair: apologise, and pardon — “and let them pardon and overlook: do you not love that Allah should forgive you?” (24:22).', 'وبعد العاصفة أصلح: اعتذر واعفُ، «وَلْيَعْفُوا وَلْيَصْفَحُوا أَلَا تُحِبُّونَ أَنْ يَغْفِرَ اللَّهُ لَكُمْ» (النور: ٢٢).', 'Après la tempête, réparez : excusez-vous et pardonnez — « qu’ils pardonnent et passent outre : n’aimez-vous pas qu’Allah vous pardonne ? » (24:22).'),
                t('If anger leads to violence or harm, seek help from a counsellor or doctor: that too is taking the means.', 'وإن أدّى الغضب إلى عنف أو أذى فاستعن بمختص أو طبيب، فهذا من الأخذ بالأسباب.', 'Si la colère mène à la violence ou au mal, demandez l’aide d’un conseiller ou d’un médecin : c’est aussi prendre les moyens.')] },
            { links: [{ href: '/as-sabr-war-rida/', icon: 'hourglass_top', label: t('Patience', 'الصبر', 'La patience') }, { href: '/al-akhlaq-wal-adat-al-hasana/', icon: 'self_improvement', label: t('Good character', 'حسن الخلق', 'Le bon caractère') }, { href: '/al-wudu/', icon: 'water_drop', label: t('Wudu', 'الوضوء', 'Les ablutions') }] }
        ]
    }
] };

// Lessons first; the emergency flow is one tap away on «Calm now».
const TABS = ['learn', 'calm', 'journal', 'dhikr'];

export class AngerApp extends I18nElement {
    static properties = {
        tab: { state: true }, step: { state: true }, breath: { state: true }, entries: { state: true },
        draft: { state: true }, dhikr: { state: true }, count: { state: true }
    };

    static strings = {
        en: {
            tabs: { learn: 'Lessons', calm: 'Calm now', journal: 'Journal', dhikr: 'Dhikr' },
            sos: 'I’m angry now', sosHint: 'Six steps from the Sunnah, one at a time.', breathe: 'Breathing with dhikr', start: 'Start', stopB: 'Stop', rounds: 'Breaths: {n}',
            step: 'Step {a} of {b}', next: 'Next', back: 'Back', finish: 'I feel calmer', exit: 'Close', openWudu: 'Wudu step by step', said: 'Said ×{n}',
            how: 'How do you feel?', trigger: 'What set it off?', intensity: 'How strong, 1 to 10', save: 'Save', saved: 'Saved. May Allah give you calm.',
            last14: 'The last 14 days', calmDays: 'Days without anger: {n}', entries: 'Entries', none: 'No entry yet. Write after each storm: it is how you learn your triggers.',
            often: 'Most often: {x}', del: 'Delete', privacy: 'Your journal stays on this device.', tap: 'Tap', reset: 'Reset',
            after: 'Well done. Write a few lines in the journal while it is fresh?'
        },
        ar: {
            tabs: { calm: 'هدّئ نفسك', journal: 'السجل', dhikr: 'الذكر', learn: 'دروس' },
            sos: 'أنا غاضب الآن', sosHint: 'ست خطوات من السنة، خطوة بعد خطوة.', breathe: 'التنفس مع الذكر', start: 'ابدأ', stopB: 'توقف', rounds: 'الأنفاس: {n}',
            step: 'الخطوة {a} من {b}', next: 'التالي', back: 'السابق', finish: 'هدأت الآن', exit: 'إغلاق', openWudu: 'الوضوء خطوة خطوة', said: 'قلتها ×{n}',
            how: 'كيف تشعر؟', trigger: 'ما الذي أثارك؟', intensity: 'شدّته من ١ إلى ١٠', save: 'احفظ', saved: 'حُفظ. أنزل الله عليك السكينة.',
            last14: 'آخر ١٤ يومًا', calmDays: 'أيام بلا غضب: {n}', entries: 'المدوّنات', none: 'لا شيء بعد. اكتب بعد كل عاصفة، فبذلك تعرف مثيراتك.',
            often: 'الأكثر: {x}', del: 'حذف', privacy: 'يبقى سجلك على هذا الجهاز.', tap: 'اضغط', reset: 'تصفير',
            after: 'أحسنت. أتكتب سطوراً في السجل ما دام الأمر حاضراً؟'
        },
        fr: {
            tabs: { calm: 'Se calmer', journal: 'Journal', dhikr: 'Dhikr', learn: 'Leçons' },
            sos: 'Je suis en colère', sosHint: 'Six étapes de la Sunna, une à la fois.', breathe: 'Respirer avec le dhikr', start: 'Commencer', stopB: 'Arrêter', rounds: 'Respirations : {n}',
            step: 'Étape {a} sur {b}', next: 'Suivant', back: 'Retour', finish: 'Je me sens plus calme', exit: 'Fermer', openWudu: 'Les ablutions pas à pas', said: 'Dit ×{n}',
            how: 'Comment vous sentez-vous ?', trigger: 'Qu’est-ce qui l’a déclenché ?', intensity: 'Intensité, de 1 à 10', save: 'Enregistrer', saved: 'Enregistré. Qu’Allah vous apaise.',
            last14: 'Les 14 derniers jours', calmDays: 'Jours sans colère : {n}', entries: 'Entrées', none: 'Rien pour l’instant. Écrivez après chaque tempête : c’est ainsi qu’on apprend ses déclencheurs.',
            often: 'Le plus souvent : {x}', del: 'Supprimer', privacy: 'Votre journal reste sur cet appareil.', tap: 'Touchez', reset: 'Recommencer',
            after: 'Bravo. Écrire quelques lignes dans le journal tant que c’est frais ?'
        }
    };

    static styles = [base, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #968739; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        .seg { width: 100%; }
        .seg button { flex: 1; padding-inline: 6px; }
        .sos { border: 0; cursor: pointer; padding: 22px 18px; border-radius: var(--bb-radius); color: #fff; font: inherit; text-align: center; display: grid; gap: 6px; justify-items: center;
            background: linear-gradient(135deg, var(--bb-danger), #d9792b); box-shadow: 0 10px 28px rgba(194, 69, 77, .3); }
        .sos .icon { font-size: 40px; }
        .sos b { font-size: 1.3rem; }
        .sos small { opacity: .9; }
        .card.pad { padding: 16px; display: grid; gap: 12px; }
        .breath { justify-items: center; text-align: center; }
        .orb { width: 180px; height: 180px; border-radius: 50%; display: grid; place-content: center; gap: 4px; color: var(--bb-on-primary);
            background: radial-gradient(circle at 35% 35%, color-mix(in srgb, var(--c) 55%, white), var(--c)); transform: scale(.7); }
        .orb.in { transform: scale(1); transition: transform 4s ease-in-out; }
        .orb.hold { transform: scale(1); }
        .orb.out { transform: scale(.7); transition: transform 6s ease-in-out; }
        .orb .ar { font-size: 1.15rem; }
        .orb b { font-size: 1.6rem; font-variant-numeric: tabular-nums; }
        .muted { color: var(--bb-muted); line-height: 1.7; }
        .flow { position: fixed; inset: 0; z-index: 50; background: var(--bb-bg); overflow-y: auto; }
        .flow .inner { max-width: 560px; margin: 0 auto; min-height: 100%; padding: calc(16px + env(safe-area-inset-top)) var(--bb-gutter) calc(20px + env(safe-area-inset-bottom)); display: grid; align-content: start; gap: 16px; }
        .flow header { display: flex; align-items: center; justify-content: space-between; color: var(--bb-muted); }
        .flow .bar { height: 6px; border-radius: 999px; background: var(--bb-surface-2); overflow: hidden; }
        .flow .bar i { display: block; height: 100%; background: var(--c); transition: width .3s; }
        .flow .big { text-align: center; display: grid; gap: 12px; justify-items: center; padding-top: 10px; }
        .flow .big > .icon { font-size: 56px; color: var(--ct); }
        .flow h2 { font-size: 1.5rem; }
        .flow p { line-height: 1.9; }
        .flow cite { font-style: normal; font-size: .85rem; color: var(--bb-muted); }
        .flow .say { font-size: 1.5rem; line-height: 1.9; padding: 12px 16px; border-radius: var(--bb-radius); background: var(--bb-surface); border: 0; cursor: pointer; color: var(--bb-text); }
        .flow nav { display: flex; gap: 8px; }
        .flow nav .btn { flex: 1; min-height: 50px; }
        .moods { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
        .moods button { border: 2px solid transparent; border-radius: var(--bb-radius); background: var(--bb-surface); padding: 8px 2px; cursor: pointer; display: grid; justify-items: center; gap: 2px; font: inherit; font-size: .75rem; color: var(--bb-text); }
        .moods button .icon { font-size: 30px; }
        .moods button[aria-pressed="true"] { border-color: currentColor; }
        .chips { display: flex; flex-wrap: wrap; gap: 6px; }
        label.field { display: grid; gap: 6px; }
        label.field span { font-size: .85rem; font-weight: 600; color: var(--bb-muted); }
        textarea { width: 100%; min-height: 64px; padding: 10px 12px; border-radius: var(--bb-radius-sm); border: 1px solid var(--bb-border); background: var(--bb-surface); color: var(--bb-text); font: inherit; resize: vertical; }
        textarea:focus { outline: 0; border-color: var(--c); }
        input[type="range"] { width: 100%; accent-color: var(--c); }
        .days { display: grid; grid-template-columns: repeat(14, 1fr); gap: 4px; }
        .days i { aspect-ratio: 1; border-radius: var(--bb-radius-sm); background: var(--bb-surface-2); }
        .entry { padding: 12px 14px; display: grid; gap: 6px; border-inline-start: 5px solid var(--m); }
        .entry header { display: flex; align-items: center; gap: 8px; }
        .entry header .icon { color: var(--m); }
        .entry header small { color: var(--bb-muted); flex: 1; }
        .entry p { font-size: .9rem; line-height: 1.7; }
        .entry p b { color: var(--bb-muted); font-weight: 600; }
        .counter { justify-items: center; text-align: center; }
        .counter .tap { width: 170px; height: 170px; border-radius: 50%; border: 0; cursor: pointer; display: grid; place-content: center; color: var(--bb-on-primary);
            background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--c) 60%, white), var(--c)); font: inherit; -webkit-tap-highlight-color: transparent; }
        .counter .tap:active { transform: scale(.96); }
        .counter .tap b { font-size: 2.4rem; font-variant-numeric: tabular-nums; }
        .counter .ar { font-size: 1.6rem; line-height: 1.8; }
    `];

    constructor() {
        super();
        const tab = getQuery('tab');
        this.tab = TABS.includes(tab) ? tab : TABS[0];
        this.step = -1;
        this.breath = null;
        this.entries = store.get('anger.journal', []);
        this.draft = { mood: '', trigger: '', intensity: 5, notes: {} };
        this.dhikr = 0;
        this.count = 0;
        this.refuge = 0;
    }

    connectedCallback() {
        super.connectedCallback();
        loadSurahs().then(() => this.requestUpdate(), () => {});
        saveProgress('anger', { ar: 'تهدئة الغضب', en: 'Calm your anger', fr: 'Calmer sa colère' });
    }

    disconnectedCallback() {
        this.stopBreath();
        super.disconnectedCallback();
    }

    setTab(tab) {
        this.tab = tab;
        setQuery({ tab: tab === TABS[0] ? null : tab });
    }

    /* ── breathing ─────────────────────────────────────── */

    startBreath() {
        this.stopBreath();
        let phase = 0, rounds = 0;
        const run = () => {
            const p = BREATH[phase];
            this.breath = { phase: p.id, left: p.s, rounds, word: OUT_WORDS[rounds % OUT_WORDS.length] };
            let left = p.s;
            this._sec = setInterval(() => {
                left--;
                if (left > 0) this.breath = { ...this.breath, left };
            }, 1000);
            this._phase = setTimeout(() => {
                clearInterval(this._sec);
                phase = (phase + 1) % BREATH.length;
                if (phase === 0) rounds++;
                run();
            }, p.s * 1000);
        };
        run();
    }

    stopBreath() {
        clearInterval(this._sec);
        clearTimeout(this._phase);
        this.breath = null;
    }

    renderBreath() {
        const b = this.breath, L = this.lang;
        const p = b && BREATH.find(x => x.id === b.phase);
        return html`
            <section class="card pad breath">
                <b>${icon('air')} ${this.t('breathe')}</b>
                <div class="orb ${b ? b.phase : ''}">
                    ${b ? html`<span>${pick(p.say, L)}</span>${b.phase === 'out' ? html`<span class="ar">${b.word}</span>` : ''}<b>${this.num(b.left)}</b>`
                        : html`${icon('air')}`}
                </div>
                ${b ? html`<small class="muted">${this.t('rounds', { n: this.num(b.rounds) })}</small>` : ''}
                <button class="btn ${b ? 'ghost' : ''}" @click=${() => (b ? this.stopBreath() : this.startBreath())}>${icon(b ? 'stop' : 'play_arrow')}${this.t(b ? 'stopB' : 'start')}</button>
            </section>`;
    }

    /* ── the emergency flow ────────────────────────────── */

    openFlow() {
        this.step = 0;
        this.refuge = 0;
    }

    closeFlow(calmer) {
        this.stopBreath();
        this.step = -1;
        if (calmer) {
            logActivity('anger', 1, { label: { en: 'Anger calmed', ar: 'هدأ الغضب', fr: 'Colère apaisée' } });
            toast(this.t('after'), 'favorite');
            this.setTab('journal');
        }
    }

    renderFlow() {
        const s = STEPS[this.step], L = this.lang, last = this.step === STEPS.length - 1;
        return html`
            <div class="flow" role="dialog" aria-modal="true">
                <div class="inner">
                    <header><span>${this.t('step', { a: this.num(this.step + 1), b: this.num(STEPS.length) })}</span>
                        <button class="icon-btn" @click=${() => this.closeFlow(false)} aria-label=${this.t('exit')}>${icon('close')}</button></header>
                    <div class="bar"><i style="width:${((this.step + 1) / STEPS.length) * 100}%"></i></div>
                    <div class="big">
                        ${icon(s.icon)}
                        <h2>${pick(s.title, L)}</h2>
                        ${s.say ? html`<button class="say ar" @click=${() => { this.refuge++; navigator.vibrate?.(10); this.requestUpdate(); }}>${s.say}</button>
                            <small class="muted">${this.refuge ? this.t('said', { n: this.num(this.refuge) }) : this.t('tap')}</small>` : ''}
                        <p>${richText(pick(s.text, L))}</p>
                        ${s.ref ? html`<cite>${richText(this.digitsIn(pick(s.ref, L)))}</cite>` : ''}
                        ${s.link ? html`<a class="btn ghost" href=${s.link}>${icon('water_drop')}${this.t('openWudu')}</a>` : ''}
                    </div>
                    ${s.breathe ? this.renderBreath() : ''}
                    <nav>
                        ${this.step ? html`<button class="btn ghost" @click=${() => { this.stopBreath(); this.step--; }}>${icon('arrow_back', 'flip')}${this.t('back')}</button>` : ''}
                        ${last ? html`<button class="btn" @click=${() => this.closeFlow(true)}>${icon('favorite')}${this.t('finish')}</button>`
                            : html`<button class="btn" @click=${() => { this.stopBreath(); this.step++; }}>${this.t('next')}${icon('arrow_forward', 'flip')}</button>`}
                    </nav>
                </div>
            </div>`;
    }

    /* ── journal ───────────────────────────────────────── */

    saveEntry() {
        const d = this.draft;
        if (!d.mood) return;
        const notes = Object.fromEntries(Object.entries(d.notes).filter(([, v]) => v.trim()));
        this.entries = [{ at: Date.now(), mood: d.mood, trigger: d.trigger, intensity: d.intensity, notes }, ...this.entries].slice(0, 500);
        store.set('anger.journal', this.entries);
        logActivity('anger', 1, { label: { en: 'Journal entry', ar: 'تدوين في السجل', fr: 'Entrée du journal' } });
        this.draft = { mood: '', trigger: '', intensity: 5, notes: {} };
        toast(this.t('saved'), 'check');
    }

    remove(at) {
        this.entries = this.entries.filter(e => e.at !== at);
        store.set('anger.journal', this.entries);
    }

    /** Each of the last 14 days, coloured by its worst mood. */
    days() {
        const rank = id => MOODS.findIndex(m => m.id === id);
        const out = [];
        for (let i = 13; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key = dayKey(d);
            const worst = this.entries.filter(e => dayKey(new Date(e.at)) === key).sort((a, b) => rank(b.mood) - rank(a.mood))[0];
            out.push(worst ? MOODS[rank(worst.mood)] : null);
        }
        return out;
    }

    calmDays() {
        const last = this.entries.find(e => e.mood === 'angry' || e.mood === 'furious');
        if (!last) return null;
        return Math.floor((Date.now() - last.at) / 86400000);
    }

    renderJournal() {
        const L = this.lang, d = this.draft;
        const set = (k, v) => (this.draft = { ...this.draft, [k]: v });
        const counts = {};
        this.entries.forEach(e => e.trigger && (counts[e.trigger] = (counts[e.trigger] || 0) + 1));
        const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
        const calm = this.calmDays();
        const fmt = at => new Intl.DateTimeFormat(this.locale('gregory'), { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(at);
        return html`
            <section class="card pad">
                <b>${this.t('how')}</b>
                <div class="moods">${MOODS.map(m => html`
                    <button style="color:${m.c}" aria-pressed=${d.mood === m.id} @click=${() => set('mood', m.id)}>${icon(m.icon)}<span>${pick(m.name, L)}</span></button>`)}</div>
                ${d.mood ? html`
                    <b>${this.t('trigger')}</b>
                    <div class="chips">${TRIGGERS.map(x => html`<button class="chip ${d.trigger === x.id ? 'active' : ''}" @click=${() => set('trigger', d.trigger === x.id ? '' : x.id)}>${pick(x.name, L)}</button>`)}</div>
                    <label class="field"><span>${this.t('intensity')} · ${this.num(d.intensity)}</span>
                        <input type="range" min="1" max="10" .value=${String(d.intensity)} @input=${e => set('intensity', Number(e.target.value))}></label>
                    ${PROMPTS.map(p => html`<label class="field"><span>${pick(p.q, L)}</span>
                        <textarea .value=${d.notes[p.id] || ''} @input=${e => set('notes', { ...d.notes, [p.id]: e.target.value })}></textarea></label>`)}
                    <button class="btn" @click=${() => this.saveEntry()}>${icon('save')}${this.t('save')}</button>` : ''}
            </section>
            <section class="card pad">
                <b>${this.t('last14')}</b>
                <div class="days">${this.days().map(m => html`<i style=${m ? `background:${m.c}` : ''} title=${m ? pick(m.name, L) : ''}></i>`)}</div>
                ${calm !== null ? html`<span class="muted">${this.t('calmDays', { n: this.num(calm) })}</span>` : ''}
                ${top ? html`<span class="muted">${this.t('often', { x: pick(TRIGGERS.find(x => x.id === top[0]).name, L) })}</span>` : ''}
            </section>
            ${this.entries.length ? this.entries.slice(0, 30).map(e => {
                const m = MOODS.find(x => x.id === e.mood) || MOODS[2];
                const tr = TRIGGERS.find(x => x.id === e.trigger);
                return html`
                    <article class="card entry" style="--m:${m.c}">
                        <header>${icon(m.icon)}<b>${pick(m.name, L)}${e.intensity ? ` · ${this.num(e.intensity)}/${this.num(10)}` : ''}</b>
                            <small>${fmt(e.at)}${tr ? ` · ${pick(tr.name, L)}` : ''}</small>
                            <button class="icon-btn" @click=${() => this.remove(e.at)} aria-label=${this.t('del')} title=${this.t('del')}>${icon('close')}</button></header>
                        ${PROMPTS.filter(p => e.notes?.[p.id]).map(p => html`<p><b>${pick(p.q, L)}</b> ${e.notes[p.id]}</p>`)}
                    </article>`;
            }) : html`<p class="card pad muted">${this.t('none')}</p>`}
            <p class="muted" style="text-align:center">${this.t('privacy')}</p>`;
    }

    /* ── dhikr ─────────────────────────────────────────── */

    renderDhikr() {
        const L = this.lang, x = DHIKR[this.dhikr];
        return html`
            <div class="chips">${DHIKR.map((d, i) => html`<button class="chip ${i === this.dhikr ? 'active' : ''}" @click=${() => { this.dhikr = i; this.count = 0; }}>${d.ar}</button>`)}</div>
            <section class="card pad counter">
                <span class="ar">${x.ar}</span>
                ${L === 'ar' ? '' : html`<small class="muted">${pick(x.tr, L)}</small>`}
                <button class="tap" @click=${() => { this.count++; navigator.vibrate?.(8); if (this.count % 33 === 0) logActivity('anger', 1, { label: { en: 'Dhikr', ar: 'ذكر', fr: 'Dhikr' } }); }} aria-label=${this.t('tap')}>
                    <b>${this.num(this.count)}</b></button>
                ${this.count ? html`<button class="chip" @click=${() => (this.count = 0)}>${icon('restart_alt')}${this.t('reset')}</button>` : ''}
            </section>`;
    }

    render() {
        const tabs = this.t('tabs');
        return html`
            <bb-app-bar app="anger"></bb-app-bar>
            <main style="--app-color:var(--c)">
                <div class="seg" role="tablist">
                    ${TABS.map(k => html`<button role="tab" aria-selected=${this.tab === k} aria-pressed=${this.tab === k} @click=${() => this.setTab(k)}>${tabs[k]}</button>`)}
                </div>
                ${this.tab === 'calm' ? html`
                    <button class="sos" @click=${() => this.openFlow()}>${icon('emergency')}<b>${this.t('sos')}</b><small>${this.t('sosHint')}</small></button>
                    ${this.renderBreath()}` : ''}
                ${this.tab === 'journal' ? this.renderJournal() : ''}
                ${this.tab === 'dhikr' ? this.renderDhikr() : ''}
                ${this.tab === 'learn' ? html`<bb-guide .doc=${LESSONS} key="anger"></bb-guide>` : ''}
            </main>
            ${this.step >= 0 ? this.renderFlow() : ''}`;
    }
}

customElements.get('anger-app') || customElements.define('anger-app', AngerApp);
