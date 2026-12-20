import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Custody and child support after a divorce: the child's good first, the mother's priority (Abu Dawud 2276) and
// its order, the ages by school, the child's choice (Abu Dawud 2277), visiting, and the father's support (65:6–7).
// The agreed rulings, with the main differences noted; local courts decide in practice. Hadith numbers checked in
// /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('A divorce ends a marriage, not a family. Custody and support are arranged around one question: what is best for the child, in this world and the next.',
        'الطلاق ينهي زواجًا لا أسرة. والحضانة والنفقة تُرتّب حول سؤال واحد: ما الأصلح للولد في دنياه وآخرته؟',
        'Un divorce met fin à un mariage, non à une famille. La garde et la pension s’organisent autour d’une question : qu’est-ce qui est le mieux pour l’enfant, ici-bas et dans l’au-delà ?'),
    sections: [
        {
            id: 'mother', icon: 'family_restroom', title: t('The mother first', 'الأم أولى', 'La mère d’abord'),
            blocks: [
                H('A woman said: “O Messenger of Allah, my womb was a vessel for this son of mine, my breast a drink for him and my lap a shelter, and his father has divorced me and wants to take him from me.” He said: “You have more right to him as long as you do not remarry.”', 'قالت امرأة: يا رسول الله، إن ابني هذا كان بطني له وعاء، وثديي له سقاء، وحجري له حواء، وإن أباه طلّقني وأراد أن ينتزعه مني. فقال: «أَنْتِ أَحَقُّ بِهِ مَا لَمْ تَنْكِحِي».', 'Une femme dit : « Ô Messager d’Allah, mon ventre fut un réceptacle pour mon fils, mon sein une boisson et mon giron un abri ; son père m’a répudiée et veut me le prendre. » Il dit : « Tu as plus de droit sur lui tant que tu ne te remaries pas. »',
                    t('Abu Dawud 2276 (ʿAbd Allah ibn ʿAmr)', 'أبو داود ٢٢٧٦ (عبد الله بن عمرو)', 'Abou Daoud 2276 (ʿAbd Allah ibn ʿAmr)')),
                H('In the dispute over the daughter of Hamza, he ﷺ gave her to her maternal aunt and said: “The maternal aunt is in the place of the mother.”', 'في الخصام على ابنة حمزة قضى بها ﷺ لخالتها وقال: «الْخَالَةُ بِمَنْزِلَةِ الْأُمِّ».', 'Dans le différend sur la fille de Hamza, il ﷺ la confia à sa tante maternelle et dit : « La tante maternelle tient la place de la mère. »',
                    t('Bukhari 2699 (al-Baraʾ)', 'البخاري ٢٦٩٩ (البراء)', 'Boukhari 2699 (al-Baraʾ)')),
                { list: [
                    t('Young children stay with the mother, then usually her mother, then the father’s mother or the maternal aunt, by the order of each school.', 'الصغير عند أمه، ثم غالبًا أمها، ثم أم الأب أو الخالة، على ترتيب كل مذهب.', 'Les jeunes enfants restent avec la mère, puis en général sa mère, puis la mère du père ou la tante maternelle, selon l’ordre de chaque école.'),
                    t('The custodian must be sane, trustworthy, able to raise the child, and a Muslim for a Muslim child in the view of many scholars.', 'ويُشترط في الحاضن العقل والأمانة والقدرة على التربية، والإسلام للمحضون المسلم عند كثير من العلماء.', 'Le gardien doit être sain d’esprit, digne de confiance, capable d’élever l’enfant, et musulman pour un enfant musulman selon beaucoup de savants.'),
                    t('If the mother remarries a man who is a stranger to the child, most scholars move custody to the next in line; the court looks at the child’s good.', 'إن تزوجت الأم أجنبيًّا عن الولد انتقلت الحضانة عند أكثر العلماء إلى من يليها، والقاضي ينظر في مصلحة الولد.', 'Si la mère se remarie avec un homme étranger à l’enfant, la plupart des savants passent la garde au suivant ; le juge regarde le bien de l’enfant.')
                ] }
            ]
        },
        {
            id: 'age', icon: 'schedule', title: t('Until what age', 'إلى متى', 'Jusqu’à quel âge'),
            blocks: [
                { steps: [
                    { title: t('Hanafi', 'الحنفية', 'Hanafite'), text: t('A boy until about seven, a girl until about nine, then to the father.', 'الغلام إلى نحو السابعة، والجارية إلى نحو التاسعة، ثم إلى الأب.', 'Un garçon jusqu’à environ sept ans, une fille jusqu’à environ neuf, puis au père.') },
                    { title: t('Maliki', 'المالكية', 'Malikite'), text: t('A boy until puberty, a girl until she marries.', 'الغلام إلى البلوغ، والجارية حتى تتزوج.', 'Un garçon jusqu’à la puberté, une fille jusqu’à son mariage.') },
                    { title: t('Shafiʿi and Hanbali', 'الشافعية والحنابلة', 'Chafiʿite et hanbalite'), text: t('Until about seven; then a boy chooses between his parents. For a girl, the Shafiʿis give her the choice too; the Hanbalis give her to the father.', 'إلى نحو السابعة، ثم يُخيّر الغلام بين أبويه. والجارية يخيّرها الشافعية، ويجعلها الحنابلة عند الأب.', 'Jusqu’à environ sept ans ; ensuite le garçon choisit entre ses parents. Pour une fille, les chafiʿites lui donnent aussi le choix ; les hanbalites la confient au père.') }
                ] },
                H('A woman came, her husband wanting to take her son. The Prophet ﷺ said to the boy: “This is your father and this is your mother: take the hand of whichever you wish.” He took his mother’s hand, and she left with him.', 'جاءت امرأة وزوجها يريد أن يذهب بابنها، فقال النبي ﷺ للغلام: «هَذَا أَبُوكَ وَهَذِهِ أُمُّكَ، فَخُذْ بِيَدِ أَيِّهِمَا شِئْتَ»، فأخذ بيد أمه فانطلقت به.', 'Une femme vint, son mari voulant emmener son fils. Le Prophète ﷺ dit au garçon : « Voici ton père et voici ta mère : prends la main de qui tu veux. » Il prit la main de sa mère, et elle partit avec lui.',
                    t('Abu Dawud 2277 (Abu Hurayra)', 'أبو داود ٢٢٧٧ (أبو هريرة)', 'Abou Daoud 2277 (Abou Hourayra)')),
                { tip: t('Where you live, a family court usually decides. Bring these principles to the agreement, and choose together what keeps the child safe, close to both parents and to the religion.', 'في بلدك يقضي غالبًا قاضي الأسرة، فاحمل هذه المبادئ إلى الاتفاق، واختارا معًا ما يحفظ الولد ويقرّبه من أبويه ومن الدين.', 'Là où vous vivez, un juge aux affaires familiales décide en général. Apportez ces principes à l’accord, et choisissez ensemble ce qui protège l’enfant, le garde proche de ses deux parents et de la religion.') }
            ]
        },
        {
            id: 'support', icon: 'payments', title: t('Child support', 'النفقة', 'La pension'),
            blocks: [
                { verse: [65, 6, 7] },
                { list: [
                    t('The father provides food, clothing, housing, schooling and care for his children, by his means, whoever has custody.', 'ينفق الأب على أولاده طعامًا وكسوة وسكنًا وتعليمًا وعلاجًا بقدر سعته، أيًّا كان الحاضن.', 'Le père pourvoit à la nourriture, aux vêtements, au logement, à l’école et aux soins de ses enfants, selon ses moyens, quel que soit le gardien.'),
                    t('A mother who nurses is paid for it (65:6); many scholars also give the custodian a wage and housing for the child.', 'والمرضع لها أجرها (الطلاق ٦)، ويجعل كثير من العلماء للحاضنة أجرًا ومسكنًا للمحضون.', 'La mère qui allaite est rémunérée (65:6) ; beaucoup de savants donnent aussi au gardien un salaire et un logement pour l’enfant.'),
                    t('Withholding support to pressure the mother is a sin against the children; so is refusing visits to punish the father.', 'وحبس النفقة للضغط على الأم إثم في حق الأولاد، وكذلك منع الزيارة عقابًا للأب.', 'Retenir la pension pour faire pression sur la mère est un péché envers les enfants ; refuser les visites pour punir le père aussi.')
                ] }
            ]
        },
        {
            id: 'children', icon: 'child_care', title: t('The children first', 'الأولاد أولًا', 'Les enfants d’abord'),
            blocks: [
                { verse: [2, 233] },
                { list: [
                    t('“No mother shall be harmed because of her child, nor a father because of his child” (2:233): neither parent uses the child as a weapon.', '﴿لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا وَلَا مَوْلُودٌ لَهُ بِوَلَدِهِ﴾ (البقرة ٢٣٣): لا يتخذ أحدهما الولد سلاحًا.', '« Nulle mère ne sera lésée à cause de son enfant, ni le père à cause du sien » (2:233) : aucun parent n’utilise l’enfant comme une arme.'),
                    t('Never speak badly of the other parent in front of the children: they are half of each of you.', 'لا تذكر الطرف الآخر بسوء أمام الأولاد، فهم نصف من كلٍّ منكما.', 'Ne dites jamais de mal de l’autre parent devant les enfants : ils sont la moitié de chacun de vous.'),
                    t('The parent without custody visits regularly and is kept informed; grandparents keep their place.', 'ويزور غير الحاضن بانتظام ويُطلع على أحوالهم، ويبقى للأجداد مكانهم.', 'Le parent sans la garde rend visite régulièrement et reste informé ; les grands-parents gardent leur place.'),
                    t('Agree on the big things together: school, religion, health, travel.', 'اتفقا على الأمور الكبرى معًا: المدرسة والدين والصحة والسفر.', 'Mettez-vous d’accord ensemble sur les grandes choses : l’école, la religion, la santé, les voyages.')
                ] },
                { links: [
                    { href: '/at-talaq/', icon: 'heart_broken', label: t('Divorce', 'الطلاق', 'Le divorce') },
                    { href: '/hasibat-al-idda/', icon: 'calculate', label: t('ʿIdda calculator', 'حاسبة العدة', 'Calculateur de ʿidda') },
                    { href: '/tarbiyat-al-abna/', icon: 'family_restroom', label: t('Raising children', 'تربية الأبناء', 'Élever ses enfants') }] }
            ]
        }
    ]
};

makeGuideApp('hadana', DOC, { ar: 'الحضانة والنفقة', en: 'Custody and child support', fr: 'Garde et pension' }, { saveProgress });
