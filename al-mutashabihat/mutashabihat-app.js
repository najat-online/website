import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Verses that look alike, for those who memorise: pairs that differ by a letter, a word or the order, each with
// both texts (checked in /api/quran, ara-quransimple) and a way to tell them apart.
const P = (en, ar, fr, a, ra, b, rb, ten, tar, tfr) => ({ title: t(en, ar, fr), text: t(`﴿${a}﴾ (${ra}) · ﴿${b}﴾ (${rb}). ${ten}`, `﴿${a}﴾ (${ra}) · ﴿${b}﴾ (${rb}). ${tar}`, `﴿${a}﴾ (${ra}) · ﴿${b}﴾ (${rb}). ${tfr}`) });

const DOC = {
    lead: t('Every memoriser stumbles on verses that look alike: one letter, one word, or the order changes. Spotting the difference once, with a key to remember it, saves you the mix-up for good.',
        'كل حافظ يتعثّر في آيات متشابهة: يتغيّر حرف أو كلمة أو ترتيب. وملاحظة الفرق مرة واحدة، مع ضابط يذكّرك به، يقيك الخلط.',
        'Tout mémorisateur bute sur des versets qui se ressemblent : une lettre, un mot ou l’ordre change. Repérer la différence une fois, avec un repère, t’évite la confusion pour de bon.'),
    sections: [
        {
            id: 'pairs', icon: 'compare_arrows', title: t('Pairs to tell apart', 'أزواج للتمييز', 'Paires à distinguer'),
            blocks: [
                { steps: [
                    P('Wa-kula or fa-kula', 'وكلا أم فكلا', 'Wa-koula ou fa-koula',
                        'وَكُلَا مِنْهَا رَغَدًا', '2:35', 'فَكُلَا مِنْ حَيْثُ شِئْتُمَا', '7:19',
                        'Al-Baqara has wa and raghadan; al-Aʿraf has fa and no raghadan.', 'في البقرة الواو و«رَغَدًا»، وفي الأعراف الفاء بلا «رَغَدًا».', 'Al-Baqara a wa et raghadan ; al-Aʿraf a fa et pas de raghadan.'),
                    P('Enter or dwell', 'ادخلوا أم اسكنوا', 'Entrez ou habitez',
                        'ادْخُلُوا هَٰذِهِ الْقَرْيَةَ… نَغْفِرْ لَكُمْ خَطَايَاكُمْ', '2:58', 'اسْكُنُوا هَٰذِهِ الْقَرْيَةَ… نَغْفِرْ لَكُمْ خَطِيئَاتِكُمْ', '7:161',
                        'Al-Baqara: “Enter”, “khatayakum”, “and We will increase”; al-Aʿraf: “Dwell”, “khatiʾatikum”, “We will increase” without wa.', 'البقرة: «ادْخُلُوا» و«خَطَايَاكُمْ» و«وَسَنَزِيدُ»؛ والأعراف: «اسْكُنُوا» و«خَطِيئَاتِكُمْ» و«سَنَزِيدُ» بلا واو.', 'Al-Baqara : « Entrez », « khatayakoum », « et Nous augmenterons » ; al-Aʿraf : « Habitez », « khatiʾatikoum », « Nous augmenterons » sans wa.'),
                    P('Yudhabbihuna with or without wa', 'يذبّحون أم ويذبّحون', 'Youdhabbihouna avec ou sans wa',
                        'يَسُومُونَكُمْ سُوءَ الْعَذَابِ يُذَبِّحُونَ', '2:49', 'يَسُومُونَكُمْ سُوءَ الْعَذَابِ وَيُذَبِّحُونَ', '14:6',
                        'In al-Baqara Allah speaks, explaining the torment; in Ibrahim Musa speaks, adding one more blessing to remember.', 'في البقرة الكلام لله تفسيرًا للعذاب، وفي إبراهيم الكلام لموسى يعدّد النعم فعطف بالواو.', 'Dans al-Baqara Allah parle, expliquant le tourment ; dans Ibrahim, c’est Moussa qui énumère les bienfaits, d’où le wa.'),
                    P('The order of the communities', 'ترتيب الملل', 'L’ordre des communautés',
                        'وَالنَّصَارَىٰ وَالصَّابِئِينَ', '2:62', 'وَالصَّابِئُونَ وَالنَّصَارَىٰ', '5:69',
                        'Al-Baqara puts the Christians first; al-Maʾida and al-Hajj (22:17) put the Sabians first, and al-Maʾida says al-sabiʾun.', 'البقرة تقدّم النصارى، والمائدة والحج (الحج: ١٧) تقدّمان الصابئين، والمائدة بالرفع «الصَّابِئُونَ».', 'Al-Baqara met les chrétiens d’abord ; al-Maʾida et al-Hajj (22:17) mettent les sabéens d’abord, et al-Maʾida dit as-sabiʾoun.'),
                    P('Bushra lakum', 'بشرى لكم', 'Bouchra lakoum',
                        'إِلَّا بُشْرَىٰ لَكُمْ وَلِتَطْمَئِنَّ قُلُوبُكُمْ بِهِ', '3:126', 'إِلَّا بُشْرَىٰ وَلِتَطْمَئِنَّ بِهِ قُلُوبُكُمْ', '8:10',
                        'Al ʿImran adds lakum and puts “your hearts” before “by it”; al-Anfal has neither.', 'آل عمران فيها «لَكُمْ» وتقديم «قُلُوبُكُمْ» على «بِهِ»، والأنفال بخلافها.', 'Al ʿImran ajoute lakoum et met « vos cœurs » avant « par lui » ; al-Anfal n’a ni l’un ni l’autre.'),
                    P('Who is provided first', 'من يُرزق أولًا', 'Qui est nourri en premier',
                        'مِنْ إِمْلَاقٍ نَحْنُ نَرْزُقُكُمْ وَإِيَّاهُمْ', '6:151', 'خَشْيَةَ إِمْلَاقٍ نَحْنُ نَرْزُقُهُمْ وَإِيَّاكُمْ', '17:31',
                        'In al-Anʿam the parents are already poor, so they are reassured first; in al-Isra they fear poverty for the children, so the children come first.', 'في الأنعام الفقر واقع بالآباء فبدأ برزقهم، وفي الإسراء يخشونه بسبب الأولاد فبدأ برزق الأولاد.', 'Dans al-Anʿam les parents sont déjà pauvres, rassurés en premier ; dans al-Isra ils craignent la pauvreté à cause des enfants, nommés en premier.'),
                    P('For people, in this Quran', 'للناس في هذا القرآن', 'Aux gens, dans ce Coran',
                        'وَلَقَدْ صَرَّفْنَا فِي هَٰذَا الْقُرْآنِ لِلنَّاسِ', '18:54', 'وَلَقَدْ صَرَّفْنَا لِلنَّاسِ فِي هَٰذَا الْقُرْآنِ', '17:89',
                        'Al-Kahf: “in this Quran” first; al-Isra: “for people” first.', 'الكهف: «فِي هَٰذَا الْقُرْآنِ» أولًا، والإسراء: «لِلنَّاسِ» أولًا.', 'Al-Kahf : « dans ce Coran » d’abord ; al-Isra : « aux gens » d’abord.')
                ] }
            ]
        },
        {
            id: 'how', icon: 'psychology', title: t('How to master them', 'كيف تضبطها', 'Comment les maîtriser'),
            blocks: [
                { list: [
                    t('When a verse resembles another, open both and read them side by side.', 'إذا شابهت آية أخرى فافتح الموضعين واقرأهما متجاورين.', 'Quand un verset en rappelle un autre, ouvre les deux et lis-les côte à côte.'),
                    t('Find a key: the surah’s theme, the speaker, or a word the letter leans on.', 'ابحث عن ضابط: موضوع السورة، أو المتكلّم، أو كلمة يتعلّق بها الحرف.', 'Trouve un repère : le thème de la sourate, celui qui parle, ou un mot auquel la lettre se rattache.'),
                    t('Write the pair in a notebook and review it with your memorisation.', 'اكتب الزوج في دفتر وراجعه مع حفظك.', 'Note la paire dans un carnet et révise-la avec ta mémorisation.'),
                    t('“Keep refreshing the Quran: it escapes faster than camels from their ropes” (Bukhari 5033).', '«تَعَاهَدُوا الْقُرْآنَ، فَوَالَّذِي نَفْسِي بِيَدِهِ لَهُوَ أَشَدُّ تَفَصِّيًا مِنَ الْإِبِلِ فِي عُقُلِهَا» (البخاري ٥٠٣٣).', '« Révisez le Coran : il s’échappe plus vite que les chameaux de leurs entraves » (Boukhari 5033).')
                ] },
                { links: [{ href: '/al-mushaf-al-muhaffiz/', icon: 'school', label: t('Memorise', 'المصحف المحفّظ', 'Mémoriser') }] }
            ]
        }
    ]
};

makeGuideApp('mutashabihat', DOC, { ar: 'متشابهات الحفظ', en: 'Look-alike verses', fr: 'Les versets semblables' }, { saveProgress });
