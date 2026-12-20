import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Nursing: two full years (2:233), the rights of the child, the mother and the father, milk kinship (who becomes
// mahram, five sucklings within two years), fasting and prayer while nursing, nursing while pregnant, weaning and a
// wet nurse. The agreed rulings, with the main differences noted. Hadith numbers checked in /api/hadith; Muslim is
// cited by its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“Mothers shall nurse their children two full years” (2:233). Nursing is food, closeness and a bond that Allah made into kinship. What the Quran and Sunnah say about it, for mothers, fathers and families.',
        '﴿وَالْوَالِدَاتُ يُرْضِعْنَ أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ﴾ (البقرة ٢٣٣). الرضاعة غذاء وقرب، وصلة جعلها الله قرابة. ما قاله القرآن والسنة فيها، للأمهات والآباء والأسر.',
        '« Les mères allaiteront leurs enfants deux années pleines » (2:233). L’allaitement est nourriture, proximité et un lien qu’Allah a fait parenté. Ce qu’en disent le Coran et la Sunna, pour les mères, les pères et les familles.'),
    sections: [
        {
            id: 'quran', icon: 'menu_book', title: t('In the Quran', 'في القرآن', 'Dans le Coran'),
            blocks: [
                { verse: [2, 233] },
                { verse: [31, 14] },
                { p: t('Two years is the full term, not an obligation: the parents may wean earlier by mutual consent and counsel, as the same verse says. Carrying and weaning together are “thirty months” (46:15).',
                    'الحولان تمام الرضاعة لا فرض لازم: فللوالدين أن يفطما قبلهما عن تراضٍ منهما وتشاور كما في الآية نفسها. والحمل والفصال معًا ﴿ثَلَاثُونَ شَهْرًا﴾ (الأحقاف ١٥).',
                    'Deux ans est le terme complet, non une obligation : les parents peuvent sevrer plus tôt d’un commun accord et après concertation, comme le dit le même verset. Grossesse et sevrage ensemble font « trente mois » (46:15).') },
                { verse: [28, 7] },
                { p: t('Allah told the mother of Musa to nurse him, then returned him to her breast through Pharaoh’s own house (28:12–13): nursing as a mercy He arranged.',
                    'أوحى الله إلى أم موسى أن أرضعيه، ثم ردّه إلى ثديها من بيت فرعون نفسه (القصص ١٢–١٣): رضاعة دبّرها الله رحمة.',
                    'Allah inspira à la mère de Moussa de l’allaiter, puis le ramena à son sein par la maison même de Pharaon (28:12–13) : un allaitement qu’Il arrangea par miséricorde.') }
            ]
        },
        {
            id: 'rights', icon: 'balance', title: t('Rights and duties', 'الحقوق والواجبات', 'Droits et devoirs'),
            blocks: [
                { list: [
                    t('The child: to be fed, by the mother or otherwise, until weaning.', 'للولد: أن يُغذّى، من أمه أو من غيرها، حتى الفطام.', 'L’enfant : être nourri, par sa mère ou autrement, jusqu’au sevrage.'),
                    t('The father: “upon the father is their provision and clothing, in kindness” (2:233), the nursing mother’s needs included.', 'على الأب: ﴿وَعَلَى الْمَوْلُودِ لَهُ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ﴾ (البقرة ٢٣٣)، ومنها حاجات المرضع.', 'Le père : « au père de les nourrir et de les vêtir convenablement » (2:233), besoins de la mère qui allaite compris.'),
                    t('Neither is to be harmed through the child: “No mother shall be harmed because of her child, nor a father because of his child” (2:233).', 'ولا يُضارّ أحدهما بالولد: ﴿لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا وَلَا مَوْلُودٌ لَهُ بِوَلَدِهِ﴾ (البقرة ٢٣٣).', 'Aucun ne doit être lésé à cause de l’enfant : « Nulle mère ne sera lésée à cause de son enfant, ni le père à cause du sien » (2:233).'),
                    t('After a divorce, a mother who nurses is paid for it: “if they nurse for you, give them their payment” (65:6).', 'وبعد الطلاق تُعطى المرضع أجرها: ﴿فَإِنْ أَرْضَعْنَ لَكُمْ فَآتُوهُنَّ أُجُورَهُنَّ﴾ (الطلاق ٦).', 'Après un divorce, la mère qui allaite est rémunérée : « si elles allaitent pour vous, donnez-leur leur salaire » (65:6).')
                ] },
                H('A woman said: “O Messenger of Allah, my womb was a vessel for this son of mine, my breast a drink for him and my lap a shelter, and his father has divorced me and wants to take him from me.” He said: “You have more right to him as long as you do not remarry.”',
                    'قالت امرأة: يا رسول الله، إن ابني هذا كان بطني له وعاء، وثديي له سقاء، وحجري له حواء، وإن أباه طلّقني وأراد أن ينتزعه مني. فقال: «أَنْتِ أَحَقُّ بِهِ مَا لَمْ تَنْكِحِي».',
                    'Une femme dit : « Ô Messager d’Allah, mon ventre fut un réceptacle pour mon fils, mon sein une boisson et mon giron un abri ; son père m’a répudiée et veut me le prendre. » Il dit : « Tu as plus de droit sur lui tant que tu ne te remaries pas. »',
                    t('Abu Dawud 2276 (ʿAbd Allah ibn ʿAmr)', 'أبو داود ٢٢٧٦ (عبد الله بن عمرو)', 'Abou Daoud 2276 (ʿAbd Allah ibn ʿAmr)'))
            ]
        },
        {
            id: 'kinship', icon: 'diversity_1', kids: false, title: t('Milk kinship', 'الرضاع المحرّم', 'La parenté de lait'),
            blocks: [
                H('“What is forbidden by lineage is forbidden by nursing.”', '«يَحْرُمُ مِنَ الرَّضَاعِ مَا يَحْرُمُ مِنَ النَّسَبِ».', '« Ce qui est interdit par la filiation l’est par l’allaitement. »',
                    t('Bukhari 2645 (Ibn ʿAbbas)', 'البخاري ٢٦٤٥ (ابن عباس)', 'Boukhari 2645 (Ibn ʿAbbas)')),
                { verse: [4, 23] },
                { steps: [
                    { title: t('Five sucklings', 'خمس رضعات', 'Cinq tétées'), text: t('ʿAʾisha said the ruling settled on five known sucklings (Muslim 1452): the view of al-Shafiʿi and Ahmad. Malik and Abu Hanifa count any suckling.', 'قالت عائشة إن الحكم استقر على خمس رضعات معلومات (مسلم ١٤٥٢)، وهو قول الشافعي وأحمد. وعند مالك وأبي حنيفة يحرّم قليله وكثيره.', 'ʿAïcha dit que la règle s’arrêta sur cinq tétées connues (Mouslim 1452) : l’avis d’ach-Chafiʿi et d’Ahmad. Malik et Abou Hanifa comptent toute tétée.') },
                    { title: t('Within two years', 'في الحولين', 'Dans les deux ans'), text: t('“Nursing is only what satisfies hunger” (Bukhari 5102), and it makes mahram only “before weaning” (Tirmidhi 1152): within the first two years.', '«إِنَّمَا الرَّضَاعَةُ مِنَ الْمَجَاعَةِ» (البخاري ٥١٠٢)، ولا يحرّم إلا ما كان «قَبْلَ الْفِطَامِ» (الترمذي ١١٥٢): في الحولين.', '« L’allaitement n’est que ce qui rassasie la faim » (Boukhari 5102), et il ne rend mahram qu’« avant le sevrage » (Tirmidhi 1152) : dans les deux premières années.') },
                    { title: t('Who becomes family', 'من يصير محرمًا', 'Qui devient famille'), text: t('The nursing woman becomes the child’s milk mother, her husband the milk father (Bukhari 5099), and their children and siblings the child’s milk brothers, sisters, aunts and uncles.', 'تصير المرضع أمه من الرضاعة، وزوجها أباه (البخاري ٥٠٩٩)، وأولادهما وإخوتهما إخوته وأخواته وأعمامه وأخواله من الرضاعة.', 'La nourrice devient la mère de lait de l’enfant, son mari le père de lait (Boukhari 5099), et leurs enfants et frères et sœurs les frères, sœurs, oncles et tantes de lait de l’enfant.') },
                    { title: t('Only the child', 'الرضيع وحده', 'L’enfant seul'), text: t('The kinship reaches the nursed child and his descendants, not his own parents or birth brothers and sisters.', 'تنتشر الحرمة إلى الرضيع وذريته، لا إلى والديه ولا إخوته من النسب.', 'La parenté touche l’enfant allaité et ses descendants, non ses propres parents ni ses frères et sœurs de sang.') }
                ] },
                { tip: t('Write down who nursed a child, how often and when: years later it decides who may marry whom. Pooled milk banks, where donors are unknown, were judged not allowed by the Islamic Fiqh Academy for this reason.',
                    'دوّنوا من أرضعت الطفل وكم مرة ومتى، فقد يتوقف عليه بعد سنين من يحلّ له الزواج. ولهذا منع مجمع الفقه الإسلامي بنوك الحليب التي يُجمع فيها لبن نساء مجهولات.',
                    'Notez qui a allaité un enfant, combien de fois et quand : des années plus tard, cela décide qui peut épouser qui. Pour cette raison, l’Académie islamique du fiqh n’a pas permis les banques de lait mélangé de donneuses inconnues.'), icon: 'edit_note' }
            ]
        },
        {
            id: 'worship', icon: 'mosque', title: t('Prayer and fasting', 'الصلاة والصيام', 'Prière et jeûne'),
            blocks: [
                H('“Allah has lifted from the traveller half the prayer, and from the traveller, the pregnant and the nursing woman the fast.”', '«إِنَّ اللَّهَ وَضَعَ عَنِ الْمُسَافِرِ شَطْرَ الصَّلَاةِ، وَعَنِ الْمُسَافِرِ وَالْحَامِلِ وَالْمُرْضِعِ الصَّوْمَ».', '« Allah a dispensé le voyageur de la moitié de la prière, et le voyageur, la femme enceinte et celle qui allaite du jeûne. »',
                    t('Ibn Majah 1667 (Anas ibn Malik al-Kaʿbi)', 'ابن ماجه ١٦٦٧ (أنس بن مالك الكعبي)', 'Ibn Maja 1667 (Anas ibn Malik al-Kaʿbi)')),
                { list: [
                    t('If fasting lessens the milk or tires her, she breaks the fast and makes it up later; schools differ on adding fidya.', 'إن أنقص الصيام اللبن أو أجهدها أفطرت وقضت بعد، واختلفت المذاهب في الفدية مع القضاء.', 'Si le jeûne diminue le lait ou l’épuise, elle le rompt et rattrape plus tard ; les écoles divergent sur l’ajout de la fidya.'),
                    t('Nursing does not break wudu, and her milk is pure.', 'الإرضاع لا ينقض الوضوء، ولبنها طاهر.', 'Allaiter n’annule pas les ablutions, et son lait est pur.'),
                    t('A baby’s spit-up of plain milk and its saliva are pure; a nursing boy’s urine is sprinkled, a girl’s washed (Abu Dawud 377).', 'وما يخرج من الرضيع من لبن غير متغيّر وريقه طاهر، وبول الغلام الرضيع يُنضح وبول الجارية يُغسل (أبو داود ٣٧٧).', 'Le lait rendu inchangé et la salive du bébé sont purs ; l’urine du garçon allaité s’asperge, celle de la fille se lave (Abou Daoud 377).'),
                    t('She may nurse during the prayer’s time and then pray; the baby on her lap does not stop her prayer.', 'ولها أن ترضع في وقت الصلاة ثم تصلي، وحمل الرضيع لا يمنع الصلاة.', 'Elle peut allaiter pendant le temps de la prière puis prier ; porter le bébé n’empêche pas la prière.')
                ] },
                { links: [
                    { href: '/hasibat-al-fidya/', icon: 'calculate', label: t('Fidya calculator', 'حاسبة الفدية', 'Calculateur de fidya') },
                    { href: '/mutabaat-as-siyam/#qada', icon: 'restore', label: t('Fasting tracker', 'متابعة الصيام', 'Suivi du jeûne') }] }
            ]
        },
        {
            id: 'pregnant', icon: 'pregnant_woman', kids: false, title: t('Nursing and a new pregnancy', 'الرضاعة والحمل', 'Allaitement et nouvelle grossesse'),
            blocks: [
                H('“I intended to forbid the ghila, until I recalled that the Romans and Persians do it and it does not harm their children.”', '«لَقَدْ هَمَمْتُ أَنْ أَنْهَى عَنِ الْغِيلَةِ، حَتَّى ذَكَرْتُ أَنَّ الرُّومَ وَفَارِسَ يَصْنَعُونَ ذَلِكَ، فَلَا يَضُرُّ أَوْلَادَهُمْ».', '« J’avais songé à interdire la ghila, jusqu’à ce que je me rappelle que les Romains et les Perses la pratiquent sans nuire à leurs enfants. »',
                    t('Muslim 1442 (Judhama bint Wahb)', 'مسلم ١٤٤٢ (جدامة بنت وهب)', 'Mouslim 1442 (Joudhama bint Wahb)')),
                { p: t('The ghila is intimacy with a wife who is nursing, which may lead to a pregnancy while she nurses. The Prophet ﷺ did not forbid it. Spacing children for the mother’s and child’s health is allowed by agreement of the couple; ask the doctor whether to continue nursing during a new pregnancy.',
                    'الغيلة أن يجامع الرجل امرأته وهي ترضع، فقد تحمل وهي مرضع، ولم ينهَ عنها النبي ﷺ. والمباعدة بين الأولاد لصحة الأم والولد جائزة باتفاق الزوجين، ويُسأل الطبيب عن الاستمرار في الإرضاع مع الحمل.',
                    'La ghila, ce sont les rapports avec une épouse qui allaite, qui peuvent mener à une grossesse pendant l’allaitement. Le Prophète ﷺ ne l’a pas interdite. Espacer les naissances pour la santé de la mère et de l’enfant est permis avec l’accord du couple ; demandez au médecin s’il faut continuer d’allaiter pendant une nouvelle grossesse.') }
            ]
        },
        {
            id: 'practice', icon: 'self_improvement', title: t('In practice', 'عمليًّا', 'En pratique'),
            blocks: [
                { list: [
                    t('Intend it for Allah: feeding a child is charity and its tiredness is rewarded.', 'انوِ بها وجه الله، فإطعام الولد صدقة وتعبه مأجور.', 'Ayez l’intention pour Allah : nourrir l’enfant est une aumône et sa fatigue est récompensée.'),
                    t('Use the hours of nursing for dhikr, istighfar and duʿa for the child.', 'اغتنمي ساعات الإرضاع في الذكر والاستغفار والدعاء للولد.', 'Profitez des heures d’allaitement pour le dhikr, l’istighfar et l’invocation pour l’enfant.'),
                    t('If she cannot nurse, formula or a wet nurse is allowed: “if you wish to have your children nursed by another, there is no blame on you” (2:233). It is no failure.', 'إن لم تستطع الإرضاع فالحليب الصناعي أو المرضع جائز: ﴿وَإِنْ أَرَدْتُمْ أَنْ تَسْتَرْضِعُوا أَوْلَادَكُمْ فَلَا جُنَاحَ عَلَيْكُمْ﴾ (البقرة ٢٣٣)، وليس ذلك تقصيرًا.', 'Si elle ne peut allaiter, le lait infantile ou une nourrice est permis : « si vous voulez faire allaiter vos enfants par une autre, nul blâme sur vous » (2:233). Ce n’est pas un échec.'),
                    t('Nurse modestly in front of others, covering what should be covered.', 'أرضعي أمام الناس بستر، وغطّي ما يجب ستره.', 'Allaitez pudiquement devant les autres, en couvrant ce qui doit l’être.'),
                    t('Weaning is decided by both parents together, “by mutual consent and counsel” (2:233).', 'والفطام قرار الوالدين معًا ﴿عَنْ تَرَاضٍ مِنْهُمَا وَتَشَاوُرٍ﴾ (البقرة ٢٣٣).', 'Le sevrage se décide à deux, « d’un commun accord et après concertation » (2:233).')
                ] },
                { qa: [
                    { q: t('If a husband tastes his wife’s milk, is she forbidden to him?', 'إن رضع الزوج من لبن زوجته هل تحرم عليه؟', 'Si le mari goûte le lait de sa femme, lui devient-elle interdite ?'), a: t('No. Nursing makes mahram only within the first two years of life (Tirmidhi 1152).', 'لا، فالرضاع لا يحرّم إلا في الحولين (الترمذي ١١٥٢).', 'Non. L’allaitement ne rend mahram que dans les deux premières années de vie (Tirmidhi 1152).') },
                    { q: t('Is the milk mother mahram for the boy when he grows up?', 'هل المرضع محرم للولد إذا كبر؟', 'La mère de lait est-elle mahram pour le garçon devenu grand ?'), a: t('Yes: he may see her as he sees his mother, travel with her and be alone with her; but he does not inherit from her.', 'نعم، يرى منها ما يرى من أمه، ويسافر معها ويخلو بها، لكنه لا يرثها.', 'Oui : il peut la voir comme sa mère, voyager et être seul avec elle ; mais il n’hérite pas d’elle.') },
                    { q: t('A doubt: was it five times or fewer?', 'شكّ: هل كانت خمسًا أو أقل؟', 'Un doute : était-ce cinq fois ou moins ?'), a: t('With doubt, the kinship is not established for those who require five; but it is safer not to marry within that family, and ask a scholar.', 'مع الشك لا يثبت التحريم عند من يشترط الخمس، والأحوط ترك الزواج في تلك الأسرة، ويُسأل عالم.', 'En cas de doute, la parenté n’est pas établie pour ceux qui exigent cinq ; mais il est plus prudent de ne pas se marier dans cette famille, et de demander à un savant.') }
                ] },
                { links: [
                    { href: '/al-haml/', icon: 'pregnant_woman', label: t('Pregnancy', 'الحمل', 'La grossesse') },
                    { href: '/al-mawlud/', icon: 'child_friendly', label: t('The newborn', 'المولود', 'Le nouveau-né') },
                    { href: '/tarbiyat-al-abna/', icon: 'family_restroom', label: t('Raising children', 'تربية الأبناء', 'Élever ses enfants') }] }
            ]
        }
    ]
};

makeGuideApp('radaa', DOC, { ar: 'الرضاعة', en: 'Nursing', fr: 'L’allaitement' }, { saveProgress });
