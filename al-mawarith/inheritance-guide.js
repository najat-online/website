// The inheritance guide: why the shares were fixed by Allah, what is paid before them, who
// inherits and how much, the residuaries, blocking, ʿawl and radd, why a son takes twice a
// daughter, and worked examples. The positions are those of the majority of scholars; where
// the schools differ and it changes the result, it is said.
// Hadith texts are copied from /api/hadith (Bukhari, Abu Dawud); verses come from /api/quran
// through <bb-verse-quote>. The examples are divided by faraid.js, not written by hand.
const t = (en, ar, fr) => ({ en, ar, fr });

export const ESTATE = { amount: 120000, currency: '€' };

export const DISCLAIMER = t(
    'This follows the majority of Sunni scholars for the common heirs. Real estates can involve rarer heirs, disputes or the law of your country: confirm with a scholar or an Islamic court before dividing.',
    'ما يلي على قول جمهور أهل السنة في الورثة المعتادين. وقد تشتمل التركات على ورثة نادرين أو نزاع أو قوانين بلدك: فاستوثق من عالم أو محكمة شرعية قبل القسمة.',
    'Ce qui suit suit la majorité des savants sunnites pour les héritiers courants. Une succession réelle peut comporter des héritiers plus rares, des litiges ou la loi de votre pays : vérifiez auprès d’un savant ou d’un tribunal islamique avant de partager.'
);

