import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Kindness to animals: Paradise and Hell for how an animal was treated, their rights (food, rest, no cruelty),
// slaughtering well, pets, and harmful creatures. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“There is no creature on earth nor bird that flies with its wings but are communities like you” (6:38). A dog, a cat, a bird’s nest: in Islam, how you treat them can decide your Hereafter.',
        '«وَمَا مِن دَابَّةٍ فِي الْأَرْضِ وَلَا طَائِرٍ يَطِيرُ بِجَنَاحَيْهِ إِلَّا أُمَمٌ أَمْثَالُكُم» (الأنعام: ٣٨). كلب، قطة، عشّ طائر: في الإسلام قد تحدّد معاملتك لها آخرتك.',
        '« Nulle bête sur terre, nul oiseau volant de ses ailes, qui ne forme une communauté comme vous » (6:38). Un chien, un chat, un nid : en islam, la façon de les traiter peut décider de ton au-delà.'),
    sections: [
        {
            id: 'stakes', icon: 'balance', title: t('Paradise and Hell', 'جنّة ونار', 'Paradis et Enfer'),
            blocks: [
                H('“A man was walking and grew very thirsty. He went down a well and drank, then saw a dog panting and eating mud from thirst. He went down again, filled his shoe and gave the dog to drink. Allah thanked him and forgave him.” They asked: “Is there reward for us in animals?” He said: “In every living being there is reward.”',
                    '«بَيْنَا رَجُلٌ يَمْشِي فَاشْتَدَّ عَلَيْهِ الْعَطَشُ، فَنَزَلَ بِئْرًا فَشَرِبَ مِنْهَا، ثُمَّ خَرَجَ فَإِذَا هُوَ بِكَلْبٍ يَلْهَثُ يَأْكُلُ الثَّرَى مِنَ الْعَطَشِ… فَمَلَأَ خُفَّهُ فَسَقَاهُ، فَشَكَرَ اللَّهُ لَهُ فَغَفَرَ لَهُ». قالوا: وإن لنا في البهائم أجرًا؟ قال: «فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ».',
                    '« Un homme marchait et eut très soif. Il descendit dans un puits et but, puis vit un chien haletant qui mangeait la terre humide de soif. Il redescendit, remplit sa chaussure et fit boire le chien. Allah l’en remercia et lui pardonna. » On demanda : « Y a-t-il une récompense pour nous dans les bêtes ? » Il dit : « En tout être vivant, il y a une récompense. »',
                    t('Bukhari 2363', 'البخاري ٢٣٦٣', 'Boukhari 2363')),
                { list: [
                    t('A woman of ill repute was forgiven for giving water to a thirsty dog (Bukhari 3467).', 'وغُفر لبغيّ سقت كلبًا عطشان (البخاري ٣٤٦٧).', 'Une femme de mauvaise vie fut pardonnée pour avoir fait boire un chien assoiffé (Boukhari 3467).'),
                    t('A woman entered the Fire because of a cat she locked up, neither feeding it nor letting it eat from the earth (Bukhari 3318).', 'ودخلت امرأة النار في هرّة حبستها، لا هي أطعمتها ولا تركتها تأكل من خشاش الأرض (البخاري ٣٣١٨).', 'Une femme entra au Feu à cause d’une chatte qu’elle enferma, sans la nourrir ni la laisser manger ce que la terre offre (Boukhari 3318).')
                ] }
            ]
        },
        {
            id: 'rights', icon: 'pets', title: t('Their rights', 'حقوقها', 'Leurs droits'),
            blocks: [
                { list: [
                    t('Food, water and rest: he ﷺ found a camel weeping, thin and overworked, and told its owner: “Do you not fear Allah regarding this animal Allah has given you?” (Abu Dawud 2549).', 'الطعام والماء والراحة: رأى ﷺ جملًا يحنّ وتذرف عيناه، فقال لصاحبه: «أَفَلَا تَتَّقِي اللَّهَ فِي هَذِهِ الْبَهِيمَةِ الَّتِي مَلَّكَكَ اللَّهُ إِيَّاهَا» (أبو داود ٢٥٤٩).', 'Nourriture, eau et repos : il ﷺ trouva un chameau qui pleurait, épuisé, et dit à son maître : « Ne crains-tu pas Allah au sujet de cette bête qu’Allah t’a confiée ? » (Abou Daoud 2549).'),
                    t('Do not separate a mother from her young: a bird circled over the Companions after they took its chicks, and he said: “Who has distressed this one by taking her young? Give them back to her” (Abu Dawud 2675).', 'لا تفجع الأم بولدها: رفرفت حُمَّرة فوق الصحابة بعدما أخذوا فرخيها، فقال: «مَنْ فَجَعَ هَذِهِ بِوَلَدِهَا؟ رُدُّوا وَلَدَهَا إِلَيْهَا» (أبو داود ٢٦٧٥).', 'Ne sépare pas une mère de ses petits : un oiseau tournoya au-dessus des Compagnons qui avaient pris ses oisillons, et il dit : « Qui a affligé celle-ci en prenant ses petits ? Rendez-les-lui » (Abou Daoud 2675).'),
                    t('No cruelty and no sport with life: “Do not take anything with a soul as a target” (Muslim 1957).', 'لا تعذيب ولا عبث: «لَا تَتَّخِذُوا شَيْئًا فِيهِ الرُّوحُ غَرَضًا» (مسلم ١٩٥٧).', 'Ni cruauté ni jeu avec la vie : « Ne prenez rien qui ait une âme comme cible » (Mouslim 1957).'),
                    t('No killing for no purpose: a prophet who burnt a whole colony of ants for one bite was rebuked by Allah (Bukhari 3019).', 'لا قتل بلا حاجة: عاتب الله نبيًّا أحرق قرية نمل من أجل نملة قرصته (البخاري ٣٠١٩).', 'Pas de mise à mort sans raison : Allah reprocha à un prophète d’avoir brûlé toute une colonie de fourmis pour une piqûre (Boukhari 3019).')
                ] }
            ]
        },
        {
            id: 'slaughter', icon: 'restaurant', title: t('Slaughtering well', 'إحسان الذبح', 'Bien abattre'),
            blocks: [
                H('“Allah has prescribed excellence in everything. When you slaughter, slaughter well: let one of you sharpen his blade and spare his animal suffering.”',
                    '«إِنَّ اللَّهَ كَتَبَ الْإِحْسَانَ عَلَى كُلِّ شَيْءٍ… وَإِذَا ذَبَحْتُمْ فَأَحْسِنُوا الذَّبْحَ، وَلْيُحِدَّ أَحَدُكُمْ شَفْرَتَهُ، فَلْيُرِحْ ذَبِيحَتَهُ».',
                    '« Allah a prescrit l’excellence en toute chose. Quand vous abattez, abattez bien : que l’un de vous aiguise sa lame et épargne la souffrance à sa bête. »',
                    t('Muslim 1955', 'مسلم ١٩٥٥', 'Mouslim 1955')),
                { list: [
                    t('Do not sharpen the knife in front of the animal, nor slaughter one in front of another.', 'لا تُحِدّ الشفرة أمامها، ولا تذبح واحدة أمام الأخرى.', 'N’aiguise pas le couteau devant la bête, et n’en abats pas une devant une autre.'),
                    t('Give it water, lay it down gently, and be quick.', 'اسقها، وأضجعها برفق، وأسرع.', 'Donne-lui à boire, couche-la doucement, et sois rapide.')
                ] }
            ]
        },
        {
            id: 'home', icon: 'cottage', title: t('Pets and pests', 'الحيوانات الأليفة والمؤذية', 'Animaux de compagnie et nuisibles'),
            blocks: [
                { list: [
                    t('Cats may live in the house; their saliva does not make water impure.', 'القطط تعيش في البيت، وسؤرها طاهر.', 'Les chats peuvent vivre à la maison ; leur salive ne rend pas l’eau impure.'),
                    t('A dog may be kept for guarding, herding or hunting, not as a house pet; it is still owed kindness.', 'يُقتنى الكلب للحراسة والماشية والصيد لا للزينة، وله حق الرحمة.', 'Un chien peut être gardé pour la garde, le troupeau ou la chasse, pas comme animal d’intérieur ; il a droit à la bonté.'),
                    t('A bird in a cage: feed it, clean it, and give it room.', 'الطائر في القفص: أطعمه ونظّف مكانه ووسّع عليه.', 'Un oiseau en cage : nourris-le, nettoie-le, donne-lui de l’espace.'),
                    t('Harmful creatures — the five named in the hadith: the crow, the kite, the scorpion, the rat and the rabid dog — may be killed, even in the sanctuary (Bukhari 1829), quickly and without torture.', 'المؤذيات، ومنها الخمس المذكورة في الحديث: الغراب والحدأة والعقرب والفأرة والكلب العقور، تُقتل ولو في الحرم (البخاري ١٨٢٩)، بسرعة وبلا تعذيب.', 'Les nuisibles — les cinq cités dans le hadith : le corbeau, le milan, le scorpion, le rat et le chien enragé — peuvent être tués, même dans le sanctuaire (Boukhari 1829), vite et sans torture.')
                ] },
                { links: [
                    { href: '/al-islam-wal-bia/', icon: 'eco', label: t('Islam and the environment', 'الإسلام والبيئة', 'L’islam et l’environnement') },
                    { href: '/al-udhiya/', icon: 'restaurant', label: t('The sacrifice', 'الأضحية', 'Le sacrifice') }
                ] }
            ]
        }
    ]
};

makeGuideApp('rifq', DOC, { ar: 'الرفق بالحيوان', en: 'Kindness to animals', fr: 'La bonté envers les animaux' }, { saveProgress });
