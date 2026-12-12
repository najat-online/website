import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The angels: believing in them, what they are made of, the named angels and their tasks, the angels around you
// every day, and what keeps them away. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Belief in the angels is a pillar of faith. They never disobey Allah, and they are closer to your day than you think: they write, guard, pray for you and say “Amin” with you.',
        'الإيمان بالملائكة ركن من أركان الإيمان. لا يعصون الله، وهم أقرب إلى يومك مما تظن: يكتبون، ويحفظون، ويصلّون عليك، ويؤمّنون معك.',
        'Croire aux anges est un pilier de la foi. Ils ne désobéissent jamais à Allah, et ils sont plus proches de ta journée que tu ne le crois : ils écrivent, gardent, prient pour toi et disent « Amin » avec toi.'),
    sections: [
        {
            id: 'who', icon: 'flare', title: t('Who are they?', 'من هم؟', 'Qui sont-ils ?'),
            blocks: [
                { verse: [35, 1, 1] },
                H('“The angels were created from light, the jinn from smokeless fire, and Adam from what has been described to you.”',
                    '«خُلِقَتِ الْمَلَائِكَةُ مِنْ نُورٍ، وَخُلِقَ الْجَانُّ مِنْ مَارِجٍ مِنْ نَارٍ، وَخُلِقَ آدَمُ مِمَّا وُصِفَ لَكُمْ».',
                    '« Les anges ont été créés de lumière, les djinns d’un feu sans fumée, et Adam de ce qui vous a été décrit. »',
                    t('Muslim 2996', 'مسلم ٢٩٩٦', 'Mouslim 2996')),
                { list: [
                    t('They do not disobey what Allah commands them and do what they are commanded (66:6).', 'لَا يَعْصُونَ اللَّهَ مَا أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ (التحريم: ٦).', 'Ils ne désobéissent pas à ce qu’Allah leur commande et font ce qu’on leur ordonne (66:6).'),
                    t('They glorify Him night and day without tiring (21:20).', 'يسبّحون الليل والنهار لا يفترون (الأنبياء: ٢٠).', 'Ils Le glorifient nuit et jour sans relâche (21:20).'),
                    t('Seventy thousand enter al-Bayt al-Maʿmur every day and never return to it (Bukhari 3207).', 'يدخل البيت المعمور كل يوم سبعون ألف ملك لا يعودون إليه (البخاري ٣٢٠٧).', 'Soixante-dix mille entrent chaque jour dans al-Bayt al-Maʿmour et n’y reviennent jamais (Boukhari 3207).'),
                    t('The Prophet ﷺ saw Jibril in his true form with six hundred wings (Bukhari 3232).', 'ورأى النبي ﷺ جبريل على صورته له ستمائة جناح (البخاري ٣٢٣٢).', 'Le Prophète ﷺ vit Jibril sous sa vraie forme, avec six cents ailes (Boukhari 3232).')
                ] }
            ]
        },
        {
            id: 'named', icon: 'badge', title: t('Angels named in the texts', 'ملائكة ورد ذكرهم', 'Les anges nommés'),
            blocks: [
                { cards: [
                    { icon: 'auto_stories', title: t('Jibril', 'جبريل', 'Jibril'), text: t('Brings the revelation to the prophets (26:193–194).', 'ينزل بالوحي على الأنبياء (الشعراء: ١٩٣–١٩٤).', 'Apporte la révélation aux prophètes (26:193–194).') },
                    { icon: 'water_drop', title: t('Mikaʾil', 'ميكائيل', 'Mikaʾil'), text: t('Named with Jibril (2:98); the scholars say he is entrusted with rain.', 'ذُكر مع جبريل (البقرة: ٩٨)، وقال العلماء: موكّل بالقطر.', 'Nommé avec Jibril (2:98) ; les savants disent qu’il est chargé de la pluie.') },
                    { icon: 'campaign', title: t('Israfil', 'إسرافيل', 'Israfil'), text: t('Will blow the Trumpet (39:68), as the scholars explain.', 'ينفخ في الصور (الزمر: ٦٨)، كما قال العلماء.', 'Soufflera dans la Trompe (39:68), selon les savants.') },
                    { icon: 'hourglass_bottom', title: t('The angel of death', 'ملك الموت', 'L’ange de la mort'), text: t('Takes the souls (32:11).', 'يقبض الأرواح (السجدة: ١١).', 'Prend les âmes (32:11).') },
                    { icon: 'local_fire_department', title: t('Malik', 'مالك', 'Malik'), text: t('The keeper of the Fire (43:77).', 'خازن النار (الزخرف: ٧٧).', 'Le gardien du Feu (43:77).') },
                    { icon: 'help', title: t('Munkar and Nakir', 'منكر ونكير', 'Mounkar et Nakir'), text: t('Question the dead in the grave (al-Tirmidhi 1071, graded hasan).', 'يسألان الميت في قبره (الترمذي ١٠٧١، وحسّنه).', 'Interrogent le défunt dans la tombe (at-Tirmidhi 1071, jugé hasan).') }
                ] }
            ]
        },
        {
            id: 'around', icon: 'person_pin', title: t('Around you every day', 'حولك كل يوم', 'Autour de toi chaque jour'),
            blocks: [
                { verse: [50, 17, 18] },
                { list: [
                    t('They take turns among you at Fajr and ʿAsr, and Allah asks them: “How did you leave My servants?” (Bukhari 555).', 'يتعاقبون فيكم عند الفجر والعصر، ويسألهم ربهم: كيف تركتم عبادي؟ (البخاري ٥٥٥).', 'Ils se relaient auprès de vous au Fajr et au ʿAsr, et Allah leur demande : « Comment avez-vous laissé Mes serviteurs ? » (Boukhari 555).'),
                    t('They pray for you as long as you stay where you prayed: «O Allah, forgive him; O Allah, have mercy on him» (Bukhari 445).', 'تصلّي عليك ما دمت في مصلّاك: «اللَّهُمَّ اغْفِرْ لَهُ، اللَّهُمَّ ارْحَمْهُ» (البخاري ٤٤٥).', 'Ils prient pour toi tant que tu restes là où tu as prié : « Ô Allah, pardonne-lui ; ô Allah, fais-lui miséricorde » (Boukhari 445).'),
                    t('Whoever’s “Amin” matches the angels’ “Amin”, his past sins are forgiven (Bukhari 780).', 'من وافق تأمينه تأمين الملائكة غُفر له ما تقدّم من ذنبه (البخاري ٧٨٠).', 'Celui dont le « Amin » coïncide avec celui des anges, ses péchés passés sont pardonnés (Boukhari 780).'),
                    t('On Friday they stand at the mosque doors writing those who come, first to last (Bukhari 929).', 'ويوم الجمعة يقفون على أبواب المسجد يكتبون الأول فالأول (البخاري ٩٢٩).', 'Le vendredi, ils se tiennent aux portes de la mosquée et inscrivent les arrivants, du premier au dernier (Boukhari 929).')
                ] },
                H('“When Allah loves a servant, He calls Jibril: I love so-and-so, so love him. Jibril loves him, then calls out to the people of heaven, and they love him; then acceptance is placed for him on earth.”',
                    '«إِذَا أَحَبَّ اللَّهُ الْعَبْدَ نَادَى جِبْرِيلَ: إِنَّ اللَّهَ يُحِبُّ فُلَانًا فَأَحْبِبْهُ، فَيُحِبُّهُ جِبْرِيلُ، فَيُنَادِي جِبْرِيلُ فِي أَهْلِ السَّمَاءِ... ثُمَّ يُوضَعُ لَهُ الْقَبُولُ فِي الْأَرْضِ».',
                    '« Quand Allah aime un serviteur, Il appelle Jibril : Allah aime untel, aime-le. Jibril l’aime, puis appelle les habitants du ciel… puis l’acceptation lui est accordée sur terre. »',
                    t('Bukhari 3209', 'البخاري ٣٢٠٩', 'Boukhari 3209'))
            ]
        },
        {
            id: 'away', icon: 'do_not_disturb_on', title: t('What keeps them away', 'ما يُبعدهم', 'Ce qui les éloigne'),
            blocks: [
                { p: t('“The angels do not enter a house in which there is a dog or images” (Bukhari 3225).', '«لَا تَدْخُلُ الْمَلَائِكَةُ بَيْتًا فِيهِ كَلْبٌ وَلَا تَصَاوِيرُ» (البخاري ٣٢٢٥).', '« Les anges n’entrent pas dans une maison où il y a un chien ou des images » (Boukhari 3225).') },
                { tip: t('Fill your home with what they love: the Quran, remembrance, prayer and good words.', 'املأ بيتك بما يحبّون: القرآن والذكر والصلاة والكلمة الطيبة.', 'Remplis ta maison de ce qu’ils aiment : le Coran, le rappel, la prière et les bonnes paroles.') }
            ]
        }
    ]
};

makeGuideApp('malaika', DOC, { ar: 'الملائكة', en: 'The angels', fr: 'Les anges' }, { saveProgress });
