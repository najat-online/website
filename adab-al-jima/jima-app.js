import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Intimacy in marriage (آداب الجماع), for married adults: the app is locked (lib/apps.js) until its code is
// entered in the profile. Written with modesty, as the books of fiqh treat it: intention, duʿa, tenderness,
// what is forbidden, privacy, and purification.
const DOC = {
    lead: t('Intimacy between husband and wife is an act of worship when the intention is good: it guards them both, brings them closer, and is rewarded.',
        'المعاشرة بين الزوجين عبادة إذا صلحت النية: تُعفّ الزوجين، وتؤلّف بينهما، ويؤجران عليها.',
        'L’intimité entre époux est une adoration quand l’intention est bonne : elle les préserve, les rapproche et elle est récompensée.'),
    sections: [
        {
            id: 'reward', icon: 'favorite', title: t('A charity, with a good intention', 'صدقة بالنية الصالحة', 'Une aumône, avec une bonne intention'),
            blocks: [
                { hadith: { text: t('“And in the intimacy of one of you there is a charity.” They said: “Messenger of Allah, one of us satisfies his desire and is rewarded for it?” He said: “Do you not see that if he put it where it is forbidden, he would bear a sin? So if he puts it where it is lawful, he has a reward.”', '«وَفِي بُضْعِ أَحَدِكُمْ صَدَقَةٌ». قالوا: يا رسول الله، أيأتي أحدنا شهوته ويكون له فيها أجر؟ قال: «أَرَأَيْتُمْ لَوْ وَضَعَهَا فِي حَرَامٍ أَكَانَ عَلَيْهِ فِيهَا وِزْرٌ؟ فَكَذَلِكَ إِذَا وَضَعَهَا فِي الْحَلَالِ كَانَ لَهُ أَجْرٌ».', '« Et dans l’union intime de l’un de vous il y a une aumône. » Ils dirent : « Ô Messager d’Allah, l’un de nous satisfait son désir et en est récompensé ? » Il dit : « Ne voyez-vous pas que s’il le plaçait dans l’interdit, il porterait un péché ? De même, s’il le place dans le licite, il a une récompense. »'), ref: t('Muslim 1006 (Abu Dharr)', 'مسلم ١٠٠٦ (أبو ذر)', 'Mouslim 1006 (Abou Dharr)') } },
                { verse: [30, 21] },
                { p: t('Intend to guard yourself and your spouse from the unlawful, to make each other happy, and to seek righteous children.', 'انوِ إعفاف نفسك وزوجك عن الحرام، وإدخال السرور على الآخر، وطلب الذرية الصالحة.', 'Ayez l’intention de vous préserver, vous et votre conjoint, de l’illicite, de vous rendre heureux l’un l’autre, et de chercher une descendance pieuse.') }
            ]
        },
        {
            id: 'rights', icon: 'balance', title: t('A right of each spouse', 'حقّ لكل من الزوجين', 'Un droit de chaque conjoint'),
            blocks: [
                { verse: [2, 187] },
                { list: [
                    t('“Your wife has a right over you” (Bukhari 5199): the husband sees to his wife’s needs, and does not neglect her for worship or work.', '«وَإِنَّ لِزَوْجِكَ عَلَيْكَ حَقًّا» (البخاري ٥١٩٩): فيرعى الزوج حاجة زوجته، ولا ينشغل عنها بعبادة أو عمل.', '« Ton épouse a un droit sur toi » (Boukhari 5199) : le mari veille aux besoins de sa femme et ne la délaisse ni pour l’adoration ni pour le travail.'),
                    t('A wife does not refuse her husband without an excuse such as illness or fatigue (Bukhari 5193, Muslim 1436).', 'ولا تمتنع الزوجة عن زوجها بغير عذر كمرض أو تعب (البخاري ٥١٩٣، مسلم ١٤٣٦).', 'L’épouse ne se refuse pas à son mari sans excuse comme la maladie ou la fatigue (Boukhari 5193, Mouslim 1436).'),
                    t('“The best of you are the best to their wives” (al-Tirmidhi 3895): kindness first, outside the bedroom as within it.', '«خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ» (الترمذي ٣٨٩٥): فاللطف أولاً، خارج الفراش وداخله.', '« Le meilleur d’entre vous est le meilleur envers sa famille » (at-Tirmidhi 3895) : la douceur d’abord, hors de la chambre comme dedans.')] }
            ]
        },
        {
            id: 'etiquette', icon: 'spa', title: t('The etiquette', 'الآداب', 'Les règles de bienséance'),
            blocks: [
                { steps: [
                    { title: t('Prepare and beautify', 'التهيؤ والتزيّن', 'Se préparer et s’embellir'), text: t('Cleanliness, siwak and perfume, for each other. Ibn ʿAbbas said: “I love to adorn myself for my wife as I love her to adorn herself for me” (al-Tabari, on 2:228).', 'النظافة والسواك والطيب، كلٌّ للآخر. قال ابن عباس: «إِنِّي لَأُحِبُّ أَنْ أَتَزَيَّنَ لِلْمَرْأَةِ كَمَا أُحِبُّ أَنْ تَتَزَيَّنَ لِي» (الطبري، عند البقرة: ٢٢٨).', 'Propreté, siwak et parfum, l’un pour l’autre. Ibn ʿAbbas dit : « J’aime me parer pour mon épouse comme j’aime qu’elle se pare pour moi » (at-Tabari, sur 2:228).') },
                    { title: t('Tenderness first', 'الملاطفة والمداعبة', 'La tendresse d’abord'), text: t('Gentle words, affection and play. He ﷺ said to Jabir: “Why not a young woman you play with and who plays with you?” (Bukhari 5080, Muslim 715).', 'كلام لطيف ومودّة ومداعبة، وقد قال ﷺ لجابر: «فَهَلَّا جَارِيَةً تُلَاعِبُهَا وَتُلَاعِبُكَ» (البخاري ٥٠٨٠، مسلم ٧١٥).', 'Mots doux, affection et jeu. Il ﷺ dit à Jabir : « Pourquoi pas une jeune femme avec qui tu joues et qui joue avec toi ? » (Boukhari 5080, Mouslim 715).') },
                    { title: t('Say the duʿa', 'قل الدعاء', 'Dites l’invocation'), text: t('«بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا» “In the name of Allah. O Allah, keep Shaytan away from us and from what You grant us”: if a child is decreed for them, Shaytan will never harm it (Bukhari 141, Muslim 1434).', '«بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا»، فإن قُدّر بينهما ولد لم يضرّه الشيطان أبداً (البخاري ١٤١، مسلم ١٤٣٤).', '«بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا» « Au nom d’Allah. Ô Allah, écarte Satan de nous et de ce que Tu nous accordes » : si un enfant leur est destiné, Satan ne lui nuira jamais (Boukhari 141, Mouslim 1434).') },
                    { title: t('In privacy', 'في ستر', 'Dans l’intimité'), text: t('Away from the eyes and ears of others, children included. “Guard your nakedness except from your wife” (Abu Dawud 4017, al-Tirmidhi 2769).', 'بعيداً عن أعين الناس وأسماعهم، والأطفال منهم: «احْفَظْ عَوْرَتَكَ إِلَّا مِنْ زَوْجَتِكَ» (أبو داود ٤٠١٧، الترمذي ٢٧٦٩).', 'Loin des yeux et des oreilles d’autrui, enfants compris. « Préserve ta nudité sauf de ton épouse » (Abou Daoud 4017, at-Tirmidhi 2769).') },
                    { title: t('Your fields, as you wish', 'حرثكم أنّى شئتم', 'Votre champ, comme vous le voulez'), text: t('“Your wives are a tilth for you, so come to your tilth however you wish” (2:223): any position, as long as it is in the place of childbirth (Muslim 1435).', '«نِسَاؤُكُمْ حَرْثٌ لَكُمْ فَأْتُوا حَرْثَكُمْ أَنَّى شِئْتُمْ» (البقرة: ٢٢٣): على أي هيئة ما دام في موضع الحرث (مسلم ١٤٣٥).', '« Vos épouses sont pour vous un champ : allez à votre champ comme vous le voulez » (2:223) : toute position, tant que c’est le lieu de la procréation (Mouslim 1435).') },
                    { title: t('Patience with each other', 'المراعاة والصبر', 'Égards l’un pour l’autre'), text: t('Each thinks of the other’s fulfilment and does not hurry away; the scholars counted this among good companionship (4:19).', 'يراعي كلٌّ حاجة الآخر ولا يتعجّل، وعدّه العلماء من المعاشرة بالمعروف (النساء: ١٩).', 'Chacun pense à l’épanouissement de l’autre sans se presser ; les savants l’ont compté parmi le bon compagnonnage (4:19).') }] }
            ]
        },
        {
            id: 'forbidden', icon: 'block', title: t('What is forbidden', 'ما يحرم', 'Ce qui est interdit'),
            blocks: [
                { list: [
                    t('During the menses and postpartum bleeding, until she is pure and has bathed (2:222). All else but intercourse is allowed (Muslim 302).', 'في الحيض والنفاس حتى تطهر وتغتسل (البقرة: ٢٢٢)، ويحلّ ما سوى الجماع (مسلم ٣٠٢).', 'Pendant les règles et les lochies, jusqu’à la purification et le bain (2:222). Tout le reste hormis le rapport est permis (Mouslim 302).'),
                    t('In the back passage: “Cursed is the one who comes to a woman in her back passage” (Abu Dawud 2162).', 'في الدبر: «مَلْعُونٌ مَنْ أَتَى امْرَأَةً فِي دُبُرِهَا» (أبو داود ٢١٦٢).', 'Par voie anale : « Maudit celui qui vient à une femme par l’arrière » (Abou Daoud 2162).'),
                    t('In the daytime of Ramadan for those fasting (2:187), which calls for making up the day and the major expiation (Bukhari 1936).', 'في نهار رمضان للصائم (البقرة: ١٨٧)، وفيه القضاء والكفارة المغلّظة (البخاري ١٩٣٦).', 'Le jour en Ramadan pour qui jeûne (2:187), ce qui impose le rattrapage et la grande expiation (Boukhari 1936).'),
                    t('In ihram, during Hajj or ʿUmra (2:197).', 'في الإحرام بحج أو عمرة (البقرة: ١٩٧).', 'En état d’ihram, pendant le Hajj ou la ʿOumra (2:197).'),
                    t('Watching what is unlawful to excite desire: pornography harms the heart and the marriage.', 'النظر إلى المحرّم لإثارة الشهوة: فالإباحية تُفسد القلب والزواج.', 'Regarder l’illicite pour exciter le désir : la pornographie nuit au cœur et au couple.')] }
            ]
        },
        {
            id: 'secret', icon: 'lock', title: t('Keep the secret', 'حفظ السر', 'Garder le secret'),
            blocks: [
                { hadith: { text: t('“Among the worst of people in rank before Allah on the Day of Resurrection is a man who goes to his wife and she to him, and then he spreads her secret.”', '«إِنَّ مِنْ أَشَرِّ النَّاسِ عِنْدَ اللَّهِ مَنْزِلَةً يَوْمَ الْقِيَامَةِ الرَّجُلَ يُفْضِي إِلَى امْرَأَتِهِ وَتُفْضِي إِلَيْهِ، ثُمَّ يَنْشُرُ سِرَّهَا».', '« Parmi les pires gens auprès d’Allah au Jour de la Résurrection, l’homme qui s’unit à son épouse et elle à lui, puis divulgue son secret. »'), ref: t('Muslim 1437 (Abu Saʿid al-Khudri)', 'مسلم ١٤٣٧ (أبو سعيد الخدري)', 'Mouslim 1437 (Abou Saʿid al-Khoudri)') } },
                { tip: t('Seeking advice from a doctor or a scholar about a real problem is not spreading a secret.', 'استشارة طبيب أو عالم في مشكلة حقيقية ليست من إفشاء السر.', 'Consulter un médecin ou un savant pour un vrai problème n’est pas divulguer le secret.') }
            ]
        },
        {
            id: 'after', icon: 'shower', title: t('After: wudu and ghusl', 'بعده: الوضوء والغسل', 'Après : ablutions et ghousl'),
            blocks: [
                { list: [
                    t('Ghusl is required once the private parts have met, even without emission (Muslim 348, 349).', 'يجب الغسل بالتقاء الختانين وإن لم يُنزل (مسلم ٣٤٨، ٣٤٩).', 'Le ghousl est obligatoire dès que les parties intimes se sont rencontrées, même sans éjaculation (Mouslim 348, 349).'),
                    t('To return a second time, make wudu between them (Muslim 308).', 'من أراد أن يعود فليتوضأ بينهما (مسلم ٣٠٨).', 'Pour revenir une seconde fois, faites les ablutions entre les deux (Mouslim 308).'),
                    t('To sleep before the ghusl, wash the private parts and make wudu (Bukhari 288, Muslim 305).', 'من أراد النوم قبل الغسل غسل فرجه وتوضأ (البخاري ٢٨٨، مسلم ٣٠٥).', 'Pour dormir avant le ghousl, lavez les parties intimes et faites les ablutions (Boukhari 288, Mouslim 305).'),
                    t('The spouses may bathe together: ʿAʾisha and the Prophet ﷺ bathed from one vessel (Bukhari 250).', 'ويجوز اغتسال الزوجين معاً: كانت عائشة تغتسل مع النبي ﷺ من إناء واحد (البخاري ٢٥٠).', 'Les époux peuvent se laver ensemble : ʿAʾicha et le Prophète ﷺ se lavaient d’un même récipient (Boukhari 250).'),
                    t('Do not let the ghusl make you miss a prayer: it is done before the prayer time ends.', 'ولا تؤخّر الغسل حتى يفوت وقت الصلاة.', 'Ne retardez pas le ghousl au point de manquer une prière.'),
                    t('ʿAzl (withdrawal) was done in his time and he did not forbid it (Bukhari 5209, Muslim 1440); scholars ask that it be with the wife’s agreement.', 'وكانوا يعزلون في عهده ﷺ فلم ينههم (البخاري ٥٢٠٩، مسلم ١٤٤٠)، واشترط العلماء إذن الزوجة.', 'Le ʿazl (retrait) se pratiquait de son temps sans qu’il l’interdise (Boukhari 5209, Mouslim 1440) ; les savants demandent l’accord de l’épouse.')] },
                { links: [{ href: '/at-tahara/#ghusl', icon: 'shower', label: t('Ghusl step by step', 'الغسل خطوة خطوة', 'Le ghousl pas à pas') }, { href: '/al-mara-fil-islam/', icon: 'woman', label: t('Women in Islam', 'المرأة في الإسلام', 'La femme en islam') }] }
            ]
        }
    ]
};

makeGuideApp('jima', DOC, { ar: 'آداب الجماع', en: 'Intimacy in marriage', fr: 'L’intimité dans le mariage' }, { saveProgress });
