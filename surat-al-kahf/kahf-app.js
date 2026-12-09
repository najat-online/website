import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Surah al-Kahf on Friday (سورة الكهف): its virtue, when to read it, the four stories and their lessons,
// and a link to read and listen to it in the Quran reader. The home page brings it forward on Fridays.
const DOC = {
    lead: t('Every Friday, a light from one Friday to the next. Read it from Thursday sunset to Friday sunset, and learn its four stories.',
        'في كل جمعة نورٌ ما بين الجمعتين. اقرأها من غروب شمس الخميس إلى غروب شمس الجمعة، وتدبّر قصصها الأربع.',
        'Chaque vendredi, une lumière d’un vendredi à l’autre. Lisez-la du coucher du soleil jeudi au coucher du soleil vendredi, et méditez ses quatre récits.'),
    sections: [
        {
            id: 'read', icon: 'menu_book', title: t('Read it now', 'اقرأها الآن', 'La lire maintenant'),
            blocks: [
                { links: [
                    { href: '/al-quran-al-karim/?chapter=18', icon: 'menu_book', label: t('Read Surah al-Kahf', 'اقرأ سورة الكهف', 'Lire la sourate al-Kahf') },
                    { href: '/al-mushaf-ash-sharif/?page=293', icon: 'chrome_reader_mode', label: t('In the mushaf, page 293', 'في المصحف، صفحة ٢٩٣', 'Dans le mushaf, page 293') },
                    { href: '/maktabat-at-tilawat/', icon: 'library_music', label: t('Listen to a reciter', 'استمع إلى قارئ', 'Écouter un récitateur') }] },
                { check: { id: 'week', items: [
                    { text: t('I read Surah al-Kahf this Friday', 'قرأت سورة الكهف هذه الجمعة', 'J’ai lu la sourate al-Kahf ce vendredi') },
                    { text: t('I memorised its first ten verses', 'حفظت الآيات العشر الأولى', 'J’ai mémorisé ses dix premiers versets'), tag: 'sunnah' },
                    { text: t('I sent many blessings on the Prophet ﷺ', 'أكثرت من الصلاة على النبي ﷺ', 'J’ai multiplié les prières sur le Prophète ﷺ') }] } }
            ]
        },
        {
            id: 'virtue', icon: 'light_mode', title: t('Its virtue', 'فضلها', 'Son mérite'),
            blocks: [
                { hadith: { text: t('“Whoever reads Surah al-Kahf on Friday, a light will shine for him between the two Fridays.”', '«مَنْ قَرَأَ سُورَةَ الْكَهْفِ فِي يَوْمِ الْجُمُعَةِ أَضَاءَ لَهُ مِنَ النُّورِ مَا بَيْنَ الْجُمُعَتَيْنِ».', '« Celui qui lit la sourate al-Kahf le vendredi, une lumière brillera pour lui entre les deux vendredis. »'), ref: t('al-Hakim 3392, al-Bayhaqi (Abu Saʿid al-Khudri), graded sahih by al-Albani', 'الحاكم ٣٣٩٢، البيهقي (أبو سعيد الخدري)، وصححه الألباني', 'al-Hakim 3392, al-Bayhaqi (Abou Saʿid al-Khoudri), jugé authentique par al-Albani') } },
                { hadith: { text: t('“Whoever memorises ten verses from the beginning of Surah al-Kahf will be protected from the Dajjal.”', '«مَنْ حَفِظَ عَشْرَ آيَاتٍ مِنْ أَوَّلِ سُورَةِ الْكَهْفِ عُصِمَ مِنَ الدَّجَّالِ».', '« Celui qui mémorise dix versets du début de la sourate al-Kahf sera protégé du Dajjal. »'), ref: t('Muslim 809 (Abu al-Dardaʾ)', 'مسلم ٨٠٩ (أبو الدرداء)', 'Mouslim 809 (Abou ad-Dardaʾ)') } },
                { tip: t('Friday begins at sunset on Thursday: you may read it on Thursday night or during Friday, at once or in parts.', 'يبدأ يوم الجمعة من غروب شمس الخميس: فتقرؤها ليلة الجمعة أو يومها، دفعة واحدة أو على مراحل.', 'Le vendredi commence au coucher du soleil le jeudi : lisez-la la nuit de jeudi ou le vendredi, d’un coup ou en plusieurs fois.') }
            ]
        },
        {
            id: 'stories', icon: 'auto_stories', title: t('Four stories, four trials', 'أربع قصص وأربع فتن', 'Quatre récits, quatre épreuves'),
            blocks: [
                { cards: [
                    { icon: 'landscape', title: t('The People of the Cave — faith', 'أصحاب الكهف: فتنة الدين', 'Les gens de la Caverne — la foi'), text: t('Young men who fled with their faith; Allah made them sleep for 309 years (18:9–26). The cure: good company and remembering the Hereafter.', 'فتية فرّوا بدينهم فأنامهم الله ثلاثمئة سنين وازدادوا تسعاً (١٨: ٩–٢٦). والعصمة: الصحبة الصالحة وتذكّر الآخرة.', 'Des jeunes qui fuirent avec leur foi ; Allah les fit dormir 309 ans (18:9–26). Le remède : la bonne compagnie et le rappel de l’au-delà.') },
                    { icon: 'park', title: t('The two gardens — wealth', 'صاحب الجنتين: فتنة المال', 'Les deux jardins — la richesse'), text: t('A rich man who forgot Allah and lost all in a night (18:32–44). The cure: knowing the world passes, and saying «مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ».', 'غنيّ نسي الله فأصبح يقلّب كفيه (١٨: ٣٢–٤٤). والعصمة: معرفة حقيقة الدنيا، وقول «مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ».', 'Un riche qui oublia Allah et perdit tout en une nuit (18:32–44). Le remède : savoir que ce monde passe, et dire «مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ».') },
                    { icon: 'school', title: t('Musa and al-Khidr — knowledge', 'موسى والخضر: فتنة العلم', 'Moussa et al-Khidr — le savoir'), text: t('Musa travelled to learn from one who knew what he did not (18:60–82). The cure: humility, patience, and trusting Allah’s wisdom in what we do not understand.', 'رحل موسى ليتعلم ممن عنده علم ليس عنده (١٨: ٦٠–٨٢). والعصمة: التواضع والصبر والتسليم لحكمة الله فيما يخفى علينا.', 'Moussa voyagea pour apprendre de celui qui savait ce qu’il ignorait (18:60–82). Le remède : l’humilité, la patience et la confiance dans la sagesse d’Allah.') },
                    { icon: 'fort', title: t('Dhu al-Qarnayn — power', 'ذو القرنين: فتنة السلطان', 'Dhou al-Qarnayn — le pouvoir'), text: t('A king who ruled east and west with justice, built the barrier and said: “This is a mercy from my Lord” (18:83–98). The cure: sincerity and humility in strength.', 'ملكٌ حكم المشرق والمغرب بالعدل، وبنى السد وقال: «هَذَا رَحْمَةٌ مِنْ رَبِّي» (١٨: ٨٣–٩٨). والعصمة: الإخلاص والتواضع مع القوة.', 'Un roi qui gouverna l’orient et l’occident avec justice, bâtit la muraille et dit : « C’est une miséricorde de mon Seigneur » (18:83–98). Le remède : la sincérité et l’humilité dans la force.') }] },
                { verse: [18, 10] },
                { p: t('The Dajjal will come with all four trials together: that is why this surah protects from him.', 'والدجال يأتي بهذه الفتن الأربع مجتمعة، ولذلك كانت السورة عصمة منه.', 'Le Dajjal viendra avec ces quatre épreuves réunies : c’est pourquoi cette sourate protège de lui.') },
                { verse: [18, 110] }
            ]
        },
        {
            id: 'friday', icon: 'event', title: t('With the other deeds of Friday', 'مع أعمال الجمعة الأخرى', 'Avec les autres œuvres du vendredi'),
            blocks: [
                { links: [{ href: '/salat-al-jumua/#deeds', icon: 'campaign', label: t('The rituals of Friday', 'سنن يوم الجمعة', 'Les rites du vendredi') }, { href: '/sunan-al-fitra/', icon: 'content_cut', label: t('Sunnah of fitra', 'سنن الفطرة', 'La fitra') }] }
            ]
        }
    ]
};

makeGuideApp('kahf', DOC, { ar: 'سورة الكهف', en: 'Surah al-Kahf on Friday', fr: 'Al-Kahf le vendredi' }, { saveProgress });
