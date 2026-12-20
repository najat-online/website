import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The rights of the spouses: the foundation of affection and mercy, rights shared by both, the wife's rights,
// the husband's rights, and the Prophet ﷺ at home. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Marriage is built on “affection and mercy” (30:21), and on rights each spouse owes the other. Whoever gives what he owes before asking for what he is owed builds a calm home.',
        'يقوم الزواج على «مَوَدَّةً وَرَحْمَةً» (الروم: ٢١)، وعلى حقوق لكل من الزوجين على الآخر. ومن أدّى ما عليه قبل أن يطلب ما له بنى بيتًا هادئًا.',
        'Le mariage repose sur « l’affection et la miséricorde » (30:21), et sur des droits que chaque époux doit à l’autre. Qui donne ce qu’il doit avant de réclamer ce qui lui est dû bâtit un foyer paisible.'),
    sections: [
        {
            id: 'base', icon: 'favorite', title: t('Affection and mercy', 'مودة ورحمة', 'Affection et miséricorde'),
            blocks: [
                { verse: [30, 21, 21] },
                { verse: [2, 228, 228] },
                H('“The best of you are the best to their families, and I am the best of you to my family.”',
                    '«خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي».',
                    '« Les meilleurs d’entre vous sont les meilleurs envers leur famille, et je suis le meilleur d’entre vous envers ma famille. »',
                    t('al-Tirmidhi 3895, graded sahih', 'الترمذي ٣٨٩٥، وصححه', 'at-Tirmidhi 3895, jugé authentique'))
            ]
        },
        {
            id: 'shared', icon: 'handshake', title: t('Rights of both', 'حقوق مشتركة', 'Les droits des deux'),
            blocks: [
                { list: [
                    t('Living together in kindness: “and live with them in kindness” (4:19).', 'المعاشرة بالمعروف: «وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ» (النساء: ١٩).', 'Vivre ensemble avec bonté : « et vivez avec elles selon le convenable » (4:19).'),
                    t('Keeping the secrets of the home: among the worst people with Allah is the man who goes to his wife and she to him, then he spreads her secret (Muslim 1437).', 'حفظ أسرار البيت: إن من أشرّ الناس عند الله منزلة الرجل يفضي إلى امرأته وتفضي إليه ثم ينشر سرّها (مسلم ١٤٣٧).', 'Garder les secrets du foyer : parmi les pires auprès d’Allah, l’homme qui s’unit à sa femme et elle à lui, puis divulgue son secret (Mouslim 1437).'),
                    t('Intimacy, chastity and inheritance between them.', 'الاستمتاع والإعفاف، والتوارث.', 'L’intimité, la chasteté et l’héritage entre eux.'),
                    t('Patience with each other’s faults: the woman was created from a rib; if you try to straighten it you break it, so enjoy her as she is (Muslim 1468).', 'الصبر على العيوب: خُلقت المرأة من ضلع، إن ذهبت تقيمه كسرته، فاستمتع بها على ما فيها (مسلم ١٤٦٨).', 'La patience envers les défauts : la femme a été créée d’une côte ; si tu veux la redresser, tu la brises, alors profite d’elle telle qu’elle est (Mouslim 1468).')
                ] }
            ]
        },
        {
            id: 'wife', icon: 'woman', title: t('The wife’s rights', 'حقوق الزوجة', 'Les droits de l’épouse'),
            blocks: [
                H('Asked about the right of a wife over her husband, he said: “That you feed her when you eat, clothe her when you clothe yourself, do not strike the face, do not say: May Allah make you ugly, and do not desert her except in the house.”',
                    'سُئل ﷺ: ما حق زوجة أحدنا عليه؟ قال: «أَنْ تُطْعِمَهَا إِذَا طَعِمْتَ، وَتَكْسُوَهَا إِذَا اكْتَسَيْتَ، وَلَا تَضْرِبِ الْوَجْهَ، وَلَا تُقَبِّحْ، وَلَا تَهْجُرْ إِلَّا فِي الْبَيْتِ».',
                    'Interrogé sur le droit de l’épouse sur son mari, il dit : « Que tu la nourrisses quand tu manges, que tu la vêtes quand tu te vêts, que tu ne frappes pas le visage, que tu ne l’injuries pas, et que tu ne la délaisses qu’à la maison. »',
                    t('Abu Dawud 2142, graded hasan sahih by al-Albani', 'أبو داود ٢١٤٢، وقال الألباني: حسن صحيح', 'Abou Daoud 2142, jugé hasan sahih par al-Albani')),
                { list: [
                    t('Her dowry, given willingly (4:4).', 'مهرها، عن طيب نفس (النساء: ٤).', 'Sa dot, donnée de bon cœur (4:4).'),
                    t('Spending on her and the children, according to his means: the dinar spent on your family has the greatest reward (Muslim 995).', 'النفقة عليها وعلى الأولاد بحسب سعته، والدينار الذي تنفقه على أهلك أعظمها أجرًا (مسلم ٩٩٥).', 'L’entretien d’elle et des enfants, selon ses moyens : le dinar dépensé pour ta famille a la plus grande récompense (Mouslim 995).'),
                    t('Fairness between wives for whoever has more than one.', 'العدل بين الزوجات لمن عدّد.', 'L’équité entre les épouses pour qui en a plusieurs.'),
                    t('“Fear Allah regarding women” (Muslim 1218, the Farewell Sermon).', '«فَاتَّقُوا اللَّهَ فِي النِّسَاءِ» (مسلم ١٢١٨، خطبة الوداع).', '« Craignez Allah au sujet des femmes » (Mouslim 1218, le sermon d’adieu).')
                ] }
            ]
        },
        {
            id: 'husband', icon: 'man', title: t('The husband’s rights', 'حقوق الزوج', 'Les droits du mari'),
            blocks: [
                H('“It is not lawful for a woman to fast while her husband is present except with his permission, nor to let anyone into his house except with his permission.”',
                    '«لَا يَحِلُّ لِلْمَرْأَةِ أَنْ تَصُومَ وَزَوْجُهَا شَاهِدٌ إِلَّا بِإِذْنِهِ، وَلَا تَأْذَنَ فِي بَيْتِهِ إِلَّا بِإِذْنِهِ».',
                    '« Il n’est pas permis à la femme de jeûner (volontairement) en présence de son mari sans sa permission, ni de laisser entrer quelqu’un chez lui sans sa permission. »',
                    t('Bukhari 5195', 'البخاري ٥١٩٥', 'Boukhari 5195')),
                { list: [
                    t('Obedience in what is good: never in disobedience to Allah.', 'الطاعة في المعروف، ولا طاعة في معصية الله.', 'L’obéissance dans le bien : jamais dans la désobéissance à Allah.'),
                    t('Guarding herself and his home and wealth in his absence (4:34).', 'حفظ نفسها وبيته وماله في غيبته (النساء: ٣٤).', 'Se préserver et préserver sa maison et ses biens en son absence (4:34).'),
                    t('Responding to him in intimacy without an excuse.', 'إجابته إلى الفراش من غير عذر.', 'Répondre à son intimité sans excuse.')
                ] }
            ]
        },
        {
            id: 'home', icon: 'cottage', title: t('The Prophet ﷺ at home', 'النبي ﷺ في بيته', 'Le Prophète ﷺ chez lui'),
            blocks: [
                H('ʿAʾisha was asked what the Prophet ﷺ did at home. She said: “He was at the service of his family, and when the prayer came he went out to the prayer.”',
                    'سُئلت عائشة: ما كان النبي ﷺ يصنع في بيته؟ قالت: «كَانَ يَكُونُ فِي مِهْنَةِ أَهْلِهِ، فَإِذَا حَضَرَتِ الصَّلَاةُ خَرَجَ إِلَى الصَّلَاةِ».',
                    'On demanda à ʿAïcha ce que faisait le Prophète ﷺ chez lui. Elle dit : « Il était au service de sa famille, et quand venait la prière, il sortait pour la prière. »',
                    t('Bukhari 676', 'البخاري ٦٧٦', 'Boukhari 676')),
                { check: { id: 'zawjayn.week', items: [
                    { text: t('A kind word every day', 'كلمة طيبة كل يوم', 'Une parole aimable chaque jour') },
                    { text: t('Help with a household task', 'المساعدة في عمل من أعمال البيت', 'Aider à une tâche ménagère') },
                    { text: t('Time together without phones', 'وقت معًا بلا هواتف', 'Du temps ensemble sans téléphone') },
                    { text: t('Forgive a mistake without reproach', 'التغاضي عن خطأ بلا عتاب', 'Pardonner une erreur sans reproche') },
                    { text: t('A duʿa for my spouse', 'دعاء لزوجي', 'Une invocation pour mon conjoint') }
                ] } },
                { links: [
                    { href: '/az-zawaj/', icon: 'favorite', label: t('Marriage', 'الزواج', 'Le mariage') },
                    { href: '/tarbiyat-al-abna/', icon: 'family_restroom', label: t('Raising children', 'تربية الأبناء', 'Éduquer les enfants') },
                    { href: '/al-haml/', icon: 'pregnant_woman', label: t('Pregnancy', 'الحمل', 'La grossesse') }
                ] }
            ]
        }
    ]
};

makeGuideApp('zawjayn', DOC, { ar: 'حقوق الزوجين', en: 'The rights of the spouses', fr: 'Les droits des époux' }, { saveProgress });
