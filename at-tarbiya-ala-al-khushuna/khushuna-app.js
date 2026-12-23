import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Raising children without softness (tanaʿʿum): the Sunnah of a simple life, ʿUmar's “ikhshawshinu wa
// tamaʿdadu”, strength of body and of speech (eloquence), practical ideas, and the balance with mercy and
// enjoying what is lawful. Hadith numbers checked in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('A child who has everything at once and never meets hardship grows up fragile. The Sunnah raises children strong in body, firm in character and clear in speech, without harshness and without depriving them of what Allah made lawful.',
        'الطفل الذي يُعطى كل شيء فورًا ولا يلقى مشقة يكبر هشًّا. والسنة تربّي الأبناء أقوياء الأبدان، أشدّاء الطباع، فصحاء الألسنة، بلا قسوة ولا حرمان مما أحلّ الله.',
        'Un enfant qui reçoit tout tout de suite et ne rencontre jamais de difficulté grandit fragile. La Sunna élève des enfants forts de corps, fermes de caractère et clairs dans leur parole, sans dureté et sans les priver de ce qu’Allah a permis.'),
    sections: [
        {
            id: 'sunnah', icon: 'history_edu', title: t('Beware of soft living', 'إياكم والتنعم', 'Gardez-vous de la vie molle'),
            blocks: [
                H('ʿUmar wrote to his army in Azerbaijan: “… and beware of soft living, of the dress of the people of shirk, and of wearing silk.”', 'كتب عمر إلى جيشه بأذربيجان: «… وَإِيَّاكُمْ وَالتَّنَعُّمَ، وَزِيَّ أَهْلِ الشِّرْكِ، وَلَبُوسَ الْحَرِيرِ».', 'ʿOumar écrivit à son armée en Azerbaïdjan : « … et gardez-vous de la vie molle, de l’habit des gens du shirk, et de porter la soie. »', t('Muslim 2069', 'مسلم ٢٠٦٩', 'Mouslim 2069')),
                H('“Do you not hear? Do you not hear? Simplicity (badhādha) is part of faith, simplicity is part of faith.”', '«أَلَا تَسْمَعُونَ؟ أَلَا تَسْمَعُونَ؟ إِنَّ الْبَذَاذَةَ مِنَ الْإِيمَانِ، إِنَّ الْبَذَاذَةَ مِنَ الْإِيمَانِ».', '« N’entendez-vous pas ? N’entendez-vous pas ? La simplicité (badhâdha) fait partie de la foi, la simplicité fait partie de la foi. »', t('Abu Dawud 4161 (Abu Umama al-Harithi)', 'أبو داود ٤١٦١ (أبو أمامة الحارثي)', 'Abou Daoud 4161 (Abou Oumama al-Harithi)')),
                { p: t('A Companion said: “The Messenger of Allah ﷺ used to forbid us much pampering (al-irfāh)”, and that he told them to go barefoot at times (Abu Dawud 4160). Muʿadh reported: “Beware of soft living, for the servants of Allah are not those who live softly” (Ahmad; graded hasan by al-Albani).',
                    'قال أحد الصحابة: «كَانَ رَسُولُ اللَّهِ ﷺ يَنْهَانَا عَنْ كَثِيرٍ مِنَ الْإِرْفَاهِ»، وكان يأمرهم أن يحتفوا أحيانًا (أبو داود ٤١٦٠). وعن معاذ: «إِيَّاكَ وَالتَّنَعُّمَ، فَإِنَّ عِبَادَ اللَّهِ لَيْسُوا بِالْمُتَنَعِّمِينَ» (أحمد، وحسّنه الألباني).',
                    'Un Compagnon dit : « Le Messager d’Allah ﷺ nous interdisait beaucoup de confort (al-irfâh) », et il leur disait de marcher pieds nus parfois (Abou Daoud 4160). Muʿadh rapporte : « Garde-toi de la vie molle, car les serviteurs d’Allah ne sont pas ceux qui vivent dans la mollesse » (Ahmad ; jugé hasan par al-Albani).') },
                { p: t('ʿAʾisha said: “We would see three new moons in two months and no fire was lit in the houses of the Messenger of Allah ﷺ”; they lived on dates and water (Bukhari 2567). The best of creation lived simply by choice.',
                    'قالت عائشة: «إِنْ كُنَّا لَنَنْظُرُ إِلَى الْهِلَالِ ثَلَاثَةَ أَهِلَّةٍ فِي شَهْرَيْنِ، وَمَا أُوقِدَتْ فِي أَبْيَاتِ رَسُولِ اللَّهِ ﷺ نَارٌ»، وكانوا يعيشون على التمر والماء (البخاري ٢٥٦٧). فأفضل الخلق عاش بسيطًا باختياره.',
                    'ʿAʾicha dit : « Nous voyions trois croissants en deux mois sans qu’aucun feu ne soit allumé dans les maisons du Messager d’Allah ﷺ » ; ils vivaient de dattes et d’eau (Boukhari 2567). Le meilleur des êtres vivait simplement, par choix.') }
            ]
        },
        {
            id: 'ikhshawshinu', icon: 'hiking', title: t('“Ikhshawshinu”: toughen up', '«اخشوشنوا وتمعددوا»', '« Ikhchawchinou » : endurcissez-vous'),
            blocks: [
                { p: t('ʿUmar used to say: “Toughen up (ikhshawshinū) and live like Maʿadd (tamaʿdadū)”: like Maʿadd ibn ʿAdnan, the ancestor of the Arabs, in his rough life, plain dress and pure Arabic. It is a saying of ʿUmar reported by Ibn Abi Shayba and others; it is also attributed to the Prophet ﷺ with a weak chain.',
                    'كان عمر يقول: «اخْشَوْشِنُوا وَتَمَعْدَدُوا»، أي كونوا كمعدّ بن عدنان جدّ العرب في خشونة عيشه وبساطة لباسه وفصاحة لسانه. وهو من قول عمر، رواه ابن أبي شيبة وغيره، ورُوي مرفوعًا بإسناد ضعيف.',
                    'ʿOumar disait : « Endurcissez-vous (ikhchawchinou) et vivez comme Maʿadd (tamaʿdadou) » : comme Maʿadd ibn ʿAdnan, l’ancêtre des Arabes, dans sa vie rude, son habit simple et son arabe pur. C’est une parole de ʿOumar rapportée par Ibn Abi Chayba et d’autres ; elle est aussi attribuée au Prophète ﷺ avec une chaîne faible.') },
                H('“The strong believer is better and more beloved to Allah than the weak believer, and in both there is good. Be keen on what benefits you, seek Allah’s help, and do not give up.”', '«الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ، احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجِزْ».', '« Le croyant fort est meilleur et plus aimé d’Allah que le croyant faible, et en chacun il y a du bien. Recherche ce qui t’est utile, demande l’aide d’Allah et ne baisse pas les bras. »', t('Muslim 2664 (Abu Hurayra)', 'مسلم ٢٦٦٤ (أبو هريرة)', 'Mouslim 2664 (Abou Hourayra)')),
                H('He ﷺ passed by men of Aslam competing in archery and said: “Shoot, children of Ismaʿil, for your father was an archer.”', 'مرّ ﷺ على نفر من أسلم ينتضلون فقال: «ارْمُوا بَنِي إِسْمَاعِيلَ، فَإِنَّ أَبَاكُمْ كَانَ رَامِيًا».', 'Il ﷺ passa près d’hommes d’Aslam qui s’exerçaient au tir et dit : « Tirez, fils d’Ismaʿil, car votre père était archer. »', t('Bukhari 2899 (Salama ibn al-Akwaʿ)', 'البخاري ٢٨٩٩ (سلمة بن الأكوع)', 'Boukhari 2899 (Salama ibn al-Akwaʿ)')),
                { p: t('Strength is also of the soul: “The strong one is not the one who wrestles others down, but the one who controls himself when angry” (Muslim 2609).', 'والقوة قوة النفس أيضًا: «لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ» (مسلم ٢٦٠٩).', 'La force est aussi celle de l’âme : « Le fort n’est pas celui qui terrasse les autres, mais celui qui se maîtrise dans la colère » (Mouslim 2609).') }
            ]
        },
        {
            id: 'fasaha', icon: 'record_voice_over', title: t('Clear, eloquent speech', 'الفصاحة', 'Une parole claire et éloquente'),
            blocks: [
                { p: t('The Arabs of Mecca sent their babies to the desert tribes to grow strong and to learn the purest Arabic. So the Prophet ﷺ was nursed among Banu Saʿd, with Halima, and grew up the most eloquent of the Arabs.',
                    'كان أهل مكة يرسلون أطفالهم إلى البادية لتقوى أبدانهم ويتعلّموا أفصح العربية، فاسترضع النبي ﷺ في بني سعد عند حليمة، ونشأ أفصح العرب.',
                    'Les Arabes de La Mecque envoyaient leurs bébés chez les tribus du désert pour qu’ils grandissent forts et apprennent l’arabe le plus pur. Ainsi le Prophète ﷺ fut allaité chez les Banou Saʿd, auprès de Halima, et grandit le plus éloquent des Arabes.') },
                H('“Some eloquence is like magic.”', '«إِنَّ مِنَ الْبَيَانِ لَسِحْرًا».', '« Il y a de l’éloquence qui est comme de la magie. »', t('Bukhari 5146 (Ibn ʿUmar)', 'البخاري ٥١٤٦ (ابن عمر)', 'Boukhari 5146 (Ibn ʿOumar)')),
                { p: t('When the Prophet ﷺ asked which tree is like the Muslim, the young Ibn ʿUmar knew it was the palm but kept quiet out of shyness; his father ʿUmar told him he would have loved him to speak (Bukhari 61). Teach your child to speak up, politely, among adults.',
                    'لما سأل النبي ﷺ عن الشجرة التي مثلها مثل المسلم، عرف ابن عمر الصغير أنها النخلة فسكت حياءً، فقال له أبوه عمر إنه كان يحب لو قالها (البخاري ٦١). فعلّم ابنك أن يتكلّم بأدب بين الكبار.',
                    'Quand le Prophète ﷺ demanda quel arbre ressemble au musulman, le jeune Ibn ʿOumar savait que c’était le palmier mais se tut par timidité ; son père ʿOumar lui dit qu’il aurait aimé qu’il parle (Boukhari 61). Apprends à ton enfant à prendre la parole, poliment, parmi les adultes.') },
                { list: [
                    t('Quran memorisation and recitation: the best school of language.', 'حفظ القرآن وتلاوته: خير مدرسة للغة.', 'La mémorisation et la récitation du Coran : la meilleure école de langue.'),
                    t('Read stories to them in good Arabic (or your language at its best), and let them retell them.', 'اقرأ لهم القصص بعربية سليمة، ودعهم يعيدون روايتها.', 'Lis-leur des histoires dans un bon arabe (ou ta langue à son meilleur), et laisse-les les raconter à leur tour.'),
                    t('Let them greet guests, answer for themselves, and give a short talk at home.', 'دعهم يستقبلون الضيوف، ويجيبون عن أنفسهم، ويلقون كلمة قصيرة في البيت.', 'Laisse-les accueillir les invités, répondre pour eux-mêmes, et faire un petit exposé à la maison.'),
                    t('Fewer screens, more conversation at the table.', 'شاشات أقل، وحديث أكثر على المائدة.', 'Moins d’écrans, plus de conversation à table.')
                ] }
            ]
        },
        {
            id: 'how', icon: 'checklist', title: t('In practice', 'عمليًّا', 'En pratique'),
            blocks: [
                { cards: [
                    { icon: 'directions_run', title: t('Body', 'البدن', 'Le corps'), text: t('Walking, swimming, archery, riding, games outdoors in heat and cold; sleeping early, rising for Fajr.', 'المشي والسباحة والرمي والركوب، واللعب في الخارج في الحر والبرد، والنوم مبكرًا والقيام للفجر.', 'Marche, natation, tir à l’arc, équitation, jeux dehors par chaud et froid ; se coucher tôt, se lever pour le Fajr.') },
                    { icon: 'restaurant', title: t('Food and things', 'الطعام والأشياء', 'Nourriture et objets'), text: t('Simple food, eaten without complaint; not every wish granted at once; looking after their things instead of replacing them.', 'طعام بسيط يؤكل بلا تذمّر، ولا تُلبّى كل رغبة فورًا، والعناية بأغراضهم بدل استبدالها.', 'Une nourriture simple, mangée sans se plaindre ; tous les désirs ne sont pas exaucés tout de suite ; prendre soin de leurs affaires au lieu de les remplacer.') },
                    { icon: 'cleaning_services', title: t('Work', 'العمل', 'Le travail'), text: t('Chores by age, earning a little before spending, carrying their own bag and helping the family.', 'أعمال البيت بحسب العمر، وكسب شيء قبل الإنفاق، وحمل حقيبته ومساعدة أهله.', 'Des tâches selon l’âge, gagner un peu avant de dépenser, porter son propre sac et aider la famille.') },
                    { icon: 'nights_stay', title: t('Patience', 'الصبر', 'La patience'), text: t('Fasting step by step, camping and travel, waiting their turn, finishing what they start.', 'التدرّب على الصيام، والرحلات والتخييم، وانتظار الدور، وإتمام ما بدؤوه.', 'Le jeûne pas à pas, le camping et les voyages, attendre son tour, finir ce qu’on commence.') }
                ] }
            ]
        },
        {
            id: 'balance', icon: 'balance', title: t('Not harshness', 'لا قسوة', 'Pas la dureté'),
            blocks: [
                H('“Allah loves to see the trace of His blessing on His servant.”', '«إِنَّ اللَّهَ يُحِبُّ أَنْ يُرَى أَثَرُ نِعْمَتِهِ عَلَى عَبْدِهِ».', '« Allah aime voir la trace de Son bienfait sur Son serviteur. »', t('Tirmidhi 2819', 'الترمذي ٢٨١٩', 'Tirmidhi 2819')),
                { list: [
                    t('Toughness is not cruelty: mercy, kisses and play remain (Bukhari 5997).', 'الخشونة ليست قسوة: الرحمة والتقبيل واللعب باقية (البخاري ٥٩٩٧).', 'L’endurance n’est pas la cruauté : la miséricorde, les baisers et le jeu demeurent (Boukhari 5997).'),
                    t('Not stinginess: give them what they need and what is good, in measure — “Say: who has forbidden the adornment of Allah?” (7:32).', 'وليست بخلًا: أعطهم حاجتهم والطيب باعتدال ﴿قُلْ مَنْ حَرَّمَ زِينَةَ اللَّهِ﴾ (الأعراف ٣٢).', 'Ni l’avarice : donne-leur ce dont ils ont besoin et ce qui est bon, avec mesure — « Dis : qui a interdit la parure d’Allah ? » (7:32).'),
                    t('The aim is a child who enjoys blessings with gratitude and can live without them with patience.', 'والغاية ولد يتمتع بالنعمة شاكرًا، ويستغني عنها صابرًا.', 'Le but : un enfant qui profite des bienfaits avec gratitude et sait s’en passer avec patience.')
                ] },
                { links: [
                    { href: '/tarbiyat-al-abna/', icon: 'escalator_warning', label: t('Raising children', 'تربية الأبناء', 'Élever ses enfants') },
                    { href: '/az-zuhd/', icon: 'eco', label: t('Zuhd', 'الزهد', 'Le zouhd') },
                    { href: '/adab-al-atfal/', icon: 'child_care', label: t('Manners for children', 'آداب الأطفال', 'Les bonnes manières pour enfants') }
                ] }
            ]
        }
    ]
};

makeGuideApp('khushuna', DOC, { ar: 'اخشوشنوا: التربية على الخشونة', en: 'No soft living: raising children tough', fr: 'Pas de vie molle : élever des enfants endurants' }, { saveProgress });
