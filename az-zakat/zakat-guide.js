// The zakat guide: why zakat matters, how to count it, worked examples, who receives it,
// zakat al-fitr and the Eid al-Adha sacrifice. The positions are those of the majority of
// scholars; where the schools differ and it changes the result, both are given.
// Hadith texts are copied from /api/hadith (Bukhari, Muslim, Abu Dawud); verses come from
// /api/quran through <bb-verse-quote>. Example amounts are computed by the app, not written.
const t = (en, ar, fr) => ({ en, ar, fr });

// Assumed prices for the examples (per gram), and the nisab they give.
export const PRICES = { gold: 100, silver: 1.2, currency: '€' };

export const DISCLAIMER = t(
    'What follows gives the positions of the majority of scholars, and the differences where they change the result. For your own situation, ask a scholar you trust or the religious council of your country.',
    'ما يلي على أقوال جمهور العلماء، مع ذكر الخلاف حيث يغيّر النتيجة. ولحالتك الخاصة اسأل عالماً تثق بعلمه أو المجلس العلمي في بلدك.',
    'Ce qui suit donne les avis de la majorité des savants, et les divergences quand elles changent le résultat. Pour votre cas, demandez à un savant de confiance ou au conseil religieux de votre pays.'
);

export const SECTIONS = [
    {
        id: 'why', icon: 'volunteer_activism',
        title: t('Why zakat matters', 'أهمية الزكاة', 'Pourquoi la zakat est importante'),
        blocks: [
            { p: t(
                'Zakat is one of the five pillars of Islam and an obligation on every Muslim who owns the nisab. Allah mentions it together with prayer many times in the Quran. It is a right of the poor in the wealth of the rich: it purifies the soul from greed, purifies wealth and brings blessing to it, meets the needs of those in want and spreads affection between people.',
                'الزكاة ركن من أركان الإسلام الخمسة، وفريضة على كل مسلم يملك النصاب. قرنها الله بالصلاة في مواضع كثيرة من كتابه، وجعلها حقاً للفقراء في أموال الأغنياء: تطهّر النفس من الشحّ والبخل، وتطهّر المال وتبارك فيه، وتسدّ حاجة المحتاجين، وتنشر المودّة بين الناس.',
                'La zakat est l’un des cinq piliers de l’islam et une obligation pour tout musulman qui possède le nisab. Allah la cite avec la prière à de nombreuses reprises dans le Coran. C’est un droit des pauvres sur les biens des riches : elle purifie l’âme de l’avarice, purifie les biens et les bénit, répond aux besoins des démunis et répand l’affection entre les gens.'
            ) },
            { verse: [9, 103] },
            { hadith: t(
                '“Islam is built on five: testifying that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing prayer, giving zakat, pilgrimage, and fasting Ramadan.”',
                '«بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ»',
                '« L’islam est bâti sur cinq : attester qu’il n’y a de dieu qu’Allah et que Muhammad est le Messager d’Allah, accomplir la prière, donner la zakat, le pèlerinage et le jeûne du Ramadan. »'
            ), ref: t('Bukhari 8', 'رواه البخاري (8)', 'Boukhari 8') },
            { hadith: t(
                'When the Prophet ﷺ sent Muʿadh to Yemen, he told him to teach them that Allah “has made obligatory on them a charity from their wealth, taken from their rich and given back to their poor.”',
                'ولما بعث النبي ﷺ معاذاً إلى اليمن أمره أن يُعلمهم أن الله «افْتَرَضَ عَلَيْهِمْ صَدَقَةً فِي أَمْوَالِهِمْ، تُؤْخَذُ مِنْ أَغْنِيَائِهِمْ وَتُرَدُّ عَلَى فُقَرَائِهِمْ»',
                'Quand le Prophète ﷺ envoya Muʿadh au Yémen, il lui dit de leur apprendre qu’Allah « leur a prescrit une aumône sur leurs biens, prise de leurs riches et rendue à leurs pauvres ».'
            ), ref: t('Bukhari 1395', 'رواه البخاري (1395)', 'Boukhari 1395') },
            { hadith: t('“Charity does not decrease wealth.”', '«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ»', '« L’aumône ne diminue pas la richesse. »'),
              ref: t('Muslim 2588', 'رواه مسلم (2588)', 'Mouslim 2588') },
            { verse: [2, 261] },
            { p: t(
                'Withholding it is a grave sin. The Prophet ﷺ warned that the wealth of the one who does not pay its zakat will come to him on the Day of Resurrection as a serpent saying “I am your wealth, I am your treasure”, then he recited:',
                'ومنعها من كبائر الذنوب: أخبر النبي ﷺ أن مال من لا يؤدي زكاته «مُثِّلَ لَهُ يَوْمَ الْقِيَامَةِ شُجَاعًا أَقْرَعَ… ثُمَّ يَقُولُ: أَنَا مَالُكَ، أَنَا كَنْزُكَ» (رواه البخاري 1403)، ثم تلا:',
                'La retenir est un grand péché. Le Prophète ﷺ a averti que les biens de celui qui n’en paie pas la zakat lui apparaîtront au Jour de la Résurrection sous la forme d’un serpent qui dira « Je suis tes biens, je suis ton trésor » (Boukhari 1403), puis il récita :'
            ) },
            { verse: [3, 180] }
        ]
    },
    {
        id: 'how', icon: 'calculate',
        title: t('How to calculate it', 'كيف تحسب زكاتك', 'Comment la calculer'),
        blocks: [
            { h: t('Who must pay', 'على من تجب', 'Qui doit la payer') },
            { list: [
                t('A Muslim, man or woman,', 'المسلم، رجلاً كان أو امرأة،', 'Le musulman, homme ou femme,'),
                t('who fully owns wealth at or above the nisab, after the debts he must pay now,', 'إذا ملك مالاً يبلغ النصاب ملكاً تاماً، بعد ما عليه من ديون حالّة،', 'qui possède pleinement des biens atteignant le nisab, après les dettes à payer maintenant,'),
                t('once a full lunar (Hijri) year has passed on it.', 'وحال عليه الحول: سنة هجرية كاملة.', 'une fois qu’une année lunaire (hégirienne) complète s’est écoulée sur ces biens.')
            ] },
            { h: t('The nisab', 'النصاب', 'Le nisab') },
            { hadith: t('“No zakat is due on less than five awaq (of silver).”', '«لَيْسَ فِيمَا دُونَ خَمْسِ أَوَاقٍ صَدَقَةٌ»', '« Pas de zakat sur moins de cinq awaq (d’argent). »'),
              ref: t('Bukhari 1405', 'رواه البخاري (1405)', 'Boukhari 1405') },
            { p: t(
                'Five awaq are 200 dirhams, about 595 g of silver; the nisab of gold is 20 mithqals, about 85 g. For money, take the value of one of them at today’s price: many councils use silver, which reaches more people in need; others use gold.',
                'الخمس الأواقي مئتا درهم، أي نحو 595 غراماً من الفضة، ونصاب الذهب عشرون مثقالاً، أي نحو 85 غراماً. وتُقدَّر النقود بقيمة أحدهما بسعر اليوم: كثير من المجامع تعتمد الفضة لأنها أنفع للفقراء، ويعتمد آخرون الذهب.',
                'Cinq awaq font 200 dirhams, environ 595 g d’argent ; le nisab de l’or est de 20 mithqals, environ 85 g. Pour la monnaie, on prend la valeur de l’un d’eux au prix du jour : beaucoup de conseils retiennent l’argent, plus favorable aux pauvres ; d’autres l’or.'
            ) },
            { h: t('What is counted', 'ما يدخل في الحساب', 'Ce qui est compté') },
            { list: [
                t('Cash at home and bank balances (current and savings accounts, any currency).', 'النقود في البيت وأرصدة البنوك (الحساب الجاري والتوفير، بأي عملة).', 'L’argent liquide et les soldes bancaires (comptes courants et d’épargne, toute devise).'),
                t('Gold and silver: bars, coins, and jewellery kept as savings (for jewellery that is worn, see below).', 'الذهب والفضة: السبائك والقطع، والحليّ المدّخر (وفي الحليّ الملبوس خلاف يأتي).', 'L’or et l’argent : lingots, pièces et bijoux gardés comme épargne (pour les bijoux portés, voir plus bas).'),
                t('Goods held for trade, at their market value on your zakat day.', 'عروض التجارة: البضاعة المعدّة للبيع، بقيمتها في السوق يوم الزكاة.', 'Les marchandises destinées à la vente, à leur valeur de marché le jour de la zakat.'),
                t('Money owed to you that you expect to be repaid.', 'الديون التي لك على غيرك وترجو سدادها.', 'L’argent qu’on vous doit et que vous pensez récupérer.'),
                t('Shares and funds bought to be resold, at their market value.', 'الأسهم والصناديق المشتراة للبيع، بقيمتها في السوق.', 'Les actions et fonds achetés pour être revendus, à leur valeur de marché.')
            ] },
            { h: t('What is not counted', 'ما لا زكاة فيه', 'Ce qui n’est pas compté') },
            { list: [
                t('Your home, car, furniture, clothes and everything you use.', 'بيت السكن والسيارة والأثاث والثياب وكل ما تستعمله.', 'Votre logement, votre voiture, vos meubles, vos vêtements et tout ce que vous utilisez.'),
                t('The tools, machines, vehicles and premises of your work.', 'أدوات العمل وآلاته وسياراته ومحلّه.', 'Les outils, machines, véhicules et locaux de votre travail.'),
                t('Money already spent before your zakat day.', 'ما أنفقته قبل يوم الزكاة.', 'L’argent déjà dépensé avant le jour de la zakat.')
            ] },
            { h: t('In five steps', 'في خمس خطوات', 'En cinq étapes') },
            { list: [
                t('Choose your zakat day (for example 1 Ramadan, or the day your savings first reached the nisab) and keep it every Hijri year.', 'اختر يوماً لزكاتك (مثل أول رمضان، أو اليوم الذي بلغ فيه مالك النصاب أول مرة) والتزمه كل سنة هجرية.', 'Choisissez votre jour de zakat (par exemple le 1er Ramadan, ou le jour où votre épargne a atteint le nisab) et gardez-le chaque année hégirienne.'),
                t('On that day, add up everything that is counted.', 'في ذلك اليوم اجمع كل ما يدخل في الحساب.', 'Ce jour-là, additionnez tout ce qui est compté.'),
                t('Take away the debts you must pay now (bills due, this month’s instalment — not the whole loan).', 'اطرح الديون الحالّة عليك (الفواتير المستحقة، وقسط هذا الشهر لا القرض كله).', 'Retirez les dettes à payer maintenant (factures dues, l’échéance du mois — pas tout le prêt).'),
                t('Compare the result with the nisab at today’s price.', 'قارن الناتج بالنصاب بسعر اليوم.', 'Comparez le résultat au nisab au prix du jour.'),
                t('If it reaches the nisab, pay 2.5% of it — a quarter of a tenth, or the total divided by 40.', 'إن بلغ النصاب فأخرج 2.5٪ منه، أي ربع العشر: اقسم المجموع على 40.', 'S’il atteint le nisab, donnez-en 2,5 % — un quart du dixième, soit le total divisé par 40.')
            ], ordered: true },
            { note: t(
                'Using the Gregorian calendar? Its year is 11 days longer than the Hijri year; many scholars then advise 2.577% instead of 2.5%.',
                'إن اعتمدت السنة الميلادية فهي أطول من الهجرية بأحد عشر يوماً، ولذلك ينصح كثير من العلماء بإخراج 2.577٪ بدل 2.5٪.',
                'Vous suivez le calendrier grégorien ? Son année dépasse l’année hégirienne de 11 jours ; beaucoup de savants conseillent alors 2,577 % au lieu de 2,5 %.'
            ) },
            { note: t(
                'Gold and silver jewellery that is worn: the majority (Malikis, Shafiʿis, Hanbalis) see no zakat on it; the Hanafis make it due once it reaches the nisab. Paying it is the safer choice. Jewellery kept as savings or for trade is zakatable for all.',
                'حليّ الذهب والفضة الملبوس: لا زكاة فيه عند الجمهور (المالكية والشافعية والحنابلة)، وتجب فيه عند الحنفية إذا بلغ النصاب، وإخراجها أحوط. أما الحليّ المدّخر أو المعدّ للتجارة ففيه الزكاة عند الجميع.',
                'Les bijoux d’or et d’argent portés : pas de zakat selon la majorité (malikites, chafiʿites, hanbalites) ; due selon les hanafites dès le nisab. La payer est plus prudent. Les bijoux gardés comme épargne ou pour le commerce sont soumis à la zakat pour tous.'
            ) },
            { note: t(
                'Paying zakat before its day is allowed by the majority of scholars: you can, for example, give a part every month and settle the rest on your zakat day.',
                'يجوز تعجيل الزكاة قبل وقتها عند جمهور العلماء: فلك أن تخرج جزءاً منها كل شهر ثم تكمل الباقي يوم زكاتك.',
                'Avancer la zakat est permis selon la majorité des savants : vous pouvez par exemple en donner une part chaque mois et régler le reste le jour de votre zakat.'
            ) }
        ]
    },
    {
        id: 'when', icon: 'event',
        title: t('When to pay: the Hijri year', 'متى تُخرج: الحول الهجري', 'Quand payer : l’année hégirienne'),
        blocks: [
            { hadith: t(
                '“There is no zakat on wealth until a year has passed over it.”',
                '«لَا زَكَاةَ فِي مَالٍ حَتَّى يَحُولَ عَلَيْهِ الْحَوْلُ».',
                '« Pas de zakat sur un bien avant qu’une année ne soit passée dessus. »'
            ), ref: t('Abu Dawud 1573 (ʿAli), Ibn Majah 1792 (ʿAʾisha), graded sahih by al-Albani', 'رواه أبو داود (1573) عن علي، وابن ماجه (1792) عن عائشة، وصححه الألباني', 'Abou Daoud 1573 (ʿAli), Ibn Maja 1792 (ʿAʾicha), jugé authentique par al-Albani') },
            { verse: [9, 36] },
            { p: t(
                'The year of zakat (the hawl) is a lunar year: twelve Hijri months of 29 or 30 days, about 354 or 355 days — not a Gregorian year of 365 or 366 days with months of 30 and 31. “They ask you about the new moons. Say: they are times fixed for people” (2:189).',
                'حول الزكاة سنة قمرية: اثنا عشر شهراً هجرياً، كل شهر ٢٩ أو ٣٠ يوماً، أي نحو ٣٥٤ أو ٣٥٥ يوماً، لا السنة الميلادية ذات ٣٦٥ أو ٣٦٦ يوماً وشهورها ٣٠ و٣١. «يَسْأَلُونَكَ عَنِ الْأَهِلَّةِ قُلْ هِيَ مَوَاقِيتُ لِلنَّاسِ» (البقرة: ١٨٩).',
                'L’année de la zakat (le hawl) est une année lunaire : douze mois hégiriens de 29 ou 30 jours, soit environ 354 ou 355 jours — pas une année grégorienne de 365 ou 366 jours aux mois de 30 et 31. « Ils t’interrogent sur les nouvelles lunes. Dis : ce sont des repères de temps pour les gens » (2:189).'
            ) },
            { h: t('Why it matters', 'لماذا يهمّ ذلك؟', 'Pourquoi c’est important') },
            { p: t(
                'The Gregorian year is about 11 days longer. Counted in Gregorian years, zakat comes later each time, and over 33 years one whole year of zakat is missed.',
                'السنة الميلادية أطول بنحو ١١ يوماً، فمن حسب بها تأخّرت زكاته كل عام، وفي ٣٣ سنة تضيع عليه زكاة سنة كاملة.',
                'L’année grégorienne est plus longue d’environ 11 jours. Comptée en années grégoriennes, la zakat arrive plus tard chaque fois, et en 33 ans une année entière de zakat est manquée.'
            ) },
            { h: t('Fix your zakat day', 'حدّد يوم زكاتك', 'Fixez votre jour de zakat') },
            { list: [
                t('Your zakat day is the Hijri date on which your wealth first reached the nisab. Write it down, for example 15 Shaʿban.', 'يوم زكاتك هو التاريخ الهجري الذي بلغ فيه مالك النصاب أول مرة، فاكتبه، مثلاً ١٥ شعبان.', 'Votre jour de zakat est la date hégirienne où vos biens ont atteint le nisab pour la première fois. Notez-la, par exemple le 15 Chaʿban.'),
                t('If you do not know it, choose a Hijri date and keep to it every year — many choose a day of Ramadan, when deeds are multiplied — paying early rather than late.', 'إن جهلته فاختر تاريخاً هجرياً والتزمه كل عام — ويختار كثيرون يوماً من رمضان لمضاعفة الأجر — مقدّماً لا مؤخّراً.', 'Si vous ne la connaissez pas, choisissez une date hégirienne et tenez-vous-y chaque année — beaucoup choisissent un jour de Ramadan, où les œuvres sont multipliées — en avançant plutôt qu’en retardant.'),
                t('On that day, count what you own: if it is still at or above the nisab, pay 2.5% of all of it, even money that came in during the year (most scholars).', 'في ذلك اليوم احسب ما تملك: فإن كان بالغاً النصاب فأخرج ٢٫٥٪ منه كله، ولو دخل بعضه أثناء الحول (عند أكثر العلماء).', 'Ce jour-là, comptez vos biens : s’ils atteignent toujours le nisab, versez 2,5 % du tout, même l’argent entré pendant l’année (la plupart des savants).'),
                t('Pay it as soon as it is due: delaying without need is not allowed. Paying before the day is allowed: al-ʿAbbas paid his zakat in advance with the Prophet’s ﷺ leave (Abu Dawud 1624, al-Tirmidhi 678).', 'أخرجها حين تجب، فلا يجوز تأخيرها بغير حاجة، ويجوز تعجيلها: فقد أذن النبي ﷺ للعباس في تعجيل زكاته (أبو داود ١٦٢٤، الترمذي ٦٧٨).', 'Versez-la dès qu’elle est due : la retarder sans besoin n’est pas permis. L’avancer est permis : le Prophète ﷺ autorisa al-ʿAbbas à avancer sa zakat (Abou Daoud 1624, at-Tirmidhi 678).')
            ] },
            { note: t(
                'If your accounts can only follow the Gregorian year, some bodies (AAOIFI, standard 35) ask for 2.577% instead of 2.5% to make up the 11 days. The Hijri year remains the rule.',
                'إن لم تستطع إلا الحساب بالسنة الميلادية، فبعض الهيئات (أيوفي، المعيار ٣٥) تجعل النسبة ٢٫٥٧٧٪ بدل ٢٫٥٪ تعويضاً للأيام الأحد عشر، والأصل الحول الهجري.',
                'Si vos comptes ne peuvent suivre que l’année grégorienne, certains organismes (AAOIFI, norme 35) demandent 2,577 % au lieu de 2,5 % pour compenser les 11 jours. L’année hégirienne reste la règle.'
            ) },
            { p: t(
                'No year is needed for crops and fruits — their zakat is due at harvest: “and give its due on the day of its harvest” (6:141) — nor for buried treasure (rikaz), due when found.',
                'ولا يُشترط الحول في الزروع والثمار، فزكاتها يوم الحصاد: «وَآتُوا حَقَّهُ يَوْمَ حَصَادِهِ» (الأنعام: ١٤١)، ولا في الركاز، فيُخرج خُمسه حين يوجد.',
                'Aucune année n’est requise pour les récoltes et les fruits — leur zakat est due à la récolte : « et acquittez-en le dû le jour de la récolte » (6:141) — ni pour le trésor enfoui (rikaz), dû dès sa découverte.'
            ) }
        ]
    },
    {
        id: 'examples', icon: 'groups',
        title: t('Worked examples', 'أمثلة من الواقع', 'Exemples concrets'),
        blocks: [
            { p: t(
                'Simple examples with assumed prices: gold 24 carats at {gold} per gram and silver at {silver} per gram. The nisab of gold is then 85 × {gold} = {ng}, and that of silver 595 × {silver} = {ns}. In your own calculation, use today’s prices.',
                'أمثلة مبسّطة بأسعار مفترضة: غرام الذهب عيار 24 بـ {gold}، وغرام الفضة بـ {silver}. فيكون نصاب الذهب 85 × {gold} = {ng}، ونصاب الفضة 595 × {silver} = {ns}. وفي حسابك استعمل أسعار يومك.',
                'Exemples simples avec des prix supposés : l’or 24 carats à {gold} le gramme et l’argent à {silver} le gramme. Le nisab de l’or est alors 85 × {gold} = {ng}, et celui de l’argent 595 × {silver} = {ns}. Pour votre calcul, prenez les prix du jour.'
            ), prices: true },
            { people: [
                {
                    id: 'employee', icon: 'badge',
                    title: t('An employee, public or private sector', 'موظف في القطاع العام أو الخاص', 'Un salarié, du public ou du privé'),
                    who: t(
                        'Earns 2,500 a month, spends most of it and saves the rest. Has chosen 1 Ramadan as his zakat day.',
                        'راتبه 2500 في الشهر، ينفق أكثره ويدّخر الباقي. اختار أول رمضان يوماً لزكاته.',
                        'Gagne 2 500 par mois, en dépense la plus grande partie et épargne le reste. A choisi le 1er Ramadan comme jour de zakat.'
                    ),
                    cases: [{ lines: [
                        { label: t('Current account on his zakat day', 'الحساب الجاري يوم الزكاة', 'Compte courant le jour de la zakat'), v: 3200 },
                        { label: t('Savings account', 'حساب التوفير', 'Livret d’épargne'), v: 12000 },
                        { label: t('Cash at home', 'نقود في البيت', 'Liquide à la maison'), v: 300 },
                        { label: t('Electricity bill due now', 'فاتورة كهرباء مستحقة الآن', 'Facture d’électricité à payer'), v: 300, minus: true },
                        { label: t('Car and furniture', 'السيارة والأثاث', 'Voiture et meubles'), skip: true }
                    ] }],
                    notes: [
                        t('Zakat is not taken from the salary when it is paid, but from what is left of it on the zakat day.', 'لا زكاة على الراتب حين يُقبض، وإنما على ما بقي منه مدّخراً يوم الزكاة.', 'La zakat ne se prend pas sur le salaire à sa réception, mais sur ce qui en reste le jour de la zakat.'),
                        t('Public or private sector: the ruling is the same.', 'لا فرق بين الوظيفة في القطاع العام والخاص: الحكم واحد.', 'Secteur public ou privé : la règle est la même.'),
                        t('Part of the balance came in during the year and has not completed a year; paying on the whole balance on one day is allowed (paying early) and simpler.', 'بعض الرصيد دخل خلال السنة ولم يكمل عليه حول، وإخراج زكاة الرصيد كله في يوم واحد جائز (من تعجيل الزكاة) وأيسر وأنفع للفقراء.', 'Une partie du solde est arrivée pendant l’année et n’a pas fait un an ; payer sur tout le solde le même jour est permis (zakat avancée) et plus simple.'),
                        t('Pension savings he cannot withdraw: contemporary scholars differ; many only make them due once he receives them.', 'أموال التقاعد التي لا يستطيع سحبها: اختلف فيها المعاصرون، وكثير منهم لا يوجب زكاتها حتى يقبضها.', 'L’épargne retraite qu’il ne peut pas retirer : les savants contemporains divergent ; beaucoup ne la soumettent à la zakat qu’à sa réception.')
                    ]
                },
                {
                    id: 'plumber', icon: 'plumbing',
                    title: t('A self-employed plumber', 'سبّاك يعمل لحسابه', 'Un plombier à son compte'),
                    who: t(
                        'Has a bank account for his work, a van and tools, and in his store parts that he fits for his customers and bills them for.',
                        'له حساب بنكي لعمله وسيارة وأدوات، وفي مخزنه قطع يركّبها لزبائنه ويحاسبهم عليها.',
                        'A un compte bancaire professionnel, une camionnette et des outils, et dans son dépôt des pièces qu’il pose chez ses clients et leur facture.'
                    ),
                    cases: [{ lines: [
                        { label: t('Business account', 'رصيد حساب العمل', 'Compte professionnel'), v: 6000 },
                        { label: t('Cash', 'نقود', 'Liquide'), v: 800 },
                        { label: t('Invoices customers will pay', 'فواتير عند زبائن سيدفعونها', 'Factures que les clients vont payer'), v: 2400 },
                        { label: t('Parts in stock, billed to customers (value today)', 'قطع في المخزن يبيعها لزبائنه (بقيمتها اليوم)', 'Pièces en stock, facturées aux clients (valeur du jour)'), v: 1500 },
                        { label: t('Supplier invoice due now', 'فاتورة مورّد مستحقة الآن', 'Facture fournisseur à payer'), v: 900, minus: true },
                        { label: t('Van, tools and workshop', 'السيارة والأدوات والورشة', 'Camionnette, outils et atelier'), skip: true }
                    ] }],
                    notes: [
                        t('Tools, machines and the work vehicle are not for sale: no zakat on them.', 'أدوات العمل والآلات وسيارة العمل ليست للبيع، فلا زكاة فيها.', 'Les outils, machines et le véhicule de travail ne sont pas à vendre : pas de zakat dessus.'),
                        t('Money owed by customers who will not or cannot pay is not counted; when it is recovered, it is added on the next zakat day.', 'الديون على زبائن مماطلين أو معسرين لا يرجو سدادها لا تُحسب، فإذا قبضها ضمّها إلى ماله في يوم الزكاة التالي.', 'Les créances sur des clients qui ne paieront pas ne sont pas comptées ; une fois récupérées, elles s’ajoutent au jour de zakat suivant.')
                    ]
                },
                {
                    id: 'merchant', icon: 'storefront',
                    title: t('A shopkeeper', 'تاجر صاحب محل', 'Un commerçant'),
                    who: t(
                        'Owns a clothes shop. On his zakat day he values his stock at its market price.',
                        'صاحب محل ملابس، يقوّم بضاعته يوم الزكاة بسعر السوق.',
                        'Tient une boutique de vêtements. Le jour de la zakat, il évalue son stock au prix du marché.'
                    ),
                    cases: [{ lines: [
                        { label: t('Stock in the shop and the store (market value that day)', 'البضاعة في المحل والمخزن (بقيمتها في السوق يومئذ)', 'Stock en boutique et en réserve (valeur de marché ce jour-là)'), v: 40000 },
                        { label: t('Bank and till', 'البنك والصندوق', 'Banque et caisse'), v: 15000 },
                        { label: t('Money owed by reliable customers', 'ديون له على زبائن ثقات', 'Créances sur des clients fiables'), v: 3000 },
                        { label: t('Supplier debts due', 'ديون للمورّدين مستحقة', 'Dettes fournisseurs échues'), v: 8000, minus: true },
                        { label: t('Shop, shelves and equipment', 'المحل والرفوف والتجهيزات', 'Local, rayonnages et équipement'), skip: true }
                    ] }],
                    notes: [
                        t('Stock is valued at what it is worth on the zakat day, not at what it cost.', 'تُقوَّم البضاعة بقيمتها يوم الزكاة لا بثمن شرائها.', 'Le stock est évalué à ce qu’il vaut le jour de la zakat, non à son prix d’achat.'),
                        t('Slow-moving stock is still counted, at its value.', 'البضاعة الكاسدة تُحسب أيضاً بقيمتها.', 'Le stock qui se vend mal est compté aussi, à sa valeur.')
                    ]
                },
                {
                    id: 'student', icon: 'school',
                    title: t('A student', 'طالب', 'Un étudiant'),
                    who: t(
                        'Studies at university and has kept 1,800 from his grant and a summer job for a full year.',
                        'يدرس في الجامعة، وادّخر من منحته ومن عمل في الصيف 1800 بقيت عنده سنة كاملة.',
                        'Étudie à l’université et a gardé 1 800 de sa bourse et d’un job d’été pendant une année entière.'
                    ),
                    cases: [{ lines: [
                        { label: t('Savings', 'المدّخرات', 'Économies'), v: 1800 }
                    ] }],
                    notes: [
                        t('Here the two nisabs give different answers: with silver, zakat is due; with gold, nothing is due.', 'هنا يختلف الحكم باختلاف النصاب: على نصاب الفضة تجب الزكاة، وعلى نصاب الذهب لا شيء عليه.', 'Ici les deux nisabs donnent des réponses différentes : avec l’argent, la zakat est due ; avec l’or, rien n’est dû.'),
                        t('No zakat on the grant when it is received: only on what is still saved after a year.', 'لا زكاة على المنحة حين يقبضها، وإنما على ما بقي منها مدّخراً بعد الحول.', 'Pas de zakat sur la bourse à sa réception : seulement sur ce qui reste épargné après un an.'),
                        t('Zakat al-fitr: paid for him by whoever supports him, or by himself.', 'زكاة الفطر: يخرجها عنه من ينفق عليه، أو يخرجها هو عن نفسه.', 'Zakat al-fitr : payée pour lui par celui qui l’entretient, ou par lui-même.')
                    ]
                },
                {
                    id: 'girl', icon: 'woman',
                    title: t('An unmarried young woman', 'فتاة غير متزوجة', 'Une jeune femme non mariée'),
                    who: t(
                        'Works and lives with her parents. Has saved 5,000 and wears 60 g of 18-carat gold jewellery (45 g of pure gold).',
                        'تعمل وتسكن مع أهلها، ادّخرت 5000، وعندها حليّ ذهب تلبسه وزنه 60 غراماً عيار 18، أي 45 غراماً من الذهب الخالص.',
                        'Travaille et vit chez ses parents. A épargné 5 000 et porte 60 g de bijoux en or 18 carats (45 g d’or pur).'
                    ),
                    cases: [
                        { title: t('Majority view (Malikis, Shafiʿis, Hanbalis): no zakat on jewellery that is worn', 'على قول الجمهور (المالكية والشافعية والحنابلة): لا زكاة في الحليّ الملبوس', 'Avis de la majorité (malikites, chafiʿites, hanbalites) : pas de zakat sur les bijoux portés'), lines: [
                            { label: t('Savings', 'المدّخرات', 'Économies'), v: 5000 },
                            { label: t('Jewellery she wears', 'الحليّ الملبوس', 'Bijoux portés'), skip: true }
                        ] },
                        { title: t('Hanafi view: jewellery is zakatable', 'على قول الحنفية: في الحليّ زكاة', 'Avis hanafite : les bijoux sont soumis à la zakat'), lines: [
                            { label: t('Savings', 'المدّخرات', 'Économies'), v: 5000 },
                            { label: t('Jewellery: 45 g of pure gold × price', 'الحليّ: 45 غراماً من الذهب الخالص × السعر', 'Bijoux : 45 g d’or pur × prix'), v: 45 * PRICES.gold }
                        ] }
                    ],
                    notes: [
                        t('What she owns, she pays the zakat of: not her father or brother.', 'ما تملكه هي تزكّيه هي، لا أبوها ولا أخوها.', 'Ce qu’elle possède, c’est elle qui en paie la zakat, pas son père ni son frère.'),
                        t('Jewellery kept as savings rather than worn is zakatable for all.', 'الحليّ المدّخر لا للبس فيه الزكاة عند الجميع.', 'Les bijoux gardés comme épargne, et non portés, sont soumis à la zakat pour tous.')
                    ]
                },
                {
                    id: 'boy', icon: 'man',
                    title: t('An unmarried young man', 'شابّ غير متزوج', 'Un jeune homme non marié'),
                    who: t(
                        'Saving to get married: has had 11,000 in his account for a year, and a car he uses.',
                        'يدّخر للزواج: في حسابه 11000 مرّ عليها عام، وعنده سيارة يستعملها.',
                        'Économise pour se marier : a 11 000 sur son compte depuis un an, et une voiture qu’il utilise.'
                    ),
                    cases: [{ lines: [
                        { label: t('Savings for marriage', 'مدّخرات الزواج', 'Épargne pour le mariage'), v: 11000 },
                        { label: t('Car he uses', 'السيارة التي يستعملها', 'Voiture qu’il utilise'), skip: true }
                    ] }],
                    notes: [
                        t('Intending to spend the money on marriage or a home does not cancel zakat while the money is his and a year has passed on it.', 'نيّة صرف المال في الزواج أو شراء بيت لا تُسقط الزكاة ما دام المال في ملكه وحال عليه الحول.', 'L’intention de dépenser cet argent pour le mariage ou un logement n’annule pas la zakat tant qu’il le possède et qu’un an est passé.'),
                        t('Gold owned by a man is not jewellery he may wear: it is zakatable for all once it reaches the nisab.', 'الذهب الذي يملكه الرجل ليس حليّاً يلبسه، ففيه الزكاة عند الجميع إذا بلغ النصاب.', 'L’or possédé par un homme n’est pas un bijou qu’il peut porter : il est soumis à la zakat pour tous dès le nisab.')
                    ]
                }
            ] }
        ]
    },
    {
        id: 'who', icon: 'diversity_3',
        title: t('Who receives zakat', 'لمن تُعطى الزكاة', 'À qui donner la zakat'),
        blocks: [
            { p: t('Allah named the eight kinds of people who may receive it:', 'حدّد الله مصارف الزكاة الثمانية في قوله:', 'Allah a nommé les huit catégories de bénéficiaires :') },
            { verse: [9, 60] },
            { list: [
                t('The poor.', 'الفقراء.', 'Les pauvres.'),
                t('The needy.', 'المساكين.', 'Les nécessiteux.'),
                t('Those who collect and distribute it.', 'العاملون عليها: من يجمعونها ويوزّعونها.', 'Ceux qui la collectent et la distribuent.'),
                t('Those whose hearts are to be won over.', 'المؤلّفة قلوبهم.', 'Ceux dont les cœurs sont à gagner.'),
                t('Freeing captives.', 'في الرقاب: تحرير الأسرى والرقيق.', 'L’affranchissement des captifs.'),
                t('People in debt who cannot repay.', 'الغارمون: المدينون العاجزون عن السداد.', 'Les endettés qui ne peuvent pas rembourser.'),
                t('In the cause of Allah.', 'في سبيل الله.', 'Dans le sentier d’Allah.'),
                t('The stranded traveller.', 'ابن السبيل: المسافر المنقطع.', 'Le voyageur en détresse.')
            ] },
            { note: t(
                'It is not given to your parents and grandparents, your children and grandchildren, or your wife, as you must already provide for them. It may be given to a brother, sister or other relatives in need, and they come first.',
                'لا تُعطى الزكاة للوالدين والأجداد، ولا للأبناء والأحفاد، ولا للزوجة، لأن نفقتهم واجبة عليك. ويجوز إعطاؤها للإخوة والأخوات والأقارب المحتاجين، وهم أولى بها.',
                'Elle ne se donne pas aux parents et grands-parents, aux enfants et petits-enfants, ni à l’épouse, que vous devez déjà entretenir. Elle peut aller à un frère, une sœur ou d’autres proches dans le besoin, qui passent en premier.'
            ) }
        ]
    },
    {
        id: 'fitr', icon: 'rice_bowl',
        title: t('Zakat al-fitr', 'زكاة الفطر', 'Zakat al-fitr'),
        blocks: [
            { p: t(
                'Zakat al-fitr is due at the end of Ramadan on every Muslim, young or old, male or female. The head of the family pays it for himself and for those he supports, if he has more than the food his family needs for the day and night of Eid.',
                'زكاة الفطر واجبة في آخر رمضان على كل مسلم، صغيراً كان أو كبيراً، ذكراً أو أنثى. يخرجها المسلم عن نفسه وعمّن ينفق عليهم، إذا ملك ما يزيد عن قوته وقوت عياله يوم العيد وليلته.',
                'La zakat al-fitr est due à la fin du Ramadan pour chaque musulman, petit ou grand, homme ou femme. Le chef de famille la paie pour lui et pour ceux qu’il entretient, s’il a plus que la nourriture de sa famille pour le jour et la nuit de l’Aïd.'
            ) },
            { hadith: t(
                'The Messenger of Allah ﷺ made zakat al-fitr obligatory: “a saʿ of dates or a saʿ of barley, on the slave and the free, male and female, young and old among the Muslims, and he ordered that it be given before people go out to the prayer.”',
                '«فَرَضَ رَسُولُ اللَّهِ صلى الله عليه وسلم زَكَاةَ الْفِطْرِ صَاعًا مِنْ تَمْرٍ، أَوْ صَاعًا مِنْ شَعِيرٍ عَلَى الْعَبْدِ وَالْحُرِّ، وَالذَّكَرِ وَالأُنْثَى، وَالصَّغِيرِ وَالْكَبِيرِ مِنَ الْمُسْلِمِينَ، وَأَمَرَ بِهَا أَنْ تُؤَدَّى قَبْلَ خُرُوجِ النَّاسِ إِلَى الصَّلاَةِ»',
                'Le Messager d’Allah ﷺ a prescrit la zakat al-fitr : « un saʿ de dattes ou un saʿ d’orge, pour l’esclave et le libre, l’homme et la femme, le petit et le grand parmi les musulmans, et il a ordonné de la donner avant que les gens ne sortent pour la prière. »'
            ), ref: t('Bukhari 1503, from Ibn ʿUmar', 'رواه البخاري (1503) عن ابن عمر', 'Boukhari 1503, d’après Ibn ʿOmar') },
            { hadith: t(
                '“…a purification for the one who fasted from idle and indecent talk, and food for the poor. Whoever gives it before the prayer, it is an accepted zakat; whoever gives it after the prayer, it is one of the ordinary charities.”',
                '«طُهْرَةً لِلصَّائِمِ مِنَ اللَّغْوِ وَالرَّفَثِ وَطُعْمَةً لِلْمَسَاكِينِ، مَنْ أَدَّاهَا قَبْلَ الصَّلاَةِ فَهِيَ زَكَاةٌ مَقْبُولَةٌ، وَمَنْ أَدَّاهَا بَعْدَ الصَّلاَةِ فَهِيَ صَدَقَةٌ مِنَ الصَّدَقَاتِ»',
                '« …une purification pour le jeûneur des paroles futiles et grossières, et une nourriture pour les pauvres. Qui la donne avant la prière, c’est une zakat acceptée ; qui la donne après, c’est une aumône parmi d’autres. »'
            ), ref: t('Abu Dawud 1609, from Ibn ʿAbbas', 'رواه أبو داود (1609) عن ابن عباس', 'Abou Daoud 1609, d’après Ibn ʿAbbas') },
            { h: t('How much', 'مقدارها', 'Combien') },
            { p: t(
                'One saʿ per person of the staple food of the country: dates, wheat, barley, rice, couscous… A saʿ is about 2.5 to 3 kg.',
                'صاع عن كل شخص من غالب قوت البلد: تمر أو قمح أو شعير أو أرز أو كسكس… والصاع نحو 2.5 إلى 3 كيلوغرامات.',
                'Un saʿ par personne de la nourriture de base du pays : dattes, blé, orge, riz, couscous… Un saʿ fait environ 2,5 à 3 kg.'
            ) },
            { note: t(
                'Giving money instead: the majority (Malikis, Shafiʿis, Hanbalis) give food, as in the hadith; the Hanafis allow its value in money. The mosques and councils of each country announce an amount for those who give money.',
                'إخراجها نقداً: الجمهور (المالكية والشافعية والحنابلة) على إخراجها طعاماً كما في الحديث، وأجاز الحنفية إخراج قيمتها. وتعلن المساجد والمجالس في كل بلد مبلغاً لمن يأخذ بالقيمة.',
                'La donner en argent : la majorité (malikites, chafiʿites, hanbalites) la donne en nourriture, comme dans le hadith ; les hanafites permettent sa valeur en argent. Les mosquées et conseils de chaque pays annoncent un montant pour qui la donne en argent.'
            ) },
            { h: t('When', 'وقتها', 'Quand') },
            { p: t(
                'Before the Eid prayer. It may be given a day or two before Eid, as the Companions did (Bukhari 1511). It must not be delayed after the prayer.',
                'قبل صلاة العيد، ويجوز إخراجها قبل العيد بيوم أو يومين كما كان الصحابة يفعلون (البخاري 1511). ولا تؤخَّر عن صلاة العيد.',
                'Avant la prière de l’Aïd. On peut la donner un ou deux jours avant l’Aïd, comme le faisaient les Compagnons (Boukhari 1511). Elle ne doit pas être retardée après la prière.'
            ) },
            { h: t('To whom', 'لمن', 'À qui') },
            { p: t('To the poor and the needy.', 'للفقراء والمساكين.', 'Aux pauvres et aux nécessiteux.') },
            { h: t('Example', 'مثال', 'Exemple') },
            { p: t(
                'A family of five (father, mother and three children): the father gives 5 saʿ, about 12.5 to 15 kg of food — or, for those who give money, five times the amount announced in his country.',
                'أسرة من خمسة (الأب والأم وثلاثة أبناء): يخرج الأب خمسة آصع، أي نحو 12.5 إلى 15 كيلوغراماً من الطعام، أو خمسة أضعاف المبلغ المعلن في بلده لمن يأخذ بالقيمة.',
                'Une famille de cinq (le père, la mère et trois enfants) : le père donne 5 saʿ, environ 12,5 à 15 kg de nourriture — ou, pour qui la donne en argent, cinq fois le montant annoncé dans son pays.'
            ) },
            { note: t('Giving it for a baby not yet born is recommended, not obligatory.', 'ويستحب إخراجها عن الجنين ولا تجب عنه.', 'La donner pour l’enfant à naître est recommandé, non obligatoire.') }
        ]
    },
    {
        id: 'adha', icon: 'mosque',
        title: t('The sacrifice of Eid al-Adha', 'الأضحية (عيد الأضحى)', 'Le sacrifice de l’Aïd al-Adha'),
        blocks: [
            { p: t(
                'The sacrifice (udhiya) is not a zakat but an act of worship: slaughtering a sheep, goat, cow or camel on Eid al-Adha and the days after it, following the Prophet ﷺ and the way of Ibrahim, peace be upon him.',
                'الأضحية ليست زكاة، بل عبادة يتقرّب بها المسلم إلى الله بذبح شاة أو بقرة أو ناقة يوم عيد الأضحى وما بعده، اقتداءً بالنبي ﷺ وإحياءً لسنّة إبراهيم عليه السلام.',
                'Le sacrifice (oudhiya) n’est pas une zakat mais un acte d’adoration : sacrifier un mouton, une chèvre, une vache ou un chameau le jour de l’Aïd al-Adha et les jours suivants, à l’exemple du Prophète ﷺ et dans la voie d’Ibrahim, paix sur lui.'
            ) },
            { verse: [108, 2] },
            { verse: [22, 37] },
            { hadith: t(
                '“The Prophet ﷺ sacrificed two horned rams, white with black; he slaughtered them with his own hand, said the name of Allah and Allahu akbar.”',
                '«ضَحَّى النَّبِيُّ صلى الله عليه وسلم بِكَبْشَيْنِ أَمْلَحَيْنِ أَقْرَنَيْنِ، ذَبَحَهُمَا بِيَدِهِ، وَسَمَّى وَكَبَّرَ»',
                '« Le Prophète ﷺ sacrifia deux béliers cornus, blancs tachetés de noir ; il les égorgea de sa main, prononça le nom d’Allah et Allahou akbar. »'
            ), ref: t('Bukhari 5565, from Anas', 'رواه البخاري (5565) عن أنس', 'Boukhari 5565, d’après Anas') },
            { h: t('Its ruling', 'حكمها', 'Son statut') },
            { p: t(
                'A confirmed sunna for whoever can afford it according to the majority; obligatory for the well-off according to the Hanafis. Whoever can afford it should not leave it.',
                'سنّة مؤكدة لمن قدر عليها عند الجمهور، وواجبة على الموسر عند الحنفية؛ فلا ينبغي لمن قدر عليها أن يتركها.',
                'Une sunna confirmée pour qui en a les moyens selon la majorité ; obligatoire pour l’aisé selon les hanafites. Qui en a les moyens ne devrait pas la délaisser.'
            ) },
            { h: t('Before Eid', 'قبلها', 'Avant l’Aïd') },
            { hadith: t(
                '“When you see the new moon of Dhu al-Hijja and one of you wants to sacrifice, let him leave his hair and his nails.”',
                '«إِذَا رَأَيْتُمْ هِلاَلَ ذِي الْحِجَّةِ وَأَرَادَ أَحَدُكُمْ أَنْ يُضَحِّيَ فَلْيُمْسِكْ عَنْ شَعْرِهِ وَأَظْفَارِهِ»',
                '« Quand vous voyez le croissant de Dhou al-Hijja et que l’un de vous veut sacrifier, qu’il laisse ses cheveux et ses ongles. »'
            ), ref: t('Muslim 1977, from Umm Salama', 'رواه مسلم (1977) عن أم سلمة', 'Mouslim 1977, d’après Oumm Salama') },
            { p: t('This concerns the one who offers the sacrifice, not the family members it is offered for.', 'وهذا لمن يضحّي، لا لأهل بيته الذين يضحّي عنهم.', 'Cela concerne celui qui offre le sacrifice, non les membres de la famille pour qui il est offert.') },
            { h: t('Which animal', 'ما يجزئ منها', 'Quel animal') },
            { list: [
                t('A sheep or a goat: one for a man and his household.', 'الشاة من الضأن أو المعز: واحدة عن الرجل وأهل بيته.', 'Un mouton ou une chèvre : un seul pour l’homme et sa famille.'),
                t('A cow or a camel: may be shared by seven people (Muslim 1318).', 'البقرة أو الناقة: يشترك فيها سبعة (مسلم 1318).', 'Une vache ou un chameau : peut être partagé entre sept personnes (Mouslim 1318).'),
                t('Minimum ages differ slightly between the schools; commonly: sheep from 6 months to a year, goat one year, cow two years, camel five years.', 'وللسنّ حدّ أدنى يختلف قليلاً بين المذاهب، والمشهور: الضأن من ستة أشهر إلى سنة، والمعز سنة، والبقر سنتان، والإبل خمس سنين.', 'L’âge minimum varie un peu selon les écoles ; couramment : mouton de 6 mois à un an, chèvre un an, vache deux ans, chameau cinq ans.')
            ] },
            { hadith: t(
                '“Four are not acceptable as sacrifices: the one-eyed whose blindness is clear, the sick whose sickness is clear, the lame whose limp is clear, and the emaciated with no marrow.”',
                '«أَرْبَعٌ لاَ تَجُوزُ فِي الأَضَاحِي: الْعَوْرَاءُ بَيِّنٌ عَوَرُهَا، وَالْمَرِيضَةُ بَيِّنٌ مَرَضُهَا، وَالْعَرْجَاءُ بَيِّنٌ ظَلْعُهَا، وَالْكَسِيرُ الَّتِي لاَ تَنْقَى»',
                '« Quatre ne conviennent pas au sacrifice : la borgne dont la cécité est évidente, la malade dont la maladie est évidente, la boiteuse dont la boiterie est évidente, et la bête décharnée sans moelle. »'
            ), ref: t('Abu Dawud 2802, from al-Baraʾ ibn ʿAzib', 'رواه أبو داود (2802) عن البراء بن عازب', 'Abou Daoud 2802, d’après al-Baraʾ ibn ʿAzib') },
            { h: t('When', 'وقتها', 'Quand') },
            { hadith: t(
                '“Whoever slaughters before the prayer has slaughtered for himself; whoever slaughters after the prayer has completed his rite and followed the way of the Muslims.”',
                '«مَنْ ذَبَحَ قَبْلَ الصَّلاَةِ فَإِنَّمَا ذَبَحَ لِنَفْسِهِ، وَمَنْ ذَبَحَ بَعْدَ الصَّلاَةِ فَقَدْ تَمَّ نُسُكُهُ، وَأَصَابَ سُنَّةَ الْمُسْلِمِينَ»',
                '« Qui égorge avant la prière a égorgé pour lui-même ; qui égorge après la prière a accompli son rite et suivi la voie des musulmans. »'
            ), ref: t('Bukhari 5546, from Anas', 'رواه البخاري (5546) عن أنس', 'Boukhari 5546, d’après Anas') },
            { p: t(
                'From after the Eid prayer until sunset on the 12th of Dhu al-Hijja according to the majority, or the 13th (the last day of Tashriq) according to the Shafiʿis and those who agree with them.',
                'من بعد صلاة العيد إلى غروب شمس اليوم الثاني عشر من ذي الحجة عند الجمهور، أو الثالث عشر (آخر أيام التشريق) عند الشافعية ومن وافقهم.',
                'Après la prière de l’Aïd jusqu’au coucher du soleil le 12 Dhou al-Hijja selon la majorité, ou le 13 (dernier jour de Tachriq) selon les chafiʿites et ceux qui les suivent.'
            ) },
            { h: t('Sharing the meat', 'توزيعها', 'Partager la viande') },
            { p: t(
                'Eat from it, give some as gifts and some in charity; many scholars recommend thirds. Nothing of it is sold, not even the skin, and the butcher is not paid with it (Bukhari 1716).',
                'يأكل منها ويُهدي ويتصدّق، واستحب كثير من العلماء تقسيمها أثلاثاً. ولا يبيع منها شيئاً ولا جلدها، ولا يُعطي الجزّار أجرته منها (البخاري 1716).',
                'On en mange, on en offre et on en donne en aumône ; beaucoup de savants recommandent de la partager en tiers. Rien n’en est vendu, pas même la peau, et le boucher n’est pas payé avec (Boukhari 1716).'
            ) },
            { h: t('Example', 'مثال', 'Exemple') },
            { p: t(
                'A family living in a European city: the father buys one sheep for himself and his household, or shares a cow with six others, or appoints a trusted association to sacrifice for him in a country in need — appointing someone is allowed.',
                'أسرة تعيش في مدينة أوروبية: يشتري الأب كبشاً واحداً عنه وعن أهل بيته، أو يشترك مع ستة في بقرة، أو يوكّل جمعية موثوقة تذبح عنه في بلد محتاج، والتوكيل جائز.',
                'Une famille vivant dans une ville européenne : le père achète un mouton pour lui et sa famille, ou partage une vache avec six autres, ou mandate une association de confiance qui sacrifie pour lui dans un pays dans le besoin — le mandat est permis.'
            ) }
        ]
    }
];
