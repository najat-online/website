import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Buying and selling: trade as a blessing, honesty and clear terms, the right to cancel, leniency, forbidden
// sales (riba, gharar, what is haram, what you do not own), writing debts, and online shopping. The agreed rulings.
// Hadith numbers checked in /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“Allah has permitted trade and forbidden riba” (2:275). The Prophet ﷺ and many Companions were merchants: trade is a blessing when it is honest, clear and fair.',
        '﴿وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا﴾ (البقرة ٢٧٥). كان النبي ﷺ وكثير من الصحابة تجارًا، والتجارة بركة إذا كانت صادقة واضحة عادلة.',
        '« Allah a rendu licite le commerce et illicite le riba » (2:275). Le Prophète ﷺ et beaucoup de Compagnons étaient marchands : le commerce est une bénédiction quand il est honnête, clair et juste.'),
    sections: [
        {
            id: 'honest', icon: 'verified', title: t('Honest and clear', 'الصدق والبيان', 'Honnête et clair'),
            blocks: [
                H('“The two parties to a sale have the option as long as they have not parted. If they are truthful and make things clear, their sale is blessed; if they hide and lie, the blessing of their sale is wiped out.”', '«الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا، فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا».', '« Les deux parties d’une vente ont le choix tant qu’elles ne se sont pas séparées. Si elles sont sincères et claires, leur vente est bénie ; si elles cachent et mentent, la bénédiction de leur vente est effacée. »',
                    t('Bukhari 2079 (Hakim ibn Hizam)', 'البخاري ٢٠٧٩ (حكيم بن حزام)', 'Boukhari 2079 (Hakim ibn Hizam)')),
                H('“Whoever cheats us is not one of us.”', '«مَنْ غَشَّنَا فَلَيْسَ مِنَّا».', '« Celui qui nous trompe n’est pas des nôtres. »',
                    t('Muslim 101 (Abu Hurayra)', 'مسلم ١٠١ (أبو هريرة)', 'Mouslim 101 (Abou Hourayra)')),
                { list: [
                    t('Show the fault: a seller who knows of a defect must disclose it.', 'بيّن العيب: من علم عيبًا في سلعته وجب عليه أن يبيّنه.', 'Montrez le défaut : le vendeur qui connaît un vice doit le dire.'),
                    t('Full weight and measure (83:1–3), and no false oaths to sell.', 'أوفِ الكيل والميزان (المطففين ١–٣)، ولا تحلف كاذبًا لتبيع.', 'Le poids et la mesure justes (83:1–3), et pas de faux serments pour vendre.'),
                    t('Price, item, delivery and payment are clear before the deal; ambiguity breeds disputes.', 'الثمن والسلعة والتسليم والدفع واضحة قبل العقد، فالغموض يولّد النزاع.', 'Le prix, l’objet, la livraison et le paiement sont clairs avant l’accord ; l’ambiguïté engendre les litiges.')
                ] }
            ]
        },
        {
            id: 'lenient', icon: 'sentiment_satisfied', title: t('Leniency', 'السماحة', 'La souplesse'),
            blocks: [
                H('“May Allah have mercy on a man who is easy-going when he sells, when he buys and when he asks for what is owed.”', '«رَحِمَ اللَّهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى».', '« Qu’Allah fasse miséricorde à l’homme accommodant quand il vend, quand il achète et quand il réclame son dû. »',
                    t('Bukhari 2076 (Jabir)', 'البخاري ٢٠٧٦ (جابر)', 'Boukhari 2076 (Jabir)')),
                { list: [
                    t('Accepting a return from one who regrets the purchase is a virtue many scholars recommend.', 'وإقالة النادم من أفضل الخلق، يستحبها كثير من العلماء.', 'Accepter le retour de celui qui regrette son achat est une vertu que beaucoup de savants recommandent.'),
                    t('Give time to a debtor in hardship, or forgive (2:280).', 'وأنظر المعسر أو ضع عنه (البقرة ٢٨٠).', 'Accordez un délai au débiteur en difficulté, ou faites-lui remise (2:280).')
                ] },
                { verse: [2, 280] }
            ]
        },
        {
            id: 'forbidden', icon: 'block', title: t('Forbidden sales', 'البيوع المحرمة', 'Les ventes interdites'),
            blocks: [
                H('“Allah and His Messenger have forbidden the sale of wine, carrion, swine and idols.”', '«إِنَّ اللَّهَ وَرَسُولَهُ حَرَّمَ بَيْعَ الْخَمْرِ وَالْمَيْتَةِ وَالْخِنْزِيرِ وَالْأَصْنَامِ».', '« Allah et Son Messager ont interdit la vente du vin, de la charogne, du porc et des idoles. »',
                    t('Bukhari 2236 (Jabir)', 'البخاري ٢٢٣٦ (جابر)', 'Boukhari 2236 (Jabir)')),
                H('“Do not sell what you do not have.”', '«لَا تَبِعْ مَا لَيْسَ عِنْدَكَ».', '« Ne vends pas ce que tu n’as pas. »',
                    t('Abu Dawud 3503 (Hakim ibn Hizam)', 'أبو داود ٣٥٠٣ (حكيم بن حزام)', 'Abou Daoud 3503 (Hakim ibn Hizam)')),
                { steps: [
                    { title: t('Riba', 'الربا', 'Le riba'), text: t('Interest on a loan, and unequal or delayed exchange of gold, silver and currencies.', 'الزيادة على القرض، والتفاضل أو التأخير في مبادلة الذهب والفضة والعملات.', 'L’intérêt sur un prêt, et l’échange inégal ou différé d’or, d’argent et de devises.') },
                    { title: t('Gharar', 'الغرر', 'Le gharar'), text: t('Excessive uncertainty: selling the fish in the sea, the unborn calf, a box with unknown contents.', 'الجهالة الفاحشة: بيع السمك في الماء، والحمل في البطن، والصندوق المجهول.', 'L’incertitude excessive : vendre le poisson dans la mer, le veau à naître, une boîte au contenu inconnu.') },
                    { title: t('What is haram', 'المحرّم', 'Ce qui est illicite'), text: t('Alcohol, pork, drugs, gambling, and what is used mainly for sin.', 'الخمر والخنزير والمخدرات والقمار، وما يُستعمل غالبًا في المعصية.', 'L’alcool, le porc, la drogue, les jeux de hasard, et ce qui sert surtout au péché.') },
                    { title: t('What you do not own', 'ما لا تملك', 'Ce que vous ne possédez pas'), text: t('Drop-shipping as a seller of goods you have not acquired is the common question: many scholars allow it as an agent for a fee, or with a salam contract, not as a sale of what you do not own.', 'والسؤال الشائع بيع المنتجات قبل امتلاكها (الدروبشيبنغ): أجازه كثير من العلماء وكالةً بأجر أو بعقد السلم، لا بيعًا لما لا تملك.', 'Le dropshipping, vendre des produits qu’on n’a pas acquis, est la question fréquente : beaucoup de savants l’autorisent comme agent rémunéré ou par un contrat salam, non comme vente de ce qu’on ne possède pas.') }
                ] },
                { links: [{ href: '/khatar-ar-riba/', icon: 'warning', label: t('The danger of riba', 'خطر الربا', 'Le danger du riba') }] }
            ]
        },
        {
            id: 'write', icon: 'edit_note', title: t('Write it down', 'الكتابة والتوثيق', 'L’écrire'),
            blocks: [
                { verse: [2, 282] },
                { list: [
                    t('The longest verse of the Quran is about writing a debt: write loans, instalments and partnerships, with witnesses.', 'أطول آية في القرآن في كتابة الدين: اكتب القروض والأقساط والشراكات، وأشهد عليها.', 'Le plus long verset du Coran traite de l’écriture d’une dette : écrivez prêts, échéances et associations, avec des témoins.'),
                    t('Partners share profit as agreed and loss by their shares of capital; a guaranteed profit for one partner is not allowed.', 'والشركاء يقتسمون الربح بحسب الاتفاق، والخسارة بقدر رؤوس الأموال، ولا يجوز ضمان ربح لأحدهم.', 'Les associés partagent le bénéfice selon l’accord et la perte selon leur part du capital ; un bénéfice garanti à l’un n’est pas permis.')
                ] }
            ]
        },
        {
            id: 'online', icon: 'shopping_cart', title: t('Online shopping', 'التسوق عبر الإنترنت', 'Les achats en ligne'),
            blocks: [
                { list: [
                    t('Buying online is a valid sale when the item, price and delivery are described clearly.', 'الشراء عبر الإنترنت بيع صحيح إذا وُصفت السلعة والثمن والتسليم بوضوح.', 'Acheter en ligne est une vente valide quand l’objet, le prix et la livraison sont décrits clairement.'),
                    t('If what arrives differs from the description, the buyer has the right to return it (khiyar al-ru’ya and al-ʿayb).', 'وإن جاء المبيع مخالفًا للوصف فللمشتري حق الردّ (خيار الرؤية والعيب).', 'Si ce qui arrive diffère de la description, l’acheteur a le droit de le rendre (khiyar ar-rouʾya et al-ʿayb).'),
                    t('Fake reviews, hidden fees and countdowns that lie are cheating.', 'والتقييمات المزيفة والرسوم الخفية والعدّادات الكاذبة من الغش.', 'Les faux avis, les frais cachés et les comptes à rebours mensongers sont de la tromperie.'),
                    t('Keep your promises on returns and delivery: they are part of the contract (5:1).', 'أوفِ بوعود الإرجاع والتوصيل، فهي من العقد (المائدة ١).', 'Tenez vos promesses de retour et de livraison : elles font partie du contrat (5:1).')
                ] },
                { links: [
                    { href: '/masail-maliyya-muasira/', icon: 'account_balance', label: t('Modern money questions', 'مسائل مالية معاصرة', 'Questions d’argent modernes') },
                    { href: '/as-sidq-wal-ghish/', icon: 'verified', label: t('Honesty and cheating', 'الصدق والغش', 'Honnêteté et tromperie') },
                    { href: '/ad-dayn/', icon: 'receipt_long', label: t('Debt', 'الدين', 'La dette') }] }
            ]
        }
    ]
};

makeGuideApp('buyu', DOC, { ar: 'البيوع', en: 'Buying and selling', fr: 'Acheter et vendre' }, { saveProgress });
