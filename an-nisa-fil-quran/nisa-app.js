import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Women in the Quran (النساء): the women the Quran honours (Maryam 3:42, 66:12; Pharaoh's wife 66:11; Musa's mother
// 28:7; ʿImran's wife 3:35; the queen of Sheba 27:44; the woman who argued 58:1), equal reward (33:35, 3:195, 16:97),
// their rights (4:19, 2:228, 4:4, 4:7), the wives of the Prophet ﷺ (33:32), the hadiths of kindness (Bukhari 5186,
// 5971), and the 53 verses of the root نسو (59 times, from api/quran/mujam.json) grouped by meaning.
const DOC = {
    lead: t('“Whoever does righteousness, whether male or female, while being a believer — We will surely give them a good life, and reward them by the best of what they did” (16:97).',
        '﴿مَنْ عَمِلَ صَالِحًا مِنْ ذَكَرٍ أَوْ أُنْثَى وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً وَلَنَجْزِيَنَّهُمْ أَجْرَهُمْ بِأَحْسَنِ مَا كَانُوا يَعْمَلُونَ﴾ (النحل: ٩٧).',
        '« Quiconque fait une bonne œuvre, homme ou femme, tout en étant croyant, Nous lui ferons vivre une bonne vie, et Nous les récompenserons selon le meilleur de ce qu’ils faisaient » (16:97).'),
    sections: [
        {
            id: 'honoured', icon: 'workspace_premium', title: t('Women the Quran honours', 'نساء كرّمهن القرآن', 'Des femmes que le Coran honore'),
            blocks: [
                { verse: [3, 42] },
                { cards: [
                    { icon: 'star', title: t('Maryam', 'مريم', 'Maryam'), text: t('Chosen above the women of the worlds (3:42), the only woman named in the Quran, with a surah in her name; an example for believers (66:12).', 'اصطفاها الله على نساء العالمين (آل عمران: ٤٢)، المرأة الوحيدة المسمّاة في القرآن، ولها سورة باسمها، ومثلٌ للمؤمنين (التحريم: ١٢).', 'Choisie au-dessus des femmes des mondes (3:42), la seule femme nommée dans le Coran, avec une sourate à son nom ; un exemple pour les croyants (66:12).') },
                    { icon: 'castle', title: t('The wife of Pharaoh', 'امرأة فرعون', 'La femme de Pharaon'), text: t('Faith in the house of tyranny: “My Lord, build for me near You a house in Paradise” (66:11).', 'إيمان في بيت الطغيان: ﴿رَبِّ ابْنِ لِي عِنْدَكَ بَيْتًا فِي الْجَنَّةِ﴾ (التحريم: ١١).', 'La foi dans la maison de la tyrannie : « Seigneur, construis-moi auprès de Toi une maison au Paradis » (66:11).') },
                    { icon: 'water', title: t('The mother of Musa', 'أم موسى', 'La mère de Moussa'), text: t('Trust in Allah: inspired to place her child in the river, and he was returned to her (28:7, 28:13).', 'التوكل على الله: أُوحي إليها أن تلقيه في اليمّ فردّه الله إليها (القصص: ٧، ١٣).', 'La confiance en Allah : inspirée de mettre son enfant dans le fleuve, il lui fut rendu (28:7, 28:13).') },
                    { icon: 'volunteer_activism', title: t('The wife of ʿImran', 'امرأة عمران', 'La femme de ʿImran'), text: t('She vowed her child to Allah before birth (3:35), and her daughter was Maryam.', 'نذرت ما في بطنها لله محرّراً (آل عمران: ٣٥)، فكانت ابنتها مريم.', 'Elle voua son enfant à Allah avant sa naissance (3:35), et sa fille fut Maryam.') },
                    { icon: 'diamond', title: t('The queen of Sheba', 'ملكة سبأ', 'La reine de Saba'), text: t('Wise counsel to her people, then: “I submit with Sulayman to Allah, Lord of the worlds” (27:44).', 'حكيمة في مشورة قومها، ثم قالت: ﴿وَأَسْلَمْتُ مَعَ سُلَيْمَانَ لِلَّهِ رَبِّ الْعَالَمِينَ﴾ (النمل: ٤٤).', 'Un conseil sage envers son peuple, puis : « Je me soumets avec Soulayman à Allah, Seigneur des mondes » (27:44).') },
                    { icon: 'hearing', title: t('The woman who argued', 'المجادِلة', 'Celle qui plaidait'), text: t('Khawla complained to the Prophet ﷺ about her husband, and Allah answered from above the heavens: “Allah has heard the words of the one who argues with you” (58:1).', 'اشتكت خولة إلى النبي ﷺ زوجها، فأنزل الله من فوق سبع سماوات: ﴿قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا﴾ (المجادلة: ١).', 'Khawla se plaignit de son mari au Prophète ﷺ, et Allah répondit d’au-dessus des cieux : « Allah a entendu la parole de celle qui discutait avec toi » (58:1).') }
                ] }
            ]
        },
        {
            id: 'equal', icon: 'balance', title: t('Equal before Allah', 'سواء عند الله', 'Égaux devant Allah'),
            blocks: [
                { verse: [33, 35] },
                { p: t('“I will not waste the work of any worker among you, male or female; you are of one another” (3:195). Faith, worship, reward and Paradise are the same for women and men.', '﴿أَنِّي لَا أُضِيعُ عَمَلَ عَامِلٍ مِنْكُمْ مِنْ ذَكَرٍ أَوْ أُنْثَى بَعْضُكُمْ مِنْ بَعْضٍ﴾ (آل عمران: ١٩٥). فالإيمان والعبادة والأجر والجنة سواء للنساء والرجال.', '« Je ne laisse pas perdre l’œuvre de quiconque parmi vous, homme ou femme ; vous êtes issus les uns des autres » (3:195). La foi, l’adoration, la récompense et le Paradis sont les mêmes pour les femmes et les hommes.') }
            ]
        },
        {
            id: 'rights', icon: 'gavel', title: t('Their rights in the Quran', 'حقوقهن في القرآن', 'Leurs droits dans le Coran'),
            blocks: [
                { cards: [
                    { icon: 'favorite', title: t('Kindness', 'المعاشرة بالمعروف', 'La bienveillance'), text: t('“Live with them in kindness” (4:19); “they have rights like the duties upon them, in kindness” (2:228).', '﴿وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ﴾ (النساء: ١٩)، ﴿وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ﴾ (البقرة: ٢٢٨).', '« Vivez avec elles en bonne harmonie » (4:19) ; « elles ont des droits équivalents à leurs devoirs, selon le convenable » (2:228).') },
                    { icon: 'redeem', title: t('The mahr, hers alone', 'المهر حقٌّ لها', 'La dot, à elle seule'), text: t('“Give the women their dowries as a gift” (4:4).', '﴿وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً﴾ (النساء: ٤).', '« Donnez aux femmes leur dot de plein gré » (4:4).') },
                    { icon: 'account_balance', title: t('A share in inheritance', 'نصيبها من الميراث', 'Une part d’héritage'), text: t('“For women a share of what parents and relatives leave” (4:7) — at a time when women were themselves inherited.', '﴿وَلِلنِّسَاءِ نَصِيبٌ مِمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ﴾ (النساء: ٧)، في زمن كانت المرأة فيه تُورث.', '« Aux femmes une part de ce qu’ont laissé les parents et les proches » (4:7) — à une époque où les femmes elles-mêmes étaient héritées.'),
                        go: [{ href: '/al-mawarith/', label: t('Inheritance', 'المواريث', 'L’héritage') }] },
                    { icon: 'payments', title: t('What she earns', 'ما تكتسبه', 'Ce qu’elle gagne'), text: t('“For women a share of what they have earned” (4:32).', '﴿وَلِلنِّسَاءِ نَصِيبٌ مِمَّا اكْتَسَبْنَ﴾ (النساء: ٣٢).', '« Aux femmes une part de ce qu’elles ont acquis » (4:32).') },
                    { icon: 'block', title: t('No inheriting women, no harm', 'لا إرث للنساء كرهاً ولا إضرار', 'Ni héritage forcé ni préjudice'), text: t('“It is not lawful for you to inherit women against their will” (4:19); do not hold them to harm them (2:231).', '﴿لَا يَحِلُّ لَكُمْ أَنْ تَرِثُوا النِّسَاءَ كَرْهًا﴾ (النساء: ١٩)، ﴿وَلَا تُمْسِكُوهُنَّ ضِرَارًا﴾ (البقرة: ٢٣١).', '« Il ne vous est pas permis d’hériter des femmes contre leur gré » (4:19) ; ne les retenez pas pour leur nuire (2:231).') }
                ] },
                { p: t('And the Prophet ﷺ: “Take care of women with good” (Bukhari 5186, Muslim 1468); asked who most deserves good company, he said three times “your mother”, then “your father” (Bukhari 5971); and “women are the twin halves of men” (Abu Dawud 236, al-Tirmidhi 113).',
                    'وقال النبي ﷺ: «استوصوا بالنساء خيراً» (البخاري ٥١٨٦، مسلم ١٤٦٨)، وسُئل من أحق الناس بحسن الصحبة فقال: «أمك» ثلاثاً ثم «أبوك» (البخاري ٥٩٧١)، و«إنما النساء شقائق الرجال» (أبو داود ٢٣٦، الترمذي ١١٣).',
                    'Et le Prophète ﷺ : « Prenez soin des femmes avec bonté » (Boukhari 5186, Mouslim 1468) ; interrogé sur qui mérite le plus la bonne compagnie, il dit trois fois « ta mère », puis « ton père » (Boukhari 5971) ; et « les femmes sont les sœurs jumelles des hommes » (Abou Daoud 236, at-Tirmidhi 113).') },
                { links: [{ href: '/al-mara-fil-islam/', icon: 'woman', label: t('Women in Islam', 'المرأة في الإسلام', 'La femme en islam') }, { href: '/ar-rijal-fil-quran/', icon: 'male', label: t('Men in the Quran', 'الرجال في القرآن', 'Des hommes dans le Coran') }] }
            ]
        },
        {
            id: 'nabi', icon: 'home', title: t('“O wives of the Prophet”', '﴿يَا نِسَاءَ النَّبِيِّ﴾', '« Ô épouses du Prophète »'),
            blocks: [
                { verse: [33, 32] },
                { p: t('The mothers of the believers (33:6) are addressed by name of their station: they are not like any other women, and their example — dignity in speech, staying with what Allah sent down in their houses (33:34) — is a model.', 'أمهات المؤمنين (الأحزاب: ٦) خوطبن بمقامهن: لستن كأحد من النساء، وقدوتهن — وقار القول، وذكر ما يُتلى في بيوتهن من آيات الله (الأحزاب: ٣٤) — مثالٌ يُحتذى.', 'Les mères des croyants (33:6) sont interpellées par leur rang : elles ne sont comme aucune autre femme, et leur exemple — la dignité du parler, le rappel de ce qui est récité dans leurs maisons (33:34) — est un modèle.') },
                { links: [{ href: '/as-sahaba-wa-al-al-bayt/', icon: 'groups_3', label: t('The Companions and the household', 'الصحابة وآل البيت', 'Les Compagnons et la famille') }] }
            ]
        },
        {
            id: 'count', icon: 'bar_chart', title: t('Who is mentioned more?', 'من ذُكر أكثر؟', 'Qui est le plus mentionné ?'),
            blocks: [
                { cards: [
                    { icon: 'man', title: t('Men: 57', 'الرجال: ٥٧', 'Les hommes : 57'), text: t('رَجُل (a man) 29 times, رِجال (men) 28 times.', '«رَجُل» ٢٩ مرة، و«رِجال» ٢٨ مرة.', 'رَجُل (un homme) 29 fois, رِجال (des hommes) 28 fois.') },
                    { icon: 'woman', title: t('Women: 85', 'النساء: ٨٥', 'Les femmes : 85'), text: t('امْرَأَة (a woman) 26 times, نِساء (women) 59 times.', '«امْرَأَة» ٢٦ مرة، و«نِساء» ٥٩ مرة.', 'امْرَأَة (une femme) 26 fois, نِساء (des femmes) 59 fois.') },
                    { icon: 'wc', title: t('Male 18, female 24', 'الذكر ١٨، والأنثى ٢٤', 'Mâle 18, femelle 24'), text: t('ذَكَر 18 times; أُنثى 24 times (and أُنثَيَيْن, two females, 6 more).', '«ذَكَر» ١٨ مرة، و«أُنثى» ٢٤ مرة (و«الأُنثَيَيْن» ٦ مرات).', 'ذَكَر 18 fois ; أُنثى 24 fois (et أُنثَيَيْن, deux femelles, 6 de plus).') }
                ] },
                { p: t('So women are named more often than men in the Quran — mostly in the verses of their rights, marriage and family — while “a man” in the singular (29) comes slightly before “a woman” (26). The counts are those of the Quranic Arabic Corpus, as this site’s index groups them; the claim often shared that “man” and “woman” each occur 24 times does not match them, and counts vary with what one includes.',
                    'فالنساء يُذكرن في القرآن أكثر من الرجال — وأكثر ذلك في آيات حقوقهن والزواج والأسرة — بينما «رَجُل» مفرداً (٢٩) أكثر بقليل من «امْرَأَة» (٢٦). والأعداد من المدوّنة القرآنية كما يجمعها المعجم المفهرس في هذا الموقع؛ وما يُتداول من أن «الرجل» و«المرأة» ذُكرا ٢٤ مرة لكلٍّ لا يوافقها، والأعداد تختلف باختلاف ما يُدخل في العدّ.',
                    'Les femmes sont donc nommées plus souvent que les hommes dans le Coran — surtout dans les versets de leurs droits, du mariage et de la famille —, tandis que « un homme » au singulier (29) précède de peu « une femme » (26). Les chiffres sont ceux du Quranic Arabic Corpus, tels que l’index de ce site les regroupe ; l’affirmation souvent partagée selon laquelle « homme » et « femme » apparaissent chacun 24 fois ne leur correspond pas, et les comptes varient selon ce qu’on inclut.') },
                { links: [
                    { href: '/al-mujam-al-mufahras/?r=%D8%B1%D8%AC%D9%84', icon: 'sort_by_alpha', label: t('The root رجل', 'جذر «رجل»', 'La racine رجل') },
                    { href: '/al-mujam-al-mufahras/?r=%D9%86%D8%B3%D9%88', icon: 'sort_by_alpha', label: t('The root نسو', 'جذر «نسو»', 'La racine نسو') },
                    { href: '/al-mujam-al-mufahras/?r=%D9%85%D8%B1%D8%A3', icon: 'sort_by_alpha', label: t('The root مرأ', 'جذر «مرأ»', 'La racine مرأ') }
                ] }
            ]
        },
        {
            id: 'all', icon: 'format_list_bulleted', title: t('The word نساء in the Quran', 'كلمة «النساء» في القرآن', 'Le mot نساء dans le Coran'),
            blocks: [
                { p: t('From the root نسو, 59 times in 53 verses — and a whole surah, al-Nisaʾ. Grouped by what they speak of:', 'من جذر «نسو»، ٥٩ مرة في ٥٣ آية — وسورة كاملة باسمها: النساء. مجموعةً بحسب موضوعها:', 'De la racine نسو, 59 fois dans 53 versets — et toute une sourate, an-Nisaʾ. Regroupés selon leur sujet :') },
                { list: [
                    t('Honoured: Maryam chosen above the women of the worlds (3:42); the women brought to the mubahala (3:61).', 'تكريم: اصطفاء مريم على نساء العالمين (٣:٤٢)، والنساء في المباهلة (٣:٦١).', 'Honorées : Maryam choisie au-dessus des femmes des mondes (3:42) ; les femmes appelées à la moubahala (3:61).'),
                    t('One origin: (4:1).', 'أصل واحد: (٤:١).', 'Une seule origine : (4:1).'),
                    t('Rights — dowry, inheritance, earnings, kindness: (4:4), (4:7), (4:11), (4:19), (4:32), (4:127), (4:176).', 'الحقوق — المهر والميراث والكسب والمعاشرة: (٤:٤)، (٤:٧)، (٤:١١)، (٤:١٩)، (٤:٣٢)، (٤:١٢٧)، (٤:١٧٦).', 'Droits — dot, héritage, gains, bienveillance : (4:4), (4:7), (4:11), (4:19), (4:32), (4:127), (4:176).'),
                    t('Marriage and family: (2:187), (2:222), (2:223), (3:14), (4:3), (4:15), (4:22), (4:23), (4:24), (4:34), (4:129).', 'الزواج والأسرة: (٢:١٨٧)، (٢:٢٢٢)، (٢:٢٢٣)، (٣:١٤)، (٤:٣)، (٤:١٥)، (٤:٢٢)، (٤:٢٣)، (٤:٢٤)، (٤:٣٤)، (٤:١٢٩).', 'Mariage et famille : (2:187), (2:222), (2:223), (3:14), (4:3), (4:15), (4:22), (4:23), (4:24), (4:34), (4:129).'),
                    t('Divorce and its waiting periods: (2:226), (2:231), (2:232), (2:235), (2:236), (58:2), (58:3), (65:1), (65:4).', 'الطلاق والعِدد: (٢:٢٢٦)، (٢:٢٣١)، (٢:٢٣٢)، (٢:٢٣٥)، (٢:٢٣٦)، (٥٨:٢)، (٥٨:٣)، (٦٥:١)، (٦٥:٤).', 'Le divorce et ses délais : (2:226), (2:231), (2:232), (2:235), (2:236), (58:2), (58:3), (65:1), (65:4).'),
                    t('Purity: (4:43), (5:6).', 'الطهارة: (٤:٤٣)، (٥:٦).', 'La pureté : (4:43), (5:6).'),
                    t('Modesty and dress: (24:31), (24:60), (33:59).', 'الحياء واللباس: (٢٤:٣١)، (٢٤:٦٠)، (٣٣:٥٩).', 'La pudeur et le vêtement : (24:31), (24:60), (33:59).'),
                    t('The wives of the Prophet ﷺ: (33:30), (33:32), (33:52), (33:55).', 'نساء النبي ﷺ: (٣٣:٣٠)، (٣٣:٣٢)، (٣٣:٥٢)، (٣٣:٥٥).', 'Les épouses du Prophète ﷺ : (33:30), (33:32), (33:52), (33:55).'),
                    t('The oppressed to defend: (4:75), (4:98), (48:25).', 'المستضعفات اللاتي تجب نصرتهن: (٤:٧٥)، (٤:٩٨)، (٤٨:٢٥).', 'Les opprimées à défendre : (4:75), (4:98), (48:25).'),
                    t('Pharaoh sparing the women and killing the sons: (2:49), (7:127), (7:141), (14:6), (28:4), (40:25).', 'فرعون يستحيي النساء ويقتّل الأبناء: (٢:٤٩)، (٧:١٢٧)، (٧:١٤١)، (١٤:٦)، (٢٨:٤)، (٤٠:٢٥).', 'Pharaon épargnant les femmes et tuant les fils : (2:49), (7:127), (7:141), (14:6), (28:4), (40:25).'),
                    t('The women of the city in the story of Yusuf: (12:30), (12:50).', 'نسوة المدينة في قصة يوسف: (١٢:٣٠)، (١٢:٥٠).', 'Les femmes de la ville dans l’histoire de Youssouf : (12:30), (12:50).'),
                    t('No mockery among women: (49:11). The people of Lut: (7:81), (27:55).', 'لا يسخر نساء من نساء: (٤٩:١١). قوم لوط: (٧:٨١)، (٢٧:٥٥).', 'Pas de moquerie entre femmes : (49:11). Le peuple de Lout : (7:81), (27:55).')
                ] },
                { links: [
                    { href: '/al-mujam-al-mufahras/?r=%D9%86%D8%B3%D9%88', icon: 'sort_by_alpha', label: t('The root نسو in the index', 'جذر «نسو» في المعجم المفهرس', 'La racine نسو dans l’index') },
                    { href: '/al-bahth-fil-quran/?q=%D9%86%D8%B3%D8%A7%D8%A1&in=ar', icon: 'search', label: t('Search «نساء» in the Quran', 'ابحث عن «نساء» في القرآن', 'Chercher « نساء » dans le Coran') }
                ] }
            ]
        }
    ]
};

makeGuideApp('nisa', DOC, { ar: 'النساء في القرآن', en: 'Women in the Quran', fr: 'Les femmes dans le Coran' }, { saveProgress });
