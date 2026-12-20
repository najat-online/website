import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The wedding and the walima: announcing the marriage, the walima and who to invite, accepting the invitation,
// the duff and joy, the duʿa for the couple, and what to avoid. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('A Muslim wedding is announced, shared and joyful, and kept simple enough that it blesses the marriage rather than burdens it.',
        'العرس في الإسلام إعلان وفرح ومشاركة، ويُيسّر حتى يبارك الزواج لا أن يثقله.',
        'Un mariage musulman s’annonce, se partage et se réjouit, et reste assez simple pour bénir le mariage plutôt que de l’alourdir.'),
    sections: [
        {
            id: 'announce', icon: 'campaign', title: t('Announce it', 'إعلان النكاح', 'L’annoncer'),
            blocks: [
                H('“What separates the lawful from the unlawful is the duff and the voice.”', '«فَصْلُ مَا بَيْنَ الْحَرَامِ وَالْحَلَالِ الدُّفُّ وَالصَّوْتُ».', '« Ce qui sépare le licite de l’illicite, c’est le tambourin et la voix. »',
                    t('Tirmidhi 1088 (Muhammad ibn Hatib), graded hasan', 'الترمذي ١٠٨٨ (محمد بن حاطب)، وحسّنه', 'Tirmidhi 1088 (Mouhammad ibn Hatib), jugé hasan')),
                { p: t('A marriage is made public, not hidden: that protects lineage and reputation and spreads joy. The contract itself needs the guardian, two witnesses and the mahr; the celebration is its announcement.',
                    'النكاح يُعلن ولا يُكتم، ففي إعلانه حفظ للأنساب والأعراض ونشر للفرح. والعقد نفسه بوليّ وشاهدين ومهر، والعرس إعلانه.',
                    'Le mariage est rendu public, non caché : cela protège la filiation et la réputation et répand la joie. Le contrat lui-même requiert le tuteur, deux témoins et la dot ; la fête en est l’annonce.') },
                { links: [{ href: '/az-zawaj/', icon: 'favorite', label: t('Marriage', 'الزواج', 'Le mariage') }] }
            ]
        },
        {
            id: 'walima', icon: 'restaurant', title: t('The walima', 'الوليمة', 'La walima'),
            blocks: [
                H('He ﷺ said to ʿAbd al-Rahman ibn ʿAwf when he married: “May Allah bless you. Hold a walima, even with one sheep.”', 'قال ﷺ لعبد الرحمن بن عوف لمّا تزوج: «بَارَكَ اللَّهُ لَكَ، أَوْلِمْ وَلَوْ بِشَاةٍ».', 'Il ﷺ dit à ʿAbd ar-Rahman ibn ʿAwf quand il se maria : « Qu’Allah te bénisse. Fais une walima, ne serait-ce qu’avec un mouton. »',
                    t('Bukhari 5167 (Anas)', 'البخاري ٥١٦٧ (أنس)', 'Boukhari 5167 (Anas)')),
                H('“The worst food is the food of a walima to which the rich are invited and the poor are left out.”', '«شَرُّ الطَّعَامِ طَعَامُ الْوَلِيمَةِ، يُدْعَى لَهَا الْأَغْنِيَاءُ وَيُتْرَكُ الْفُقَرَاءُ».', '« La pire nourriture est celle d’une walima où l’on invite les riches et laisse les pauvres. »',
                    t('Bukhari 5177 (Abu Hurayra)', 'البخاري ٥١٧٧ (أبو هريرة)', 'Boukhari 5177 (Abou Hourayra)')),
                { list: [
                    t('It is a strong Sunnah for the groom, by what he can afford: “even with one sheep” for the wealthy, less for others.', 'سنّة مؤكدة على الزوج بحسب قدرته: «ولو بشاة» للموسر، وأقل منها لغيره.', 'C’est une Sunna appuyée pour le marié, selon ses moyens : « même avec un mouton » pour l’aisé, moins pour les autres.'),
                    t('Usually after the marriage is consummated, or around the wedding day, as is customary.', 'وتكون غالبًا بعد الدخول، أو حول يوم العرس بحسب العرف.', 'Généralement après la consommation du mariage, ou autour du jour des noces, selon l’usage.'),
                    t('Invite relatives, neighbours and the poor, not only those who can return the invitation.', 'ادعُ الأقارب والجيران والفقراء، لا من يردّ الدعوة فقط.', 'Invitez les proches, les voisins et les pauvres, pas seulement ceux qui peuvent rendre l’invitation.')
                ] }
            ]
        },
        {
            id: 'invite', icon: 'mail', title: t('The invitation', 'إجابة الدعوة', 'L’invitation'),
            blocks: [
                H('“When one of you is invited to a walima, let him come.”', '«إِذَا دُعِيَ أَحَدُكُمْ إِلَى الْوَلِيمَةِ فَلْيَأْتِهَا».', '« Quand l’un de vous est invité à une walima, qu’il s’y rende. »',
                    t('Bukhari 5173 (Ibn ʿUmar)', 'البخاري ٥١٧٣ (ابن عمر)', 'Boukhari 5173 (Ibn ʿOmar)')),
                { list: [
                    t('Accepting a wedding invitation is obligatory for most scholars, unless there is a valid excuse or open wrongdoing at it.', 'إجابة دعوة الوليمة واجبة عند أكثر العلماء، إلا لعذر أو منكر ظاهر فيها.', 'Répondre à une invitation de noces est obligatoire pour la plupart des savants, sauf excuse valable ou péché manifeste sur place.'),
                    t('If you are fasting a voluntary fast, come and pray for them, or break it if it pleases your host.', 'إن كنت صائمًا تطوعًا فاحضر وادعُ لهم، أو أفطر إن سرّ ذلك صاحب الدعوة.', 'Si vous jeûnez un jeûne surérogatoire, venez et priez pour eux, ou rompez-le si cela réjouit votre hôte.'),
                    t('Do not bring people who were not invited without asking.', 'لا تصطحب من لم يُدعَ دون استئذان.', 'N’amenez pas de non-invités sans demander.')
                ] }
            ]
        },
        {
            id: 'joy', icon: 'celebration', title: t('Joy and the duff', 'الفرح والدف', 'La joie et le tambourin'),
            blocks: [
                H('ʿAʾisha brought a bride to a man of the Ansar, and the Prophet ﷺ said: “ʿAʾisha, had you no entertainment? The Ansar love entertainment.”', 'زفّت عائشة امرأة إلى رجل من الأنصار، فقال النبي ﷺ: «يَا عَائِشَةُ، مَا كَانَ مَعَكُمْ لَهْوٌ؟ فَإِنَّ الْأَنْصَارَ يُعْجِبُهُمُ اللَّهْوُ».', 'ʿAïcha conduisit une mariée à un homme des Ansar, et le Prophète ﷺ dit : « ʿAïcha, n’aviez-vous pas de divertissement ? Les Ansar aiment le divertissement. »',
                    t('Bukhari 5162', 'البخاري ٥١٦٢', 'Boukhari 5162')),
                H('al-Rubayyiʿ bint Muʿawwidh said: the Prophet ﷺ came in when I was married and sat on my bed, and our young girls began beating the duff and praising those of my fathers killed at Badr.', 'قالت الربيع بنت معوذ: جاء النبي ﷺ حين بُني عليّ فجلس على فراشي، فجعلت جويريات لنا يضربن بالدف ويندبن من قُتل من آبائي يوم بدر.', 'ar-Roubayyiʿ bint Mouʿawwidh dit : le Prophète ﷺ entra le jour de mes noces et s’assit sur mon lit, et nos jeunes filles se mirent à battre le tambourin et à louer ceux de mes pères tués à Badr.',
                    t('Bukhari 5147', 'البخاري ٥١٤٧', 'Boukhari 5147')),
                { list: [
                    t('The duff and clean songs, especially among women, are allowed and recommended at weddings.', 'الدف والأناشيد النظيفة، وخاصة بين النساء، جائزة مستحبة في العرس.', 'Le tambourin et les chants propres, surtout entre femmes, sont permis et recommandés aux noces.'),
                    t('Other instruments, mixed dancing and photos shared without consent are where most weddings go wrong; ask a scholar about your custom.', 'وما سوى ذلك من المعازف، والرقص المختلط، والصور المنشورة دون إذن، فهو موضع أكثر المخالفات، فاسأل عالمًا عن عرفك.', 'Les autres instruments, la danse mixte et les photos partagées sans accord sont là où la plupart des noces dérapent ; demandez à un savant pour votre usage.')
                ] }
            ]
        },
        {
            id: 'dua', icon: 'front_hand', title: t('The duʿa for the couple', 'الدعاء للعروسين', 'L’invocation pour les mariés'),
            blocks: [
                H('When he ﷺ congratulated someone on a marriage he said: “May Allah bless you, and send blessing upon you, and bring you together in goodness.”', 'كان ﷺ إذا رفّأ الإنسان إذا تزوج قال: «بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ».', 'Quand il ﷺ félicitait quelqu’un pour son mariage, il disait : « Qu’Allah te bénisse, répande Sa bénédiction sur toi, et vous unisse dans le bien. »',
                    t('Abu Dawud 2130 (Abu Hurayra)', 'أبو داود ٢١٣٠ (أبو هريرة)', 'Abou Daoud 2130 (Abou Hourayra)')),
                { verse: [25, 74] },
                { tip: t('Say this duʿa instead of the old greeting “with harmony and sons”, which the Sunnah replaced: it prays for blessing, and for girls as much as boys.', 'قل هذا الدعاء بدل التهنئة القديمة «بالرفاء والبنين» التي استبدلتها السنة، ففيه دعاء بالبركة، وللبنات كالبنين.', 'Dites cette invocation à la place de l’ancien vœu « harmonie et fils », que la Sunna a remplacé : elle demande la bénédiction, pour les filles autant que les garçons.') }
            ]
        },
        {
            id: 'avoid', icon: 'block', title: t('Keep it simple', 'يسّروا', 'Rester simple'),
            blocks: [
                { list: [
                    t('Debts for a hall, a dress or a show: the most blessed marriage is the one with the least burden.', 'الديون لأجل قاعة أو فستان أو مظاهر: أعظم الزواج بركة أيسره مؤونة.', 'S’endetter pour une salle, une robe ou un spectacle : le mariage le plus béni est celui qui coûte le moins.'),
                    t('Extravagance and waste of food: “eat and drink, but do not waste” (7:31).', 'الإسراف وتبذير الطعام: ﴿وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا﴾ (الأعراف ٣١).', 'L’excès et le gaspillage de nourriture : « mangez et buvez, mais sans excès » (7:31).'),
                    t('Missing the prayers on the wedding day: plan them into the programme.', 'تضييع الصلوات يوم العرس: اجعلها في البرنامج.', 'Manquer les prières le jour des noces : prévoyez-les dans le programme.'),
                    t('Customs that humiliate the bride or groom, or that cost the bride’s family what they cannot bear.', 'العادات التي تهين العروسين، أو تكلّف أهل العروس ما لا يطيقون.', 'Les coutumes qui humilient les mariés, ou coûtent à la famille de la mariée ce qu’elle ne peut supporter.')
                ] },
                { links: [
                    { href: '/huquq-az-zawjayn/', icon: 'diversity_1', label: t('Rights of the spouses', 'حقوق الزوجين', 'Les droits des époux') },
                    { href: '/salat-al-istikhara/', icon: 'help', label: t('Istikhara', 'صلاة الاستخارة', 'L’istikhara') }] }
            ]
        }
    ]
};

makeGuideApp('walima', DOC, { ar: 'الوليمة والعرس', en: 'The wedding and walima', fr: 'Les noces et la walima' }, { saveProgress });
