import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Prostration (السجود): its virtue (Muslim 482, 488, 489), how to prostrate (Bukhari 812) and what to say (Muslim 772,
// 483), then the prostrations outside the prayer's rakʿas: forgetfulness (Muslim 571), recitation (Bukhari 1077,
// Muslim 575; its fifteen places) and thanks (Abu Dawud 2774); and that it is for Allah alone (41:37).
const DOC = {
    lead: t('“Prostrate and draw near” (96:19). The closest a servant is to his Lord is when he prostrates.',
        '﴿وَاسْجُدْ وَاقْتَرِبْ﴾ (العلق: ١٩). أقرب ما يكون العبد من ربه وهو ساجد.',
        '« Prosterne-toi et rapproche-toi » (96:19). Le serviteur n’est jamais aussi proche de son Seigneur que prosterné.'),
    sections: [
        {
            id: 'virtue', icon: 'favorite', title: t('Its virtue', 'فضل السجود', 'Son mérite'),
            blocks: [
                { hadith: { text: t('“The closest a servant is to his Lord is when he is prostrating, so make much duʿa.”', '«أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ، فَأَكْثِرُوا الدُّعَاءَ».', '« Le serviteur n’est jamais aussi proche de son Seigneur que prosterné : multipliez donc les invocations. »'), ref: t('Muslim 482 (Abu Hurayra)', 'مسلم ٤٨٢ (أبو هريرة)', 'Mouslim 482 (Abou Hourayra)') } },
                { hadith: { text: t('“Prostrate much, for you do not prostrate to Allah once but He raises you by it a degree and removes from you a sin.”', '«عَلَيْكَ بِكَثْرَةِ السُّجُودِ لِلَّهِ، فَإِنَّكَ لَا تَسْجُدُ لِلَّهِ سَجْدَةً إِلَّا رَفَعَكَ اللَّهُ بِهَا دَرَجَةً، وَحَطَّ عَنْكَ بِهَا خَطِيئَةً».', '« Multiplie les prosternations pour Allah, car tu ne te prosternes pas une fois sans qu’Allah ne t’élève d’un degré et n’efface de toi un péché. »'), ref: t('Muslim 488 (Thawban)', 'مسلم ٤٨٨ (ثوبان)', 'Mouslim 488 (Thawban)') } },
                { p: t('Rabiʿa ibn Kaʿb asked to be his companion in Paradise. He ﷺ said: “Then help me for yourself with much prostration” (Muslim 489).',
                    'سأل ربيعة بن كعب النبيَّ ﷺ مرافقته في الجنة، فقال: «فأعنّي على نفسك بكثرة السجود» (مسلم ٤٨٩).',
                    'Rabiʿa ibn Kaʿb demanda à être son compagnon au Paradis. Il ﷺ dit : « Aide-moi donc pour toi-même par de nombreuses prosternations » (Mouslim 489).') }
            ]
        },
        {
            id: 'how', icon: 'accessibility_new', title: t('How to prostrate', 'كيف تسجد', 'Comment se prosterner'),
            blocks: [
                { hadith: { text: t('“I have been commanded to prostrate on seven bones: the forehead — and he pointed to his nose — the two hands, the two knees and the ends of the two feet.”', '«أُمِرْتُ أَنْ أَسْجُدَ عَلَى سَبْعَةِ أَعْظُمٍ: عَلَى الْجَبْهَةِ — وَأَشَارَ بِيَدِهِ عَلَى أَنْفِهِ — وَالْيَدَيْنِ، وَالرُّكْبَتَيْنِ، وَأَطْرَافِ الْقَدَمَيْنِ».', '« Il m’a été ordonné de me prosterner sur sept os : le front — et il montra son nez —, les deux mains, les deux genoux et le bout des deux pieds. »'), ref: t('Bukhari 812 (Ibn ʿAbbas)', 'البخاري ٨١٢ (ابن عباس)', 'Boukhari 812 (Ibn ʿAbbas)') } },
                { list: [
                    t('Arms away from the sides and forearms off the ground: “Do not spread your forearms like a dog” (Bukhari 822, Muslim 493).', 'جافِ عضديك عن جنبيك، وارفع ذراعيك عن الأرض: «ولا يبسط أحدكم ذراعيه انبساط الكلب» (البخاري ٨٢٢، مسلم ٤٩٣).', 'Bras écartés des flancs et avant-bras décollés du sol : « Qu’aucun de vous n’étale ses avant-bras comme le chien » (Boukhari 822, Mouslim 493).'),
                    t('Hands flat, fingers together and pointing to the qibla, level with the shoulders or the ears.', 'الكفان مبسوطتان مضمومتا الأصابع نحو القبلة، حذو المنكبين أو الأذنين.', 'Mains à plat, doigts serrés tournés vers la qibla, au niveau des épaules ou des oreilles.'),
                    t('Toes bent towards the qibla; stay still until each bone has settled.', 'أطراف أصابع القدمين نحو القبلة، واطمئن حتى يستقرّ كل عضو.', 'Orteils repliés vers la qibla ; reste immobile jusqu’à ce que chaque os soit posé.')
                ] },
                { p: t('Say «Subhana Rabbiya al-Aʿla» three times or more (Muslim 772), and ask: «O Allah, forgive me all my sins, the small and the great, the first and the last, the open and the secret» (Muslim 483). Make duʿa in any language in a voluntary prayer; do not recite the Quran in it (Muslim 479).',
                    'قل: «سبحان ربي الأعلى» ثلاثاً فأكثر (مسلم ٧٧٢)، وادعُ: «اللهم اغفر لي ذنبي كله، دقّه وجلّه، وأوله وآخره، وعلانيته وسرّه» (مسلم ٤٨٣). ولا تقرأ فيه القرآن (مسلم ٤٧٩).',
                    'Dis « Soubhana Rabbiya al-Aʿla » trois fois ou plus (Mouslim 772), et demande : « Ô Allah, pardonne-moi tous mes péchés, petits et grands, premiers et derniers, publics et secrets » (Mouslim 483). Ne récite pas le Coran dans la prosternation (Mouslim 479).') }
            ]
        },
        {
            id: 'kinds', icon: 'category', title: t('When to prostrate', 'متى تسجد', 'Quand se prosterner'),
            blocks: [
                { cards: [
                    { icon: 'mosque', title: t('In every rakʿa of the prayer', 'في كل ركعة من الصلاة', 'À chaque rakʿa de la prière'),
                        text: t('Two prostrations in each rakʿa, a pillar of the prayer: “O you who believe, bow and prostrate” (22:77).', 'سجدتان في كل ركعة، وهما ركن من أركان الصلاة: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا ارْكَعُوا وَاسْجُدُوا﴾ (الحج: ٧٧).', 'Deux prosternations à chaque rakʿa, un pilier de la prière : « Ô vous qui croyez, inclinez-vous et prosternez-vous » (22:77).') },
                    { icon: 'help', title: t('Forgetfulness (sujud al-sahw)', 'سجود السهو', 'L’oubli (soujoud as-sahw)'),
                        text: t('Two prostrations at the end of the prayer for something added, left out or doubted: “If one of you doubts in his prayer… let him prostrate twice before the salam” (Muslim 571).', 'سجدتان آخر الصلاة لزيادة أو نقص أو شك: «إذا شك أحدكم في صلاته… ثم يسجد سجدتين قبل أن يسلّم» (مسلم ٥٧١).', 'Deux prosternations à la fin de la prière pour un ajout, un oubli ou un doute : « Si l’un de vous doute dans sa prière… qu’il se prosterne deux fois avant le salam » (Mouslim 571).'),
                        go: [{ href: '/sujud-as-sahw/', label: t('The prostration of forgetfulness', 'سجود السهو', 'La prosternation de l’oubli') }] },
                    { icon: 'menu_book', title: t('Recitation (sujud al-tilawa)', 'سجود التلاوة', 'La récitation (soujoud at-tilawa)'),
                        text: t('One prostration on reading or hearing a verse of prostration, in the prayer or outside it. The Prophet ﷺ prostrated and those with him prostrated (Bukhari 1075, Muslim 575). It is a Sunnah, not an obligation: ʿUmar said, “Allah has not made it obligatory on us, unless we wish” (Bukhari 1077).', 'سجدة واحدة عند قراءة آية سجدة أو سماعها، في الصلاة وخارجها؛ سجد النبي ﷺ وسجد من معه (البخاري ١٠٧٥، مسلم ٥٧٥). وهي سنة غير واجبة: قال عمر: «إن الله لم يفرض علينا السجود إلا أن نشاء» (البخاري ١٠٧٧).', 'Une prosternation en lisant ou en entendant un verset de prosternation, dans la prière ou hors d’elle. Le Prophète ﷺ se prosternait et ceux qui étaient avec lui se prosternaient (Boukhari 1075, Mouslim 575). C’est une sunna, non une obligation : ʿOumar dit : « Allah ne nous l’a pas imposée, sauf si nous le voulons » (Boukhari 1077).') },
                    { icon: 'celebration', title: t('Thanks (sujud al-shukr)', 'سجود الشكر', 'Le remerciement (soujoud ach-choukr)'),
                        text: t('When good news comes or a harm is lifted: “When something that pleased him came to him, he would fall down prostrating in thanks to Allah” (Abu Dawud 2774, Abu Bakra). Kaʿb ibn Malik prostrated when his repentance was accepted (Bukhari 4418).', 'عند نعمة متجدّدة أو اندفاع نقمة: «كان إذا جاءه أمرُ سرورٍ خرّ ساجداً شاكراً لله» (أبو داود ٢٧٧٤، أبو بكرة). وسجد كعب بن مالك لما بُشّر بتوبة الله عليه (البخاري ٤٤١٨).', 'Quand vient une bonne nouvelle ou qu’un mal est écarté : « Quand lui venait une chose qui le réjouissait, il tombait prosterné en remerciement à Allah » (Abou Daoud 2774, Abou Bakra). Kaʿb ibn Malik se prosterna quand son repentir fut accepté (Boukhari 4418).') }
                ] },
                { tip: t('The prostration of recitation and of thanks is a single prostration, with «Allahu akbar», with no tashahhud or salam according to most scholars; being in wudu and facing the qibla is better.',
                    'سجود التلاوة والشكر سجدة واحدة بتكبير، بلا تشهد ولا تسليم عند أكثر العلماء، والأفضل أن تكون على طهارة مستقبلاً القبلة.',
                    'La prosternation de récitation et de remerciement est une seule prosternation, avec « Allahou akbar », sans tachahhoud ni salam selon la plupart des savants ; il est préférable d’être en ablution et face à la qibla.') }
            ]
        },
        {
            id: 'places', icon: 'bookmark', title: t('The verses of prostration', 'مواضع سجود التلاوة', 'Les versets de prosternation'),
            blocks: [
                { p: t('Fifteen places in the mushaf, marked ۩. Scholars differ over two of them, the second in al-Hajj (22:77) and Sad (38:24).',
                    'خمسة عشر موضعاً في المصحف، عليها العلامة ۩، واختلف العلماء في اثنين منها: الثانية في الحج (٢٢:٧٧) وص (٣٨:٢٤).',
                    'Quinze endroits dans le mushaf, marqués ۩. Les savants divergent sur deux d’entre eux : la seconde d’al-Hajj (22:77) et Sad (38:24).') },
                { list: [
                    t('al-Aʿraf 7:206 · al-Raʿd 13:15 · al-Nahl 16:50 · al-Israʾ 17:109 · Maryam 19:58', 'الأعراف ٧:٢٠٦ · الرعد ١٣:١٥ · النحل ١٦:٥٠ · الإسراء ١٧:١٠٩ · مريم ١٩:٥٨', 'al-Aʿraf 7:206 · ar-Raʿd 13:15 · an-Nahl 16:50 · al-Israʾ 17:109 · Maryam 19:58'),
                    t('al-Hajj 22:18 and 22:77 · al-Furqan 25:60 · al-Naml 27:26 · al-Sajda 32:15', 'الحج ٢٢:١٨ و٢٢:٧٧ · الفرقان ٢٥:٦٠ · النمل ٢٧:٢٦ · السجدة ٣٢:١٥', 'al-Hajj 22:18 et 22:77 · al-Fourqan 25:60 · an-Naml 27:26 · as-Sajda 32:15'),
                    t('Sad 38:24 · Fussilat 41:38 · al-Najm 53:62 · al-Inshiqaq 84:21 · al-ʿAlaq 96:19', 'ص ٣٨:٢٤ · فصلت ٤١:٣٨ · النجم ٥٣:٦٢ · الانشقاق ٨٤:٢١ · العلق ٩٦:١٩', 'Sad 38:24 · Fousilat 41:38 · an-Najm 53:62 · al-Inchiqaq 84:21 · al-ʿAlaq 96:19')
                ] },
                { verse: [32, 15] }
            ]
        },
        {
            id: 'only', icon: 'block', title: t('For Allah alone', 'لا سجود إلا لله', 'Pour Allah seul'),
            blocks: [
                { verse: [41, 37] },
                { p: t('Prostration is worship and belongs to Allah alone: not to a person, a grave or anything created. When Muʿadh prostrated to the Prophet ﷺ, he said: “Do not do it” (Ibn Majah 1853).',
                    'السجود عبادة لا تكون إلا لله: لا لإنسان ولا لقبر ولا لمخلوق. ولما سجد معاذ للنبي ﷺ قال: «لا تفعل» (ابن ماجه ١٨٥٣).',
                    'La prosternation est une adoration qui n’appartient qu’à Allah : ni à une personne, ni à une tombe, ni à aucune créature. Quand Muʿadh se prosterna devant le Prophète ﷺ, il dit : « Ne fais pas cela » (Ibn Majah 1853).') },
                { links: [
                    { href: '/al-khushu-fis-salat/', icon: 'center_focus_strong', label: t('Khushu in prayer', 'الخشوع في الصلاة', 'Le khouchouʿ dans la prière') },
                    { href: '/sujud-as-sahw/', icon: 'undo', label: t('Prostration of forgetfulness', 'سجود السهو', 'Prosternation de l’oubli') },
                    { href: '/taallum-as-salat/', icon: 'accessibility_new', label: t('Learn the prayer', 'تعلّم الصلاة', 'Apprendre la prière') }
                ] }
            ]
        }
    ]
};

makeGuideApp('sujud', DOC, { ar: 'السجود', en: 'Prostration', fr: 'La prosternation' }, { saveProgress });
