import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Divorce: before it (patience, arbitration), the divorce of the Sunnah, the waiting period, khulʿ, and after
// (children, kindness). Hadith numbers checked in /api/hadith. Not a fatwa: a real case goes to a scholar or a judge.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Divorce is lawful, a door left open when living together has become harm. The Quran surrounds it with patience before, rules during, and kindness after.',
        'الطلاق مباح، باب يبقى مفتوحًا حين تصير العشرة ضررًا. وقد أحاطه القرآن بالصبر قبله، والأحكام أثناءه، والإحسان بعده.',
        'Le divorce est licite, une porte laissée ouverte quand la vie commune est devenue un tort. Le Coran l’entoure de patience avant, de règles pendant, et de bonté après.'),
    sections: [
        {
            id: 'before', icon: 'handshake', title: t('Before it', 'قبل الطلاق', 'Avant'),
            blocks: [
                { p: t('“Let no believing man hate a believing woman: if he dislikes one trait in her, he will be pleased with another” (Muslim).',
                    '«لَا يَفْرَكْ مُؤْمِنٌ مُؤْمِنَةً، إِنْ كَرِهَ مِنْهَا خُلُقًا رَضِيَ مِنْهَا آخَرَ» (مسلم).',
                    '« Qu’un croyant ne déteste pas une croyante : s’il réprouve d’elle un trait, il en agréera un autre » (Mouslim).') },
                { verse: [4, 35, 35] },
                { steps: [
                    { title: t('Talk, and wait for the anger to pass', 'الحوار وانتظار ذهاب الغضب', 'Parler, et laisser passer la colère'), text: t('A word of divorce said in anger is the one most regretted.', 'كلمة الطلاق في الغضب أكثر ما يُندم عليه.', 'Le mot de divorce dit sous la colère est le plus regretté.') },
                    { title: t('Two arbiters', 'الحَكَمان', 'Deux arbitres'), text: t('One from his family and one from hers, seeking reconciliation (4:35); or a trusted counsellor.', 'حكم من أهله وحكم من أهلها يريدان الإصلاح (النساء ٣٥)، أو مستشار أمين.', 'Un de sa famille à lui et un de la sienne, en vue d’une réconciliation (4:35) ; ou un conseiller de confiance.') },
                    { title: t('Istikhara and advice', 'الاستخارة والاستشارة', 'Istikhara et conseil'), text: t('Then decide calmly.', 'ثم قرّر بهدوء.', 'Puis décidez calmement.') }
                ] },
                { p: t('The hadith “the most hated of lawful things to Allah is divorce” (Abu Dawud 2178) is weak according to many scholars; its meaning is still taught: divorce is a remedy, not a threat to use.',
                    'حديث «أَبْغَضُ الْحَلَالِ إِلَى اللَّهِ الطَّلَاقُ» (أبو داود ٢١٧٨) ضعّفه كثير من العلماء، ومعناه مع ذلك صحيح: الطلاق دواء لا سلاح تهديد.',
                    'Le hadith « la chose licite la plus détestée d’Allah est le divorce » (Abou Daoud 2178) est faible pour beaucoup de savants ; son sens reste enseigné : le divorce est un remède, pas une menace.') },
                { p: t('And for the wife: “Any woman who asks her husband for divorce without a reason, the scent of Paradise is forbidden to her” (Abu Dawud 2226).',
                    'وللزوجة: «أَيُّمَا امْرَأَةٍ سَأَلَتْ زَوْجَهَا طَلَاقًا مِنْ غَيْرِ مَا بَأْسٍ فَحَرَامٌ عَلَيْهَا رَائِحَةُ الْجَنَّةِ» (أبو داود ٢٢٢٦).',
                    'Et pour l’épouse : « Toute femme qui demande le divorce à son mari sans raison, l’odeur du Paradis lui est interdite » (Abou Daoud 2226).') }
            ]
        },
        {
            id: 'sunnah', icon: 'rule', title: t('The divorce of the Sunnah', 'طلاق السنة', 'Le divorce selon la Sunna'),
            blocks: [
                { verse: [65, 1, 1] },
                H('Ibn ʿUmar divorced his wife while she was menstruating. The Prophet ﷺ said: “Tell him to take her back, then keep her until she is pure, then menstruates, then is pure; then, if he wishes, he may keep her, or divorce her before touching her.”',
                    'طلّق ابن عمر امرأته وهي حائض، فقال ﷺ: «مُرْهُ فَلْيُرَاجِعْهَا، ثُمَّ لِيُمْسِكْهَا حَتَّى تَطْهُرَ، ثُمَّ تَحِيضَ، ثُمَّ تَطْهُرَ، ثُمَّ إِنْ شَاءَ أَمْسَكَ بَعْدُ، وَإِنْ شَاءَ طَلَّقَ قَبْلَ أَنْ يَمَسَّ».',
                    'Ibn ʿOumar divorça sa femme pendant ses règles. Le Prophète ﷺ dit : « Qu’il la reprenne, puis la garde jusqu’à ce qu’elle soit pure, puis ait ses règles, puis soit pure ; ensuite, s’il le veut, il la garde, ou la divorce avant de la toucher. »',
                    t('Bukhari 5251 (Ibn ʿUmar)', 'البخاري ٥٢٥١ (ابن عمر)', 'Boukhari 5251 (Ibn ʿOumar)')),
                { list: [
                    t('One pronouncement, in a period of purity in which there was no intimacy. Divorce during menses or after intimacy in that purity is the bidʿa divorce: forbidden, though the majority count it.', 'طلقة واحدة، في طهر لم يجامعها فيه. والطلاق في الحيض أو في طهر جامعها فيه طلاق بدعي محرّم، ويقع عند الجمهور.', 'Une seule déclaration, dans une période de pureté sans rapport. Le divorce pendant les règles ou après un rapport dans cette pureté est le divorce innové : interdit, mais compté par la majorité.'),
                    t('Its words are serious even in jest: “Three things are serious in earnest and in jest: marriage, divorce and taking back” (al-Tirmidhi 1184).', 'وكلمته جادّة ولو هزلًا: «ثَلَاثٌ جِدُّهُنَّ جِدٌّ وَهَزْلُهُنَّ جِدٌّ: النِّكَاحُ وَالطَّلَاقُ وَالرَّجْعَةُ» (الترمذي ١١٨٤).', 'Ses mots sont sérieux même en plaisantant : « Trois choses sont sérieuses, sérieusement ou pour rire : le mariage, le divorce et la reprise » (at-Tirmidhi 1184).'),
                    t('Three in one sitting: in the time of the Prophet ﷺ and Abu Bakr they counted as one, and ʿUmar made them three (Muslim 1472). The four schools count three; Ibn Taymiyya and many today count one.', 'الثلاث بلفظ واحد: كانت على عهد النبي ﷺ وأبي بكر واحدة، ثم أمضاها عمر ثلاثًا (مسلم ١٤٧٢). والمذاهب الأربعة توقعها ثلاثًا، وابن تيمية وكثير من المعاصرين واحدة.', 'Trois en une fois : au temps du Prophète ﷺ et d’Abou Bakr elles comptaient pour une, et ʿOumar les a comptées trois (Mouslim 1472). Les quatre écoles en comptent trois ; Ibn Taymiyya et beaucoup aujourd’hui, une.')
                ] },
                { verse: [2, 229, 229] }
            ]
        },
        {
            id: 'idda', icon: 'hourglass_top', title: t('The waiting period (ʿidda)', 'العدة', 'Le délai de viduité (ʿidda)'),
            blocks: [
                { cards: [
                    { icon: 'event_repeat', title: t('Three cycles', 'ثلاثة قروء', 'Trois cycles'), text: t('For a woman who menstruates (2:228).', 'لمن تحيض (البقرة ٢٢٨).', 'Pour la femme qui a ses règles (2:228).') },
                    { icon: 'calendar_month', title: t('Three months', 'ثلاثة أشهر', 'Trois mois'), text: t('For one who does not menstruate (65:4).', 'لمن لا تحيض (الطلاق ٤).', 'Pour celle qui n’a pas de règles (65:4).') },
                    { icon: 'pregnant_woman', title: t('Until the birth', 'حتى تضع', 'Jusqu’à l’accouchement'), text: t('For a pregnant woman (65:4).', 'للحامل (الطلاق ٤).', 'Pour la femme enceinte (65:4).') }
                ] },
                { list: [
                    t('After one or two divorces, she stays in the home during the ʿidda (65:1), and he may take her back before it ends, without a new contract.', 'بعد الطلقة الأولى أو الثانية تبقى في البيت أثناء العدة (الطلاق ١)، وله أن يراجعها قبل انقضائها دون عقد جديد.', 'Après un premier ou un deuxième divorce, elle reste au foyer pendant la ʿidda (65:1), et il peut la reprendre avant la fin, sans nouveau contrat.'),
                    t('After the ʿidda, a new contract and mahr are needed; after a third divorce, not until she has married another man (2:230).', 'وبعد انقضائها يلزم عقد ومهر جديدان؛ وبعد الطلقة الثالثة لا تحل له حتى تنكح زوجًا غيره (البقرة ٢٣٠).', 'Après la ʿidda, il faut un nouveau contrat et une nouvelle dot ; après un troisième divorce, pas avant qu’elle ait épousé un autre homme (2:230).'),
                    t('He provides for her during the ʿidda.', 'وعليه نفقتها في العدة.', 'Il pourvoit à ses besoins pendant la ʿidda.')
                ] }
            ]
        },
        {
            id: 'khul', icon: 'swap_horiz', title: t('Khulʿ: when she asks', 'الخلع: إذا طلبت الزوجة', 'Le khoulʿ : quand elle le demande'),
            blocks: [
                H('The wife of Thabit ibn Qays said she found no fault in his religion or character, but feared ingratitude in Islam. He said: “Will you give back his garden?” — “Yes.” He told Thabit: “Accept the garden and divorce her once.”',
                    'قالت امرأة ثابت بن قيس: ما أعتب عليه في خلق ولا دين، ولكني أكره الكفر في الإسلام، فقال ﷺ: «أَتَرُدِّينَ عَلَيْهِ حَدِيقَتَهُ؟» قالت: نعم، قال: «اقْبَلِ الْحَدِيقَةَ وَطَلِّقْهَا تَطْلِيقَةً».',
                    'La femme de Thabit ibn Qays dit ne lui reprocher ni sa religion ni son caractère, mais craindre l’ingratitude en islam. Il dit : « Lui rendras-tu son jardin ? » — « Oui. » Il dit à Thabit : « Accepte le jardin et divorce-la une fois. »',
                    t('Bukhari 5273 (Ibn ʿAbbas)', 'البخاري ٥٢٧٣ (ابن عباس)', 'Boukhari 5273 (Ibn ʿAbbas)')),
                { p: t('A wife who cannot live with her husband may return the mahr and be released; where he refuses or harms her, the judge can separate them.', 'للزوجة التي لا تطيق العيش مع زوجها أن تردّ المهر وتفارقه، وإن أبى أو أضرّ بها فرّق القاضي بينهما.', 'L’épouse qui ne peut vivre avec son mari peut rendre la dot et être libérée ; s’il refuse ou lui nuit, le juge peut les séparer.') }
            ]
        },
        {
            id: 'after', icon: 'diversity_1', title: t('After: kindness and the children', 'بعده: الإحسان والأولاد', 'Après : bonté et enfants'),
            blocks: [
                { verse: [2, 237, 237] },
                { list: [
                    t('“Retain with kindness or release with kindness” (2:229): no revenge, no secrets told, no harm in the gifts and the mahr.', '﴿فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ﴾: لا انتقام، ولا إفشاء سرّ، ولا ظلم في المهر والهدايا.', '« Garder avec convenance ou libérer avec bonté » (2:229) : ni vengeance, ni secrets révélés, ni tort sur la dot et les cadeaux.'),
                    t('Custody of young children goes first to the mother: “You have more right to him as long as you do not remarry” (Abu Dawud 2276); the father provides for them.', 'الحضانة للأم أولًا: «أَنْتِ أَحَقُّ بِهِ مَا لَمْ تَنْكِحِي» (أبو داود ٢٢٧٦)، والنفقة على الأب.', 'La garde des jeunes enfants revient d’abord à la mère : « Tu y as plus droit tant que tu ne te remaries pas » (Abou Daoud 2276) ; le père pourvoit à leurs besoins.'),
                    t('The children keep both parents: never use them as messengers or weapons.', 'يبقى للأولاد أبواهما: لا تجعلهم رسلًا ولا سلاحًا.', 'Les enfants gardent leurs deux parents : ne les utilisez jamais comme messagers ni comme armes.')
                ] },
                { tip: t('This is an outline, not a fatwa: the details of each case (words used, intention, local law) go to a scholar or a judge.', 'هذا مخطّط لا فتوى: تفاصيل كل حالة (اللفظ والنية والقانون المحلي) تُعرض على عالم أو قاضٍ.', 'Ceci est un aperçu, pas une fatwa : les détails de chaque cas (mots, intention, loi locale) relèvent d’un savant ou d’un juge.') },
                { links: [{ href: '/al-hadana/', icon: 'family_restroom', label: t('Custody and child support', 'الحضانة والنفقة', 'Garde et pension') }, 
                    { href: '/az-zawaj/', icon: 'diversity_1', label: t('Marriage', 'الزواج', 'Le mariage') },
                    { href: '/tarbiyat-al-abna/', icon: 'escalator_warning', label: t('Raising children', 'تربية الأبناء', 'Élever ses enfants') }
                ] }
            ]
        }
    ]
};

makeGuideApp('talaq', DOC, { ar: 'الطلاق', en: 'Divorce', fr: 'Le divorce' }, { saveProgress });
