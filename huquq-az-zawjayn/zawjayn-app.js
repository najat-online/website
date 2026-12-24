import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The rights of the spouses: the foundation of affection and mercy, the duties and rights of each at a glance,
// rights shared by both, the wife's rights (the husband's duties), the husband's rights (the wife's duties), and the Prophet ﷺ at home. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Marriage is built on “affection and mercy” (30:21), and on rights each spouse owes the other. Whoever gives what he owes before asking for what he is owed builds a calm home.',
        'يقوم الزواج على «مَوَدَّةً وَرَحْمَةً» (الروم: ٢١)، وعلى حقوق لكل من الزوجين على الآخر. ومن أدّى ما عليه قبل أن يطلب ما له بنى بيتًا هادئًا.',
        'Le mariage repose sur « l’affection et la miséricorde » (30:21), et sur des droits que chaque époux doit à l’autre. Qui donne ce qu’il doit avant de réclamer ce qui lui est dû bâtit un foyer paisible.'),
    sections: [
        {
            id: 'base', icon: 'favorite', title: t('Affection and mercy', 'مودة ورحمة', 'Affection et miséricorde'),
            blocks: [
                { verse: [30, 21, 21] },
                { verse: [2, 228, 228] },
                H('“The best of you are the best to their families, and I am the best of you to my family.”',
                    '«خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي».',
                    '« Les meilleurs d’entre vous sont les meilleurs envers leur famille, et je suis le meilleur d’entre vous envers ma famille. »',
                    t('al-Tirmidhi 3895, graded sahih', 'الترمذي ٣٨٩٥، وصححه', 'at-Tirmidhi 3895, jugé authentique'))
            ]
        },
        {
            id: 'glance', icon: 'join_full', title: t('Duties and rights at a glance', 'الواجبات والحقوق في لمحة', 'Devoirs et droits en un coup d’œil'),
            blocks: [
                { p: t('What one spouse must do is what the other has a right to: the husband’s duties are the wife’s rights, and the wife’s duties are the husband’s rights. Each should look first at his own duties.', 'ما يجب على أحد الزوجين هو حق للآخر: فواجبات الزوج حقوق الزوجة، وواجبات الزوجة حقوق الزوج. وليبدأ كلٌّ بالنظر في واجباته هو.', 'Ce que l’un des époux doit faire est ce à quoi l’autre a droit : les devoirs du mari sont les droits de l’épouse, et les devoirs de l’épouse sont les droits du mari. Que chacun regarde d’abord ses propres devoirs.') },
                { cards: [
                    { icon: 'man', title: t('The husband’s duties (her rights)', 'واجبات الزوج (حقوق الزوجة)', 'Les devoirs du mari (ses droits à elle)'), text: t('Her dowry; housing, food, clothing and care by his means; kindness and good words; protecting her and her honour; teaching her or letting her learn her religion; intimacy and chastity; fairness between wives; never striking the face or insulting; keeping her secrets.', 'المهر، والسكن والطعام والكسوة والعلاج بحسب سعته، والمعاشرة بالمعروف والكلمة الطيبة، وحمايتها وصون عرضها، وتعليمها دينها أو تمكينها من تعلّمه، والإعفاف، والعدل بين الزوجات، وألا يضرب الوجه ولا يقبّح، وحفظ سرها.', 'Sa dot ; le logement, la nourriture, les habits et les soins selon ses moyens ; la bonté et les bonnes paroles ; la protéger, elle et son honneur ; lui enseigner sa religion ou la laisser l’apprendre ; l’intimité et la chasteté ; l’équité entre épouses ; ne jamais frapper le visage ni insulter ; garder ses secrets.') },
                    { icon: 'woman', title: t('The wife’s duties (his rights)', 'واجبات الزوجة (حقوق الزوج)', 'Les devoirs de l’épouse (ses droits à lui)'), text: t('Obedience in what is good, never in sin; responding to him in intimacy without excuse; guarding herself, his home, his wealth and his children in his absence; not letting in whom he dislikes, nor fasting voluntarily without his leave when he is present; not going out against his will; gratitude, not denying his good.', 'الطاعة في المعروف لا في المعصية، وإجابته إلى الفراش بلا عذر، وحفظ نفسها وبيته وماله وولده في غيبته، وألا تُدخل من يكره ولا تصوم تطوعًا وهو شاهد إلا بإذنه، وألا تخرج على كره منه، والشكر وعدم كفران العشير.', 'L’obéissance dans le bien, jamais dans le péché ; répondre à son intimité sans excuse ; se préserver et préserver sa maison, ses biens et ses enfants en son absence ; ne pas faire entrer qui il n’aime pas, ni jeûner volontairement sans sa permission quand il est là ; ne pas sortir contre son gré ; la gratitude, sans nier ses bienfaits.') },
                    { icon: 'handshake', title: t('Owed by both to both', 'على كلٍّ منهما للآخر', 'Dus par chacun à l’autre'), text: t('Living together in kindness, keeping the secrets of the home, chastity for each other, patience with faults, beautifying oneself for the other, consultation, and inheritance.', 'المعاشرة بالمعروف، وحفظ أسرار البيت، والإعفاف المتبادل، والصبر على العيوب، والتزيّن كلٌّ للآخر، والتشاور، والتوارث.', 'La vie commune dans la bonté, garder les secrets du foyer, la chasteté l’un pour l’autre, la patience envers les défauts, se faire beau pour l’autre, la concertation, et l’héritage.') }
                ] },
                { p: t('Ibn ʿAbbas said: “I love to adorn myself for my wife as I love her to adorn herself for me,” explaining “and they have rights like their duties, according to what is good” (2:228; in at-Tabari’s tafsir).', 'قال ابن عباس: «إني لأحب أن أتزيّن للمرأة كما أحب أن تتزيّن لي»، في تفسير ﴿وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ﴾ (البقرة ٢٢٨، تفسير الطبري).', 'Ibn ʿAbbas dit : « J’aime me faire beau pour ma femme comme j’aime qu’elle se fasse belle pour moi », en expliquant « elles ont des droits équivalents à leurs devoirs, selon le convenable » (2:228 ; dans le tafsir d’at-Tabari).') }
            ]
        },
        {
            id: 'shared', icon: 'handshake', title: t('Rights of both', 'حقوق مشتركة', 'Les droits des deux'),
            blocks: [
                { list: [
                    t('Living together in kindness: “and live with them in kindness” (4:19).', 'المعاشرة بالمعروف: «وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ» (النساء: ١٩).', 'Vivre ensemble avec bonté : « et vivez avec elles selon le convenable » (4:19).'),
                    t('Keeping the secrets of the home: among the worst people with Allah is the man who goes to his wife and she to him, then he spreads her secret (Muslim 1437).', 'حفظ أسرار البيت: إن من أشرّ الناس عند الله منزلة الرجل يفضي إلى امرأته وتفضي إليه ثم ينشر سرّها (مسلم ١٤٣٧).', 'Garder les secrets du foyer : parmi les pires auprès d’Allah, l’homme qui s’unit à sa femme et elle à lui, puis divulgue son secret (Mouslim 1437).'),
                    t('Intimacy, chastity and inheritance between them.', 'الاستمتاع والإعفاف، والتوارث.', 'L’intimité, la chasteté et l’héritage entre eux.'),
                    t('Patience with each other’s faults: the woman was created from a rib; if you try to straighten it you break it, so enjoy her as she is (Muslim 1468).', 'الصبر على العيوب: خُلقت المرأة من ضلع، إن ذهبت تقيمه كسرته، فاستمتع بها على ما فيها (مسلم ١٤٦٨).', 'La patience envers les défauts : la femme a été créée d’une côte ; si tu veux la redresser, tu la brises, alors profite d’elle telle qu’elle est (Mouslim 1468).')
                ] }
            ]
        },
        {
            id: 'wife', icon: 'woman', title: t('The wife’s rights: the husband’s duties', 'حقوق الزوجة: واجبات الزوج', 'Les droits de l’épouse : les devoirs du mari'),
            blocks: [
                H('Asked about the right of a wife over her husband, he said: “That you feed her when you eat, clothe her when you clothe yourself, do not strike the face, do not say: May Allah make you ugly, and do not desert her except in the house.”',
                    'سُئل ﷺ: ما حق زوجة أحدنا عليه؟ قال: «أَنْ تُطْعِمَهَا إِذَا طَعِمْتَ، وَتَكْسُوَهَا إِذَا اكْتَسَيْتَ، وَلَا تَضْرِبِ الْوَجْهَ، وَلَا تُقَبِّحْ، وَلَا تَهْجُرْ إِلَّا فِي الْبَيْتِ».',
                    'Interrogé sur le droit de l’épouse sur son mari, il dit : « Que tu la nourrisses quand tu manges, que tu la vêtes quand tu te vêts, que tu ne frappes pas le visage, que tu ne l’injuries pas, et que tu ne la délaisses qu’à la maison. »',
                    t('Abu Dawud 2142, graded hasan sahih by al-Albani', 'أبو داود ٢١٤٢، وقال الألباني: حسن صحيح', 'Abou Daoud 2142, jugé hasan sahih par al-Albani')),
                { list: [
                    t('Her dowry, given willingly (4:4).', 'مهرها، عن طيب نفس (النساء: ٤).', 'Sa dot, donnée de bon cœur (4:4).'),
                    t('Spending on her and the children, according to his means: the dinar spent on your family has the greatest reward (Muslim 995).', 'النفقة عليها وعلى الأولاد بحسب سعته، والدينار الذي تنفقه على أهلك أعظمها أجرًا (مسلم ٩٩٥).', 'L’entretien d’elle et des enfants, selon ses moyens : le dinar dépensé pour ta famille a la plus grande récompense (Mouslim 995).'),
                    t('Fairness between wives for whoever has more than one.', 'العدل بين الزوجات لمن عدّد.', 'L’équité entre les épouses pour qui en a plusieurs.'),
                    t('Protecting her, and teaching her religion or letting her learn it: “protect yourselves and your families from a Fire” (66:6).', 'حمايتها، وتعليمها دينها أو تمكينها من تعلّمه: ﴿قُوا أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا﴾ (التحريم ٦).', 'La protéger, et lui enseigner sa religion ou la laisser l’apprendre : « préservez-vous, vous et vos familles, d’un Feu » (66:6).'),
                    t('Consulting her and listening to her: he ﷺ took Umm Salama’s advice at al-Hudaybiyya.', 'مشاورتها والاستماع إليها: فقد أخذ ﷺ برأي أم سلمة يوم الحديبية.', 'La consulter et l’écouter : il ﷺ suivit le conseil d’Oumm Salama à al-Houdaybiya.'),
                    t('“Fear Allah regarding women” (Muslim 1218, the Farewell Sermon).', '«فَاتَّقُوا اللَّهَ فِي النِّسَاءِ» (مسلم ١٢١٨، خطبة الوداع).', '« Craignez Allah au sujet des femmes » (Mouslim 1218, le sermon d’adieu).')
                ] }
            ]
        },
        {
            id: 'husband', icon: 'man', title: t('The husband’s rights: the wife’s duties', 'حقوق الزوج: واجبات الزوجة', 'Les droits du mari : les devoirs de l’épouse'),
            blocks: [
                H('“It is not lawful for a woman to fast while her husband is present except with his permission, nor to let anyone into his house except with his permission.”',
                    '«لَا يَحِلُّ لِلْمَرْأَةِ أَنْ تَصُومَ وَزَوْجُهَا شَاهِدٌ إِلَّا بِإِذْنِهِ، وَلَا تَأْذَنَ فِي بَيْتِهِ إِلَّا بِإِذْنِهِ».',
                    '« Il n’est pas permis à la femme de jeûner (volontairement) en présence de son mari sans sa permission, ni de laisser entrer quelqu’un chez lui sans sa permission. »',
                    t('Bukhari 5195', 'البخاري ٥١٩٥', 'Boukhari 5195')),
                { list: [
                    t('Obedience in what is good: never in disobedience to Allah.', 'الطاعة في المعروف، ولا طاعة في معصية الله.', 'L’obéissance dans le bien : jamais dans la désobéissance à Allah.'),
                    t('Guarding herself and his home and wealth in his absence (4:34).', 'حفظ نفسها وبيته وماله في غيبته (النساء: ٣٤).', 'Se préserver et préserver sa maison et ses biens en son absence (4:34).'),
                    t('Responding to him in intimacy without an excuse: “If a man calls his wife to his bed and she refuses, the angels curse her until morning” (Bukhari 5193).', 'إجابته إلى الفراش من غير عذر: «إِذَا دَعَا الرَّجُلُ امْرَأَتَهُ إِلَى فِرَاشِهِ فَأَبَتْ أَنْ تَجِيءَ لَعَنَتْهَا الْمَلَائِكَةُ حَتَّى تُصْبِحَ» (البخاري ٥١٩٣).', 'Répondre à son intimité sans excuse : « Si un homme appelle sa femme à son lit et qu’elle refuse, les anges la maudissent jusqu’au matin » (Boukhari 5193).'),
                    t('Not going out of his house against his will, and caring for his children.', 'ألا تخرج من بيته على كره منه، ورعاية ولده.', 'Ne pas sortir de sa maison contre son gré, et prendre soin de ses enfants.'),
                    t('Gratitude for his good: he ﷺ warned against women who deny the good of their husbands (Bukhari 29). “If I were to order anyone to prostrate to another, I would order the wife to prostrate to her husband” (Tirmidhi 1159).', 'شكر إحسانه: فقد حذّر ﷺ من كفران العشير (البخاري ٢٩)، و«لَوْ كُنْتُ آمِرًا أَحَدًا أَنْ يَسْجُدَ لِأَحَدٍ لَأَمَرْتُ الْمَرْأَةَ أَنْ تَسْجُدَ لِزَوْجِهَا» (الترمذي ١١٥٩).', 'La gratitude pour ses bienfaits : il ﷺ a mis en garde contre les femmes qui nient le bien de leur mari (Boukhari 29). « Si je devais ordonner à quelqu’un de se prosterner devant un autre, j’ordonnerais à l’épouse de se prosterner devant son mari » (Tirmidhi 1159).')
                ] }
            ]
        },
        {
            id: 'home', icon: 'cottage', title: t('The Prophet ﷺ at home', 'النبي ﷺ في بيته', 'Le Prophète ﷺ chez lui'),
            blocks: [
                H('ʿAʾisha was asked what the Prophet ﷺ did at home. She said: “He was at the service of his family, and when the prayer came he went out to the prayer.”',
                    'سُئلت عائشة: ما كان النبي ﷺ يصنع في بيته؟ قالت: «كَانَ يَكُونُ فِي مِهْنَةِ أَهْلِهِ، فَإِذَا حَضَرَتِ الصَّلَاةُ خَرَجَ إِلَى الصَّلَاةِ».',
                    'On demanda à ʿAïcha ce que faisait le Prophète ﷺ chez lui. Elle dit : « Il était au service de sa famille, et quand venait la prière, il sortait pour la prière. »',
                    t('Bukhari 676', 'البخاري ٦٧٦', 'Boukhari 676')),
                { check: { id: 'zawjayn.week', items: [
                    { text: t('A kind word every day', 'كلمة طيبة كل يوم', 'Une parole aimable chaque jour') },
                    { text: t('Help with a household task', 'المساعدة في عمل من أعمال البيت', 'Aider à une tâche ménagère') },
                    { text: t('Time together without phones', 'وقت معًا بلا هواتف', 'Du temps ensemble sans téléphone') },
                    { text: t('Forgive a mistake without reproach', 'التغاضي عن خطأ بلا عتاب', 'Pardonner une erreur sans reproche') },
                    { text: t('A duʿa for my spouse', 'دعاء لزوجي', 'Une invocation pour mon conjoint') }
                ] } },
                { links: [
                    { href: '/az-zawja-as-saliha/', icon: 'auto_awesome', label: t('The righteous wife', 'الزوجة الصالحة', 'L’épouse pieuse') },{ href: '/ahl-az-zawjayn/', icon: 'diversity_3', label: t('In-laws', 'الأصهار وأهل الزوجين', 'La belle-famille') }, { href: '/amal-al-mara/', icon: 'work_outline', label: t('A woman working', 'عمل المرأة', 'Le travail de la femme') }, 
                    { href: '/az-zawaj/', icon: 'favorite', label: t('Marriage', 'الزواج', 'Le mariage') },
                    { href: '/tarbiyat-al-abna/', icon: 'family_restroom', label: t('Raising children', 'تربية الأبناء', 'Éduquer les enfants') },
                    { href: '/al-haml/', icon: 'pregnant_woman', label: t('Pregnancy', 'الحمل', 'La grossesse') }
                ] }
            ]
        }
    ]
};

makeGuideApp('zawjayn', DOC, { ar: 'حقوق الزوجين', en: 'The rights of the spouses', fr: 'Les droits des époux' }, { saveProgress });
