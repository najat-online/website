import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Plants and food in the Quran: each with the verses where it is named (they open in place), and the hadiths
// of the Sunnah about some of them.
const v = (en, ar, fr) => t(en, ar, fr);
const DOC = {
    lead: t('The palm, the olive, the fig, the pomegranate, honey and milk… The plants and foods the Quran names, where it names them, and what the Sunnah says of some.',
        'النخل والزيتون والتين والرمان والعسل واللبن… النباتات والأطعمة التي ذكرها القرآن، ومواضع ذكرها، وما جاء في السنة عن بعضها.',
        'Le palmier, l’olivier, la figue, la grenade, le miel et le lait… Les plantes et aliments que nomme le Coran, où il les nomme, et ce que dit la Sunna de certains.'),
    sections: [
        {
            id: 'trees', icon: 'park', title: t('Trees and fruits', 'الأشجار والثمار', 'Arbres et fruits'),
            blocks: [
                { verse: [6, 99] },
                { cards: [
                    { icon: 'nature', title: v('The date palm · النخل', 'النخل والتمر', 'Le palmier · النخل'), text: v('Maryam was told to shake the palm trunk for fresh dates (19:25); “tall palms with ranged clusters” (50:10). The Prophet ﷺ likened the believer to the palm (Bukhari 61). “Whoever eats seven ʿajwa dates in the morning, no poison or magic harms him that day” (Bukhari 5445).', 'أُمرت مريم أن تهزّ جذع النخلة فيتساقط رطبًا (مريم ٢٥)، ﴿وَالنَّخْلَ بَاسِقَاتٍ لَّهَا طَلْعٌ نَّضِيدٌ﴾ (ق ١٠). وشبّه النبي ﷺ المسلمَ بالنخلة (البخاري ٦١)، و«مَنْ تَصَبَّحَ كُلَّ يَوْمٍ سَبْعَ تَمَرَاتٍ عَجْوَةً لَمْ يَضُرَّهُ فِي ذَلِكَ الْيَوْمِ سُمٌّ وَلَا سِحْرٌ» (البخاري ٥٤٤٥).', 'Maryam fut invitée à secouer le tronc du palmier pour des dattes fraîches (19:25) ; « les hauts palmiers aux régimes superposés » (50:10). Le Prophète ﷺ compara le croyant au palmier (Boukhari 61). « Qui mange sept dattes ʿajwa le matin, nul poison ni magie ne lui nuit ce jour-là » (Boukhari 5445).') },
                    { icon: 'spa', title: v('The olive · الزيتون', 'الزيتون', 'L’olivier · الزيتون'), text: v('“A blessed olive tree, neither of the east nor of the west” (24:35); Allah swears by it (95:1); the tree that grows from Mount Sinai (23:20).', '﴿شَجَرَةٍ مُّبَارَكَةٍ زَيْتُونَةٍ لَّا شَرْقِيَّةٍ وَلَا غَرْبِيَّةٍ﴾ (النور ٣٥)، وأقسم الله به (التين ١)، وهو الشجرة التي تخرج من طور سيناء (المؤمنون ٢٠).', '« Un olivier béni, ni d’Orient ni d’Occident » (24:35) ; Allah jure par lui (95:1) ; l’arbre qui pousse du mont Sinaï (23:20).') },
                    { icon: 'eco', title: v('The fig · التين', 'التين', 'La figue · التين'), text: v('Allah swears by it: “By the fig and the olive” (95:1) — the only place it is named.', 'أقسم الله به: ﴿وَالتِّينِ وَالزَّيْتُونِ﴾ (التين ١)، وهو الموضع الوحيد الذي ذُكر فيه.', 'Allah jure par elle : « Par la figue et l’olive » (95:1) — seul endroit où elle est nommée.') },
                    { icon: 'radio_button_checked', title: v('The pomegranate · الرمان', 'الرمان', 'La grenade · الرمان'), text: v('With the palm and the olive among Allah’s signs (6:99), (6:141), and in Paradise: “fruit, palms and pomegranates” (55:68).', 'مع النخل والزيتون من آيات الله (الأنعام ٩٩)، (الأنعام ١٤١)، وفي الجنة: ﴿فِيهِمَا فَاكِهَةٌ وَنَخْلٌ وَرُمَّانٌ﴾ (الرحمن ٦٨).', 'Avec le palmier et l’olivier parmi les signes d’Allah (6:99), (6:141), et au Paradis : « des fruits, des palmiers et des grenadiers » (55:68).') },
                    { icon: 'grain', title: v('Grapes · العنب', 'العنب والأعناب', 'Le raisin · العنب'), text: v('“Gardens of palms and grapes” (23:19), named again and again with the palm.', '﴿جَنَّاتٍ مِّن نَّخِيلٍ وَأَعْنَابٍ﴾ (المؤمنون ١٩)، ويقترن كثيرًا بالنخل.', '« Des jardins de palmiers et de vignes » (23:19), souvent cités avec le palmier.') },
                    { icon: 'forest', title: v('The lote tree and the acacia · السدر والطلح', 'السدر والطلح', 'Le jujubier et l’acacia · السدر والطلح'), text: v('In Paradise: “thornless lote trees and acacias layered with fruit” (56:28–29); the Lote Tree of the Boundary (53:14).', 'في الجنة: ﴿فِي سِدْرٍ مَّخْضُودٍ ۝ وَطَلْحٍ مَّنضُودٍ﴾ (الواقعة ٢٨–٢٩)، وسدرة المنتهى (النجم ١٤).', 'Au Paradis : « des jujubiers sans épines et des acacias chargés » (56:28–29) ; le Jujubier de la Limite (53:14).') },
                    { icon: 'energy_savings_leaf', title: v('The gourd · اليقطين', 'اليقطين', 'La courge · اليقطين'), text: v('Allah made a gourd plant grow over Yunus when he was cast out of the whale (37:146).', 'أنبت الله على يونس شجرة من يقطين حين نُبذ بالعراء (الصافات ١٤٦).', 'Allah fit pousser une courge au-dessus de Younous quand il fut rejeté par la baleine (37:146).') }
                ] }
            ]
        },
        {
            id: 'food', icon: 'restaurant', title: t('Foods and drinks', 'الأطعمة والأشربة', 'Aliments et boissons'),
            blocks: [
                { cards: [
                    { icon: 'hive', title: v('Honey · العسل', 'العسل', 'Le miel · العسل'), text: v('From the bee “comes a drink of varied colours, in which is healing for people” (16:69); rivers of pure honey in Paradise (47:15). The Prophet ﷺ prescribed honey for a stomach complaint (Bukhari 5684).', '﴿يَخْرُجُ مِن بُطُونِهَا شَرَابٌ مُّخْتَلِفٌ أَلْوَانُهُ فِيهِ شِفَاءٌ لِّلنَّاسِ﴾ (النحل ٦٩)، وفي الجنة أنهار من عسل مصفّى (محمد ١٥). ووصفه النبي ﷺ لمن اشتكى بطنه (البخاري ٥٦٨٤).', 'De l’abeille « sort une boisson aux couleurs variées, où il y a guérison pour les gens » (16:69) ; des fleuves de miel pur au Paradis (47:15). Le Prophète ﷺ prescrivit le miel pour un mal de ventre (Boukhari 5684).') },
                    { icon: 'water_full', title: v('Milk · اللبن', 'اللبن', 'Le lait · اللبن'), text: v('“Pure milk, between digested food and blood, pleasant to drink” (16:66); rivers of milk whose taste never changes (47:15).', '﴿لَّبَنًا خَالِصًا سَائِغًا لِّلشَّارِبِينَ﴾ من بين فرث ودم (النحل ٦٦)، وأنهار من لبن لم يتغيّر طعمه (محمد ١٥).', '« Un lait pur, entre excréments et sang, agréable à boire » (16:66) ; des fleuves de lait au goût inaltérable (47:15).') },
                    { icon: 'set_meal', title: v('Fish · السمك', 'لحم البحر', 'Le poisson · السمك'), text: v('“He subjected the sea so that you eat fresh meat from it” (16:14).', '﴿وَهُوَ الَّذِي سَخَّرَ الْبَحْرَ لِتَأْكُلُوا مِنْهُ لَحْمًا طَرِيًّا﴾ (النحل ١٤).', '« C’est Lui qui a assujetti la mer pour que vous en mangiez une chair fraîche » (16:14).') },
                    { icon: 'flutter_dash', title: v('Manna and quails · المن والسلوى', 'المن والسلوى', 'La manne et les cailles · المن والسلوى'), text: v('Sent down to the Children of Israel in the desert (2:57); “the meat of birds, as they desire” in Paradise (56:21).', 'أُنزلا على بني إسرائيل في التيه (البقرة ٥٧)، وفي الجنة ﴿وَلَحْمِ طَيْرٍ مِّمَّا يَشْتَهُونَ﴾ (الواقعة ٢١).', 'Envoyées aux Enfants d’Israël dans le désert (2:57) ; « la chair d’oiseaux qu’ils désirent » au Paradis (56:21).') },
                    { icon: 'kitchen', title: v('Herbs, cucumbers, garlic, lentils, onions · البقل والقثاء والفوم والعدس والبصل', 'البقل والقثاء والفوم والعدس والبصل', 'Herbes, concombres, ail, lentilles, oignons'), text: v('What the Children of Israel asked for instead of the manna and quails: “Would you exchange what is better for what is lower?” (2:61).', 'ما طلبه بنو إسرائيل بدل المن والسلوى: ﴿أَتَسْتَبْدِلُونَ الَّذِي هُوَ أَدْنَىٰ بِالَّذِي هُوَ خَيْرٌ﴾ (البقرة ٦١).', 'Ce que les Enfants d’Israël réclamèrent à la place de la manne : « Voulez-vous échanger le meilleur contre le moindre ? » (2:61).') },
                    { icon: 'local_cafe', title: v('Ginger and camphor · الزنجبيل والكافور', 'الزنجبيل والكافور', 'Gingembre et camphre · الزنجبيل والكافور'), text: v('The drinks of Paradise are mixed with camphor (76:5) and with ginger (76:17).', 'شراب أهل الجنة مزاجه كافور (الإنسان ٥) وزنجبيل (الإنسان ١٧).', 'Les boissons du Paradis sont mêlées de camphre (76:5) et de gingembre (76:17).') }
                ] }
            ]
        },
        {
            id: 'seeds', icon: 'grass', title: t('Grains, seeds and herbs', 'الحبوب والبذور', 'Grains, graines et herbes'),
            blocks: [
                { verse: [2, 261] },
                { list: [
                    t('The ear of grain (sunbula): charity multiplied seven hundredfold (2:261); the seven green ears of the king’s dream (12:43).', 'السنبلة: مثل الصدقة المضاعفة إلى سبعمائة (البقرة ٢٦١)، وسبع سنبلات خضر في رؤيا الملك (يوسف ٤٣).', 'L’épi (sunbula) : l’aumône multipliée sept cents fois (2:261) ; les sept épis verts du rêve du roi (12:43).'),
                    t('The mustard seed (khardal): even a deed of its weight is brought forth (31:16), (21:47).', 'حبة الخردل: ولو كان العمل مثقالها يأتِ بها الله (لقمان ١٦)، (الأنبياء ٤٧).', 'La graine de moutarde (khardal) : même un acte de son poids sera présenté (31:16), (21:47).'),
                    t('Grain, grapes, fodder, olives, palms, gardens, fruit and pasture: food for you and your cattle (80:27–32).', 'الحب والعنب والقضب والزيتون والنخل والحدائق والفاكهة والأبّ: متاعًا لكم ولأنعامكم (عبس ٢٧–٣٢).', 'Le grain, le raisin, le fourrage, l’olive, le palmier, les jardins, les fruits et l’herbage : jouissance pour vous et vos bestiaux (80:27–32).'),
                    t('Fragrant basil (rayhan): among Allah’s gifts on earth (55:12), and for those brought near at death (56:89).', 'الريحان: من نعم الله في الأرض (الرحمن ١٢)، ولأهل القرب عند الموت (الواقعة ٨٩).', 'Le basilic (rayhan) : parmi les dons d’Allah sur terre (55:12), et pour les rapprochés à la mort (56:89).'),
                    t('Black seed is not named in the Quran, but the Prophet ﷺ said: “In the black seed is healing for every disease except death” (Bukhari 5688).', 'الحبة السوداء لم تُذكر في القرآن، وقال فيها النبي ﷺ: «فِي الْحَبَّةِ السَّوْدَاءِ شِفَاءٌ مِنْ كُلِّ دَاءٍ إِلَّا السَّامَ» (البخاري ٥٦٨٨).', 'La nigelle n’est pas nommée dans le Coran, mais le Prophète ﷺ dit : « Dans la graine noire, il y a guérison de toute maladie sauf la mort » (Boukhari 5688).')
                ] }
            ]
        },
        {
            id: 'parables', icon: 'auto_stories', title: t('Plants in the parables', 'النبات في الأمثال', 'Les plantes dans les paraboles'),
            blocks: [
                { verse: [14, 24] },
                { list: [
                    t('A good word is like a good tree: its roots firm, its branches in the sky (14:24); a bad word like a bad tree, uprooted (14:26).', 'الكلمة الطيبة كشجرة طيبة أصلها ثابت وفرعها في السماء (إبراهيم ٢٤)، والخبيثة كشجرة خبيثة اجتُثّت (إبراهيم ٢٦).', 'La bonne parole est comme un bon arbre aux racines fermes et aux branches dans le ciel (14:24) ; la mauvaise comme un arbre arraché (14:26).'),
                    t('The tree of Zaqqum in Hell, its fruit like the heads of devils (37:62–65).', 'شجرة الزقوم في الجحيم، طلعها كأنه رؤوس الشياطين (الصافات ٦٢–٦٥).', 'L’arbre de Zaqqoum en Enfer, ses fruits comme des têtes de démons (37:62–65).'),
                    t('The garden of Sabaʾ turned into bitter fruit, tamarisk and a few lote trees (34:16).', 'جنتا سبأ بُدّلتا ﴿ذَوَاتَيْ أُكُلٍ خَمْطٍ وَأَثْلٍ وَشَيْءٍ مِّن سِدْرٍ قَلِيلٍ﴾ (سبأ ١٦).', 'Le jardin de Sabaʾ changé en fruits amers, tamaris et quelques jujubiers (34:16).'),
                    t('The believer who reads the Quran is like the citron, fragrant and sweet (Bukhari 5427).', 'المؤمن الذي يقرأ القرآن كالأترجّة: ريحها طيب وطعمها طيب (البخاري ٥٤٢٧).', 'Le croyant qui lit le Coran est comme le cédrat, parfumé et doux (Boukhari 5427).')
                ] },
                { links: [
                    { href: '/at-tibb-an-nabawi/', icon: 'healing', label: t('Prophetic medicine', 'الطب النبوي', 'La médecine prophétique') },
                    { href: '/amthal-al-quran/', icon: 'auto_stories', label: t('Parables of the Quran', 'أمثال القرآن', 'Les paraboles du Coran') },
                    { href: '/at-taam-al-halal/', icon: 'restaurant', label: t('Halal food', 'الطعام الحلال', 'La nourriture halal') }
                ] }
            ]
        }
    ]
};

makeGuideApp('nabat', DOC, { ar: 'النبات والطعام في القرآن', en: 'Plants and food in the Quran', fr: 'Plantes et aliments dans le Coran' }, { saveProgress });
