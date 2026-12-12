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
