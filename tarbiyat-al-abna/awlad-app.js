import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Raising children: the trust, mercy, justice between them, teaching by age, daughters, and the duʿa for
// them. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Children are a trust before they are a joy: their rights begin before they are born and do not end when they grow up. Mercy first, then teaching, then fairness.',
        'الأبناء أمانة قبل أن يكونوا زينة: تبدأ حقوقهم قبل ولادتهم ولا تنتهي بكبرهم. الرحمة أولًا، ثم التعليم، ثم العدل.',
        'Les enfants sont un dépôt avant d’être une joie : leurs droits commencent avant leur naissance et ne finissent pas quand ils grandissent. La miséricorde d’abord, puis l’enseignement, puis l’équité.'),
    sections: [
        {
            id: 'trust', icon: 'shield', title: t('A trust', 'أمانة', 'Un dépôt'),
            blocks: [
                { verse: [66, 6, 6] },
                H('“Each of you is a shepherd and each of you is responsible for his flock… the man is a shepherd over his family, and the woman is a shepherd over her husband’s house and his children.”',
                    '«كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ… وَالرَّجُلُ رَاعٍ فِي أَهْلِهِ، وَالْمَرْأَةُ رَاعِيَةٌ فِي بَيْتِ زَوْجِهَا وَمَسْئُولَةٌ عَنْ رَعِيَّتِهَا».',
                    '« Chacun de vous est un berger et chacun est responsable de son troupeau… l’homme est berger de sa famille, et la femme est bergère du foyer de son mari et de ses enfants. »',
                    t('Bukhari 2409 (Ibn ʿUmar)', 'البخاري ٢٤٠٩ (ابن عمر)', 'Boukhari 2409 (Ibn ʿOumar)')),
                { list: [
                    t('Before birth: choosing a righteous spouse, and the duʿa before intimacy.', 'قبل الولادة: اختيار الزوج الصالح، والدعاء عند الجماع.', 'Avant la naissance : choisir un conjoint pieux, et l’invocation avant l’intimité.'),
                    t('At birth: a good name, the ʿaqiqa, and the joy at a girl as at a boy.', 'عند الولادة: الاسم الحسن، والعقيقة، والفرح بالبنت كالفرح بالولد.', 'À la naissance : un beau nom, la ʿaqiqa, et la même joie pour une fille que pour un garçon.'),
                    t('Always: spending on them, which is among the best charity, and a home where they feel safe.', 'وفي كل حين: النفقة عليهم وهي من أفضل الصدقة، وبيت يأمنون فيه.', 'Toujours : pourvoir à leurs besoins, parmi les meilleures aumônes, et un foyer où ils se sentent en sécurité.')
                ] },
                { links: [{ href: '/al-mawlud/', icon: 'child_friendly', label: t('The newborn', 'المولود', 'Le nouveau-né') }] }
            ]
        },
        {
            id: 'mercy', icon: 'favorite', title: t('Mercy and tenderness', 'الرحمة واللين', 'Miséricorde et tendresse'),
            blocks: [
                H('He ﷺ kissed al-Hasan. A man said: “I have ten children and have never kissed one of them.” He looked at him and said: “Whoever does not show mercy is not shown mercy.”',
                    'قبّل ﷺ الحسن، فقال رجل: إن لي عشرة من الولد ما قبّلت منهم أحدًا، فنظر إليه ثم قال: «مَنْ لَا يَرْحَمُ لَا يُرْحَمُ».',
                    'Il ﷺ embrassa al-Hassan. Un homme dit : « J’ai dix enfants et je n’en ai jamais embrassé un seul. » Il le regarda et dit : « Qui ne fait pas miséricorde ne reçoit pas miséricorde. »',
                    t('Bukhari 5997 (Abu Hurayra)', 'البخاري ٥٩٩٧ (أبو هريرة)', 'Boukhari 5997 (Abou Hourayra)')),
                { list: [
                    t('Time, play and listening are a right, not a reward.', 'الوقت واللعب والإصغاء حقّ لهم لا مكافأة.', 'Le temps, le jeu et l’écoute sont un droit, pas une récompense.'),
                    t('Correct the act, not the child: no insults, no humiliation in front of others.', 'صحّح الفعل لا الطفل: لا شتم ولا إهانة أمام الناس.', 'Corrigez l’acte, pas l’enfant : ni insulte, ni humiliation devant les autres.'),
                    t('Children learn what they see: your prayer, your words and your phone teach more than your advice.', 'الأطفال يتعلمون مما يرون: صلاتك وكلامك وهاتفك يعلّمون أكثر من نصحك.', 'Les enfants apprennent ce qu’ils voient : votre prière, vos paroles et votre téléphone enseignent plus que vos conseils.')
                ] }
            ]
        },
        {
            id: 'parent', icon: 'person_pin', title: t('A parent, not a friend', 'أبٌ لا صديق', 'Un parent, pas un copain'),
            blocks: [
                { p: t('Be close to your child, but do not make yourself his friend in the sense of an equal. He has many friends his age; he has only one father and one mother. Closeness is a means; your role stays.',
                    'كن قريبًا من ابنك، لكن لا تجعل نفسك صديقه بمعنى النِّدّ. فله أصدقاء كثيرون من سنّه، وليس له إلا أب واحد وأم واحدة. القرب وسيلة، ودورك باقٍ.',
                    'Sois proche de ton enfant, mais ne te fais pas son copain au sens d’un égal. Il a beaucoup d’amis de son âge ; il n’a qu’un père et une mère. La proximité est un moyen ; ton rôle demeure.') },
                { cards: [
                    { icon: 'block', title: t('You must be able to say no', 'لا بد أن تقول «لا»', 'Tu dois pouvoir dire non'), text: t('A friend agrees and goes along; a parent commands the prayer, refuses what harms and sets limits. The Prophet ﷺ made you a shepherd (above), not a companion of the flock.', 'الصديق يوافق ويجاري، والأب يأمر بالصلاة ويمنع الضار ويضع الحدود. وقد جعلك النبي ﷺ راعيًا (أعلاه) لا رفيقًا للرعية.', 'Un ami acquiesce et suit ; un parent ordonne la prière, refuse ce qui nuit et pose des limites. Le Prophète ﷺ a fait de toi un berger (ci-dessus), non un compagnon du troupeau.') },
                    { icon: 'workspace_premium', title: t('Respect, not fear', 'هيبة بلا خوف', 'Le respect, pas la peur'), text: t('Children need a calm authority they can lean on. Luqman spoke to his son with tenderness — “O my son” — and with the voice of one who guides (31:13–19).', 'يحتاج الأبناء سلطة هادئة يستندون إليها. وقد خاطب لقمان ابنه بحنان «يَا بُنَيَّ» وبصوت الموجِّه (لقمان ١٣–١٩).', 'Les enfants ont besoin d’une autorité calme sur laquelle s’appuyer. Louqman parlait à son fils avec tendresse — « Ô mon fils » — et avec la voix de celui qui guide (31:13–19).') },
                    { icon: 'lock', title: t('He is not your confidant', 'ليس موضع أسرارك', 'Il n’est pas ton confident'), text: t('Do not load a child with your marital problems, debts or complaints about the other parent: that is adult weight on small shoulders.', 'لا تحمّل الصغير مشاكلك الزوجية ولا ديونك ولا شكواك من الطرف الآخر، فهذا حِمل الكبار على أكتاف الصغار.', 'Ne charge pas un enfant de tes problèmes de couple, de tes dettes ou de tes plaintes contre l’autre parent : c’est un poids d’adulte sur de petites épaules.') },
                    { icon: 'groups', title: t('Not one of the gang', 'لستَ واحدًا من الشلّة', 'Pas l’un de la bande'), text: t('Joking about everything, sharing their slang and their screens to be liked costs you your word in the big matters, when he most needs it.', 'المزاح في كل شيء ومجاراتهم في ألفاظهم وشاشاتهم لتُحَبّ يُفقدك كلمتك في الأمور الكبيرة حين يحتاجها أكثر.', 'Plaisanter de tout, partager leur argot et leurs écrans pour être aimé te fait perdre ta parole dans les grandes questions, quand il en a le plus besoin.') }
                ] },
                { h: t('When the father becomes a friend', 'حين يصير الأب صديقًا', 'Quand le père devient un copain') },
                { list: [
                    t('He becomes an accomplice: he covers the mistakes, keeps the secrets from the mother, and laughs at what he should stop.', 'يصير شريكًا: يتستّر على الأخطاء، ويكتم الأسرار عن الأم، ويضحك مما ينبغي أن يمنعه.', 'Il devient complice : il couvre les fautes, cache les secrets à la mère, et rit de ce qu’il devrait arrêter.'),
                    t('He forgives every time, because friends do not punish: no mistake ever has a consequence, and the child learns that none will.', 'يسامح في كل مرة، لأن الأصدقاء لا يعاقبون: فلا يكون لخطأ عاقبة أبدًا، ويتعلّم الولد أنه لن تكون.', 'Il pardonne à chaque fois, car les amis ne punissent pas : aucune faute n’a jamais de conséquence, et l’enfant apprend qu’il n’y en aura pas.'),
                    t('His orders become suggestions: the child argues, bargains, or simply does not listen — you do not obey a friend.', 'تصير أوامره اقتراحات: يجادل الولد ويساوم أو لا يسمع أصلًا، فالصديق لا يُطاع.', 'Ses ordres deviennent des suggestions : l’enfant discute, marchande, ou n’écoute tout simplement pas — on n’obéit pas à un copain.'),
                    t('He fears losing the friendship more than he fears for the child, so he cannot say no when it matters most.', 'يخاف خسارة الصداقة أكثر مما يخاف على الولد، فلا يقدر على «لا» حين تكون أهمّ ما يكون.', 'Il a plus peur de perdre l’amitié que pour l’enfant, et ne peut plus dire non quand c’est le plus important.'),
                    t('The child decides — bedtime, screens, friends — and the mother is left alone to be the “strict one”.', 'ويصير الولد صاحب القرار — في النوم والشاشات والأصحاب — وتُترك الأم وحدها لتكون «القاسية».', 'L’enfant décide — l’heure du coucher, les écrans, les amis — et la mère reste seule à être « la sévère ».'),
                    t('In a real crisis he has no adult to run to: only a friend as lost as he is.', 'وفي الأزمة الحقيقية لا يجد كبيرًا يلجأ إليه، بل صديقًا تائهًا مثله.', 'Dans une vraie crise, il n’a pas d’adulte vers qui courir : seulement un copain aussi perdu que lui.')
                ] },
                H('“Help your brother whether he is the wrongdoer or the wronged.” They asked: “We help him when wronged, but how when he is the wrongdoer?” He said: “Hold his hands back.”', '«انْصُرْ أَخَاكَ ظَالِمًا أَوْ مَظْلُومًا». قالوا: يا رسول الله، هذا ننصره مظلومًا، فكيف ننصره ظالمًا؟ قال: «تَأْخُذُ فَوْقَ يَدَيْهِ».', '« Aide ton frère, qu’il soit injuste ou victime d’injustice. » Ils dirent : « Nous l’aidons quand il est victime, mais comment quand il est injuste ? » Il dit : « Tu lui retiens les mains. »', t('Bukhari 2444 (Anas) — even a true friend stops you; how much more a father', 'البخاري ٢٤٤٤ (أنس) — فالصديق الحق يمنعك، فكيف بالأب', 'Boukhari 2444 (Anas) — même un vrai ami t’arrête ; à plus forte raison un père')),
                { h: t('Close, and still the parent', 'قريب، ويبقى الأب', 'Proche, et toujours le parent') },
                { list: [
                    t('Close, yes: play, listen, carry them as he ﷺ carried his grandchildren — and the decisions stay yours.', 'القرب نعم: العب واستمع واحملهم كما كان ﷺ يحمل أحفاده، والقرار يبقى لك.', 'La proximité, oui : joue, écoute, porte-les comme il ﷺ portait ses petits-enfants — et les décisions restent les tiennes.'),
                    t('Consult them as Ibrahim consulted Ismaʿil — “so see what you think” (37:102) — without handing them the role.', 'شاورهم كما شاور إبراهيم إسماعيل ﴿فَانظُرْ مَاذَا تَرَىٰ﴾ (الصافات ١٠٢)، دون أن تسلّمهم الدور.', 'Consulte-les comme Ibrahim consulta Ismaʿil — « vois ce que tu en penses » (37:102) — sans leur remettre le rôle.'),
                    t('Explain your reasons, keep your word, and be the same every day: authority comes from consistency, not shouting.', 'اشرح أسبابك، وأوفِ بكلمتك، وكن ثابتًا كل يوم: فالهيبة من الثبات لا من الصراخ.', 'Explique tes raisons, tiens parole, et sois le même chaque jour : l’autorité vient de la constance, pas des cris.'),
                    t('The friendship of equals can come later, when they are grown — and even then you remain their parent.', 'وصداقة الأنداد قد تأتي بعد أن يكبروا، وتبقى مع ذلك أباهم.', 'L’amitié entre égaux peut venir plus tard, quand ils sont grands — et même alors tu restes leur parent.')
                ] },
                { tip: t('“Play with him seven years, teach him seven, befriend him seven” is a well-known saying, not a hadith. Even its “befriend” means a guide who walks beside him, not a peer.', '«لاعبه سبعًا، وأدّبه سبعًا، وصاحبه سبعًا» قول مشهور وليس حديثًا. وحتى «صاحبه» فيه معناها: موجّه يمشي بجانبه، لا ندّ له.', '« Joue avec lui sept ans, éduque-le sept ans, accompagne-le sept ans » est une parole connue, pas un hadith. Même son « accompagne-le » signifie un guide qui marche à ses côtés, non un égal.') },
                { links: [{ href: '/at-tarbiya-ala-al-khushuna/', icon: 'hiking', label: t('No soft living', 'اخشوشنوا', 'Pas de vie molle') }] }
            ]
        },
        {
            id: 'justice', icon: 'balance', title: t('Fairness between them', 'العدل بينهم', 'L’équité entre eux'),
            blocks: [
                H('A father wanted the Prophet ﷺ to witness a gift he had made to one of his sons. He asked: “Did you give the same to all your children?” — “No.” — “Fear Allah and be fair between your children.”',
                    'أراد أبٌ أن يُشهد النبي ﷺ على عطية لأحد أبنائه، فقال: «أَعْطَيْتَ سَائِرَ وَلَدِكَ مِثْلَ هَذَا؟» قال: لا، قال: «فَاتَّقُوا اللَّهَ وَاعْدِلُوا بَيْنَ أَوْلَادِكُمْ».',
                    'Un père voulut que le Prophète ﷺ soit témoin d’un don fait à l’un de ses fils. Il demanda : « As-tu donné la même chose à tous tes enfants ? » — « Non. » — « Craignez Allah et soyez équitables entre vos enfants. »',
                    t('Bukhari 2587 (al-Nuʿman ibn Bashir)', 'البخاري ٢٥٨٧ (النعمان بن بشير)', 'Boukhari 2587 (an-Nouʿman ibn Bachir)')),
                H('“Whoever raises two girls until they come of age will come on the Day of Resurrection, he and I like this” — and he joined his fingers.',
                    '«مَنْ عَالَ جَارِيَتَيْنِ حَتَّى تَبْلُغَا جَاءَ يَوْمَ الْقِيَامَةِ أَنَا وَهُوَ» وضمّ أصابعه.',
                    '« Celui qui élève deux filles jusqu’à leur maturité viendra au Jour de la Résurrection, lui et moi comme ceci » — et il joignit ses doigts.',
                    t('Muslim 2631 (Anas)', 'مسلم ٢٦٣١ (أنس)', 'Mouslim 2631 (Anas)'))
            ]
        },
        {
            id: 'teach', icon: 'school', title: t('Teaching, age by age', 'التعليم بحسب العمر', 'Enseigner, âge par âge'),
            blocks: [
                { steps: [
                    { title: t('Little ones', 'الصغار', 'Les petits'), text: t('“Say bismillah, eat with your right hand, and eat from what is in front of you” (Bukhari 5376): good manners taught gently, at the table.', '«يَا غُلَامُ، سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ» (البخاري ٥٣٧٦): الأدب يُعلَّم برفق على المائدة.', '« Dis bismillah, mange de la main droite, et mange de ce qui est devant toi » (Boukhari 5376) : les bonnes manières, doucement, à table.') },
                    { title: t('Seven years', 'سبع سنين', 'Sept ans'), text: t('“Command your children to pray at seven” (Abu Dawud 495): pray beside them, praise them, make it their own.', '«مُرُوا أَوْلَادَكُمْ بِالصَّلَاةِ وَهُمْ أَبْنَاءُ سَبْعِ سِنِينَ» (أبو داود ٤٩٥): صلِّ بجانبهم، وامدحهم، واجعلها لهم.', '« Ordonnez à vos enfants de prier à sept ans » (Abou Daoud 495) : priez à côté d’eux, félicitez-les, que la prière devienne la leur.') },
                    { title: t('Ten years', 'عشر سنين', 'Dix ans'), text: t('Firmness about the prayer, and separate beds (Abu Dawud 495) — firmness that never wounds.', 'الحزم في الصلاة والتفريق في المضاجع (أبو داود ٤٩٥)، حزمٌ لا يجرح.', 'Fermeté pour la prière, et des lits séparés (Abou Daoud 495) — une fermeté qui ne blesse jamais.') },
                    { title: t('Learning to fast', 'التدرّب على الصيام', 'Apprendre à jeûner'), text: t('The Companions had their children fast on Ashura and gave them toys of wool to pass the day (Bukhari 1960): a few hours, then half a day, then whole days, with praise and a special iftar — never forced on a child who cannot.', 'كان الصحابة يصوّمون صبيانهم يوم عاشوراء ويجعلون لهم اللعبة من العهن (البخاري ١٩٦٠): ساعات ثم نصف يوم ثم أيامًا كاملة، مع المدح وإفطار مميز، ولا يُكره الصغير العاجز.', 'Les Compagnons faisaient jeûner leurs enfants le jour d’Achoura et leur donnaient des jouets de laine pour passer la journée (Boukhari 1960) : quelques heures, puis une demi-journée, puis des jours entiers, avec des félicitations et un iftar spécial — jamais imposé à l’enfant qui ne peut pas.') },
                    { title: t('Coming of age: now accountable', 'البلوغ: صار مكلّفًا', 'La puberté : désormais responsable'), text: t('“The pen is lifted from three… from the child until he reaches puberty” (Abu Dawud 4403). With puberty — a wet dream, menstruation, or pubic hair, or fifteen years for the majority (Ibn ʿUmar was accepted for battle at fifteen, Bukhari 2664) — the prayer, the fast of Ramadan, hijab and all the rulings become obligatory on them. Tell them before it comes: the signs, ghusl, and that their deeds are now written.', '«رُفِعَ الْقَلَمُ عَنْ ثَلَاثَةٍ… وَعَنِ الصَّبِيِّ حَتَّى يَحْتَلِمَ» (أبو داود ٤٤٠٣). وبالبلوغ — الاحتلام أو الحيض أو الإنبات، أو تمام خمس عشرة سنة عند الجمهور (أُجيز ابن عمر للقتال ابنَ خمس عشرة، البخاري ٢٦٦٤) — تجب عليه الصلاة وصوم رمضان والحجاب وسائر الأحكام. فعلّمه قبل أن يأتي: العلامات والغسل، وأن أعماله صارت تُكتب.', '« La plume est levée pour trois… pour l’enfant jusqu’à la puberté » (Abou Daoud 4403). À la puberté — pollution nocturne, règles ou pilosité pubienne, ou quinze ans pour la majorité (Ibn ʿOumar fut admis au combat à quinze ans, Boukhari 2664) — la prière, le jeûne de Ramadan, le hijab et toutes les règles deviennent obligatoires. Prévenez-les avant : les signes, le ghousl, et que leurs actes sont désormais écrits.') },
                    { title: t('Teenagers', 'المراهقون', 'Les adolescents'), text: t('“Be mindful of Allah and He will protect you” (al-Tirmidhi 2516), taught to the young Ibn ʿAbbas: trust, conversation, and Allah watching rather than only you.', '«احْفَظِ اللَّهَ يَحْفَظْكَ» (الترمذي ٢٥١٦) علّمها لابن عباس صغيرًا: ثقة وحوار، ومراقبة الله لا مراقبتك وحدك.', '« Préserve Allah, Il te préservera » (at-Tirmidhi 2516), enseigné au jeune Ibn ʿAbbas : confiance, dialogue, et le regard d’Allah plutôt que le vôtre seul.') }
                ] },
                { links: [{ href: '/taallum-bil-bitaqat/', icon: 'layers', label: t('Learn with cards', 'تعلّم بالبطاقات', 'Apprendre avec des cartes') },
                    { href: '/at-tahara/', icon: 'clean_hands', label: t('Purity and ghusl', 'الطهارة والغسل', 'Pureté et ghousl') }] }
            ]
        },
        {
            id: 'dua', icon: 'front_hand', title: t('The duʿa for them', 'الدعاء لهم', 'L’invocation pour eux'),
            blocks: [
                { verse: [25, 74, 74] },
                { p: t('Never pray against your children, even in anger: ask for their guidance instead. A righteous child is a deed that continues after you (Muslim 1631).', 'لا تدعُ على أبنائك ولو في غضب، بل ادعُ لهم بالهداية. والولد الصالح عمل يبقى بعدك (مسلم ١٦٣١).', 'Ne priez jamais contre vos enfants, même en colère : demandez plutôt leur guidance. Un enfant pieux est une œuvre qui continue après vous (Mouslim 1631).') },
                { check: { id: 'awlad.week', items: [
                    { text: t('Time alone with each child this week', 'وقت خاص مع كل ولد هذا الأسبوع', 'Un moment seul avec chaque enfant cette semaine'), tag: 'practical' },
                    { text: t('We prayed together at home', 'صلّينا معًا في البيت', 'Nous avons prié ensemble à la maison'), tag: 'sunnah' },
                    { text: t('I praised them more than I criticised', 'مدحتهم أكثر مما انتقدتهم', 'Je les ai félicités plus que critiqués'), tag: 'practical' },
                    { text: t('I prayed for each of them by name', 'دعوت لكل واحد باسمه', 'J’ai prié pour chacun par son nom'), tag: 'sunnah' }
                ] } },
                { links: [{ href: '/ibni-la-yusalli/', icon: 'mosque', label: t('My child doesn’t pray', 'ابني لا يصلي', 'Mon enfant ne prie pas') }, { href: '/al-atfal-wal-mal/', icon: 'payments', label: t('Children and money', 'الأطفال والمال', 'Les enfants et l’argent') }, { href: '/at-tanammur/', icon: 'mood_bad', label: t('Bullying', 'التنمّر', 'Le harcèlement') }, { href: '/al-bulugh/', icon: 'emoji_people', label: t('Coming of age', 'البلوغ', 'La puberté') }, { href: '/kafalat-al-yatim/', icon: 'volunteer_activism', label: t('Orphans and kafala', 'كفالة اليتيم', 'Les orphelins et la kafala') }, { href: '/birr-al-walidayn/', icon: 'elderly', label: t('Kindness to parents', 'بر الوالدين', 'La bonté envers les parents') }] }
            ]
        }
    ]
};

makeGuideApp('awlad', DOC, { ar: 'تربية الأبناء', en: 'Raising children', fr: 'Élever ses enfants' }, { saveProgress });
