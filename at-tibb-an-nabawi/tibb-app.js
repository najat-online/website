import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Prophetic medicine: every illness has a cure and seeking it is Sunnah, the remedies named in authentic hadith
// (honey, black seed, ʿajwa, Zamzam, talbina, cupping), ruqya, quarantine and moderation, and a clear word on
// doctors. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const C = (icon, en, ar, fr, ten, tar, tfr) => ({ icon, title: t(en, ar, fr), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('The Prophet ﷺ taught that every illness has a cure, and that seeking it does not contradict trust in Allah. He named some remedies, and above all taught moderation.',
        'علّم النبي ﷺ أن لكل داء دواء، وأن التداوي لا ينافي التوكّل. وسمّى أدوية، وعلّم قبل كل شيء الاعتدال.',
        'Le Prophète ﷺ enseigna que toute maladie a un remède, et que le chercher ne contredit pas la confiance en Allah. Il nomma des remèdes, et enseigna surtout la modération.'),
    sections: [
        {
            id: 'cure', icon: 'healing', title: t('Every illness has a cure', 'لكل داء دواء', 'Toute maladie a un remède'),
            blocks: [
                H('“Allah has not sent down a disease without sending down a cure for it.”', '«مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً».', '« Allah n’a fait descendre aucune maladie sans faire descendre son remède. »', t('Bukhari 5678', 'البخاري ٥٦٧٨', 'Boukhari 5678')),
                { p: t('“Every disease has a remedy; when the right remedy reaches it, it is cured by Allah’s permission” (Muslim 2204). “Seek treatment, servants of Allah” (Abu Dawud 3855, graded sahih).', '«لِكُلِّ دَاءٍ دَوَاءٌ، فَإِذَا أُصِيبَ دَوَاءُ الدَّاءِ بَرَأَ بِإِذْنِ اللَّهِ» (مسلم ٢٢٠٤). و«تَدَاوَوْا عِبَادَ اللَّهِ» (أبو داود ٣٨٥٥، وصححه).', '« Toute maladie a son remède ; quand le bon remède l’atteint, elle guérit par la permission d’Allah » (Mouslim 2204). « Soignez-vous, serviteurs d’Allah » (Abou Daoud 3855, jugé authentique).') }
            ]
        },
        {
            id: 'remedies', icon: 'local_florist', title: t('Remedies he named', 'أدوية ذكرها', 'Remèdes qu’il nomma'),
            blocks: [
                { cards: [
                    C('emoji_nature', 'Honey', 'العسل', 'Le miel', '“In it is healing for people” (16:69). A man’s brother had a stomach complaint; he said: “Give him honey,” again and again, until he was cured (Bukhari 5684).', '«فِيهِ شِفَاءٌ لِّلنَّاسِ» (النحل: ٦٩). اشتكى رجل بطن أخيه فقال: «اسْقِهِ عَسَلًا» مرارًا حتى برأ (البخاري ٥٦٨٤).', '« Il y a en lui une guérison pour les gens » (16:69). Le frère d’un homme souffrait du ventre ; il dit : « Donne-lui du miel », encore et encore, jusqu’à la guérison (Boukhari 5684).'),
                    C('grain', 'Black seed', 'الحبة السوداء', 'La nigelle', '“In the black seed there is healing for every disease except death” (Bukhari 5688).', '«فِي الْحَبَّةِ السَّوْدَاءِ شِفَاءٌ مِنْ كُلِّ دَاءٍ إِلَّا السَّامَ» (البخاري ٥٦٨٨).', '« Dans la nigelle il y a une guérison de toute maladie, sauf la mort » (Boukhari 5688).'),
                    C('nutrition', 'ʿAjwa dates', 'تمر العجوة', 'Les dattes ʿajwa', '“Whoever eats seven ʿajwa dates in the morning, no poison or magic will harm him that day” (Bukhari 5445).', '«مَنْ تَصَبَّحَ كُلَّ يَوْمٍ سَبْعَ تَمَرَاتٍ عَجْوَةً لَمْ يَضُرَّهُ فِي ذَلِكَ الْيَوْمِ سُمٌّ وَلَا سِحْرٌ» (البخاري ٥٤٤٥).', '« Celui qui mange sept dattes ʿajwa le matin, ni poison ni magie ne lui nuira ce jour-là » (Boukhari 5445).'),
                    C('water_drop', 'Zamzam', 'زمزم', 'Zamzam', '“It is blessed; it is food that nourishes” (Muslim 2473).', '«إِنَّهَا مُبَارَكَةٌ، إِنَّهَا طَعَامُ طُعْمٍ» (مسلم ٢٤٧٣).', '« Elle est bénie ; c’est une nourriture qui rassasie » (Mouslim 2473).'),
                    C('soup_kitchen', 'Talbina', 'التلبينة', 'La talbina', 'A soup of barley flour and milk: “it soothes the heart of the sick and takes away some sadness” (Bukhari 5417).', 'حساء من دقيق الشعير واللبن: «التَّلْبِينَةُ مُجِمَّةٌ لِفُؤَادِ الْمَرِيضِ، تَذْهَبُ بِبَعْضِ الْحُزْنِ» (البخاري ٥٤١٧).', 'Une soupe de farine d’orge et de lait : « elle apaise le cœur du malade et ôte un peu de tristesse » (Boukhari 5417).'),
                    C('medical_services', 'Cupping', 'الحجامة', 'La hijama', '“The best of what you treat yourselves with is cupping” (Bukhari 5696). Do it with a trained, clean practitioner.', '«إِنَّ أَمْثَلَ مَا تَدَاوَيْتُمْ بِهِ الْحِجَامَةُ» (البخاري ٥٦٩٦). وتكون عند مختصّ يراعي النظافة.', '« Le meilleur de vos traitements est la hijama » (Boukhari 5696). Chez un praticien formé et hygiénique.'),
                    C('thermostat', 'Fever and water', 'الحمّى والماء', 'La fièvre et l’eau', '“Fever is from the heat of Hell, so cool it with water” (Bukhari 5723).', '«الْحُمَّى مِنْ فَيْحِ جَهَنَّمَ، فَأَبْرِدُوهَا بِالْمَاءِ» (البخاري ٥٧٢٣).', '« La fièvre vient de la chaleur de l’Enfer : refroidissez-la avec de l’eau » (Boukhari 5723).')
                ] }
            ]
        },
        {
            id: 'talbina', icon: 'soup_kitchen', title: t('Talbina: for the sick and the grieving', 'التلبينة: للمريض والمحزون', 'La talbina : pour le malade et l’affligé'),
            blocks: [
                { hadith: { text: t('ʿAʾisha used to prescribe talbina for the sick and for whoever grieves over someone who died, and said: I heard the Messenger of Allah ﷺ say: “Talbina gives rest to the heart of the sick and takes away some sadness.”',
                    'كانت عائشة تأمر بالتلبين للمريض وللمحزون على الهالك، وتقول: إني سمعت رسول الله ﷺ يقول: «إِنَّ التَّلْبِينَةَ تُجِمُّ فُؤَادَ الْمَرِيضِ، وَتَذْهَبُ بِبَعْضِ الْحُزْنِ».',
                    'ʿAïcha prescrivait la talbina au malade et à celui qui pleure un défunt, et disait : j’ai entendu le Messager d’Allah ﷺ dire : « La talbina repose le cœur du malade et emporte une part de la tristesse. »'),
                    ref: t('Bukhari 5689; Muslim 2216', 'البخاري ٥٦٨٩، مسلم ٢٢١٦', 'Boukhari 5689 ; Mouslim 2216') } },
                { p: t('When someone in her family died and the women had gone home, ʿAʾisha had a pot of talbina cooked, poured it over tharid and told those close to her to eat (Bukhari 5417). It is named after laban, milk, for its white colour and soft texture.',
                    'وكانت إذا مات ميت من أهلها وتفرّق النساء إلا أهلها وخاصتها أمرت ببرمة من تلبينة فطُبخت، ثم صُبّت على ثريد وقالت: كُلْنَ منها (البخاري ٥٤١٧). وسُمّيت تلبينة تشبيهاً باللبن في بياضها ورقّتها.',
                    'Quand quelqu’un de sa famille mourait et que les femmes étaient reparties, ʿAïcha faisait cuire une marmite de talbina, la versait sur du tharid et disait à ses proches d’en manger (Boukhari 5417). Elle tient son nom du laban, le lait, pour sa blancheur et sa douceur.') },
                { steps: [
                    { title: t('Two spoons of barley flour', 'ملعقتان من دقيق الشعير', 'Deux cuillères de farine d’orge'), text: t('Whole barley, finely ground, with its bran.', 'شعير كامل مطحون ناعماً بنخالته.', 'De l’orge complète, finement moulue, avec son son.') },
                    { title: t('A cup of milk or water', 'كوب من الحليب أو الماء', 'Une tasse de lait ou d’eau'), text: t('Mix cold first so it does not form lumps.', 'يُخلط بارداً أولاً حتى لا يتكتّل.', 'Mélanger à froid d’abord pour éviter les grumeaux.') },
                    { title: t('Cook gently, stirring', 'يُطهى على نار هادئة مع التحريك', 'Cuire doucement en remuant'), text: t('About ten to fifteen minutes, until it thickens like a soft porridge.', 'نحو عشر إلى خمس عشرة دقيقة حتى يتماسك كالحساء الليّن.', 'Environ dix à quinze minutes, jusqu’à épaissir comme une bouillie légère.') },
                    { title: t('Sweeten with honey', 'يُحلّى بالعسل', 'Sucrer au miel'), text: t('Add honey once it is warm, not boiling, with dates, nuts or a little black seed if you like.', 'يُضاف العسل بعد أن يفتر لا وهو يغلي، ومعه تمر أو مكسرات أو قليل من حبة البركة إن شئت.', 'Ajouter le miel une fois tiède, pas bouillant, avec des dattes, des noix ou un peu de nigelle si vous voulez.') }
                ] },
                { tip: t('Talbina comforts; it does not replace treatment. Deep or lasting sadness, or depression, deserves a doctor as well as duʿa: the Prophet ﷺ himself told people to seek treatment.',
                    'التلبينة تُعين ولا تُغني عن العلاج؛ فالحزن الشديد أو الطويل والاكتئاب يستحقان طبيباً مع الدعاء، وقد أمر النبي ﷺ بالتداوي.',
                    'La talbina réconforte ; elle ne remplace pas un traitement. Une tristesse profonde ou durable, ou une dépression, mérite un médecin en plus de l’invocation : le Prophète ﷺ lui-même a ordonné de se soigner.'), icon: 'info' },
                { links: [
                    { href: '/al-hamm-wal-huzn/', icon: 'sentiment_dissatisfied', label: t('Anxiety and sadness', 'الهم والحزن', 'L’angoisse et la tristesse') },
                    { href: '/hina-yathqul-al-hamm/', icon: 'support', label: t('When it is too heavy', 'حين يثقل الهم', 'Quand c’est trop lourd') },
                    { href: '/at-taziya/', icon: 'volunteer_activism', label: t('Condolences', 'التعزية', 'Les condoléances') }
                ] }
            ]
        },
        {
            id: 'prevent', icon: 'shield', title: t('Prevention', 'الوقاية', 'La prévention'),
            blocks: [
                { list: [
                    t('Moderation in eating: “The son of Adam fills no vessel worse than his stomach… a third for food, a third for drink, a third for breath” (al-Tirmidhi 2380, graded sahih).', 'الاعتدال في الأكل: «مَا مَلَأَ آدَمِيٌّ وِعَاءً شَرًّا مِنْ بَطْنٍ… فَثُلُثٌ لِطَعَامِهِ، وَثُلُثٌ لِشَرَابِهِ، وَثُلُثٌ لِنَفَسِهِ» (الترمذي ٢٣٨٠، وصححه).', 'La modération : « Le fils d’Adam ne remplit pas de récipient pire que son ventre… un tiers pour la nourriture, un tiers pour la boisson, un tiers pour le souffle » (at-Tirmidhi 2380, jugé authentique).'),
                    t('Quarantine: “If you hear of the plague in a land, do not enter it; if it breaks out where you are, do not leave” (Bukhari 5728).', 'الحجر الصحي: «إِذَا سَمِعْتُمْ بِالطَّاعُونِ بِأَرْضٍ فَلَا تَدْخُلُوهَا، وَإِذَا وَقَعَ بِأَرْضٍ وَأَنْتُمْ بِهَا فَلَا تَخْرُجُوا مِنْهَا» (البخاري ٥٧٢٨).', 'La quarantaine : « Si vous entendez parler de la peste dans un pays, n’y entrez pas ; si elle éclate là où vous êtes, n’en sortez pas » (Boukhari 5728).'),
                    t('Ruqya with the Quran and lawful words: “There is no harm in ruqya as long as it contains no shirk” (Muslim 2200).', 'الرقية بالقرآن والكلام المشروع: «لَا بَأْسَ بِالرُّقَى مَا لَمْ يَكُنْ فِيهِ شِرْكٌ» (مسلم ٢٢٠٠).', 'La roqya par le Coran et des paroles licites : « Il n’y a pas de mal à la roqya tant qu’elle ne contient pas de chirk » (Mouslim 2200).')
                ] }
            ]
        },
        {
            id: 'doctor', icon: 'stethoscope', title: t('And the doctor?', 'والطبيب؟', 'Et le médecin ?'),
            blocks: [
                { p: t('These remedies are blessed, but they are not a reason to refuse medicine. The Prophet ﷺ sent for physicians, and “seek treatment” includes modern medicine. Honey or black seed alongside your treatment, never instead of it for a serious illness; and beware of anyone selling “Prophetic” cures for cancer or diabetes.', 'هذه أدوية مباركة، لكنها ليست سببًا لترك الطب. وقد بعث النبي ﷺ إلى الأطباء، و«تَدَاوَوْا» تشمل الطب الحديث. العسل والحبة السوداء مع العلاج لا بدلًا منه في الأمراض الخطيرة، واحذر من يبيع «علاجًا نبويًّا» للسرطان أو السكري.', 'Ces remèdes sont bénis, mais ils ne sont pas une raison de refuser la médecine. Le Prophète ﷺ fit appel à des médecins, et « soignez-vous » inclut la médecine moderne. Le miel ou la nigelle avec ton traitement, jamais à sa place pour une maladie grave ; et méfie-toi de qui vend des remèdes « prophétiques » contre le cancer ou le diabète.') },
                { links: [
                    { href: '/ar-ruqya-ash-shariyya/', icon: 'healing', label: t('Ruqya', 'الرقية الشرعية', 'La roqya') },
                    { href: '/al-marid/', icon: 'sick', label: t('The sick person', 'المريض', 'Le malade') }
                ] }
            ]
        }
    ]
};

makeGuideApp('tibb', DOC, { ar: 'الطب النبوي', en: 'Prophetic medicine', fr: 'La médecine prophétique' }, { saveProgress });
