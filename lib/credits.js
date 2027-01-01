import { BRAND } from './brand.js';

// Where each app's content comes from, shown on the credits page (/credits/).
// One list for the whole site: pages do not repeat their sources, they link here.
// name: the work or the site; url: where it was taken from; what: what the site uses from it.

const t = (en, ar, fr) => ({ en, ar, fr });

/** Code, fonts and data used by every page. */
export const SITE_CREDITS = [
    { name: 'Lit', url: 'https://lit.dev', what: t('Web components the apps are built with (BSD-3-Clause).', 'مكتبة المكوّنات التي بُنيت بها التطبيقات (رخصة BSD-3).', 'Composants web des applications (licence BSD-3).') },
    { name: 'Google Fonts — Figtree, Noto Naskh Arabic, Amiri Quran', url: 'https://fonts.google.com', what: t('Typefaces, served from this site (SIL Open Font License).', 'الخطوط، تُحمَّل من الموقع نفسه (رخصة SIL المفتوحة).', 'Polices, servies par ce site (SIL Open Font License).') },
    { name: 'Amiri, Scheherazade New, Aref Ruqaa, Reem Kufi, Noto Nastaliq Urdu', url: 'https://fonts.google.com', what: t('The Arabic scripts offered when sharing a text as an image, downloaded only when chosen (SIL Open Font License).', 'الخطوط العربية المعروضة عند مشاركة نص صورةً، تُحمَّل عند اختيارها فقط (رخصة SIL المفتوحة).', 'Les écritures arabes proposées pour partager un texte en image, chargées seulement si choisies (SIL Open Font License).') },
    { name: 'Material Symbols', url: 'https://fonts.google.com/icons', what: t('Icons (Apache 2.0).', 'الأيقونات (رخصة Apache 2.0).', 'Icônes (Apache 2.0).') },
    { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('Quran text in five scripts and 46 translations, hosted in /api.', 'نص القرآن بخمس روايات ورسوم و٤٦ ترجمة، مستضافة في /api.', 'Texte du Coran en cinq écritures et 46 traductions, hébergés dans /api.') },
    { name: 'fawazahmed0 / hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('Hadith collections in Arabic, English and French, hosted in /api.', 'كتب الحديث بالعربية والإنجليزية والفرنسية، مستضافة في /api.', 'Recueils de hadiths en arabe, anglais et français, hébergés dans /api.') },
    { name: 'Open-Meteo', url: 'https://open-meteo.com', what: t('The weather where you are, for the reminders of rain and great heat (only your prayer-times city, rounded).', 'الطقس في مدينتك، لتذكيرات المطر وشدة الحر (مدينة مواقيت الصلاة فقط، بتقريب).', 'La météo chez vous, pour les rappels de pluie et de grande chaleur (seulement la ville des horaires, arrondie).') },
    { name: 'EveryAyah', url: 'https://everyayah.com', what: t('Recitation audio, verse by verse (streamed when you press play).', 'التلاوات آيةً آية (تُشغَّل من موقعهم عند الضغط على تشغيل).', 'Récitations verset par verset (lues depuis leur site).') },
    { name: 'AlAdhan · Islamic calendar API', url: 'https://aladhan.com/islamic-calendar-api', what: t('The start and length of each Hijri month as announced by the Hijri Calendar Committee of Saudi Arabia, for every Hijri date on the site (asked for the year ahead, kept on the device).', 'بداية كل شهر هجري وعدد أيامه كما أعلنتها لجنة التقويم الهجري في السعودية، لكل تاريخ هجري في الموقع (تُطلب للسنة القادمة وتُحفظ على الجهاز).', 'Le début et la durée de chaque mois hégirien tels qu’annoncés par le comité du calendrier hégirien d’Arabie saoudite, pour toutes les dates hégiriennes du site (demandés pour l’année à venir, gardés sur l’appareil).') },
    { name: 'GeoNames', url: 'https://www.geonames.org', what: t('Cities, their names in Arabic and French, and time zones (CC BY 4.0).', 'المدن وأسماؤها بالعربية والفرنسية ومناطقها الزمنية (رخصة CC BY 4.0).', 'Villes, noms arabes et français, fuseaux horaires (CC BY 4.0).') },
    { name: 'quran.com', url: 'https://quran.com', what: t('Inspiration for the design of the site.', 'مصدر إلهام لتصميم الموقع.', 'Inspiration pour le design du site.') }
];

// Repeated entries.
const QH = { name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French; each hadith wording checked there.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية؛ ونصّ كل حديث مدقّق فيها.', 'Les versets et hadiths cités, en arabe, anglais et français ; chaque hadith y a été vérifié.') };
const Q = { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('The verses, with their English and French translations.', 'الآيات مع ترجماتها الإنجليزية والفرنسية.', 'Les versets, avec leurs traductions anglaise et française.') };
const ALB = what => ({ name: BRAND.en, what });
const OWN = ALB(t(`The guide, written for ${BRAND.en} from the Quran and the Sunnah, with the views of the schools (the Maliki view of Tunisia among them).`, `الدليل، كُتب ${BRAND.arLi} من القرآن والسنة مع أقوال المذاهب (ومنها المذهب المالكي في تونس).`, `Le guide, rédigé pour ${BRAND.en} d’après le Coran et la Sunna, avec les avis des écoles (dont l’avis malikite de Tunisie).`));
const IDEA = ALB(t(`The texts, written for ${BRAND.en} with their sources.`, `النصوص، كُتبت ${BRAND.arLi} مع مصادرها.`, `Les textes, rédigés pour ${BRAND.en} avec leurs sources.`));
const niyat = (path, en, ar, fr) => ({ name: 'Niyat · niyatapp.com', url: 'https://niyatapp.com/' + path, what: t(en, ar, fr) });
const muhasaba = path => ({ name: 'Muhasaba · muhasaba.me', url: 'https://muhasaba.me/' + path, what: t('The idea and outline of this page; the text is our own, with its sources.', 'فكرة هذه الصفحة ومخططها؛ والنص من تحريرنا مع مصادره.', 'L’idée et le plan de cette page ; le texte est le nôtre, avec ses sources.') });

/** Per app, by its id in lib/apps.js. */
export const APP_CREDITS = {
    quran: [
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('Arabic text (Hafs, Warsh, Qaloon…) and the translations.', 'النص العربي (حفص، ورش، قالون…) والترجمات.', 'Texte arabe (Hafs, Warsh, Qaloun…) et traductions.') },
        { name: 'EveryAyah', url: 'https://everyayah.com', what: t('Recitations of nine reciters.', 'تلاوات تسعة قرّاء.', 'Récitations de neuf récitateurs.') },
        { name: 'المقرئ · Nuqayah', url: 'https://ar.muqri.com', what: t('Idea of the listening panel: repeats and pauses to memorise.', 'فكرة لوحة الاستماع: التكرار والمهلة للحفظ.', 'Idée du panneau d’écoute : répétitions et pauses.') }
    ],
    encyclopedia: [
        { name: 'موسوعة التفسير الموضوعي للقرآن الكريم · مركز تفسير للدراسات القرآنية', url: 'https://modoee.com', what: t('Catalogue of the papers (titles, volumes, topics, outlines, cited verses). The papers are read on modoee.com.', 'فهرس الأبحاث (العناوين والمجلدات والموضوعات والفهارس والآيات). تُقرأ الأبحاث في موقع الموسوعة.', 'Catalogue des études (titres, volumes, thèmes, sommaires, versets). Les études se lisent sur modoee.com.') }
    ],
    radio: [
        { name: 'mp3quran.net', url: 'https://www.mp3quran.net', what: t('The list of live stations (public API) and their audio streams.', 'قائمة الإذاعات المباشرة (واجهتهم البرمجية العامة) وبثّها الصوتي.', 'La liste des radios en direct (leur API publique) et leurs flux audio.') },
        { name: 'Quran Station · Muslim Daily Tools', url: 'https://chromewebstore.google.com/detail/quran-station/angdimijeelplemmdnedhnjidadfphom', what: t('The idea of the app: many stations, one tap, the last one remembered.', 'فكرة التطبيق: إذاعات كثيرة بلمسة واحدة، مع تذكّر آخر إذاعة.', 'L’idée de l’application : de nombreuses radios, une touche, la dernière mémorisée.') }
    ],
    recitations: [
        { name: 'mp3quran.net', url: 'https://www.mp3quran.net', what: t('The list of reciters and recitations (public API) and the audio.', 'قائمة القرّاء والتلاوات (واجهتهم البرمجية العامة) والتسجيلات.', 'La liste des récitateurs et récitations (API publique) et l’audio.') }
    ],
    qsearch: [
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('The Arabic text and the English (Umm Muhammad) and French (Hamidullah) translations searched.', 'النص العربي والترجمتان الإنجليزية (أم محمد) والفرنسية (حميد الله) اللتان يُبحث فيهما.', 'Le texte arabe et les traductions anglaise (Umm Muhammad) et française (Hamidullah).') },
        { name: 'Alfanous', url: 'https://github.com/Alfanous-team/alfanous', what: t('Inspiration: a search engine for the Quran.', 'مصدر إلهام: محرك بحث في القرآن.', 'Inspiration : un moteur de recherche coranique.') }
    ],
    tracker: [
        { name: BRAND.en, what: t('The checklist, written for the app; nothing leaves the device.', 'القائمة كُتبت لهذا التطبيق؛ ولا يغادر شيء جهازك.', 'La liste, rédigée pour l’application ; rien ne quitte l’appareil.') }
    ],
    ramadan: [
        { name: 'Falah.io', url: 'https://falah.io/en/ramadan-countdown/', what: t('The countdown this one follows.', 'العد التنازلي الذي يحاكيه.', 'Le compte à rebours dont il s’inspire.') },
        { name: 'تقويم أم القرى', what: t('The first day of Ramadan and of Shawwal, from the browser’s Umm al-Qura calendar.', 'أول رمضان وأول شوال من تقويم أم القرى في المتصفح.', 'Le premier jour du Ramadan et de Chawwal, d’après le calendrier Umm al-Qura du navigateur.') }
    ],
    siyam: [
        { name: BRAND.en, what: t('The days are calculated on the device from the Umm al-Qura calendar; each ruling names its source (Quran, Bukhari, Muslim, the Sunan).', 'تُحسب الأيام على الجهاز من تقويم أم القرى، ويُذكر لكل حكم مصدره (القرآن، البخاري، مسلم، السنن).', 'Les jours sont calculés sur l’appareil d’après le calendrier Umm al-Qura ; chaque règle cite sa source.') },
        { name: 'tayyib-fasting-calendar', url: 'https://github.com/edwgiz/tayyib-fasting-calendar', what: t('Inspiration: a calendar of sunnah and forbidden fasting days (MIT).', 'مصدر إلهام: تقويم لأيام الصيام المسنونة والمنهي عنها (رخصة MIT).', 'Inspiration : un calendrier des jeûnes sunna et interdits (MIT).') }
    ],
    salat: [
        { name: 'fawazahmed0 / hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The hadiths quoted (Bukhari, Muslim, Abu Dawud, Ibn Majah) and their grades.', 'الأحاديث المذكورة (البخاري ومسلم وأبو داود وابن ماجه) ودرجاتها.', 'Les hadiths cités (Boukhari, Mouslim, Abou Daoud, Ibn Maja) et leurs degrés.') },
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('Al-Fatiha, al-Ikhlas and the verse of wudu, with their translations.', 'الفاتحة والإخلاص وآية الوضوء مع ترجماتها.', 'Al-Fatiha, al-Ikhlas et le verset des ablutions, avec leurs traductions.') }
    ],
    inheritance: [
        { name: 'Falah.io', url: 'https://falah.io/en/inheritance/', what: t(`The calculator this one follows; ${BRAND.en} adds grandchildren, half-siblings, maternal siblings, both grandmothers and the guide.`, `الحاسبة التي يحاكيها؛ وزاد ${BRAND.ar} أولاد الابن والإخوة لأب ولأم والجدتين والدليل.`, `Le calculateur dont il s’inspire ; ${BRAND.en} ajoute petits-enfants, demi-frères et sœurs, utérins, les deux grand-mères et le guide.`) },
        { name: 'fawazahmed0 / hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The hadiths quoted (Bukhari 2742, 6732, 6736, 6764; Abu Dawud 2870).', 'الأحاديث المذكورة (البخاري 2742، 6732، 6736، 6764؛ أبو داود 2870).', 'Les hadiths cités (Boukhari 2742, 6732, 6736, 6764 ; Abou Daoud 2870).') }
    ],
    zakat: [
        { name: BRAND.en, what: t('The calculation: 2.5% above the nisab of 85 g of gold or 595 g of silver, with prices you enter.', 'الحساب: ربع العشر فوق نصاب ٨٥ غ من الذهب أو ٥٩٥ غ من الفضة، بالأسعار التي تدخلها.', 'Le calcul : 2,5 % au-delà du nisab de 85 g d’or ou 595 g d’argent, aux prix saisis.') },
        { name: 'fawazahmed0 / exchange-api', url: 'https://github.com/fawazahmed0/exchange-api', what: t('Live prices of gold and silver in 25 currencies, fetched only when you ask (CC0).', 'أسعار الذهب والفضة اليومية بخمس وعشرين عملة، تُجلب عند طلبك فقط (CC0).', 'Cours de l’or et de l’argent dans 25 devises, récupérés seulement à votre demande (CC0).') },
        { name: 'Falah.io', url: 'https://falah.io/en/zakat/', what: t('The calculator this one follows: live prices, progress to the nisab, yearly log, printed summary.', 'الحاسبة التي يحاكيها: الأسعار المباشرة، والتقدم نحو النصاب، والسجل السنوي، وطباعة الملخص.', 'Le calculateur dont il s’inspire : cours en direct, progression vers le nisab, journal annuel, résumé imprimé.') },
        { name: 'fawazahmed0 / hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The hadiths quoted in the guide (Bukhari, Muslim, Abu Dawud).', 'الأحاديث المذكورة في الدليل (البخاري ومسلم وأبو داود).', 'Les hadiths cités dans le guide (Boukhari, Mouslim, Abou Daoud).') },
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('The verses quoted in the guide and their translations.', 'الآيات المذكورة في الدليل وترجماتها.', 'Les versets cités dans le guide et leurs traductions.') }
    ],
    discover: [
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('The verses and their English and French translations.', 'نص الآيات وترجماتها الإنجليزية والفرنسية.', 'Les versets et leurs traductions anglaise et française.') },
        { name: 'fawazahmed0 / hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The hadiths quoted (Bukhari, Muslim).', 'الأحاديث المذكورة (البخاري ومسلم).', 'Les hadiths cités (Boukhari, Mouslim).') }
    ],
    tafsir: [
        { name: 'spa5k / tafsir_api', url: 'https://github.com/spa5k/tafsir_api', what: t('The texts of the classical tafsirs (al-Tabari, al-Baghawi, al-Qurtubi, al-Jalalayn), checked verse by verse; the notes of modern editions are left out.', 'نصوص كتب التفسير (الطبري والبغوي والقرطبي والجلالين)، مدقّقة آيةً آية، دون حواشي الطبعات الحديثة.', 'Les textes des tafsirs classiques, vérifiés verset par verset, sans les notes des éditions modernes.') },
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('The verses above each comment.', 'نص الآيات فوق كل تعليق.', 'Les versets au-dessus de chaque commentaire.') }
    ],
    hifz: [
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('Quran text and the pages of the Madani mushaf.', 'نص القرآن وصفحات المصحف المدني.', 'Texte du Coran et pages du mushaf de Médine.') }
    ],
    khatma: [
        { name: 'Falah · Khatam planner', url: 'https://falah.io/en/quran-planner/', what: t('The app this one follows: the plan, today’s portion and the catch-up arithmetic (MIT).', 'التطبيق الذي يحاكيه: الخطة ووِرد اليوم وطريقة إعادة التوزيع (رخصة MIT).', 'L’application dont il s’inspire : le plan, la portion du jour et le calcul du rattrapage (MIT).') },
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('The pages of the Madani mushaf, to name the verses of each portion.', 'صفحات المصحف المدني لتسمية آيات كل وِرد.', 'Les pages du mushaf de Médine, pour nommer les versets de chaque portion.') }
    ],
    juzamma: [
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('Quran text (Hafs) and the translations of Umm Muhammad (English) and Muhammad Hamidullah (French).', 'نص القرآن برواية حفص وترجمتا أم محمد (الإنجليزية) ومحمد حميد الله (الفرنسية).', 'Texte du Coran (Hafs) et les traductions d’Umm Muhammad (anglais) et de Muhammad Hamidullah (français).') },
        { name: 'EveryAyah', url: 'https://everyayah.com', what: t('Recitations, verse by verse.', 'التلاوات آيةً آية.', 'Récitations verset par verset.') }
    ],
    tabarak: [
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('Quran text (Hafs) and the translations of Umm Muhammad (English) and Muhammad Hamidullah (French).', 'نص القرآن برواية حفص وترجمتا أم محمد (الإنجليزية) ومحمد حميد الله (الفرنسية).', 'Texte du Coran (Hafs) et les traductions d’Umm Muhammad (anglais) et de Muhammad Hamidullah (français).') },
        { name: 'EveryAyah', url: 'https://everyayah.com', what: t('Recitations, verse by verse.', 'التلاوات آيةً آية.', 'Récitations verset par verset.') }
    ],
    qadsamia: [
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('Quran text (Hafs) and the translations of Umm Muhammad (English) and Muhammad Hamidullah (French).', 'نص القرآن برواية حفص وترجمتا أم محمد (الإنجليزية) ومحمد حميد الله (الفرنسية).', 'Texte du Coran (Hafs) et les traductions d’Umm Muhammad (anglais) et de Muhammad Hamidullah (français).') },
        { name: 'EveryAyah', url: 'https://everyayah.com', what: t('Recitations, verse by verse.', 'التلاوات آيةً آية.', 'Récitations verset par verset.') }
    ],
    muqri: [
        { name: 'المقرئ · Nuqayah', url: 'https://ar.muqri.com', what: t('The app this one follows: listen and repeat one verse at a time.', 'التطبيق الذي يحاكيه: الاستماع والترديد آيةً آية.', 'L’application dont il s’inspire : écouter et répéter verset par verset.') },
        { name: 'EveryAyah', url: 'https://everyayah.com', what: t('Recitations.', 'التلاوات.', 'Récitations.') },
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('Quran text.', 'نص القرآن.', 'Texte du Coran.') }
    ],
    hadith: [
        { name: 'fawazahmed0 / hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('Texts, translations and grades of the ten collections.', 'نصوص الكتب العشرة وترجماتها ودرجاتها.', 'Textes, traductions et degrés des dix recueils.') },
        { name: 'AhmedBaset / hadith-json (sunnah.com)', url: 'https://github.com/AhmedBaset/hadith-json', what: t(`Arabic titles of the books; the French titles were written for ${BRAND.en}.`, `عناوين الكتب بالعربية؛ والعناوين الفرنسية كُتبت ${BRAND.arLi}.`, `Titres arabes des livres ; titres français rédigés pour ${BRAND.en}.`) }
    ],
    wasaya: [
        { name: 'الكلم الطيب — 100 وصية نبوية', url: 'https://kalemtayeb.com/ahadeeth/section/160', what: t('The counsels and their references.', 'الوصايا ومراجعها.', 'Les conseils et leurs références.') },
        { name: 'توعية دينية — «أعظم ثلاثة أذكار»', url: 'https://www.facebook.com/reel/2367504200690101', what: t('Counsels 100–102 on istighfar; their wording checked in Bukhari, Muslim, Abu Dawud and al-Tirmidhi.', 'الوصايا ١٠٠–١٠٢ في الاستغفار؛ وروجعت ألفاظها في البخاري ومسلم وأبي داود والترمذي.', 'Conseils 100–102 sur l’istighfar ; leur texte vérifié dans Boukhari, Mouslim, Abou Daoud et at-Tirmidhi.') }
    ],
    tazkiya: [
        { name: 'الكلم الطيب — «تزكية النفس ومعالجة الآفات» لعبد الله بن محمد اليوسف', url: 'https://kalemtayeb.com/safahat/sub/1963', what: t('The 12 articles of the book.', 'مقالات الكتاب الاثنتا عشرة.', 'Les 12 articles du livre.') },
        { name: 'الكلم الطيب — «قواعد وفوائد في تزكية النفس» لسلطان العمري', url: 'https://kalemtayeb.com/hekam/section/136', what: t('The 225 short rules.', 'القواعد والفوائد المئتان والخمس والعشرون.', 'Les 225 règles brèves.') }
    ],
    sabr: [
        { name: 'الكلم الطيب — مفضلة «الصبر والرضا»', url: 'https://kalemtayeb.com/favs/49', what: t('The 28 entries and their explanations (تطريز رياض الصالحين and other books).', 'المقولات الثمان والعشرون وشروحها (تطريز رياض الصالحين وغيره).', 'Les 28 entrées et leurs explications.') },
        { name: 'Muhasaba · muhasaba.me', url: 'https://muhasaba.me/sabr', what: t('The idea and outline of «Patience in practice»: patience with prayer, a nightly review, patience and gratitude; the text is our own.', 'فكرة «الصبر عملياً» ومخططه: الصبر مع الصلاة، والمراجعة الليلية، والصبر والشكر؛ والنص من تحريرنا.', 'L’idée et le plan de « La patience en pratique » : la patience avec la prière, le bilan du soir, patience et gratitude ; le texte est le nôtre.') },
        QH
    ],
    ahdath: [
        { name: 'الكلم الطيب — «ترتيب أحداث السيرة النبوية»', url: 'https://kalemtayeb.com/hekam/section/131', what: t('The 434 entries, from «الخلاصة البهية في ترتيب أحداث السيرة النبوية» by Wahid ʿAbd al-Salam Bali.', 'المقولات الأربعمئة والأربع والثلاثون، من «الخلاصة البهية في ترتيب أحداث السيرة النبوية» للشيخ وحيد عبد السلام بالي.', 'Les 434 entrées, tirées de « الخلاصة البهية في ترتيب أحداث السيرة النبوية » de Wahid ʿAbd al-Salam Bali.') }
    ],
    sahabasuwar: [
        { name: 'الكلم الطيب — «صور من حياة الصحابة» لعبد الرحمن رأفت الباشا', url: 'https://kalemtayeb.com/safahat/sub/3474', what: t('The 108 stories and the meaning of their words.', 'القصص المئة والثماني ومعاني كلماتها.', 'Les 108 récits et le sens de leurs mots.') }
    ],
    salaf: [
        { name: 'الكلم الطيب — «حياة السلف بين القول والعمل»', url: 'https://kalemtayeb.com/hekam/section/143', what: t('The 2,345 sayings in 25 pages, each with its book; grouped here by topic.', 'الأقوال والأخبار الألفان والثلاثمئة والخمسة والأربعون في خمس وعشرين صفحة، كلٌّ بمصدره؛ وجُمعت هنا حسب الباب.', 'Les 2 345 paroles en 25 pages, chacune avec son livre ; regroupées ici par thème.') }
    ],
    qulub: [
        { name: 'الكلم الطيب — «طب القلوب»', url: 'https://kalemtayeb.com/safahat/section/86', what: t('The 201 articles of its 11 series (أهمية القلب، القلب المريض، جرعات الدواء، أعمال القلوب، فقه القلوب…), each with its writer where the site names one.', 'المقالات المئتان والواحدة في سلاسلها الإحدى عشرة (أهمية القلب، القلب المريض، جرعات الدواء، أعمال القلوب، فقه القلوب…)، كلٌّ بكاتبه حيث يذكره الموقع.', 'Les 201 articles de ses 11 séries, chacun avec son auteur quand le site le nomme.') }
    ],
    names: [
        { name: BRAND.en, what: t('The 99 Names with transliteration and short meanings in Arabic, English and French, written for this app.', 'الأسماء الحسنى مع النطق ومعانٍ مختصرة بالعربية والإنجليزية والفرنسية، كُتبت لهذا التطبيق.', 'Les 99 Noms, translittération et sens courts en arabe, anglais et français, rédigés pour l’application.') }
    ],
    ibnkathir: [
        { name: 'الكلم الطيب — فوائد من تفسير ابن كثير', url: 'https://kalemtayeb.com/quran/section/202', what: t('The insights from the tafsir of Ibn Kathir.', 'الفوائد من تفسير ابن كثير.', 'Les perles du tafsir d’Ibn Kathir.') }
    ],
    fawaid: [
        { name: 'فائدة · faidah.app', url: 'https://faidah.app/library?tab=categories', what: t('The books and their selected benefits.', 'الكتب وفوائدها المنتقاة.', 'Les livres et leurs bienfaits choisis.') },
        { name: 'نقطة اكتشاف · أوبة · جبران جابر · وذكّر · توعية دينية · حكاية تسندك', url: 'https://www.facebook.com/reel/28869504596065733', what: t('The twelve short videos written out in «فوائد من مقاطع دعوية» (also إبراهيم، عرض المزيد، نور الآيات، أثر، الطريق إلى الجنة).', 'المقاطع الاثنا عشر المكتوبة في «فوائد من مقاطع دعوية» (ومنها: إبراهيم، عرض المزيد، نور الآيات، أثر، الطريق إلى الجنة).', 'Les douze courtes vidéos transcrites dans « فوائد من مقاطع دعوية » (aussi إبراهيم، عرض المزيد، نور الآيات، أثر، الطريق إلى الجنة).') }
    ],
    goals: [
        { name: 'الكلم الطيب — لمحات قرآنية', url: 'https://kalemtayeb.com/safahat/sub/872', what: t('The articles on the goal of each surah.', 'مقالات أهداف السور.', 'Les articles sur le but de chaque sourate.') }
    ],
    tartib: [
        { name: 'الكلم الطيب — أسرار ترتيب القرآن', url: 'https://kalemtayeb.com/quran/section/173', what: t('The articles on the order of the surahs.', 'مقالات أسرار ترتيب السور.', 'Les articles sur l’ordre des sourates.') }
    ],
    kidsduas: [{ name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية.', 'Les versets et hadiths cités, en arabe, anglais et français.') }],
    kidsurahs: [{ name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('Quran text (Hafs) and the translations of Umm Muhammad (English) and Muhammad Hamidullah (French).', 'نص القرآن برواية حفص وترجمتا أم محمد (الإنجليزية) ومحمد حميد الله (الفرنسية).', 'Texte du Coran (Hafs) et les traductions d’Umm Muhammad (anglais) et de Muhammad Hamidullah (français).') }, { name: 'EveryAyah', url: 'https://everyayah.com', what: t('Recitations, verse by verse.', 'التلاوات آيةً آية.', 'Récitations verset par verset.') }],
    kidsadab: [{ name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية.', 'Les versets et hadiths cités, en arabe, anglais et français.') }],
    kidspillars: [{ name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية.', 'Les versets et hadiths cités, en arabe, anglais et français.') }],
    kids: [
        { name: 'ما لا يسع أطفال المسلمين جهله · kids.islamenc.com', url: 'https://kids.islamenc.com/ar', what: t('The questions and answers, in Arabic, English and French.', 'الأسئلة والأجوبة بالعربية والإنجليزية والفرنسية.', 'Les questions et réponses, en arabe, anglais et français.') }
    ],
    quiz: [
        { name: BRAND.en, what: t('120 questions written for the app from the Quran, the Sahihs, the Sunan and the Sira.', '١٢٠ سؤالاً كُتبت للتطبيق من القرآن والصحيحين والسنن والسيرة.', '120 questions rédigées pour l’application.') },
        { name: 'منصة سؤال · quizzer.one', url: 'https://quizzer.one', what: t('Six question sets, shared with their authors’ agreement.', 'ست مجموعات أسئلة، بموافقة معدّيها.', 'Six séries de questions, avec l’accord de leurs auteurs.') },
        { name: 'نقاية · Nuqayah', url: 'https://nuqayah.com', what: t('Authors of منصة سؤال.', 'من معدّي منصة سؤال.', 'Auteurs de منصة سؤال.') },
        { name: 'عليكم بسنتي', url: 'http://sunnty.sjaser.net', what: t('Authors of منصة سؤال.', 'من معدّي منصة سؤال.', 'Auteurs de منصة سؤال.') }
    ],
    azkar: [
        { name: 'حصن المسلم · سعيد بن علي بن وهف القحطاني', what: t('The morning and evening adhkar and their virtues.', 'أذكار الصباح والمساء وفضائلها.', 'Les adhkar du matin et du soir et leurs mérites.') }
    ],
    hisn: [
        { name: 'حصن المسلم · سعيد بن علي بن وهف القحطاني', what: t('The supplications, with their English translation and references.', 'الأدعية مع ترجمتها الإنجليزية ومراجعها.', 'Les invocations, leur traduction anglaise et leurs références.') },
        { name: 'hisnmuslim.com', url: 'https://hisnmuslim.com', what: t(`Arabic chapter titles; the French titles were written for ${BRAND.en}.`, `عناوين الأبواب بالعربية؛ والعناوين الفرنسية كُتبت ${BRAND.arLi}.`, `Titres arabes des chapitres ; titres français rédigés pour ${BRAND.en}.`) }
    ],
    duas: [
        { name: BRAND.en, what: t('The list of the 55 supplications and who made them, chosen for the app.', 'قائمة الأدعية الخمسة والخمسين ومن دعا بها، اختيرت لهذا التطبيق.', 'La liste des 55 invocations et de leurs auteurs, choisie pour l’application.') },
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('The verses in Arabic, English and French.', 'نص الآيات بالعربية والإنجليزية والفرنسية.', 'Les versets en arabe, anglais et français.') }
    ],
    sharh: [
        { name: 'الكلم الطيب — شرح حصن المسلم', url: 'https://kalemtayeb.com/safahat/sub/328', what: t('The 120 articles explaining the supplications.', 'المقالات المئة والعشرون في شرح الأذكار.', 'Les 120 articles d’explication.') }
    ],
    tasbih: [
        { name: BRAND.en, what: t('Common adhkar from the Sunnah, with meanings in English and French.', 'أذكار مأثورة من السنة، مع معانيها بالإنجليزية والفرنسية.', 'Adhkar de la Sunna, avec leur sens en anglais et en français.') }
    ],
    prayer: [
        { name: 'PrayTimes.org', url: 'https://praytimes.org', what: t('Astronomical formulas of the calculation, done on the device; methods as in the Aladhan API.', 'المعادلات الفلكية للحساب على الجهاز؛ وطرق الحساب كما في Aladhan.', 'Formules astronomiques du calcul, fait sur l’appareil ; méthodes comme l’API Aladhan.') },
        { name: 'GeoNames', url: 'https://www.geonames.org', what: t('City search (CC BY 4.0).', 'البحث عن المدن (رخصة CC BY 4.0).', 'Recherche de villes (CC BY 4.0).') }
    ],
    qibla: [
        { name: BRAND.en, what: t('Great-circle bearing to the Kaaba, calculated on the device.', 'اتجاه الكعبة بحساب الدائرة العظمى على الجهاز.', 'Direction de la Kaaba calculée sur l’appareil.') }
    ],
    today: [
        { name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية.', 'Les versets et hadiths cités, en arabe, anglais et français.') },
        { name: BRAND.en, what: t('The choice of the day, and the texts of each occasion (scripts/build_today.py).', 'اختيار اليوم ونصوص كل مناسبة.', 'Le choix du jour et les textes de chaque occasion.') }
    ],
    mushaf: [
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('The Uthmani text and the 604 pages of the Madani mushaf.', 'الرسم العثماني وصفحات مصحف المدينة الستمئة وأربع.', 'Le texte ʿuthmani et les 604 pages du mushaf de Médine.') }
    ],
    reminders: [{ name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية.', 'Les versets et hadiths cités, en arabe, anglais et français.') }, { name: 'Bakar Mohamed', url: 'https://www.facebook.com/reel/1160329996714016/', what: t('The idea of the reminders on Rajab and the end of the year.', 'فكرة تذكيرَي رجب ونهاية السنة.', 'L’idée des rappels sur Rajab et la fin de l’année.') }],
    kursi: [{ name: 'Everything Islam · AllahsWord.com', url: 'https://allahsword.com', what: t('Idea and outline of this guide; the text here is our own, with its sources.', 'فكرة هذا الدليل ومخططه؛ والنص هنا من تحريرنا مع مصادره.', 'Idée et plan de ce guide ; le texte est le nôtre, avec ses sources.') }, { name: 'تفسير ابن كثير، تفسير السعدي', what: t('The explanation of each phrase.', 'شرح كل جملة من الآية.', 'L’explication de chaque phrase.') }, { name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية.', 'Les versets et hadiths cités, en arabe, anglais et français.') }],
    dayn: [{ name: 'تفسير ابن كثير، تفسير السعدي، تفسير الطبري', what: t('The explanation of each part of the verse.', 'شرح كل جزء من الآية.', 'L’explication de chaque partie du verset.') }, { name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية.', 'Les versets et hadiths cités, en arabe, anglais et français.') }],
    signs: [{ name: 'Everything Islam · AllahsWord.com', url: 'https://allahsword.com', what: t('Idea and outline of this guide; the text here is our own, with its sources.', 'فكرة هذا الدليل ومخططه؛ والنص هنا من تحريرنا مع مصادره.', 'Idée et plan de ce guide ; le texte est le nôtre, avec ses sources.') }, { name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية.', 'Les versets et hadiths cités, en arabe, anglais et français.') }],
    terms: [{ name: 'Everything Islam · AllahsWord.com', url: 'https://allahsword.com', what: t('Idea and outline of this guide; the text here is our own, with its sources.', 'فكرة هذا الدليل ومخططه؛ والنص هنا من تحريرنا مع مصادره.', 'Idée et plan de ce guide ; le texte est le nôtre, avec ses sources.') },
        { name: 'Muhasaba · muhasaba.me', url: 'https://muhasaba.me/glossary', what: t(`Its glossary, one of the two sources of the 55 terms added in November 2026; the definitions were written afresh for ${BRAND.en}.`, `مسرده، أحد مصدرَي المصطلحات الخمسة والخمسين المضافة في نوفمبر ٢٠٢٦؛ والتعريفات كُتبت من جديد ${BRAND.arLi}.`, `Son glossaire, l’une des deux sources des 55 termes ajoutés en novembre 2026 ; les définitions ont été rédigées à nouveau pour ${BRAND.en}.`) },
        niyat('glossary/', 'Its glossary, the other source of those terms.', 'مسرده، المصدر الآخر لتلك المصطلحات.', 'Son glossaire, l’autre source de ces termes.')],
    lostfound: [{ name: 'Everything Islam · AllahsWord.com', url: 'https://allahsword.com', what: t('Idea and outline of this guide; the text here is our own, with its sources.', 'فكرة هذا الدليل ومخططه؛ والنص هنا من تحريرنا مع مصادره.', 'Idée et plan de ce guide ; le texte est le nôtre, avec ses sources.') }, { name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية.', 'Les versets et hadiths cités, en arabe, anglais et français.') }],
    newsearch: [
        { name: 'المنقب القرآني · holyquran.net', url: 'https://holyquran.net/search/sindex.php', what: t('The idea of the search: the three ways of matching, all or any, and the range; the code here is our own.', 'فكرة البحث: طرق المطابقة الثلاث، وكل الكلمات أو أيّها، ونطاق البحث؛ والشيفرة من تحريرنا.', 'L’idée de la recherche : les trois correspondances, tous ou l’un des mots, et l’étendue ; le code est le nôtre.') },
        { name: 'Quranic Arabic Corpus', url: 'https://corpus.quran.com', what: t('The root of every word (morphology, GNU GPL), aligned to the Tanzil text and hosted in /api/quran/roots.json.', 'جذر كل كلمة (التحليل الصرفي، رخصة GNU GPL)، مطابَقاً على نص تنزيل ومستضافاً في ‎/api/quran/roots.json.', 'La racine de chaque mot (morphologie, GNU GPL), alignée sur le texte Tanzil et hébergée dans /api/quran/roots.json.') },
        { name: 'Tanzil', url: 'https://tanzil.net', what: t('The Quran text searched (simple script).', 'نص القرآن الذي يُبحث فيه (الرسم الإملائي).', 'Le texte du Coran consulté (écriture simple).') }
    ],
    mujam: [
        { name: 'المعجم المفهرس لألفاظ القرآن الكريم · محمد فؤاد عبد الباقي', what: t('The plan of the index: roots in the order of the alphabet, verbs then nouns, every place of each word; the index here is built from the corpus, not copied from the book.', 'منهج الفهرسة: الجذور على حروف المعجم، والأفعال ثم الأسماء، ومواضع كل لفظ؛ والفهرس هنا مبني من المدوّنة، لا منقول من الكتاب.', 'Le plan de l’index : racines par ordre alphabétique, verbes puis noms, chaque occurrence de chaque mot ; l’index ici est construit à partir du corpus, non copié du livre.') },
        { name: 'Quranic Arabic Corpus', url: 'https://corpus.quran.com', what: t('The root, lemma and form of every word (morphology, GNU GPL), hosted in /api/quran/mujam.json.', 'جذر كل كلمة ولفظها وصيغتها (التحليل الصرفي، رخصة GNU GPL)، مستضافاً في ‎/api/quran/mujam.json.', 'La racine, le lemme et la forme de chaque mot (morphologie, GNU GPL), hébergés dans /api/quran/mujam.json.') },
        { name: 'Tanzil', url: 'https://tanzil.net', what: t('The Quran text quoted (simple script).', 'نص القرآن المقتبس (الرسم الإملائي).', 'Le texte du Coran cité (écriture simple).') }
    ],
    fajr: [QH],
    dhuhr: [QH],
    asr: [QH],
    maghrib: [QH],
    isha: [QH],
    sujud: [QH],
    arkan: [QH],
    shahada: [QH],
    istikhara: [QH],
    tahiyya: [QH],
    wuduprayer: [QH],
    tawba: [QH],
    rakib: [QH],
    tumanina: [QH],
    akhta: [QH],
    jamaa: [QH],
    iyada: [QH],
    silat: [QH],
    rijal: [QH],
    iman: [QH],
    durus: [{ name: 'الدروس المهمة لعامة الأمة · عبد العزيز بن باز', what: t('The order and the lists: the pillars of Islam and of faith, the conditions, pillars and obligations of the prayer, the tashahhud and what voids it; the English and French are our own.', 'الترتيب والقوائم: أركان الإسلام والإيمان، وشروط الصلاة وأركانها وواجباتها، والتشهد، ومبطلات الصلاة؛ والترجمة الإنجليزية والفرنسية من تحريرنا.', 'L’ordre et les listes : piliers de l’islam et de la foi, conditions, piliers et obligations de la prière, tashahhud et ce qui l’annule ; l’anglais et le français sont les nôtres.') }, QH],
    nisa: [QH],
    arkansalat: [QH],
    nasiha: [
        { name: 'نصيحة متداولة · Anonymous', what: t('The first advice, as it is passed on, unsigned; spelling mended, English and French renderings ours.', 'النصيحة الأولى كما تُتداول دون نسبة؛ مع تصحيح الإملاء، والترجمتان الإنجليزية والفرنسية من تحريرنا.', 'Le premier conseil, tel qu’il circule, sans signature ; orthographe corrigée, traductions anglaise et française de notre main.') },
        { name: 'أبو حامد الغزالي · أيها الولد', what: t('Lines from his letter to a student, abridged; renderings ours.', 'سطور من رسالته إلى تلميذه، باختصار؛ والترجمتان من تحريرنا.', 'Des lignes de sa lettre à un élève, abrégées ; traductions de notre main.') },
        { name: 'ابن رجب · جامع العلوم والحكم', what: t('The saying of al-Fudayl ibn ʿIyad on advice, under the hadith «The religion is sincere advice».', 'قول الفضيل بن عياض في النصيحة، في شرح حديث «الدين النصيحة».', 'La parole d’al-Foudayl ibn ʿIyad sur le conseil, sous le hadith « La religion, c’est le bon conseil ».') },
        QH
    ],
    hijab: [
        { name: 'ومضة — «الأسماء كما هي»', what: t('The idea and outline (the question, the names, the Quran, what happened to our minds, the summary); the text is our own.', 'الفكرة والمخطط (السؤال، الأسماء كما هي، من القرآن، ماذا حدث لعقولنا، الخلاصة)؛ والنص من تحريرنا.', 'L’idée et le plan (la question, les noms, le Coran, ce qui est arrivé à nos esprits, en bref) ; le texte est le nôtre.') },
        { name: 'ابن منظور · لسان العرب', what: t('The meanings of the roots ḥ-j-b, n-q-b, s-f-r and b-r-j.', 'معاني الجذور: حجب، نقب، سفر، برج.', 'Le sens des racines ḥ-j-b, n-q-b, s-f-r et b-r-j.') },
        QH
    ],
    women: [{ name: 'Everything Islam · AllahsWord.com', url: 'https://allahsword.com', what: t('Idea and outline of this guide; the text here is our own, with its sources.', 'فكرة هذا الدليل ومخططه؛ والنص هنا من تحريرنا مع مصادره.', 'Idée et plan de ce guide ; le texte est le nôtre, avec ses sources.') }, { name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية.', 'Les versets et hadiths cités, en arabe, anglais et français.') }],
    halal: [{ name: 'Humble Halal', url: 'https://www.humblehalal.com/blog/category/restaurants-cafes', what: t('The idea of a guide to eating out halal.', 'فكرة دليل الأكل الحلال خارج البيت.', 'L’idée d’un guide pour manger halal à l’extérieur.') }, { name: 'Karim Benyamina', url: 'https://www.facebook.com/reel/1506064881668441/', what: t('The idea of the note on pork in the earlier scripture.', 'فكرة التنبيه إلى تحريم الخنزير في الكتاب السابق.', 'L’idée de la note sur le porc dans l’Écriture antérieure.') }, { name: 'fawazahmed0 / quran-api, hadith-api', url: 'https://github.com/fawazahmed0/hadith-api', what: t('The verses and hadiths quoted, in Arabic, English and French.', 'الآيات والأحاديث المقتبسة بالعربية والإنجليزية والفرنسية.', 'Les versets et hadiths cités, en arabe, anglais et français.') }],
    umrah: [{ name: 'Everything Islam · AllahsWord.com', url: 'https://allahsword.com', what: t('Idea and outline of the sections; the text here is our own, with its sources.', 'فكرة الأقسام ومخططها؛ والنص هنا من تحريرنا مع مصادره.', 'Idée et plan des parties ; le texte est le nôtre, avec ses sources.') }],
    hajj: [{ name: 'Everything Islam · AllahsWord.com', url: 'https://allahsword.com', what: t('Idea and outline of the new sections; the text here is our own, with its sources.', 'فكرة الأقسام الجديدة ومخططها؛ والنص هنا من تحريرنا مع مصادره.', 'Idée et plan des nouvelles parties ; le texte est le nôtre, avec ses sources.') }],
    newmuslim: [{ name: 'Everything Islam · AllahsWord.com', url: 'https://allahsword.com', what: t('Idea and outline of the new sections; the text here is our own, with its sources.', 'فكرة الأقسام الجديدة ومخططها؛ والنص هنا من تحريرنا مع مصادره.', 'Idée et plan des nouvelles parties ; le texte est le nôtre, avec ses sources.') }, { name: 'المفيد في التعامل مع المسلم الجديد · محمد صالح المنجد (مجموعة زاد)', url: 'https://files.zadapps.info/almunajjid.com/attachment/books/mufeed.pdf', what: t('The new questions and the section for those who welcome a new Muslim; the English and French are our own, the hadith numbers checked.', 'الأسئلة الجديدة وقسم من يستقبل المسلم الجديد؛ والترجمة الإنجليزية والفرنسية من تحريرنا، وأرقام الأحاديث مدقّقة.', 'Les nouvelles questions et la partie pour ceux qui accueillent un nouveau musulman ; l’anglais et le français sont les nôtres, les numéros vérifiés.') }, QH],
    calendar: [
        { name: 'AlAdhan · Islamic calendar API', url: 'https://aladhan.com/islamic-calendar-api', what: t('The start and length of each Hijri month as announced by the Hijri Calendar Committee of Saudi Arabia (asked when the calendar opens).', 'بداية كل شهر هجري وعدد أيامه كما أعلنتها لجنة التقويم الهجري في السعودية (تُطلب عند فتح التقويم).', 'Le début et la durée de chaque mois hégirien tels qu’annoncés par le comité du calendrier hégirien d’Arabie saoudite (demandés à l’ouverture du calendrier).') },
        { name: 'تقويم أم القرى', what: t('Hijri dates, from the browser’s Umm al-Qura calendar.', 'التواريخ الهجرية من تقويم أم القرى في المتصفح.', 'Dates hégiriennes du calendrier Umm al-Qura du navigateur.') },
        { name: 'صحيح البخاري ومسلم، مسند أحمد، سيرة ابن هشام، تاريخ الطبري، البداية والنهاية، الرحيق المختوم', what: t('Sources of the events in Islamic history, month by month.', 'مصادر أحداث التاريخ الإسلامي شهراً بشهر.', 'Sources des événements de l’histoire islamique.') }
    ],
    arabic: [
        niyat('learn-arabic/', 'The lessons this app follows: the letters and their forms, joining, the vowel marks and a quiz.', 'الدروس التي يحاكيها التطبيق: الحروف وأشكالها، والوصل، والحركات، والاختبار.', 'Les leçons dont l’application s’inspire : les lettres et leurs formes, la liaison, les voyelles et un quiz.'),
        { name: 'Top 500 Quran words · top500words.lovable.app', url: 'https://top500words.lovable.app/learn', what: t(`The list of the 55 most frequent Quran words; meanings, counts and verses were written for ${BRAND.en}.`, `قائمة الكلمات الخمس والخمسين الأكثر وروداً في القرآن؛ والمعاني والأعداد والآيات كُتبت ${BRAND.arLi}.`, `La liste des 55 mots les plus fréquents du Coran ; sens, nombres et versets rédigés pour ${BRAND.en}.`) },
        Q
    ],
    phrases: [niyat('phrases/', 'The list of phrases this app follows.', 'قائمة العبارات التي يحاكيها التطبيق.', 'La liste des expressions dont l’application s’inspire.'), IDEA, QH],
    ayat: [niyat('verses/', 'The list of topics this app follows.', 'قائمة الموضوعات التي يحاكيها التطبيق.', 'La liste des thèmes dont l’application s’inspire.'), ALB(t('The verses chosen for each topic.', 'الآيات المختارة لكل موضوع.', 'Les versets choisis pour chaque thème.')), Q],
    figures: [niyat('figures/', 'The list of lives this app follows.', 'قائمة الشخصيات التي يحاكيها التطبيق.', 'La liste des figures dont l’application s’inspire.'), IDEA, QH],
    collections: [niyat('collections/', 'The six collections this app follows.', 'المجموعات الست التي يحاكيها التطبيق.', 'Les six collections dont l’application s’inspire.'), { name: 'عمر بن الحسين', url: 'https://www.facebook.com/reel/1189742217041696/', what: t('The grouping of the seven crowns.', 'جمع التيجان السبعة.', 'Le regroupement des sept couronnes.') }, { name: 'Know Islam اعرف الإسلام', url: 'https://www.facebook.com/reel/29958823467090601/', what: t('The grouping of the eight refuges.', 'جمع الاستعاذات الثمانية.', 'Le regroupement des huit demandes de refuge.') }, QH],
    fidya: [niyat('fidya-calculator/', `The calculator this one follows; the views of the schools and the worked examples were added for ${BRAND.en}.`, `الحاسبة التي يحاكيها؛ وأقوال المذاهب والأمثلة المحلولة أُضيفت ${BRAND.arLi}.`, `Le calculateur dont il s’inspire ; les avis des écoles et les exemples ont été ajoutés pour ${BRAND.en}.`), QH],
    qada: [niyat('qada-calculator/', 'The calculator this one follows; nothing leaves the device.', 'الحاسبة التي يحاكيها؛ ولا يغادر شيء جهازك.', 'Le calculateur dont il s’inspire ; rien ne quitte l’appareil.')],
    qunoot: [muhasaba('dua-qunoot'), { name: 'Muslim.sg', url: 'https://muslim.sg', what: t('The Qunoot of Fajr (Subuh) and Qunoot al-Nazila in the Shafiʿi school.', 'قنوت الفجر (الصبح) وقنوت النازلة في المذهب الشافعي.', 'Le qunoût du Fajr (Soubh) et le qunoût al-Nazila dans l’école chaféite.') }, QH],
    khams: [OWN, QH],
    sahaba: [IDEA, QH],
    sutra: [{ name: 'sutraprayer.com · سترة المصلي', url: 'https://sutraprayer.com/sutra_definition.php', what: t('The idea and the outline: what a sutra is, its kinds, its size and where it goes.', 'الفكرة والمخطط: تعريف السترة وأنواعها ومقاييسها وموضعها.', 'L’idée et le plan : ce qu’est la soutra, ses sortes, sa taille et sa place.') }, OWN, QH],
    khushu: [{ name: 'محمد صالح المنجد · ٣٣ سببًا للخشوع في الصلاة', url: 'https://islamhouse.com/read/en/33-ways-of-developing-khushoo-in-salaah-190239', what: t('The 33 means and their order: eighteen that bring khushu, fifteen that drive distraction away.', 'الأسباب الثلاثة والثلاثون وترتيبها: ثمانية عشر تجلب الخشوع، وخمسة عشر تدفع موانعه.', 'Les 33 moyens et leur ordre : dix-huit qui apportent le recueillement, quinze qui chassent ce qui l’empêche.') }, OWN, QH],
    sahw: [OWN, { name: '٣٥ فائدة في سجود السهو · محمد صالح المنجد (مجموعة زاد)', url: 'https://files.zadapps.info/almunajjid.com/attachment/books/35-faedah-fi-sjood-alsahw.pdf', what: t('Every case in detail and the stronger view on before or after the salam, with the scholars quoted; the English and French are our own.', 'الحالات بالتفصيل والراجح في السجود قبل السلام أو بعده، مع أقوال العلماء؛ والترجمة الإنجليزية والفرنسية من تحريرنا.', 'Chaque cas en détail et l’avis le plus fort sur avant ou après le salam, avec les savants cités ; l’anglais et le français sont les nôtres.') }, QH],
    kusuf: [OWN, QH],
    marid: [OWN, QH],
    lisan: [OWN, QH],
    qiyam: [OWN, { name: 'الكلم الطيب — مفضلة «قيام الليل»', url: 'https://kalemtayeb.com/favs/42', what: t('The 36 entries: the chapter on the night prayer of تطريز رياض الصالحين with its explanations, and the sayings of the salaf.', 'المقولات الست والثلاثون: باب فضل قيام الليل من تطريز رياض الصالحين وشروحه، وأقوال السلف.', 'Les 36 entrées : le chapitre de la prière de nuit de تطريز رياض الصالحين et ses explications, et les paroles des pieux prédécesseurs.') }, QH],
    walidayn: [OWN, { name: '٤٠ فائدة في بر الوالدين · محمد صالح المنجد (مجموعة زاد)', url: 'https://files.zadapps.info/almunajjid.com/attachment/books/40-faedah-fi-ber-alwaledain.pdf', what: t('The questions and rulings, with the scholars quoted, and the deeds after their death; the English and French are our own.', 'الأسئلة والأحكام مع أقوال العلماء، وما يكون بعد موتهما؛ والترجمة الإنجليزية والفرنسية من تحريرنا.', 'Les questions et règles, avec les savants cités, et les œuvres après leur mort ; l’anglais et le français sont les nôtres.') }, QH],
    awlad: [OWN, QH],
    talaq: [OWN, QH],
    suhur: [OWN, QH],
    sunan: [OWN, QH],
    salawat: [OWN, QH],
    rajab: [OWN, { name: 'د. أحمد زيدان — جدول أعمال شهر رجب', url: 'https://www.facebook.com/d.ahmd.zydan/posts/pfbid02U94GgCtCJ3GSJzKaj9d7hRZUB1sMM26nXFLFAYjjB8mfHPCtiwHemp8uHxgw29RZl', what: t('The table of the multiplied dhikr and the supplications of Rajab, shared with his consent.', 'جدول الذكر المضاعف وأدعية شهر رجب، بإذنه.', 'Le tableau du rappel multiplié et les invocations de Rajab, partagés avec son accord.') }, QH],
    shaban: [OWN, QH],
    salatkids: [OWN, QH],
    dayplan: [OWN, QH],
    hajjcheck: [OWN, QH],
    tadabbur: [OWN, QH],
    record: [OWN, QH],
    groupkhatma: [OWN, QH],
    timetable: [OWN, QH],
    searchall: [OWN, QH],
    feelings: [OWN, QH],
    babynames: [OWN, QH],
    silalog: [OWN, QH],
    sadaqalog: [OWN, QH],
    hawl: [OWN, QH],
    path: [OWN, QH],
    rounds: [OWN, QH],
    harvest: [OWN, QH],
    ramadanready: [OWN, QH],
    myduas: [OWN, QH],
    quranwords: [
        { name: 'spa5k / tafsir_api', url: 'https://github.com/spa5k/tafsir_api', what: t('The word meanings: the Quranic phrases and their explanation in Tafsir al-Jalalayn, kept where the explanation is a meaning (scripts/build_quran_words.py).', 'معاني الكلمات: العبارات القرآنية وشرحها في تفسير الجلالين، ما كان الشرح فيه معنًى (scripts/build_quran_words.py).', 'Le sens des mots : les expressions coraniques et leur explication dans le Tafsir al-Jalalayn, retenues quand l’explication est un sens.') },
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('Quran text (Hafs) and the translations of Umm Muhammad (English) and Muhammad Hamidullah (French).', 'نص القرآن برواية حفص وترجمتا أم محمد (الإنجليزية) ومحمد حميد الله (الفرنسية).', 'Texte du Coran (Hafs) et les traductions d’Umm Muhammad (anglais) et de Muhammad Hamidullah (français).') }
    ],
    adhan: [OWN, QH],
    saa: [OWN, QH],
    tahajjud: [OWN, QH],
    taam: [OWN, QH],
    isra: [IDEA, QH],
    alan: [IDEA, QH],
    awakhir: [IDEA, QH],
    nabat: [IDEA, QH],
    ruya: [IDEA, QH],
    talab: [IDEA, QH],
    jariya: [IDEA, QH],
    ghazawat: [IDEA, QH],
    rasail: [IDEA, QH],
    asmanabi: [IDEA, QH],
    timeline: [IDEA],
    rattib: [OWN, Q],
    akmil: [OWN, Q],
    kalimat: [
        { name: 'Quranic Arabic Corpus', url: 'https://corpus.quran.com', what: t('The words of the Quran by lemma, counted to find the hundred most frequent (GNU GPL); the meanings written for this page.', 'كلمات القرآن بأصولها، عُدّت لمعرفة المئة الأكثر ورودًا (رخصة GNU GPL)؛ والمعاني كُتبت لهذه الصفحة.', 'Les mots du Coran par lemme, comptés pour trouver les cent plus fréquents (GNU GPL) ; les sens écrits pour cette page.') },
        Q
    ],
    badsalat: [OWN, QH],
    ammawords: [
        { name: 'spa5k / tafsir_api', url: 'https://github.com/spa5k/tafsir_api', what: t('The word meanings: the Quranic phrases and their explanation in Tafsir al-Jalalayn, kept where the explanation is a meaning (scripts/build_amma_words.py).', 'معاني الكلمات: العبارات القرآنية وشرحها في تفسير الجلالين، ما كان الشرح فيه معنًى (scripts/build_amma_words.py).', 'Le sens des mots : les expressions coraniques et leur explication dans le Tafsir al-Jalalayn, retenues quand l’explication est un sens.') },
        { name: 'fawazahmed0 / quran-api', url: 'https://github.com/fawazahmed0/quran-api', what: t('Quran text (Hafs) and the translations of Umm Muhammad (English) and Muhammad Hamidullah (French).', 'نص القرآن برواية حفص وترجمتا أم محمد (الإنجليزية) ومحمد حميد الله (الفرنسية).', 'Texte du Coran (Hafs) et les traductions d’Umm Muhammad (anglais) et de Muhammad Hamidullah (français).') }
    ],
    firstweek: [OWN, QH],
    qisaskids: [OWN, QH],
    starweek: [OWN, QH],
    arqam: [OWN, QH],
    memory: [OWN, QH],
    wudukids: [OWN, QH],
    hifzplan: [OWN, QH],
    idda: [OWN, QH],
    jinn: [OWN, QH],
    bia: [OWN, QH],
    tibb: [OWN, QH],
    rifq: [OWN, QH],
    tayammum: [OWN, QH],
    ayman: [OWN, QH],
    zuhd: [OWN, QH],
    huzn: [OWN, QH],
    tawadu: [OWN, QH],
    haya: [OWN, QH],
    rida: [OWN, QH],
    tawbah: [OWN, QH],
    alam: [OWN, QH],
    sahabiyat: [OWN, QH],
    mujizat: [OWN, QH],
    shamail: [OWN, QH],
    mutashabihat: [OWN, QH],
    qisasq: [OWN, QH],
    amthal: [OWN, QH],
    tajwid: [OWN, QH],
    tilawa: [OWN, QH],
    huruf: [OWN, QH],
    sirakids: [OWN, QH],
    wird: [OWN, QH],
    shukr: [OWN, QH],
    siyamtrack: [OWN, QH],
    suwar: [OWN, QH],
    ashara: [OWN, QH],
    ummahat: [OWN, QH],
    qard: [OWN, QH],
    ghayrmuslim: [OWN, QH],
    wasiyya: [OWN, QH],
    hayd: [OWN, QH],
    zawjayn: [OWN, QH],
    hasad: [OWN, QH],
    waswas: [OWN, QH],
    raja: [OWN, QH],
    tawakkul: [OWN, QH],
    ikhlas: [OWN, QH],
    malaika: [OWN, QH],
    janna: [OWN, QH],
    ashrat: [OWN, QH],
    qabr: [OWN, QH],
    hatif: [OWN, QH],
    adabmasjid: [OWN, QH],
    diyafa: [OWN, QH],
    libas: [OWN, QH],
    majlis: [OWN, QH],
    tariq: [OWN, QH],
    arbain: [OWN, QH],
    anbiya: [OWN, QH],
    safaradab: [OWN, QH],
    jar: [OWN, QH],
    muharram: [OWN, QH],
    dhulhijja: [OWN, QH],
    kunuz: [OWN, { name: 'حكايات عجيبة', url: 'https://www.facebook.com/reel/1203793149077247/', what: t('The idea of the two added treasures.', 'فكرة الكنزين المضافين.', 'L’idée des deux trésors ajoutés.') }, QH],
    suggest: [OWN, QH],
    rawatib: [OWN, QH],
    yunus: [muhasaba('dua-of-yunus'), QH],
    istighfar: [muhasaba('sayyidul-istighfar'), QH],
    qadr: [muhasaba('surah-al-qadr'), { name: 'صيد الفوائد — أعمال ليلة القدر كما قاله المفسرون', url: 'https://saaid.org/mktarat/ramadan/898.htm', what: t('What to do on the night, from the exegetes; the hadiths checked.', 'أعمال الليلة من أقوال المفسرين، مع مراجعة الأحاديث.', 'Que faire cette nuit-là, d’après les exégètes ; hadiths vérifiés.') }, QH],
    ibrahimiya: [OWN, QH],
    wudu: [OWN, QH],
    tahara: [OWN, { name: 'أمين العيادي', url: 'https://www.facebook.com/reel/2054997545460743/', what: t('The idea of the part on sitting or standing.', 'فكرة فقرة البول قاعدًا أم قائمًا.', 'L’idée de la partie « assis ou debout ».') }, QH],
    safar: [OWN, { name: 'الموطأ · مالك بن أنس', what: t('The reports on the distance and the length of stay, cited by number.', 'الآثار في المسافة ومدة الإقامة، بأرقامها.', 'Les rapports sur la distance et la durée du séjour, cités par numéro.') }, QH],
    jumua: [OWN, QH],
    eidprayer: [OWN, QH],
    sawm: [OWN, { name: 'صيد الفوائد — جدول لاغتنام رمضان بالأعمال الصالحة', url: 'https://saaid.org/mktarat/ramadan/43.htm', what: t('The outline of «A day in Ramadan, hour by hour»; each hadith checked and sourced.', 'مخطط «يومك في رمضان ساعة بساعة»، وكل حديث مراجع ومخرّج.', 'Le plan de « Une journée de Ramadan, heure par heure » ; chaque hadith vérifié et sourcé.') }, { name: 'صيد الفوائد — ثم ماذا بعد رمضان؟ · أحمد حامد الجبراوي', url: 'https://saaid.org/mktarat/ramadan/886.htm', what: t('The ideas of «After Ramadan».', 'أفكار «ثم ماذا بعد رمضان؟».', 'Les idées de « Et après le Ramadan ? ».') }, ALB(t(`«Mistakes that can cost you the reward», from a reel by Mohamed Sabry, checked against the hadiths; the basmala given with the views of the four schools.`, `«أخطاء قد تُضيّع أجرك»، من مقطع لمحمد صبري، مدقّقًا بالأحاديث، والبسملة بأقوال المذاهب الأربعة.`, `« Des erreurs qui peuvent vous coûter la récompense », d’après une vidéo de Mohamed Sabry, vérifiée avec les hadiths ; la basmala avec les avis des quatre écoles.`)), { name: 'ماذا إذا ثبت شرعاً رؤية هلال شوال… · محمد صالح المنجد', url: 'https://almunajjid.com/articles/lessons/9', what: t('The section on sighting the crescent; the English and French are our own.', 'قسم رؤية الهلال؛ والترجمة الإنجليزية والفرنسية من تحريرنا.', 'La partie sur la vue du croissant ; l’anglais et le français sont les nôtres.') }, QH],
    udhiya: [OWN, QH, { name: '٦٧ مسألة في الأضحية · محمد صالح المنجد', url: 'https://almunajjid.com/books/lessons/98', what: t('The questions and rulings, with the scholars quoted; the English and French are our own, the hadith numbers checked.', 'المسائل والأحكام مع أقوال العلماء؛ والترجمة الإنجليزية والفرنسية من تحريرنا، وأرقام الأحاديث مدقّقة.', 'Les questions et règles, avec les savants cités ; l’anglais et le français sont les nôtres, les numéros vérifiés.') }],
    eid: [ALB(t('The takbir of Ibn Masʿud with a counter, when to say it for each Eid, and al-Shafiʿi’s longer wording.', 'تكبير ابن مسعود مع عدّاد، ووقته في كل عيد، وصيغة الشافعي الأطول.', 'Le takbir d’Ibn Masʿud avec un compteur, quand le dire à chaque Aïd, et la formule plus longue d’al-Chafiʿi.')), QH],
    newborn: [OWN, { name: '٤٣ فائدة في أحكام المولود · محمد صالح المنجد (مجموعة زاد)', url: 'https://files.zadapps.info/almunajjid.com/attachment/books/43-faedah-a7kam-mawlod.pdf', what: t('The questions and rulings, with the scholars quoted; the English and French are our own.', 'الأسئلة والأحكام مع أقوال العلماء؛ والترجمة الإنجليزية والفرنسية من تحريرنا.', 'Les questions et règles, avec les savants cités ; l’anglais et le français sont les nôtres.') }, QH],
    akhlaq: [OWN, { name: 'الأدب المفرد · البخاري', what: t('The hadith «I was sent to perfect good character» (273), not hosted on the site.', 'حديث «إنما بعثت لأتمم صالح الأخلاق» (٢٧٣)، وليس مستضافاً في الموقع.', 'Le hadith « J’ai été envoyé pour parfaire le bon caractère » (273), non hébergé sur le site.') }, QH],
    rizq: [{ name: 'ناجح Nagih', url: 'https://www.facebook.com/reel/2729159844211586/', what: t('The idea of the lessons of hardship.', 'فكرة دروس ضيق الحال.', 'L’idée des leçons de la gêne.') }, { name: 'شاهد', url: 'https://www.facebook.com/reel/2333404910823531/', what: t('The idea of the six habits; each checked against the Quran and the hadith.', 'فكرة العادات الست، وكل منها مدقّق بالقرآن والحديث.', 'L’idée des six habitudes, chacune vérifiée d’après le Coran et le hadith.') }, ALB(t(`The guide, from a text given to ${BRAND.en}, checked against the Quran and the Sunnah.`, `الدليل، من نص قُدِّم ${BRAND.arLi}، مدقّقاً بالقرآن والسنة.`, `Le guide, d’après un texte confié à ${BRAND.en}, vérifié d’après le Coran et la Sunna.`)), QH, { name: 'الأزمة المالية · محمد صالح المنجد', url: 'https://almunajjid.com/books/lessons/26', what: t('The section «When wealth is shaken»: the advice and lessons of the book; the English and French are our own.', 'قسم «إذا اهتزّت الأموال»: نصائح الكتاب ودروسه؛ والترجمة الإنجليزية والفرنسية من تحريرنا.', 'La partie « Quand les biens vacillent » : les conseils et leçons du livre ; l’anglais et le français sont les nôtres.') }],
    death: [ALB(t('The guide and its checklist, kept on the device.', 'الدليل وقائمته التي تُحفظ على الجهاز.', 'Le guide et sa liste, gardée sur l’appareil.')), QH],
    janaza: [ALB(t('The guide, with the customs of Kairouan and Tunisia set beside the Sunnah.', 'الدليل، مع عادات القيروان وتونس في ميزان السنة.', 'Le guide, avec les coutumes de Kairouan et de Tunisie mises face à la Sunna.')), { name: 'مختصر خليل', what: t('The Maliki position on reciting over the dead.', 'القول المالكي في القراءة على الميت.', 'L’avis malikite sur la récitation pour le défunt.') }, QH],
    qiyama: [OWN, QH],
    nuzul: [ALB(t(`The page, from a reel by «الطريق إلى الجنة», checked against the Quran and the hadiths of Muslim, al-Bukhari and Abu Dawud.`, `الصفحة، من مقطع لـ«الطريق إلى الجنة»، مدقّقةً بالقرآن وأحاديث مسلم والبخاري وأبي داود.`, `La page, d’après une vidéo de «الطريق إلى الجنة», vérifiée avec le Coran et les hadiths de Mouslim, al-Boukhari et Abou Daoud.`)), QH],
    duakids: [ALB(t('Fourteen flashcards of daily duas for children.', 'أربع عشرة بطاقة لأدعية اليوم للأطفال.', 'Quatorze cartes des invocations du quotidien pour enfants.')), QH],
    adabdua: [OWN, QH],
    ruqya: [{ name: 'azkar-db · osamayy', url: 'https://github.com/osamayy/azkar-db', what: t('The idea of a ruqya chapter among the adhkar; the text here is our own, each hadith checked.', 'فكرة باب للرقية بين الأذكار؛ والنص من تحريرنا مع تدقيق كل حديث.', 'L’idée d’un chapitre de roqya parmi les invocations ; le texte est le nôtre, chaque hadith vérifié.') }, OWN, QH],
    nikah: [{ name: 'GetAMuslimMan · Sakeenah wedding template (ummah.build, awesome-islamic-open-source-apps)', url: 'https://www.ummah.build/apps', what: t('The idea of a guide to marriage; the text here is our own, each hadith checked.', 'فكرة دليل للزواج؛ والنص من تحريرنا مع تدقيق كل حديث.', 'L’idée d’un guide du mariage ; le texte est le nôtre, chaque hadith vérifié.') }, OWN, QH],
    basar: [{ name: 'HaramBlur · Porda-AI', url: 'https://github.com/tarekeldeeb/awesome-islamic-open-source-apps', what: t('Tools that blur what the eye should not see; this guide is about the heart behind them.', 'أدوات تطمس ما لا ينبغي للعين أن تراه؛ وهذا الدليل عن القلب من ورائها.', 'Des outils qui floutent ce que l’œil ne doit pas voir ; ce guide parle du cœur derrière eux.') }, OWN, QH],
    nasab: [
        { name: 'Muslim Daily Tools — «حفظ نسب النبي ﷺ»', url: 'https://muslimdailytools.com/mind-maps', what: t('The mind map: the five groups of four, their titles, sentences and links, and the method (inspired by the «Effective learning» course of almdrasa.com); rewritten here in standard Arabic, English and French.', 'الخريطة الذهنية: المجموعات الخمس وعناوينها وجملها وروابطها، وطريقة الحفظ (مستوحاة من دورة «التعلم الفعال» على منصة المدرسة)؛ وأُعيدت صياغتها هنا بالفصحى والإنجليزية والفرنسية.', 'La carte mentale : les cinq groupes de quatre, leurs titres, phrases et liens, et la méthode (inspirée du cours « Apprendre efficacement » d’almdrasa.com) ; réécrite ici en arabe standard, anglais et français.') },
        { name: 'Sahih al-Bukhari · Sahih Muslim', what: t('The lineage as al-Bukhari gives it («باب مبعث النبي ﷺ») and the hadith of Muslim 2276.', 'النسب كما ساقه البخاري («باب مبعث النبي ﷺ»)، وحديث مسلم ٢٢٧٦.', 'La lignée telle qu’al-Boukhari la donne (« باب مبعث النبي ﷺ ») et le hadith de Mouslim 2276.') }
    ],
    sira: [{ name: 'الرحيق المختوم · صفي الرحمن المباركفوري', what: t('The dates and the order of events (the raheeq-ul-makhtum project in awesome-islamic-open-source-apps gave the idea); the text here is our own.', 'التواريخ وترتيب الأحداث (وفكرة الصفحة من مشروع الرحيق المختوم في قائمة awesome-islamic-open-source-apps)؛ والنص من تحريرنا.', 'Les dates et l’ordre des événements (l’idée vient du projet raheeq-ul-makhtum de la liste awesome-islamic-open-source-apps) ; le texte est le nôtre.') }, OWN, QH],
    masjid: [{ name: 'محمد بن عبد الوهاب · آداب المشي إلى الصلاة', url: 'https://www.goodreads.com/book/show/40405428', what: t('The etiquette of walking to the prayer, entering the mosque and waiting in it.', 'آداب الخروج إلى الصلاة ودخول المسجد وانتظار الصلاة فيه.', 'Les règles pour aller à la prière, entrer dans la mosquée et y attendre.') }, { name: 'MosqueSteps · ummah.build', url: 'https://www.ummah.build/apps?openSource=true', what: t('The idea of counting the steps to the mosque with the hadiths of their reward; the code and text here are our own.', 'فكرة عدّ الخطوات إلى المسجد مع أحاديث أجرها؛ والشيفرة والنص من تحريرنا.', 'L’idée de compter les pas vers la mosquée avec les hadiths de leur récompense ; le code et le texte sont les nôtres.') }, OWN, QH],
    jima: [OWN, QH],
    wakeup: [OWN, QH],
    sleep: [{ name: 'Sunnah Sleep · ummahbuild', url: 'https://github.com/ummahbuild/sunnahsleep', what: t('The idea of a bedtime companion: checklist, night recitation, tasbih, Tahajjud and Fajr times, sleep log; the code and text here are our own.', 'فكرة رفيق النوم: القائمة وقرآن الليل والتسبيح ووقت التهجد والفجر وسجل النوم؛ والشيفرة والنص من تحريرنا.', 'L’idée d’un compagnon du coucher : liste, récitation du soir, tasbih, heures du Tahajjud et du Fajr, journal du sommeil ; le code et le texte sont les nôtres.') }, OWN, QH, { name: 'EveryAyah', url: 'https://everyayah.com', what: t('The night recitation, Mishary Alafasy, verse by verse.', 'تلاوة الليل بصوت مشاري العفاسي، آيةً آية.', 'La récitation du soir, Mishary Alafasy, verset par verset.') }],
    riba: [OWN, QH],
    zahrawayn: [{ name: 'تفسير الزهراوين · محمد صالح المنجد والفريق العلمي بمجموعة زاد', url: 'https://files.zadapps.info/almunajjid.com/attachment/books/tafsir-al-zahrawain.pdf', what: t('The introductions of the three surahs, a selection of benefits translated (the English and French are our own, the hadith numbers checked), and all 3,984 benefits in Arabic, extracted from the PDF into /api/zahrawayn/.', 'مقدمات السور الثلاث، ومختارات من الفوائد مترجمة (والترجمة الإنجليزية والفرنسية من تحريرنا، وأرقام الأحاديث مدقّقة)، وكل الفوائد (٣٩٨٤) بالعربية مستخرجة من ملف الكتاب في /api/zahrawayn/.', 'Les introductions des trois sourates, une sélection de bienfaits traduits (l’anglais et le français sont les nôtres, les numéros vérifiés), et les 3 984 bienfaits en arabe, extraits du PDF dans /api/zahrawayn/.') }, QH],
    sidq: [OWN, QH],
    qulubamal: [{ name: 'سلسلتا «أعمال القلوب» و«مفسدات القلوب» · محمد صالح المنجد (مجموعة زاد، ١٤٣٠هـ)', url: 'https://almunajjid.com/books?page=6', what: t('The outline of each booklet; the text here is our own, in three languages, with the hadith numbers checked.', 'مخطط كل رسالة؛ والنص هنا من تحريرنا بثلاث لغات، مع تدقيق أرقام الأحاديث.', 'Le plan de chaque livret ; le texte est le nôtre, en trois langues, avec les numéros des hadiths vérifiés.') }, QH],
    zakatfitr: [{ name: '٥٠ فائدة في زكاة الفطر · محمد صالح المنجد (مجموعة زاد)', url: 'https://files.zadapps.info/almunajjid.com/attachment/books/50-faedah-fi-zkat-alfettr.pdf', what: t('The fifty points, arranged here by theme, with the views of the schools on giving money; the English and French are our own, the hadith numbers checked.', 'الفوائد الخمسون مرتّبة هنا بحسب الموضوع، مع أقوال المذاهب في إخراج القيمة؛ والترجمة الإنجليزية والفرنسية من تحريرنا، وأرقام الأحاديث مدقّقة.', 'Les cinquante points, regroupés ici par thème, avec les avis des écoles sur le paiement en argent ; l’anglais et le français sont les nôtres, les numéros vérifiés.') }, QH],
    khawatir: [{ name: 'تطييب الخواطر · محمد صالح المنجد (مجموعة زاد)', url: 'https://files.zadapps.info/almunajjid.com/attachment/books/tatyib-kawater.pdf', what: t('The booklet: its verses, hadiths and stories of the salaf; the English and French are our own, the hadith numbers checked.', 'الكتيّب بآياته وأحاديثه وأخبار السلف؛ والترجمة الإنجليزية والفرنسية من تحريرنا، وأرقام الأحاديث مدقّقة.', 'Le livret : ses versets, hadiths et récits des pieux prédécesseurs ; l’anglais et le français sont les nôtres, les numéros vérifiés.') }, QH],
    qalbiyya: [{ name: 'الأربعون القلبية · محمد صالح المنجد (مجموعة زاد)', url: 'https://files.zadapps.info/almunajjid.com/attachment/books/al-arba3on-alqalbeiah.pdf', what: t('The forty hadiths, their wording, narrators and grading; grouped here by theme, the English and French our own, the hadith numbers checked.', 'الأحاديث الأربعون بألفاظها ورواتها ودرجتها؛ ورُتّبت هنا بحسب الموضوع، والترجمة الإنجليزية والفرنسية من تحريرنا، وأرقام الأحاديث مدقّقة.', 'Les quarante hadiths, leur texte, leurs rapporteurs et leur degré ; regroupés ici par thème, l’anglais et le français sont les nôtres, les numéros vérifiés.') }, QH],
    istiadhat: [{ name: 'الأربعون في الاستعاذات النبوية · محمد صالح المنجد (مجموعة زاد)', url: 'https://files.zadapps.info/almunajjid.com/attachment/books/al-arba3on-fi-alest3atht.pdf', what: t('The forty hadiths, their wording, narrators and grading; grouped here by occasion, the English and French our own, the hadith numbers checked.', 'الأحاديث الأربعون بألفاظها ورواتها ودرجتها؛ ورُتّبت هنا بحسب المناسبة، والترجمة الإنجليزية والفرنسية من تحريرنا، وأرقام الأحاديث مدقّقة.', 'Les quarante hadiths, leur texte, leurs rapporteurs et leur degré ; regroupés ici par occasion, l’anglais et le français sont les nôtres, les numéros vérifiés.') }, QH],
    wildaniyya: [{ name: 'الأربعون الولدانية من أحاديث خير البرية ﷺ · محمد صالح المنجد (مجموعة زاد، ١٤٤٨هـ)', url: 'https://files.zadapps.info/almunajjid.com/attachment/books/40-wildanyyah.pdf', what: t('The forty hadiths, their grading and their explanation in Arabic (publishing rights for every Muslim); the English and French are our own, and the hadith numbers were added and checked.', 'الأحاديث الأربعون ودرجتها وشرحها بالعربية (حقوق النشر لكل مسلم)؛ والترجمة الإنجليزية والفرنسية من تحريرنا، وأُضيفت أرقام الأحاديث بعد التدقيق.', 'Les quarante hadiths, leur degré et leur explication en arabe (droits de publication pour tout musulman) ; l’anglais et le français sont les nôtres, et les numéros des hadiths ont été ajoutés et vérifiés.') }, QH],
    kabair: [OWN, QH],
    muharramat: [OWN, QH],
    zina: [OWN, QH],
    khamr: [OWN, QH],
    zulm: [OWN, QH],
    sihr: [OWN, QH],
    saghair: [OWN, QH],
    anger: [{ name: 'Habibi Chill · ummahbuild (MIT)', url: 'https://github.com/ummahbuild/habibichill', what: t('The idea and outline: an emergency calming flow, breathing with dhikr, a mood journal, a dhikr counter and lessons; the code and text here are our own, each hadith checked and its grading given.', 'الفكرة والمخطط: خطوات التهدئة العاجلة، والتنفس مع الذكر، وسجل المزاج، وعدّاد الذكر، والدروس؛ والشيفرة والنص من تحريرنا، مع تدقيق كل حديث وبيان درجته.', 'L’idée et le plan : un parcours d’urgence, la respiration avec dhikr, un journal de l’humeur, un compteur de dhikr et des leçons ; le code et le texte sont les nôtres, chaque hadith vérifié et sa force indiquée.') }, QH],
    kahf: [OWN, QH],
    fitra: [OWN, QH],
    tawfiq: [OWN, QH],
    fitr: [OWN, QH],
    adha: [OWN, QH],
    duha: [OWN, QH],
    witr: [OWN, QH],
    sadaqa: [OWN, QH],
    amal: [OWN, QH],
    ibtila: [OWN, QH],
    kidscards: [ALB(t('The hub of the five decks; each deck’s sources are listed under it on this page.', 'مدخل المجموعات الخمس؛ ومصادر كل مجموعة مذكورة تحتها في هذه الصفحة.', 'L’accueil des cinq jeux ; les sources de chaque jeu sont citées sous lui sur cette page.')), QH]
};

// Morning and evening adhkar are two apps with the same sources.
APP_CREDITS.sabah = APP_CREDITS.masa = APP_CREDITS.azkar;
