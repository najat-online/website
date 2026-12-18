import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Pregnancy: hoping for a child (the duas of the prophets, istighfar, patience), the news, the months of
// carrying (the couple's dua, the creation in the womb, prayer and fasting made easy), the birth, what to say to
// those waiting or expecting, and comfort in a miscarriage. Only what the Quran and authentic Sunnah give:
// no surah is set for each month and no dua is fixed for pregnancy. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Children are a gift Allah gives to whom He wills, when He wills. For the couple who wait, for the mother who carries, and for those around them: the duas of the prophets, what to say, and the ease the Shariʿa gives.',
        'الولد هبة يهبها الله لمن يشاء متى شاء. للزوجين المنتظرين، وللأم الحامل، ولمن حولهما: أدعية الأنبياء، وما يُقال، وما يسّرته الشريعة.',
        'L’enfant est un don qu’Allah accorde à qui Il veut, quand Il veut. Pour le couple qui attend, pour la mère qui porte, et pour ceux qui les entourent : les invocations des prophètes, ce qu’on dit, et les facilités de la Charia.'),
    sections: [
        {
            id: 'gift', icon: 'redeem', title: t('A gift from Allah', 'هبة من الله', 'Un don d’Allah'),
            blocks: [
                { verse: [42, 49, 50] },
                { p: t('A child is not earned by effort alone, and the lack of one is no sign of Allah’s anger. Some of the best of people waited long: Ibrahim and Sara were old when Ishaq was given (11:72), and Zakariyya’s hair was white when Yahya was announced (19:4). ʿAʾisha, the dearest of the Prophet’s wives to him, had no child.',
                    'الولد لا يُنال بالسعي وحده، وتأخّره ليس علامة سخط من الله. وقد انتظر خيار الناس طويلاً: بُشّر إبراهيم وسارة بإسحاق وهما شيخان (هود ٧٢)، وبُشّر زكريا بيحيى وقد اشتعل رأسه شيباً (مريم ٤). وعائشة، أحبّ أزواج النبي ﷺ إليه، لم تلد.',
                    'Un enfant ne s’obtient pas par l’effort seul, et son absence n’est pas un signe de colère divine. Les meilleurs ont attendu longtemps : Ibrahim et Sara étaient âgés quand Ishaq leur fut annoncé (11:72), et les cheveux de Zakariyya avaient blanchi quand Yahya lui fut annoncé (19:4). ʿAïcha, l’épouse la plus aimée du Prophète ﷺ, n’eut pas d’enfant.') }
            ]
        },
        {
            id: 'waiting', icon: 'hourglass_top', title: t('While you wait', 'في انتظار الحمل', 'En attendant'),
            blocks: [
                { h: t('The duas of the prophets', 'أدعية الأنبياء', 'Les invocations des prophètes') },
                { verse: [3, 38] },
                { verse: [21, 89, 90] },
                { verse: [37, 100, 101] },
                { verse: [25, 74] },
                { h: t('Seeking forgiveness', 'الاستغفار', 'Demander pardon') },
                { verse: [71, 10, 12] },
                { p: t('Nuh told his people that asking forgiveness brings rain, wealth and children. Many scholars advise those who wait to ask forgiveness often.',
                    'أخبر نوح قومه أن الاستغفار سبب للمطر والمال والبنين، ولذلك يوصي كثير من العلماء من تأخّر عنه الولد بالإكثار منه.',
                    'Nouh dit à son peuple que demander pardon amène la pluie, les biens et les enfants. Beaucoup de savants conseillent à ceux qui attendent de demander pardon souvent.') },
                { h: t('Take the means', 'الأخذ بالأسباب', 'Prendre les moyens') },
                H('“Allah has not sent down a disease without sending down a cure for it.”', '«مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً».', '« Allah n’a fait descendre aucune maladie sans faire descendre pour elle un remède. »',
                    t('Bukhari 5678', 'البخاري ٥٦٧٨', 'Boukhari 5678')),
                { list: [
                    t('Seeing a doctor and taking treatment is part of trusting Allah, not against it.', 'مراجعة الطبيب والتداوي من التوكل لا ينافيه.', 'Consulter un médecin et se soigner fait partie de la confiance en Allah, et ne la contredit pas.'),
                    t('Treatment between husband and wife is allowed; what brings in a third person’s egg, sperm or womb is forbidden by the councils of scholars, for it mixes lineage.', 'العلاج بين الزوجين جائز، وما أدخل بويضة غيرهما أو ماءه أو رحمه محرّم بقرار المجامع الفقهية لما فيه من اختلاط الأنساب.', 'Le traitement entre les époux est permis ; ce qui fait intervenir l’ovule, le sperme ou l’utérus d’un tiers est interdit par les conseils de savants, car il mêle les filiations.'),
                    t('Ask in the hours when duas are answered: the last third of the night, in prostration, between the adhan and the iqama.', 'تحرَّ أوقات الإجابة: الثلث الأخير من الليل، والسجود، وبين الأذان والإقامة.', 'Demandez aux heures où les invocations sont exaucées : le dernier tiers de la nuit, la prosternation, entre l’adhan et l’iqama.'),
                    t('Charity and kindness to parents are among the causes of good that Allah opens.', 'والصدقة وبرّ الوالدين من أسباب الخير التي يفتحها الله.', 'L’aumône et la bonté envers les parents font partie des causes de bien qu’Allah ouvre.')
                ] },
                { tip: t('Wait with the heart at rest: whatever Allah chooses is good for the believer, and the couple remain a family, with or without children.',
                    'انتظر وقلبك مطمئن: ما يختاره الله للمؤمن خير، والزوجان أسرة بولد أو بغير ولد.',
                    'Attendez le cœur apaisé : ce qu’Allah choisit est un bien pour le croyant, et le couple reste une famille, avec ou sans enfants.') },
                { links: [
                    { href: '/saat-al-ijaba/', icon: 'schedule', label: t('Hours of answer', 'ساعات الإجابة', 'Les heures d’exaucement') },
                    { href: '/sayyid-al-istighfar/', icon: 'volunteer_activism', label: t('The master of istighfar', 'سيد الاستغفار', 'Le maître de l’istighfar') }] }
            ]
        },
        {
            id: 'news', icon: 'celebration', title: t('The good news', 'البشرى', 'La bonne nouvelle'),
            blocks: [
                H('When something came to him that made him glad, or he was given good news, he ﷺ fell down in prostration, thanking Allah.', 'كان ﷺ إذا أتاه أمر يسرّه أو بُشّر به خرّ ساجداً شكراً لله.', 'Quand une chose qui le réjouissait lui arrivait, ou qu’on lui annonçait une bonne nouvelle, il ﷺ tombait en prosternation, remerciant Allah.',
                    t('Abu Dawud 2774 (Abu Bakra)', 'أبو داود ٢٧٧٤ (أبو بكرة)', 'Abou Daoud 2774 (Abou Bakra)')),
                { list: [
                    t('Say al-hamdu lillah, and you may make a prostration of thanks.', 'قل: الحمد لله، ولك أن تسجد سجدة الشكر.', 'Dites al-hamdou lillah, et vous pouvez faire une prosternation de remerciement.'),
                    t('Boy or girl, both are a gift: Allah blamed those whose faces darkened at the news of a girl (16:58–59).', 'ذكراً كان أو أنثى فكلاهما هبة، وقد ذمّ الله من اسودّ وجهه إذا بُشّر بالأنثى (النحل ٥٨–٥٩).', 'Garçon ou fille, les deux sont un don : Allah a blâmé ceux dont le visage s’assombrissait à l’annonce d’une fille (16:58–59).'),
                    t('Telling the news is up to the couple; some wait a few weeks, out of discretion and to spare the grief of a loss.', 'إعلان الخبر للزوجين، وبعضهم ينتظر أسابيع تحفّظاً، ورفقاً بالنفس إن وقع سقط.', 'Annoncer la nouvelle revient au couple ; certains attendent quelques semaines, par discrétion et pour s’épargner le chagrin d’une perte.')
                ] }
            ]
        },
        {
            id: 'carrying', icon: 'pregnant_woman', title: t('The months of carrying', 'أشهر الحمل', 'Les mois de grossesse'),
            blocks: [
                { h: t('The couple’s dua', 'دعاء الزوجين', 'L’invocation du couple') },
                { verse: [7, 189] },
                { p: t('When the pregnancy grew heavy, the couple turned to Allah together: “If You give us a sound child, we will surely be among the thankful.” Ask for a child who is healthy in body and righteous in faith.',
                    'لمّا أثقل الحمل دعا الزوجان ربّهما معاً: ﴿لَئِنْ آتَيْتَنَا صَالِحًا لَنَكُونَنَّ مِنَ الشَّاكِرِينَ﴾. فاسأل الله ولداً سليم البدن صالح الدين.',
                    'Quand la grossesse devint lourde, le couple se tourna ensemble vers Allah : « Si Tu nous donnes un enfant sain, nous serons certes parmi les reconnaissants. » Demandez un enfant sain de corps et pieux.') },
                { verse: [3, 35] },
                { p: t('The wife of ʿImran gave the child in her womb to Allah before it was born. Intend, from now, to raise your child for Allah.',
                    'نذرت امرأة عمران ما في بطنها لله قبل أن يولد، فانوِ من الآن أن تربّي ولدك لله.',
                    'La femme de ʿImran voua à Allah l’enfant qu’elle portait avant sa naissance. Ayez dès maintenant l’intention d’élever votre enfant pour Allah.') },
                { verse: [46, 15] },
                { h: t('The creation in the womb', 'الخلق في الرحم', 'La création dans le ventre') },
                { verse: [23, 12, 14] },
                H('“Each of you is gathered in his mother’s womb for forty days… then an angel is sent, and he is told to write four things: his deeds, his provision, his term, and whether wretched or happy; then the soul is breathed into him.”',
                    '«إِنَّ أَحَدَكُمْ يُجْمَعُ خَلْقُهُ فِي بَطْنِ أُمِّهِ أَرْبَعِينَ يَوْمًا… ثُمَّ يَبْعَثُ اللَّهُ مَلَكًا، فَيُؤْمَرُ بِأَرْبَعِ كَلِمَاتٍ، وَيُقَالُ لَهُ: اكْتُبْ عَمَلَهُ وَرِزْقَهُ وَأَجَلَهُ وَشَقِيٌّ أَوْ سَعِيدٌ، ثُمَّ يُنْفَخُ فِيهِ الرُّوحُ».',
                    '« Chacun de vous est formé dans le ventre de sa mère pendant quarante jours… puis Allah envoie un ange, à qui l’on ordonne d’écrire quatre choses : ses œuvres, sa subsistance, son terme, et s’il sera malheureux ou heureux ; puis l’âme lui est insufflée. »',
                    t('Bukhari 3208 (Ibn Masʿud)', 'البخاري ٣٢٠٨ (ابن مسعود)', 'Boukhari 3208 (Ibn Masʿoud)')),
                { verse: [13, 8] },
                { h: t('Prayer and fasting made easy', 'الصلاة والصيام بيسر', 'La prière et le jeûne facilités') },
                H('“Pray standing; if you cannot, then sitting; if you cannot, then on your side.”', '«صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا، فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ».', '« Prie debout ; si tu ne peux pas, assis ; si tu ne peux pas, sur le côté. »',
                    t('Bukhari 1117 (ʿImran ibn Husayn)', 'البخاري ١١١٧ (عمران بن حصين)', 'Boukhari 1117 (ʿImran ibn Housayn)')),
                H('“Allah has lifted from the traveller half the prayer, and from the traveller, the pregnant and the nursing woman the fast.”', '«إِنَّ اللَّهَ وَضَعَ عَنِ الْمُسَافِرِ شَطْرَ الصَّلَاةِ، وَعَنِ الْمُسَافِرِ وَالْحَامِلِ وَالْمُرْضِعِ الصَّوْمَ».', '« Allah a dispensé le voyageur de la moitié de la prière, et le voyageur, la femme enceinte et celle qui allaite du jeûne. »',
                    t('Ibn Majah 1667, Tirmidhi 715 (Anas ibn Malik al-Kaʿbi)', 'ابن ماجه ١٦٦٧، الترمذي ٧١٥ (أنس بن مالك الكعبي)', 'Ibn Maja 1667, Tirmidhi 715 (Anas ibn Malik al-Kaʿbi)')),
                { list: [
                    t('Prayer is never dropped during pregnancy: pray as you can, sitting or lying if you must. Bleeding during pregnancy is usually not menses, so she prays (the view of most scholars).', 'لا تسقط الصلاة في الحمل: صلّي كما تستطيعين، جالسة أو مضطجعة عند الحاجة. والدم في الحمل في الغالب ليس حيضاً فتصلي (قول أكثر العلماء).', 'La prière ne tombe jamais pendant la grossesse : priez comme vous pouvez, assise ou allongée s’il le faut. Le sang pendant la grossesse n’est généralement pas des règles, elle prie donc (avis de la majorité).'),
                    t('If fasting harms you or the baby, break the fast and make the days up later. Whether fidya is also due differs between the schools.', 'إن أضرّ الصيام بك أو بالجنين فأفطري واقضي بعد ذلك، واختلفت المذاهب في وجوب الفدية مع القضاء.', 'Si le jeûne vous nuit ou nuit au bébé, rompez-le et rattrapez les jours plus tard. Que la fidya soit due en plus diffère selon les écoles.'),
                    t('Combining two prayers on a day of real hardship is allowed by many scholars.', 'ويجيز كثير من العلماء الجمع بين الصلاتين عند المشقة الشديدة.', 'Beaucoup de savants permettent de combiner deux prières un jour de vraie difficulté.')
                ] },
                { links: [
                    { href: '/hasibat-al-fidya/', icon: 'calculate', label: t('Fidya calculator', 'حاسبة الفدية', 'Calculateur de fidya') },
                    { href: '/al-hayd-wan-nifas/', icon: 'water_drop', label: t('Menses and nifas', 'الحيض والنفاس', 'Règles et nifas') }] },
                { h: t('Every hardship counts', 'كل تعب مأجور', 'Chaque peine compte') },
                H('“No fatigue, illness, worry, grief, harm or distress befalls a Muslim, not even a thorn that pricks him, without Allah wiping out some of his sins by it.”', '«مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حُزْنٍ وَلَا أَذًى وَلَا غَمٍّ، حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ».', '« Aucune fatigue, maladie, inquiétude, tristesse, mal ni angoisse n’atteint le musulman, pas même une épine qui le pique, sans qu’Allah n’efface par cela une partie de ses péchés. »',
                    t('Bukhari 5641', 'البخاري ٥٦٤١', 'Boukhari 5641')),
                { verse: [31, 14] },
                { tip: t('No surah is set for each month of pregnancy, and no dua is fixed for it. Read the Quran you love, say the morning and evening adhkar, and ask Allah in your own words, in any language.',
                    'لم يثبت تخصيص سورة لكل شهر من أشهر الحمل، ولا دعاء معيّن للحامل. اقرئي ما تحبين من القرآن، وحافظي على أذكار الصباح والمساء، وادعي الله بكلماتك وبأي لغة.',
                    'Aucune sourate n’est fixée pour chaque mois de grossesse, et aucune invocation ne lui est propre. Lisez le Coran que vous aimez, dites les adhkar du matin et du soir, et demandez à Allah avec vos mots, en toute langue.') }
            ]
        },
        {
            id: 'say', icon: 'record_voice_over', title: t('What to say', 'ماذا تقول', 'Que dire'),
            blocks: [
                { h: t('To yourself', 'لنفسك', 'Pour soi') },
                { cards: [
                    { icon: 'favorite', title: t('For a righteous child', 'لولد صالح', 'Pour un enfant pieux'), text: t('﴿رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً إِنَّكَ سَمِيعُ الدُّعَاءِ﴾ (3:38)', '﴿رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً إِنَّكَ سَمِيعُ الدُّعَاءِ﴾ (آل عمران ٣٨)', '﴿رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً إِنَّكَ سَمِيعُ الدُّعَاءِ﴾ (3:38)') },
                    { icon: 'shield', title: t('Protection for the child', 'تحصين الولد', 'Protection de l’enfant'), text: t('﴿وَإِنِّي أُعِيذُهَا بِكَ وَذُرِّيَّتَهَا مِنَ الشَّيْطَانِ الرَّجِيمِ﴾ (3:36)', '﴿وَإِنِّي أُعِيذُهَا بِكَ وَذُرِّيَّتَهَا مِنَ الشَّيْطَانِ الرَّجِيمِ﴾ (آل عمران ٣٦)', '﴿وَإِنِّي أُعِيذُهَا بِكَ وَذُرِّيَّتَهَا مِنَ الشَّيْطَانِ الرَّجِيمِ﴾ (3:36)') },
                    { icon: 'self_improvement', title: t('Righteous in prayer', 'مقيم الصلاة', 'Assidu à la prière'), text: t('﴿رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ﴾ (14:40)', '﴿رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ﴾ (إبراهيم ٤٠)', '﴿رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ﴾ (14:40)') },
                    { icon: 'spa', title: t('In worry or pain', 'في القلق والألم', 'Dans l’inquiétude ou la douleur'), text: t('“O Allah, Your mercy I hope for, so do not leave me to myself for the blink of an eye, and set right all my affairs; there is no god but You.” (Abu Dawud 5090)', '«اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ» (أبو داود ٥٠٩٠)', '« Ô Allah, c’est Ta miséricorde que j’espère ; ne me laisse pas à moi-même le temps d’un clin d’œil, et arrange toutes mes affaires ; il n’y a de dieu que Toi. » (Abou Daoud 5090)') }
                ] },
                { h: t('To a couple who wait', 'لزوجين ينتظران', 'À un couple qui attend') },
                { list: [
                    t('Pray for them, in their presence or their absence: “May Allah give you righteous offspring and make it easy for you.”', 'ادعُ لهما في حضورهما وغيبتهما: «رزقكما الله الذرية الصالحة ويسّر لكما».', 'Priez pour eux, en leur présence ou en leur absence : « Qu’Allah vous accorde une descendance pieuse et vous facilite. »'),
                    t('Do not ask “When will you have a child?” or “Who is the cause?”: the question hurts, and the answer is with Allah.', 'لا تسأل: «متى تُنجبان؟» ولا «ممّن السبب؟»، فالسؤال يؤلم، والجواب عند الله.', 'Ne demandez pas « Quand aurez-vous un enfant ? » ni « Qui en est la cause ? » : la question blesse, et la réponse est chez Allah.'),
                    t('Do not push remedies or blame on them; listen, and remind gently of Allah’s wisdom.', 'لا تُلحّ عليهما بالوصفات ولا باللوم، بل أنصت، وذكّر برفق بحكمة الله.', 'N’insistez pas avec des remèdes ou des reproches ; écoutez, et rappelez doucement la sagesse d’Allah.')
                ] },
                { h: t('To an expectant mother', 'للحامل', 'À une future maman') },
                { list: [
                    t('“May Allah make it easy for you, complete it in goodness, and give you a sound and righteous child.”', '«يسّر الله لكِ، وأتمّ لكِ بخير، ورزقكِ ولداً سليماً صالحاً».', '« Qu’Allah vous facilite, mène cela à bien, et vous accorde un enfant sain et pieux. »'),
                    t('Help her with the house and the heavy things, and spare her what tires her.', 'أعِنها في البيت وحمل الثقيل، وجنّبها ما يتعبها.', 'Aidez-la dans la maison et pour les choses lourdes, et épargnez-lui ce qui la fatigue.'),
                    t('No remarks on her body, and no guessing boy or girl by signs: it is in the knowledge of Allah (31:34).', 'لا تعليق على جسدها، ولا تخمين للذكر والأنثى بالعلامات، فعلم ذلك عند الله (لقمان ٣٤).', 'Pas de remarques sur son corps, ni de prédiction du sexe par des signes : c’est dans la science d’Allah (31:34).')
                ] },
                { h: t('When the child is born', 'عند الولادة', 'À la naissance') },
                { p: t('To the parents one may say, as the salaf did: “May Allah bless you in what He has given you; may you thank the Giver, and may the child reach maturity and be dutiful to you.” And the reply: “May Allah bless you and give you the same.”',
                    'ويُقال للوالدين كما قال السلف: «بارك الله لك في الموهوب لك، وشكرت الواهب، وبلغ أشدّه، ورُزقت برّه». ويردّ: «بارك الله لك، ورزقك مثله».',
                    'Aux parents on peut dire, comme les salaf : « Qu’Allah te bénisse dans ce qu’Il t’a donné ; puisses-tu remercier le Donateur, que l’enfant atteigne la maturité et soit bon envers toi. » Et l’on répond : « Qu’Allah te bénisse et t’accorde la même chose. »') }
            ]
        },
        {
            id: 'birth', icon: 'spa', title: t('The birth', 'الولادة', 'L’accouchement'),
            blocks: [
                { verse: [19, 23, 26] },
                { p: t('Maryam was alone, in pain, by a palm trunk, and Allah comforted her: water beneath her, fresh dates to eat. Many mothers take dates near the birth, following her.',
                    'كانت مريم وحدها تتألم عند جذع النخلة فواساها الله: ماء تحتها ورطب جنيّ تأكله. ولذلك تأكل كثير من الأمهات التمر قرب الولادة اقتداء بها.',
                    'Maryam était seule, dans la douleur, près d’un tronc de palmier, et Allah la consola : de l’eau sous elle, des dattes fraîches à manger. Beaucoup de mères prennent des dattes près de l’accouchement, à son exemple.') },
                H('In distress he ﷺ would say: “There is no god but Allah, the Mighty, the Forbearing. There is no god but Allah, Lord of the mighty Throne. There is no god but Allah, Lord of the heavens, Lord of the earth and Lord of the noble Throne.”',
                    'كان ﷺ يقول عند الكرب: «لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ».',
                    'Dans la détresse il ﷺ disait : « Il n’y a de dieu qu’Allah, l’Immense, le Longanime. Il n’y a de dieu qu’Allah, Seigneur du Trône immense. Il n’y a de dieu qu’Allah, Seigneur des cieux, Seigneur de la terre et Seigneur du noble Trône. »',
                    t('Bukhari 6346 (Ibn ʿAbbas)', 'البخاري ٦٣٤٦ (ابن عباس)', 'Boukhari 6346 (Ibn ʿAbbas)')),
                H('“Martyrdom is seven, besides being killed in the path of Allah…” and among them: “the woman who dies with a child in her womb is a martyr.”', '«الشَّهَادَةُ سَبْعٌ سِوَى الْقَتْلِ فِي سَبِيلِ اللَّهِ…» وذكر منها: «وَالْمَرْأَةُ تَمُوتُ بِجُمْعٍ شَهِيدٌ».', '« Le martyre est de sept sortes, en dehors de la mort dans le sentier d’Allah… » et parmi elles : « la femme qui meurt avec un enfant en son sein est martyre. »',
                    t('Abu Dawud 3111 (Jabir ibn ʿAtik)', 'أبو داود ٣١١١ (جابر بن عتيك)', 'Abou Daoud 3111 (Jabir ibn ʿAtik)')),
                { list: [
                    t('Make dua in the pains: it is a time of need, and the duʿa of one in distress is close to answer (27:62).', 'ادعي في الطلق، فهو وقت اضطرار، ودعوة المضطر قريبة الإجابة (النمل ٦٢).', 'Invoquez pendant les contractions : c’est un moment de besoin, et l’invocation de celui qui est dans la détresse est proche de l’exaucement (27:62).'),
                    t('Choose, where you can, women caregivers, and keep your ʿawra covered as far as the care allows.', 'اختاري ما استطعتِ طبيبة أو قابلة، واستري العورة ما أمكن مع العلاج.', 'Choisissez, si possible, des soignantes, et gardez votre ʿawra couverte autant que les soins le permettent.'),
                    t('After the birth, the bleeding is nifas: no prayer or fasting until it stops, up to forty days.', 'والدم بعد الولادة نفاس: لا صلاة ولا صيام حتى ينقطع، إلى أربعين يوماً.', 'Après l’accouchement, le sang est le nifas : ni prière ni jeûne jusqu’à ce qu’il cesse, jusqu’à quarante jours.')
                ] },
                { links: [
                    { href: '/al-mawlud/', icon: 'child_friendly', label: t('The newborn', 'المولود', 'Le nouveau-né') },
                    { href: '/asma-al-mawalid/', icon: 'badge', label: t('Baby names', 'أسماء المواليد', 'Prénoms') },
                    { href: '/al-hayd-wan-nifas/', icon: 'water_drop', label: t('Menses and nifas', 'الحيض والنفاس', 'Règles et nifas') }] }
            ]
        },
        {
            id: 'loss', icon: 'local_florist', kids: false, title: t('If the pregnancy is lost', 'إن سقط الحمل', 'Si la grossesse est perdue'),
            blocks: [
                { p: t('A miscarriage is the decree of Allah, not the mother’s fault. Grief and tears are not against patience: the Prophet ﷺ wept for his son Ibrahim and said, “The eye weeps and the heart grieves, and we say only what pleases our Lord.” (Bukhari 1303)',
                    'السقط قدر من الله وليس ذنب الأم. والحزن والدمع لا ينافيان الصبر، فقد بكى النبي ﷺ على ابنه إبراهيم وقال: «إِنَّ الْعَيْنَ تَدْمَعُ، وَالْقَلْبَ يَحْزَنُ، وَلَا نَقُولُ إِلَّا مَا يَرْضَى رَبُّنَا» (البخاري ١٣٠٣).',
                    'Une fausse couche est le décret d’Allah, non la faute de la mère. Le chagrin et les larmes ne contredisent pas la patience : le Prophète ﷺ pleura son fils Ibrahim et dit : « L’œil pleure et le cœur s’attriste, et nous ne disons que ce qui agrée notre Seigneur. » (Boukhari 1303)') },
                { verse: [2, 155, 157] },
                H('“No woman among you loses three of her children without their being a screen for her from the Fire.” A woman asked: “And two?” He said: “And two.”', '«مَا مِنْكُنَّ امْرَأَةٌ تُقَدِّمُ ثَلَاثَةً مِنْ وَلَدِهَا إِلَّا كَانَ لَهَا حِجَابًا مِنَ النَّارِ». فقالت امرأة: واثنين؟ فقال: «وَاثْنَيْنِ».', '« Aucune femme parmi vous ne perd trois de ses enfants sans qu’ils soient pour elle un écran contre le Feu. » Une femme demanda : « Et deux ? » Il dit : « Et deux. »',
                    t('Bukhari 101 (Abu Saʿid)', 'البخاري ١٠١ (أبو سعيد)', 'Boukhari 101 (Abou Saʿid)')),
                H('“…and the miscarried child is prayed over, and forgiveness and mercy are asked for its parents.”', '«…وَالسِّقْطُ يُصَلَّى عَلَيْهِ، وَيُدْعَى لِوَالِدَيْهِ بِالْمَغْفِرَةِ وَالرَّحْمَةِ».', '« …et l’on prie sur l’enfant mort-né, et l’on demande pardon et miséricorde pour ses parents. »',
                    t('Abu Dawud 3180 (al-Mughira)', 'أبو داود ٣١٨٠ (المغيرة)', 'Abou Daoud 3180 (al-Moughira)')),
                { qa: [
                    { q: t('Is the bleeding nifas?', 'هل الدم نفاس؟', 'Le sang est-il du nifas ?'), a: t('If the fetus had begun to show human form (usually from about the 81st day), the bleeding is nifas; before that, most scholars count it as ordinary bleeding, and she prays and fasts.', 'إن كان قد تبيّن فيه خلق الإنسان (غالباً من نحو اليوم الحادي والثمانين) فالدم نفاس، وقبل ذلك يعدّه أكثر العلماء دم فساد فتصلي وتصوم.', 'Si le fœtus avait commencé à prendre forme humaine (généralement vers le 81ᵉ jour), le sang est du nifas ; avant, la plupart des savants le comptent comme un saignement ordinaire, et elle prie et jeûne.') },
                    { q: t('Is the child washed, prayed over and named?', 'هل يُغسّل ويُصلّى عليه ويُسمّى؟', 'L’enfant est-il lavé, prié et nommé ?'), a: t('After four months, when the soul has been breathed in, the child is washed, shrouded, prayed over, buried and named (the view of Ahmad and others). Before that, it is buried without the prayer.', 'إذا تمّ له أربعة أشهر ونُفخت فيه الروح غُسّل وكُفّن وصُلّي عليه ودُفن وسُمّي (قول أحمد وغيره). وقبل ذلك يُدفن بلا صلاة.', 'Après quatre mois, quand l’âme a été insufflée, l’enfant est lavé, enveloppé d’un linceul, prié, enterré et nommé (avis d’Ahmad et d’autres). Avant, il est enterré sans prière.') },
                    { q: t('What do I say to a mother who lost her baby?', 'ماذا أقول لأمّ فقدت جنينها؟', 'Que dire à une mère qui a perdu son bébé ?'), a: t('“To Allah belongs what He took and what He gave, and everything has its term with Him; be patient and hope for the reward” (Bukhari 1284). Then be present: a meal, help at home, and few words.', '«إِنَّ لِلَّهِ مَا أَخَذَ، وَلَهُ مَا أَعْطَى، وَكُلٌّ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ» (البخاري ١٢٨٤). ثم كن قريباً: طعام، وعون في البيت، وكلام قليل.', '« À Allah appartient ce qu’Il a pris et ce qu’Il a donné, et toute chose a auprès de Lui un terme fixé ; sois patiente et espère la récompense » (Boukhari 1284). Puis soyez présent : un repas, de l’aide à la maison, et peu de mots.') }
                ] },
                { links: [
                    { href: '/al-ibtila/', icon: 'healing', label: t('Trials', 'الابتلاء', 'L’épreuve') },
                    { href: '/as-sabr-war-rida/', icon: 'self_improvement', label: t('Patience', 'الصبر والرضا', 'La patience') }] }
            ]
        }
    ]
};

makeGuideApp('haml', DOC, { ar: 'الحمل', en: 'Pregnancy', fr: 'La grossesse' }, { saveProgress });
