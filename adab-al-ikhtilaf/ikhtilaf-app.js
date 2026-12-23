import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// When scholars differ: why they differ, the difference that is allowed and the splitting that is blamed, what the
// imams said about their own views, and how an ordinary Muslim follows and behaves. Hadith numbers checked in
// /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Hands on the chest or at the sides, the qunut at Fajr or not: Muslims pray side by side with small differences that go back to the Companions. Understanding why keeps hearts together without making everything equal.',
        'اليدان على الصدر أو مُرسلتان، والقنوت في الفجر أو تركه: يصلي المسلمون صفًّا واحدًا مع فروق يسيرة ترجع إلى عهد الصحابة. وفهم أسبابها يجمع القلوب دون أن يسوّي بين كل الأقوال.',
        'Les mains sur la poitrine ou le long du corps, le qounout au Fajr ou non : les musulmans prient côte à côte avec de petites différences qui remontent aux Compagnons. Comprendre pourquoi garde les cœurs unis sans tout rendre équivalent.'),
    sections: [
        {
            id: 'allowed', icon: 'balance', title: t('A difference the Prophet ﷺ accepted', 'اختلاف أقرّه النبي ﷺ', 'Une divergence que le Prophète ﷺ a acceptée'),
            blocks: [
                H('He ﷺ said: “No one is to pray ʿAsr except at Banu Qurayza.” ʿAsr came on the way: some said “we will not pray until we get there”, others said “we pray: that is not what he meant”. It was mentioned to the Prophet ﷺ, and he blamed neither group.',
                    'قال ﷺ: «لَا يُصَلِّيَنَّ أَحَدٌ الْعَصْرَ إِلَّا فِي بَنِي قُرَيْظَةَ»، فأدرك بعضهم العصر في الطريق، فقال بعضهم: لا نصلي حتى نأتيها، وقال بعضهم: بل نصلي، لم يُرِد منا ذلك، فذُكر ذلك للنبي ﷺ فلم يعنّف واحدًا منهم.',
                    'Il ﷺ dit : « Que personne ne prie ʿAsr ailleurs que chez les Banou Qourayza. » ʿAsr arriva en chemin : certains dirent « nous ne prierons pas avant d’y être », d’autres « nous prions : ce n’est pas ce qu’il voulait dire ». On le rapporta au Prophète ﷺ, et il ne blâma aucun des deux groupes.',
                    t('Bukhari 946 (Ibn ʿUmar)', 'البخاري ٩٤٦ (ابن عمر)', 'Boukhari 946 (Ibn ʿOmar)')),
                H('“When a judge strives and is right, he has two rewards; when he strives and errs, he has one reward.”', '«إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ».', '« Quand un juge fait un effort d’interprétation et a raison, il a deux récompenses ; quand il fait l’effort et se trompe, il a une récompense. »', t('Bukhari 7352 (ʿAmr ibn al-ʿAs)', 'البخاري ٧٣٥٢ (عمرو بن العاص)', 'Boukhari 7352 (ʿAmr ibn al-ʿAs)')),
                { p: t('So a qualified scholar who strives and errs is rewarded, not blamed. This is for matters of ijtihad, where texts allow more than one reading; not for the pillars of faith and what is clear and agreed.',
                    'فالعالم المؤهل إذا اجتهد فأخطأ مأجور لا مذموم. وهذا في مسائل الاجتهاد التي تحتمل النصوص فيها أكثر من فهم، لا في أصول الإيمان وما هو قطعي مجمع عليه.',
                    'Ainsi un savant qualifié qui fait l’effort et se trompe est récompensé, non blâmé. Cela concerne les questions d’ijtihad, où les textes permettent plus d’une lecture ; pas les fondements de la foi ni ce qui est clair et unanime.') }
            ]
        },
        {
            id: 'why', icon: 'psychology_alt', title: t('Why scholars differ', 'أسباب اختلاف العلماء', 'Pourquoi les savants divergent'),
            blocks: [
                { list: [
                    t('A hadith reached one scholar and not another, before the books were compiled.', 'بلغ الحديثُ عالمًا ولم يبلغ آخر، قبل تدوين الكتب.', 'Un hadith est parvenu à un savant et pas à un autre, avant la compilation des livres.'),
                    t('A hadith was authentic for one, and not for another who judged a narrator differently.', 'صحّ الحديث عند أحدهم ولم يصح عند آخر حكم على راويه بغير حكمه.', 'Un hadith était authentique pour l’un, et pas pour un autre qui jugeait un transmetteur différemment.'),
                    t('A word carries two meanings in Arabic, like qurūʾ (2:228): menstrual periods or the purity between them.', 'احتمال اللفظ معنيين في العربية، كالقُرء (البقرة ٢٢٨): الحيض أو الطهر.', 'Un mot porte deux sens en arabe, comme qouroûʾ (2:228) : les règles ou la pureté entre elles.'),
                    t('Two texts seem to conflict, and scholars reconcile them differently.', 'تعارض نصّين في الظاهر، فيجمع العلماء بينهما بطرق مختلفة.', 'Deux textes semblent se contredire, et les savants les concilient différemment.'),
                    t('Different principles: the weight of the practice of Medina, of analogy, of public interest.', 'اختلاف الأصول: كحجية عمل أهل المدينة، والقياس، والمصلحة.', 'Des principes différents : le poids de la pratique de Médine, de l’analogie, de l’intérêt général.')
                ] },
                { links: [{ href: '/al-aimma-al-arbaa/', icon: 'account_balance', label: t('The four imams', 'الأئمة الأربعة', 'Les quatre imams') }] }
            ]
        },
        {
            id: 'imams', icon: 'format_quote', title: t('What the imams said', 'ماذا قال الأئمة', 'Ce qu’ont dit les imams'),
            blocks: [
                { list: [
                    t('Abu Hanifa: “It is not allowed for anyone to take our view without knowing where we took it from.”', 'أبو حنيفة: «لا يحل لأحد أن يأخذ بقولنا ما لم يعلم من أين أخذناه».', 'Abou Hanifa : « Il n’est permis à personne de prendre notre avis sans savoir d’où nous l’avons tiré. »'),
                    t('Malik: “Everyone’s word may be taken or left, except the one in this grave,” pointing to the grave of the Prophet ﷺ. He also refused the caliph’s wish to impose his Muwatta on all lands.', 'مالك: «كل أحد يؤخذ من قوله ويُترك إلا صاحب هذا القبر» وأشار إلى قبر النبي ﷺ. وأبى أن يحمل الخليفة الناس على موطئه.', 'Malik : « La parole de chacun peut être prise ou laissée, sauf celle de l’occupant de cette tombe », en montrant la tombe du Prophète ﷺ. Il refusa aussi que le calife impose son Mouwatta à toutes les régions.'),
                    t('Ash-Shafiʿi: “If the hadith is authentic, it is my school.”', 'الشافعي: «إذا صح الحديث فهو مذهبي».', 'Ach-Chafiʿi : « Si le hadith est authentique, c’est mon école. »'),
                    t('Ahmad: “Do not follow me blindly, nor Malik, nor ash-Shafiʿi; take from where they took.”', 'أحمد: «لا تقلّدني ولا تقلّد مالكًا ولا الشافعي، وخذ من حيث أخذوا».', 'Ahmad : « Ne me suis pas aveuglément, ni Malik, ni ach-Chafiʿi ; prends là où ils ont pris. »')
                ] },
                { tip: t('Ash-Shafiʿi prayed Fajr near the grave of Abu Hanifa without the qunut, out of respect for him. Their students learned from each other and praised each other.', 'صلّى الشافعي الفجر قرب قبر أبي حنيفة فلم يقنت تأدبًا معه، وكان تلاميذهم يأخذ بعضهم عن بعض ويثني بعضهم على بعض.', 'Ach-Chafiʿi pria le Fajr près de la tombe d’Abou Hanifa sans le qounout, par respect pour lui. Leurs élèves apprenaient les uns des autres et faisaient l’éloge les uns des autres.') }
            ]
        },
        {
            id: 'you', icon: 'person', title: t('And you?', 'وأنت؟', 'Et toi ?'),
            blocks: [
                { verse: [16, 43] },
                { steps: [
                    { title: t('Follow someone you trust', 'اتبع من تثق بعلمه', 'Suis quelqu’un en qui tu as confiance'), text: t('Someone not trained in the evidence follows a trustworthy scholar or school; that is what “ask the people of knowledge” means.', 'من لم يتأهل للنظر في الأدلة يتبع عالمًا ثقة أو مذهبًا معتبرًا، وهذا معنى ﴿فَاسْأَلُوا أَهْلَ الذِّكْرِ﴾.', 'Celui qui n’est pas formé aux preuves suit un savant fiable ou une école reconnue ; c’est le sens de « demandez aux gens du rappel ».') },
                    { title: t('Do not pick only the easy views', 'لا تتبع الرخص', 'Ne choisis pas seulement les avis faciles'), text: t('Taking from every school whatever suits you is following desire, not evidence; the scholars warned against it.', 'أخذك من كل مذهب ما يوافق هواك اتباع للهوى لا للدليل، وقد حذّر منه العلماء.', 'Prendre dans chaque école ce qui t’arrange, c’est suivre ses désirs, non les preuves ; les savants l’ont mis en garde.') },
                    { title: t('Do not condemn a valid view', 'لا تُنكر في مسائل الاجتهاد', 'Ne condamne pas un avis valable'), text: t('“There is no condemnation in matters of ijtihad,” as the scholars said. Advise gently, and pray behind one who differs from you.', '«لا إنكار في مسائل الاجتهاد» كما قال العلماء. انصح برفق، وصلِّ خلف من يخالفك.', '« Pas de condamnation dans les questions d’ijtihad », comme l’ont dit les savants. Conseille avec douceur, et prie derrière celui qui diffère de toi.') },
                    { title: t('Keep the bond above the issue', 'قدّم الأخوّة على المسألة', 'Place le lien au-dessus de la question'), text: t('Difference is allowed; splitting is forbidden: “hold fast to the rope of Allah all together, and do not split” (3:103).', 'الاختلاف سائغ والتفرق محرّم: ﴿وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا﴾ (آل عمران ١٠٣).', 'La divergence est permise ; la division est interdite : « attachez-vous tous ensemble au câble d’Allah et ne vous divisez pas » (3:103).') }
                ] },
                { links: [{ href: '/as-sunna-wal-bida/', icon: 'route', label: t('Following the Sunnah', 'اتباع السنة', 'Suivre la Sunna') }, { href: '/ahadith-la-tasihh/', icon: 'gpp_bad', label: t('Hadiths that are not authentic', 'أحاديث لا تصح', 'Hadiths non authentiques') }] }
            ]
        }
    ]
};

makeGuideApp('ikhtilaf', DOC, { ar: 'أدب الاختلاف', en: 'When scholars differ', fr: 'Quand les savants divergent' }, { saveProgress });