export const SECTIONS = [
    {
        id: 'why', icon: 'balance',
        title: t('Why the shares matter', 'أهمية علم المواريث', 'Pourquoi les parts comptent'),
        blocks: [
            { p: t(
                'Inheritance is one of the few matters the Quran details itself, down to the fractions. Allah did not leave the division of wealth to the feelings of the dying or to the strength of the heirs: He named who inherits and how much, so that the weak — women, children, the elderly — receive their right and families are not torn apart.',
                'علم الفرائض من القليل الذي فصّله القرآن بنفسه حتى بلغ الكسور. لم يترك الله قسمة المال لهوى المورِّث ولا لقوة الورثة، بل سمّى من يرث وكم يرث، ليأخذ الضعفاء — النساء والصغار والكبار — حقهم، ولا تتقطع الأرحام.',
                'L’héritage est l’une des rares questions que le Coran détaille lui-même, jusqu’aux fractions. Allah n’a pas laissé le partage aux sentiments du mourant ni à la force des héritiers : Il a nommé qui hérite et combien, pour que les faibles — femmes, enfants, personnes âgées — reçoivent leur droit et que les familles ne se déchirent pas.'
            ) },
            { verse: [4, 7] },
            { p: t('After setting out the shares, Allah calls them His limits:', 'وبعد أن بيّن الأنصبة سمّاها حدوده:', 'Après avoir fixé les parts, Allah les appelle Ses limites :') },
            { verse: [4, 13, 14] },
            { hadith: t(
                '“Give the fixed shares to those entitled to them; what remains is for the nearest male relative.”',
                '«أَلْحِقُوا الْفَرَائِضَ بِأَهْلِهَا، فَمَا بَقِيَ فَهْوَ لأَوْلَى رَجُلٍ ذَكَرٍ»',
                '« Donnez les parts fixées à ceux qui y ont droit ; ce qui reste revient au plus proche parent masculin. »'
            ), ref: t('Bukhari 6732', 'رواه البخاري (6732)', 'Boukhari 6732') }
        ]
    },
    {
        id: 'before', icon: 'receipt_long',
        title: t('What is paid first', 'ما يُقدَّم على القسمة', 'Ce qui passe avant le partage'),
        blocks: [
            { p: t('Four things are taken from what the deceased left, in this order:', 'يُخرج من التركة أربعة أشياء على هذا الترتيب:', 'Quatre choses sont prélevées sur ce que le défunt a laissé, dans cet ordre :') },
            { list: [
                t('Funeral and burial costs, at a reasonable level.', 'تجهيز الميت ودفنه بالمعروف.', 'Les frais de funérailles et d’enterrement, raisonnables.'),
                t('Debts: to people, and to Allah such as an unpaid zakat or a vowed expiation.', 'الديون: ديون الناس، وديون الله كالزكاة الواجبة والكفارات.', 'Les dettes : envers les gens, et envers Allah comme une zakat ou une expiation non payées.'),
                t('The bequest (wasiyya), at most one third of what remains, and never to an heir.', 'الوصية، في حدود ثلث الباقي، ولا وصية لوارث.', 'Le legs (wasiyya), au plus un tiers du reste, et jamais à un héritier.'),
                t('What is left is divided among the heirs.', 'ثم يُقسم الباقي على الورثة.', 'Le reste est partagé entre les héritiers.')
            ], ordered: true },
            { p: t('The Quran repeats after each share: “after any bequest he made or debt”.', 'ويكرر القرآن بعد الأنصبة: ﴿مِن بَعْدِ وَصِيَّةٍ يُوصِي بِهَا أَوْ دَيْنٍ﴾ [النساء: 11].', 'Le Coran répète après chaque part : « après exécution du testament qu’il aura fait ou paiement d’une dette » [4:11].') },
            { hadith: t(
                'Saʿd ibn Abi Waqqas asked to leave all, then half of his wealth in charity; the Prophet ﷺ refused, and said of a third: “A third, and a third is a lot. Leaving your heirs rich is better than leaving them poor, begging from people.”',
                'استأذن سعد بن أبي وقاص أن يوصي بماله كله ثم بشطره، فأبى النبي ﷺ، وقال في الثلث: «فَالثُّلُثُ، وَالثُّلُثُ كَثِيرٌ، إِنَّكَ أَنْ تَدَعَ وَرَثَتَكَ أَغْنِيَاءَ خَيْرٌ مِنْ أَنْ تَدَعَهُمْ عَالَةً يَتَكَفَّفُونَ النَّاسَ»',
                'Saʿd ibn Abi Waqqas demanda à léguer tous ses biens, puis la moitié ; le Prophète ﷺ refusa, et dit du tiers : « Le tiers, et le tiers c’est beaucoup. Laisser tes héritiers riches vaut mieux que les laisser pauvres, tendant la main aux gens. »'
            ), ref: t('Bukhari 2742', 'رواه البخاري (2742)', 'Boukhari 2742') },
            { hadith: t('“Allah has given everyone who has a right his right, so there is no bequest for an heir.”', '«إِنَّ اللَّهَ قَدْ أَعْطَى كُلَّ ذِي حَقٍّ حَقَّهُ فَلاَ وَصِيَّةَ لِوَارِثٍ»', '« Allah a donné à chaque ayant droit son droit : pas de legs pour un héritier. »'),
              ref: t('Abu Dawud 2870, from Abu Umama (hasan sahih, al-Albani)', 'رواه أبو داود (2870) عن أبي أمامة، وصححه الألباني', 'Abou Daoud 2870, d’Abou Oumama (hasan sahih selon al-Albani)') }
        ]
    },
    {
        id: 'who', icon: 'diversity_1',
        title: t('Who inherits', 'من يرث', 'Qui hérite'),
        blocks: [
            { p: t(
                'Three ties make a person an heir: kinship, a valid marriage, and the bond of freeing a slave (walaʾ). Three things prevent it: killing the deceased unjustly, slavery, and a difference of religion.',
                'أسباب الإرث ثلاثة: النسب، والنكاح الصحيح، والولاء. وموانعه ثلاثة: القتل بغير حق، والرق، واختلاف الدين.',
                'Trois liens font hériter : la parenté, un mariage valide et le lien d’affranchissement (walaʾ). Trois choses l’empêchent : avoir tué injustement le défunt, l’esclavage et la différence de religion.'
            ) },
            { hadith: t('“A Muslim does not inherit from a disbeliever, nor a disbeliever from a Muslim.”', '«لاَ يَرِثُ الْمُسْلِمُ الْكَافِرَ، وَلاَ الْكَافِرُ الْمُسْلِمَ»', '« Le musulman n’hérite pas du mécréant, ni le mécréant du musulman. »'),
              ref: t('Bukhari 6764', 'رواه البخاري (6764)', 'Boukhari 6764') },
            { p: t(
                'Heirs take in two ways. The sharers (ashab al-furud) receive a fraction named in the Quran or the Sunnah. The residuaries (ʿasaba) receive what the sharers leave. A father, or a grandfather, can be both.',
                'والورثة نوعان: أصحاب الفروض، يأخذون نصيباً مقدّراً في الكتاب أو السنة، والعصبة، يأخذون ما أبقت الفروض. وقد يجمع الأب والجد بين الأمرين.',
                'Les héritiers prennent de deux façons. Les ayants part (ashab al-furud) reçoivent une fraction nommée par le Coran ou la Sunna. Les résiduaires (ʿasaba) reçoivent ce que laissent les ayants part. Le père, ou le grand-père, peut être les deux.'
            ) }
        ]
    },
    {
        id: 'shares', icon: 'pie_chart',
        title: t('The fixed shares', 'الفروض المقدّرة', 'Les parts fixées'),
        blocks: [
            { p: t('Six fractions are named in the Quran: ½, ¼, ⅛, ⅔, ⅓ and ⅙.', 'الفروض في كتاب الله ستة: النصف، والربع، والثمن، والثلثان، والثلث، والسدس.', 'Six fractions sont nommées dans le Coran : ½, ¼, ⅛, ⅔, ⅓ et ⅙.') },
            { verse: [4, 11] },
            { verse: [4, 12] },
            { verse: [4, 176] },
            { h: t('Who takes what', 'من يأخذ كل فرض', 'Qui prend quoi') },
            { list: [
                t('Husband: ½ if she left no child (or son’s child); ¼ if she did.', 'الزوج: النصف إن لم يكن لها ولد ولا ولد ابن، والربع إن كان.', 'Le mari : ½ si elle n’a laissé aucun enfant (ni enfant de fils) ; ¼ sinon.'),
                t('Wife (or wives, shared): ¼ if he left no child; ⅛ if he did.', 'الزوجة (أو الزوجات يشتركن): الربع إن لم يكن له ولد، والثمن إن كان.', 'L’épouse (ou les épouses, en partage) : ¼ s’il n’a laissé aucun enfant ; ⅛ sinon.'),
                t('Daughter: ½ alone; two or more share ⅔. With a son, she takes half of what he takes.', 'البنت: النصف إن انفردت، وللبنتين فأكثر الثلثان، ومع الابن لها نصف ما له.', 'La fille : ½ seule ; deux ou plus partagent ⅔. Avec un fils, elle prend la moitié de ce qu’il prend.'),
                t('Son’s daughter: like a daughter when there is none; ⅙ beside one daughter, to complete ⅔ (Bukhari 6736).', 'بنت الابن: كالبنت عند عدمها، ولها السدس مع البنت الواحدة تكملة للثلثين (البخاري 6736).', 'Fille du fils : comme une fille s’il n’y en a pas ; ⅙ à côté d’une seule fille, pour compléter ⅔ (Boukhari 6736).'),
                t('Father: ⅙ with a son; ⅙ and the rest with only daughters; the rest with no child.', 'الأب: السدس مع الابن، والسدس والباقي مع البنات فقط، والباقي إن لم يكن ولد.', 'Le père : ⅙ avec un fils ; ⅙ et le reste avec seulement des filles ; le reste sans enfant.'),
                t('Mother: ⅙ with a child or two siblings or more; otherwise ⅓ — or ⅓ of what the spouse leaves when the heirs are a spouse and both parents.', 'الأم: السدس مع الولد أو الاثنين فأكثر من الإخوة، وإلا فالثلث، أو ثلث الباقي بعد فرض أحد الزوجين في العُمَريّتين.', 'La mère : ⅙ avec un enfant ou deux frères et sœurs ou plus ; sinon ⅓ — ou ⅓ de ce que laisse le conjoint quand les héritiers sont un conjoint et les deux parents.'),
                t('Grandmother(s): ⅙, shared if there are two.', 'الجدة أو الجدتان: السدس يشتركن فيه.', 'Grand-mère(s) : ⅙, partagé s’il y en a deux.'),
                t('Full sister: ½ alone, two or more ⅔, when there is no child, father or brother.', 'الأخت الشقيقة: النصف إن انفردت، وللثنتين فأكثر الثلثان، إذا لم يكن ولد ولا أب ولا أخ.', 'Sœur germaine : ½ seule, deux ou plus ⅔, s’il n’y a ni enfant, ni père, ni frère.'),
                t('Paternal half-sister: like a full sister when there is none; ⅙ beside one full sister.', 'الأخت لأب: كالشقيقة عند عدمها، ولها السدس مع الشقيقة الواحدة.', 'Demi-sœur paternelle : comme une sœur germaine s’il n’y en a pas ; ⅙ à côté d’une seule sœur germaine.'),
                t('Maternal brothers and sisters: ⅙ for one, ⅓ for two or more, shared equally between men and women (4:12).', 'الإخوة لأم: السدس للواحد، والثلث للاثنين فأكثر، ذكرهم وأنثاهم سواء (النساء: 12).', 'Frères et sœurs utérins : ⅙ pour un, ⅓ pour deux ou plus, partagé à égalité entre hommes et femmes (4:12).')
            ] }
        ]
    },
    {
        id: 'asaba', icon: 'call_split',
        title: t('The residuaries and blocking', 'العصبة والحجب', 'Les résiduaires et l’exclusion'),
        blocks: [
            { p: t(
                'What the sharers leave goes to the nearest male relative, in this order: sons, then sons’ sons, then the father, then the grandfather, then full brothers, then paternal half-brothers, then nephews and uncles. The nearest takes all and the farther takes nothing.',
                'ما أبقت الفروض فلأولى رجل ذكر، على هذا الترتيب: الأبناء، ثم أبناء الأبناء، ثم الأب، ثم الجد، ثم الإخوة الأشقاء، ثم الإخوة لأب، ثم أبناؤهم، ثم الأعمام. فالأقرب يحوز الباقي، ولا شيء للأبعد.',
                'Ce que laissent les ayants part va au plus proche parent masculin, dans cet ordre : fils, puis fils du fils, puis père, puis grand-père, puis frères germains, puis demi-frères paternels, puis neveux et oncles. Le plus proche prend tout et le plus éloigné rien.'
            ) },
            { list: [
                t('A son makes his sisters residuaries with him: each son takes twice a daughter. The same for a son’s son with son’s daughters, and a brother with his sisters.', 'العصبة بالغير: الابن يعصّب أخواته، للذكر مثل حظ الأنثيين، وكذلك ابن الابن مع بنات الابن، والأخ مع أخواته.', 'Le fils rend ses sœurs résiduaires avec lui : chaque fils prend le double d’une fille. De même le fils du fils avec les filles du fils, et le frère avec ses sœurs.'),
                t('Sisters with daughters: when the deceased left daughters and sisters but no brother, the sisters take what the daughters leave (Bukhari 6736).', 'العصبة مع الغير: الأخوات مع البنات عصبات، يأخذن ما أبقت البنات إذا لم يكن أخ (البخاري 6736).', 'Les sœurs avec les filles : s’il a laissé des filles et des sœurs mais pas de frère, les sœurs prennent ce que laissent les filles (Boukhari 6736).')
            ] },
            { hadith: t(
                'Ibn Masʿud, asked about a daughter, a son’s daughter and a sister, said: “I judge in it as the Prophet ﷺ judged: the daughter a half, the son’s daughter a sixth to complete the two thirds, and what remains is for the sister.”',
                'سُئل ابن مسعود عن ابنة وابنة ابن وأخت، فقال: «أَقْضِي فِيهَا بِمَا قَضَى النَّبِيُّ ﷺ: لِلاِبْنَةِ النِّصْفُ، وَلاِبْنَةِ ابْنٍ السُّدُسُ تَكْمِلَةَ الثُّلُثَيْنِ، وَمَا بَقِيَ فَلِلأُخْتِ»',
                'Interrogé sur une fille, une fille du fils et une sœur, Ibn Masʿud dit : « Je juge comme le Prophète ﷺ a jugé : à la fille la moitié, à la fille du fils un sixième pour compléter les deux tiers, et ce qui reste à la sœur. »'
            ), ref: t('Bukhari 6736', 'رواه البخاري (6736)', 'Boukhari 6736') },
            { h: t('Blocking (hijb)', 'الحجب', 'L’exclusion (hijb)') },
            { list: [
                t('A son blocks his own children, the brothers and sisters of every kind, nephews and uncles.', 'الابن يحجب أبناء الابن والإخوة بأنواعهم وأبناءهم والأعمام.', 'Le fils exclut ses propres enfants, les frères et sœurs de toute sorte, neveux et oncles.'),
                t('The father blocks the grandfather, the father’s mother and all brothers and sisters.', 'الأب يحجب الجد والجدة لأب والإخوة جميعاً.', 'Le père exclut le grand-père, la mère du père et tous les frères et sœurs.'),
                t('The mother blocks every grandmother.', 'الأم تحجب الجدات.', 'La mère exclut toutes les grand-mères.'),
                t('Any child or grandchild through a son, the father or the grandfather blocks the maternal brothers and sisters.', 'الإخوة لأم يحجبهم الفرع الوارث ذكراً أو أنثى، والأب والجد.', 'Tout enfant ou petit-enfant par un fils, le père ou le grand-père exclut les frères et sœurs utérins.'),
                t('Two daughters block the son’s daughters, unless a son’s son makes them residuaries; a full brother blocks paternal half-siblings.', 'البنتان تحجبان بنات الابن إلا أن يعصّبهن ابن ابن، والأخ الشقيق يحجب الإخوة لأب.', 'Deux filles excluent les filles du fils, sauf si un fils du fils les rend résiduaires ; un frère germain exclut les demi-frères et sœurs paternels.'),
                t('Spouses, parents, sons and daughters are never blocked; others can only reduce their share.', 'الزوجان والأبوان والابن والبنت لا يُحجبون أبداً، وإنما يُنقص نصيبهم.', 'Conjoints, parents, fils et filles ne sont jamais exclus ; on ne peut que réduire leur part.')
            ] },
            { note: t(
                'The grandfather with brothers and sisters: Abu Bakr, Ibn ʿAbbas and Abu Hanifa make him block them like the father, as this calculator does; Zayd ibn Thabit, followed by Malik, al-Shafiʿi and Ahmad, has him share with them. In al-Mushtaraka (husband, mother, two maternal siblings or more, full brothers), Malik and al-Shafiʿi let the full brothers share the maternal third; Abu Hanifa and Ahmad do not, as here.',
                'الجد مع الإخوة: يحجبهم كالأب عند أبي بكر وابن عباس وأبي حنيفة، وعليه هذه الحاسبة؛ ويقاسمهم عند زيد بن ثابت ومالك والشافعي وأحمد. وفي المشتركة (زوج وأم وإخوة لأم اثنان فأكثر وإخوة أشقاء) يُشرَّك الأشقاء في ثلث الإخوة لأم عند مالك والشافعي، ولا يُشرَّكون عند أبي حنيفة وأحمد، وعليه الحاسبة.',
                'Le grand-père avec des frères et sœurs : selon Abou Bakr, Ibn ʿAbbas et Abou Hanifa il les exclut comme le père, ce que fait ce calculateur ; selon Zayd ibn Thabit, suivi par Malik, al-Shafiʿi et Ahmad, il partage avec eux. Dans al-Mushtaraka (mari, mère, deux utérins ou plus, frères germains), Malik et al-Shafiʿi font partager aux germains le tiers des utérins ; Abou Hanifa et Ahmad non, comme ici.'
            ) }
        ]
    },
    {
        id: 'awl', icon: 'tune',
        title: t('When the shares do not add up: ʿawl and radd', 'العَوْل والرَّدّ', 'Quand les parts ne tombent pas juste : ʿawl et radd'),
        blocks: [
            { p: t(
                'ʿAwl: sometimes the fixed shares add up to more than the whole estate — a husband’s ½ and two sisters’ ⅔ make 7/6. Every share is then reduced in the same proportion: the case is “raised” from 6 to 7, the husband taking 3/7 and the sisters 4/7. This is the judgment of ʿUmar, agreed by the Companions.',
                'العول: قد تزيد الفروض على التركة، كزوج له النصف وأختين لهما الثلثان، فالمجموع سبعة أسداس. فيُزاد أصل المسألة من ستة إلى سبعة، ويدخل النقص على الجميع بنسبة فروضهم: للزوج ثلاثة أسباع وللأختين أربعة. وبه قضى عمر ووافقه الصحابة.',
                'ʿAwl : parfois les parts fixées dépassent la succession entière — le ½ d’un mari et les ⅔ de deux sœurs font 7/6. Chaque part est alors réduite dans la même proportion : le cas « monte » de 6 à 7, le mari prenant 3/7 et les sœurs 4/7. C’est le jugement de ʿOmar, approuvé par les Compagnons.'
            ) },
            { p: t(
                'Radd: sometimes the shares leave something and there is no residuary — a mother and a daughter take ⅙ and ½. The surplus goes back to the sharers in proportion (here ¼ and ¾), but not to a spouse, unless the spouse is the only heir (the view of most later scholars).',
                'الرد: قد تقصر الفروض عن التركة ولا عاصب، كأم وبنت لهما السدس والنصف. فيُرد الباقي على أصحاب الفروض بنسبة فروضهم (هنا الربع وثلاثة أرباع)، ولا يُرد على الزوجين، إلا إذا انفرد أحدهما على ما عليه أكثر المتأخرين.',
                'Radd : parfois les parts laissent un reste sans résiduaire — une mère et une fille prennent ⅙ et ½. Le surplus revient aux ayants part en proportion (ici ¼ et ¾), mais pas au conjoint, sauf s’il est seul héritier (avis de la plupart des savants tardifs).'
            ) },
            { p: t(
                'Al-ʿUmariyyatan: when the heirs are a spouse, the father and the mother, the mother takes a third of what the spouse leaves, so that the father keeps twice her share — the ruling of ʿUmar.',
                'العُمَريّتان: إذا كان الورثة زوجاً أو زوجة مع الأب والأم، أخذت الأم ثلث الباقي بعد فرض الزوج، ليبقى للأب مثلا حظها، وبه قضى عمر.',
                'Al-ʿUmariyyatan : quand les héritiers sont un conjoint, le père et la mère, la mère prend un tiers de ce que laisse le conjoint, pour que le père garde le double de sa part — jugement de ʿOmar.'
            ) }
        ]
    },
    {
        id: 'double', icon: 'diversity_3',
        title: t('Why a son takes twice a daughter', 'لماذا للذكر مثل حظ الأنثيين', 'Pourquoi le fils prend le double de la fille'),
        blocks: [
            { p: t(
                'The rule “to the male, the like of the share of two females” (4:11) is tied to duties, not to worth. A man must pay the dowry, house and fully maintain his wife and children, and often his parents; a woman keeps all she inherits, owes no one her money, and is maintained by her father, husband or son.',
                'قاعدة ﴿لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ﴾ مرتبطة بالتكاليف لا بالقيمة: فالرجل يدفع المهر، وينفق على زوجته وأولاده سكناً وطعاماً، وكثيراً على والديه، والمرأة تحفظ ما ورثته كله، لا تُلزم بالنفقة على أحد، وينفق عليها أبوها أو زوجها أو ابنها.',
                'La règle « au garçon, une part équivalente à celle de deux filles » (4:11) tient aux devoirs, non à la valeur. L’homme doit payer la dot, loger et entretenir entièrement son épouse et ses enfants, et souvent ses parents ; la femme garde tout ce qu’elle hérite, ne doit son argent à personne, et est entretenue par son père, son mari ou son fils.'
            ) },
            { p: t(
                'It is not a general rule: the mother and the father each take ⅙ when there are children; maternal brothers and sisters share equally; a single daughter (½) takes three times the father (⅙); and in many cases a woman inherits where a man of the same degree does not.',
                'وليست قاعدة عامة: فالأم والأب لكل منهما السدس مع الولد، والإخوة لأم يقتسمون بالسوية، والبنت الواحدة (النصف) تأخذ ثلاثة أضعاف الأب (السدس)، وفي حالات كثيرة ترث المرأة ولا يرث الرجل الذي في درجتها.',
                'Ce n’est pas une règle générale : la mère et le père prennent chacun ⅙ quand il y a des enfants ; frères et sœurs utérins partagent à égalité ; une fille seule (½) prend trois fois le père (⅙) ; et dans bien des cas une femme hérite là où un homme du même degré n’hérite pas.'
            ) }
        ]
    },
    {
        id: 'examples', icon: 'groups',
        title: t('Worked examples', 'أمثلة محلولة', 'Exemples résolus'),
        blocks: [
            { p: t('Each example divides a net estate of {estate}. The shares are computed by the calculator, so you can repeat them there.', 'كل مثال يقسم تركة صافية قدرها {estate}. الأنصبة تحسبها الحاسبة نفسها، فيمكنك إعادتها فيها.', 'Chaque exemple partage une succession nette de {estate}. Les parts sont calculées par le calculateur : vous pouvez les y refaire.'), estate: true },
            { examples: [
                { id: 'family', title: t('A man leaves a wife, two sons and a daughter', 'رجل ترك زوجة وابنين وبنتاً', 'Un homme laisse une épouse, deux fils et une fille'), heirs: { wife: 1, son: 2, daughter: 1 },
                  note: t('The wife takes ⅛ because there are children; the children share the rest, each son twice the daughter.', 'للزوجة الثمن لوجود الولد، والباقي للأولاد للذكر مثل حظ الأنثيين.', 'L’épouse prend ⅛ car il y a des enfants ; les enfants partagent le reste, chaque fils le double de la fille.') },
                { id: 'parents', title: t('A woman leaves her husband, her mother and two daughters', 'امرأة تركت زوجاً وأماً وبنتين', 'Une femme laisse son mari, sa mère et deux filles'), heirs: { husband: 1, mother: 1, daughter: 2 },
                  note: t('¼ + ⅙ + ⅔ = 13/12: more than the estate, so the case is raised from 12 to 13 (ʿawl).', 'الربع والسدس والثلثان = ثلاثة عشر من اثني عشر: فتعول المسألة من ١٢ إلى ١٣.', '¼ + ⅙ + ⅔ = 13/12 : plus que la succession, le cas monte de 12 à 13 (ʿawl).') },
                { id: 'ibnmasud', title: t('A daughter, a son’s daughter and a sister', 'بنت وبنت ابن وأخت شقيقة', 'Une fille, une fille du fils et une sœur'), heirs: { daughter: 1, granddaughter: 1, sister: 1 },
                  note: t('The case judged by the Prophet ﷺ (Bukhari 6736): ½, ⅙ to complete ⅔, and the sister takes the rest.', 'قضاء النبي ﷺ (البخاري 6736): النصف، والسدس تكملة الثلثين، والباقي للأخت.', 'Le cas jugé par le Prophète ﷺ (Boukhari 6736) : ½, ⅙ pour compléter ⅔, et la sœur prend le reste.') },
                { id: 'umariyya', title: t('A man leaves his wife and both parents', 'رجل ترك زوجة وأباً وأماً', 'Un homme laisse son épouse et ses deux parents'), heirs: { wife: 1, father: 1, mother: 1 },
                  note: t('One of al-ʿUmariyyatan: the mother takes ⅓ of what is left after the wife’s ¼, that is ¼ of the estate.', 'إحدى العُمَريّتين: للأم ثلث الباقي بعد ربع الزوجة، أي ربع التركة.', 'L’une des ʿUmariyyatan : la mère prend ⅓ de ce qui reste après le ¼ de l’épouse, soit ¼ de la succession.') },
                { id: 'radd', title: t('A woman leaves her mother and a daughter', 'امرأة تركت أماً وبنتاً', 'Une femme laisse sa mère et une fille'), heirs: { mother: 1, daughter: 1 },
                  note: t('⅙ + ½ leave ⅓ with no residuary: it is returned to them in proportion (radd), giving ¼ and ¾.', 'السدس والنصف يبقى بعدهما الثلث ولا عاصب، فيُرد عليهما بنسبة فرضيهما: ربع وثلاثة أرباع.', '⅙ + ½ laissent ⅓ sans résiduaire : il leur est rendu en proportion (radd), soit ¼ et ¾.') }
            ] }
        ]
    },
    {
        id: 'faq', icon: 'help',
        title: t('Questions', 'أسئلة شائعة', 'Questions'),
        blocks: [
            { h: t('Can I leave my wealth to anyone in a will?', 'هل أوصي بمالي لمن أشاء؟', 'Puis-je léguer mes biens à qui je veux ?') },
            { p: t('Up to one third, to people who are not your heirs. The rest follows the shares, and a will cannot deprive an heir. Writing down what you owe and what is owed to you is part of it.', 'في حدود الثلث، ولغير الورثة. والباقي على الفرائض، ولا تحرم الوصية وارثاً. ومن الوصية أن تكتب ما لك وما عليك.', 'Jusqu’à un tiers, à des personnes qui ne sont pas vos héritiers. Le reste suit les parts, et un testament ne peut priver un héritier. Écrire ce que vous devez et ce qu’on vous doit en fait partie.') },
            { h: t('Can I give my wealth away while I am alive?', 'هل أهب مالي في حياتي؟', 'Puis-je donner mes biens de mon vivant ?') },
            { p: t('A healthy person may give gifts, but must be fair between his children; a gift made in the final illness counts like a bequest, limited to a third.', 'للصحيح أن يهب، مع العدل بين أولاده، وما وهبه في مرض الموت حكمه حكم الوصية لا يتجاوز الثلث.', 'Une personne en bonne santé peut donner, mais doit être juste entre ses enfants ; un don fait pendant la dernière maladie compte comme un legs, limité au tiers.') },
            { h: t('Do daughters inherit when there are no sons?', 'هل ترث البنات إذا لم يكن ابن؟', 'Les filles héritent-elles s’il n’y a pas de fils ?') },
            { p: t('Yes: one daughter takes ½, two or more ⅔, and with the radd they can take everything that the other sharers leave.', 'نعم: للواحدة النصف، وللاثنتين فأكثر الثلثان، وبالرد قد يأخذن كل ما أبقت الفروض.', 'Oui : une fille prend ½, deux ou plus ⅔, et par le radd elles peuvent prendre tout ce que laissent les autres ayants part.') },
            { h: t('What about relatives not listed here?', 'وماذا عن الأقارب غير المذكورين؟', 'Et les parents non listés ici ?') },
            { p: t('Nephews, uncles and cousins inherit as residuaries when none of the heirs above remains; when there is no heir at all, relatives through women (dhawu al-arham) inherit, by the view of Abu Hanifa and Ahmad. The calculator shows that part as “remains”.', 'أبناء الإخوة والأعمام وأبناؤهم يرثون بالتعصيب إذا لم يبق أحد ممن سبق، فإن لم يكن وارث ورث ذوو الأرحام عند أبي حنيفة وأحمد. وتُظهر الحاسبة هذا الجزء باسم «الباقي».', 'Neveux, oncles et cousins héritent comme résiduaires quand aucun des héritiers ci-dessus ne reste ; sans aucun héritier, les parents par les femmes (dhawu al-arham) héritent selon Abou Hanifa et Ahmad. Le calculateur affiche cette part comme « reste ».') },
            { h: t('Is the calculator enough to divide an estate?', 'هل تكفي الحاسبة لقسمة التركة؟', 'Le calculateur suffit-il pour partager une succession ?') },
            { p: t('No. It covers the common heirs accurately, but confirm with a scholar or an Islamic court, who will also check debts, bequests, gifts and the law of your country.', 'لا. فهي تحسب الورثة المعتادين بدقة، لكن استوثق من عالم أو محكمة شرعية، فهم ينظرون أيضاً في الديون والوصايا والهبات وقوانين بلدك.', 'Non. Il traite exactement les héritiers courants, mais vérifiez auprès d’un savant ou d’un tribunal islamique, qui examinera aussi dettes, legs, dons et la loi de votre pays.') }
        ]
    }
];
