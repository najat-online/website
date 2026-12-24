import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Anxiety and sadness: even the hardship of worry is rewarded, the duʿas of distress from the Sunnah, what
// helps (prayer, dhikr, people, a doctor), and a gentle word for the one who suffers. Hadith numbers checked in
// /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Worry about tomorrow, sadness about yesterday: every heart knows them, even the best. The Prophet ﷺ sought refuge from them, and taught words for the hardest moments.',
        'همّ للغد وحزن على الأمس: يعرفهما كل قلب، حتى خير القلوب. وقد استعاذ منهما النبي ﷺ، وعلّمنا كلمات لأشدّ اللحظات.',
        'L’inquiétude pour demain, la tristesse pour hier : chaque cœur les connaît, même les meilleurs. Le Prophète ﷺ cherchait refuge contre elles, et enseigna des paroles pour les moments les plus durs.'),
    sections: [
        {
            id: 'reward', icon: 'favorite', title: t('Not wasted', 'لا يضيع', 'Rien n’est perdu'),
            blocks: [
                H('“No fatigue, illness, worry, grief, harm or distress befalls a Muslim, not even a thorn that pricks him, but Allah expiates some of his sins by it.”',
                    '«مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ، وَلَا وَصَبٍ، وَلَا هَمٍّ، وَلَا حُزْنٍ، وَلَا أَذًى، وَلَا غَمٍّ، حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ».',
                    '« Aucune fatigue, maladie, inquiétude, tristesse, peine ou angoisse n’atteint le musulman, pas même une épine qui le pique, sans qu’Allah n’expie par elle une part de ses péchés. »',
                    t('Bukhari 5641', 'البخاري ٥٦٤١', 'Boukhari 5641')),
                { verse: [94, 5, 6] },
                { p: t('“This world is the believer’s prison and the disbeliever’s paradise” (Muslim 2956): it is not meant to be perfect. “Be in this world as a stranger or a traveller” (Bukhari 6416).', '«الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ» (مسلم ٢٩٥٦): فليست دار كمال. و«كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ» (البخاري ٦٤١٦).', '« Ce monde est la prison du croyant et le paradis du mécréant » (Mouslim 2956) : il n’est pas fait pour être parfait. « Sois en ce monde comme un étranger ou un voyageur » (Boukhari 6416).') }
            ]
        },
        {
            id: 'duas', icon: 'front_hand', title: t('The duʿas of distress', 'أدعية الكرب', 'Les invocations de détresse'),
            blocks: [
                H('In distress he ﷺ would say: “There is no god but Allah, the Mighty, the Forbearing; there is no god but Allah, Lord of the mighty Throne; there is no god but Allah, Lord of the heavens, Lord of the earth and Lord of the noble Throne.”',
                    'كان ﷺ يقول عند الكرب: «لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ».',
                    'Dans la détresse il ﷺ disait : « Il n’y a de dieu qu’Allah, l’Immense, le Longanime ; il n’y a de dieu qu’Allah, Seigneur du Trône immense ; il n’y a de dieu qu’Allah, Seigneur des cieux, de la terre et du noble Trône. »',
                    t('Bukhari 6346', 'البخاري ٦٣٤٦', 'Boukhari 6346')),
                { list: [
                    t('«اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ» (Abu Dawud 5090, graded hasan).', '«اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ» (أبو داود ٥٠٩٠، وحسّنه).', '«اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ» (Abou Daoud 5090, jugé hasan).'),
                    t('«اللَّهُ اللَّهُ رَبِّي لَا أُشْرِكُ بِهِ شَيْئًا» (Abu Dawud 1525, graded sahih).', '«اللَّهُ اللَّهُ رَبِّي لَا أُشْرِكُ بِهِ شَيْئًا» (أبو داود ١٥٢٥، وصححه).', '«اللَّهُ اللَّهُ رَبِّي لَا أُشْرِكُ بِهِ شَيْئًا» (Abou Daoud 1525, jugé authentique).'),
                    t('«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ…» (Bukhari 6369).', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ…» (البخاري ٦٣٦٩).', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ…» (Boukhari 6369).'),
                    t('The duʿa of Yunus: «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ» (21:87).', 'دعوة يونس: «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ» (الأنبياء: ٨٧).', 'L’invocation de Younous : «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ» (21:87).')
                ] }
            ]
        },
        {
            id: 'help', icon: 'healing', title: t('What helps', 'ما يعين', 'Ce qui aide'),
            blocks: [
                { list: [
                    t('The prayer: when something troubled him ﷺ, he turned to the prayer.', 'الصلاة: كان ﷺ إذا حزبه أمر فزع إلى الصلاة.', 'La prière : quand une chose le tourmentait ﷺ, il se tournait vers la prière.'),
                    t('Dhikr: “Truly, in the remembrance of Allah hearts find rest” (13:28).', 'الذكر: «أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ» (الرعد: ٢٨).', 'Le dhikr : « C’est par le rappel d’Allah que les cœurs s’apaisent » (13:28).'),
                    t('Talk to someone you trust; do not carry it alone.', 'تحدّث إلى من تثق به، ولا تحمله وحدك.', 'Parle à quelqu’un de confiance ; ne le porte pas seul.'),
                    t('Sleep, walk, move your body, go out in daylight.', 'النوم الكافي، والمشي، والحركة، والخروج إلى ضوء النهار.', 'Dormir, marcher, bouger, sortir à la lumière du jour.'),
                    t('If sadness lasts for weeks, takes your sleep or your appetite, or brings dark thoughts, see a doctor: depression is an illness, and seeking treatment is Sunnah.', 'إن طال الحزن أسابيع، أو ذهب بنومك أو شهيتك، أو جاءت أفكار مظلمة، فراجع طبيبًا: الاكتئاب مرض، والتداوي سنة.', 'Si la tristesse dure des semaines, prend ton sommeil ou ton appétit, ou amène des pensées sombres, vois un médecin : la dépression est une maladie, et se soigner est Sunna.')
                ] },
                { links: [
                    { href: '/at-tibb-an-nabawi/', icon: 'soup_kitchen', label: t('Talbina and prophetic medicine', 'التلبينة والطب النبوي', 'La talbina et la médecine prophétique') },{ href: '/hina-yathqul-al-hamm/', icon: 'spa', label: t('When it is too heavy', 'حين يثقل الهم', 'Quand c’est trop lourd') }, 
                    { href: '/al-ibtila/', icon: 'support', label: t('When hardship comes', 'عند الابتلاء', 'Quand l’épreuve vient') },
                    { href: '/dua-yunus/', icon: 'water', label: t('The dua of Yunus', 'دعاء يونس', 'L’invocation de Younous') }
                ] }
            ]
        }
    ]
};

makeGuideApp('huzn', DOC, { ar: 'الهمّ والحزن', en: 'Anxiety and sadness', fr: 'L’inquiétude et la tristesse' }, { saveProgress });
