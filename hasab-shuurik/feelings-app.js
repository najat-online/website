import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// What to read for how you feel (حسب شعورك): eight feelings, each with a verse (from /api/quran), an authentic hadith or
// duʿa, a few things to do now, and the pages that go further. The chips at the top jump to a feeling (#anxious…).
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const L = (href, icon, en, ar, fr) => ({ href, icon, label: t(en, ar, fr) });

const DOC = {
    lead: t('Choose how you feel right now: a verse, a word of the Prophet ﷺ, and something to do in the next five minutes.',
        'اختر ما تشعر به الآن: آية، وكلمة من النبي ﷺ، وشيء تفعله في الدقائق الخمس القادمة.',
        'Choisis ce que tu ressens maintenant : un verset, une parole du Prophète ﷺ, et quelque chose à faire dans les cinq prochaines minutes.'),
    sections: [
        {
            id: 'anxious', icon: 'psychology_alt', title: t('Anxious, worried', 'قلق، مهموم', 'Anxieux, inquiet'),
            blocks: [
                { verse: [13, 28] },
                H('He ﷺ often said: “O Allah, I seek refuge in You from worry and grief, from helplessness and laziness, from miserliness and cowardice, from the burden of debt and from being overpowered by men.”',
                    'كان ﷺ يكثر أن يقول: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ».',
                    'Il ﷺ disait souvent : « Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l’impuissance et la paresse, l’avarice et la lâcheté, le poids de la dette et la domination des hommes. »',
                    t('Bukhari 6369', 'البخاري ٦٣٦٩', 'Boukhari 6369')),
                { list: [
                    t('Make wudu and pray two rakʿas: tell Allah what worries you, in your own words, in sujud.', 'توضأ وصلِّ ركعتين، وأخبر الله بما يهمّك بكلماتك في السجود.', 'Fais tes ablutions et prie deux rakʿas : dis à Allah ce qui t’inquiète, avec tes mots, en sujud.'),
                    t('Write the worry in your duʿa list, then do the one step that is in your hands today.', 'اكتب همّك في قائمة دعواتك، ثم افعل الخطوة الواحدة التي في يدك اليوم.', 'Écris ton souci dans ta liste d’invocations, puis fais le seul pas qui est entre tes mains aujourd’hui.')
                ] },
                { links: [
                    L('/al-hamm-wal-huzn/', 'cloud', 'Worry and grief', 'الهم والحزن', 'Le souci et la tristesse'),
                    L('/at-tawakkul/', 'shield', 'Trust in Allah', 'التوكل', 'La confiance en Allah'),
                    L('/daawati/', 'front_hand', 'My duʿa list', 'دعواتي', 'Mes invocations')
                ] }
            ]
        },
        {
            id: 'sad', icon: 'sentiment_dissatisfied', title: t('Sad', 'حزين', 'Triste'),
            blocks: [
                { verse: [94, 5, 6] },
                H('“No fatigue, illness, worry, grief, harm or sorrow befalls a Muslim, not even a thorn that pricks him, but Allah wipes away some of his sins by it.”',
                    '«مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ، وَلَا هَمٍّ وَلَا حُزْنٍ وَلَا أَذًى وَلَا غَمٍّ، حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ».',
                    '« Aucune fatigue, maladie, souci, tristesse, mal ou peine n’atteint le musulman, pas même une épine qui le pique, sans qu’Allah n’efface par cela une part de ses péchés. »',
                    t('Bukhari 5641', 'البخاري ٥٦٤١', 'Boukhari 5641')),
                H('The duʿa of Yunus in the belly of the whale, «لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ»: “No Muslim ever calls with it for anything but Allah answers him.”',
                    'دعوة ذي النون إذ دعا وهو في بطن الحوت: «لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ»، «لَمْ يَدْعُ بِهَا رَجُلٌ مُسْلِمٌ فِي شَيْءٍ قَطُّ إِلَّا اسْتَجَابَ اللَّهُ لَهُ».',
                    'L’invocation de Younous dans le ventre de la baleine, «لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ» : « Aucun musulman ne l’invoque pour quoi que ce soit sans qu’Allah ne l’exauce. »',
                    t('al-Tirmidhi 3505', 'الترمذي ٣٥٠٥', 'at-Tirmidhi 3505')),
                { links: [
                    L('/dua-yunus/', 'water', 'The duʿa of Yunus', 'دعاء يونس', 'L’invocation de Younous'),
                    L('/as-sabr-war-rida/', 'spa', 'Patience', 'الصبر والرضا', 'La patience'),
                    L('/tatyib-al-khawatir/', 'favorite', 'Mending hearts', 'تطييب الخواطر', 'Réconforter les cœurs')
                ] }
            ]
        },
        {
            id: 'angry', icon: 'mood_bad', title: t('Angry', 'غاضب', 'En colère'),
            blocks: [
                { verse: [3, 133, 134] },
                H('“The strong one is not the one who throws others down; the strong one is he who controls himself when angry.”',
                    '«لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ».',
                    '« Le fort n’est pas celui qui terrasse les autres ; le fort est celui qui se maîtrise dans la colère. »',
                    t('Bukhari 6114', 'البخاري ٦١١٤', 'Boukhari 6114')),
                { list: [
                    t('Say «أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ» (Bukhari 3282).', 'قل: «أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ» (البخاري ٣٢٨٢).', 'Dis «أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ» (Boukhari 3282).'),
                    t('If you are standing, sit down; if that is not enough, lie down (Abu Dawud 4782).', 'إن كنت قائمًا فاجلس، فإن لم يذهب فاضطجع (أبو داود ٤٧٨٢).', 'Si tu es debout, assieds-toi ; si cela ne suffit pas, allonge-toi (Abou Dawoud 4782).'),
                    t('Say nothing and send nothing until it passes.', 'لا تقل شيئًا ولا ترسل شيئًا حتى يهدأ.', 'Ne dis rien et n’envoie rien avant que cela passe.')
                ] },
                { links: [L('/tahdiat-al-ghadab/', 'self_improvement', 'Calming anger', 'تهدئة الغضب', 'Apaiser la colère')] }
            ]
        },
        {
            id: 'afraid', icon: 'warning', title: t('Afraid', 'خائف', 'Effrayé'),
            blocks: [
                { verse: [3, 173, 174] },
                H('«حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ»: Ibrahim said it when he was thrown into the fire, and Muhammad ﷺ said it when they were told: the people have gathered against you.',
                    '«حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ» قالها إبراهيم عليه السلام حين أُلقي في النار، وقالها محمد ﷺ حين قالوا: إن الناس قد جمعوا لكم.',
                    '«حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ» : Ibrahim l’a dite quand il fut jeté dans le feu, et Muhammad ﷺ l’a dite quand on leur dit : les gens se sont rassemblés contre vous.',
                    t('Bukhari 4563', 'البخاري ٤٥٦٣', 'Boukhari 4563')),
                H('When he ﷺ feared a people, he said: “O Allah, we place You before them, and we seek refuge in You from their evil.”',
                    'كان ﷺ إذا خاف قومًا قال: «اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ، وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ».',
                    'Quand il ﷺ craignait des gens, il disait : « Ô Allah, nous Te plaçons face à eux, et nous cherchons refuge auprès de Toi contre leur mal. »',
                    t('Abu Dawud 1537', 'أبو داود ١٥٣٧', 'Abou Dawoud 1537')),
                { links: [
                    L('/al-arbaun-fil-istiadhat/', 'shield', 'Seeking refuge', 'الاستعاذات', 'Chercher refuge'),
                    L('/ar-ruqya-ash-shariyya/', 'healing', 'Ruqya', 'الرقية الشرعية', 'La roqya'),
                    L('/al-khawf-war-raja/', 'balance', 'Fear and hope', 'الخوف والرجاء', 'La crainte et l’espoir')
                ] }
            ]
        },
        {
            id: 'guilty', icon: 'heart_broken', title: t('Guilty, after a sin', 'مذنب، بعد معصية', 'Coupable, après un péché'),
            blocks: [
                { verse: [39, 53] },
                H('“Allah stretches out His hand by night so that the one who sinned by day may repent, and stretches out His hand by day so that the one who sinned by night may repent, until the sun rises from the west.”',
                    '«إِنَّ اللَّهَ عَزَّ وَجَلَّ يَبْسُطُ يَدَهُ بِاللَّيْلِ لِيَتُوبَ مُسِيءُ النَّهَارِ، وَيَبْسُطُ يَدَهُ بِالنَّهَارِ لِيَتُوبَ مُسِيءُ اللَّيْلِ، حَتَّى تَطْلُعَ الشَّمْسُ مِنْ مَغْرِبِهَا».',
                    '« Allah tend Sa main la nuit pour que se repente celui qui a péché le jour, et tend Sa main le jour pour que se repente celui qui a péché la nuit, jusqu’à ce que le soleil se lève à l’ouest. »',
                    t('Muslim 2759', 'مسلم ٢٧٥٩', 'Mouslim 2759')),
                { list: [
                    t('Stop, regret it, and resolve not to go back: that is repentance. Return any right you took.', 'أقلع، واندم، واعزم ألا تعود: تلك التوبة. ورُدّ الحق إن أخذت حقًّا.', 'Arrête, regrette, et décide de ne pas recommencer : c’est le repentir. Rends tout droit que tu as pris.'),
                    t('Say the master of istighfar (Bukhari 6306), and follow the sin with a good deed.', 'قل سيد الاستغفار (البخاري ٦٣٠٦)، وأتبع السيئة الحسنة.', 'Dis le maître de l’istighfar (Boukhari 6306), et fais suivre le péché d’une bonne action.')
                ] },
                { links: [
                    L('/at-tawba/', 'restart_alt', 'Repentance', 'التوبة', 'Le repentir'),
                    L('/sayyid-al-istighfar/', 'water_drop', 'The master of istighfar', 'سيد الاستغفار', 'Le maître de l’istighfar'),
                    L('/salat-at-tawba/', 'self_improvement', 'The prayer of repentance', 'صلاة التوبة', 'La prière du repentir')
                ] }
            ]
        },
        {
            id: 'grateful', icon: 'sentiment_very_satisfied', title: t('Happy, grateful', 'سعيد، شاكر', 'Heureux, reconnaissant'),
            blocks: [
                { verse: [14, 7] },
                H('“How wonderful the affair of the believer: all of it is good. If something good befalls him he is thankful, and that is good for him; if harm befalls him he is patient, and that is good for him.”',
                    '«عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ… إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ».',
                    '« Étonnante est l’affaire du croyant : tout est bien pour lui. S’il lui arrive un bien, il remercie, et c’est un bien pour lui ; s’il lui arrive un mal, il patiente, et c’est un bien pour lui. »',
                    t('Muslim 2999', 'مسلم ٢٩٩٩', 'Mouslim 2999')),
                { list: [
                    t('When good news came, he ﷺ fell into sujud in thanks to Allah (Abu Dawud 2774).', 'كان ﷺ إذا جاءه أمر سرور أو بُشّر به خرّ ساجدًا شكرًا لله (أبو داود ٢٧٧٤).', 'Quand une bonne nouvelle lui parvenait, il ﷺ tombait en sujud pour remercier Allah (Abou Dawoud 2774).'),
                    t('Write it in your gratitude journal, and share some of the good with someone.', 'اكتبها في دفتر الشكر، وأشرك أحدًا في شيء من خيرها.', 'Écris-le dans ton journal de gratitude, et partage un peu de ce bien avec quelqu’un.')
                ] },
                { links: [
                    L('/ash-shukr/', 'favorite', 'Gratitude', 'الشكر', 'La gratitude'),
                    L('/sijill-as-sadaqat/', 'volunteer_activism', 'My sadaqa log', 'سجلّ صدقاتي', 'Mon journal d’aumônes')
                ] }
            ]
        },
        {
            id: 'lonely', icon: 'person', title: t('Lonely', 'وحيد', 'Seul'),
            blocks: [
                { verse: [2, 186] },
                H('Allah says: “I am as My servant thinks of Me, and I am with him when he remembers Me. If he remembers Me in himself, I remember him in Myself; if he remembers Me in a gathering, I remember him in a gathering better than it.”',
                    'يقول الله تعالى: «أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي، فَإِنْ ذَكَرَنِي فِي نَفْسِهِ ذَكَرْتُهُ فِي نَفْسِي، وَإِنْ ذَكَرَنِي فِي مَلَإٍ ذَكَرْتُهُ فِي مَلَإٍ خَيْرٍ مِنْهُمْ».',
                    'Allah dit : « Je suis tel que Mon serviteur pense de Moi, et Je suis avec lui quand il se souvient de Moi. S’il se souvient de Moi en lui-même, Je Me souviens de lui en Moi-même ; s’il se souvient de Moi dans une assemblée, Je Me souviens de lui dans une assemblée meilleure. »',
                    t('Bukhari 7405', 'البخاري ٧٤٠٥', 'Boukhari 7405')),
                { list: [
                    t('Pray the next prayer at the mosque, with people.', 'صلِّ الصلاة القادمة في المسجد مع الناس.', 'Prie la prochaine prière à la mosquée, avec les gens.'),
                    t('Call a relative or a friend now: someone on your family list is perhaps waiting.', 'اتصل الآن بقريب أو صديق: لعل أحدًا في قائمة أقاربك ينتظر.', 'Appelle maintenant un proche ou un ami : quelqu’un de ta liste attend peut-être.')
                ] },
                { links: [
                    L('/sijill-as-sila/', 'diversity_1', 'Keeping in touch', 'سجلّ صلة الرحم', 'Garder le lien'),
                    L('/al-mashy-ilal-masjid/', 'mosque', 'Walking to the mosque', 'المشي إلى المسجد', 'Marcher vers la mosquée')
                ] }
            ]
        },
        {
            id: 'weak', icon: 'battery_low', title: t('Without drive, iman low', 'فاتر، ضعيف الإيمان', 'Sans élan, la foi basse'),
            blocks: [
                { verse: [29, 69] },
                H('“The most beloved of deeds to Allah are the most regular, even if they are few.”',
                    '«أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ».',
                    '« Les actes les plus aimés d’Allah sont les plus réguliers, même s’ils sont peu nombreux. »',
                    t('Bukhari 6464, Muslim 783', 'البخاري ٦٤٦٤، مسلم ٧٨٣', 'Boukhari 6464, Mouslim 783')),
                { list: [
                    t('Do not wait to feel like it: choose one small deed and do it today (a page, two rakʿas, a dhikr).', 'لا تنتظر النشاط: اختر عملًا صغيرًا واحدًا وافعله اليوم (صفحة، ركعتين، ذكرًا).', 'N’attends pas d’en avoir envie : choisis un petit acte et fais-le aujourd’hui (une page, deux rakʿas, un dhikr).'),
                    t('Keep the five prayers on time first: everything else is built on them.', 'حافظ على الصلوات الخمس في وقتها أولًا: عليها يُبنى كل شيء.', 'Garde d’abord les cinq prières à l’heure : tout le reste se construit dessus.')
                ] },
                { links: [
                    L('/al-wird-al-yawmi/', 'today', 'My daily wird', 'الورد اليومي', 'Mon wird quotidien'),
                    L('/tazkiyat-an-nafs/', 'spa', 'Purifying the soul', 'تزكية النفس', 'Purifier l’âme'),
                    L('/tariq-al-mutaallim/', 'route', 'The learner’s path', 'طريق المتعلّم', 'Le chemin de l’apprenant')
                ] }
            ]
        },
        {
            id: 'help', icon: 'support', title: t('When it lasts', 'إذا طال', 'Quand cela dure'),
            blocks: [
                { p: t('Worship comforts the heart, and seeking treatment is part of trusting Allah, not against it. If sadness, fear or anxiety lasts for weeks and weighs on your sleep, your work or your family, speak to someone you trust and see a doctor. If you think of harming yourself, call your local emergency number now.',
                    'العبادة تسكّن القلب، وطلب العلاج من التوكل لا ينافيه. فإن دام الحزن أو الخوف أو القلق أسابيع وأثقل نومك أو عملك أو أهلك، فكلّم من تثق به وراجع طبيبًا. وإن خطر لك أن تؤذي نفسك فاتصل برقم الطوارئ في بلدك الآن.',
                    'L’adoration apaise le cœur, et se soigner fait partie de la confiance en Allah, sans la contredire. Si la tristesse, la peur ou l’angoisse durent des semaines et pèsent sur ton sommeil, ton travail ou ta famille, parle à quelqu’un de confiance et consulte un médecin. Si tu penses à te faire du mal, appelle maintenant le numéro d’urgence de ton pays.') },
                { links: [
                    L('/adiya-hasab-al-hal/', 'menu_book', 'Duʿas by need', 'أدعية حسب الحال', 'Invocations selon le besoin'),
                    L('/al-ibtila/', 'landscape', 'Trials', 'الابتلاء', 'Les épreuves')
                ] }
            ]
        }
    ]
};

makeGuideApp('feelings', DOC, { ar: 'حسب شعورك', en: 'How do you feel?', fr: 'Comment te sens-tu ?' }, { saveProgress });
