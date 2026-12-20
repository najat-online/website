import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Body and sport: the strong believer, the body's right, food and sleep in the Sunnah, sport and its manners
// (ʿawra, mixing, the prayer), women's sport, and training while fasting. Hadith numbers checked in /api/hadith;
// Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The body is a trust you will be asked about. Caring for it, keeping it strong, and enjoying lawful sport are part of the religion, not a distraction from it.',
        'الجسد أمانة تُسأل عنها، والعناية به وتقويته والرياضة المباحة من الدين لا شاغل عنه.',
        'Le corps est un dépôt dont on vous demandera compte. En prendre soin, le garder fort et profiter d’un sport licite font partie de la religion, non une distraction.'),
    sections: [
        {
            id: 'strong', icon: 'fitness_center', title: t('The strong believer', 'المؤمن القوي', 'Le croyant fort'),
            blocks: [
                H('“The strong believer is better and more beloved to Allah than the weak believer, and in both there is good. Be keen on what benefits you, seek help from Allah, and do not give up.”', '«الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ، احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ».', '« Le croyant fort est meilleur et plus aimé d’Allah que le croyant faible, et en chacun il y a du bien. Recherche ce qui t’est utile, demande l’aide d’Allah et ne baisse pas les bras. »',
                    t('Muslim 2664 (Abu Hurayra)', 'مسلم ٢٦٦٤ (أبو هريرة)', 'Mouslim 2664 (Abou Hourayra)')),
                H('To ʿAbd Allah ibn ʿAmr, who fasted every day and prayed all night: “Your body has a right over you, your eyes have a right over you, and your wife has a right over you.”', 'قال لعبد الله بن عمرو وكان يصوم النهار ويقوم الليل: «فَإِنَّ لِجَسَدِكَ عَلَيْكَ حَقًّا، وَإِنَّ لِعَيْنِكَ عَلَيْكَ حَقًّا، وَإِنَّ لِزَوْجِكَ عَلَيْكَ حَقًّا».', 'À ʿAbd Allah ibn ʿAmr, qui jeûnait chaque jour et priait toute la nuit : « Ton corps a un droit sur toi, tes yeux ont un droit sur toi, et ton épouse a un droit sur toi. »',
                    t('Bukhari 1975', 'البخاري ١٩٧٥', 'Boukhari 1975')),
                { p: t('Strength here is first strength of faith and will; a healthy body serves both. It lets you stand long in prayer, fast, make Hajj, serve your family and help others.',
                    'والقوة هنا قوة الإيمان والعزيمة أولًا، والجسد الصحيح يخدمهما: يعينك على طول القيام والصيام والحج وخدمة الأهل ونفع الناس.',
                    'La force ici est d’abord celle de la foi et de la volonté ; un corps sain sert les deux. Il permet de rester longtemps debout en prière, de jeûner, de faire le Hajj, de servir sa famille et d’aider les autres.') }
            ]
        },
        {
            id: 'food', icon: 'restaurant', title: t('Food and sleep', 'الطعام والنوم', 'La nourriture et le sommeil'),
            blocks: [
                H('“No human fills a vessel worse than his stomach. A few morsels that keep his back straight are enough for the son of Adam. If he must, then a third for his food, a third for his drink and a third for his breath.”', '«مَا مَلَأَ آدَمِيٌّ وِعَاءً شَرًّا مِنْ بَطْنٍ، بِحَسْبِ ابْنِ آدَمَ أُكُلَاتٌ يُقِمْنَ صُلْبَهُ، فَإِنْ كَانَ لَا مَحَالَةَ فَثُلُثٌ لِطَعَامِهِ وَثُلُثٌ لِشَرَابِهِ وَثُلُثٌ لِنَفَسِهِ».', '« Nul être humain ne remplit un récipient pire que son ventre. Quelques bouchées qui maintiennent son dos droit suffisent au fils d’Adam. S’il le faut, alors un tiers pour sa nourriture, un tiers pour sa boisson et un tiers pour son souffle. »',
                    t('Tirmidhi 2380 (al-Miqdam ibn Maʿdikarib)', 'الترمذي ٢٣٨٠ (المقدام بن معديكرب)', 'Tirmidhi 2380 (al-Miqdam ibn Maʿdikarib)')),
                { verse: [7, 31] },
                { list: [
                    t('“Eat and drink, and do not waste” (7:31): good food without excess.', '﴿وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا﴾ (الأعراف ٣١): طيبات بلا إسراف.', '« Mangez et buvez, et ne gaspillez pas » (7:31) : de bonnes choses sans excès.'),
                    t('Sleep early after ʿIsha, as the Prophet ﷺ disliked talking after it, and wake for Fajr: the body keeps the rhythm the prayer gives it.', 'نم مبكرًا بعد العشاء، فقد كان ﷺ يكره الحديث بعدها، واستيقظ للفجر، فالجسد يحفظ إيقاع الصلاة.', 'Dormez tôt après ʿIcha, le Prophète ﷺ n’aimant pas qu’on parle après, et levez-vous pour Fajr : le corps garde le rythme que lui donne la prière.'),
                    t('A short midday nap (qaylula) was the habit of the Companions.', 'وكانت القيلولة عادة الصحابة.', 'Une courte sieste de midi (qaylula) était l’habitude des Compagnons.'),
                    t('Smoking and what harms the body are forbidden by most contemporary scholars: “do not throw yourselves into destruction” (2:195).', 'والتدخين وما يضر الجسد حرّمه أكثر المعاصرين: ﴿وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ﴾ (البقرة ١٩٥).', 'Le tabac et ce qui nuit au corps sont interdits par la plupart des savants contemporains : « ne vous jetez pas de vos propres mains dans la perdition » (2:195).')
                ] }
            ]
        },
        {
            id: 'sport', icon: 'directions_run', title: t('Sport', 'الرياضة', 'Le sport'),
            blocks: [
                H('The Prophet ﷺ passed by people of Aslam practising archery and said: “Shoot, children of Ismaʿil, for your father was an archer. Shoot, and I am with the sons of so-and-so.”', 'مرّ النبي ﷺ على نفر من أسلم ينتضلون فقال: «ارْمُوا بَنِي إِسْمَاعِيلَ، فَإِنَّ أَبَاكُمْ كَانَ رَامِيًا، ارْمُوا وَأَنَا مَعَ بَنِي فُلَانٍ».', 'Le Prophète ﷺ passa près de gens d’Aslam qui s’exerçaient au tir et dit : « Tirez, enfants d’Ismaʿil, car votre père était archer. Tirez, et je suis avec les fils d’untel. »',
                    t('Bukhari 2899 (Salama ibn al-Akwaʿ)', 'البخاري ٢٨٩٩ (سلمة بن الأكوع)', 'Boukhari 2899 (Salama ibn al-Akwaʿ)')),
                H('ʿAʾisha raced the Prophet ﷺ and won; later, when she had put on weight, he raced her and won, and said: “This is for that one.”', 'سابقت عائشة النبي ﷺ فسبقته، ثم سابقها بعد ما حملت اللحم فسبقها، فقال: «هَذِهِ بِتِلْكَ السَّبْقَةِ».', 'ʿAïcha fit la course avec le Prophète ﷺ et gagna ; plus tard, quand elle eut pris du poids, il la battit et dit : « Celle-ci pour l’autre. »',
                    t('Abu Dawud 2578 (ʿAʾisha)', 'أبو داود ٢٥٧٨ (عائشة)', 'Abou Daoud 2578 (ʿAïcha)')),
                { list: [
                    t('Lawful sport is allowed and rewarded with a good intention: strength, health, joy with family.', 'الرياضة المباحة جائزة ومأجورة بالنية الصالحة: القوة والصحة والأنس بالأهل.', 'Le sport licite est permis et récompensé avec une bonne intention : la force, la santé, la joie en famille.'),
                    t('Cover the ʿawra: for men from the navel to the knee, so shorts above the knee are not worn.', 'استر العورة: من السرة إلى الركبة للرجل، فلا يلبس القصير فوق الركبة.', 'Couvrez la ʿawra : pour l’homme du nombril aux genoux, donc pas de short au-dessus du genou.'),
                    t('The prayer comes first: plan matches and training around it, not over it.', 'الصلاة أولًا: رتّب المباريات والتمارين حولها لا فوقها.', 'La prière d’abord : organisez matchs et entraînements autour d’elle, non par-dessus.'),
                    t('No gambling on results, no sports that aim to injure, no fanaticism that leads to hatred and insults.', 'لا رهان على النتائج، ولا رياضة غرضها الإيذاء، ولا تعصّب يورث البغضاء والسب.', 'Pas de paris sur les résultats, pas de sports visant à blesser, pas de fanatisme menant à la haine et aux insultes.')
                ] }
            ]
        },
        {
            id: 'women', icon: 'self_improvement', title: t('Women and sport', 'المرأة والرياضة', 'Les femmes et le sport'),
            blocks: [
                { list: [
                    t('Women have the same need and right to be strong and healthy; ʿAʾisha’s race is the evidence.', 'للمرأة الحاجة نفسها والحق في القوة والصحة، وسباق عائشة دليل.', 'Les femmes ont le même besoin et le même droit d’être fortes et en bonne santé ; la course d’ʿAïcha en est la preuve.'),
                    t('Women-only gyms, classes and hours, home training and walking keep her hijab and privacy.', 'والصالات والحصص والأوقات النسائية، والتمرين في البيت، والمشي، تحفظ حجابها وخصوصيتها.', 'Salles, cours et horaires réservés aux femmes, entraînement à la maison et marche préservent son hijab et son intimité.'),
                    t('Sportswear for women in public covers what the hijab covers and is not tight or see-through.', 'ولباس الرياضة أمام الأجانب يستر ما يستره الحجاب، غير ضيق ولا شفاف.', 'La tenue de sport en public couvre ce que couvre le hijab et n’est ni moulante ni transparente.'),
                    t('In pregnancy and after birth, follow a doctor’s advice.', 'وفي الحمل وبعد الولادة اتّبعي نصيحة الطبيبة.', 'Pendant la grossesse et après l’accouchement, suivez l’avis du médecin.')
                ] }
            ]
        },
        {
            id: 'fasting', icon: 'nightlight', title: t('Training while fasting', 'الرياضة في الصيام', 'S’entraîner en jeûnant'),
            blocks: [
                { list: [
                    t('Exercise does not break the fast, but intense training that makes you break it is not allowed for an obligatory fast.', 'الرياضة لا تفطّر، لكن التمرين الشديد الذي يُلجئ إلى الفطر لا يجوز في الصوم الواجب.', 'L’exercice ne rompt pas le jeûne, mais un entraînement intense qui obligerait à le rompre n’est pas permis pour un jeûne obligatoire.'),
                    t('Train lightly before iftar, or after it and after Tarawih.', 'تمرّن خفيفًا قبل الإفطار، أو بعده وبعد التراويح.', 'Entraînez-vous légèrement avant l’iftar, ou après et après les Tarawih.'),
                    t('Drink well between iftar and suhur, and eat the suhur: there is blessing in it.', 'أكثر من الماء بين الفطور والسحور، وتسحّر فإن في السحور بركة.', 'Buvez bien entre l’iftar et le souhour, et prenez le souhour : il y a en lui une bénédiction.'),
                    t('A professional athlete with a match in Ramadan should ask a scholar; travel and real need have their own rulings.', 'والرياضي المحترف الذي له مباراة في رمضان يسأل عالمًا، فللسفر والحاجة أحكامهما.', 'Un athlète professionnel ayant un match pendant le Ramadan doit demander à un savant ; le voyage et le besoin réel ont leurs règles.')
                ] },
                { links: [
                    { href: '/ramadan-was-siyam/', icon: 'nightlight', label: t('Fasting', 'الصيام', 'Le jeûne') },
                    { href: '/at-takhallus-min-al-idman/', icon: 'self_improvement', label: t('Breaking an addiction', 'التخلص من الإدمان', 'Se libérer d’une addiction') },
                    { href: '/ahkam-az-zina/', icon: 'checkroom', label: t('Adornment rulings', 'أحكام الزينة', 'Règles de la parure') }] }
            ]
        }
    ]
};

makeGuideApp('badan', DOC, { ar: 'الجسد والرياضة', en: 'Body and sport', fr: 'Le corps et le sport' }, { saveProgress });
