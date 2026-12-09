import { KidsCards, kidsStrings } from '../lib/kids-cards.js';

// The short surahs children learn first, easiest first, and Ayat al-Kursi: the verses come from /api/quran
// (Uthmani script, translations) and are recited verse by verse by al-Husary (teaching). The tips are a
// simple explanation for the family; the hadiths quoted are in Bukhari (numbers from /api/hadith).
const t = (en, ar, fr) => ({ en, ar, fr });
const surah = (n, count) => t(`Surah ${n} · ${count} verses`, `السورة ${n} · ${count} آيات`, `Sourate ${n} · ${count} versets`);
const CARDS = [
    { quran: [1], icon: 'auto_awesome', color: '#2ca4ab', title: t('Al-Fātiḥa', 'الفاتحة', 'Al-Fâtiha'), tag: t('The Opening', 'أم الكتاب', 'L’Ouverture'),
      tip: t('We recite it in every rakʿa of every prayer: “There is no prayer for whoever does not recite the Opening of the Book” (Bukhari 756).', 'نقرؤها في كل ركعة من كل صلاة: «لا صلاة لمن لم يقرأ بفاتحة الكتاب» (البخاري 756).', 'On la récite à chaque rakʿa de chaque prière : « Pas de prière pour qui ne récite pas l’Ouverture du Livre » (Boukhari 756).'),
      ref: surah(1, 7) },
    { quran: [112], icon: 'counter_1', color: '#5b4fa8', title: t('Al-Ikhlāṣ', 'الإخلاص', 'Al-Ikhlâs'), tag: t('Sincerity', '', 'La sincérité'),
      tip: t('Allah is One, and nothing is like Him. The Prophet ﷺ said it equals a third of the Quran (Bukhari 5013).', 'الله واحد لا شبيه له. وقال النبي ﷺ إنها تعدل ثلث القرآن (البخاري 5013).', 'Allah est Unique, rien ne Lui ressemble. Le Prophète ﷺ a dit qu’elle équivaut à un tiers du Coran (Boukhari 5013).'),
      ref: surah(112, 4) },
    { quran: [113], icon: 'wb_twilight', color: '#e0a03f', title: t('Al-Falaq', 'الفلق', 'Al-Falaq'), tag: t('The Daybreak', '', 'L’Aube naissante'),
      tip: t('We ask Allah to protect us. Every night the Prophet ﷺ read Al-Ikhlāṣ, Al-Falaq and An-Nās into his hands and wiped his body three times (Bukhari 5017).', 'نستعيذ بالله ليحفظنا. وكان النبي ﷺ يقرأ كل ليلة الإخلاص والفلق والناس في كفّيه ثم يمسح بهما جسده ثلاث مرات (البخاري 5017).', 'On demande à Allah de nous protéger. Chaque soir, le Prophète ﷺ récitait Al-Ikhlâs, Al-Falaq et An-Nâs dans ses mains et s’en essuyait le corps trois fois (Boukhari 5017).'),
      ref: surah(113, 5) },
    { quran: [114], icon: 'groups', color: '#3b82c4', title: t('An-Nās', 'الناس', 'An-Nâs'), tag: t('Mankind', '', 'Les Hommes'),
      tip: t('We ask the Lord of all people to protect us from the whispers of Shayṭān. Read it with Al-Falaq before sleeping.', 'نستعيذ بربّ الناس من وسوسة الشيطان. اقرأها مع الفلق قبل النوم.', 'On demande au Seigneur des hommes de nous protéger des murmures de Satan. Récite-la avec Al-Falaq avant de dormir.'),
      ref: surah(114, 6) },
    { quran: [108], icon: 'water', color: '#1f7a8c', title: t('Al-Kawthar', 'الكوثر', 'Al-Kawthar'), tag: t('Abundance', '', 'L’Abondance'),
      tip: t('The shortest surah: Allah gave the Prophet ﷺ great good, so we pray and give thanks to Allah.', 'أقصر سورة في القرآن: أعطى الله نبيّه ﷺ الخير الكثير، فنصلّي لله ونشكره.', 'La plus courte sourate : Allah a donné au Prophète ﷺ un bien immense, alors on prie et on remercie Allah.'),
      ref: surah(108, 3) },
    { quran: [103], icon: 'hourglass_bottom', color: '#a8663e', title: t('Al-ʿAṣr', 'العصر', 'Al-ʿAsr'), tag: t('Time', '', 'Le Temps'),
      tip: t('Time is precious. The winners believe, do good, and remind each other of the truth and of patience.', 'الوقت ثمين. الفائزون هم الذين آمنوا وعملوا الصالحات وتواصوا بالحق والصبر.', 'Le temps est précieux. Les gagnants croient, font le bien, et se recommandent la vérité et la patience.'),
      ref: surah(103, 3) },
    { quran: [110], icon: 'flag', color: '#2f9e6e', title: t('An-Naṣr', 'النصر', 'An-Nasr'), tag: t('The Help', '', 'Le Secours'),
      tip: t('When Allah gives us success, we glorify Him, praise Him and ask His forgiveness.', 'إذا أعطانا الله النجاح سبّحناه وحمدناه واستغفرناه.', 'Quand Allah nous donne la réussite, on Le glorifie, on Le loue et on Lui demande pardon.'),
      ref: surah(110, 3) },
    { quran: [106], icon: 'home', color: '#d9a441', title: t('Quraysh', 'قريش', 'Quraych'), tag: t('Quraysh', '', 'Quraych'),
      tip: t('Allah fed us and kept us safe, so we worship the Lord of the Kaʿba.', 'الله أطعمنا وآمننا، فنعبد ربّ هذا البيت.', 'Allah nous a nourris et mis en sécurité, alors on adore le Seigneur de la Kaʿba.'),
      ref: surah(106, 4) },
    { quran: [105], icon: 'pets', color: '#7a6a4f', title: t('Al-Fīl', 'الفيل', 'Al-Fîl'), tag: t('The Elephant', '', 'L’Éléphant'),
      tip: t('The army with the elephant came to destroy the Kaʿba, and Allah sent birds to stop them.', 'جاء جيش الفيل ليهدم الكعبة، فأرسل الله عليهم طيرًا أبابيل.', 'L’armée de l’éléphant vint détruire la Kaʿba, et Allah envoya des oiseaux pour l’arrêter.'),
      ref: surah(105, 5) },
    { quran: [111], icon: 'local_fire_department', color: '#c0563b', title: t('Al-Masad', 'المسد', 'Al-Masad'), tag: t('The Palm Fibre', '', 'Les Fibres'),
      tip: t('Abū Lahab hurt the Prophet ﷺ; his wealth did not help him. Being kind matters more than being rich.', 'آذى أبو لهب النبيَّ ﷺ فلم ينفعه ماله. الإحسان أهم من المال.', 'Abou Lahab a fait du mal au Prophète ﷺ ; sa richesse ne l’a pas aidé. La bonté compte plus que l’argent.'),
      ref: surah(111, 5) },
    { quran: [109], icon: 'do_not_disturb_on', color: '#8a5a9e', title: t('Al-Kāfirūn', 'الكافرون', 'Al-Kâfiroun'), tag: t('The Disbelievers', '', 'Les Infidèles'),
      tip: t('We worship Allah alone: “For you your religion, and for me mine.”', 'نعبد الله وحده: ﴿لكم دينكم ولي دين﴾.', 'On n’adore qu’Allah : « À vous votre religion, et à moi ma religion. »'),
      ref: surah(109, 6) },
    { quran: [107], icon: 'volunteer_activism', color: '#4a8a5c', title: t('Al-Māʿūn', 'الماعون', 'Al-Mâʿoun'), tag: t('Small Kindnesses', '', 'L’Ustensile'),
      tip: t('Pray on time, care for orphans, feed the poor and lend a hand.', 'صلِّ في وقتها، وأكرم اليتيم، وأطعم المسكين، وساعد غيرك.', 'Prie à l’heure, prends soin des orphelins, nourris le pauvre et rends service.'),
      ref: surah(107, 7) },
    { quran: [104], icon: 'record_voice_over', color: '#91363d', title: t('Al-Humaza', 'الهمزة', 'Al-Humaza'), tag: t('The Slanderer', '', 'Les Calomniateurs'),
      tip: t('Do not mock people or speak badly of them, and do not love money too much.', 'لا تسخر من الناس ولا تَعِبْهم، ولا تُحبّ المال حبًّا شديدًا.', 'Ne te moque pas des gens, ne dis pas de mal d’eux, et n’aime pas trop l’argent.'),
      ref: surah(104, 9) },
    { quran: [102], icon: 'inventory_2', color: '#5a7f9e', title: t('At-Takāthur', 'التكاثر', 'At-Takâthour'), tag: t('Competing for More', '', 'La Course aux richesses'),
      tip: t('Wanting more and more things distracts us; we will be asked about every blessing.', 'التنافس على الكثرة يُلهينا، وسنُسأل عن كل نعمة.', 'Vouloir toujours plus nous distrait ; on sera interrogé sur chaque bienfait.'),
      ref: surah(102, 8) },
    { quran: [2, 255, 255], icon: 'shield', color: '#3e41a8', title: t('Āyat al-Kursī', 'آية الكرسي', 'Âyat al-Koursî'), tag: t('The greatest verse', 'أعظم آية', 'Le plus grand verset'),
      tip: t('Read it in bed: Allah keeps a guard over you and Shayṭān cannot come near you until the morning (Bukhari 2311).', 'اقرأها في فراشك: لا يزال عليك من الله حافظ ولا يقربك شيطان حتى تصبح (البخاري 2311).', 'Récite-le au lit : Allah te garde et Satan ne peut t’approcher jusqu’au matin (Boukhari 2311).'),
      ref: t('Al-Baqara 2:255', 'البقرة: 255', 'Al-Baqara 2:255') }
];

export class KidsurahsApp extends KidsCards {
    static app = 'kidsurahs';
    static cards = CARDS;
    static strings = kidsStrings({
        en: { title: 'Short surahs for kids', lead: 'Tap the card to see the surah, listen, and repeat it until you know it.' },
        ar: { title: 'قصار السور للأطفال', lead: 'اضغط على البطاقة لترى السورة، واستمع إليها وردّدها حتى تحفظها.' },
        fr: { title: 'Petites sourates pour enfants', lead: 'Touche la carte pour voir la sourate, écoute-la et répète-la jusqu’à la connaître.' }
    });
}

customElements.get('kidsurahs-app') || customElements.define('kidsurahs-app', KidsurahsApp);
