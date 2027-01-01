import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Halal food: the principles from the Quran and the Sunnah, what is forbidden, slaughter, the food of
// the People of the Book, ingredients to check, and eating out in restaurants and cafés.
// Where scholars differ (slaughter in non-Muslim countries, some additives), the guide says so.
const DOC = {
    lead: t('What a Muslim may eat and drink, what to check on a label, and how to eat out with peace of mind.',
        'ما يحل للمسلم أن يأكله ويشربه، وما تنظر إليه في مكوّنات الطعام، وكيف تأكل خارج البيت مطمئناً.',
        'Ce qu’un musulman peut manger et boire, ce qu’il faut vérifier sur une étiquette, et comment manger dehors l’esprit tranquille.'),
    sections: [
        {
            id: 'principle', icon: 'balance', title: t('The principle: good things are lawful', 'الأصل: الطيبات حلال', 'Le principe : les bonnes choses sont licites'),
            blocks: [
                { p: t('In food, the rule is permission: everything wholesome is lawful unless a text forbids it. The forbidden list is short; the lawful is vast.',
                    'الأصل في الأطعمة الإباحة: كل طيّب حلال ما لم يأتِ نصّ بتحريمه. فقائمة المحرّمات قصيرة، والحلال واسع.',
                    'En matière de nourriture, la règle est la permission : tout ce qui est bon est licite sauf si un texte l’interdit. La liste de l’interdit est courte ; le licite est vaste.') },
                { verse: [2, 168] },
                { hadith: { text: t('“The lawful is clear and the unlawful is clear, and between them are doubtful matters that many people do not know. Whoever avoids the doubtful matters keeps his religion and his honour safe.”',
                    '«إِنَّ الْحَلاَلَ بَيِّنٌ، وَإِنَّ الْحَرَامَ بَيِّنٌ، وَبَيْنَهُمَا مُشْتَبِهَاتٌ لاَ يَعْلَمُهُنَّ كَثِيرٌ مِنَ النَّاسِ، فَمَنِ اتَّقَى الشُّبُهَاتِ اسْتَبْرَأَ لِدِينِهِ وَعِرْضِهِ».',
                    '« Le licite est clair et l’illicite est clair, et entre les deux il y a des choses ambiguës que beaucoup ignorent. Qui évite les choses ambiguës préserve sa religion et son honneur. »'),
                    ref: t('Bukhari 52; Muslim 1599', 'البخاري ٥٢؛ مسلم ١٥٩٩', 'Boukhari 52 ; Mouslim 1599') } }
            ]
        },
        {
            id: 'haram', icon: 'block', title: t('What is forbidden', 'ما حُرِّم', 'Ce qui est interdit'),
            blocks: [
                { verse: [5, 3] },
                { list: [
                    t('Pork and everything from the pig: lard, bacon, ham, pork gelatin.', 'الخنزير وكل ما يُستخرج منه: الشحم واللحم المقدد والجيلاتين الخنزيري.', 'Le porc et tout ce qui en vient : saindoux, bacon, jambon, gélatine de porc.'),
                    t('Carrion — an animal that died without proper slaughter — and flowing blood.', 'الميتة، وهي ما مات دون ذكاة شرعية، والدم المسفوح.', 'La bête morte sans abattage valable, et le sang qui coule.'),
                    t('What was slaughtered in the name of other than Allah.', 'ما أُهلّ لغير الله به.', 'Ce qui a été égorgé au nom d’un autre qu’Allah.'),
                    t('Wine and every intoxicant, little or much (5:90).', 'الخمر وكل مسكر، قليله وكثيره (المائدة ٩٠).', 'Le vin et tout enivrant, en petite ou grande quantité (5:90).'),
                    t('Beasts of prey with fangs and birds with talons.', 'كل ذي ناب من السباع، وكل ذي مخلب من الطير.', 'Les bêtes de proie à crocs et les oiseaux à serres.'),
                    t('Domestic donkeys.', 'الحُمُر الأهلية.', 'Les ânes domestiques.')] },
                { hadith: { text: t('The Prophet ﷺ forbade every beast of prey with fangs and every bird with talons.', 'نهى رسول الله ﷺ عن كل ذي ناب من السباع، وعن كل ذي مخلب من الطير.', 'Le Prophète ﷺ a interdit toute bête de proie à crocs et tout oiseau à serres.'), ref: t('Muslim 1934; Bukhari 5530; donkeys: Bukhari 4218', 'مسلم ١٩٣٤؛ البخاري ٥٥٣٠؛ الحمر: البخاري ٤٢١٨', 'Mouslim 1934 ; Boukhari 5530 ; les ânes : Boukhari 4218') } },
                { tip: t('Pork was already forbidden in the Law given to the Children of Israel, and the text still stands in the Bible (Leviticus 11:7-8, Deuteronomy 14:8). Most churches hold that these food rules no longer bind them; in the Quran the ban remains, repeated in four places (2:173, 5:3, 6:145, 16:115).', 'كان لحم الخنزير محرّمًا في شريعة بني إسرائيل، ولا يزال النص في كتابهم (اللاويين ١١: ٧-٨، التثنية ١٤: ٨). ويرى أكثر الكنائس أن هذه الأحكام لم تعد تلزمهم، أما في القرآن فالتحريم باقٍ، وقد تكرر في أربعة مواضع (البقرة ١٧٣، المائدة ٣، الأنعام ١٤٥، النحل ١١٥).', 'Le porc était déjà interdit dans la Loi donnée aux Enfants d’Israël, et le texte est toujours dans la Bible (Lévitique 11:7-8, Deutéronome 14:8). La plupart des Églises tiennent que ces règles ne les obligent plus ; dans le Coran l’interdiction demeure, répétée à quatre endroits (2:173, 5:3, 6:145, 16:115).'), icon: 'menu_book' },
                { tip: t('In real need — hunger with nothing else — what is forbidden becomes allowed, as much as the need requires (2:173).', 'عند الضرورة، كجوعٍ لا يجد صاحبه غيره، يُباح المحرّم بقدر ما تندفع به الضرورة (البقرة ١٧٣).', 'En cas de vraie nécessité — la faim sans autre choix — l’interdit devient permis, dans la mesure du besoin (2:173).'), icon: 'healing' }
            ]
        },
        {
            id: 'sea', icon: 'set_meal', title: t('Fish and seafood', 'السمك وصيد البحر', 'Poissons et fruits de mer'),
            blocks: [
                { verse: [5, 96] },
                { hadith: { text: t('Of the sea: “Its water is pure and its dead animals are lawful.”', 'في البحر: «هُوَ الطَّهُورُ مَاؤُهُ، الْحِلُّ مَيْتَتُهُ».', 'De la mer : « Son eau est pure et ses bêtes mortes sont licites. »'), ref: t('Tirmidhi 69 (sahih); Abu Dawud 83', 'الترمذي ٦٩ (صحيح)؛ أبو داود ٨٣', 'Tirmidhi 69 (authentique) ; Abou Daoud 83') } },
                { p: t('Fish needs no slaughter. Most scholars allow all sea creatures; the Hanafis allow only fish — follow what you hold, and respect those who differ.', 'لا يحتاج السمك إلى ذبح. وجمهور العلماء على حلّ حيوان البحر كله، والحنفية يقصرونه على السمك؛ فاتبع ما تدين به، واحترم من خالفك.', 'Le poisson n’a pas besoin d’être égorgé. La majorité des savants permet toutes les créatures marines ; les hanafites seulement le poisson — suivez votre avis et respectez ceux qui diffèrent.') }
            ]
        },
        {
            id: 'slaughter', icon: 'restaurant', title: t('Meat and slaughter', 'اللحم والذبح', 'La viande et l’abattage'),
            blocks: [
                { p: t('Meat of lawful animals (cattle, sheep, goats, camels, poultry…) is halal when slaughtered by a Muslim or one of the People of the Book, by cutting the throat so that the blood flows, with the name of Allah mentioned.',
                    'لحم الحيوان المباح (البقر والغنم والإبل والدجاج…) حلال إذا ذكّاه مسلم أو كتابي، بقطع الحلقوم والمريء حتى يسيل الدم، مع ذكر اسم الله.',
                    'La viande des animaux licites (bovins, ovins, caprins, chameaux, volailles…) est halal quand l’animal est égorgé par un musulman ou un des Gens du Livre, en tranchant la gorge pour que le sang s’écoule, en mentionnant le nom d’Allah.') },
                { verse: [6, 121] },
                { verse: [5, 5] },
                { p: t('The food of the People of the Book is lawful (5:5). Scholars differ about industrial meat in non-Muslim countries — the name of Allah, stunning that may kill the animal before the cut, machine slaughter. Many prefer certified halal meat to leave the doubt.',
                    'طعام أهل الكتاب حلّ لنا (المائدة ٥). واختلف العلماء في اللحوم الصناعية في البلاد غير الإسلامية: التسمية، والصعق الذي قد يقتل الحيوان قبل الذبح، والذبح الآلي. ويؤثر كثيرون اللحم الموثّق بشهادة حلال خروجاً من الخلاف.',
                    'La nourriture des Gens du Livre est licite (5:5). Les savants divergent sur la viande industrielle dans les pays non musulmans — le nom d’Allah, l’étourdissement qui peut tuer l’animal avant l’égorgement, l’abattage mécanique. Beaucoup préfèrent une viande certifiée halal pour sortir du doute.') }
            ]
        },
        {
            id: 'ingredients', icon: 'science', title: t('Ingredients to check', 'مكوّنات يُنتبه لها', 'Les ingrédients à vérifier'),
            blocks: [
                { cards: [
                    { icon: 'icecream', title: t('Gelatin (E441)', 'الجيلاتين (E441)', 'Gélatine (E441)'), text: t('Often from pork or non-halal bones: sweets, yoghurts, desserts, capsules. Look for fish, beef-halal or plant gelatin.', 'كثيراً ما يكون من الخنزير أو عظام غير مذكاة: الحلوى والزبادي والحلويات والكبسولات. ابحث عن جيلاتين سمك أو بقري حلال أو نباتي.', 'Souvent de porc ou d’os non halal : bonbons, yaourts, desserts, gélules. Cherchez une gélatine de poisson, bovine halal ou végétale.') },
                    { icon: 'oil_barrel', title: t('Lard and animal fat', 'الشحم والدهون الحيوانية', 'Saindoux et graisse animale'), text: t('In pastry, biscuits, fried food. “Animal fat” without a source is doubtful.', 'في المعجنات والبسكويت والمقليات. «دهن حيواني» بلا مصدر محلّ شبهة.', 'Dans les pâtisseries, biscuits, fritures. « Graisse animale » sans origine est douteuse.') },
                    { icon: 'wine_bar', title: t('Alcohol in food', 'الكحول في الطعام', 'L’alcool dans les plats'), text: t('Wine sauces, tiramisu, some desserts and flavourings. Cooking does not make wine in a dish lawful.', 'صلصات النبيذ والتيراميسو وبعض الحلويات والنكهات. والطبخ لا يُحلّ الخمر في الطعام.', 'Sauces au vin, tiramisu, certains desserts et arômes. La cuisson ne rend pas licite le vin d’un plat.') },
                    { icon: 'egg', title: t('Rennet and enzymes', 'المنفحة والإنزيمات', 'Présure et enzymes'), text: t('In cheese: microbial or plant rennet raises no question; animal rennet is discussed by scholars.', 'في الجبن: المنفحة الميكروبية أو النباتية لا إشكال فيها، والحيوانية فيها كلام للعلماء.', 'Dans le fromage : la présure microbienne ou végétale ne pose pas de question ; la présure animale est discutée.') },
                    { icon: 'bug_report', title: t('Carmine (E120)', 'الكارمين (E120)', 'Carmin (E120)'), text: t('A red colour made from insects; scholars differ on it.', 'لون أحمر مستخرج من الحشرات، وفيه خلاف بين العلماء.', 'Un colorant rouge tiré d’insectes ; les savants divergent.') },
                    { icon: 'verified', title: t('Halal certification', 'شهادة الحلال', 'La certification halal'), text: t('A trusted logo saves the search. Learn which certifiers are known where you live.', 'الشعار الموثوق يكفيك البحث. اعرف الجهات المعتمدة في بلدك.', 'Un logo de confiance évite la recherche. Renseignez-vous sur les certificateurs reconnus chez vous.') }] },
                { tip: t('When in doubt and unable to check, leave it: “Leave what makes you doubt for what does not” (Tirmidhi 2518).', 'إذا شككت ولم تستطع التحقق فاتركه: «دَعْ مَا يَرِيبُكَ إِلَى مَا لاَ يَرِيبُكَ» (الترمذي ٢٥١٨).', 'Dans le doute, sans pouvoir vérifier, laissez : « Laisse ce qui te fait douter pour ce qui ne te fait pas douter » (Tirmidhi 2518).') }
            ]
        },
        {
            id: 'eating-out', icon: 'storefront', title: t('Restaurants and cafés', 'المطاعم والمقاهي', 'Restaurants et cafés'),
            blocks: [
                { steps: [
                    { title: t('Ask where the meat comes from', 'اسأل عن مصدر اللحم', 'Demandez d’où vient la viande'), text: t('“Halal” on the window is a claim: ask which supplier or certifier. Fish and vegetarian dishes are simpler.', 'كلمة «حلال» على الواجهة ادعاء: اسأل عن المورّد أو الجهة المانحة للشهادة. وأطباق السمك والخضار أيسر.', '« Halal » sur la vitrine est une affirmation : demandez le fournisseur ou le certificateur. Les plats de poisson ou végétariens sont plus simples.') },
                    { title: t('Watch the cooking', 'انتبه لطريقة الطبخ', 'Attention à la cuisson'), text: t('The same grill or oil as pork, wine in the sauce, bacon bits on a salad.', 'الشواية نفسها أو الزيت نفسه مع الخنزير، والنبيذ في الصلصة، وقطع اللحم المقدد على السلطة.', 'Le même gril ou la même huile que le porc, du vin dans la sauce, des lardons dans la salade.') },
                    { title: t('Drinks and desserts', 'المشروبات والحلويات', 'Boissons et desserts'), text: t('Check coffee syrups, cocktails “without alcohol” made from wine bases, and desserts with liqueur or gelatin.', 'تحقق من نكهات القهوة، والكوكتيلات «بلا كحول» المصنوعة من أساس خمري، والحلويات التي فيها خمر أو جيلاتين.', 'Vérifiez les sirops de café, les cocktails « sans alcool » à base de vin, les desserts à la liqueur ou à la gélatine.') },
                    { title: t('Where wine is served', 'حيث تُدار الخمر', 'Là où l’on sert du vin'), text: t('Do not sit at a table where wine is being drunk (Tirmidhi 2801); choose another table or place.', 'لا تجلس على مائدة يُدار عليها الخمر (الترمذي ٢٨٠١)، واختر مائدة أو مكاناً آخر.', 'Ne vous asseyez pas à une table où l’on boit du vin (Tirmidhi 2801) ; choisissez une autre table ou un autre lieu.') }] }
            ]
        },
        {
            id: 'manners', icon: 'flatware', title: t('The manners of eating', 'آداب الطعام', 'Les bonnes manières à table'),
            blocks: [
                { hadith: { text: t('“O boy, mention the name of Allah, eat with your right hand and eat from what is in front of you.”', '«يَا غُلاَمُ، سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ».', '« Ô garçon, mentionne le nom d’Allah, mange de ta main droite et mange de ce qui est devant toi. »'), ref: t('Bukhari 5376', 'البخاري ٥٣٧٦', 'Boukhari 5376') } },
                { list: [
                    t('Say bismillah before, and praise Allah after.', 'سمِّ الله قبل الأكل، واحمده بعده.', 'Dites bismillah avant, et louez Allah après.'),
                    t('Do not waste: “eat and drink, but do not be excessive” (7:31).', 'لا تُسرف: ﴿وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا﴾ (الأعراف ٣١).', 'Ne gaspillez pas : « mangez et buvez, sans excès » (7:31).'),
                    t('Halal earnings matter as much as halal food: the lawful meal is bought with lawful money.', 'الكسب الحلال كالطعام الحلال: فالطعام الطيب يُشترى بالمال الطيب.', 'Le gain licite compte autant que la nourriture licite : le repas licite s’achète avec un argent licite.')] },
                { links: [{ href: '/hisn-al-muslim/?ch=69', icon: 'shield_moon', label: t('Duas for eating', 'أدعية الطعام', 'Invocations du repas') }] }
            ]
        }
    ]
};

makeGuideApp('halal', DOC, { ar: 'الطعام الحلال', en: 'Halal food', fr: 'Nourriture halal' }, { saveProgress });
