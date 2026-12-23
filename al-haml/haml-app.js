import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './haml-calc.js';
import './haml-share.js';
import './haml-after.js';

// Pregnancy: hoping for a child (the duas of the prophets, istighfar, patience), the news, the months of
// carrying (the couple's dua, the creation in the womb, prayer and fasting made easy), the birth, what to say to
// those waiting or expecting, and comfort in a miscarriage. Only what the Quran and authentic Sunnah give:
// no surah is set for each month and no dua is fixed for pregnancy. <haml-calc> counts the weeks (haml-calc.js), <haml-duas> and <haml-news>
// show the duas one at a time and share the news as an image (haml-share.js), <haml-after> counts the days after the birth
// (haml-after.js, also on the newborn page). Hadith numbers checked in /api/hadith.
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
                { h: t('If the wait is long', 'إذا طال الانتظار', 'Si l’attente dure') },
                { list: [
                    t('Neither spouse is to blame: Allah “makes barren whom He wills” (42:50), and the wisdom is His. Keep the marriage gentle; children are not its only purpose (30:21).', 'لا لوم على أحد الزوجين: فالله ﴿يَجْعَلُ مَنْ يَشَاءُ عَقِيمًا﴾ (الشورى ٥٠) وله الحكمة. وأبقِ الزواج رحيمًا، فليس الولد غايته الوحيدة (الروم ٢١).', 'Aucun des époux n’est à blâmer : Allah « rend stérile qui Il veut » (42:50), et la sagesse est Sienne. Gardez le mariage doux ; les enfants ne sont pas son seul but (30:21).'),
                    t('Adoption that changes the child’s name and lineage is forbidden: “Call them by their fathers” (33:4–5). Kafala, raising an orphan or a child without family under his own name, is among the best deeds.', 'التبنّي الذي يغيّر اسم الولد ونسبه محرّم: ﴿ادْعُوهُمْ لِآبَائِهِمْ﴾ (الأحزاب ٤–٥). أما الكفالة، أن تربّي يتيمًا أو طفلًا بلا أهل باسمه، فمن أفضل الأعمال.', 'L’adoption qui change le nom et la filiation de l’enfant est interdite : « Appelez-les du nom de leurs pères » (33:4–5). La kafala, élever un orphelin ou un enfant sans famille sous son propre nom, fait partie des meilleures œuvres.'),
                    t('A child taken in under two years old who is nursed by the wife (or her sister) five times becomes her milk child, and the family are mahram to him.', 'والطفل المكفول دون الحولين إذا أرضعته الزوجة (أو أختها) خمس رضعات صار ابنها من الرضاعة، وصار أهلها محارم له.', 'Un enfant recueilli avant deux ans et allaité cinq fois par l’épouse (ou sa sœur) devient son enfant de lait, et la famille lui est mahram.')
                ] },
                H('“I and the one who looks after an orphan will be in Paradise like this,” and he pointed with his index and middle fingers, slightly apart.', '«أَنَا وَكَافِلُ الْيَتِيمِ فِي الْجَنَّةِ هَكَذَا» وأشار بالسبابة والوسطى، وفرّج بينهما شيئًا.', '« Moi et celui qui prend en charge un orphelin serons au Paradis comme ceci », et il montra l’index et le majeur, un peu écartés.',
                    t('Bukhari 5304 (Sahl ibn Saʿd)', 'البخاري ٥٣٠٤ (سهل بن سعد)', 'Boukhari 5304 (Sahl ibn Saʿd)')),
                { tip: t('Wait with the heart at rest: whatever Allah chooses is good for the believer, and the couple remain a family, with or without children.',
                    'انتظر وقلبك مطمئن: ما يختاره الله للمؤمن خير، والزوجان أسرة بولد أو بغير ولد.',
                    'Attendez le cœur apaisé : ce qu’Allah choisit est un bien pour le croyant, et le couple reste une famille, avec ou sans enfants.') },
                { links: [
                    { href: '/saat-al-ijaba/', icon: 'schedule', label: t('Hours of answer', 'ساعات الإجابة', 'Les heures d’exaucement') },
                    { href: '/sayyid-al-istighfar/', icon: 'volunteer_activism', label: t('The master of istighfar', 'سيد الاستغفار', 'Le maître de l’istighfar') },
                    { href: '/kafalat-al-yatim/', icon: 'volunteer_activism', label: t('Orphans and kafala', 'كفالة اليتيم', 'Les orphelins et la kafala') },
                    { href: '/ar-radaa/', icon: 'child_care', label: t('Nursing', 'الرضاعة', 'L’allaitement') }] }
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
                ] },
                { html: html`<haml-news></haml-news>` }
            ]
        },
        {
            id: 'weeks', icon: 'calculate', kids: false, title: t('Your weeks', 'أسابيع حملك', 'Vos semaines'),
            blocks: [{ html: html`<haml-calc></haml-calc>` }]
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
            id: 'body', icon: 'psychology', title: t('Body and heart', 'الجسد والقلب', 'Le corps et le cœur'),
            blocks: [
                { h: t('Her body is a trust', 'جسدها أمانة', 'Son corps est un dépôt') },
                H('“No harm and no harming.”', '«لَا ضَرَرَ وَلَا ضِرَارَ».', '« Ni dommage, ni nuisance. »',
                    t('Ibn Majah 2341, hasan by its chains (al-Nawawi’s Forty, 32)', 'ابن ماجه ٢٣٤١، حسن بطرقه (الأربعون النووية ٣٢)', 'Ibn Maja 2341, hasan par ses voies (les Quarante d’an-Nawawi, 32)')),
                { list: [
                    t('Eat well and drink enough: dates and water fed Maryam at the birth (19:25–26).', 'أحسني الطعام واشربي ما يكفي: التمر والماء كانا طعام مريم عند الولادة (مريم ٢٥–٢٦).', 'Mangez bien et buvez assez : les dattes et l’eau nourrirent Maryam à l’accouchement (19:25–26).'),
                    t('Follow the doctor’s visits and advice, and rest when tired: keeping the child safe is part of the trust.', 'تابعي مواعيد الطبيب وتوجيهاته، واستريحي عند التعب: فحفظ الجنين من الأمانة.', 'Suivez les visites et les conseils du médecin, et reposez-vous quand vous êtes fatiguée : protéger l’enfant fait partie du dépôt.'),
                    t('Keep away from smoke and from medicines not prescribed: harming the child in the womb is forbidden.', 'ابتعدي عن الدخان والأدوية بلا وصفة، فالإضرار بالجنين محرّم.', 'Éloignez-vous de la fumée et des médicaments non prescrits : nuire à l’enfant dans le ventre est interdit.')
                ] },
                { h: t('A calm heart', 'قلب مطمئن', 'Un cœur apaisé') },
                { verse: [28, 7] },
                { p: t('Allah told the mother of Musa: “Do not fear and do not grieve.” She put her child in the river, and He returned him to her. The child you carry is in the same hands.',
                    'قال الله لأم موسى: ﴿وَلَا تَخَافِي وَلَا تَحْزَنِي﴾، فألقت رضيعها في اليمّ فردّه إليها. والولد الذي تحملينه في اليد نفسها.',
                    'Allah dit à la mère de Moussa : « Ne crains pas et ne t’attriste pas. » Elle mit son enfant dans le fleuve, et Il le lui rendit. L’enfant que vous portez est entre les mêmes mains.') },
                { verse: [13, 28] },
                H('Every night, when he went to bed, he ﷺ joined his palms, blew into them and read “Say: He is Allah, One”, “Say: I seek refuge in the Lord of daybreak” and “Say: I seek refuge in the Lord of mankind”, then wiped over his body as far as he could, three times.',
                    'كان ﷺ إذا أوى إلى فراشه كل ليلة جمع كفّيه ثم نفث فيهما فقرأ: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾ و﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ﴾ و﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ﴾، ثم يمسح بهما ما استطاع من جسده، ثلاث مرات.',
                    'Chaque nuit, en se couchant, il ﷺ joignait ses paumes, soufflait dedans et lisait « Dis : Il est Allah, Unique », « Dis : Je cherche refuge auprès du Seigneur de l’aube » et « Dis : Je cherche refuge auprès du Seigneur des hommes », puis s’en essuyait le corps autant qu’il pouvait, trois fois.',
                    t('Bukhari 5017 (ʿAʾisha)', 'البخاري ٥٠١٧ (عائشة)', 'Boukhari 5017 (ʿAïcha)')),
                H('“Whoever stops at a place and says: I seek refuge in the perfect words of Allah from the evil of what He created, nothing will harm him until he leaves.”', '«مَنْ نَزَلَ مَنْزِلًا ثُمَّ قَالَ: أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ، لَمْ يَضُرَّهُ شَيْءٌ حَتَّى يَرْتَحِلَ مِنْ مَنْزِلِهِ ذَلِكَ».', '« Celui qui fait halte en un lieu et dit : Je cherche refuge dans les paroles parfaites d’Allah contre le mal de ce qu’Il a créé, rien ne lui nuira jusqu’à ce qu’il reparte. »',
                    t('Muslim 2708 (Khawla bint Hakim)', 'مسلم ٢٧٠٨ (خولة بنت حكيم)', 'Mouslim 2708 (Khawla bint Hakim)')),
                { tip: t('No amulet, thread or charm protects the child, and no one can tell boy or girl by the shape of the belly or the cravings. Protection is the dhikr and the duʿa; the rest is with Allah.',
                    'لا تميمة ولا خيط ولا حرز يحفظ الجنين، ولا يُعرف الذكر من الأنثى بشكل البطن ولا بالوحم. الحفظ بالذكر والدعاء، والباقي عند الله.',
                    'Aucune amulette, aucun fil ni talisman ne protège l’enfant, et nul ne devine garçon ou fille à la forme du ventre ou aux envies. La protection, ce sont le dhikr et l’invocation ; le reste est chez Allah.'), icon: 'shield' },
                { links: [
                    { href: '/adhkar-as-sabah-wal-masa/', icon: 'wb_twilight', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Adhkar du matin et du soir') },
                    { href: '/ar-ruqya-ash-shariyya/', icon: 'shield', label: t('Ruqya', 'الرقية الشرعية', 'La roqya') },
                    { href: '/rafiq-an-nawm/', icon: 'bedtime', label: t('Before sleep', 'رفيق النوم', 'Avant de dormir') }] }
            ]
        },
        {
            id: 'say', icon: 'record_voice_over', title: t('What to say', 'ماذا تقول', 'Que dire'),
            blocks: [
                { h: t('To yourself', 'لنفسك', 'Pour soi') },
                { html: html`<haml-duas></haml-duas>` },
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
                { h: t('Better left unsaid', 'ما يحسن تركه', 'Ce qu’il vaut mieux taire') },
                { list: [
                    t('“Are you sure it isn’t twins?”, “You’ve got so big”: remarks on her body.', '«متأكدة أنهما ليسا توأمين؟»، «كبرتِ كثيرًا»: التعليق على جسدها.', '« Tu es sûre que ce ne sont pas des jumeaux ? », « Tu as tellement grossi » : les remarques sur son corps.'),
                    t('“I hope it’s a boy this time”: every child is a gift (42:49).', '«إن شاء الله ولد هذه المرة»: كل ولد هبة (الشورى ٤٩).', '« J’espère que ce sera un garçon cette fois » : chaque enfant est un don (42:49).'),
                    t('Stories of hard births and things that went wrong: they bring fear, not help.', 'قصص الولادات العسيرة وما ساء فيها: تجلب الخوف لا العون.', 'Les récits d’accouchements difficiles et de complications : ils apportent la peur, pas l’aide.'),
                    t('“Is it planned?”, “Again?”, “Already?”: the number and timing of children is the couple’s affair.', '«هل كان مقصودًا؟»، «مرة أخرى؟»، «بهذه السرعة؟»: عدد الأولاد وتوقيتهم شأن الزوجين.', '« C’était prévu ? », « Encore ? », « Déjà ? » : le nombre et le moment des enfants regardent le couple.'),
                    t('Old wives’ advice against the doctor’s, and superstitions about what she eats or sees.', 'نصائح شائعة تخالف الطبيب، وخرافات عمّا تأكله أو تراه.', 'Les conseils de grand-mère contre ceux du médecin, et les superstitions sur ce qu’elle mange ou voit.')
                ] },
                { h: t('When the child is born', 'عند الولادة', 'À la naissance') },
                { p: t('To the parents one may say, as the salaf did: “May Allah bless you in what He has given you; may you thank the Giver, and may the child reach maturity and be dutiful to you.” And the reply: “May Allah bless you and give you the same.”',
                    'ويُقال للوالدين كما قال السلف: «بارك الله لك في الموهوب لك، وشكرت الواهب، وبلغ أشدّه، ورُزقت برّه». ويردّ: «بارك الله لك، ورزقك مثله».',
                    'Aux parents on peut dire, comme les salaf : « Qu’Allah te bénisse dans ce qu’Il t’a donné ; puisses-tu remercier le Donateur, que l’enfant atteigne la maturité et soit bon envers toi. » Et l’on répond : « Qu’Allah te bénisse et t’accorde la même chose. »') }
            ]
        },
        {
            id: 'husband', icon: 'family_restroom', title: t('The husband’s part', 'دور الزوج', 'Le rôle du mari'),
            blocks: [
                H('“The best of you is the best to his family, and I am the best of you to my family.”', '«خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي».', '« Le meilleur d’entre vous est le meilleur envers sa famille, et je suis le meilleur d’entre vous envers ma famille. »',
                    t('Tirmidhi 3895 (ʿAʾisha)', 'الترمذي ٣٨٩٥ (عائشة)', 'Tirmidhi 3895 (ʿAïcha)')),
                H('ʿAʾisha was asked what the Prophet ﷺ did at home. She said: “He was in the service of his family, and when the time of prayer came he went out to the prayer.”', 'سُئلت عائشة: ما كان النبي ﷺ يصنع في بيته؟ قالت: «كَانَ يَكُونُ فِي مِهْنَةِ أَهْلِهِ، فَإِذَا حَضَرَتِ الصَّلَاةُ خَرَجَ إِلَى الصَّلَاةِ».', 'On demanda à ʿAïcha ce que faisait le Prophète ﷺ chez lui. Elle dit : « Il était au service de sa famille, et quand venait l’heure de la prière il sortait pour la prière. »',
                    t('Bukhari 676', 'البخاري ٦٧٦', 'Boukhari 676')),
                { list: [
                    t('Take on the heavy work of the house, and let her rest without asking.', 'تولَّ الأعمال الثقيلة في البيت، ودعها تستريح دون أن تطلب.', 'Prenez en charge les gros travaux de la maison, et laissez-la se reposer sans qu’elle ait à demander.'),
                    t('Provide for what the pregnancy needs: food, care and the doctor are part of the upkeep Allah placed on you (65:6–7).', 'أنفق على ما يحتاجه الحمل من طعام وعلاج وطبيب، فهو من النفقة التي أوجبها الله عليك (الطلاق ٦–٧).', 'Pourvoyez à ce dont la grossesse a besoin : nourriture, soins et médecin font partie de l’entretien qu’Allah vous a confié (65:6–7).'),
                    t('Be patient with tiredness and changes of mood: they come with carrying a child, “weakness upon weakness” (31:14).', 'اصبر على التعب وتقلّب المزاج، فهما من الحمل ﴿وَهْنًا عَلَى وَهْنٍ﴾ (لقمان ١٤).', 'Soyez patient avec la fatigue et les sautes d’humeur : elles viennent avec la grossesse, « faiblesse sur faiblesse » (31:14).'),
                    t('Go with her to the appointments when you can, and pray for her and the child together.', 'رافقها إلى مواعيد الطبيب إن استطعت، وادعُ لها وللولد معها.', 'Accompagnez-la aux rendez-vous quand vous le pouvez, et priez avec elle pour elle et pour l’enfant.'),
                    t('Shield her from family pressure, comparisons and hurtful questions.', 'احمها من ضغط الأهل والمقارنات والأسئلة الجارحة.', 'Protégez-la de la pression familiale, des comparaisons et des questions blessantes.')
                ] },
                { links: [{ href: '/huquq-az-zawjayn/', icon: 'diversity_1', label: t('Rights of the spouses', 'حقوق الزوجين', 'Les droits des époux') }] }
            ]
        },
        {
            id: 'mothers', icon: 'auto_stories', title: t('Mothers in the Quran', 'أمهات في القرآن', 'Des mères dans le Coran'),
            blocks: [
                { cards: [
                    { icon: 'favorite', title: t('The first couple', 'الزوجان الأولان', 'Le premier couple'), text: t('When the pregnancy grew heavy they called on their Lord together (7:189).', 'لمّا أثقل الحمل دعوا ربّهما معًا (الأعراف ١٨٩).', 'Quand la grossesse devint lourde, ils invoquèrent ensemble leur Seigneur (7:189).') },
                    { icon: 'volunteer_activism', title: t('Sara', 'سارة', 'Sara'), text: t('Old and barren, she laughed at the good news of Ishaq, and of Yaʿqub after him (11:71–73).', 'عجوز عقيم، ضحكت لمّا بُشّرت بإسحاق ومن وراء إسحاق يعقوب (هود ٧١–٧٣).', 'Âgée et stérile, elle rit à l’annonce d’Ishaq, et de Yaʿqoub après lui (11:71–73).') },
                    { icon: 'water_drop', title: t('Hajar', 'هاجر', 'Hajar'), text: t('Alone with her baby in a barren valley, she trusted Allah, ran between Safa and Marwa, and Zamzam sprang up (14:37, Bukhari 3364).', 'وحدها مع رضيعها في وادٍ غير ذي زرع، توكلت على الله وسعت بين الصفا والمروة فنبع زمزم (إبراهيم ٣٧، البخاري ٣٣٦٤).', 'Seule avec son bébé dans une vallée aride, elle s’en remit à Allah, courut entre Safa et Marwa, et Zamzam jaillit (14:37, Boukhari 3364).') },
                    { icon: 'menu_book', title: t('The wife of ʿImran', 'امرأة عمران', 'La femme de ʿImran'), text: t('She gave her unborn child to Allah, and when a girl came she sought protection for her and her offspring (3:35–37).', 'نذرت ما في بطنها لله، فلمّا وضعتها أنثى أعاذتها وذريتها بالله (آل عمران ٣٥–٣٧).', 'Elle voua à Allah l’enfant qu’elle portait, et quand ce fut une fille, elle la plaça sous Sa protection, elle et sa descendance (3:35–37).') },
                    { icon: 'spa', title: t('Maryam', 'مريم', 'Maryam'), text: t('In the pains of birth, alone by a palm tree, she was given water and dates and told: “Do not grieve” (19:22–26).', 'في المخاض وحدها عند جذع النخلة، رُزقت الماء والرطب وقيل لها: ﴿أَلَّا تَحْزَنِي﴾ (مريم ٢٢–٢٦).', 'Dans les douleurs, seule près d’un palmier, elle reçut l’eau et les dattes et entendit : « Ne t’attriste pas » (19:22–26).') },
                    { icon: 'sailing', title: t('The mother of Musa', 'أم موسى', 'La mère de Moussa'), text: t('Told to cast her baby into the river, she obeyed, and Allah returned him to her so her eye would be cooled (28:7–13).', 'أُمرت أن تلقي رضيعها في اليمّ فأطاعت، فردّه الله إليها كي تقرّ عينها (القصص ٧–١٣).', 'Sommée de jeter son bébé dans le fleuve, elle obéit, et Allah le lui rendit pour que son œil se réjouisse (28:7–13).') }
                ] },
                { links: [{ href: '/an-nisa-fil-quran/', icon: 'woman', label: t('Women in the Quran', 'النساء في القرآن', 'Les femmes dans le Coran') }] }
            ]
        },
        {
            id: 'prepare', icon: 'checklist', kids: false, title: t('Getting ready', 'الاستعداد', 'Se préparer'),
            blocks: [
                { check: { id: 'haml.ready', items: [
                    { text: t('Renew the intention: to raise this child for Allah', 'جدّد النية: أن تربّي هذا الولد لله', 'Renouvelez l’intention : élever cet enfant pour Allah') },
                    { text: t('Make duʿa every day for the child and the birth', 'ادعُ كل يوم للولد وللولادة', 'Invoquez chaque jour pour l’enfant et l’accouchement') },
                    { text: t('Learn the Sunnah of the newborn: tahnik, the name, the ʿaqiqa', 'تعلّم سنن المولود: التحنيك والاسم والعقيقة', 'Apprenez la Sunna du nouveau-né : tahnik, nom, ʿaqiqa'), opens: [{ href: '/al-mawlud/', icon: 'child_friendly', label: t('The newborn', 'المولود', 'Le nouveau-né') }] },
                    { text: t('Choose a good name, with its meaning', 'اختر اسمًا حسنًا وتعرّف معناه', 'Choisissez un beau nom, et son sens'), opens: [{ href: '/asma-al-mawalid/', icon: 'badge', label: t('Baby names', 'أسماء المواليد', 'Prénoms') }] },
                    { text: t('Set aside the ʿaqiqa for the seventh day', 'جهّز العقيقة لليوم السابع', 'Prévoyez la ʿaqiqa du septième jour'), tag: 'sunnah' },
                    { text: t('Learn the rulings of nifas', 'تعلّمي أحكام النفاس', 'Apprenez les règles du nifas'), opens: [{ href: '/al-hayd-wan-nifas/', icon: 'water_drop', label: t('Menses and nifas', 'الحيض والنفاس', 'Règles et nifas') }] },
                    { text: t('Plan how to make up the fasts missed', 'خطّطي لقضاء ما أفطرتِ', 'Prévoyez de rattraper les jeûnes manqués'), opens: [{ href: '/mutabaat-as-siyam/#qada', icon: 'restore', label: t('Fasting tracker', 'متابعة الصيام', 'Suivi du jeûne') }, { href: '/hasibat-al-fidya/', icon: 'calculate', label: t('Fidya calculator', 'حاسبة الفدية', 'Calculateur de fidya') }] },
                    { text: t('Write or update your will', 'اكتب وصيتك أو جدّدها', 'Rédigez ou mettez à jour votre testament'), note: t('“It is not right for a Muslim who has something to bequeath to spend two nights without his will written down” (Bukhari 2738).', '«مَا حَقُّ امْرِئٍ مُسْلِمٍ لَهُ شَيْءٌ يُوصِي فِيهِ يَبِيتُ لَيْلَتَيْنِ إِلَّا وَوَصِيَّتُهُ مَكْتُوبَةٌ عِنْدَهُ» (البخاري ٢٧٣٨).', '« Il ne convient pas à un musulman qui a quelque chose à léguer de passer deux nuits sans que son testament soit écrit » (Boukhari 2738).'), opens: [{ href: '/al-wasiyya/', icon: 'description', label: t('The will', 'الوصية', 'Le testament') }] },
                    { text: t('Pack modest clothes and dates for the hospital', 'جهّزي ثيابًا ساترة وتمرًا للمستشفى', 'Préparez des vêtements pudiques et des dattes pour la maternité'), tag: 'practical' },
                    { text: t('Ask for a woman doctor or midwife where possible', 'اطلبي طبيبة أو قابلة ما أمكن', 'Demandez une femme médecin ou sage-femme si possible'), tag: 'practical' },
                    { text: t('Arrange help for the first forty days', 'رتّبي من يعينك في الأربعين الأولى', 'Organisez de l’aide pour les quarante premiers jours'), tag: 'practical' }
                ] } },
                { h: t('For the older children', 'للأولاد الأكبر', 'Pour les aînés') },
                { list: [
                    t('Tell them early and simply: Allah is sending them a brother or a sister, and they can make duʿa for the baby.', 'أخبرهم مبكرًا وببساطة: الله سيرزقهم أخًا أو أختًا، ويستطيعون الدعاء له.', 'Dites-le-leur tôt et simplement : Allah va leur donner un frère ou une sœur, et ils peuvent faire des invocations pour le bébé.'),
                    t('Give them a part: choosing between two names, preparing the baby’s things, saying the adhkar with you.', 'أشركهم: الاختيار بين اسمين، وتجهيز أغراض المولود، وقول الأذكار معك.', 'Donnez-leur un rôle : choisir entre deux prénoms, préparer les affaires du bébé, dire les adhkar avec vous.'),
                    t('Keep their time with each parent after the birth, and be fair between them: “Fear Allah and be just between your children” (Bukhari 2587).', 'احفظ وقتهم مع كل من الوالدين بعد الولادة، واعدل بينهم: «اتَّقُوا اللَّهَ وَاعْدِلُوا بَيْنَ أَوْلَادِكُمْ» (البخاري ٢٥٨٧).', 'Gardez leur temps avec chaque parent après la naissance, et soyez justes entre eux : « Craignez Allah et soyez justes entre vos enfants » (Boukhari 2587).'),
                    t('Jealousy is natural: name it gently, never shame it, and give them a hug the baby cannot take away.', 'الغيرة طبيعية: سمّها برفق ولا تعيّرهم بها، وامنحهم حضنًا لا يأخذه المولود.', 'La jalousie est naturelle : nommez-la doucement, ne la moquez jamais, et donnez-leur un câlin que le bébé ne leur enlève pas.')
                ] },
                { links: [
                    { href: '/tarbiyat-al-abna/', icon: 'family_restroom', label: t('Raising children', 'تربية الأبناء', 'Élever ses enfants') },
                    { href: '/adiya-lil-atfal/', icon: 'child_care', label: t('Duas for kids', 'أدعية للأطفال', 'Invocations pour enfants') }] }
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
            id: 'after', icon: 'bedtime', kids: false, title: t('The forty days after', 'الأربعون بعد الولادة', 'Les quarante jours après'),
            blocks: [
                { html: html`<haml-after></haml-after>` },
                { list: [
                    t('Nifas lasts until the bleeding stops, at most forty days for most scholars (Abu Dawud 311). When it stops, even before forty, she does ghusl, prays and fasts.', 'يمتدّ النفاس حتى ينقطع الدم، وأكثره أربعون يومًا عند أكثر العلماء (أبو داود ٣١١). فإذا انقطع ولو قبل الأربعين اغتسلت وصلّت وصامت.', 'Le nifas dure jusqu’à l’arrêt du sang, au plus quarante jours pour la plupart des savants (Abou Daoud 311). S’il cesse, même avant quarante, elle fait le ghousl, prie et jeûne.'),
                    t('During nifas intimacy is forbidden, as in menses (2:222); everything else between the spouses remains.', 'ويحرم الجماع في النفاس كالحيض (البقرة ٢٢٢)، ويبقى ما سواه بين الزوجين.', 'Pendant le nifas les rapports sont interdits, comme pendant les règles (2:222) ; tout le reste entre époux demeure.'),
                    t('Dhikr, duʿa and listening to the Quran are always open to her; she does not miss Allah’s company in these days.', 'والذكر والدعاء وسماع القرآن مفتوحة لها دائمًا، فلا تفقد الصلة بالله في هذه الأيام.', 'Le dhikr, l’invocation et l’écoute du Coran lui restent toujours ouverts ; elle ne perd pas la compagnie d’Allah ces jours-là.')
                ] },
                { h: t('Sadness after the birth', 'الحزن بعد الولادة', 'La tristesse après la naissance') },
                { p: t('Many mothers feel tearful, anxious or empty in the first weeks. It is not weak faith or ingratitude: the body and the nights have changed. If it lasts beyond two weeks, or she cannot sleep, eat or care for herself or the baby, see a doctor: seeking a cure is from the Sunnah (Bukhari 5678).', 'تشعر كثير من الأمهات بالبكاء أو القلق أو الفراغ في الأسابيع الأولى. وليس ذلك ضعف إيمان ولا جحودًا، بل تغيّر الجسد والليالي. فإن دام أكثر من أسبوعين، أو عجزت عن النوم أو الأكل أو رعاية نفسها والمولود، فلتراجع طبيبًا، فالتداوي من السنة (البخاري ٥٦٧٨).', 'Beaucoup de mères se sentent en larmes, anxieuses ou vides les premières semaines. Ce n’est ni une foi faible ni de l’ingratitude : le corps et les nuits ont changé. Si cela dure plus de deux semaines, ou si elle ne peut plus dormir, manger ou prendre soin d’elle et du bébé, qu’elle voie un médecin : se soigner fait partie de la Sunna (Boukhari 5678).') },
                { h: t('Visiting a new mother', 'زيارة النفساء', 'Rendre visite à une jeune maman') },
                { list: [
                    t('Ask before coming, keep it short, and come when she is ready.', 'استأذن قبل الزيارة، وأوجز، وتعال حين تكون مستعدة.', 'Demandez avant de venir, restez peu, et venez quand elle est prête.'),
                    t('Bring a meal or take a task: the visit should lighten her, not tire her.', 'احمل طعامًا أو تولَّ عملًا، فالزيارة تخفّف عنها ولا تتعبها.', 'Apportez un repas ou prenez une tâche : la visite doit l’alléger, pas la fatiguer.'),
                    t('Say the duʿa for the child and keep your opinions on feeding, sleep and weight to yourself unless asked.', 'قل الدعاء للمولود، واحتفظ برأيك في الرضاعة والنوم والوزن ما لم تُسأل.', 'Dites l’invocation pour l’enfant et gardez vos avis sur l’alimentation, le sommeil et le poids, sauf si on vous les demande.')
                ] },
                { links: [
                    { href: '/ar-radaa/', icon: 'child_care', label: t('Nursing', 'الرضاعة', 'L’allaitement') },
                    { href: '/al-mawlud/', icon: 'child_friendly', label: t('The newborn', 'المولود', 'Le nouveau-né') },
                    { href: '/iyadat-al-marid/', icon: 'healing', label: t('Visiting the sick', 'عيادة المريض', 'Visiter le malade') }] }
            ]
        },
        {
            id: 'questions', icon: 'help', kids: false, title: t('Questions', 'أسئلة', 'Questions'),
            blocks: [
                { qa: [
                    { q: t('May I know whether it is a boy or a girl?', 'هل يجوز معرفة جنس الجنين؟', 'Puis-je savoir si c’est un garçon ou une fille ?'), a: t('Yes. Knowing it from a scan once the child is formed is seeing what has become visible, not knowing the unseen. What 31:34 keeps for Allah is the full knowledge of the womb: before any sign, and whether the child will be happy or wretched, its provision and its term.', 'نعم. معرفته بالتصوير بعد تخلّقه اطّلاع على ما ظهر، لا علم بالغيب. والذي اختصّ الله به في (لقمان ٣٤) علم ما في الأرحام كله: قبل أي علامة، وشقيّ أو سعيد، ورزقه وأجله.', 'Oui. Le savoir par l’échographie une fois l’enfant formé, c’est voir ce qui est devenu visible, non connaître l’invisible. Ce que 31:34 réserve à Allah, c’est la science entière du ventre : avant tout signe, et s’il sera heureux ou malheureux, sa subsistance et son terme.') },
                    { q: t('Is intimacy allowed during pregnancy?', 'هل يجوز الجماع في الحمل؟', 'Les rapports sont-ils permis pendant la grossesse ?'), a: t('Yes, by agreement of the scholars, unless the doctor advises against it for her health or the child’s.', 'نعم باتفاق العلماء، إلا إن نهى الطبيب عنه لصحتها أو صحة الجنين.', 'Oui, par accord des savants, sauf si le médecin le déconseille pour sa santé ou celle de l’enfant.') },
                    { q: t('May a pregnant woman go on Hajj or ʿUmra?', 'هل تحج الحامل أو تعتمر؟', 'Une femme enceinte peut-elle faire le Hajj ou la ʿOumra ?'), a: t('Yes, if the doctor sees no danger. She may perform the rites sitting or in a wheelchair, and ask someone to throw the pebbles for her if the crowd is a danger.', 'نعم إن لم يرَ الطبيب خطرًا، ولها أن تؤدي المناسك محمولة أو على كرسي، وأن توكّل في رمي الجمار إن خافت الزحام.', 'Oui, si le médecin n’y voit pas de danger. Elle peut accomplir les rites assise ou en fauteuil, et charger quelqu’un de lapider pour elle si la foule est un danger.') },
                    { q: t('When the waters break, must she do ghusl?', 'إذا نزل ماء الولادة هل يجب الغسل؟', 'Quand la poche des eaux se rompt, doit-elle faire le ghousl ?'), a: t('No. Ghusl is due when the nifas ends. Before the birth she keeps praying as she can, with wudu for each prayer if the fluid keeps flowing.', 'لا، يجب الغسل عند انقطاع النفاس. وقبل الولادة تصلي كما تستطيع، وتتوضأ لكل صلاة إن استمر نزول الماء.', 'Non. Le ghousl est dû à la fin du nifas. Avant l’accouchement elle continue de prier comme elle peut, avec des ablutions pour chaque prière si le liquide continue de couler.') },
                    { q: t('Twins: when does the nifas begin?', 'التوأم: متى يبدأ النفاس؟', 'Des jumeaux : quand commence le nifas ?'), a: t('Most scholars count it from the first child; the forty days are counted from there.', 'يحسبه أكثر العلماء من الولد الأول، ومنه تُعدّ الأربعون.', 'La plupart des savants le comptent à partir du premier enfant ; les quarante jours se comptent de là.') },
                    { q: t('After a caesarean, is there nifas?', 'بعد القيصرية هل يكون نفاس؟', 'Après une césarienne, y a-t-il un nifas ?'), a: t('The ruling follows the bleeding: if blood comes from the womb, it is nifas, however the child was born; if none comes, there is no nifas and she prays, with tayammum if water would harm the wound.', 'الحكم للدم: إن نزل دم من الرحم فهو نفاس أيًّا كانت الولادة، وإن لم ينزل فلا نفاس وتصلي، وتتيمم إن ضرّها الماء على الجرح.', 'Le statut suit le sang : s’il vient de l’utérus, c’est le nifas, quelle que soit la naissance ; s’il n’en vient pas, il n’y a pas de nifas et elle prie, avec le tayammoum si l’eau nuit à la plaie.') },
                    { q: t('Labour began in a prayer’s time: what about that prayer?', 'بدأ الطلق في وقت صلاة: ما حكمها؟', 'Le travail commence pendant le temps d’une prière : et cette prière ?'), a: t('Before the birth she prays as she can, even in pain, sitting or lying. If the time had come and she could have prayed before the nifas began, most scholars say she makes up that prayer once she is pure.', 'تصلي قبل الولادة كما تستطيع ولو مع الألم، جالسة أو مضطجعة. وإن دخل الوقت وأمكنها أن تصلي قبل نزول دم النفاس، فأكثر العلماء على أنها تقضي تلك الصلاة إذا طهرت.', 'Avant la naissance elle prie comme elle peut, même dans la douleur, assise ou allongée. Si le temps était venu et qu’elle pouvait prier avant le début du nifas, la plupart des savants disent qu’elle rattrape cette prière une fois pure.') },
                    { q: t('Is abortion allowed?', 'هل يجوز الإجهاض؟', 'L’avortement est-il permis ?'), a: t('After the soul is breathed in (120 days), it is forbidden by agreement, unless continuing the pregnancy truly endangers the mother’s life. Before that, most scholars forbid it without a serious reason, and the fiqh councils allow it only in narrow cases certified by trusted doctors. Ask a scholar about your own case.', 'بعد نفخ الروح (١٢٠ يومًا) يحرم باتفاق، إلا إن كان بقاء الحمل خطرًا محققًا على حياة الأم. وقبل ذلك يمنعه أكثر العلماء بلا سبب معتبر، ولم تُجزه المجامع الفقهية إلا في حالات ضيقة يقرّرها أطباء ثقات. فاسألي عالمًا عن حالتك.', 'Après l’insufflation de l’âme (120 jours), il est interdit par accord, sauf si la grossesse met réellement la vie de la mère en danger. Avant, la plupart des savants l’interdisent sans raison grave, et les conseils de fiqh ne le permettent que dans des cas étroits attestés par des médecins fiables. Demandez à un savant pour votre cas.') }
                ] }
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
                    { q: t('If the baby was born alive and then died?', 'إن وُلد حيًّا ثم مات؟', 'Si le bébé est né vivant puis est mort ?'), a: t('If the baby cried or showed life, it is named, washed, prayed over, and it inherits and is inherited: “When the newborn cries out, he inherits” (Abu Dawud 2920).', 'إن استهلّ أو ظهرت حياته سُمّي وغُسّل وصُلّي عليه، ووَرِث ووُرِث: «إِذَا اسْتَهَلَّ الْمَوْلُودُ وَرِثَ» (أبو داود ٢٩٢٠).', 'Si le bébé a crié ou montré la vie, il est nommé, lavé, prié, et il hérite et l’on hérite de lui : « Quand le nouveau-né crie, il hérite » (Abou Daoud 2920).') },
                    { q: t('Where is the child now?', 'أين الطفل الآن؟', 'Où est l’enfant maintenant ?'), a: t('The children of the Muslims who die young are in Paradise. When the Prophet’s son Ibrahim died, he said: “He has a wet nurse in Paradise” (Bukhari 1382).', 'أطفال المسلمين الذين يموتون صغارًا في الجنة، ولمّا مات إبراهيم ابن النبي ﷺ قال: «إِنَّ لَهُ مُرْضِعًا فِي الْجَنَّةِ» (البخاري ١٣٨٢).', 'Les enfants des musulmans morts petits sont au Paradis. Quand Ibrahim, le fils du Prophète ﷺ, mourut, il dit : « Il a une nourrice au Paradis » (Boukhari 1382).') },
                    { q: t('Is the ʿaqiqa done for a stillborn child?', 'هل يُعقّ عن السقط؟', 'Fait-on la ʿaqiqa pour un enfant mort-né ?'), a: t('Scholars differ. Some recommend it for a child who died after the soul was breathed in (four months); others say it is only for a child born alive. It is not an obligation either way.', 'اختلف العلماء: فاستحبّها بعضهم لمن مات بعد نفخ الروح (أربعة أشهر)، وقال آخرون إنها لمن وُلد حيًّا. وليست واجبة على القولين.', 'Les savants divergent. Certains la recommandent pour un enfant mort après l’insufflation de l’âme (quatre mois) ; d’autres la réservent à l’enfant né vivant. Elle n’est obligatoire dans aucun cas.') },
                    { q: t('What do I say to a mother who lost her baby?', 'ماذا أقول لأمّ فقدت جنينها؟', 'Que dire à une mère qui a perdu son bébé ?'), a: t('“To Allah belongs what He took and what He gave, and everything has its term with Him; be patient and hope for the reward” (Bukhari 1284). Then be present: a meal, help at home, and few words.', '«إِنَّ لِلَّهِ مَا أَخَذَ، وَلَهُ مَا أَعْطَى، وَكُلٌّ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ» (البخاري ١٢٨٤). ثم كن قريباً: طعام، وعون في البيت، وكلام قليل.', '« À Allah appartient ce qu’Il a pris et ce qu’Il a donné, et toute chose a auprès de Lui un terme fixé ; sois patiente et espère la récompense » (Boukhari 1284). Puis soyez présent : un repas, de l’aide à la maison, et peu de mots.') }
                ] },
                { links: [{ href: '/intizar-al-walad/', icon: 'spa', label: t('Waiting for a child', 'انتظار الولد', 'Attendre un enfant') }, { href: '/as-siqt/', icon: 'favorite_border', label: t('Miscarriage and stillbirth', 'الإسقاط وفقد الجنين', 'Fausse couche et enfant mort-né') }, 
                    { href: '/al-ibtila/', icon: 'healing', label: t('Trials', 'الابتلاء', 'L’épreuve') },
                    { href: '/as-sabr-war-rida/', icon: 'self_improvement', label: t('Patience', 'الصبر والرضا', 'La patience') }] }
            ]
        }
    ]
};

makeGuideApp('haml', DOC, { ar: 'الحمل', en: 'Pregnancy', fr: 'La grossesse' }, { saveProgress });
