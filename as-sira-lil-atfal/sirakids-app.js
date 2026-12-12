import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Sira for children: the life of the Prophet ﷺ in short, simple steps, then how he was with children,
// animals and his family, and what we learn. Written for six to ten year olds, to read with a parent.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const S = (en, ar, fr, ten, tar, tfr) => ({ title: t(en, ar, fr), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('The story of the best person who ever lived, our Prophet Muhammad ﷺ, told simply, to read together.',
        'قصة خير إنسان عاش على الأرض، نبيّنا محمد ﷺ، بكلمات سهلة نقرؤها معًا.',
        'L’histoire du meilleur homme qui ait vécu, notre Prophète Mouhammad ﷺ, racontée simplement, à lire ensemble.'),
    sections: [
        {
            id: 'makka', icon: 'child_care', title: t('In Makka', 'في مكة', 'À La Mecque'),
            blocks: [
                { steps: [
                    S('A baby in Makka', 'طفل في مكة', 'Un bébé à La Mecque', 'He was born in Makka, in the Year of the Elephant. His father ʿAbdullah had died before he was born.', 'وُلد في مكة في عام الفيل، وكان أبوه عبد الله قد مات قبل أن يولد.', 'Il naquit à La Mecque, l’Année de l’Éléphant. Son père ʿAbdallah était mort avant sa naissance.'),
                    S('In the desert with Halima', 'في البادية مع حليمة', 'Dans le désert avec Halima', 'Halima took care of him in the desert, where the air is clean and the Arabic is pure.', 'أرضعته حليمة السعدية في البادية، حيث الهواء النقي واللغة الفصيحة.', 'Halima s’occupa de lui dans le désert, où l’air est pur et l’arabe aussi.'),
                    S('An orphan, loved', 'يتيم محبوب', 'Orphelin, mais aimé', 'His mother Amina died when he was six, then his grandfather ʿAbd al-Muttalib, and his uncle Abu Talib raised him. Allah said: “Did He not find you an orphan and give you shelter?” (93:6).', 'ماتت أمه آمنة وهو ابن ست سنين، ثم جدّه عبد المطلب، فربّاه عمه أبو طالب. قال الله: «أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ» (الضحى: ٦).', 'Sa mère Amina mourut quand il avait six ans, puis son grand-père ʿAbd al-Mouttalib, et son oncle Abou Talib l’éleva. Allah dit : « Ne t’a-t-Il pas trouvé orphelin, et Il t’a donné refuge ? » (93:6).'),
                    S('The trustworthy one', 'الصادق الأمين', 'Le digne de confiance', 'He looked after sheep, then worked in trade. He never lied, so everyone called him al-Amin, the trustworthy.', 'رعى الغنم، ثم عمل في التجارة. لم يكذب أبدًا، فسمّاه الناس «الأمين».', 'Il garda les moutons, puis fit du commerce. Il ne mentait jamais, alors tout le monde l’appelait al-Amin, le digne de confiance.'),
                    S('Khadija', 'خديجة', 'Khadija', 'He married Khadija, a wise and kind woman. They had children, among them Fatima.', 'تزوّج خديجة، المرأة العاقلة الطيبة، ورُزقا أولادًا منهم فاطمة.', 'Il épousa Khadija, une femme sage et bonne. Ils eurent des enfants, parmi eux Fatima.'),
                    S('“Read!”', '«اقرأ»', '« Lis ! »', 'At forty, in the cave of Hira, the angel Jibril came with the first words of the Quran: “Read in the name of your Lord who created” (96:1). Khadija comforted him and believed first (Bukhari 3).', 'وهو ابن أربعين، في غار حراء، جاءه جبريل بأول كلمات القرآن: «اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ» (العلق: ١). فطمأنته خديجة، وكانت أول من آمن (البخاري ٣).', 'À quarante ans, dans la grotte de Hira, l’ange Jibril vint avec les premiers mots du Coran : « Lis, au nom de ton Seigneur qui a créé » (96:1). Khadija le rassura et crut la première (Boukhari 3).'),
                    S('Calling to Allah', 'الدعوة إلى الله', 'Appeler à Allah', 'He called people to worship Allah alone. Some believed, like Abu Bakr and ʿAli; many hurt him, and he stayed patient.', 'دعا الناس إلى عبادة الله وحده، فآمن بعضهم مثل أبي بكر وعلي، وآذاه كثيرون، فصبر.', 'Il appela les gens à adorer Allah seul. Certains crurent, comme Abou Bakr et ʿAli ; beaucoup lui firent du mal, et il resta patient.'),
                    S('The Night Journey', 'الإسراء والمعراج', 'Le Voyage nocturne', 'In one night Allah took him to al-Aqsa and up through the heavens, and gave him the five prayers (17:1).', 'في ليلة واحدة أسرى الله به إلى المسجد الأقصى وعرج به إلى السماوات، وفُرضت الصلوات الخمس (الإسراء: ١).', 'En une nuit, Allah l’emmena à al-Aqsa puis à travers les cieux, et lui donna les cinq prières (17:1).')
                ] }
            ]
        },
        {
            id: 'madina', icon: 'mosque', title: t('In Madina', 'في المدينة', 'À Médine'),
            blocks: [
                { steps: [
                    S('The Hijra', 'الهجرة', 'L’Hégire', 'With his friend Abu Bakr he left Makka at night and hid in the cave of Thawr. Abu Bakr was afraid; he told him: “What do you think of two when Allah is their third?” (Bukhari 3653).', 'خرج مع صاحبه أبي بكر من مكة ليلًا واختبآ في غار ثور. خاف أبو بكر، فقال له: «مَا ظَنُّكَ يَا أَبَا بَكْرٍ بِاثْنَيْنِ اللَّهُ ثَالِثُهُمَا» (البخاري ٣٦٥٣).', 'Avec son ami Abou Bakr, il quitta La Mecque de nuit et se cacha dans la grotte de Thawr. Abou Bakr avait peur ; il lui dit : « Que penses-tu de deux dont Allah est le troisième ? » (Boukhari 3653).'),
                    S('The first mosque', 'بناء المسجد', 'La première mosquée', 'In Madina the people welcomed him with joy. He built the mosque with his own hands, carrying bricks with the Companions.', 'استقبله أهل المدينة بالفرح، وبنى المسجد بيديه، يحمل الطوب مع الصحابة.', 'À Médine, les gens l’accueillirent avec joie. Il construisit la mosquée de ses mains, portant les briques avec les Compagnons.'),
                    S('Brothers', 'المؤاخاة', 'Des frères', 'He made each emigrant from Makka a brother to a helper from Madina, and they shared their homes.', 'آخى بين المهاجرين والأنصار، فتقاسموا بيوتهم وأموالهم.', 'Il fit de chaque émigré de La Mecque le frère d’un auxiliaire de Médine, et ils partagèrent leurs maisons.'),
                    S('Back to Makka, forgiving', 'فتح مكة والعفو', 'Retour à La Mecque, en pardonnant', 'Years later he entered Makka in peace, removed the idols from the Kaʿba (Bukhari 4287), and forgave the people who had hurt him.', 'بعد سنين دخل مكة فاتحًا، وأزال الأصنام من حول الكعبة (البخاري ٤٢٨٧)، وعفا عن الذين آذوه.', 'Des années plus tard, il entra à La Mecque en paix, retira les idoles de la Kaʿba (Boukhari 4287), et pardonna à ceux qui lui avaient fait du mal.'),
                    S('Goodbye', 'الوداع', 'L’adieu', 'He made one Hajj, the Farewell Hajj, then died in Madina at sixty-three. We love him, follow him, and send blessings on him: ﷺ.', 'حجّ حجة واحدة هي حجة الوداع، ثم توفّي في المدينة وهو ابن ثلاث وستين. نحبّه ونتّبعه ونصلّي عليه ﷺ.', 'Il fit un seul Hajj, le Hajj d’adieu, puis mourut à Médine à soixante-trois ans. Nous l’aimons, le suivons, et prions sur lui ﷺ.')
                ] }
            ]
        },
        {
            id: 'how', icon: 'sentiment_satisfied', title: t('What was he like?', 'كيف كان؟', 'Comment était-il ?'),
            blocks: [
                { cards: [
                    { icon: 'mood', title: t('Smiling', 'مبتسم', 'Souriant'), text: t('“I never saw anyone smile more than the Messenger of Allah ﷺ” (al-Tirmidhi 3641).', '«مَا رَأَيْتُ أَحَدًا أَكْثَرَ تَبَسُّمًا مِنْ رَسُولِ اللَّهِ ﷺ» (الترمذي ٣٦٤١).', '« Je n’ai vu personne sourire plus que le Messager d’Allah ﷺ » (at-Tirmidhi 3641).') },
                    { icon: 'child_friendly', title: t('Kind to children', 'رحيم بالأطفال', 'Doux avec les enfants'), text: t('He joked with a little boy whose pet bird had died: “O Abu ʿUmayr, what happened to the little bird?” (Bukhari 6203).', 'كان يمازح طفلًا مات طائره الصغير: «يَا أَبَا عُمَيْرٍ، مَا فَعَلَ النُّغَيْرُ؟» (البخاري ٦٢٠٣).', 'Il plaisantait avec un petit garçon dont l’oiseau était mort : « Ô Abou ʿOumayr, qu’est devenu le petit oiseau ? » (Boukhari 6203).') },
                    { icon: 'cottage', title: t('Helping at home', 'يساعد في البيت', 'Il aidait à la maison'), text: t('He served his family at home, until it was time to pray (Bukhari 676).', 'كان في خدمة أهله، فإذا حضرت الصلاة خرج إليها (البخاري ٦٧٦).', 'Il servait sa famille à la maison, jusqu’à l’heure de la prière (Boukhari 676).') },
                    { icon: 'back_hand', title: t('Gentle', 'لطيف', 'Doux'), text: t('He never hit anyone with his hand, not a woman nor a servant (Muslim 2328). His hand was softer than silk (Bukhari 3561).', 'ما ضرب بيده أحدًا قط، لا امرأة ولا خادمًا (مسلم ٢٣٢٨)، وكانت كفّه ألين من الحرير (البخاري ٣٥٦١).', 'Il ne frappa jamais personne de sa main, ni femme ni serviteur (Mouslim 2328). Sa main était plus douce que la soie (Boukhari 3561).') },
                    { icon: 'restaurant', title: t('Never complaining about food', 'لا يعيب طعامًا', 'Jamais de plainte sur la nourriture'), text: t('If he liked it he ate it, and if not he left it, without saying anything bad (Bukhari 3563).', 'إن اشتهاه أكله، وإن كرهه تركه، ولم يعبه (البخاري ٣٥٦٣).', 'S’il l’aimait, il le mangeait, sinon il le laissait, sans rien dire de mal (Boukhari 3563).') }
                ] },
                H('“The best of you are those with the best character.”',
                    '«إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا».',
                    '« Les meilleurs d’entre vous sont ceux qui ont le meilleur caractère. »',
                    t('Bukhari 6035', 'البخاري ٦٠٣٥', 'Boukhari 6035')),
                { check: { id: 'sirakids.today', items: [
                    { text: t('I smiled at someone', 'ابتسمت في وجه أحد', 'J’ai souri à quelqu’un') },
                    { text: t('I helped at home', 'ساعدت في البيت', 'J’ai aidé à la maison') },
                    { text: t('I ate without complaining', 'أكلت دون أن أعيب الطعام', 'J’ai mangé sans me plaindre') },
                    { text: t('I said «ﷺ» when I heard his name', 'قلت «صلى الله عليه وسلم» حين سمعت اسمه', 'J’ai dit «ﷺ» en entendant son nom') }
                ] } },
                { links: [
                    { href: '/qisas-al-anbiya/', icon: 'auto_stories', label: t('Stories of the prophets', 'قصص الأنبياء', 'Histoires des prophètes') },
                    { href: '/as-sira-an-nabawiyya/', icon: 'history_edu', label: t('The Sira for adults', 'السيرة النبوية للكبار', 'La Sira pour les adultes') }
                ] }
            ]
        }
    ]
};

makeGuideApp('sirakids', DOC, { ar: 'السيرة للأطفال', en: 'The Sira for children', fr: 'La Sira pour les enfants' }, { saveProgress });
