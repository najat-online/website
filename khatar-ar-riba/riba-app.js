import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The danger of riba (خطر الربا): the verses and hadiths, what riba is and its two kinds, the forms it takes
// today, the lawful alternatives, and how to get out of it. Points the scholars differ on are said so.
const DOC = {
    lead: t('No sin in the Quran is met with a declaration of war from Allah and His Messenger but riba. Know it, to keep away from it.',
        'لم يُؤذن في القرآن بحرب من الله ورسوله على ذنب إلا الربا. فاعرفه لتجتنبه.',
        'Aucun péché du Coran n’est puni d’une déclaration de guerre d’Allah et de Son Messager sauf le riba. Connaissez-le, pour vous en garder.'),
    sections: [
        {
            id: 'quran', icon: 'menu_book', title: t('In the Quran', 'في القرآن', 'Dans le Coran'),
            blocks: [
                { verse: [2, 275] },
                { verse: [2, 278, 279] },
                { verse: [2, 276] },
                { p: t('Riba was forbidden step by step: first it was said not to grow with Allah (30:39), then the Jews were blamed for taking it (4:161), then “do not consume riba, doubled and multiplied” (3:130), and lastly the verses of al-Baqara, among the last revealed.', 'حُرّم الربا بالتدريج: أولاً أنه لا يربو عند الله (الروم: ٣٩)، ثم ذمّ اليهود بأخذه (النساء: ١٦١)، ثم «لَا تَأْكُلُوا الرِّبَا أَضْعَافًا مُضَاعَفَةً» (آل عمران: ١٣٠)، وأخيراً آيات البقرة من آخر ما نزل.', 'Le riba fut interdit par étapes : d’abord il ne fructifie pas auprès d’Allah (30:39), puis les juifs furent blâmés de le prendre (4:161), puis « ne mangez pas l’usure en la multipliant » (3:130), enfin les versets d’al-Baqara, parmi les derniers révélés.') }
            ]
        },
        {
            id: 'sunnah', icon: 'history_edu', title: t('In the Sunnah', 'في السنة', 'Dans la Sunna'),
            blocks: [
                { hadith: { text: t('“Avoid the seven that destroy”… among them “consuming riba”.', '«اجْتَنِبُوا السَّبْعَ الْمُوبِقَاتِ»… وذكر منها: «وَأَكْلُ الرِّبَا».', '« Évitez les sept péchés destructeurs »… dont « manger le riba ».'), ref: t('Bukhari 2766, Muslim 89 (Abu Hurayra)', 'البخاري ٢٧٦٦، مسلم ٨٩ (أبو هريرة)', 'Boukhari 2766, Mouslim 89 (Abou Hourayra)') } },
                { hadith: { text: t('The Messenger of Allah ﷺ cursed the one who consumes riba, the one who pays it, the one who writes it and its two witnesses, and said: “They are all alike.”', 'لَعَنَ رَسُولُ اللَّهِ ﷺ آكِلَ الرِّبَا، وَمُؤْكِلَهُ، وَكَاتِبَهُ، وَشَاهِدَيْهِ، وَقَالَ: «هُمْ سَوَاءٌ».', 'Le Messager d’Allah ﷺ maudit celui qui mange le riba, celui qui le donne, celui qui l’écrit et ses deux témoins, et dit : « Ils sont égaux. »'), ref: t('Muslim 1598 (Jabir)', 'مسلم ١٥٩٨ (جابر)', 'Mouslim 1598 (Jabir)') } },
                { list: [
                    t('In a dream shown to him ﷺ, a man swam in a river of blood and was stoned in the mouth each time he tried to come out: he was the one who consumed riba (Bukhari 2085).', 'رأى ﷺ في منامه رجلاً يسبح في نهر من دم، كلما أراد أن يخرج رُمي بحجر في فيه: هو آكل الربا (البخاري ٢٠٨٥).', 'En rêve, il ﷺ vit un homme nageant dans un fleuve de sang, frappé d’une pierre à la bouche à chaque fois qu’il voulait en sortir : c’était le mangeur de riba (Boukhari 2085).'),
                    t('“A dirham of riba that a man consumes knowingly is worse than thirty-six acts of zina” (Ahmad 21957, graded sahih by al-Albani).', '«دِرْهَمُ رِبًا يَأْكُلُهُ الرَّجُلُ وَهُوَ يَعْلَمُ أَشَدُّ مِنْ سِتَّةٍ وَثَلَاثِينَ زَنْيَةً» (أحمد ٢١٩٥٧، وصححه الألباني).', '« Un dirham de riba qu’un homme mange en le sachant est pire que trente-six fornications » (Ahmad 21957, jugé authentique par al-Albani).'),
                    t('“Riba, however much it grows, ends in little” (Ibn Majah 2279, Ahmad 3754).', '«الرِّبَا وَإِنْ كَثُرَ فَإِنَّ عَاقِبَتَهُ تَصِيرُ إِلَى قُلٍّ» (ابن ماجه ٢٢٧٩، أحمد ٣٧٥٤).', '« Le riba, même abondant, finit en peu » (Ibn Maja 2279, Ahmad 3754).'),
                    t('In the Farewell Sermon: “The riba of the Ignorance is abolished, and the first riba I abolish is our own, that of al-ʿAbbas” (Muslim 1218).', 'وفي خطبة الوداع: «وَرِبَا الْجَاهِلِيَّةِ مَوْضُوعٌ، وَأَوَّلُ رِبًا أَضَعُ رِبَانَا، رِبَا عَبَّاسِ بْنِ عَبْدِ الْمُطَّلِبِ» (مسلم ١٢١٨).', 'Au sermon d’adieu : « Le riba de l’ignorance est aboli, et le premier riba que j’abolis est le nôtre, celui d’al-ʿAbbas » (Mouslim 1218).'),
                    t('“A time will come when a man will not care whether what he takes is lawful or unlawful” (Bukhari 2059).', '«يَأْتِي عَلَى النَّاسِ زَمَانٌ لَا يُبَالِي الْمَرْءُ مَا أَخَذَ مِنْهُ، أَمِنَ الْحَلَالِ أَمْ مِنَ الْحَرَامِ» (البخاري ٢٠٥٩).', '« Viendra un temps où l’homme ne se souciera plus de savoir si ce qu’il prend est licite ou illicite » (Boukhari 2059).')] }
            ]
        },
        {
            id: 'what', icon: 'help', title: t('What riba is: its two kinds', 'ما الربا؟ نوعاه', 'Ce qu’est le riba : ses deux formes'),
            blocks: [
                { cards: [
                    { icon: 'schedule', title: t('Riba of delay (al-nasiʾa)', 'ربا النسيئة', 'Le riba du délai (an-nasiʾa)'), text: t('An increase demanded for time: a loan paid back with more, or “pay or the debt grows”. The riba of the Ignorance, forbidden by consensus — and the interest of today’s loans.', 'زيادة مقابل الأجل: قرض يُردّ بأكثر منه، أو «تقضي أم تُربي». ربا الجاهلية المحرّم بالإجماع، وهو فائدة القروض اليوم.', 'Un surplus exigé pour le temps : un prêt rendu avec plus, ou « paie ou la dette grossit ». Le riba de l’ignorance, interdit par consensus — et l’intérêt des prêts d’aujourd’hui.') },
                    { icon: 'swap_horiz', title: t('Riba of excess (al-fadl)', 'ربا الفضل', 'Le riba de l’excédent (al-fadl)'), text: t('Exchanging one of the six kinds for more of the same kind. “Gold for gold, silver for silver, wheat for wheat, barley for barley, dates for dates, salt for salt: like for like, equal for equal, hand to hand” (Muslim 1587).', 'بيع الصنف الربوي بجنسه متفاضلاً: «الذَّهَبُ بِالذَّهَبِ، وَالْفِضَّةُ بِالْفِضَّةِ، وَالْبُرُّ بِالْبُرِّ، وَالشَّعِيرُ بِالشَّعِيرِ، وَالتَّمْرُ بِالتَّمْرِ، وَالْمِلْحُ بِالْمِلْحِ، مِثْلًا بِمِثْلٍ، سَوَاءً بِسَوَاءٍ، يَدًا بِيَدٍ» (مسلم ١٥٨٧).', 'Échanger l’une des six denrées contre davantage de la même : « L’or contre l’or, l’argent contre l’argent, le blé contre le blé, l’orge contre l’orge, les dattes contre les dattes, le sel contre le sel : à poids égal, de la main à la main » (Mouslim 1587).') }] },
                { tip: t('Bilal brought fine dates bought with twice their weight of poor dates. He ﷺ said: “Oh! The very essence of riba. Do not do it: sell the dates, then buy with the price” (Bukhari 2312, Muslim 1594).', 'جاء بلال بتمر جيد اشتراه بصاعين من تمر رديء، فقال ﷺ: «أَوَّهْ، عَيْنُ الرِّبَا، لَا تَفْعَلْ، وَلَكِنْ إِذَا أَرَدْتَ أَنْ تَشْتَرِيَ فَبِعِ التَّمْرَ بِبَيْعٍ آخَرَ ثُمَّ اشْتَرِ بِهِ» (البخاري ٢٣١٢، مسلم ١٥٩٤).', 'Bilal apporta de bonnes dattes achetées avec le double de mauvaises. Il ﷺ dit : « Ah ! L’essence même du riba. Ne fais pas cela : vends les dattes, puis achète avec le prix » (Boukhari 2312, Mouslim 1594).') },
                { p: t('Money today takes the rule of gold and silver for most scholars (the councils of fiqh): changing currency is done on the spot, and a loan of money is paid back in the same amount.', 'والأوراق النقدية اليوم تأخذ حكم الذهب والفضة عند جمهور المعاصرين (المجامع الفقهية): فالصرف يدًا بيد، والقرض يُردّ بمثله.', 'La monnaie d’aujourd’hui prend la règle de l’or et de l’argent pour la plupart des savants (les académies de fiqh) : le change se fait sur-le-champ, et un prêt d’argent se rend à l’identique.') }
            ]
        },
        {
            id: 'today', icon: 'credit_card', title: t('Riba today', 'الربا اليوم', 'Le riba aujourd’hui'),
            blocks: [
                { list: [
                    t('Loans with interest: personal, car, student loans, and conventional mortgages.', 'القروض بفائدة: الشخصية وقروض السيارات والدراسة والرهن العقاري التقليدي.', 'Les prêts à intérêt : personnels, auto, étudiants, et les crédits immobiliers classiques.'),
                    t('Credit card interest on an unpaid balance, and penalties for late payment that grow with time.', 'فوائد البطاقة الائتمانية على الرصيد المتأخر، وغرامات التأخير التي تزيد مع الزمن.', 'Les intérêts de carte de crédit sur le solde impayé, et les pénalités de retard qui croissent avec le temps.'),
                    t('Interest earned on savings accounts and conventional bonds.', 'فوائد حسابات التوفير والسندات التقليدية.', 'Les intérêts des livrets d’épargne et des obligations classiques.'),
                    t('A loan that brings the lender a benefit as a condition: scholars agree it is riba; “every loan that brings a benefit is riba” is a saying of the Companions and a rule of the jurists, not an authentic hadith.', 'القرض الذي يُشترط فيه نفع للمقرض ربا باتفاق العلماء، و«كل قرض جرّ نفعاً فهو ربا» أثر عن الصحابة وقاعدة فقهية، لا حديث صحيح.', 'Un prêt qui rapporte au prêteur un avantage stipulé : c’est du riba pour les savants ; « tout prêt qui rapporte un avantage est riba » est une parole des Compagnons et une règle des juristes, pas un hadith authentique.'),
                    t('Buying or selling gold on credit, or exchanging currencies with delivery later.', 'بيع الذهب أو شراؤه بالتقسيط، وصرف العملات مع تأجيل القبض.', 'Acheter ou vendre de l’or à crédit, ou changer des devises avec livraison différée.')] },
                { tip: t('Necessity is real but narrow: some councils allowed a conventional mortgage for Muslims abroad when no alternative exists (European Council for Fatwa, 1999); most scholars did not. Ask a scholar you trust about your own case.', 'الضرورة معتبرة لكنها ضيقة: أجاز بعض المجامع القرض العقاري للمسلمين في الغرب عند انعدام البديل (المجلس الأوروبي للإفتاء ١٩٩٩)، ومنعه أكثر العلماء. فاسأل عالماً تثق به عن حالك.', 'La nécessité est réelle mais étroite : certains conseils ont admis le crédit immobilier pour les musulmans d’Occident sans alternative (Conseil européen de la fatwa, 1999) ; la plupart des savants l’ont refusé. Demandez à un savant de confiance pour votre cas.'), icon: 'balance' }
            ]
        },
        {
            id: 'halal', icon: 'verified', title: t('The lawful alternatives', 'البدائل الحلال', 'Les alternatives licites'),
            blocks: [
                { verse: [2, 275] },
                { cards: [
                    { icon: 'handshake', title: t('The good loan (qard hasan)', 'القرض الحسن', 'Le beau prêt (qard hasan)'), text: t('Lend for Allah and be paid back the same. Giving the debtor time is charity (2:280).', 'أقرض لله واسترد مثله، وإنظار المعسر صدقة (البقرة: ٢٨٠).', 'Prêtez pour Allah et soyez remboursé du même. Accorder un délai au débiteur est une aumône (2:280).') },
                    { icon: 'shopping_cart', title: t('Sale with profit (murabaha)', 'المرابحة', 'La vente avec marge (mourabaha)'), text: t('The bank buys the item, owns it, then sells it to you at a known higher price paid in instalments; the price does not grow if you are late.', 'يشتري المصرف السلعة ويتملّكها ثم يبيعها لك بربح معلوم مقسّطاً، ولا يزيد الثمن عند التأخر.', 'La banque achète le bien, en devient propriétaire, puis vous le revend à un prix connu payé en mensualités ; le prix ne grossit pas en cas de retard.') },
                    { icon: 'home', title: t('Lease to own (ijara)', 'الإجارة المنتهية بالتمليك', 'La location-vente (ijara)'), text: t('You rent the house from its owner and buy it by stages.', 'تستأجر البيت من مالكه وتتملكه على مراحل.', 'Vous louez la maison à son propriétaire et l’achetez par étapes.') },
                    { icon: 'groups', title: t('Partnership (musharaka, mudaraba)', 'المشاركة والمضاربة', 'L’association (moucharaka, moudaraba)'), text: t('Profit and loss are shared: money grows by trade and risk, not by time.', 'يُقتسم الربح والخسارة: ينمو المال بالتجارة والمخاطرة لا بمرور الزمن.', 'Profits et pertes sont partagés : l’argent croît par le commerce et le risque, pas par le temps.') }] },
                { p: t('And the simplest: spend less than you earn, save before you buy, and be content. “Wealth is not having much, but wealth is the richness of the soul” (Bukhari 6446).', 'وأيسر من ذلك كله: أنفق دون دخلك، وادّخر قبل أن تشتري، واقنع، فـ«لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ» (البخاري ٦٤٤٦).', 'Et le plus simple : dépensez moins que vous ne gagnez, épargnez avant d’acheter, contentez-vous. « La richesse n’est pas l’abondance des biens, mais la richesse de l’âme » (Boukhari 6446).') }
            ]
        },
        {
            id: 'out', icon: 'logout', title: t('Getting out of riba', 'التخلّص من الربا', 'Sortir du riba'),
            blocks: [
                { steps: [
                    { title: t('Repent now', 'تُب الآن', 'Repentez-vous maintenant'), text: t('Regret, stop, and resolve never to return: “and if you repent, you may have your capital” (2:279).', 'اندم وأقلع واعزم ألا تعود: «وَإِنْ تُبْتُمْ فَلَكُمْ رُءُوسُ أَمْوَالِكُمْ» (البقرة: ٢٧٩).', 'Regrettez, arrêtez et décidez de ne jamais revenir : « et si vous vous repentez, vous aurez votre capital » (2:279).') },
                    { title: t('Take back only your capital', 'خذ رأس مالك فقط', 'Ne reprenez que votre capital'), text: t('Interest you received is not yours: give it to the poor or to public works, to be rid of it — not as charity hoping for its reward.', 'الفوائد التي أخذتها ليست لك: اصرفها للفقراء أو المصالح العامة تخلّصاً منها، لا صدقةً ترجو ثوابها.', 'Les intérêts reçus ne sont pas à vous : donnez-les aux pauvres ou aux œuvres d’utilité publique pour vous en défaire — pas comme une aumône dont on espère la récompense.') },
                    { title: t('Pay off interest debts quickly', 'عجّل بسداد القروض الربوية', 'Remboursez vite les dettes à intérêt'), text: t('If you are bound by a loan, pay it off as soon as you can to stop the interest, and do not take another.', 'إن كنت ملتزماً بقرض فعجّل سداده لتقطع الفوائد، ولا تأخذ غيره.', 'Si vous êtes lié par un prêt, remboursez-le au plus tôt pour arrêter les intérêts, et n’en prenez pas d’autre.') },
                    { title: t('Move your money', 'انقل مالك', 'Déplacez votre argent'), text: t('Choose a current account without interest, or an Islamic bank checked by a sharia board.', 'اختر حساباً جارياً بلا فوائد، أو مصرفاً إسلامياً له هيئة شرعية.', 'Choisissez un compte courant sans intérêt, ou une banque islamique contrôlée par un comité charia.') },
                    { title: t('Ask Allah for halal provision', 'اسأل الله الرزق الحلال', 'Demandez à Allah une subsistance licite'), text: t('«اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ» (al-Tirmidhi 3563).', '«اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ» (الترمذي ٣٥٦٣).', '«اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ» (at-Tirmidhi 3563).') }] },
                { links: [{ href: '/al-buyu/', icon: 'storefront', label: t('Buying and selling', 'البيوع', 'Acheter et vendre') }, { href: '/masail-maliyya-muasira/', icon: 'account_balance', label: t('Modern money questions', 'مسائل مالية معاصرة', 'Questions d’argent modernes') }, { href: '/qalaq-ar-rizq/', icon: 'spa', label: t('Worry about provision', 'قلق الرزق', 'L’inquiétude pour la subsistance') }, { href: '/atwal-aya-fil-quran/', icon: 'receipt_long', label: t('The verse of debt', 'آية الدين', 'Le verset de la dette') }, { href: '/az-zakat/', icon: 'payments', label: t('Zakat', 'الزكاة', 'La zakat') }] }
            ]
        }
    ]
};

makeGuideApp('riba', DOC, { ar: 'خطر الربا', en: 'The danger of riba', fr: 'Le danger de l’usure (riba)' }, { saveProgress });
