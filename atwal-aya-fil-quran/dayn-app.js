import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Ayat al-Dayn (al-Baqara 2:282), the longest verse of the Quran, explained part by part after the classical
// tafsirs (al-Tabari, Ibn Kathir, al-Saʿdi). Word counts from /api/quran (ara-quran-la); hadith references
// were checked in /api/hadith (Muslim by its usual number).
const DOC = {
    lead: t('The longest verse in the Quran is about a loan: how to write it down, who dictates, who witnesses — so that no one’s right is lost.',
        'أطول آية في كتاب الله نزلت في الدَّين: كيف يُكتب، ومن يُملي، ومن يشهد، حتى لا يضيع حقُّ أحد.',
        'Le plus long verset du Coran porte sur un prêt : comment l’écrire, qui dicte, qui témoigne — pour que le droit de personne ne se perde.'),
    sections: [
        {
            id: 'why', icon: 'straighten', title: t('The longest verse', 'أطول آية', 'Le plus long verset'),
            blocks: [
                { p: t('Ayat al-Dayn, “the verse of debt”, is verse 282 of Surah al-Baqara. With some 129 words it is the longest verse of the Quran — the next longest, on inheritance (4:12), has 88 — and it is longer than whole surahs such as al-Kawthar.',
                    'آية الدَّين، أو آية المداينة، هي الآية ٢٨٢ من سورة البقرة. وهي في نحو ١٢٩ كلمة أطولُ آية في القرآن، وتليها آية المواريث (النساء ١٢) في ٨٨ كلمة، وهي أطول من سورٍ كاملة كسورة الكوثر.',
                    'Ayat al-Dayn, « le verset de la dette », est le verset 282 de la sourate al-Baqara. Avec quelque 129 mots, c’est le plus long verset du Coran — le suivant, sur l’héritage (4:12), en compte 88 — plus long que des sourates entières comme al-Kawthar.') },
                { p: t('It comes right after the verses that forbid riba (2:275–281). Having closed the door of usury, Allah teaches the honest loan, and protects it with care for every detail: a debt “small or large”.',
                    'وتأتي بعد آيات تحريم الربا (٢٧٥–٢٨١)، فبعد أن أغلق الله باب الربا علّم القرضَ الحسن، وأحاطه بعنايةٍ في كل تفاصيله، صغيراً كان الدين أو كبيراً.',
                    'Il vient juste après les versets qui interdisent l’usure (2:275–281). Après avoir fermé la porte de l’usure, Allah enseigne le prêt honnête et le protège dans chaque détail : une dette « petite ou grande ».') },
                { tip: t('That the longest verse of the Book of Allah is about writing down a loan shows how much Islam cares for people’s rights and for peace between them.',
                    'أن تكون أطول آية في كتاب الله في كتابة الدَّين دليلٌ على عناية الإسلام بحقوق الناس وبصفاء ما بينهم.',
                    'Que le plus long verset du Livre d’Allah porte sur l’écriture d’un prêt montre combien l’islam tient aux droits des gens et à la paix entre eux.') }
            ]
        },
        {
            id: 'verse', icon: 'menu_book', title: t('The verse', 'الآية', 'Le verset'),
            blocks: [{ verse: [2, 282] }, { links: [
                { href: '/at-tafsir/?s=2&v=282', icon: 'import_contacts', label: t('Read it in the tafsirs', 'اقرأ تفسيرها في كتب التفسير', 'Lire son tafsir') },
                { href: '/al-quran-al-karim/?chapter=2&verse=282&mode=translation', icon: 'menu_book', label: t('Open in the Quran', 'افتحها في المصحف', 'Ouvrir dans le Coran') }] }]
        },
        {
            id: 'write', icon: 'edit_note', title: t('“When you contract a debt for a fixed term, write it down”', '﴿إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰ أَجَلٍ مُّسَمًّى فَاكْتُبُوهُ﴾', '« Quand vous contractez une dette à terme fixé, mettez-la par écrit »'),
            blocks: [
                { p: t('The verse is addressed to the believers: any debt with a deferred payment — a loan, a sale on credit, a payment in advance — should have a known term and be written down.',
                    'الخطاب للمؤمنين: كل دينٍ مؤجَّل — قرضاً كان أو بيعاً بالأجل أو سَلَماً — ينبغي أن يكون أجله معلوماً وأن يُكتب.',
                    'Le verset s’adresse aux croyants : toute dette à paiement différé — un prêt, une vente à crédit, un paiement d’avance — doit avoir un terme connu et être mise par écrit.') },
                { p: t('Most scholars held that the writing is a strong recommendation rather than an obligation, because the next verse says: “if one of you trusts another, let the one who is trusted fulfil his trust” (2:283). But it is the safer way, and the one Allah chose to describe.',
                    'وجمهور العلماء على أن الأمر بالكتابة للإرشاد والندب لا للوجوب، لقوله في الآية التالية: ﴿فَإِنْ أَمِنَ بَعْضُكُم بَعْضًا فَلْيُؤَدِّ الَّذِي اؤْتُمِنَ أَمَانَتَهُ﴾. لكنها الأحوط، وهي التي أرشد الله إليها.',
                    'La plupart des savants y voient une forte recommandation plutôt qu’une obligation, car le verset suivant dit : « si l’un de vous fait confiance à l’autre, que celui à qui l’on a fait confiance s’acquitte de son dépôt » (2:283). Mais c’est la voie la plus sûre, celle qu’Allah a décrite.') }
            ]
        },
        {
            id: 'scribe', icon: 'history_edu', title: t('The scribe and the one who dictates', 'الكاتب والمُملي', 'Le scribe et celui qui dicte'),
            blocks: [
                { cards: [
                    { icon: 'balance', title: t('The scribe writes with justice', 'الكاتب يكتب بالعدل', 'Le scribe écrit avec justice'),
                        text: t('He favours neither side, and does not refuse “as Allah has taught him”: a skill Allah gave is used for others.', 'لا يميل لأحد الطرفين، ولا يأبى أن يكتب ﴿كَمَا عَلَّمَهُ اللَّهُ﴾: فمن علّمه الله شيئاً نفع به الناس.', 'Il ne favorise aucune partie et ne refuse pas « comme Allah le lui a enseigné » : un savoir reçu d’Allah sert aux autres.') },
                    { icon: 'record_voice_over', title: t('The debtor dictates', 'المدين يُملي', 'Le débiteur dicte'),
                        text: t('The one who owes dictates, “fearing Allah his Lord, and not leaving out anything”: his words bind him.', 'الذي عليه الحق هو الذي يُملي، ﴿وَلْيَتَّقِ اللَّهَ رَبَّهُ وَلَا يَبْخَسْ مِنْهُ شَيْئًا﴾، فيكون إقراراً منه على نفسه.', 'Celui qui doit dicte, « qu’il craigne Allah son Seigneur et n’en retranche rien » : ses paroles l’engagent.') },
                    { icon: 'family_restroom', title: t('A guardian for the weak', 'وليٌّ للضعيف', 'Un tuteur pour le faible'),
                        text: t('If the debtor cannot manage his affairs, is weak or unable to dictate, “let his guardian dictate with justice”.', 'فإن كان سفيهاً أو ضعيفاً أو لا يستطيع أن يُملّ، ﴿فَلْيُمْلِلْ وَلِيُّهُ بِالْعَدْلِ﴾.', 'Si le débiteur ne sait pas gérer, est faible ou ne peut dicter, « que son tuteur dicte avec justice ».') }] }
            ]
        },
        {
            id: 'witness', icon: 'groups', title: t('Two witnesses', 'استشهاد شهيدين', 'Deux témoins'),
            blocks: [
                { p: t('“And call two witnesses from among your men; if there are not two men, then a man and two women from those you accept as witnesses — so that if one of them errs, the other reminds her.”',
                    '﴿وَاسْتَشْهِدُوا شَهِيدَيْنِ مِن رِّجَالِكُمْ فَإِن لَّمْ يَكُونَا رَجُلَيْنِ فَرَجُلٌ وَامْرَأَتَانِ مِمَّن تَرْضَوْنَ مِنَ الشُّهَدَاءِ أَن تَضِلَّ إِحْدَاهُمَا فَتُذَكِّرَ إِحْدَاهُمَا الْأُخْرَىٰ﴾.',
                    '« Et prenez deux témoins parmi vos hommes ; s’il n’y a pas deux hommes, alors un homme et deux femmes parmi ceux que vous agréez comme témoins — afin que si l’une d’elles s’égare, l’autre lui rappelle. »') },
                { p: t('This is about testimony in money dealings, where precise memory of the figures matters. Ibn al-Qayyim explained that it concerns the accuracy of the testimony, not a woman’s worth or faith; and in matters that women know best, a woman’s testimony is accepted on its own.',
                    'وهذا في الشهادة على المعاملات المالية، حيث يُطلب الضبط والحفظ. وبيّن ابن القيم أن ذلك لأجل ضبط الشهادة لا لنقص قدر المرأة ولا دينها، وأن شهادتها وحدها تُقبل فيما تختص النساء بمعرفته.',
                    'Il s’agit du témoignage dans les transactions d’argent, où compte la mémoire exacte des chiffres. Ibn al-Qayyim explique que cela touche à la précision du témoignage, non à la valeur ni à la foi de la femme ; et dans ce que les femmes connaissent le mieux, le témoignage d’une femme seule est accepté.') },
                { p: t('“And let the witnesses not refuse when they are called”: giving testimony to protect a right is part of the trust.',
                    '﴿وَلَا يَأْبَ الشُّهَدَاءُ إِذَا مَا دُعُوا﴾: فأداء الشهادة لحفظ الحقوق من الأمانة.',
                    '« Et que les témoins ne refusent pas quand ils sont appelés » : témoigner pour protéger un droit fait partie du dépôt.') }
            ]
        },
        {
            id: 'small', icon: 'rule', title: t('“Small or large”', '﴿صَغِيرًا أَوْ كَبِيرًا﴾', '« Petite ou grande »'),
            blocks: [
                { p: t('“Do not be weary of writing it, small or large, with its term.” Allah gives three reasons:',
                    '﴿وَلَا تَسْأَمُوا أَن تَكْتُبُوهُ صَغِيرًا أَوْ كَبِيرًا إِلَىٰ أَجَلِهِ﴾، ثم ذكر ثلاث حِكَم:',
                    '« Ne vous lassez pas de l’écrire, petite ou grande, avec son terme. » Allah en donne trois raisons :') },
                { steps: [
                    { title: t('More just in the sight of Allah', 'أقسط عند الله', 'Plus équitable auprès d’Allah'), text: t('Writing is closer to justice for both sides.', 'الكتابة أقرب إلى العدل بين الطرفين.', 'L’écrit est plus proche de la justice pour les deux parties.') },
                    { title: t('Firmer as evidence', 'أقوم للشهادة', 'Plus solide comme preuve'), text: t('The witnesses remember better with a written record.', 'تُعين الشاهد على التذكر والضبط.', 'Les témoins se souviennent mieux avec un écrit.') },
                    { title: t('Further from doubt', 'أدنى ألا ترتابوا', 'Plus loin du doute'), text: t('No suspicion of the amount or the date, and no broken hearts.', 'فلا يقع شكٌّ في المقدار ولا في الأجل، ولا تفسد القلوب.', 'Aucun soupçon sur le montant ni sur la date, et pas de cœurs blessés.') }] },
                { p: t('Then a relief: for trade “hand to hand” there is no sin in not writing — but “take witnesses when you trade”, and “let no scribe or witness be harmed”.',
                    'ثم يسّر: فالتجارة الحاضرة التي تُدار يداً بيد لا حرج في ترك كتابتها، ﴿وَأَشْهِدُوا إِذَا تَبَايَعْتُمْ﴾، ﴿وَلَا يُضَارَّ كَاتِبٌ وَلَا شَهِيدٌ﴾.',
                    'Puis un allègement : pour le commerce « de la main à la main », pas de péché à ne pas écrire — mais « prenez des témoins quand vous commercez », et « qu’on ne nuise ni au scribe ni au témoin ».') }
            ]
        },
        {
            id: 'taqwa', icon: 'lightbulb', title: t('“Fear Allah, and Allah teaches you”', '﴿وَاتَّقُوا اللَّهَ وَيُعَلِّمُكُمُ اللَّهُ﴾', '« Craignez Allah, et Allah vous enseigne »'),
            blocks: [{ p: t('After all these rules about money, the verse ends with the heart: “Fear Allah, and Allah teaches you, and Allah knows all things.” Many scholars drew from it that taqwa and beneficial knowledge go together: whoever is mindful of Allah, He opens understanding for him.',
                'وبعد كل هذه الأحكام المالية تُختم الآية بالقلب: ﴿وَاتَّقُوا اللَّهَ وَيُعَلِّمُكُمُ اللَّهُ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ﴾. وأخذ منها كثير من العلماء أن التقوى والعلم النافع متلازمان: من اتقى الله فتح له أبواب الفهم.',
                'Après toutes ces règles sur l’argent, le verset se termine par le cœur : « Craignez Allah, et Allah vous enseigne, et Allah sait toute chose. » Beaucoup de savants en ont tiré que la piété et la science utile vont ensemble : à qui craint Allah, Il ouvre la compréhension.') }]
        },
        {
            id: 'sunnah', icon: 'format_quote', title: t('Debt in the Sunnah', 'الدَّين في السنة', 'La dette dans la Sunna'),
            blocks: [
                { p: t('Borrowing is allowed: the Prophet ﷺ died while his armour was pledged to a Jew for thirty measures of barley (Bukhari 2916). But debt is serious, and the Sunnah teaches both sides how to behave.',
                    'الاستدانة جائزة: فقد تُوفي النبي ﷺ ودرعه مرهونةٌ عند يهودي بثلاثين صاعاً من شعير (البخاري ٢٩١٦). لكن الدين أمرٌ عظيم، والسنة تعلّم الطرفين آدابه.',
                    'Emprunter est permis : le Prophète ﷺ mourut alors que sa cotte de mailles était en gage chez un juif pour trente mesures d’orge (Boukhari 2916). Mais la dette est grave, et la Sunna enseigne aux deux parties comment se conduire.') },
                { hadith: { text: t('“Whoever takes people’s money intending to repay it, Allah will repay it for him; and whoever takes it intending to waste it, Allah will ruin him.”',
                    '«مَنْ أَخَذَ أَمْوَالَ النَّاسِ يُرِيدُ أَدَاءَهَا أَدَّى اللَّهُ عَنْهُ، وَمَنْ أَخَذَ يُرِيدُ إِتْلَافَهَا أَتْلَفَهُ اللَّهُ»',
                    '« Celui qui prend l’argent des gens avec l’intention de le rembourser, Allah le remboursera pour lui ; et celui qui le prend pour le gaspiller, Allah le ruinera. »'),
                    ref: t('Bukhari 2387', 'البخاري ٢٣٨٧', 'Boukhari 2387') } },
                { hadith: { text: t('“The believer’s soul is suspended by his debt until it is paid for him.”', '«نَفْسُ الْمُؤْمِنِ مُعَلَّقَةٌ بِدَيْنِهِ حَتَّى يُقْضَى عَنْهُ»', '« L’âme du croyant reste suspendue à sa dette jusqu’à ce qu’elle soit réglée. »'),
                    ref: t('Tirmidhi 1078, hasan', 'الترمذي ١٠٧٨، حسن', 'Tirmidhi 1078, hasan') } },
                { hadith: { text: t('“Every sin of the martyr is forgiven, except debt.”', '«يُغْفَرُ لِلشَّهِيدِ كُلُّ ذَنْبٍ إِلَّا الدَّيْنَ»', '« Tous les péchés du martyr sont pardonnés, sauf la dette. »'),
                    ref: t('Muslim 1886', 'مسلم ١٨٨٦', 'Mouslim 1886') } },
                { p: t('The Prophet ﷺ often sought refuge in his prayer from sin and from debt, and explained: “When a man is in debt, he speaks and lies, and promises and breaks his promise.”',
                    'وكان النبي ﷺ يستعيذ في صلاته من المأثم والمغرم، وقال: «إِنَّ الرَّجُلَ إِذَا غَرِمَ حَدَّثَ فَكَذَبَ، وَوَعَدَ فَأَخْلَفَ».',
                    'Le Prophète ﷺ cherchait souvent refuge dans sa prière contre le péché et la dette, et expliquait : « Quand un homme est endetté, il parle et ment, promet et ne tient pas. »') },
                { hadith: { text: t('“O Allah, I seek refuge in You from sin and from debt.”', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْمَأْثَمِ وَالْمَغْرَمِ»', '« Ô Allah, je cherche refuge auprès de Toi contre le péché et la dette. »'),
                    ref: t('Bukhari 2397', 'البخاري ٢٣٩٧', 'Boukhari 2397') } }
            ]
        },
        {
            id: 'lender', icon: 'volunteer_activism', title: t('For the borrower and the lender', 'آداب المدين والدائن', 'Pour l’emprunteur et le prêteur'),
            blocks: [
                { p: t('The rich who delays payment wrongs the lender; the lender who gives time to someone in hardship is rewarded. Two verses before Ayat al-Dayn:',
                    'المماطلة من الغني ظلمٌ للدائن، وإنظار المعسر أجرٌ عظيم للدائن. قال تعالى قبل آية الدين بآيتين:',
                    'Le riche qui retarde le paiement fait tort au prêteur ; le prêteur qui accorde un délai à celui qui est dans la gêne est récompensé. Deux versets avant Ayat al-Dayn :') },
                { verse: [2, 280] },
                { hadith: { text: t('“Delay by a rich man is injustice.”', '«مَطْلُ الْغَنِيِّ ظُلْمٌ»', '« Le retard du riche est une injustice. »'), ref: t('Bukhari 2287', 'البخاري ٢٢٨٧', 'Boukhari 2287') } },
                { hadith: { text: t('“Whoever would be pleased for Allah to save him from the distress of the Day of Resurrection, let him give time to someone in hardship or let him off.”',
                    '«مَنْ سَرَّهُ أَنْ يُنْجِيَهُ اللَّهُ مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ فَلْيُنَفِّسْ عَنْ مُعْسِرٍ أَوْ يَضَعْ عَنْهُ»',
                    '« Celui qui aimerait qu’Allah le sauve des angoisses du Jour de la Résurrection, qu’il accorde un délai à celui qui est dans la gêne ou qu’il lui remette sa dette. »'),
                    ref: t('Muslim 1563', 'مسلم ١٥٦٣', 'Mouslim 1563') } },
                { steps: [
                    { title: t('Write it down', 'اكتبه', 'Écrivez-le'), text: t('The amount, the date it is due, both names — even between friends and family.', 'المبلغ وموعد السداد واسم الطرفين، ولو بين الأصدقاء والأقارب.', 'Le montant, la date d’échéance, les deux noms — même entre amis et en famille.') },
                    { title: t('Take witnesses', 'أشهِد', 'Prenez des témoins'), text: t('Two trustworthy witnesses, or at least a written copy for each side.', 'شاهدين عدلين، أو على الأقل نسخةً مكتوبة لكل طرف.', 'Deux témoins dignes de confiance, ou au moins une copie écrite pour chacun.') },
                    { title: t('Intend to repay', 'انوِ السداد', 'Ayez l’intention de rembourser'), text: t('Borrow only what you need, and plan how you will pay it back.', 'لا تستدن إلا لحاجة، وخطّط لكيفية السداد.', 'N’empruntez que le nécessaire, et prévoyez comment rembourser.') },
                    { title: t('Pay on time — or speak early', 'سدّد في الموعد أو أخبر مبكراً', 'Payez à temps — ou prévenez tôt'), text: t('If you cannot, tell the lender before the date; do not hide or make promises you cannot keep.', 'فإن عجزت فأخبر الدائن قبل الأجل، ولا تتوارَ ولا تعد بما لا تستطيع.', 'Si vous ne pouvez pas, prévenez le prêteur avant la date ; ne vous cachez pas et ne promettez pas l’impossible.') },
                    { title: t('Be gentle as a lender', 'ترفّق إن كنت دائناً', 'Soyez doux en tant que prêteur'), text: t('No interest, no humiliation; give time to the one in hardship, or forgive part of it.', 'لا ربا ولا إذلال، وأنظر المعسر أو ضع عنه.', 'Pas d’intérêt, pas d’humiliation ; accordez un délai à qui est dans la gêne, ou remettez-en une partie.') }] }
            ]
        },
        {
            id: 'lessons', icon: 'school', title: t('What it teaches you', 'ما تعلّمك إياه', 'Ce qu’il vous enseigne'),
            blocks: [
                { cards: [
                    { icon: 'shield', title: t('Rights are protected', 'حفظ الحقوق', 'Les droits protégés'), text: t('Islam guards people’s wealth, small or large.', 'الإسلام يحفظ أموال الناس صغيرها وكبيرها.', 'L’islam protège les biens des gens, petits ou grands.') },
                    { icon: 'handshake', title: t('Trust and clarity', 'الأمانة والوضوح', 'Confiance et clarté'), text: t('Clear writing keeps hearts clean between people.', 'الكتابة الواضحة تحفظ صفاء القلوب.', 'L’écrit clair garde les cœurs purs entre les gens.') },
                    { icon: 'balance', title: t('Justice', 'العدل', 'La justice'), text: t('The scribe, the witness and the guardian all act with justice.', 'الكاتب والشاهد والولي كلهم بالعدل.', 'Le scribe, le témoin et le tuteur agissent tous avec justice.') },
                    { icon: 'accessibility_new', title: t('Care for the weak', 'رعاية الضعيف', 'Le soin du faible'), text: t('Whoever cannot speak for himself has a guardian.', 'من لا يستطيع القيام بأمره يقوم عنه وليّه.', 'Qui ne peut parler pour lui-même a un tuteur.') },
                    { icon: 'block', title: t('No riba', 'لا ربا', 'Pas d’usure'), text: t('The honest loan replaces usury.', 'القرض الحسن بديلٌ عن الربا.', 'Le prêt honnête remplace l’usure.') },
                    { icon: 'lightbulb', title: t('Taqwa', 'التقوى', 'La piété'), text: t('Mindfulness of Allah opens the door to knowledge.', 'التقوى باب العلم.', 'La crainte d’Allah ouvre la porte du savoir.') }] },
                { tip: t('Next time you lend or borrow, even from a friend, take a minute to write it down with the date. You are following the longest verse of the Quran.',
                    'إذا أقرضت أو استقرضت المرة القادمة، ولو من صديق، فخذ دقيقةً لتكتب المبلغ والموعد. إنك بذلك تعمل بأطول آية في القرآن.',
                    'La prochaine fois que vous prêtez ou empruntez, même à un ami, prenez une minute pour l’écrire avec la date. Vous suivez ainsi le plus long verset du Coran.') }
            ]
        }
    ]
};

makeGuideApp('dayn', DOC, { ar: 'أطول آية في القرآن', en: 'The longest verse', fr: 'Le plus long verset' }, { saveProgress });
