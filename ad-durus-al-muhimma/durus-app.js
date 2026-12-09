import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// What every Muslim should know by heart, in the order of «الدروس المهمة لعامة الأمة» (ʿAbd al-ʿAziz ibn Baz):
// the pillars of Islam and of faith, then the prayer — its nine conditions, fourteen pillars, eight obligations,
// the tashahhud and the eight things that void it. Short lists to memorise; /arkan-as-salat/ explains them.
const DOC = {
    lead: t('Short lists every Muslim should learn by heart, and teach to their family, neighbours and friends.',
        'مسائل مختصرة لا بدّ لكل مسلم من حفظها، وأن يعلّمها أهل بيته وجيرانه وأصدقاءه، فيربح خيرًا كثيرًا.',
        'De courtes listes que tout musulman devrait apprendre par cœur, et enseigner à sa famille, ses voisins et ses amis.'),
    sections: [
        {
            id: 'islam', icon: 'mosque', title: t('The five pillars of Islam', 'أركان الإسلام الخمسة', 'Les cinq piliers de l’islam'),
            blocks: [
                { steps: [
                    { title: t('The two testimonies', 'الشهادتان', 'Les deux attestations'), text: t('There is no god but Allah, and Muhammad is the Messenger of Allah.', 'شهادة أن لا إله إلا الله، وأن محمدًا رسول الله.', 'Il n’y a de dieu qu’Allah, et Muhammad est le Messager d’Allah.') },
                    { title: t('Establishing the prayer', 'إقامة الصلاة', 'Accomplir la prière'), text: t('The five daily prayers.', 'الصلوات الخمس.', 'Les cinq prières quotidiennes.') },
                    { title: t('Paying the zakat', 'إيتاء الزكاة', 'Verser la zakat'), text: t('On wealth that reaches the threshold, once a year has passed.', 'في المال إذا بلغ النصاب وحال عليه الحول.', 'Sur les biens qui atteignent le seuil, après une année.') },
                    { title: t('Fasting Ramadan', 'صوم رمضان', 'Jeûner le Ramadan'), text: t('From dawn to sunset, every day of the month.', 'من الفجر إلى المغرب، كل أيام الشهر.', 'De l’aube au coucher du soleil, chaque jour du mois.') },
                    { title: t('Pilgrimage to the House', 'حج البيت', 'Le pèlerinage à la Maison'), text: t('For whoever is able to make the journey.', 'لمن استطاع إليه سبيلًا.', 'Pour qui en a les moyens.') }
                ] },
                { hadith: { text: t('“Islam is built on five: bearing witness that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, paying the zakat, the pilgrimage, and fasting Ramadan.”',
                    '«بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ».',
                    '« L’islam est bâti sur cinq : attester qu’il n’y a de dieu qu’Allah et que Muhammad est le Messager d’Allah, accomplir la prière, verser la zakat, le pèlerinage et le jeûne du Ramadan. »'),
                    ref: t('Bukhari 8, Muslim 16', 'البخاري ٨، مسلم ١٦', 'Boukhari 8, Mouslim 16') } },
                { links: [{ href: '/arkan-al-islam-al-khamsa/', icon: 'view_week', label: t('The five pillars, explained', 'أركان الإسلام بالتفصيل', 'Les cinq piliers expliqués') }] }
            ]
        },
        {
            id: 'iman', icon: 'favorite', title: t('The six pillars of faith', 'أركان الإيمان الستة', 'Les six piliers de la foi'),
            blocks: [
                { list: [
                    t('Faith in Allah', 'الإيمان بالله', 'La foi en Allah'),
                    t('In His angels', 'وملائكته', 'En Ses anges'),
                    t('In His books', 'وكتبه', 'En Ses livres'),
                    t('In His messengers', 'ورسله', 'En Ses messagers'),
                    t('In the Last Day', 'واليوم الآخر', 'Au Jour dernier'),
                    t('In destiny, its good and its bad', 'وبالقدر خيره وشره', 'Au destin, son bien et son mal')] },
                { hadith: { text: t('“That you believe in Allah, His angels, His books, His messengers and the Last Day, and that you believe in destiny, its good and its bad.”',
                    '«أَنْ تُؤْمِنَ بِاللَّهِ، وَمَلَائِكَتِهِ، وَكُتُبِهِ، وَرُسُلِهِ، وَالْيَوْمِ الْآخِرِ، وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ».',
                    '« Que tu croies en Allah, Ses anges, Ses livres, Ses messagers et au Jour dernier, et que tu croies au destin, son bien et son mal. »'),
                    ref: t('Muslim 8 (ʿUmar, the hadith of Jibril)', 'مسلم ٨ (عمر، حديث جبريل)', 'Mouslim 8 (ʿOmar, le hadith de Jibril)') } },
                { links: [{ href: '/arkan-al-iman-as-sitta/', icon: 'grid_view', label: t('The six pillars, explained', 'أركان الإيمان بالتفصيل', 'Les six piliers expliqués') }] }
            ]
        },
        {
            id: 'conditions', icon: 'rule', title: t('The nine conditions of the prayer', 'شروط الصلاة التسعة', 'Les neuf conditions de la prière'),
            blocks: [
                { list: [
                    t('Islam', 'الإسلام', 'L’islam'),
                    t('Sound mind', 'العقل', 'La raison'),
                    t('Discernment (tamyiz)', 'التمييز', 'Le discernement'),
                    t('Lifting the state of impurity (wudu or ghusl)', 'رفع الحدث', 'Lever l’état d’impureté (ablutions ou grand lavage)'),
                    t('Removing filth from body, clothes and place', 'إزالة النجاسة', 'Ôter la souillure du corps, des habits et du lieu'),
                    t('Covering the ʿawra', 'ستر العورة', 'Couvrir la ʿawra'),
                    t('The time has come in', 'دخول الوقت', 'L’entrée de l’heure'),
                    t('Facing the qibla', 'استقبال القبلة', 'Faire face à la qibla'),
                    t('The intention', 'النية', 'L’intention')] }
            ]
        },
        {
            id: 'pillars', icon: 'foundation', title: t('The fourteen pillars of the prayer', 'أركان الصلاة الأربعة عشر', 'Les quatorze piliers de la prière'),
            blocks: [
                { list: [
                    t('Standing, for whoever is able', 'القيام مع القدرة', 'Se tenir debout, pour qui le peut'),
                    t('The opening takbir', 'تكبيرة الإحرام', 'Le takbir d’ouverture'),
                    t('Reciting al-Fatiha', 'قراءة الفاتحة', 'Réciter al-Fatiha'),
                    t('Bowing (rukuʿ)', 'الركوع', 'L’inclinaison (rukuʿ)'),
                    t('Standing straight after it', 'الاعتدال بعد الركوع', 'Se redresser après'),
                    t('Prostrating on the seven parts', 'السجود على الأعضاء السبعة', 'Se prosterner sur les sept membres'),
                    t('Rising from it', 'الرفع منه', 'Se relever'),
                    t('Sitting between the two prostrations', 'الجلسة بين السجدتين', 'S’asseoir entre les deux prosternations'),
                    t('Calm (tumaʾnina) in every movement', 'الطمأنينة في جميع الأفعال', 'Le calme (tumaʾnina) dans chaque geste'),
                    t('Keeping the pillars in order', 'الترتيب بين الأركان', 'L’ordre entre les piliers'),
                    t('The last tashahhud', 'التشهد الأخير', 'Le dernier tashahhud'),
                    t('Sitting for it', 'الجلوس له', 'S’asseoir pour lui'),
                    t('The blessing on the Prophet ﷺ', 'الصلاة على النبي ﷺ', 'La prière sur le Prophète ﷺ'),
                    t('The two salams', 'التسليمتان', 'Les deux salams')] },
                { tip: t('A pillar left, even by forgetting, must be done again; the prostration of forgetfulness does not replace it.', 'الركن إذا تُرك ولو سهوًا لا بد من الإتيان به، ولا يجبره سجود السهو وحده.', 'Un pilier omis, même par oubli, doit être refait ; la prosternation de l’oubli ne le remplace pas.') }
            ]
        },
        {
            id: 'wajibat', icon: 'priority_high', title: t('The eight obligations of the prayer', 'واجبات الصلاة الثمانية', 'Les huit obligations de la prière'),
            blocks: [
                { list: [
                    t('Every takbir other than the opening one', 'جميع التكبيرات غير تكبيرة الإحرام', 'Tous les takbirs sauf celui d’ouverture'),
                    t('“Samiʿa Allahu liman hamidah” — for the imam and whoever prays alone', 'قول: «سمع الله لمن حمده» للإمام والمنفرد', '« Samiʿa Allahu liman hamidah » — pour l’imam et celui qui prie seul'),
                    t('“Rabbana wa laka al-hamd” — for everyone', 'قول: «ربنا ولك الحمد» للكل', '« Rabbana wa laka al-hamd » — pour tous'),
                    t('“Subhana rabbiya al-ʿazim” in bowing', 'قول: «سبحان ربي العظيم» في الركوع', '« Subhana rabbiya al-ʿazim » dans l’inclinaison'),
                    t('“Subhana rabbiya al-aʿla” in prostration', 'قول: «سبحان ربي الأعلى» في السجود', '« Subhana rabbiya al-aʿla » dans la prosternation'),
                    t('“Rabbi ighfir li” between the two prostrations', 'قول: «ربّ اغفر لي» بين السجدتين', '« Rabbi ighfir li » entre les deux prosternations'),
                    t('The first tashahhud', 'التشهد الأول', 'Le premier tashahhud'),
                    t('Sitting for it', 'الجلوس له', 'S’asseoir pour lui')] },
                { tip: t('An obligation left on purpose voids the prayer; forgotten, the prostration of forgetfulness mends it.', 'الواجب إذا تُرك عمدًا بطلت الصلاة، وإن تُرك سهوًا جبره سجود السهو.', 'Une obligation omise volontairement annule la prière ; oubliée, la prosternation de l’oubli la répare.') }
            ]
        },
        {
            id: 'tashahhud', icon: 'front_hand', title: t('The tashahhud', 'التشهد', 'Le tashahhud'),
            blocks: [
                { p: t('Say:', 'وهو أن يقول:', 'Dites :') },
                { hadith: { text: t('“All greetings, prayers and good words are for Allah. Peace be on you, O Prophet, and the mercy of Allah and His blessings. Peace be on us and on the righteous servants of Allah. I bear witness that there is no god but Allah, and I bear witness that Muhammad is His servant and Messenger.”',
                    '«التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ».',
                    '« Les salutations, les prières et les bonnes paroles sont à Allah. Que la paix soit sur toi, ô Prophète, ainsi que la miséricorde d’Allah et Ses bénédictions. Que la paix soit sur nous et sur les serviteurs vertueux d’Allah. J’atteste qu’il n’y a de dieu qu’Allah, et j’atteste que Muhammad est Son serviteur et Messager. »'),
                    ref: t('Bukhari 831, Muslim 402 (Ibn Masʿud)', 'البخاري ٨٣١، مسلم ٤٠٢ (ابن مسعود)', 'Boukhari 831, Mouslim 402 (Ibn Masʿoud)') } },
                { p: t('Then, in the last tashahhud, the blessing on the Prophet ﷺ:', 'ثم يصلي على النبي ﷺ ويبارك عليه فيقول:', 'Puis, dans le dernier tashahhud, la prière sur le Prophète ﷺ :') },
                { hadith: { text: t('“O Allah, send prayers on Muhammad and on the family of Muhammad, as You sent prayers on Ibrahim and on the family of Ibrahim; You are Praiseworthy, Glorious. And bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim; You are Praiseworthy, Glorious.”',
                    '«اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ».',
                    '« Ô Allah, prie sur Muhammad et sur la famille de Muhammad, comme Tu as prié sur Ibrahim et sur la famille d’Ibrahim ; Tu es Digne de louange, Glorieux. Et bénis Muhammad et la famille de Muhammad, comme Tu as béni Ibrahim et la famille d’Ibrahim ; Tu es Digne de louange, Glorieux. »'),
                    ref: t('Bukhari 3370 (Kaʿb ibn ʿUjra)', 'البخاري ٣٣٧٠ (كعب بن عجرة)', 'Boukhari 3370 (Kaʿb ibn ʿOujra)') } },
                { p: t('Then he seeks refuge in Allah from the punishment of Hell, the punishment of the grave, the trials of life and death and the trial of the False Messiah (Muslim 588), and chooses the supplication he likes, above all those that are narrated, such as:',
                    'ثم يستعيذ بالله في التشهد الأخير من عذاب جهنم، ومن عذاب القبر، ومن فتنة المحيا والممات، ومن فتنة المسيح الدجال (مسلم ٥٨٨)، ثم يتخيّر من الدعاء ما شاء، ولا سيما المأثور، ومنه:',
                    'Puis il cherche refuge auprès d’Allah contre le châtiment de l’Enfer, le châtiment de la tombe, les épreuves de la vie et de la mort et l’épreuve du faux Messie (Mouslim 588), et choisit l’invocation qu’il veut, surtout celles qui sont rapportées, comme :') },
                { hadith: { text: t('“O Allah, help me to remember You, to thank You and to worship You well.”', '«اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ».', '« Ô Allah, aide-moi à T’invoquer, à Te remercier et à bien T’adorer. »'),
                    ref: t('Abu Dawud 1522 (Muʿadh)', 'أبو داود ١٥٢٢ (معاذ)', 'Abou Daoud 1522 (Muʿadh)') } },
                { hadith: { text: t('“O Allah, I have wronged myself greatly, and none forgives sins but You; so forgive me with forgiveness from You, and have mercy on me: You are the Forgiving, the Merciful.”', '«اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ».', '« Ô Allah, je me suis fait beaucoup de tort, et nul ne pardonne les péchés sauf Toi ; pardonne-moi donc d’un pardon venant de Toi, et fais-moi miséricorde : Tu es le Pardonneur, le Miséricordieux. »'),
                    ref: t('Bukhari 834, Muslim 2705 (Abu Bakr)', 'البخاري ٨٣٤، مسلم ٢٧٠٥ (أبو بكر)', 'Boukhari 834, Mouslim 2705 (Abou Bakr)') } }
            ]
        },
        {
            id: 'mubtilat', icon: 'block', title: t('The eight things that void the prayer', 'مبطلات الصلاة الثمانية', 'Les huit choses qui annulent la prière'),
            blocks: [
                { list: [
                    t('Speaking on purpose, knowing and remembering — the one who forgets or does not know: his prayer is not voided', 'الكلام العمد مع الذكر والعلم، أما الناسي والجاهل فلا تبطل صلاته بذلك', 'Parler volontairement, en le sachant et en s’en souvenant — celui qui oublie ou ignore : sa prière n’est pas annulée'),
                    t('Laughing', 'الضحك', 'Rire'),
                    t('Eating', 'الأكل', 'Manger'),
                    t('Drinking', 'الشرب', 'Boire'),
                    t('The ʿawra being uncovered', 'انكشاف العورة', 'Le dévoilement de la ʿawra'),
                    t('Turning far away from the qibla', 'الانحراف الكثير عن جهة القبلة', 'Se détourner nettement de la qibla'),
                    t('Much continuous fidgeting', 'العبث الكثير المتوالي في الصلاة', 'Beaucoup de gestes inutiles à la suite'),
                    t('Losing one’s purity', 'انتقاض الطهارة', 'La perte de la pureté')] },
                { tip: t('These obligations, conditions, Sunnahs and pillars must be learned by heart — and Allah is the One who grants success. Learn them, and teach them to your family, neighbours and friends: you will earn much good.',
                    'لا بدّ من حفظ هذه الواجبات والشروط والسنن والأركان، والله وليّ التوفيق. تعلّمها وعلّمها أهل بيتك وجيرانك وأصدقاءك تربح خيرًا كثيرًا.',
                    'Ces obligations, conditions, sunnas et piliers doivent être appris par cœur — et c’est Allah qui accorde la réussite. Apprenez-les, et enseignez-les à votre famille, vos voisins et vos amis : vous gagnerez beaucoup de bien.'), icon: 'school' },
                { links: [
                    { href: '/arkan-as-salat/', icon: 'foundation', label: t('The pillars of the prayer, explained', 'أركان الصلاة بالتفصيل', 'Les piliers de la prière expliqués') },
                    { href: '/sujud-as-sahw/', icon: 'undo', label: t('The prostration of forgetfulness', 'سجود السهو', 'La prosternation de l’oubli') },
                    { href: '/taallum-as-salat/', icon: 'accessibility_new', label: t('Learn the prayer', 'تعلّم الصلاة', 'Apprendre la prière') }] }
            ]
        }
    ]
};

makeGuideApp('durus', DOC, { ar: 'الدروس المهمة', en: 'Essential lessons', fr: 'Leçons essentielles' }, { saveProgress });
