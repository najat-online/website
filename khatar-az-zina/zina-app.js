import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Do not come near zina (ولا تقربوا الزنى): the verses and hadiths, the doors that lead to it, how to guard
// oneself, marriage as the way, and repentance. Nothing explicit: the guide speaks of the way, not the act.
const DOC = {
    lead: t('Allah did not only say “do not commit zina” but “do not come near it”: He closed the road before the door. This guide is about that road — and about the way back for whoever went down it.',
        'لم يقل الله «لا تزنوا» فحسب، بل «وَلَا تَقْرَبُوا»: فسدّ الطريق قبل الباب. وهذا الدليل عن ذلك الطريق، وعن طريق العودة لمن سلكه.',
        'Allah n’a pas seulement dit « ne forniquez pas » mais « n’approchez pas » : Il a fermé la route avant la porte. Ce guide parle de cette route — et du chemin du retour pour qui l’a prise.'),
    sections: [
        {
            id: 'quran', icon: 'menu_book', title: t('In the Quran', 'في القرآن', 'Dans le Coran'),
            blocks: [
                { verse: [17, 32] },
                { verse: [25, 68, 70] },
                { verse: [23, 5, 7] }
            ]
        },
        {
            id: 'sunnah', icon: 'history_edu', title: t('In the Sunnah', 'في السنة', 'Dans la Sunna'),
            blocks: [
                { hadith: { text: t('“The one who commits zina is not a believer while he commits it.”', '«لَا يَزْنِي الزَّانِي حِينَ يَزْنِي وَهُوَ مُؤْمِنٌ».', '« Le fornicateur n’est pas croyant au moment où il fornique. »'), ref: t('Bukhari 2475, Muslim 57 (Abu Hurayra)', 'البخاري ٢٤٧٥، مسلم ٥٧ (أبو هريرة)', 'Boukhari 2475, Mouslim 57 (Abou Hourayra)') } },
                { hadith: { text: t('“When a man commits zina, faith leaves him and stays above him like a shade; when he stops, faith returns to him.”', '«إِذَا زَنَى الرَّجُلُ خَرَجَ مِنْهُ الْإِيمَانُ فَكَانَ عَلَيْهِ كَالظُّلَّةِ، فَإِذَا انْقَطَعَ رَجَعَ إِلَيْهِ الْإِيمَانُ».', '« Quand l’homme fornique, la foi le quitte et reste au-dessus de lui comme une ombre ; quand il cesse, la foi lui revient. »'), ref: t('Abu Dawud 4690 (graded sahih by al-Albani)', 'أبو داود ٤٦٩٠ (صححه الألباني)', 'Abou Dawoud 4690 (jugé authentique par al-Albani)') } },
                { list: [
                    t('In a dream shown to him ﷺ, men and women were in a pit like an oven, a fire lit beneath them: they were the people of zina (Bukhari 7047).', 'رأى ﷺ في منامه رجالاً ونساءً في ثقب مثل التنور تُوقد تحته نار: هم الزناة والزواني (البخاري ٧٠٤٧).', 'En rêve, il ﷺ vit des hommes et des femmes dans une fosse semblable à un four, un feu allumé dessous : c’étaient les gens de la fornication (Boukhari 7047).'),
                    t('Among the seven in the shade of Allah: “a man called by a woman of rank and beauty, who says: I fear Allah” (Bukhari 660, Muslim 1031).', 'ومن السبعة الذين يظلهم الله: «وَرَجُلٌ طَلَبَتْهُ امْرَأَةٌ ذَاتُ مَنْصِبٍ وَجَمَالٍ فَقَالَ: إِنِّي أَخَافُ اللَّهَ» (البخاري ٦٦٠، مسلم ١٠٣١).', 'Parmi les sept à l’ombre d’Allah : « un homme qu’une femme de rang et de beauté appelle, et qui dit : je crains Allah » (Boukhari 660, Mouslim 1031).'),
                    t('“Whoever guarantees me what is between his jaws and what is between his legs, I guarantee him Paradise” (Bukhari 6474).', '«مَنْ يَضْمَنْ لِي مَا بَيْنَ لَحْيَيْهِ وَمَا بَيْنَ رِجْلَيْهِ أَضْمَنْ لَهُ الْجَنَّةَ» (البخاري ٦٤٧٤).', '« Celui qui me garantit ce qui est entre ses mâchoires et ce qui est entre ses jambes, je lui garantis le Paradis » (Boukhari 6474).')] }
            ]
        },
        {
            id: 'doors', icon: 'door_open', title: t('The doors that lead to it', 'الأبواب الموصلة إليه', 'Les portes qui y mènent'),
            blocks: [
                { hadith: { text: t('“The zina of the eye is the look, the zina of the tongue is speech; the soul wishes and desires, and the private part confirms it or denies it.”', '«فَزِنَا الْعَيْنِ النَّظَرُ، وَزِنَا اللِّسَانِ الْمَنْطِقُ، وَالنَّفْسُ تَمَنَّى وَتَشْتَهِي، وَالْفَرْجُ يُصَدِّقُ ذَلِكَ كُلَّهُ وَيُكَذِّبُهُ».', '« La fornication de l’œil est le regard, celle de la langue est la parole ; l’âme souhaite et désire, et le sexe confirme cela ou le dément. »'), ref: t('Bukhari 6243 (Abu Hurayra)', 'البخاري ٦٢٤٣ (أبو هريرة)', 'Boukhari 6243 (Abou Hourayra)') } },
                { cards: [
                    { icon: 'visibility', title: t('The gaze', 'النظر', 'Le regard'), text: t('The first arrow. On the street and on screens: images and videos that are not lawful to look at (24:30–31).', 'أول السهام، في الطريق وعلى الشاشات: الصور والمقاطع التي لا يحل النظر إليها (النور: ٣٠–٣١).', 'La première flèche. Dans la rue et sur les écrans : images et vidéos qu’il n’est pas permis de regarder (24:30–31).') },
                    { icon: 'chat', title: t('Private talk', 'الكلام الخاص', 'Les échanges privés'), text: t('Messages that grow softer, late at night, with no need: “do not be soft in speech, lest he in whose heart is a disease should covet” (33:32).', 'رسائل تلين شيئاً فشيئاً، في آخر الليل، بلا حاجة: «فَلَا تَخْضَعْنَ بِالْقَوْلِ فَيَطْمَعَ الَّذِي فِي قَلْبِهِ مَرَضٌ» (الأحزاب: ٣٢).', 'Des messages qui s’adoucissent, tard le soir, sans besoin : « ne soyez pas complaisantes dans votre langage, de peur que celui dont le cœur est malade ne vous convoite » (33:32).') },
                    { icon: 'door_front', title: t('Being alone together', 'الخلوة', 'L’isolement à deux'), text: t('“No man is alone with a woman except with a mahram” (Bukhari 5233, Muslim 1341) — in a room, a car or an office.', '«لَا يَخْلُوَنَّ رَجُلٌ بِامْرَأَةٍ إِلَّا مَعَ ذِي مَحْرَمٍ» (البخاري ٥٢٣٣، مسلم ١٣٤١)، في غرفة أو سيارة أو مكتب.', '« Qu’aucun homme ne s’isole avec une femme sauf en présence d’un mahram » (Boukhari 5233, Mouslim 1341) — dans une pièce, une voiture ou un bureau.') },
                    { icon: 'hourglass_empty', title: t('Idleness and company', 'الفراغ والصحبة', 'L’oisiveté et les fréquentations'), text: t('Empty hours, sleepless nights alone with a phone, and friends who make the sin look small.', 'ساعات الفراغ، والسهر وحيداً مع الهاتف، ورفقة تهوّن المعصية.', 'Les heures vides, les nuits blanches seul avec un téléphone, et les amis qui rendent le péché léger.') }] }
            ]
        },
        {
            id: 'guard', icon: 'shield', title: t('How to guard yourself', 'كيف تحصّن نفسك', 'Comment vous protéger'),
            blocks: [
                { steps: [
                    { title: t('Lower your gaze', 'غضّ بصرك', 'Baissez le regard'), text: t('The first look is not yours to hold: turn away, and Allah gives a sweetness of faith in its place.', 'لا تُتبع النظرة النظرة، واصرف بصرك، يعوّضك الله حلاوة في قلبك.', 'Ne prolongez pas le premier regard : détournez-vous, et Allah met une douceur de foi à sa place.') },
                    { title: t('Close the doors you know', 'أغلق الأبواب التي تعرفها', 'Fermez les portes que vous connaissez'), text: t('The account, the app, the chat, the place, the hour: you know which. Block, delete, leave.', 'الحساب والتطبيق والمحادثة والمكان والساعة: أنت تعرفها. احظر واحذف وابتعد.', 'Le compte, l’application, la discussion, le lieu, l’heure : vous savez lesquels. Bloquez, supprimez, partez.') },
                    { title: t('Fill your time', 'املأ وقتك', 'Remplissez votre temps'), text: t('Sport, study, work, the mosque, family: an empty heart and empty hours invite the whisper.', 'الرياضة والعلم والعمل والمسجد والأهل: القلب الفارغ والوقت الفارغ يستدعيان الوسوسة.', 'Sport, études, travail, mosquée, famille : un cœur vide et des heures vides appellent le murmure.') },
                    { title: t('Fast', 'صُم', 'Jeûnez'), text: t('“And whoever cannot, let him fast, for it is a shield for him” (Bukhari 5066).', '«وَمَنْ لَمْ يَسْتَطِعْ فَعَلَيْهِ بِالصَّوْمِ فَإِنَّهُ لَهُ وِجَاءٌ» (البخاري ٥٠٦٦).', '« Et celui qui ne peut pas, qu’il jeûne, car c’est pour lui une protection » (Boukhari 5066).') },
                    { title: t('Ask Allah', 'اسأل الله', 'Demandez à Allah'), text: t('Yusuf said: “My Lord, prison is dearer to me than what they invite me to; and if You do not turn their plot from me, I will incline to them” (12:33).', 'قال يوسف: «رَبِّ السِّجْنُ أَحَبُّ إِلَيَّ مِمَّا يَدْعُونَنِي إِلَيْهِ ۖ وَإِلَّا تَصْرِفْ عَنِّي كَيْدَهُنَّ أَصْبُ إِلَيْهِنَّ» (يوسف: ٣٣).', 'Youssouf dit : « Mon Seigneur, la prison m’est plus chère que ce à quoi elles m’invitent ; et si Tu n’écartes pas de moi leur ruse, je pencherai vers elles » (12:33).') }] },
                { hadith: { text: t('A young man came to the Prophet ﷺ and asked permission for zina. The people scolded him, but he ﷺ brought him close and asked: “Would you like it for your mother? For your daughter? For your sister?” Each time he said: “No, by Allah.” He ﷺ said: “Nor do people like it.” Then he put his hand on him and said: “O Allah, forgive his sin, purify his heart and guard his chastity.” After that the young man never turned to it again.',
                    'جاء فتى إلى النبي ﷺ يستأذنه في الزنا، فزجره القوم، فأدناه ﷺ وقال: «أَتُحِبُّهُ لِأُمِّكَ؟… لِابْنَتِكَ؟… لِأُخْتِكَ؟» وهو يقول في كل مرة: لا والله، فيقول ﷺ: «وَلَا النَّاسُ يُحِبُّونَهُ»، ثم وضع يده عليه وقال: «اللَّهُمَّ اغْفِرْ ذَنْبَهُ، وَطَهِّرْ قَلْبَهُ، وَحَصِّنْ فَرْجَهُ»، فلم يكن الفتى بعد ذلك يلتفت إلى شيء.',
                    'Un jeune homme vint au Prophète ﷺ lui demander la permission de forniquer. Les gens le rabrouèrent, mais il ﷺ le fit approcher et lui demanda : « L’aimerais-tu pour ta mère ? Pour ta fille ? Pour ta sœur ? » À chaque fois il disait : « Non, par Allah. » Il ﷺ dit : « Les gens non plus ne l’aiment pas. » Puis il posa la main sur lui et dit : « Ô Allah, pardonne son péché, purifie son cœur et préserve sa chasteté. » Après cela, le jeune homme ne s’y intéressa plus jamais.'),
                    ref: t('Ahmad 22211 (Abu Umama; graded sahih by al-Albani)', 'أحمد ٢٢٢١١ (أبو أمامة؛ صححه الألباني)', 'Ahmad 22211 (Abou Oumama ; jugé authentique par al-Albani)') } },
                { links: [{ href: '/ghadd-al-basar/', icon: 'visibility_off', label: t('Lowering the gaze', 'غضّ البصر', 'Baisser le regard') }] }
            ]
        },
        {
            id: 'marriage', icon: 'favorite', title: t('Marriage, the open door', 'الزواج: الباب المفتوح', 'Le mariage, la porte ouverte'),
            blocks: [
                { hadith: { text: t('“O young people, whoever of you can afford marriage, let him marry, for it lowers the gaze better and guards chastity better; and whoever cannot, let him fast, for it is a shield for him.”', '«يَا مَعْشَرَ الشَّبَابِ، مَنِ اسْتَطَاعَ مِنْكُمُ الْبَاءَةَ فَلْيَتَزَوَّجْ، فَإِنَّهُ أَغَضُّ لِلْبَصَرِ وَأَحْصَنُ لِلْفَرْجِ، وَمَنْ لَمْ يَسْتَطِعْ فَعَلَيْهِ بِالصَّوْمِ فَإِنَّهُ لَهُ وِجَاءٌ».', '« Ô jeunes gens, que celui d’entre vous qui en a les moyens se marie, car cela baisse mieux le regard et préserve mieux la chasteté ; et celui qui ne peut pas, qu’il jeûne, car c’est pour lui une protection. »'), ref: t('Bukhari 5066, Muslim 1400 (Ibn Masʿud)', 'البخاري ٥٠٦٦، مسلم ١٤٠٠ (ابن مسعود)', 'Boukhari 5066, Mouslim 1400 (Ibn Masʿoud)') } },
                { verse: [24, 32] },
                { p: t('Islam does not deny desire: it gives it a lawful home. Make marriage easy — for yourself, your children and others — and the forbidden loses its pull.', 'لم ينكر الإسلام الشهوة، بل جعل لها مكاناً حلالاً. فيسّروا الزواج لأنفسكم ولأبنائكم ولغيركم، يضعف جذب الحرام.', 'L’islam ne nie pas le désir : il lui donne une demeure licite. Facilitez le mariage — pour vous, vos enfants et les autres — et l’interdit perd son attrait.') },
                { links: [{ href: '/az-zawaj/', icon: 'diversity_1', label: t('Marriage', 'الزواج', 'Le mariage') }] }
            ]
        },
        {
            id: 'back', icon: 'restart_alt', title: t('The way back', 'طريق العودة', 'Le chemin du retour'),
            blocks: [
                { p: t('The verses of al-Furqan that warn of zina end with the greatest hope: “except whoever repents, believes and does righteous deeds: for them Allah will replace their evil deeds with good” (25:70).', 'آيات الفرقان التي توعّدت على الزنا خُتمت بأعظم الرجاء: «إِلَّا مَن تَابَ وَآمَنَ وَعَمِلَ عَمَلًا صَالِحًا فَأُولَٰئِكَ يُبَدِّلُ اللَّهُ سَيِّئَاتِهِمْ حَسَنَاتٍ» (الفرقان: ٧٠).', 'Les versets d’al-Fourqan qui menacent la fornication se terminent par le plus grand espoir : « sauf celui qui se repent, croit et fait de bonnes œuvres : Allah changera leurs mauvaises actions en bonnes » (25:70).') },
                { hadith: { text: t('“All of my nation will be pardoned except those who make their sins public”: a man does a deed at night, Allah covers it, then in the morning he says “I did this and that”.', '«كُلُّ أُمَّتِي مُعَافًى إِلَّا الْمُجَاهِرِينَ»: أن يعمل الرجل بالليل عملاً ثم يصبح وقد ستره الله فيقول: عملت البارحة كذا وكذا.', '« Toute ma communauté sera pardonnée sauf ceux qui exposent leurs péchés » : un homme fait une chose la nuit, Allah la couvre, puis au matin il dit « j’ai fait ceci et cela ».'), ref: t('Bukhari 6069, Muslim 2990', 'البخاري ٦٠٦٩، مسلم ٢٩٩٠', 'Boukhari 6069, Mouslim 2990') } },
                { tip: t('If Allah has covered you, cover yourself: repent between you and Him, do not tell people, and do not despair. Cut the road you came by, and replace it with good.', 'إن سترك الله فاستر نفسك: تُب فيما بينك وبينه، ولا تحدّث الناس، ولا تيأس. واقطع الطريق الذي جئت منه، وأبدله بالخير.', 'Si Allah vous a couvert, couvrez-vous : repentez-vous entre vous et Lui, ne le dites pas aux gens, et ne désespérez pas. Coupez la route par laquelle vous êtes venu, et remplacez-la par le bien.'), icon: 'favorite' },
                { links: [{ href: '/salat-at-tawba/', icon: 'restart_alt', label: t('The prayer of repentance', 'صلاة التوبة', 'La prière du repentir') }, { href: '/al-kabair/', icon: 'warning', label: t('The major sins', 'الكبائر', 'Les grands péchés') }] }
            ]
        }
    ]
};

makeGuideApp('zina', DOC, { ar: 'ولا تقربوا الزنى', en: 'Do not come near zina', fr: 'N’approchez pas la fornication' }, { saveProgress });
