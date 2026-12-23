import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Telling your family you became Muslim: kindness to non-Muslim parents (the Quran and the Companions’ stories),
// how and when to tell them, hard reactions, food, holidays and gatherings, and patience with duʿa. Hadith numbers
// checked in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Becoming Muslim does not cut you from your family: Islam asks you to be a better son or daughter than before. Many Companions lived this, with parents who were not Muslim.',
        'الإسلام لا يقطعك عن أهلك، بل يطلب منك أن تكون ابنًا أو بنتًا أبرّ من قبل. وقد عاش هذا كثير من الصحابة مع آباء غير مسلمين.',
        'Devenir musulman ne te coupe pas de ta famille : l’islam te demande d’être un meilleur fils ou une meilleure fille qu’avant. Beaucoup de Compagnons l’ont vécu, avec des parents qui n’étaient pas musulmans.'),
    sections: [
        {
            id: 'kindness', icon: 'family_restroom', title: t('Kindness stays a duty', 'البر واجب باقٍ', 'La bonté reste un devoir'),
            blocks: [
                { verse: [31, 14, 15] },
                H('Asmaʾ bint Abi Bakr said: my mother came to me while she was still an idolater, wishing to see me. I asked the Prophet ﷺ: “Shall I keep ties with her?” He said: “Yes, keep ties with your mother.”',
                    'قالت أسماء بنت أبي بكر: قدمت عليّ أمي وهي مشركة راغبة، فسألت النبي ﷺ: أفأصل أمي؟ قال: «نَعَمْ، صِلِي أُمَّكِ».',
                    'Asmaʾ bint Abi Bakr dit : ma mère vint me voir alors qu’elle était encore idolâtre, désirant me voir. Je demandai au Prophète ﷺ : « Dois-je garder le lien avec elle ? » Il dit : « Oui, garde le lien avec ta mère. »',
                    t('Bukhari 2620 (Asmaʾ)', 'البخاري ٢٦٢٠ (أسماء)', 'Boukhari 2620 (Asmaʾ)')),
                { verse: [60, 8] }
            ]
        },
        {
            id: 'tell', icon: 'forum', title: t('How to tell them', 'كيف تخبرهم', 'Comment le leur dire'),
            blocks: [
                { list: [
                    t('Choose the moment: calm, private, not during a family crisis or a holiday meal.', 'اختر الوقت: هادئًا، على انفراد، لا في أزمة عائلية ولا على مائدة عيد.', 'Choisis le moment : calme, en privé, pas pendant une crise familiale ni un repas de fête.'),
                    t('Start with what does not change: “I love you, I am still your child, I will be here for you.”', 'ابدأ بما لا يتغير: «أحبكم، وما زلت ابنكم، وسأكون إلى جانبكم».', 'Commence par ce qui ne change pas : « Je vous aime, je suis toujours votre enfant, je serai là pour vous. »'),
                    t('Explain simply what drew you, and what Islam asks of you towards them: kindness, respect, care in old age.', 'اشرح ببساطة ما الذي جذبك، وما يطلبه الإسلام منك نحوهم: البر والاحترام والرعاية في الكبر.', 'Explique simplement ce qui t’a attiré, et ce que l’islam te demande envers eux : la bonté, le respect, le soin dans la vieillesse.'),
                    t('Answer fears gently: many think of what they saw on the news. You may not answer everything at once.', 'أجب عن مخاوفهم برفق، فكثير منهم يفكر فيما رآه في الأخبار، ولا يلزمك أن تجيب عن كل شيء دفعة واحدة.', 'Réponds aux peurs avec douceur : beaucoup pensent à ce qu’ils ont vu aux informations. Tu n’es pas obligé de tout expliquer d’un coup.'),
                    t('If telling them now would put you in danger, you may wait and keep your faith private, while praying and living it.', 'وإن كان إخبارهم الآن يعرّضك لخطر فلك أن تؤخّره وتكتم إيمانك، مع صلاتك وعملك به.', 'Si le leur dire maintenant te mettait en danger, tu peux attendre et garder ta foi pour toi, tout en priant et en la vivant.')
                ] },
                { tip: t('Your character will speak louder than your arguments. Help more at home, keep your word, be patient when they are not.', 'أخلاقك أبلغ من حججك: ساعد في البيت أكثر، وأوفِ بوعدك، واصبر إن لم يصبروا.', 'Ton caractère parlera plus fort que tes arguments. Aide davantage à la maison, tiens parole, sois patient quand ils ne le sont pas.') }
            ]
        },
        {
            id: 'hard', icon: 'heart_broken', title: t('When the reaction is hard', 'إذا كان الرد قاسيًا', 'Quand la réaction est dure'),
            blocks: [
                H('Saʿd ibn Abi Waqqas’s mother swore not to speak to him, eat or drink until he left his religion, saying: “Allah commanded you to be kind to your parents, and I am your mother.” Then the verse was revealed: “But if they strive to make you associate with Me… do not obey them, yet keep them company in this world with kindness” (31:15).',
                    'حلفت أم سعد بن أبي وقاص ألا تكلمه أبدًا حتى يكفر بدينه، ولا تأكل ولا تشرب، وقالت: زعمت أن الله وصّاك بوالديك وأنا أمك، فنزلت: ﴿وَإِن جَاهَدَاكَ عَلَىٰ أَن تُشْرِكَ بِي… فَلَا تُطِعْهُمَا وَصَاحِبْهُمَا فِي الدُّنْيَا مَعْرُوفًا﴾.',
                    'La mère de Saʿd ibn Abi Waqqas jura de ne plus lui parler, ni manger ni boire, jusqu’à ce qu’il renie sa religion, disant : « Allah t’a ordonné d’être bon envers tes parents, et je suis ta mère. » Puis le verset fut révélé : « Et s’ils te poussent à M’associer… ne leur obéis pas, mais reste avec eux ici-bas de façon convenable » (31:15).',
                    t('Muslim 1748 (Saʿd)', 'مسلم ١٧٤٨ (سعد)', 'Mouslim 1748 (Saʿd)')),
                { list: [
                    t('Do not obey in leaving Islam or in what is forbidden, but do not answer anger with anger.', 'لا طاعة في ترك الإسلام ولا في محرّم، لكن لا تقابل الغضب بالغضب.', 'Pas d’obéissance pour quitter l’islam ou pour l’interdit, mais ne réponds pas à la colère par la colère.'),
                    t('Give time: shock often softens over months and years.', 'أمهلهم: فالصدمة كثيرًا ما تلين مع الشهور والسنين.', 'Laisse du temps : le choc s’adoucit souvent au fil des mois et des années.'),
                    t('Find a community: a mosque, other converts, a mentor who has walked this road.', 'ابحث عن مجتمع: مسجد، ومسلمين جدد مثلك، ومرشد سلك هذا الطريق.', 'Trouve une communauté : une mosquée, d’autres convertis, un accompagnateur qui a parcouru ce chemin.')
                ] }
            ]
        },
        {
            id: 'life', icon: 'restaurant', title: t('Meals, holidays, gatherings', 'الطعام والأعياد والمناسبات', 'Repas, fêtes, réunions'),
            blocks: [
                { qa: [
                    { q: t('Eating at my parents’ table?', 'الأكل على مائدة والديّ؟', 'Manger à la table de mes parents ?'), a: t('Eat what is halal: vegetables, fish, bread, and the meat of the People of the Book according to the conditions in the halal food page. Leave pork and alcohol kindly, without a sermon; offering to cook sometimes helps.', 'كُل الحلال: الخضار والسمك والخبز، وذبائح أهل الكتاب بشروطها (انظر صفحة الطعام الحلال). واترك الخنزير والخمر بلطف ودون موعظة، وقد يفيد أن تعرض الطبخ أحيانًا.', 'Mange ce qui est halal : légumes, poisson, pain, et la viande des Gens du Livre selon les conditions de la page sur la nourriture halal. Laisse le porc et l’alcool avec gentillesse, sans sermon ; proposer de cuisiner parfois aide.') },
                    { q: t('Their religious holidays?', 'أعيادهم الدينية؟', 'Leurs fêtes religieuses ?'), a: t('You do not take part in the religious rites. Visiting your family on a day off, sharing a meal and giving gifts out of kindness is kindness to parents, which many scholars allow, without celebrating the rite itself.', 'لا تشارك في الشعائر الدينية. أما زيارة أهلك في يوم العطلة ومشاركتهم طعامًا مباحًا وإهداؤهم برًّا بهم فمن البر الذي أجازه كثير من العلماء، دون الاحتفال بالشعيرة نفسها.', 'Tu ne participes pas aux rites religieux. Rendre visite à ta famille un jour de congé, partager un repas permis et offrir des cadeaux par bonté, c’est de la bonté envers les parents, que beaucoup de savants permettent, sans célébrer le rite lui-même.') },
                    { q: t('Share your Eid with them', 'شاركهم عيدك', 'Partage ton Aïd avec eux'), a: t('Invite them to the Eid meal, bring them sweets, tell them what the day means: the door opens both ways.', 'ادعهم إلى طعام العيد، وأهدهم الحلوى، وحدّثهم عن معنى اليوم: فالباب يُفتح من الجهتين.', 'Invite-les au repas de l’Aïd, apporte-leur des douceurs, raconte-leur ce que signifie ce jour : la porte s’ouvre dans les deux sens.') }
                ] },
                { links: [{ href: '/at-taam-al-halal/', icon: 'restaurant', label: t('Halal food', 'الطعام الحلال', 'La nourriture halal') }, { href: '/muamalat-ghayr-al-muslimin/', icon: 'public', label: t('Dealing with non-Muslims', 'التعامل مع غير المسلمين', 'Relations avec les non-musulmans') }] }
            ]
        },
        {
            id: 'dua', icon: 'front_hand', title: t('Never stop praying for them', 'لا تيأس من الدعاء لهم', 'Ne cesse jamais de prier pour eux'),
            blocks: [
                H('Abu Hurayra’s mother refused Islam and said hurtful things about the Prophet ﷺ. He came weeping and asked him to pray for her. He said: “O Allah, guide the mother of Abu Hurayra.” When Abu Hurayra reached home, he heard water: she had made ghusl, and she bore witness.',
                    'كانت أم أبي هريرة تأبى الإسلام وأسمعته في النبي ﷺ ما يكره، فأتاه يبكي وسأله أن يدعو لها، فقال: «اللَّهُمَّ اهْدِ أُمَّ أَبِي هُرَيْرَةَ»، فلما بلغ البيت سمع خضخضة الماء، فاغتسلت وشهدت الشهادتين.',
                    'La mère d’Abou Hourayra refusait l’islam et disait des choses blessantes sur le Prophète ﷺ. Il vint en pleurant lui demander de prier pour elle. Il dit : « Ô Allah, guide la mère d’Abou Hourayra. » Arrivé chez lui, Abou Hourayra entendit de l’eau : elle avait fait le ghousl, et elle témoigna.',
                    t('Muslim 2491 (Abu Hurayra)', 'مسلم ٢٤٩١ (أبو هريرة)', 'Mouslim 2491 (Abou Hourayra)')),
                { tip: t('Guidance is in Allah’s hand alone (28:56); your part is kindness, clarity and duʿa. Whatever they choose, your reward for kindness is with Him.', 'الهداية بيد الله وحده (القصص ٥٦)، ونصيبك البر والبيان والدعاء، وأجر برّك عنده مهما اختاروا.', 'La guidée est dans la main d’Allah seul (28:56) ; ta part est la bonté, la clarté et l’invocation. Quoi qu’ils choisissent, ta récompense pour ta bonté est auprès de Lui.') },
                { links: [{ href: '/al-muslim-al-jadid/', icon: 'emoji_people', label: t('New Muslims', 'المسلم الجديد', 'Nouveaux musulmans') }, { href: '/usbui-al-awwal/', icon: 'event_upcoming', label: t('My first week in Islam', 'أسبوعي الأول في الإسلام', 'Ma première semaine en islam') }, { href: '/birr-al-walidayn/', icon: 'favorite', label: t('Kindness to parents', 'بر الوالدين', 'La bonté envers les parents') }] }
            ]
        }
    ]
};

makeGuideApp('ahlmuslim', DOC, { ar: 'إخبار الأهل بإسلامك', en: 'Telling your family', fr: 'Annoncer sa conversion à sa famille' }, { saveProgress });
