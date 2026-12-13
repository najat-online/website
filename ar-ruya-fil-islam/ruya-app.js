import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Dreams in Islam: the three kinds, what to do after a good dream and after a bad one, dreams in the Quran,
// seeing the Prophet ﷺ, and what dreams are not (a source of rulings, a thing to lie about).
const DOC = {
    lead: t('A good dream is glad tidings from Allah, a bad one is from Shaytan and cannot harm you if you do what the Prophet ﷺ taught. What to do with each.',
        'الرؤيا الصالحة بشرى من الله، والحلم المكروه من الشيطان ولا يضرّك إن فعلت ما علّمه النبي ﷺ. ماذا تفعل مع كلٍّ منهما.',
        'Un bon rêve est une bonne nouvelle d’Allah, un mauvais vient de Chaytan et ne peut vous nuire si vous faites ce que le Prophète ﷺ a enseigné. Que faire avec chacun.'),
    sections: [
        {
            id: 'kinds', icon: 'category', title: t('Three kinds of dreams', 'الرؤى ثلاثة', 'Trois sortes de rêves'),
            blocks: [
                { hadith: { text: t('“Dreams are three: a good dream, glad tidings from Allah; a dream that saddens, from Shaytan; and a dream of what a person tells himself.”', '«الرُّؤْيَا ثَلَاثَةٌ: فَرُؤْيَا الصَّالِحَةِ بُشْرَى مِنَ اللَّهِ، وَرُؤْيَا تَحْزِينٌ مِنَ الشَّيْطَانِ، وَرُؤْيَا مِمَّا يُحَدِّثُ الْمَرْءُ نَفْسَهُ»', '« Les rêves sont trois : le bon rêve, bonne nouvelle d’Allah ; le rêve qui attriste, de Chaytan ; et le rêve de ce que l’on se dit à soi-même. »'), ref: t('Muslim 2263', 'مسلم ٢٢٦٣', 'Mouslim 2263') } },
                { cards: [
                    { icon: 'wb_sunny', title: t('Ruʾya — from Allah', 'الرؤيا — من الله', 'Ruʾya — d’Allah'), text: t('A good dream: “part of forty-six parts of prophethood” (Bukhari 6989). Nothing is left of prophethood but these glad tidings (Bukhari 6990).', 'الرؤيا الصالحة «جُزْءٌ مِنْ سِتَّةٍ وَأَرْبَعِينَ جُزْءًا مِنَ النُّبُوَّةِ» (البخاري ٦٩٨٩)، ولم يبقَ من النبوة إلا المبشرات (البخاري ٦٩٩٠).', 'Un bon rêve : « une part des quarante-six parts de la prophétie » (Boukhari 6989). Il ne reste de la prophétie que ces bonnes annonces (Boukhari 6990).') },
                    { icon: 'thunderstorm', title: t('Hulm — from Shaytan', 'الحلم — من الشيطان', 'Hulm — de Chaytan'), text: t('A bad or frightening dream: Shaytan’s attempt to sadden you. It does not harm you.', 'الحلم المكروه المفزع: يريد به الشيطان أن يحزنك، ولا يضرّك.', 'Un rêve mauvais ou effrayant : Chaytan cherche à vous attrister. Il ne vous nuit pas.') },
                    { icon: 'psychology', title: t('Hadith al-nafs — the self', 'حديث النفس', 'Hadith an-nafs — soi-même'), text: t('What occupied you by day, replayed at night. It means nothing.', 'ما شغلك في النهار يعود في النوم، ولا دلالة له.', 'Ce qui vous a occupé le jour, rejoué la nuit. Cela ne signifie rien.') }
                ] }
            ]
        },
        {
            id: 'good', icon: 'sentiment_satisfied', title: t('After a good dream', 'بعد رؤيا حسنة', 'Après un bon rêve'),
            blocks: [
                { steps: [
                    { title: t('Praise Allah', 'احمد الله', 'Louez Allah'), text: t('“If one of you sees a dream he likes, it is from Allah: let him praise Allah for it and tell it” (Bukhari 6985).', '«إِذَا رَأَى أَحَدُكُمْ رُؤْيَا يُحِبُّهَا فَإِنَّمَا هِيَ مِنَ اللَّهِ، فَلْيَحْمَدِ اللَّهَ عَلَيْهَا وَلْيُحَدِّثْ بِهَا» (البخاري ٦٩٨٥).', '« Si l’un de vous voit un rêve qu’il aime, il vient d’Allah : qu’il L’en loue et le raconte » (Boukhari 6985).') },
                    { title: t('Tell only those you love', 'لا تحدّث بها إلا من تحب', 'Ne le racontez qu’à ceux que vous aimez'), text: t('“…and let him not tell it except to one he loves” (Muslim 2261) — or to someone wise who will interpret it well.', '«فَلَا يُحَدِّثْ بِهِ إِلَّا مَنْ يُحِبُّ» (مسلم ٢٢٦١)، أو لعالم ناصح يحسن تأويلها.', '« …et qu’il ne le raconte qu’à qui il aime » (Mouslim 2261) — ou à un sage qui l’interprétera bien.') }
                ] }
            ]
        },
        {
            id: 'bad', icon: 'sentiment_dissatisfied', title: t('After a bad dream', 'بعد حلم مكروه', 'Après un mauvais rêve'),
            blocks: [
                { steps: [
                    { title: t('Spit lightly to your left three times', 'انفث عن يسارك ثلاثًا', 'Soufflez légèrement à gauche trois fois'), text: t('A dry spitting, without saliva.', 'نفثًا خفيفًا بلا ريق.', 'Un souffle sec, sans salive.') },
                    { title: t('Seek refuge in Allah from Shaytan, three times', 'استعذ بالله من الشيطان ثلاثًا', 'Cherchez refuge auprès d’Allah contre Chaytan, trois fois'), text: t('And from the evil of what you saw.', 'ومن شر ما رأيت.', 'Et contre le mal de ce que vous avez vu.') },
                    { title: t('Turn onto your other side', 'تحوّل عن جنبك', 'Changez de côté'), text: t('Muslim 2262.', 'مسلم ٢٢٦٢.', 'Mouslim 2262.') },
                    { title: t('If you wish, get up and pray', 'وإن شئت فقم فصلّ', 'Si vous voulez, levez-vous et priez'), text: t('Muslim 2263.', 'مسلم ٢٢٦٣.', 'Mouslim 2263.') },
                    { title: t('Tell no one', 'لا تحدّث بها أحدًا', 'Ne le racontez à personne'), text: t('“…it will not harm him” (Muslim 2261). Do not tell people how Shaytan played with you in your sleep (Muslim 2268).', '«فَإِنَّهَا لَنْ تَضُرَّهُ» (مسلم ٢٢٦١). ولا تخبر الناس بتلعّب الشيطان بك في منامك (مسلم ٢٢٦٨).', '« …il ne lui nuira pas » (Mouslim 2261). Ne racontez pas comment Chaytan a joué avec vous dans votre sommeil (Mouslim 2268).') }
                ] },
                { tip: t('Before sleeping, the sleep adhkar and Ayat al-Kursi protect you through the night.', 'وقبل النوم: أذكار النوم وآية الكرسي حفظ لك طوال الليل.', 'Avant de dormir, les adhkar du sommeil et Âyat al-Koursî vous protègent toute la nuit.') }
            ]
        },
        {
            id: 'quran', icon: 'menu_book', title: t('Dreams in the Quran', 'الرؤى في القرآن', 'Les rêves dans le Coran'),
            blocks: [
                { p: t('Yusuf’s dream of eleven stars, the sun and the moon (12:4), fulfilled years later (12:100); the king’s dream of seven fat cows (12:43); Ibrahim’s dream that he was sacrificing his son (37:102) — the dreams of prophets are revelation; and the Prophet’s ﷺ dream of entering the Sacred Mosque, made true (48:27).',
                    'رؤيا يوسف أحد عشر كوكبًا والشمس والقمر (يوسف ٤)، وقد تحققت بعد سنين (يوسف ١٠٠)؛ ورؤيا الملك سبع بقرات سمان (يوسف ٤٣)؛ ورؤيا إبراهيم أنه يذبح ابنه (الصافات ١٠٢) — ورؤيا الأنبياء وحي؛ ورؤيا النبي ﷺ دخول المسجد الحرام، صدقها الله (الفتح ٢٧).',
                    'Le rêve de Youssouf, onze étoiles, le soleil et la lune (12:4), réalisé des années après (12:100) ; le rêve du roi des sept vaches grasses (12:43) ; le rêve d’Ibrahim sacrifiant son fils (37:102) — les rêves des prophètes sont révélation ; et le rêve du Prophète ﷺ d’entrer dans la Mosquée sacrée, rendu vrai (48:27).') },
                { verse: [12, 4] }
            ]
        },
        {
            id: 'prophet', icon: 'visibility', title: t('Seeing the Prophet ﷺ', 'رؤية النبي ﷺ', 'Voir le Prophète ﷺ'),
            blocks: [
                { hadith: { text: t('“Whoever sees me in a dream will see me when awake, and Shaytan cannot take my form.”', '«مَنْ رَآنِي فِي الْمَنَامِ فَسَيَرَانِي فِي الْيَقَظَةِ، وَلَا يَتَمَثَّلُ الشَّيْطَانُ بِي»', '« Qui me voit en rêve me verra éveillé, et Chaytan ne peut prendre ma forme. »'), ref: t('Bukhari 6993', 'البخاري ٦٩٩٣', 'Boukhari 6993') } },
                { p: t('The scholars say this is when he is seen in his known description (see the Shamaʾil).', 'قال العلماء: إذا رُئي على صفته المعروفة (انظر الشمائل).', 'Les savants disent : quand il est vu sous sa description connue (voir les Chamaʾil).') }
            ]
        },
        {
            id: 'care', icon: 'report', title: t('What dreams are not', 'ما ليست الرؤى', 'Ce que les rêves ne sont pas'),
            blocks: [
                { list: [
                    t('Not a source of rulings: nothing is made lawful, unlawful or obligatory by a dream. The religion is complete.', 'ليست مصدرًا للأحكام: لا يُحلّ بها حرام ولا يُحرّم حلال ولا يُوجب شيء؛ فالدين قد كمل.', 'Pas une source de règles : un rêve ne rend rien licite, illicite ou obligatoire. La religion est complète.'),
                    t('Never invent a dream: “Whoever claims a dream he did not see will be made to tie two grains of barley together” (Bukhari 7042).', 'لا تكذب في رؤيا: «مَنْ تَحَلَّمَ بِحُلُمٍ لَمْ يَرَهُ كُلِّفَ أَنْ يَعْقِدَ بَيْنَ شَعِيرَتَيْنِ» (البخاري ٧٠٤٢).', 'N’inventez jamais un rêve : « Qui prétend un rêve qu’il n’a pas vu devra nouer deux grains d’orge » (Boukhari 7042).'),
                    t('Interpretation is knowledge given to some, not a dictionary of symbols. The popular “dream dictionaries” attributed to Ibn Sirin are not reliably his.', 'التعبير علم يؤتاه بعض الناس، لا قاموس رموز. وكتب «تفسير الأحلام» المنسوبة إلى ابن سيرين لا تصح نسبتها إليه.', 'L’interprétation est un savoir donné à certains, pas un dictionnaire de symboles. Les « dictionnaires des rêves » attribués à Ibn Sirin ne sont pas fiablement de lui.'),
                    t('“Near the end of time, the dream of a believer will hardly be false” (Muslim 2263).', '«إِذَا اقْتَرَبَ الزَّمَانُ لَمْ تَكَدْ رُؤْيَا الْمُسْلِمِ تَكْذِبُ» (مسلم ٢٢٦٣).', '« Vers la fin des temps, le rêve du croyant ne sera presque jamais faux » (Mouslim 2263).')
                ] },
                { links: [
                    { href: '/rafiq-an-nawm/', icon: 'bedtime', label: t('Before sleep', 'رفيق النوم', 'Avant de dormir') },
                    { href: '/ash-shamail/', icon: 'face', label: t('His description ﷺ', 'الشمائل', 'Sa description ﷺ') },
                    { href: '/ar-ruqya-ash-shariyya/', icon: 'shield', label: t('Ruqya', 'الرقية الشرعية', 'La roqya') }
                ] }
            ]
        }
    ]
};

makeGuideApp('ruya', DOC, { ar: 'الرؤى والأحلام في الإسلام', en: 'Dreams in Islam', fr: 'Les rêves en islam' }, { saveProgress });
