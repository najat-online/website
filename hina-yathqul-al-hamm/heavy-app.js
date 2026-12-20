import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// When it is too heavy: depression and anxiety are not weak faith; the prophets' sorrow; treatment with duʿa;
// small daily steps; helping a friend; and, first of all, an urgent-help box. Crisis numbers are limited to ones
// that are national and well established (112, 911, 999, US 988, UK/IE Samaritans 116 123, France 3114) plus the
// findahelpline.com directory. Hadith numbers checked in /api/hadith; Muslim is cited by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('If your heart is so heavy that nothing helps, you are not alone, you are not a bad Muslim, and this is not the end of your story. Read the first part now if you are in danger.',
        'إن ثقل قلبك حتى لم يعد شيء ينفع، فلست وحدك، ولست مسلمًا سيئًا، وليست هذه نهاية قصتك. اقرأ الجزء الأول الآن إن كنت في خطر.',
        'Si votre cœur est si lourd que plus rien n’aide, vous n’êtes pas seul, vous n’êtes pas un mauvais musulman, et ce n’est pas la fin de votre histoire. Lisez la première partie maintenant si vous êtes en danger.'),
    sections: [
        {
            id: 'now', icon: 'emergency', title: t('If you are in danger now', 'إن كنت في خطر الآن', 'Si vous êtes en danger maintenant'),
            blocks: [
                { tip: t('If you are thinking of ending your life, or have a plan, call your emergency number now, or go to the nearest emergency department, or tell someone near you right now. Your life is precious to Allah: “do not kill yourselves; Allah is ever Merciful to you” (4:29).',
                    'إن كنت تفكر في إنهاء حياتك أو لديك خطة، فاتصل برقم الطوارئ الآن، أو اذهب إلى أقرب قسم طوارئ، أو أخبر شخصًا قريبًا منك الآن. حياتك غالية عند الله: ﴿وَلَا تَقْتُلُوا أَنْفُسَكُمْ إِنَّ اللَّهَ كَانَ بِكُمْ رَحِيمًا﴾ (النساء ٢٩).',
                    'Si vous pensez à mettre fin à vos jours, ou avez un plan, appelez maintenant le numéro d’urgence, ou allez aux urgences les plus proches, ou dites-le tout de suite à quelqu’un près de vous. Votre vie est précieuse pour Allah : « ne vous tuez pas vous-mêmes ; Allah est Miséricordieux envers vous » (4:29).'), icon: 'call' },
                { list: [
                    t('Emergency: 112 (Europe and many countries), 911 (North America), 999 (UK and some Gulf countries).', 'الطوارئ: ١١٢ (أوروبا وبلدان كثيرة)، ٩١١ (أمريكا الشمالية)، ٩٩٩ (بريطانيا وبعض دول الخليج).', 'Urgences : 112 (Europe et nombreux pays), 911 (Amérique du Nord), 999 (Royaume-Uni et certains pays du Golfe).'),
                    t('United States: call or text 988. United Kingdom and Ireland: Samaritans 116 123. France: 3114.', 'الولايات المتحدة: اتصل أو راسل ٩٨٨. بريطانيا وأيرلندا: السامريون ١١٦ ١٢٣. فرنسا: ٣١١٤.', 'États-Unis : appelez ou écrivez au 988. Royaume-Uni et Irlande : Samaritans 116 123. France : 3114.'),
                    t('Other countries: findahelpline.com lists free, confidential lines by country.', 'بقية البلدان: موقع findahelpline.com يجمع الخطوط المجانية السرية لكل بلد.', 'Autres pays : findahelpline.com recense les lignes gratuites et confidentielles par pays.')
                ] },
                H('“None of you should wish for death because of a harm that has befallen him. If he must, let him say: O Allah, keep me alive as long as life is better for me, and take me when death is better for me.”', '«لَا يَتَمَنَّيَنَّ أَحَدُكُمُ الْمَوْتَ مِنْ ضُرٍّ أَصَابَهُ، فَإِنْ كَانَ لَا بُدَّ فَاعِلًا فَلْيَقُلْ: اللَّهُمَّ أَحْيِنِي مَا كَانَتِ الْحَيَاةُ خَيْرًا لِي، وَتَوَفَّنِي إِذَا كَانَتِ الْوَفَاةُ خَيْرًا لِي».', '« Que nul d’entre vous ne souhaite la mort à cause d’un mal qui l’a atteint. S’il le faut, qu’il dise : Ô Allah, fais-moi vivre tant que la vie est meilleure pour moi, et rappelle-moi quand la mort est meilleure pour moi. »',
                    t('Bukhari 5671 (Anas)', 'البخاري ٥٦٧١ (أنس)', 'Boukhari 5671 (Anas)'))
            ]
        },
        {
            id: 'faith', icon: 'favorite', title: t('It is not weak faith', 'ليس ضعف إيمان', 'Ce n’est pas une foi faible'),
            blocks: [
                { verse: [12, 84, 86] },
                H('When his son Ibrahim was dying, the Prophet ﷺ wept and said: “The eye weeps and the heart grieves, and we say only what pleases our Lord.”', 'لما كان ابنه إبراهيم يجود بنفسه بكى النبي ﷺ وقال: «إِنَّ الْعَيْنَ تَدْمَعُ، وَالْقَلْبَ يَحْزَنُ، وَلَا نَقُولُ إِلَّا مَا يَرْضَى رَبُّنَا».', 'Quand son fils Ibrahim agonisait, le Prophète ﷺ pleura et dit : « L’œil pleure et le cœur s’attriste, et nous ne disons que ce qui plaît à notre Seigneur. »',
                    t('Bukhari 1303 (Anas)', 'البخاري ١٣٠٣ (أنس)', 'Boukhari 1303 (Anas)')),
                { list: [
                    t('Yaʿqub’s eyes turned white from grief (12:84) and he was a prophet. Maryam said “I wish I had died before this” (19:23). Sorrow is human.', 'ابيضّت عينا يعقوب من الحزن (يوسف ٨٤) وهو نبي، وقالت مريم ﴿يَا لَيْتَنِي مِتُّ قَبْلَ هَذَا﴾ (مريم ٢٣). الحزن بشري.', 'Les yeux de Yaʿqoub blanchirent de chagrin (12:84), et il était prophète. Maryam dit « J’aurais voulu mourir avant cela » (19:23). La tristesse est humaine.'),
                    t('Depression and anxiety are illnesses of the mind and body, like diabetes is of the body. Telling someone “just pray more” is not enough.', 'الاكتئاب والقلق أمراض للنفس والجسد كما السكري مرض للجسد، وقول «صلِّ أكثر فقط» لا يكفي.', 'La dépression et l’anxiété sont des maladies de l’esprit et du corps, comme le diabète l’est du corps. Dire « prie juste davantage » ne suffit pas.'),
                    t('Patience is rewarded even when it feels like nothing: “amazing is the affair of the believer: all of it is good for him” (Muslim 2999).', 'والصبر مأجور ولو لم تشعر به: «عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ» (مسلم ٢٩٩٩).', 'La patience est récompensée même quand on ne la sent pas : « étonnante est l’affaire du croyant : tout est bien pour lui » (Mouslim 2999).')
                ] }
            ]
        },
        {
            id: 'treat', icon: 'medical_services', title: t('Treatment and duʿa', 'العلاج والدعاء', 'Le traitement et l’invocation'),
            blocks: [
                H('“For every disease there is a cure, and when the cure reaches the disease, it is healed by Allah’s permission.”', '«لِكُلِّ دَاءٍ دَوَاءٌ، فَإِذَا أُصِيبَ دَوَاءُ الدَّاءِ بَرَأَ بِإِذْنِ اللَّهِ».', '« Pour chaque maladie il y a un remède ; quand le remède atteint la maladie, elle guérit avec la permission d’Allah. »',
                    t('Muslim 2204 (Jabir)', 'مسلم ٢٢٠٤ (جابر)', 'Mouslim 2204 (Jabir)')),
                { list: [
                    t('See a doctor: therapy and, where needed, medicine are taking the means Allah created.', 'راجع طبيبًا: العلاج النفسي والدواء عند الحاجة أخذ بالأسباب التي خلقها الله.', 'Voyez un médecin : la thérapie et, si besoin, les médicaments sont des moyens créés par Allah.'),
                    t('Many countries have Muslim therapists who understand your faith; your doctor can also refer you.', 'وفي بلدان كثيرة معالجون مسلمون يفهمون دينك، ويمكن لطبيبك أن يحيلك.', 'Beaucoup de pays ont des thérapeutes musulmans qui comprennent votre foi ; votre médecin peut aussi vous orienter.'),
                    t('Medicine for depression or anxiety is allowed, and taking it is not a lack of trust in Allah.', 'وأدوية الاكتئاب والقلق جائزة، وأخذها لا ينافي التوكل.', 'Les médicaments contre la dépression ou l’anxiété sont permis, et les prendre n’est pas un manque de confiance en Allah.')
                ] },
                H('In distress the Prophet ﷺ would say: “There is no god but Allah, the Mighty, the Forbearing; there is no god but Allah, Lord of the mighty Throne; there is no god but Allah, Lord of the heavens, Lord of the earth and Lord of the noble Throne.”', 'كان ﷺ يقول عند الكرب: «لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ».', 'Dans la détresse le Prophète ﷺ disait : « Il n’y a de dieu qu’Allah, le Majestueux, le Longanime ; il n’y a de dieu qu’Allah, Seigneur du Trône immense ; il n’y a de dieu qu’Allah, Seigneur des cieux, Seigneur de la terre et Seigneur du noble Trône. »',
                    t('Bukhari 6346 (Ibn ʿAbbas)', 'البخاري ٦٣٤٦ (ابن عباس)', 'Boukhari 6346 (Ibn ʿAbbas)')),
                H('“O Allah, I seek refuge in You from worry and grief, from weakness and laziness, from cowardice and miserliness, from the burden of debt and from being overpowered by men.”', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ».', '« Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l’impuissance et la paresse, la lâcheté et l’avarice, le poids de la dette et la domination des hommes. »',
                    t('Bukhari 6369 (Anas)', 'البخاري ٦٣٦٩ (أنس)', 'Boukhari 6369 (Anas)'))
            ]
        },
        {
            id: 'small', icon: 'wb_sunny', title: t('Small steps', 'خطوات صغيرة', 'De petits pas'),
            blocks: [
                H('“The most beloved deeds to Allah are the most constant, even if small.”', '«وَأَنَّ أَحَبَّ الْأَعْمَالِ أَدْوَمُهَا إِلَى اللَّهِ وَإِنْ قَلَّ».', '« Les œuvres les plus aimées d’Allah sont les plus régulières, même si elles sont petites. »',
                    t('Bukhari 6464 (ʿAʾisha)', 'البخاري ٦٤٦٤ (عائشة)', 'Boukhari 6464 (ʿAïcha)')),
                { check: { id: 'heavy.day', items: [
                    { text: t('I prayed, even sitting, even late', 'صليت ولو جالسًا ولو متأخرًا', 'J’ai prié, même assis, même en retard') },
                    { text: t('I ate something and drank water', 'أكلت شيئًا وشربت ماء', 'J’ai mangé quelque chose et bu de l’eau') },
                    { text: t('I went outside for a few minutes', 'خرجت بضع دقائق', 'Je suis sorti quelques minutes') },
                    { text: t('I spoke to one person', 'كلّمت شخصًا واحدًا', 'J’ai parlé à une personne') },
                    { text: t('I listened to or read a little Quran', 'سمعت أو قرأت شيئًا من القرآن', 'J’ai écouté ou lu un peu de Coran') },
                    { text: t('I went to bed at a reasonable time', 'نمت في وقت معقول', 'Je me suis couché à une heure raisonnable') }
                ] } },
                { verse: [94, 5, 6] }
            ]
        },
        {
            id: 'friend', icon: 'diversity_3', title: t('Helping someone', 'إن كان غيرك', 'Aider quelqu’un'),
            blocks: [
                { list: [
                    t('Listen more than you advise. Do not say “others have it worse” or “you just need more iman.”', 'استمع أكثر مما تنصح، ولا تقل «غيرك أسوأ حالًا» أو «ينقصك الإيمان».', 'Écoutez plus que vous ne conseillez. Ne dites pas « d’autres vont plus mal » ou « il te manque de la foi ».'),
                    t('Ask directly if they are thinking of ending their life: asking does not put the idea in their head, and it can save them.', 'اسأله صراحة إن كان يفكر في إنهاء حياته، فالسؤال لا يزرع الفكرة، وقد ينقذه.', 'Demandez directement s’il pense à mettre fin à ses jours : demander ne lui met pas l’idée en tête, et peut le sauver.'),
                    t('If the answer is yes, do not leave them alone, and help them call a line or go to emergency.', 'وإن كان الجواب نعم فلا تتركه وحده، وأعنه على الاتصال أو الذهاب إلى الطوارئ.', 'Si la réponse est oui, ne le laissez pas seul, et aidez-le à appeler une ligne ou à aller aux urgences.'),
                    t('Keep visiting and messaging; small, steady kindness matters most.', 'داوم على الزيارة والسؤال، فاللطف الصغير الدائم أعظم أثرًا.', 'Continuez à rendre visite et à écrire ; une gentillesse petite et constante compte le plus.')
                ] },
                { links: [
                    { href: '/qalaq-ar-rizq/', icon: 'self_improvement', label: t('Worry about provision', 'قلق الرزق', 'L’inquiétude pour la subsistance') },
                    { href: '/at-takhallus-min-al-idman/', icon: 'self_improvement', label: t('Breaking an addiction', 'التخلص من الإدمان', 'Se libérer d’une addiction') },
                    { href: '/al-marid/', icon: 'medical_services', label: t('The sick', 'المريض', 'Le malade') }] }
            ]
        }
    ]
};

makeGuideApp('heavy', DOC, { ar: 'حين يثقل الهم', en: 'When it is too heavy', fr: 'Quand c’est trop lourd' }, { saveProgress });
