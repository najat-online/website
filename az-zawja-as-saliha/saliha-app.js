import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The righteous wife: the best enjoyment of this world, what makes her so in the Quran and the Sunnah, the women
// who showed it, and the husband who helps her be it. Hadith numbers checked in /api/hadith (Muslim by ʿAbd al-Baqi).
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Among the happiest of men is the one Allah gives a righteous wife. She is not found ready-made: she is chosen for her religion, and a marriage of mercy helps her grow.',
        'من سعادة الرجل أن يرزقه الله زوجة صالحة. وهي لا توجد جاهزة: تُختار لدينها، وتنمو في بيت تسوده المودة والرحمة.',
        'Parmi les hommes les plus heureux est celui à qui Allah donne une épouse pieuse. On ne la trouve pas toute faite : on la choisit pour sa religion, et un mariage de miséricorde l’aide à grandir.'),
    sections: [
        {
            id: 'treasure', icon: 'auto_awesome', title: t('The best enjoyment of this world', 'خير متاع الدنيا', 'La meilleure jouissance de ce monde'),
            blocks: [
                H('“This world is enjoyment, and the best enjoyment of this world is a righteous woman.”',
                    '«الدُّنْيَا مَتَاعٌ، وَخَيْرُ مَتَاعِ الدُّنْيَا الْمَرْأَةُ الصَّالِحَةُ».',
                    '« Ce monde est jouissance, et la meilleure jouissance de ce monde est une femme pieuse. »',
                    t('Muslim 1467 (ʿAbdullah ibn ʿAmr)', 'مسلم ١٤٦٧ (عبد الله بن عمرو)', 'Mouslim 1467 (ʿAbdallah ibn ʿAmr)')),
                H('“Four things are part of happiness: a righteous wife, a spacious home, a good neighbour and a comfortable mount. And four are part of misery: a bad neighbour, a bad wife, a cramped home and a bad mount.”',
                    '«أَرْبَعٌ مِنَ السَّعَادَةِ: الْمَرْأَةُ الصَّالِحَةُ، وَالْمَسْكَنُ الْوَاسِعُ، وَالْجَارُ الصَّالِحُ، وَالْمَرْكَبُ الْهَنِيءُ. وَأَرْبَعٌ مِنَ الشَّقَاوَةِ: الْجَارُ السُّوءُ، وَالْمَرْأَةُ السُّوءُ، وَالْمَسْكَنُ الضَّيِّقُ، وَالْمَرْكَبُ السُّوءُ».',
                    '« Quatre choses font partie du bonheur : une épouse pieuse, une demeure spacieuse, un bon voisin et une monture confortable. Et quatre font partie du malheur : un mauvais voisin, une mauvaise épouse, une demeure étroite et une mauvaise monture. »',
                    t('Ibn Hibban 4032 (Saʿd ibn Abi Waqqas), authenticated by al-Albani', 'ابن حبان ٤٠٣٢ (سعد بن أبي وقاص)، وصححه الألباني', 'Ibn Hibban 4032 (Saʿd ibn Abi Waqqas), authentifié par al-Albani')),
                { verse: [30, 21, 21] },
                { verse: [25, 74, 74] }
            ]
        },
        {
            id: 'choose', icon: 'search', title: t('Choose her for her religion', 'فاظفر بذات الدين', 'Choisis-la pour sa religion'),
            blocks: [
                H('“A woman is married for four things: her wealth, her lineage, her beauty and her religion. So win the one with religion, may your hands be covered in dust!”',
                    '«تُنْكَحُ الْمَرْأَةُ لأَرْبَعٍ: لِمَالِهَا، وَلِحَسَبِهَا، وَجَمَالِهَا، وَلِدِينِهَا، فَاظْفَرْ بِذَاتِ الدِّينِ تَرِبَتْ يَدَاكَ».',
                    '« On épouse une femme pour quatre choses : sa fortune, sa lignée, sa beauté et sa religion. Remporte celle qui a la religion, que tes mains se couvrent de poussière ! »',
                    t('Bukhari 5090 (Abu Hurayra)', 'البخاري ٥٠٩٠ (أبو هريرة)', 'Boukhari 5090 (Abou Hourayra)')),
                { p: t('Beauty, wealth and family are not forbidden to want; they are simply not the foundation. Religion lasts when beauty fades and wealth goes, and it is what makes her keep you in your absence.',
                    'ليس الجمال والمال والنسب محرّماً طلبها، لكنها ليست الأساس؛ فالدين يبقى إذا ذبل الجمال وذهب المال، وبه تحفظك في غيبتك.',
                    'La beauté, la fortune et la famille ne sont pas interdites à rechercher ; elles ne sont simplement pas le fondement. La religion demeure quand la beauté passe et que la fortune s’en va, et c’est elle qui te garde en ton absence.') },
                H('And the same is asked of the man: “If someone whose religion and character please you proposes to you, marry him. If you do not, there will be trial on earth and great corruption.”',
                    'وكذلك يُطلب في الرجل: «إِذَا خَطَبَ إِلَيْكُمْ مَنْ تَرْضَوْنَ دِينَهُ وَخُلُقَهُ فَزَوِّجُوهُ، إِلاَّ تَفْعَلُوا تَكُنْ فِتْنَةٌ فِي الأَرْضِ وَفَسَادٌ عَرِيضٌ».',
                    'Et la même chose est demandée à l’homme : « Si quelqu’un dont la religion et le caractère vous plaisent demande votre fille en mariage, mariez-le. Sinon, il y aura épreuve sur terre et grande corruption. »',
                    t('Tirmidhi 1084 (Abu Hurayra)', 'الترمذي ١٠٨٤ (أبو هريرة)', 'Tirmidhi 1084 (Abou Hourayra)'))
            ]
        },
        {
            id: 'traits', icon: 'workspace_premium', title: t('What makes her righteous', 'صفات الزوجة الصالحة', 'Ce qui la rend pieuse'),
            blocks: [
                { verse: [4, 34, 34] },
                H('The Prophet ﷺ was asked which woman is best. He said: “The one who pleases him when he looks at her, obeys him when he asks, and does not go against him regarding herself or his wealth in what he dislikes.”',
                    'سُئل رسول الله ﷺ: أيّ النساء خير؟ قال: «الَّتِي تَسُرُّهُ إِذَا نَظَرَ، وَتُطِيعُهُ إِذَا أَمَرَ، وَلاَ تُخَالِفُهُ فِي نَفْسِهَا وَمَالِهَا بِمَا يَكْرَهُ».',
                    'On demanda au Prophète ﷺ quelle femme est la meilleure. Il dit : « Celle qui le réjouit quand il la regarde, lui obéit quand il demande, et ne va pas contre lui, pour elle-même ou ses biens, dans ce qu’il n’aime pas. »',
                    t('an-Nasaʾi 3231 (Abu Hurayra)', 'النسائي ٣٢٣١ (أبو هريرة)', 'an-Nasaʾi 3231 (Abou Hourayra)')),
                { cards: [
                    { icon: 'mosque', title: t('Devout', 'قانتة', 'Dévote'), text: t('Her prayer and her fast come first; her obedience to her husband grows out of her obedience to Allah, never against it.', 'صلاتها وصيامها أولاً، وطاعتها لزوجها فرعٌ عن طاعتها لله، لا في معصيته.', 'Sa prière et son jeûne d’abord ; son obéissance à son mari découle de son obéissance à Allah, jamais contre elle.') },
                    { icon: 'lock', title: t('Guarding in his absence', 'حافظة للغيب', 'Gardienne en son absence'), text: t('She keeps herself, his home, his money and his secrets when he is away as when he is there.', 'تحفظ نفسها وبيته وماله وسرّه في غيابه كما في حضوره.', 'Elle garde sa personne, sa maison, ses biens et ses secrets en son absence comme en sa présence.') },
                    { icon: 'sentiment_satisfied', title: t('A joy to see', 'تسرّه إذا نظر', 'Une joie à voir'), text: t('A cheerful face, care for herself and her home, a gentle word: she makes the house a place of rest.', 'بشاشة الوجه، والعناية بنفسها وبيتها، والكلمة الطيبة؛ تجعل البيت سكناً.', 'Un visage souriant, du soin pour elle-même et sa maison, une parole douce : elle fait de la maison un lieu de repos.') },
                    { icon: 'volunteer_activism', title: t('Grateful', 'شاكرة للعشير', 'Reconnaissante'), text: t('She remembers his good, and one bad day does not erase years of kindness.', 'تذكر إحسانه، ولا يمحو يومٌ سيّئ سنوات من المعروف.', 'Elle se souvient de son bien, et un mauvais jour n’efface pas des années de bonté.') },
                    { icon: 'handshake', title: t('A help in the religion', 'عون على الطاعة', 'Une aide dans la religion'), text: t('She wakes him for the night prayer and reminds him of Allah, as he reminds her.', 'توقظه لقيام الليل وتذكّره بالله كما يذكّرها.', 'Elle le réveille pour la prière de la nuit et lui rappelle Allah, comme il le lui rappelle.') }
                ] },
                H('“May Allah have mercy on a woman who rises at night and prays, and wakes her husband, and if he refuses, sprinkles water on his face.”',
                    '«رَحِمَ اللَّهُ امْرَأَةً قَامَتْ مِنَ اللَّيْلِ فَصَلَّتْ وَأَيْقَظَتْ زَوْجَهَا، فَإِنْ أَبَى نَضَحَتْ فِي وَجْهِهِ الْمَاءَ».',
                    '« Qu’Allah fasse miséricorde à une femme qui se lève la nuit, prie, réveille son mari, et s’il refuse, lui asperge le visage d’eau. »',
                    t('Abu Dawud 1308 (Abu Hurayra)', 'أبو داود ١٣٠٨ (أبو هريرة)', 'Abou Daoud 1308 (Abou Hourayra)')),
                H('“I was shown the Fire, and most of its people were women who were ungrateful.” It was asked: to Allah? He said: “Ungrateful to their companions and to kindness: if you were good to one of them for a lifetime, then she saw something from you, she would say: I have never seen any good from you.”',
                    '«أُرِيتُ النَّارَ فَإِذَا أَكْثَرُ أَهْلِهَا النِّسَاءُ يَكْفُرْنَ». قِيلَ: أَيَكْفُرْنَ بِاللَّهِ؟ قَالَ: «يَكْفُرْنَ الْعَشِيرَ، وَيَكْفُرْنَ الإِحْسَانَ، لَوْ أَحْسَنْتَ إِلَى إِحْدَاهُنَّ الدَّهْرَ ثُمَّ رَأَتْ مِنْكَ شَيْئًا قَالَتْ: مَا رَأَيْتُ مِنْكَ خَيْرًا قَطُّ».',
                    '« On m’a montré le Feu, et la plupart de ses gens étaient des femmes ingrates. » On demanda : envers Allah ? Il dit : « Ingrates envers leur compagnon et envers le bien : si tu étais bon envers l’une d’elles toute une vie, puis qu’elle voyait de toi une chose, elle dirait : je n’ai jamais vu de bien de ta part. »',
                    t('Bukhari 29 (Ibn ʿAbbas)', 'البخاري ٢٩ (ابن عباس)', 'Boukhari 29 (Ibn ʿAbbas)'))
            ]
        },
        {
            id: 'models', icon: 'stars', title: t('Women who showed it', 'نماذج من الصالحات', 'Des femmes qui l’ont montré'),
            blocks: [
                { cards: [
                    { icon: 'shield', title: t('Khadija', 'خديجة', 'Khadija'), text: t('When he came back trembling from Hira, she covered him and said: “No, by Allah, Allah will never disgrace you: you keep ties of kinship, carry the burden of the weak…” (Bukhari 3). She gave her wealth and her heart.', 'لما رجع من حراء يرجف دثّرته وقالت: «كلا والله ما يخزيك الله أبداً، إنك لتصل الرحم وتحمل الكلّ...» (البخاري ٣). بذلت مالها وقلبها.', 'Quand il revint de Hira tremblant, elle le couvrit et dit : « Non, par Allah, Allah ne t’humiliera jamais : tu entretiens les liens de parenté, tu portes le fardeau du faible… » (Boukhari 3). Elle donna ses biens et son cœur.') },
                    { icon: 'school', title: t('ʿAʾisha', 'عائشة', 'ʿAïcha'), text: t('Knowledge, love and a lively home: the Prophet ﷺ raced her and she carried his Sunnah to the Ummah.', 'علمٌ ومحبةٌ وبيتٌ حيّ: سابقها النبي ﷺ، وحملت سنته إلى الأمة.', 'Science, amour et une maison vivante : le Prophète ﷺ faisait la course avec elle, et elle porta sa Sunna à la communauté.') },
                    { icon: 'cottage', title: t('Fatima', 'فاطمة', 'Fatima'), text: t('She ground grain until her hands hurt; when she asked for a servant, she was taught the tasbih before sleep instead (Bukhari 3705), and was content.', 'طحنت حتى أثّر الرحى في يدها، فلما سألت خادماً عُلّمت التسبيح عند النوم (البخاري ٣٧٠٥) فرضيت.', 'Elle moulait le grain jusqu’à en avoir mal aux mains ; quand elle demanda une servante, on lui apprit le tasbih avant de dormir (Boukhari 3705), et elle s’en contenta.') },
                    { icon: 'castle', title: t('Asiya', 'آسية', 'Asiya'), text: t('Righteous beside the worst of husbands: “My Lord, build me a house near You in Paradise” (at-Tahrim 11).', 'صالحةٌ مع شرّ الأزواج: ﴿رَبِّ ابْنِ لِي عِندَكَ بَيْتًا فِي الْجَنَّةِ﴾ [التحريم: ١١].', 'Pieuse aux côtés du pire des maris : « Seigneur, construis-moi auprès de Toi une maison au Paradis » (at-Tahrim 11).') }
                ] }
            ]
        },
        {
            id: 'husband', icon: 'favorite', title: t('And the husband?', 'وماذا عن الزوج؟', 'Et le mari ?'),
            blocks: [
                { p: t('A righteous wife grows in a home where she is honoured. The man who wants one looks first at himself.',
                    'الزوجة الصالحة تنمو في بيت تُكرَم فيه، ومن أرادها نظر في نفسه أولاً.',
                    'Une épouse pieuse grandit dans une maison où elle est honorée. L’homme qui en veut une se regarde d’abord lui-même.') },
                H('“The best of you is the best to his family, and I am the best of you to my family.”',
                    '«خَيْرُكُمْ خَيْرُكُمْ لأَهْلِهِ، وَأَنَا خَيْرُكُمْ لأَهْلِي».',
                    '« Le meilleur d’entre vous est le meilleur envers sa famille, et je suis le meilleur d’entre vous envers ma famille. »',
                    t('Tirmidhi 3895 (ʿAʾisha)', 'الترمذي ٣٨٩٥ (عائشة)', 'Tirmidhi 3895 (ʿAïcha)')),
                H('“A believing man should not hate a believing woman: if he dislikes one of her traits, he will be pleased with another.”',
                    '«لاَ يَفْرَكْ مُؤْمِنٌ مُؤْمِنَةً، إِنْ كَرِهَ مِنْهَا خُلُقًا رَضِيَ مِنْهَا آخَرَ».',
                    '« Qu’un croyant ne déteste pas une croyante : s’il n’aime pas l’un de ses traits, il en appréciera un autre. »',
                    t('Muslim 1469 (Abu Hurayra)', 'مسلم ١٤٦٩ (أبو هريرة)', 'Mouslim 1469 (Abou Hourayra)')),
                H('“Take good care of women, for woman was created from a rib, and the most crooked part of the rib is its top. If you try to straighten it you will break it, and if you leave it, it stays crooked. So take good care of women.”',
                    '«اسْتَوْصُوا بِالنِّسَاءِ، فَإِنَّ الْمَرْأَةَ خُلِقَتْ مِنْ ضِلَعٍ، وَإِنَّ أَعْوَجَ شَيْءٍ فِي الضِّلَعِ أَعْلاَهُ، فَإِنْ ذَهَبْتَ تُقِيمُهُ كَسَرْتَهُ، وَإِنْ تَرَكْتَهُ لَمْ يَزَلْ أَعْوَجَ، فَاسْتَوْصُوا بِالنِّسَاءِ».',
                    '« Prenez soin des femmes, car la femme a été créée d’une côte, et la partie la plus courbée de la côte est le haut. Si tu veux la redresser, tu la brises, et si tu la laisses, elle reste courbée. Prenez donc soin des femmes. »',
                    t('Bukhari 3331 (Abu Hurayra)', 'البخاري ٣٣٣١ (أبو هريرة)', 'Boukhari 3331 (Abou Hourayra)')),
                { tip: t('Make the duʿa of the servants of the Most Merciful, for her and for yourself: “Our Lord, grant us from our spouses and offspring comfort to our eyes, and make us leaders of the pious” (al-Furqan 74).',
                    'ادعُ بدعاء عباد الرحمن لها ولنفسك: ﴿رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا﴾ [الفرقان: ٧٤].',
                    'Fais l’invocation des serviteurs du Tout Miséricordieux, pour elle et pour toi : « Seigneur, donne-nous en nos épouses et nos descendants la joie des yeux, et fais de nous un guide pour les pieux » (al-Fourqan 74).') }
            ]
        },
        {
            id: 'me', icon: 'checklist', title: t('For the wife who wants to be one', 'لمن أرادت أن تكون منهن', 'Pour l’épouse qui veut en être une'),
            blocks: [
                { check: { id: 'saliha', items: [
                    t('My prayers on time come before everything', 'صلاتي في وقتها قبل كل شيء', 'Mes prières à l’heure passent avant tout'),
                    t('I keep his secrets and our home’s affairs to myself', 'أحفظ سرّه وأسرار بيتنا', 'Je garde ses secrets et les affaires de notre maison pour moi'),
                    t('I thank him for what he does, even the small things', 'أشكره على ما يفعل ولو كان صغيراً', 'Je le remercie pour ce qu’il fait, même les petites choses'),
                    t('I meet him with a smile and a good word', 'أستقبله بالبشاشة والكلمة الطيبة', 'Je l’accueille avec un sourire et une bonne parole'),
                    t('I spend his money as he would agree', 'أنفق من ماله بما يرضاه', 'Je dépense son argent comme il l’accepterait'),
                    t('We remind each other of Allah and pray together sometimes', 'نتذاكر الله ونصلي معاً أحياناً', 'Nous nous rappelons Allah et prions parfois ensemble'),
                    t('I make duʿa for him in his absence', 'أدعو له بظهر الغيب', 'Je fais des invocations pour lui en son absence')
                ] } },
                { links: [
                    { href: '/huquq-az-zawjayn/', icon: 'balance', label: t('The rights of the spouses', 'حقوق الزوجين', 'Les droits des époux') },
                    { href: '/al-khitba/', icon: 'diamond', label: t('The engagement', 'الخطبة', 'Les fiançailles') },
                    { href: '/az-zawaj/', icon: 'favorite_border', label: t('Marriage', 'الزواج', 'Le mariage') },
                    { href: '/ahl-az-zawjayn/', icon: 'diversity_3', label: t('In-laws', 'الأصهار وأهل الزوجين', 'La belle-famille') },
                    { href: '/ummahat-al-muminin/', icon: 'woman', label: t('The Mothers of the Believers', 'أمهات المؤمنين', 'Les Mères des croyants') }
                ] }
            ]
        }
    ]
};

makeGuideApp('saliha', DOC, { ar: 'الزوجة الصالحة', en: 'The righteous wife', fr: 'L’épouse pieuse' }, { saveProgress });
