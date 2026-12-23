import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Following the Sunnah: the religion is complete (5:3), what an innovation in worship is (Bukhari 2697, Muslim 1718,
// Muslim 867), worship and custom, a good sunna (Muslim 1017) and ʿUmar's "good innovation" (Bukhari 2010), and
// manners when scholars differ (Bukhari 7352). Hadith numbers checked in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“Today I have perfected your religion for you” (5:3). Following the Sunnah protects worship from additions, and it also protects Muslims from treating every difference as an innovation.',
        '﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ﴾ (المائدة ٣). اتباع السنة يحفظ العبادة من الزيادة، ويحفظ المسلمين من جعل كل خلاف بدعة.',
        '« Aujourd’hui J’ai parachevé pour vous votre religion » (5:3). Suivre la Sunna protège l’adoration des ajouts, et protège aussi les musulmans de traiter chaque divergence comme une innovation.'),
    sections: [
        {
            id: 'sunna', icon: 'route', title: t('Hold to the Sunnah', 'التمسك بالسنة', 'S’attacher à la Sunna'),
            blocks: [
                { verse: [3, 31] },
                H('“Whoever of you lives after me will see much disagreement. Hold to my Sunnah and the Sunnah of the rightly guided caliphs; bite onto it with your molars, and beware of newly invented matters.”', '«فَإِنَّهُ مَنْ يَعِشْ مِنْكُمْ بَعْدِي فَسَيَرَى اخْتِلَافًا كَثِيرًا، فَعَلَيْكُمْ بِسُنَّتِي وَسُنَّةِ الْخُلَفَاءِ الْمَهْدِيِّينَ الرَّاشِدِينَ، تَمَسَّكُوا بِهَا وَعَضُّوا عَلَيْهَا بِالنَّوَاجِذِ، وَإِيَّاكُمْ وَمُحْدَثَاتِ الْأُمُورِ».', '« Celui d’entre vous qui vivra après moi verra beaucoup de divergences. Tenez-vous à ma Sunna et à celle des califes bien guidés ; mordez-y avec vos molaires, et prenez garde aux choses nouvelles. »',
                    t('Abu Dawud 4607 (al-ʿIrbad ibn Sariya)', 'أبو داود ٤٦٠٧ (العرباض بن سارية)', 'Abou Daoud 4607 (al-ʿIrbad ibn Sariya)'))
            ]
        },
        {
            id: 'bida', icon: 'block', title: t('What an innovation is', 'ما البدعة', 'Ce qu’est une innovation'),
            blocks: [
                H('“Whoever introduces into this affair of ours something that is not part of it, it is rejected.”', '«مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ فِيهِ فَهُوَ رَدٌّ».', '« Quiconque introduit dans notre affaire ce qui n’en fait pas partie, cela est rejeté. »',
                    t('Bukhari 2697 (ʿAʾisha)', 'البخاري ٢٦٩٧ (عائشة)', 'Boukhari 2697 (ʿAïcha)')),
                H('In his sermons: “The best speech is the Book of Allah, the best guidance is the guidance of Muhammad, the worst matters are the newly invented ones, and every innovation is misguidance.”', 'كان يقول في خطبته: «فَإِنَّ خَيْرَ الْحَدِيثِ كِتَابُ اللَّهِ، وَخَيْرُ الْهُدَى هُدَى مُحَمَّدٍ، وَشَرُّ الْأُمُورِ مُحْدَثَاتُهَا، وَكُلُّ بِدْعَةٍ ضَلَالَةٌ».', 'Dans ses sermons : « La meilleure parole est le Livre d’Allah, la meilleure guidée celle de Mouhammad, les pires choses sont les nouveautés, et toute innovation est égarement. »',
                    t('Muslim 867 (Jabir)', 'مسلم ٨٦٧ (جابر)', 'Mouslim 867 (Jabir)')),
                { p: t('An innovation (bidʿa) in the religious sense is a practice of worship added to the religion, done as a way to get closer to Allah, without a basis in the Quran or the Sunnah: a new prayer, a fixed number or time or form that the Sunnah did not set.',
                    'البدعة في الاصطلاح عبادة مخترعة في الدين يُتقرّب بها إلى الله بلا أصل من الكتاب والسنة: صلاة جديدة، أو عدد أو وقت أو هيئة لم تحدّدها السنة.',
                    'L’innovation (bidʿa) au sens religieux est une pratique d’adoration ajoutée à la religion, faite pour se rapprocher d’Allah, sans base dans le Coran ou la Sunna : une prière nouvelle, un nombre, un moment ou une forme fixés que la Sunna n’a pas établis.') }
            ]
        },
        {
            id: 'custom', icon: 'devices', title: t('Worship and custom', 'العبادة والعادة', 'Adoration et coutume'),
            blocks: [
                { steps: [
                    { title: t('In worship: the basis is to stop', 'في العبادات: الأصل التوقف', 'Dans l’adoration : le principe est de s’abstenir'), text: t('We worship Allah only as He taught. A form of worship needs evidence.', 'لا نعبد الله إلا بما شرع، فالعبادة تحتاج إلى دليل.', 'On n’adore Allah que comme Il l’a enseigné. Une forme d’adoration demande une preuve.') },
                    { title: t('In customs: the basis is permission', 'في العادات: الأصل الإباحة', 'Dans les coutumes : le principe est la permission'), text: t('Cars, phones, apps, schools, buildings, ways of dressing and celebrating are allowed unless something forbids them. They are not bidʿa.', 'السيارات والهواتف والتطبيقات والمدارس والمباني وطرق اللباس مباحة ما لم يمنع منها دليل، وليست بدعة.', 'Voitures, téléphones, applis, écoles, bâtiments, façons de s’habiller sont permis sauf si quelque chose les interdit. Ce ne sont pas des bidʿa.') },
                    { title: t('Means to a Sunnah', 'الوسائل', 'Les moyens'), text: t('Printing the Mushaf, microphones, Quran apps, prayer timetables and courses serve what the Sunnah already asked for.', 'طباعة المصحف ومكبرات الصوت وتطبيقات القرآن وجداول المواقيت والدروس وسائل تخدم ما طلبته السنة.', 'Imprimer le Moushaf, les micros, les applis de Coran, les horaires de prière et les cours servent ce que la Sunna demande déjà.') }
                ] }
            ]
        },
        {
            id: 'good', icon: 'favorite', title: t('A good sunna', 'السنة الحسنة', 'Une bonne sunna'),
            blocks: [
                H('“Whoever starts a good practice in Islam has its reward and the reward of those who act on it after him, without anything decreasing from their rewards.”', '«مَنْ سَنَّ فِي الْإِسْلَامِ سُنَّةً حَسَنَةً فَلَهُ أَجْرُهَا وَأَجْرُ مَنْ عَمِلَ بِهَا بَعْدَهُ، مِنْ غَيْرِ أَنْ يَنْقُصَ مِنْ أُجُورِهِمْ شَيْءٌ».', '« Celui qui inaugure en islam une bonne pratique en a la récompense et celle de ceux qui la suivent après lui, sans que rien ne diminue de leurs récompenses. »',
                    t('Muslim 1017 (Jarir)', 'مسلم ١٠١٧ (جرير)', 'Mouslim 1017 (Jarir)')),
                { list: [
                    t('The hadith was said when a man started a charity drive: reviving or starting a deed that already has a basis.', 'قيل الحديث حين بدأ رجل بالصدقة فتتابع الناس: إحياء عمل له أصل أو البدء به.', 'Le hadith fut dit quand un homme lança une collecte de charité : faire revivre ou commencer une œuvre qui a déjà une base.'),
                    t('ʿUmar gathered the people behind one imam for Tarawih and said “what a good innovation this is” (Bukhari 2010): he meant new in form, since the Prophet ﷺ had led it in congregation himself.', 'وجمع عمر الناس على إمام واحد في التراويح وقال: «نِعْمَ الْبِدْعَةُ هَذِهِ» (البخاري ٢٠١٠)، أي في اللغة، فقد صلاها النبي ﷺ جماعة.', 'ʿOmar réunit les gens derrière un seul imam pour les Tarawih et dit « quelle bonne innovation » (Boukhari 2010) : nouvelle dans la forme, car le Prophète ﷺ l’avait dirigée en groupe.'),
                    t('Scholars differ in naming things: some call every addition in worship bidʿa; others divide bidʿa into good and bad. Most agree on the practical rule above.', 'واختلف العلماء في التسمية: فبعضهم يجعل كل زيادة في العبادة بدعة، وبعضهم يقسّمها إلى حسنة وسيئة، وأكثرهم متفقون على القاعدة العملية السابقة.', 'Les savants divergent sur les noms : certains appellent bidʿa tout ajout dans l’adoration ; d’autres divisent la bidʿa en bonne et mauvaise. La plupart s’accordent sur la règle pratique ci-dessus.')
                ] }
            ]
        },
        {
            id: 'differ', icon: 'handshake', title: t('When Muslims differ', 'أدب الخلاف', 'Quand les musulmans divergent'),
            blocks: [
                H('“If a judge makes ijtihad and is right, he has two rewards; if he makes ijtihad and errs, he has one reward.”', '«إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ».', '« Si un juge fait un effort d’interprétation et a raison, il a deux récompenses ; s’il fait cet effort et se trompe, il a une récompense. »',
                    t('Bukhari 7352 (ʿAmr ibn al-ʿAs)', 'البخاري ٧٣٥٢ (عمرو بن العاص)', 'Boukhari 7352 (ʿAmr ibn al-ʿAs)')),
                { list: [
                    t('Where the four schools differ (placing the hands, raising them, saying āmīn aloud, qunut at Fajr), each view has evidence: that is not bidʿa.', 'ما اختلفت فيه المذاهب الأربعة (وضع اليدين، ورفعهما، والجهر بآمين، والقنوت في الفجر) لكل قول دليله، وليس بدعة.', 'Là où les quatre écoles divergent (position des mains, les lever, dire āmīn à voix haute, le qounout à Fajr), chaque avis a ses preuves : ce n’est pas de la bidʿa.'),
                    t('Do not call a person an innovator for a matter of ijtihad; correct gently, with evidence, in private.', 'لا تبدّع أحدًا في مسألة اجتهادية، وانصح برفق وبالدليل وفي السر.', 'N’appelez pas quelqu’un innovateur pour une question d’ijtihad ; corrigez avec douceur, preuve à l’appui, en privé.'),
                    t('Pray behind any Muslim imam whose prayer is valid; unity is itself a Sunnah: “hold fast to the rope of Allah together and do not be divided” (3:103).', 'صلِّ خلف كل إمام مسلم صحت صلاته، فالاجتماع سنة: ﴿وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا﴾ (آل عمران ١٠٣).', 'Priez derrière tout imam musulman dont la prière est valide ; l’unité est elle-même une Sunna : « Cramponnez-vous tous ensemble au câble d’Allah et ne vous divisez pas » (3:103).')
                ] },
                { links: [{ href: '/ahadith-la-tasihh/', icon: 'gpp_bad', label: t('Hadiths that are not authentic', 'أحاديث لا تصح', 'Hadiths non authentiques') }, { href: '/adab-al-ikhtilaf/', icon: 'balance', label: t('When scholars differ', 'أدب الاختلاف', 'Quand les savants divergent') }, 
                    { href: '/al-akhlaq-wal-adat-al-hasana/', icon: 'volunteer_activism', label: t('Character', 'الأخلاق', 'Le caractère') },
                    { href: '/islah-dhat-al-bayn/', icon: 'handshake', label: t('Making peace', 'إصلاح ذات البين', 'Faire la paix') }] }
            ]
        }
    ]
};

makeGuideApp('bida', DOC, { ar: 'السنة والبدعة', en: 'Following the Sunnah', fr: 'Suivre la Sunna' }, { saveProgress });
