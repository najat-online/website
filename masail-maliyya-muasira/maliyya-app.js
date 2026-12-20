import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Modern money questions: the principles (riba, gharar, gambling, leaving what is doubtful), then insurance,
// mortgages, shares, crypto, cards and instalments, with the main views and the resolutions of the fiqh councils
// (the International Islamic Fiqh Academy of the OIC, the Muslim World League's Fiqh Council, AAOIFI standards).
// For learning only: not personal financial advice. Hadith numbers checked in /api/hadith; Muslim is cited by its
// usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('New products, old principles. This page sets out the principles and the main scholarly views so you can ask the right questions. It is not financial advice and not a fatwa for your case: ask a qualified scholar and, for money decisions, a qualified adviser.',
        'منتجات جديدة ومبادئ قديمة. تعرض هذه الصفحة المبادئ وأشهر أقوال العلماء لتسأل الأسئلة الصحيحة. وليست نصيحة مالية ولا فتوى لحالتك: فاسأل عالمًا مؤهلًا، ومستشارًا مؤهلًا في قرارات المال.',
        'Des produits nouveaux, des principes anciens. Cette page expose les principes et les principaux avis savants pour que vous posiez les bonnes questions. Ce n’est ni un conseil financier ni une fatwa pour votre cas : demandez à un savant qualifié et, pour les décisions d’argent, à un conseiller qualifié.'),
    sections: [
        {
            id: 'principles', icon: 'balance', title: t('The principles', 'المبادئ', 'Les principes'),
            blocks: [
                { verse: [2, 278, 279] },
                H('“The Messenger of Allah ﷺ cursed the one who consumes riba and the one who pays it.”', '«لَعَنَ رَسُولُ اللَّهِ ﷺ آكِلَ الرِّبَا وَمُؤْكِلَهُ».', '« Le Messager d’Allah ﷺ a maudit celui qui mange le riba et celui qui le fait manger. »',
                    t('Muslim 1597 (Ibn Masʿud)', 'مسلم ١٥٩٧ (ابن مسعود)', 'Mouslim 1597 (Ibn Masʿoud)')),
                H('“Leave what makes you doubt for what does not make you doubt.”', '«دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ».', '« Laisse ce qui te fait douter pour ce qui ne te fait pas douter. »',
                    t('Tirmidhi 2518 (al-Hasan ibn ʿAli)', 'الترمذي ٢٥١٨ (الحسن بن علي)', 'Tirmidhi 2518 (al-Hasan ibn ʿAli)')),
                { steps: [
                    { title: t('Riba', 'الربا', 'Le riba'), text: t('Any increase stipulated on a loan, however small.', 'كل زيادة مشروطة على القرض ولو قلّت.', 'Toute majoration stipulée sur un prêt, si petite soit-elle.') },
                    { title: t('Gharar', 'الغرر', 'Le gharar'), text: t('Excessive uncertainty about what is exchanged.', 'الجهالة الفاحشة في محل العقد.', 'Une incertitude excessive sur l’objet de l’échange.') },
                    { title: t('Maysir', 'الميسر', 'Le maysir'), text: t('Gambling: paying for a chance to win at another’s loss (5:90).', 'القمار: دفع مال لاحتمال ربح على حساب خسارة غيرك (المائدة ٩٠).', 'Le jeu de hasard : payer pour une chance de gagner aux dépens d’autrui (5:90).') },
                    { title: t('The haram', 'المحرّم', 'L’illicite'), text: t('Earning from alcohol, pork, gambling, interest-based finance and the like.', 'الكسب من الخمر والخنزير والقمار والتمويل الربوي ونحوها.', 'Gagner sa vie de l’alcool, du porc, des jeux, de la finance à intérêt et semblables.') }
                ] }
            ]
        },
        {
            id: 'qa', icon: 'help', title: t('The questions', 'المسائل', 'Les questions'),
            blocks: [
                { qa: [
                    { q: t('Insurance', 'التأمين', 'L’assurance'), a: t('Commercial insurance was judged not allowed by the OIC Fiqh Academy (1985) for its gharar; cooperative insurance (takaful), where members pool donations and share any surplus, was approved. Insurance required by law (such as car liability) is paid out of necessity by most contemporary scholars.', 'منع مجمع الفقه الإسلامي (١٩٨٥) التأمين التجاري لما فيه من الغرر، وأجاز التأمين التعاوني (التكافل) القائم على التبرع واقتسام الفائض. وما ألزم به القانون (كتأمين السيارات ضد الغير) يدفعه أكثر المعاصرين للضرورة.', 'L’assurance commerciale a été jugée non permise par l’Académie du fiqh de l’OCI (1985) pour son gharar ; l’assurance coopérative (takaful), où les membres mettent en commun des dons et partagent l’excédent, a été approuvée. L’assurance imposée par la loi (comme la responsabilité automobile) se paie par nécessité selon la plupart des savants contemporains.') },
                    { q: t('A mortgage', 'القرض العقاري', 'Le prêt immobilier'), a: t('An interest-bearing mortgage is riba for the great majority. Islamic alternatives exist: murabaha (the bank buys and resells at a known profit), ijara ending in ownership, diminishing musharaka. The European Council for Fatwa (1999) allowed a conventional mortgage for a first home in Europe where no alternative exists; most councils and scholars did not accept that view.', 'القرض العقاري بفائدة ربا عند جمهور العلماء. وتوجد بدائل إسلامية: المرابحة (يشتري البنك ثم يبيع بربح معلوم)، والإجارة المنتهية بالتمليك، والمشاركة المتناقصة. وأجاز المجلس الأوروبي للإفتاء (١٩٩٩) القرض لشراء المسكن الأول في أوروبا عند انعدام البديل، ولم يقبل أكثر المجامع والعلماء هذا القول.', 'Un prêt immobilier à intérêt est du riba pour la grande majorité. Des alternatives islamiques existent : la mourabaha (la banque achète et revend avec une marge connue), l’ijara avec transfert de propriété, la moucharaka dégressive. Le Conseil européen de la fatwa (1999) a permis le prêt classique pour une première résidence en Europe faute d’alternative ; la plupart des conseils et des savants n’ont pas retenu cet avis.') },
                    { q: t('Shares', 'الأسهم', 'Les actions'), a: t('Owning shares is owning part of a company: allowed when its main business is halal. Many scholars accept companies with limited interest-bearing debt or income (AAOIFI screens: debt under about a third of value, haram income under 5%), and require purifying that haram part by giving it away.', 'تملّك الأسهم تملّك لجزء من الشركة، فيجوز إن كان نشاطها الأساسي حلالًا. ويقبل كثير من العلماء الشركات ذات الديون أو الإيرادات الربوية المحدودة (معايير أيوفي: ديون دون نحو الثلث، وإيراد محرّم دون ٥٪)، مع وجوب تطهير الجزء المحرّم بالتصدق به.', 'Détenir des actions, c’est posséder une part d’entreprise : permis si son activité principale est halal. Beaucoup de savants acceptent les sociétés à dette ou revenu d’intérêt limités (filtres AAOIFI : dette sous environ un tiers de la valeur, revenu illicite sous 5 %), en exigeant de purifier cette part illicite en la donnant.') },
                    { q: t('Day trading, options and futures', 'المضاربة اليومية والخيارات والعقود الآجلة', 'Trading, options et contrats à terme'), a: t('Buying and selling owned shares is allowed in principle. Options, futures, short selling and leveraged trading with interest were judged not allowed by the OIC Fiqh Academy (1992) for riba, gharar or selling what one does not own.', 'بيع الأسهم المملوكة وشراؤها جائز في الأصل. أما الخيارات والعقود المستقبلية والبيع على المكشوف والتداول بالرافعة الربوية فمنعها مجمع الفقه الإسلامي (١٩٩٢) لما فيها من الربا أو الغرر أو بيع ما لا يُملك.', 'Acheter et vendre des actions possédées est permis en principe. Options, contrats à terme, vente à découvert et trading à effet de levier avec intérêt ont été jugés non permis par l’Académie du fiqh de l’OCI (1992) pour riba, gharar ou vente de ce qu’on ne possède pas.') },
                    { q: t('Crypto', 'العملات الرقمية', 'Les cryptomonnaies'), a: t('Scholars differ: some forbid it for its gharar, volatility and lack of an issuer; others allow owning established coins as a digital asset if they are not used for haram. Speculative tokens, leveraged crypto trading and interest-paying "staking" or lending raise the problems above. There is no settled council resolution yet.', 'اختلف العلماء: فمنعها بعضهم للغرر والتقلّب وغياب الجهة المصدرة، وأجاز آخرون تملّك العملات المعروفة أصلًا رقميًّا ما لم تُستعمل في محرّم. والرموز المضاربية والتداول بالرافعة و«التخزين» أو الإقراض بعائد مضمون تثير الإشكالات السابقة. ولا يوجد قرار مجمعي مستقر بعد.', 'Les savants divergent : certains l’interdisent pour son gharar, sa volatilité et l’absence d’émetteur ; d’autres permettent de détenir des monnaies établies comme actif numérique si elles ne servent pas à l’illicite. Les jetons spéculatifs, le trading à levier et le « staking » ou prêt à rendement garanti posent les problèmes ci-dessus. Il n’y a pas encore de résolution établie d’un conseil.') },
                    { q: t('Credit cards', 'البطاقات الائتمانية', 'Les cartes de crédit'), a: t('The OIC Fiqh Academy (2000) allowed a card with no interest clause; with an interest clause, many allow it only if one is sure to pay in full before any interest is charged, and forbid ever paying interest.', 'أجاز مجمع الفقه الإسلامي (٢٠٠٠) البطاقة الخالية من شرط الفائدة، ومع شرط الفائدة أجازها كثيرون لمن تيقّن السداد كاملًا قبل احتساب الفائدة، ويحرم دفع الفائدة بحال.', 'L’Académie du fiqh de l’OCI (2000) a permis une carte sans clause d’intérêt ; avec une telle clause, beaucoup ne l’acceptent que si l’on est sûr de tout rembourser avant tout intérêt, et interdisent de jamais payer d’intérêt.') },
                    { q: t('Buying in instalments', 'البيع بالتقسيط', 'Acheter à crédit'), a: t('A higher price for paying in instalments is allowed if the price is fixed at the deal and no penalty interest is added for late payment (OIC Fiqh Academy, 1990). "Buy now, pay later" schemes are fine when they charge no interest or late fee that grows with time.', 'زيادة الثمن لأجل التقسيط جائزة إذا حُدّد الثمن عند العقد ولم تُضف فائدة على التأخر (مجمع الفقه الإسلامي، ١٩٩٠). وخدمات «اشترِ الآن وادفع لاحقًا» جائزة إن خلت من الفائدة ومن غرامة تأخير تزيد مع الزمن.', 'Un prix plus élevé pour un paiement échelonné est permis si le prix est fixé à l’accord et qu’aucun intérêt de retard n’est ajouté (Académie du fiqh de l’OCI, 1990). Les formules « achetez maintenant, payez plus tard » sont acceptables sans intérêt ni pénalité qui croît avec le temps.') },
                    { q: t('Savings and pensions', 'المدخرات والتقاعد', 'Épargne et retraite'), a: t('Interest earned on a savings account is not kept: it is given to charity without intending reward, to rid oneself of it. Prefer Islamic accounts and pension funds where available; a compulsory state pension is received without blame.', 'الفائدة على حساب التوفير لا يُنتفع بها، بل يُتخلّص منها في وجوه الخير بلا نية أجر. والأولى الحسابات وصناديق التقاعد الإسلامية حيث وُجدت، والتقاعد الحكومي الإلزامي يُقبض بلا حرج.', 'L’intérêt d’un compte d’épargne ne se garde pas : il est donné en charité sans en attendre de récompense, pour s’en défaire. Préférez les comptes et fonds de retraite islamiques quand ils existent ; une retraite publique obligatoire se perçoit sans reproche.') }
                ] }
            ]
        },
        {
            id: 'heart', icon: 'favorite', title: t('Before the numbers', 'قبل الأرقام', 'Avant les chiffres'),
            blocks: [
                H('“A time will come upon people when a man will not care whether what he takes is from the halal or from the haram.”', '«لَيَأْتِيَنَّ عَلَى النَّاسِ زَمَانٌ لَا يُبَالِي الْمَرْءُ بِمَا أَخَذَ الْمَالَ، أَمِنْ حَلَالٍ أَمْ مِنْ حَرَامٍ».', '« Il viendra un temps où l’homme ne se souciera pas de savoir si ce qu’il prend vient du licite ou de l’illicite. »',
                    t('Bukhari 2083 (Abu Hurayra)', 'البخاري ٢٠٨٣ (أبو هريرة)', 'Boukhari 2083 (Abou Hourayra)')),
                { list: [
                    t('Ask before you sign, not after: most problems are easier to avoid than to undo.', 'اسأل قبل التوقيع لا بعده، فأكثر الإشكالات أيسر تجنّبًا من إصلاحها.', 'Demandez avant de signer, non après : la plupart des problèmes sont plus faciles à éviter qu’à défaire.'),
                    t('Spend within your means and avoid debt where you can; contentment is wealth.', 'أنفق بقدر سعتك، واجتنب الدين ما استطعت، فالقناعة غنى.', 'Dépensez selon vos moyens et évitez la dette quand vous le pouvez ; le contentement est une richesse.'),
                    t('Pay the zakat on savings, gold and shares every year.', 'أخرج زكاة المدخرات والذهب والأسهم كل عام.', 'Versez chaque année la zakat sur l’épargne, l’or et les actions.')
                ] },
                { links: [
                    { href: '/khatar-ar-riba/', icon: 'warning', label: t('The danger of riba', 'خطر الربا', 'Le danger du riba') },
                    { href: '/al-buyu/', icon: 'storefront', label: t('Buying and selling', 'البيوع', 'Acheter et vendre') },
                    { href: '/az-zakat/', icon: 'payments', label: t('Zakat', 'الزكاة', 'La zakat') },
                    { href: '/qalaq-ar-rizq/', icon: 'self_improvement', label: t('Worry about provision', 'قلق الرزق', 'L’inquiétude pour la subsistance') }] }
            ]
        }
    ]
};

makeGuideApp('maliyya', DOC, { ar: 'مسائل مالية معاصرة', en: 'Modern money questions', fr: 'Questions d’argent modernes' }, { saveProgress });
