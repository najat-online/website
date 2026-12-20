import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Women in Islam: spiritual equality, knowledge, property and inheritance, marriage rights, family,
// modesty, work, and the difference between Islam and cultural abuse. Verses from /api/quran;
// hadith references checked in /api/hadith.
const DOC = {
    lead: t('The dignity, rights and responsibilities Islam gives women — and how to tell its teachings apart from culture.',
        'الكرامة والحقوق والمسؤوليات التي أعطاها الإسلام للمرأة، وكيف نميّز تعاليمه من العادات.',
        'La dignité, les droits et les responsabilités que l’islam donne aux femmes — et comment distinguer ses enseignements de la culture.'),
    sections: [
        {
            id: 'worth', icon: 'balance', title: t('Equal worth before Allah', 'سواءٌ في القيمة عند الله', 'Une même valeur devant Allah'),
            blocks: [
                { p: t('Men and women worship the same Lord, follow the same Book and answer for their own deeds. Reward is earned by faith and righteous action, not by being a man or a woman.',
                    'الرجل والمرأة يعبدان ربّاً واحداً، ويتبعان كتاباً واحداً، ويُحاسَب كلٌّ منهما على عمله. والجزاء بالإيمان والعمل الصالح، لا بالذكورة أو الأنوثة.',
                    'Hommes et femmes adorent le même Seigneur, suivent le même Livre et répondent de leurs propres actes. La récompense vient de la foi et des bonnes œuvres, non du fait d’être homme ou femme.') },
                { verse: [16, 97] }, { verse: [33, 35] }, { verse: [3, 195] }
            ]
        },
        {
            id: 'knowledge', icon: 'school', title: t('The right to learn', 'حق التعلّم', 'Le droit d’apprendre'),
            blocks: [
                { p: t('A Muslim woman has the right — and the duty — to learn what she needs to worship Allah and to know the rulings of her life. Knowledge also protects her from those who present culture or personal opinion as religion.',
                    'للمرأة المسلمة حقٌّ في التعلّم، وعليها واجبه: أن تعرف ما تعبد به ربها وأحكام حياتها. والعلم يحميها ممن يُلبس العادات أو الآراء الشخصية لباس الدين.',
                    'La musulmane a le droit — et le devoir — d’apprendre ce qu’il lui faut pour adorer Allah et connaître les règles de sa vie. Le savoir la protège aussi de ceux qui font passer la culture ou leur avis pour la religion.') },
                { hadith: { text: t('Women said to the Prophet ﷺ: “The men have taken all your time; set a day for us.” He promised them a day, met them and taught them.',
                    'قالت النساء للنبي ﷺ: غلبنا عليك الرجال، فاجعل لنا يوماً من نفسك. فوعدهن يوماً لقيهن فيه فوعظهن وأمرهن.',
                    'Des femmes dirent au Prophète ﷺ : « Les hommes prennent tout ton temps ; fixe-nous un jour. » Il leur promit un jour, les rencontra et les enseigna.'),
                    ref: t('Bukhari 101', 'البخاري ١٠١', 'Boukhari 101') } }
            ]
        },
        {
            id: 'wealth', icon: 'account_balance_wallet', title: t('Property, wealth and inheritance', 'المال والملك والميراث', 'Biens, argent et héritage'),
            blocks: [
                { p: t('A woman may own, earn, inherit, give, buy, sell and manage her own wealth. Marriage does not erase her financial identity: her wages, gifts and inheritance stay hers, while the husband must provide for the household according to his means.',
                    'للمرأة أن تملك وتكسب وترث وتهب وتبيع وتشتري وتدبّر مالها. والزواج لا يُلغي ذمّتها المالية: فراتبها وهداياها وميراثها لها، والنفقة على البيت واجبة على الزوج بحسب قدرته.',
                    'Une femme peut posséder, gagner, hériter, donner, acheter, vendre et gérer ses biens. Le mariage n’efface pas son identité financière : son salaire, ses cadeaux et son héritage restent à elle, tandis que l’époux doit subvenir au foyer selon ses moyens.') },
                { verse: [4, 32] }, { verse: [4, 7] },
                { tip: t('Inheritance shares depend on the relationship and on the other heirs. In some cases a man receives more, in some the same, and in some a woman receives more — it cannot be summed up as “a woman is worth half a man”.',
                    'أنصبة الميراث بحسب القرابة وبحسب الورثة الآخرين: فأحياناً يأخذ الرجل أكثر، وأحياناً يتساويان، وأحياناً تأخذ المرأة أكثر. فلا يصحّ اختصارها في أن «المرأة نصف الرجل».',
                    'Les parts d’héritage dépendent du lien de parenté et des autres héritiers. Parfois l’homme reçoit plus, parfois autant, parfois la femme reçoit plus — on ne peut pas résumer cela à « une femme vaut la moitié d’un homme ».') },
                { links: [{ href: '/al-mawarith/', icon: 'account_tree', label: t('The inheritance calculator', 'حاسبة المواريث', 'Le calcul de l’héritage') }, { href: '/az-zawaj/', icon: 'diversity_1', label: t('Marriage', 'الزواج', 'Le mariage') }] }
            ]
        },
        {
            id: 'marriage', icon: 'favorite', title: t('Rights in marriage', 'حقوقها في الزواج', 'Ses droits dans le mariage'),
            blocks: [
                { cards: [
                    { icon: 'how_to_reg', title: t('Consent', 'الرضا', 'Le consentement'), text: t('Her agreement is required; a forced marriage cannot be called Islamic.', 'موافقتها شرط، والزواج بالإكراه لا يُنسب إلى الإسلام.', 'Son accord est requis ; un mariage forcé ne peut être dit islamique.') },
                    { icon: 'redeem', title: t('The mahr', 'المهر', 'Le mahr'), text: t('The marriage gift is hers by right (4:4).', 'المهر حقٌّ لها (النساء ٤).', 'Le don nuptial lui revient de droit (4:4).') },
                    { icon: 'volunteer_activism', title: t('Kind treatment', 'المعاشرة بالمعروف', 'La bienveillance'), text: t('“Live with them in kindness” (4:19).', '﴿وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ﴾ (النساء ١٩).', '« Comportez-vous avec elles convenablement » (4:19).') },
                    { icon: 'home', title: t('Provision', 'النفقة', 'L’entretien'), text: t('The husband provides according to his means.', 'ينفق الزوج بحسب سعته.', 'L’époux pourvoit selon ses moyens.') },
                    { icon: 'mosque', title: t('Her religion', 'دينها', 'Sa religion'), text: t('No one may stop her from worship or from learning her religion.', 'لا يُمنع أن تعبد ربها أو تتعلم دينها.', 'Nul ne peut l’empêcher d’adorer ou d’apprendre sa religion.') },
                    { icon: 'shield', title: t('Protection from harm', 'دفع الضرر', 'Protection contre le mal'), text: t('Abuse and humiliation are not part of an Islamic marriage.', 'الأذى والإهانة ليسا من الزواج في الإسلام.', 'La violence et l’humiliation n’ont pas leur place dans un mariage islamique.') }] },
                { verse: [30, 21] },
                { hadith: { text: t('Khansa bint Khidam’s father married her without her consent; she went to the Prophet ﷺ and he annulled the marriage.', 'زوّج خنساءَ بنتَ خِذامٍ أبوها وهي كارهة، فأتت رسول الله ﷺ فردّ نكاحها.', 'Le père de Khansa bint Khidam la maria sans son consentement ; elle alla voir le Prophète ﷺ qui annula le mariage.'), ref: t('Bukhari 5138', 'البخاري ٥١٣٨', 'Boukhari 5138') } },
                { hadith: { text: t('“The best of you is the best to his family, and I am the best of you to my family.”', '«خَيْرُكُمْ خَيْرُكُمْ لأَهْلِهِ، وَأَنَا خَيْرُكُمْ لأَهْلِي».', '« Le meilleur d’entre vous est le meilleur envers sa famille, et je suis le meilleur d’entre vous envers ma famille. »'), ref: t('Tirmidhi 3895 (sahih)', 'الترمذي ٣٨٩٥ (صحيح)', 'Tirmidhi 3895 (authentique)') } }
            ]
        },
        {
            id: 'equal', icon: 'diversity_3', title: t('Equal in worth, not identical in every ruling', 'متساويان في القيمة، لا متطابقان في كل حكم', 'Égaux en valeur, pas identiques en chaque règle'),
            blocks: [
                { p: t('Men and women are equal in human dignity, accountability and the chance of reward. Islam also recognises differences and gives some different duties in the family and in money; these do not make one sex spiritually better than the other.',
                    'الرجل والمرأة متساويان في الكرامة الإنسانية والتكليف وفرصة الثواب. ويعترف الإسلام بالفروق بينهما، فيجعل لكلٍّ منهما واجبات في الأسرة والمال، دون أن يكون أحدهما أفضل عند الله بجنسه.',
                    'Hommes et femmes sont égaux en dignité, en responsabilité et dans la possibilité d’être récompensés. L’islam reconnaît aussi des différences et donne des devoirs différents dans la famille et l’argent ; cela ne rend aucun sexe spirituellement supérieur.') }
            ]
        },
        {
            id: 'family', icon: 'family_restroom', title: t('Mothers, daughters and family', 'الأم والبنت والأسرة', 'Mères, filles et famille'),
            blocks: [
                { verse: [46, 15] },
                { hadith: { text: t('“Who most deserves my good company?” — “Your mother.” — “Then who?” — “Your mother.” — “Then who?” — “Your mother.” — “Then who?” — “Your father.”', 'قال رجل: من أحق الناس بحسن صحابتي؟ قال: «أمك»، قال: ثم من؟ قال: «أمك»، قال: ثم من؟ قال: «أمك»، قال: ثم من؟ قال: «أبوك».', '« Qui mérite le plus ma bonne compagnie ? » — « Ta mère. » — « Puis qui ? » — « Ta mère. » — « Puis qui ? » — « Ta mère. » — « Puis qui ? » — « Ton père. »'), ref: t('Bukhari 5971', 'البخاري ٥٩٧١', 'Boukhari 5971') } },
                { p: t('Islam overturned the custom of treating daughters as a burden. The Prophet ﷺ said that whoever brings up two girls until they come of age will be with him on the Day of Resurrection, like two joined fingers (Muslim 2631).',
                    'وقد أبطل الإسلام عادة اعتبار البنات عبئاً، وقال النبي ﷺ: «من عال جاريتين حتى تبلغا جاء يوم القيامة أنا وهو» وضمّ أصابعه (مسلم ٢٦٣١).',
                    'L’islam a renversé l’usage de voir les filles comme un fardeau. Le Prophète ﷺ a dit que celui qui élève deux filles jusqu’à leur maturité sera avec lui au Jour de la Résurrection, comme deux doigts joints (Mouslim 2631).') },
                { links: [{ href: '/al-haml/', icon: 'pregnant_woman', label: t('Pregnancy', 'الحمل', 'La grossesse') }, { href: '/ar-radaa/', icon: 'child_care', label: t('Nursing', 'الرضاعة', 'L’allaitement') }] }
            ]
        },
        {
            id: 'modesty', icon: 'checkroom', title: t('Hijab, modesty and dignity', 'الحجاب والحياء والكرامة', 'Hijab, pudeur et dignité'),
            blocks: [
                { p: t('Hijab is part of a wider teaching on modesty, worship and conduct, and modesty is asked of men too: the command to lower the gaze comes first to the men (24:30). For a Muslim woman, hijab is obedience to Allah; it does not erase her mind, her personality or her worth.',
                    'الحجاب جزء من تعاليم أوسع في الحياء والعبادة والسلوك، والحياء مطلوب من الرجال أيضاً: فالأمر بغضّ البصر جاء للرجال أولاً (النور ٣٠). وهو للمرأة المسلمة طاعةٌ لله، لا يمحو عقلها ولا شخصيتها ولا قيمتها.',
                    'Le hijab fait partie d’un enseignement plus large sur la pudeur, l’adoration et la conduite, et la pudeur est aussi demandée aux hommes : l’ordre de baisser le regard leur est adressé d’abord (24:30). Pour la musulmane, le hijab est obéissance à Allah ; il n’efface ni son esprit, ni sa personnalité, ni sa valeur.') },
                { verse: [24, 31] },
                { links: [{ href: '/al-asma-kama-hiya/', icon: 'sell', label: t('The names as they are', 'الأسماء كما هي', 'Les noms tels qu’ils sont') }] }
            ]
        },
        {
            id: 'work', icon: 'work', title: t('Work and contribution', 'العمل والمشاركة', 'Travail et contribution'),
            blocks: [
                { p: t('Women may learn, teach, trade, own businesses, give in charity and work in lawful fields — Khadija, the Prophet’s first wife, was a merchant. Success is not measured only by salary or title: faith, worship, character and responsibilities come first.',
                    'للمرأة أن تتعلّم وتعلّم وتتاجر وتملك الأعمال وتتصدّق وتعمل في المباح، وقد كانت خديجة، أول زوجات النبي ﷺ، تاجرة. ولا يُقاس النجاح بالراتب أو المنصب وحدهما، فالإيمان والعبادة والخلق والمسؤوليات أولاً.',
                    'Les femmes peuvent apprendre, enseigner, commercer, posséder une entreprise, faire l’aumône et travailler dans le licite — Khadija, première épouse du Prophète ﷺ, était commerçante. La réussite ne se mesure pas qu’au salaire ou au titre : la foi, l’adoration, le caractère et les responsabilités passent d’abord.') },
                { list: [
                    t('Is the work itself lawful?', 'هل العمل نفسه مباح؟', 'Le travail lui-même est-il licite ?'),
                    t('Can the prayers be kept on time?', 'هل تُحفظ الصلاة في وقتها؟', 'Les prières peuvent-elles être faites à l’heure ?'),
                    t('Is modesty respected, and is the place safe and respectful?', 'هل يُصان الحياء، وهل المكان آمن محترم؟', 'La pudeur est-elle respectée, le lieu est-il sûr et respectueux ?'),
                    t('Are the rights of the family balanced fairly?', 'هل تُوازَن حقوق الأسرة بالعدل؟', 'Les droits de la famille sont-ils équilibrés ?'),
                    t('Is the income clean — no riba, deceit or forbidden trade?', 'هل الكسب طيّب، بلا ربا ولا غش ولا تجارة محرّمة؟', 'Le revenu est-il propre — sans riba, tromperie ni commerce interdit ?')] }
            ]
        },
        {
            id: 'culture', icon: 'report', title: t('Culture is not always Islam', 'ليست كل عادةٍ إسلاماً', 'La culture n’est pas toujours l’islam'),
            blocks: [
                { p: t('Some families and communities use religion to justify control, forced marriage, denying education, taking a woman’s money, humiliation or silencing. These are not Islamic because Muslims do them: Islam is judged by the Quran and the authentic Sunnah. And injustice should be named, not hidden to protect a family’s reputation.',
                    'بعض الأسر والمجتمعات تتخذ الدين ذريعة للتسلّط والتزويج بالإكراه والمنع من التعليم وأخذ مال المرأة وإهانتها وإسكاتها. وليس ذلك من الإسلام لأن مسلمين يفعلونه؛ فالإسلام يُعرف بالقرآن والسنة الصحيحة. والظلم يُسمّى باسمه، ولا يُستر حفاظاً على سمعة أسرة.',
                    'Certaines familles et communautés invoquent la religion pour justifier le contrôle, le mariage forcé, le refus d’instruction, la prise de l’argent d’une femme, l’humiliation ou le silence. Ce n’est pas islamique parce que des musulmans le font : l’islam se juge au Coran et à la Sunna authentique. Et l’injustice doit être nommée, non cachée pour protéger une réputation.') },
                { verse: [16, 90] }
            ]
        },
        {
            id: 'faq', icon: 'help', title: t('Common questions', 'أسئلة شائعة', 'Questions fréquentes'),
            blocks: [{ qa: [
                { q: t('Does Islam give women rights?', 'هل أعطى الإسلام المرأة حقوقاً؟', 'L’islam donne-t-il des droits aux femmes ?'), a: t('Yes: spiritual worth, property, inheritance, consent and rights in marriage, family rights, knowledge and direct worship of Allah.', 'نعم: القيمة الروحية، والملك، والميراث، والرضا وحقوق الزوجية، وحقوق الأسرة، والتعلّم، وعبادة الله بلا واسطة.', 'Oui : la valeur spirituelle, la propriété, l’héritage, le consentement et les droits du mariage, les droits familiaux, le savoir et l’adoration directe d’Allah.') },
                { q: t('Are men and women equal in Islam?', 'هل الرجل والمرأة متساويان في الإسلام؟', 'Hommes et femmes sont-ils égaux en islam ?'), a: t('Equal in worth, accountability and reward; some roles and rulings differ.', 'متساويان في القيمة والتكليف والجزاء، وتختلف بعض الأدوار والأحكام.', 'Égaux en valeur, en responsabilité et en récompense ; certains rôles et règles diffèrent.') },
                { q: t('Can a Muslim woman own property and money?', 'هل تملك المسلمة مالاً وعقاراً؟', 'Une musulmane peut-elle posséder biens et argent ?'), a: t('Yes. Her money, gifts, earnings and inheritance belong to her.', 'نعم، مالها وهداياها وكسبها وميراثها ملكٌ لها.', 'Oui. Son argent, ses cadeaux, ses gains et son héritage sont à elle.') },
                { q: t('Can a woman be forced into marriage?', 'هل تُجبر المرأة على الزواج؟', 'Une femme peut-elle être mariée de force ?'), a: t('No. Her consent is required, and the Prophet ﷺ annulled a marriage made against a woman’s will.', 'لا، رضاها شرط، وقد ردّ النبي ﷺ نكاح امرأة زُوّجت وهي كارهة.', 'Non. Son consentement est requis, et le Prophète ﷺ a annulé un mariage conclu contre la volonté d’une femme.') },
                { q: t('Does hijab mean a woman has no freedom or dignity?', 'هل الحجاب يعني أنه لا حرية لها ولا كرامة؟', 'Le hijab signifie-t-il qu’une femme n’a ni liberté ni dignité ?'), a: t('No. It is part of modesty and worship. Using clothing rules to humiliate or control women is a separate wrong.', 'لا، هو من الحياء والعبادة. واستعمال أحكام اللباس لإذلال المرأة أو التسلط عليها ظلمٌ آخر.', 'Non. Il fait partie de la pudeur et de l’adoration. Se servir des règles vestimentaires pour humilier ou contrôler est un autre tort.') }] }]
        }
    ]
};

makeGuideApp('women', DOC, { ar: 'المرأة في الإسلام', en: 'Women in Islam', fr: 'La femme en islam' }, { saveProgress });
