import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Great figures of the Ummah after the Companions: the Successors, the scholars of hadith and of knowledge,
// and the leaders, each with dates (Hijri and Common Era) and what they are known for. The four imams and the
// caliphs have their own apps.
const F = (en, ar, fr, d, ten, tar, tfr) => ({ title: t(`${en} (${d})`, `${ar} (${d})`, `${fr} (${d})`), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('After the Companions came generations who carried the religion with knowledge, worship and justice. Their lives show that every age can produce people of the first rank.',
        'جاءت بعد الصحابة أجيال حملت الدين علمًا وعبادة وعدلًا. وسيرهم تدلّ على أن كل عصر يمكن أن يُخرج رجالًا من الطراز الأول.',
        'Après les Compagnons vinrent des générations qui portèrent la religion par le savoir, l’adoration et la justice. Leurs vies montrent que chaque époque peut produire des gens du premier rang.'),
    sections: [
        {
            id: 'tabiun', icon: 'groups', title: t('The Successors', 'التابعون', 'Les Successeurs'),
            blocks: [
                { steps: [
                    F('Saʿid ibn al-Musayyib', 'سعيد بن المسيّب', 'Saʿid ibn al-Moussayyib', 'd. 94 AH', 'The master of the Successors in Madina, the most learned in the judgements of ʿUmar; for forty years he never missed the first takbir.', 'سيد التابعين بالمدينة، وأعلم الناس بأقضية عمر، وما فاتته التكبيرة الأولى أربعين سنة.', 'Le maître des Successeurs à Médine, le plus savant des jugements de ʿOmar ; pendant quarante ans il ne manqua jamais le premier takbir.'),
                    F('al-Hasan al-Basri', 'الحسن البصري', 'al-Hasan al-Basri', '21–110 AH', 'The preacher of Basra, whose words on the heart and the Hereafter are still quoted: “O son of Adam, you are only days; when a day goes, part of you goes.”', 'واعظ البصرة، وما زالت كلماته في القلوب والآخرة تُروى: «يا ابن آدم، إنما أنت أيام، كلما ذهب يوم ذهب بعضك».', 'Le prédicateur de Bassora, dont les paroles sur le cœur et l’au-delà sont encore citées : « Fils d’Adam, tu n’es que des jours ; quand un jour s’en va, une part de toi s’en va. »'),
                    F('ʿUmar ibn ʿAbd al-ʿAziz', 'عمر بن عبد العزيز', 'ʿOmar ibn ʿAbd al-ʿAziz', '61–101 AH', 'Caliph for barely two and a half years, he returned what had been taken unjustly, lived simply and filled the land with justice; he is counted the fifth rightly guided caliph.', 'خليفة سنتين ونصفًا، ردّ المظالم وعاش زاهدًا وملأ الأرض عدلًا، ويُعدّ خامس الخلفاء الراشدين.', 'Calife à peine deux ans et demi, il restitua les biens pris injustement, vécut simplement et remplit la terre de justice ; on le compte comme le cinquième calife bien guidé.')
                ] }
            ]
        },
        {
            id: 'scholars', icon: 'menu_book', title: t('Scholars', 'العلماء', 'Les savants'),
            blocks: [
                { steps: [
                    F('al-Bukhari', 'البخاري', 'al-Boukhari', '194–256 AH', 'He travelled the lands for hadith and gathered the Sahih, the most authentic book after the Quran, praying two rakʿas before writing each hadith.', 'رحل في البلاد لطلب الحديث وجمع «الصحيح»، أصحّ كتاب بعد القرآن، وكان يصلّي ركعتين قبل كتابة كل حديث.', 'Il parcourut les pays pour le hadith et réunit le Sahih, le livre le plus authentique après le Coran, priant deux rakʿas avant d’écrire chaque hadith.'),
                    F('Muslim ibn al-Hajjaj', 'مسلم بن الحجاج', 'Mouslim ibn al-Hajjaj', '206–261 AH', 'Author of the second Sahih, famous for its order: every chain of a hadith gathered in one place.', 'صاحب «الصحيح» الثاني، المشهور بحسن ترتيبه: يجمع طرق الحديث في موضع واحد.', 'Auteur du second Sahih, célèbre pour son ordre : toutes les chaînes d’un hadith réunies au même endroit.'),
                    F('al-Nawawi', 'النووي', 'an-Nawawi', '631–676 AH', 'He died at forty-five and left Riyad al-Salihin, the Forty, al-Adhkar and the commentary of Muslim, read in every Muslim home.', 'مات في الخامسة والأربعين، وترك «رياض الصالحين» و«الأربعين» و«الأذكار» وشرح مسلم، وهي في كل بيت.', 'Mort à quarante-cinq ans, il laissa Riyad as-Salihin, les Quarante, al-Adhkar et le commentaire de Mouslim, lus dans chaque foyer.'),
                    F('Ibn Kathir', 'ابن كثير', 'Ibn Kathir', '701–774 AH', 'His tafsir explains the Quran by the Quran, the Sunnah and the Companions; al-Bidaya wal-Nihaya tells history from creation to his time.', 'فسّر القرآن بالقرآن والسنة وأقوال الصحابة، و«البداية والنهاية» تروي التاريخ من الخلق إلى عصره.', 'Son tafsir explique le Coran par le Coran, la Sunna et les Compagnons ; al-Bidaya wan-Nihaya raconte l’histoire de la création à son époque.'),
                    F('Ibn Hajar al-ʿAsqalani', 'ابن حجر العسقلاني', 'Ibn Hajar al-ʿAsqalani', '773–852 AH', 'Fath al-Bari, his commentary on al-Bukhari, took him some twenty-five years and remains the reference.', '«فتح الباري» في شرح البخاري، استغرق نحو خمس وعشرين سنة، وما زال المرجع.', 'Fath al-Bari, son commentaire d’al-Boukhari, lui prit environ vingt-cinq ans et reste la référence.')
                ] },
                { links: [{ href: '/al-aimma-al-arbaa/', icon: 'account_balance', label: t('The four imams', 'الأئمة الأربعة', 'Les quatre imams') }] }
            ]
        },
        {
            id: 'leaders', icon: 'flag', title: t('Leaders', 'القادة', 'Les chefs'),
            blocks: [
                { steps: [
                    F('Tariq ibn Ziyad', 'طارق بن زياد', 'Tariq ibn Ziyad', '92 AH / 711', 'He crossed the strait that still bears his name, Jabal Tariq, Gibraltar, and opened al-Andalus.', 'عبر المضيق الذي ما زال يحمل اسمه، جبل طارق، وفتح الأندلس.', 'Il traversa le détroit qui porte encore son nom, Jabal Tariq, Gibraltar, et ouvrit al-Andalus.'),
                    F('Salah al-Din al-Ayyubi', 'صلاح الدين الأيوبي', 'Salah ad-Din al-Ayyoubi', '532–589 AH', 'He united Egypt and Syria and freed Jerusalem in 583 AH / 1187, sparing its people; he died leaving almost nothing.', 'وحّد مصر والشام وحرّر بيت المقدس سنة ٥٨٣هـ / ١١٨٧م وعفا عن أهلها، ومات ولم يترك شيئًا يُذكر.', 'Il unit l’Égypte et la Syrie et libéra Jérusalem en 583 H / 1187, épargnant ses habitants ; il mourut en ne laissant presque rien.'),
                    F('Muhammad al-Fatih', 'محمد الفاتح', 'Mehmed le Conquérant', '835–886 AH', 'At twenty-one he took Constantinople in 857 AH / 1453, and made it a capital of Islam.', 'فتح القسطنطينية وهو ابن إحدى وعشرين سنة، سنة ٨٥٧هـ / ١٤٥٣م، وجعلها حاضرة للإسلام.', 'À vingt et un ans il prit Constantinople en 857 H / 1453, et en fit une capitale de l’islam.')
                ] },
                { links: [{ href: '/tarikh-al-khilafa/', icon: 'history', label: t('The caliphate in history', 'الخلافة في التاريخ', 'Le califat dans l’histoire') }] }
            ]
        }
    ]
};

makeGuideApp('alam', DOC, { ar: 'أعلام الأمة', en: 'Great figures of the Ummah', fr: 'Grandes figures de la Oumma' }, { saveProgress });
