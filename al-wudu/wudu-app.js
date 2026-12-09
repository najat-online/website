import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Wudu step by step (5:6, ʿUthman's description, Bukhari 159), its Sunnahs and common mistakes, its duʿas before
// and after (the Bismillah, the shahada, «اللهم اجعلني من التوابين», the sealed parchment, Abu Musa's) and the two
// rakʿas, what it erases, what breaks it, when it is required or recommended, and socks, casts and tayammum in
// short (in full in /at-tahara/). Hadith numbers checked in /api/hadith.
const DOC = {
    lead: t('No prayer without purity. How to make wudu step by step, its Sunnahs and common mistakes, its duʿas, what it erases, what breaks it, and when it is needed.',
        'لا صلاة بغير طهور. كيف تتوضأ خطوة بخطوة، وسنن الوضوء وأخطاؤه الشائعة، وأدعيته، وما يمحوه من الخطايا، وما ينقضه، ومتى يجب.',
        'Pas de prière sans pureté. Comment faire les ablutions pas à pas, leurs Sunnas et erreurs fréquentes, leurs invocations, ce qu’elles effacent, ce qui les annule, et quand elles sont requises.'),
    sections: [
        {
            id: 'verse', icon: 'water_drop', title: t('The command', 'الأمر بالوضوء', 'Le commandement'),
            blocks: [{ verse: [5, 6] }]
        },
        {
            id: 'steps', icon: 'format_list_numbered', title: t('Step by step', 'خطوة بخطوة', 'Pas à pas'),
            blocks: [
                { steps: [
                    { title: t('Intention and Bismillah', 'النية والتسمية', 'Intention et Bismillah'), text: t('Intend wudu in your heart and say “Bismillah”.', 'انوِ الوضوء بقلبك وقل: بسم الله.', 'Ayez l’intention dans le cœur et dites « Bismillah ».') },
                    { title: t('Hands', 'الكفّان', 'Les mains'), text: t('Wash both hands to the wrists three times.', 'اغسل كفيك ثلاثاً.', 'Lavez les deux mains jusqu’aux poignets trois fois.') },
                    { title: t('Mouth and nose', 'المضمضة والاستنشاق', 'Bouche et nez'), text: t('Rinse the mouth, draw water into the nose and blow it out, three times.', 'تمضمض واستنشق واستنثر ثلاثاً.', 'Rincez la bouche, aspirez l’eau par le nez et rejetez-la, trois fois.') },
                    { title: t('Face', 'الوجه', 'Le visage'), text: t('Wash the face from hairline to chin and ear to ear, three times.', 'اغسل وجهك من منابت الشعر إلى الذقن ومن الأذن إلى الأذن ثلاثاً.', 'Lavez le visage, du front au menton et d’une oreille à l’autre, trois fois.') },
                    { title: t('Arms', 'اليدان', 'Les bras'), text: t('Wash the right arm then the left, up to and including the elbows, three times.', 'اغسل يدك اليمنى ثم اليسرى إلى المرفقين مع المرفقين ثلاثاً.', 'Lavez le bras droit puis le gauche, coudes compris, trois fois.') },
                    { title: t('Head and ears', 'الرأس والأذنان', 'La tête et les oreilles'), text: t('Wipe the head with wet hands, front to back and back again, then wipe the ears, once.', 'امسح رأسك بيديك مبلولتين من مقدمه إلى قفاه ثم ردّهما، ثم امسح أذنيك، مرة واحدة.', 'Passez les mains mouillées sur la tête, d’avant en arrière puis retour, puis sur les oreilles, une fois.') },
                    { title: t('Feet', 'الرجلان', 'Les pieds'), text: t('Wash the right foot then the left, up to and including the ankles, between the toes, three times.', 'اغسل رجلك اليمنى ثم اليسرى إلى الكعبين مع الكعبين وخلّل الأصابع ثلاثاً.', 'Lavez le pied droit puis le gauche, chevilles comprises, entre les orteils, trois fois.') }] },
                { tip: t('The obligatory parts are those in the verse: face, arms, wiping the head and feet, once each, with no long break (the Maliki school adds rubbing and continuity). Rinsing the mouth and nose, the ears, and three times are Sunnah.',
                    'الفرائض ما في الآية: الوجه واليدان ومسح الرأس والرجلان مرة مرة، مع الموالاة (ويزيد المالكية الدَّلك). والمضمضة والاستنشاق ومسح الأذنين والتثليث سنن.',
                    'Les parties obligatoires sont celles du verset : visage, bras, passage sur la tête et pieds, une fois chacun, sans longue interruption (les malikites ajoutent la friction). Bouche, nez, oreilles et le fait de laver trois fois sont Sunna.') },
                { hadith: { text: t('ʿUthman made wudu this way, then said: “I saw the Messenger of Allah ﷺ make wudu like this wudu of mine.”', 'توضأ عثمان على هذا الوصف ثم قال: «رَأَيْتُ رَسُولَ اللَّهِ ﷺ تَوَضَّأَ نَحْوَ وُضُوئِي هَذَا».', 'ʿOthman fit ainsi les ablutions puis dit : « J’ai vu le Messager d’Allah ﷺ faire les ablutions comme celles-ci. »'), ref: t('Bukhari 159', 'البخاري ١٥٩', 'Boukhari 159') } }
            ]
        },
        {
            id: 'sunan', icon: 'star', title: t('The Sunnahs of wudu', 'سنن الوضوء', 'Les Sunnas des ablutions'),
            blocks: [
                { p: t('Wudu is valid with its obligatory parts alone. These make it complete, as the Prophet ﷺ did it:', 'يصح الوضوء بفرائضه وحدها، وهذه السنن تكمّله كما كان يفعله النبي ﷺ:', 'Les ablutions sont valides avec leurs seules parties obligatoires. Ceci les rend complètes, comme le Prophète ﷺ les faisait :') },
                { list: [
                    t('The siwak (or brushing the teeth) before it: “Were it not hard on my community, I would have ordered them to use the siwak with every prayer” (Bukhari 887).', 'السواك قبله: «لَوْلاَ أَنْ أَشُقَّ عَلَى أُمَّتِي لَأَمَرْتُهُمْ بِالسِّوَاكِ مَعَ كُلِّ صَلاَةٍ» (البخاري 887).', 'Le siwak (ou se brosser les dents) avant : « Si ce n’était pénible pour ma communauté, je leur aurais ordonné le siwak à chaque prière » (Boukhari 887).'),
                    t('Starting with the right: he ﷺ liked to begin with the right in washing himself and in all things (Bukhari 168).', 'البدء باليمين: كان ﷺ يعجبه التيمّن في طهوره وفي شأنه كله (البخاري 168).', 'Commencer par la droite : il ﷺ aimait commencer par la droite en se lavant et en toute chose (Boukhari 168).'),
                    t('Going between the fingers and toes, and drawing water well into the nose unless fasting (Abu Dawud 142).', 'تخليل الأصابع، والمبالغة في الاستنشاق إلا أن تكون صائمًا (أبو داود 142).', 'Passer entre les doigts et les orteils, et bien aspirer l’eau par le nez sauf en jeûnant (Abou Daoud 142).'),
                    t('Running wet fingers through a thick beard (Tirmidhi 31).', 'تخليل اللحية الكثة (الترمذي 31).', 'Passer les doigts mouillés dans une barbe épaisse (Tirmidhi 31).'),
                    t('Washing a little beyond the limits: above the elbows and the ankles, as Abu Hurayra showed (Muslim 246).', 'إطالة الغرة والتحجيل: غسل ما فوق المرفقين والكعبين قليلًا، كما فعل أبو هريرة (مسلم 246).', 'Laver un peu au-delà des limites : au-dessus des coudes et des chevilles, comme le montra Abou Hourayra (Mouslim 246).'),
                    t('Three times each. Once is enough (Bukhari 157), twice too (Bukhari 158), three is the most (Bukhari 159).', 'التثليث: ويجزئ مرة (البخاري 157)، ومرتين (البخاري 158)، والثلاث أكمل (البخاري 159).', 'Trois fois chaque partie. Une fois suffit (Boukhari 157), deux aussi (Boukhari 158), trois est le plus complet (Boukhari 159).'),
                    t('Little water: he ﷺ made wudu with one mudd, what two cupped hands hold (Bukhari 201).', 'الاقتصاد في الماء: كان ﷺ يتوضأ بالمُدّ، وهو ملء الكفين (البخاري 201).', 'Peu d’eau : il ﷺ faisait les ablutions avec un mudd, ce que tiennent deux mains jointes (Boukhari 201).')
                ] }
            ]
        },
        {
            id: 'mistakes', icon: 'report', title: t('Common mistakes', 'أخطاء شائعة', 'Erreurs fréquentes'),
            blocks: [
                { list: [
                    t('Leaving the heels or a spot dry. He ﷺ called out: “Woe to the heels from the Fire!” (Bukhari 60), and sent back a man who had left a spot the size of a nail: “Go back and make your wudu well” (Muslim 243).', 'ترك العقبين أو موضع دون غسل: نادى ﷺ: «وَيْلٌ لِلْأَعْقَابِ مِنَ النَّارِ» (البخاري 60)، وردّ رجلًا ترك موضع ظفر فقال: «ارْجِعْ فَأَحْسِنْ وُضُوءَكَ» (مسلم 243).', 'Laisser les talons ou un endroit sec. Il ﷺ s’écria : « Malheur aux talons, du Feu ! » (Boukhari 60), et renvoya un homme qui avait laissé un endroit de la taille d’un ongle : « Retourne et fais bien tes ablutions » (Mouslim 243).'),
                    t('A layer that keeps water off the skin: nail polish, glue, thick paint. Remove it first; henna, which only colours, does not matter.', 'ما يمنع وصول الماء إلى البشرة كطلاء الأظافر والغراء والدهان السميك: أزِله قبل الوضوء، أما الحناء الذي هو لون فقط فلا يضر.', 'Une couche qui empêche l’eau d’atteindre la peau : vernis, colle, peinture épaisse. Retirez-la avant ; le henné, simple couleur, ne gêne pas.'),
                    t('Washing more than three times: “Whoever adds to this has done wrong and transgressed” (Abu Dawud 135).', 'الزيادة على ثلاث: «فَمَنْ زَادَ عَلَى هَذَا فَقَدْ أَسَاءَ وَتَعَدَّى وَظَلَمَ» (أبو داود 135).', 'Laver plus de trois fois : « Quiconque ajoute à cela a mal agi et transgressé » (Abou Daoud 135).'),
                    t('Wasting water, even from a running tap.', 'الإسراف في الماء ولو كان من صنبور جارٍ.', 'Gaspiller l’eau, même d’un robinet qui coule.'),
                    t('Saying the intention aloud: it is in the heart.', 'التلفظ بالنية، ومحلها القلب.', 'Prononcer l’intention à voix haute : elle est dans le cœur.'),
                    t('Wiping the neck: no authentic hadith; most scholars do not count it a Sunnah.', 'مسح الرقبة: لم يصح فيه حديث، ولا يعدّه أكثر العلماء سنة.', 'Passer la main sur la nuque : aucun hadith authentique ; la plupart des savants n’en font pas une Sunna.'),
                    t('Repeating wudu out of whispering doubts. If you are sure you made it, you have it.', 'إعادة الوضوء للوسوسة، ومن تيقّن الوضوء فهو على وضوئه.', 'Refaire ses ablutions par doutes obsédants. Si vous êtes sûr de les avoir faites, vous les avez.')
                ] }
            ]
        },
        {
            id: 'dua', icon: 'front_hand', title: t('The duʿas of wudu: before and after', 'أدعية الوضوء: قبله وبعده', 'Les invocations des ablutions : avant et après'),
            blocks: [
                { h: t('Before: Bismillah', 'قبله: التسمية', 'Avant : Bismillah') },
                { hadith: { text: t('Say «بِسْمِ اللَّهِ» as you begin. “There is no wudu for one who does not mention the name of Allah over it.”', 'تقول عند البدء: «بِسْمِ اللَّهِ». و«لَا وُضُوءَ لِمَنْ لَمْ يَذْكُرِ اسْمَ اللَّهِ عَلَيْهِ».', 'Dis «بِسْمِ اللَّهِ» en commençant. « Pas d’ablutions pour qui n’y mentionne pas le nom d’Allah. »'),
                    ref: t('Abu Dawud 101, Tirmidhi 25, Ibn Majah 399', 'أبو داود ١٠١، الترمذي ٢٥، ابن ماجه ٣٩٩', 'Abou Daoud 101, Tirmidhi 25, Ibn Maja 399') } },
                { p: t('He ﷺ put his hand in the water and said to the Companions: “Make wudu in the name of Allah”, and the water flowed between his fingers (al-Nasaʾi 78). Most scholars hold the Bismillah to be Sunnah; the Hanbalis make it obligatory for one who remembers it. If you forget it, your wudu is still valid.', 'ووضع ﷺ يده في الإناء وقال لأصحابه: «تَوَضَّئُوا بِسْمِ اللَّهِ»، فرأوا الماء يفور من بين أصابعه (النسائي ٧٨). والتسمية سنة عند الجمهور، وأوجبها الحنابلة مع الذكر، ومن نسيها صحّ وضوؤه.', 'Il ﷺ mit la main dans l’eau et dit aux Compagnons : « Faites les ablutions au nom d’Allah », et l’eau jaillit d’entre ses doigts (an-Nasaʾi 78). La plupart des savants la tiennent pour Sunna ; les hanbalites l’obligent à qui s’en souvient. Si tu l’oublies, tes ablutions restent valides.') },
                { h: t('During: no duʿa for each limb', 'أثناءه: لا دعاء لكل عضو', 'Pendant : pas d’invocation pour chaque membre') },
                { tip: t('The duʿas often said while washing each limb («O Allah, whiten my face on the day faces are whitened…») have no basis in the Sunnah; al-Nawawi and others said so. During wudu, remember Allah as you like, and keep the words of the Sunnah for before and after.', 'الأدعية التي تُقال عند غسل كل عضو («اللهم بيّض وجهي يوم تبيضّ وجوه…») لا أصل لها في السنة، نصّ على ذلك النووي وغيره. فاذكر الله أثناء الوضوء بما شئت، واجعل الألفاظ الواردة لما قبله وما بعده.', 'Les invocations souvent dites en lavant chaque membre (« Ô Allah, blanchis mon visage le jour où des visages blanchiront… ») n’ont pas de fondement dans la Sunna ; an-Nawawi et d’autres l’ont dit. Pendant les ablutions, évoque Allah comme tu veux, et garde les paroles de la Sunna pour avant et après.'), icon: 'info' },
                { h: t('After: the shahada', 'بعده: الشهادتان', 'Après : la chahada') },
                { hadith: { text: t('“Whoever makes wudu well then says: I bear witness that there is no god but Allah alone, without partner, and that Muhammad is His servant and Messenger — the eight gates of Paradise are opened for him, to enter by whichever he wishes.”',
                    '«مَنْ تَوَضَّأَ فَأَحْسَنَ الْوُضُوءَ ثُمَّ قَالَ: أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، فُتِحَتْ لَهُ أَبْوَابُ الْجَنَّةِ الثَّمَانِيَةُ يَدْخُلُ مِنْ أَيِّهَا شَاءَ».',
                    '« Qui fait bien les ablutions puis dit : J’atteste qu’il n’y a de dieu qu’Allah, seul, sans associé, et que Mouhammad est Son serviteur et Messager — les huit portes du Paradis lui sont ouvertes, il entre par celle qu’il veut. »'),
                    ref: t('Muslim 234 (ʿUmar)', 'مسلم ٢٣٤ (عمر)', 'Mouslim 234 (ʿOmar)') } },
                { hadith: { text: t('Al-Tirmidhi’s narration adds: “O Allah, make me among those who repent and make me among those who purify themselves.”', 'وزاد الترمذي: «اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ، وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ».', 'La version d’at-Tirmidhi ajoute : « Ô Allah, mets-moi parmi ceux qui se repentent et parmi ceux qui se purifient. »'),
                    ref: t('Tirmidhi 55, graded sahih by al-Albani', 'الترمذي ٥٥، وصححه الألباني', 'Tirmidhi 55, jugé authentique par al-Albani') } },
                { hadith: { text: t('“Whoever makes wudu then says: Glory be to You, O Allah, and praise; I bear witness that there is no god but You; I seek Your forgiveness and turn to You — it is written on a parchment and sealed, and not broken until the Day of Resurrection.”', '«مَنْ تَوَضَّأَ فَقَالَ: سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ، كُتِبَ فِي رَقٍّ ثُمَّ طُبِعَ بِطَابَعٍ فَلَمْ يُكْسَرْ إِلَى يَوْمِ الْقِيَامَةِ».', '« Qui fait les ablutions puis dit : Gloire à Toi, ô Allah, et louange ; j’atteste qu’il n’y a de dieu que Toi ; je Te demande pardon et me repens à Toi — c’est écrit sur un parchemin scellé, qui ne sera pas brisé jusqu’au Jour de la Résurrection. »'),
                    ref: t('al-Nasaʾi, ʿAmal al-yawm wa al-layla 81 (Abu Saʿid); graded sahih by al-Albani', 'النسائي في عمل اليوم والليلة ٨١ (أبو سعيد)، وصححه الألباني', 'an-Nasaʾi, ʿAmal al-yawm wa al-layla 81 (Abou Saʿid) ; jugé authentique par al-Albani') } },
                { hadith: { text: t('Abu Musa said: I brought the Prophet ﷺ water for wudu; he made wudu, prayed, and said: “O Allah, forgive me my sin, make my home spacious for me, and bless me in my provision.”',
                    'عن أبي موسى رضي الله عنه قال: أتيت رسول الله ﷺ بوضوء فتوضأ وصلى، وقال: «اللَّهُمَّ اغْفِرْ لِي ذَنْبِي، وَوَسِّعْ لِي فِي دَارِي، وَبَارِكْ لِي فِي رِزْقِي».',
                    'Abou Moussa a dit : J’ai apporté au Prophète ﷺ de l’eau pour les ablutions ; il les fit, pria et dit : « Ô Allah, pardonne-moi mon péché, élargis pour moi ma demeure, et bénis-moi dans ma subsistance. »'),
                    ref: t('al-Nasaʾi, ʿAmal al-yawm wa al-layla 80; graded sound by al-Arnaʾut', 'النسائي في عمل اليوم والليلة ٨٠، وصححه الأرناؤوط', 'an-Nasaʾi, ʿAmal al-yawm wa al-layla 80 ; jugé authentique par al-Arnaʾout') } },
                { p: t('Some scholars hold this last one is a supplication for any time, not tied to wudu. Raising the eyes to the sky while saying the shahada comes in a weak narration (Abu Dawud 170): say it without that.', 'ومن العلماء من جعل هذا الدعاء الأخير مطلقًا غير مقيّد بالوضوء. أما رفع البصر إلى السماء عند الشهادتين فجاء في رواية ضعيفة (أبو داود ١٧٠)، فقلها دون ذلك.', 'Certains savants voient dans cette dernière une invocation de tout moment, non liée aux ablutions. Lever les yeux au ciel en disant la chahada vient d’une narration faible (Abou Daoud 170) : dis-la sans cela.') },
                { h: t('Then two rakʿas', 'ثم ركعتان', 'Puis deux rakʿas') },
                { p: t('ʿUthman, after showing the Prophet’s wudu, reported: “Whoever makes wudu like this wudu of mine, then prays two rakʿas without his mind wandering, his past sins are forgiven” (Bukhari 159). And Bilal’s footsteps were heard in Paradise because he prayed after every wudu (Bukhari 1149).', 'وروى عثمان بعد أن أراهم وضوء النبي ﷺ: «مَنْ تَوَضَّأَ نَحْوَ وُضُوئِي هَذَا، ثُمَّ صَلَّى رَكْعَتَيْنِ لَا يُحَدِّثُ فِيهِمَا نَفْسَهُ، غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ» (البخاري ١٥٩). وسُمع دفّ نعلَي بلال في الجنة لأنه كان يصلي بعد كل طهور (البخاري ١١٤٩).', 'ʿOthman, après avoir montré les ablutions du Prophète, rapporta : « Qui fait les ablutions comme les miennes, puis prie deux rakʿas sans se laisser distraire, ses péchés passés sont pardonnés » (Boukhari 159). Et les pas de Bilal furent entendus au Paradis parce qu’il priait après chaque ablution (Boukhari 1149).') },
                { check: { id: 'wudu.duas', items: [
                    { text: t('Bismillah before', 'التسمية قبله', 'Bismillah avant') },
                    { text: t('The shahada after', 'الشهادتان بعده', 'La chahada après'), opens: [{ hadith: ['muslim', 234], label: t('The hadith', 'الحديث', 'Le hadith') }] },
                    { text: t('“Make me among those who repent…”', '«اللهم اجعلني من التوابين…»', '« Mets-moi parmi ceux qui se repentent… »'), tag: 'sunnah' },
                    { text: t('Two rakʿas', 'ركعتان بعده', 'Deux rakʿas'), tag: 'sunnah', opens: [{ href: '/rakata-al-wudu/', icon: 'self_improvement', label: t('How', 'كيف', 'Comment') }] }] } }
            ]
        },
        {
            id: 'after', icon: 'auto_awesome', title: t('What wudu erases', 'ما يمحوه الوضوء', 'Ce que les ablutions effacent'),
            blocks: [
                { hadith: { text: t('“Whoever makes wudu and does it well, his sins leave his body, even from under his nails.”', '«مَنْ تَوَضَّأَ فَأَحْسَنَ الْوُضُوءَ خَرَجَتْ خَطَايَاهُ مِنْ جَسَدِهِ حَتَّى تَخْرُجَ مِنْ تَحْتِ أَظْفَارِهِ».', '« Qui fait bien les ablutions, ses péchés sortent de son corps, jusque sous ses ongles. »'), ref: t('Muslim 245 (ʿUthman)', 'مسلم ٢٤٥ (عثمان)', 'Mouslim 245 (ʿOthman)') } },
                { list: [
                    t('Limb by limb: as the face is washed, every sin the eyes looked at leaves with the water; so with the hands and the feet, until one comes out pure (Muslim 244).', 'عضوًا عضوًا: إذا غسل وجهه خرجت مع الماء كل خطيئة نظر إليها بعينيه، وكذلك اليدان والرجلان، حتى يخرج نقيًّا من الذنوب (مسلم 244).', 'Membre par membre : en lavant le visage, chaque péché regardé par les yeux part avec l’eau ; de même les mains et les pieds, jusqu’à sortir pur (Mouslim 244).'),
                    t('Wudu done fully when it is hard (cold water, tiredness) erases sins and raises ranks (Muslim 251).', 'إسباغ الوضوء على المكاره (كالبرد والتعب) يمحو الخطايا ويرفع الدرجات (مسلم 251).', 'Les ablutions bien faites quand c’est pénible (eau froide, fatigue) effacent les péchés et élèvent les degrés (Mouslim 251).'),
                    t('His community will come on the Day of Resurrection with faces, hands and feet shining from the traces of wudu (Bukhari 136).', 'تأتي أمته يوم القيامة غرًّا محجّلين من آثار الوضوء (البخاري 136).', 'Sa communauté viendra au Jour de la Résurrection, visage, mains et pieds rayonnants des traces des ablutions (Boukhari 136).'),
                    t('“None keeps up wudu but a believer” (Ibn Majah 277).', '«وَلَا يُحَافِظُ عَلَى الْوُضُوءِ إِلَّا مُؤْمِنٌ» (ابن ماجه 277).', '« Seul un croyant veille sur ses ablutions » (Ibn Maja 277).')
                ] }
            ]
        },
        {
            id: 'breaks', icon: 'block', title: t('What breaks wudu', 'نواقض الوضوء', 'Ce qui annule les ablutions'),
            blocks: [
                { list: [
                    t('Anything leaving the front or back passage: urine, stool, wind.', 'ما خرج من السبيلين: البول والغائط والريح.', 'Ce qui sort des voies naturelles : urine, selles, gaz.'),
                    t('Deep sleep, fainting or losing one’s mind.', 'النوم المستغرق والإغماء وزوال العقل.', 'Le sommeil profond, l’évanouissement ou la perte de conscience.'),
                    t('What requires a full bath (ghusl).', 'ما يوجب الغسل.', 'Ce qui oblige au grand lavage (ghousl).'),
                    t('Touching the private parts, and touching with desire: the schools differ on these.', 'مسّ الفرج، واللمس بشهوة: وفيهما خلاف بين المذاهب.', 'Toucher le sexe, et le toucher avec désir : les écoles divergent.')] },
                { tip: t('Doubt does not break wudu: if you are sure you had it and doubt whether you lost it, you still have it (Muslim 362). For the Maliki school, a doubt about losing it does require wudu again.', 'الشك لا ينقض الوضوء: من تيقن الطهارة وشك في الحدث فهو على طهارته (مسلم ٣٦٢). وعند المالكية يتوضأ من شك في الحدث.', 'Le doute n’annule pas : si vous êtes sûr d’avoir les ablutions et doutez de les avoir perdues, vous les gardez (Mouslim 362). Pour les malikites, ce doute oblige à les refaire.') },
                { tip: t('Constant bleeding, or urine or wind that cannot be held: make wudu when each prayer’s time has come, and pray with it whatever comes out (Bukhari 228).', 'من به سلس بول أو ريح أو استحاضة: يتوضأ لكل صلاة بعد دخول وقتها، ويصلي بوضوئه ولو خرج شيء (البخاري 228).', 'Saignement continu, ou urine ou gaz qu’on ne peut retenir : faites les ablutions à l’heure de chaque prière, et priez avec, même si quelque chose sort (Boukhari 228).'), icon: 'info' }
            ]
        },
        {
            id: 'when', icon: 'schedule', title: t('When wudu is needed', 'متى يجب الوضوء ومتى يُستحب', 'Quand les ablutions sont requises'),
            blocks: [
                { h: t('Required', 'يجب', 'Requises') },
                { list: [
                    t('For every prayer, obligatory or voluntary, and the funeral prayer: “No prayer is accepted without purification” (Muslim 224).', 'للصلاة فرضها ونفلها وصلاة الجنازة: «لَا تُقْبَلُ صَلَاةٌ بِغَيْرِ طُهُورٍ» (مسلم 224).', 'Pour toute prière, obligatoire ou surérogatoire, et la prière funèbre : « Aucune prière n’est acceptée sans purification » (Mouslim 224).'),
                    t('For the tawaf around the Kaaba (most scholars).', 'للطواف بالكعبة (عند الجمهور).', 'Pour le tawaf autour de la Kaaba (la majorité des savants).'),
                    t('For touching the mushaf (the four schools); reading from memory does not need it.', 'لمسّ المصحف (عند المذاهب الأربعة)، أما القراءة عن ظهر قلب فلا تشترطه.', 'Pour toucher le Moushaf (les quatre écoles) ; réciter de mémoire ne le demande pas.')
                ] },
                { h: t('Recommended', 'يُستحب', 'Recommandées') },
                { list: [
                    t('Before sleeping, then lying on the right side with the duʿa (Bukhari 247).', 'عند النوم، ثم الاضطجاع على الشق الأيمن مع الدعاء (البخاري 247).', 'Avant de dormir, puis se coucher sur le côté droit avec l’invocation (Boukhari 247).'),
                    t('Renewing it for each prayer: he ﷺ made wudu for every prayer (Bukhari 214).', 'تجديده لكل صلاة: كان ﷺ يتوضأ عند كل صلاة (البخاري 214).', 'Le renouveler pour chaque prière : il ﷺ faisait les ablutions pour chaque prière (Boukhari 214).'),
                    t('For dhikr, duʿa and reading the Quran by heart.', 'لذكر الله والدعاء وقراءة القرآن عن ظهر قلب.', 'Pour l’évocation, l’invocation et la récitation du Coran de mémoire.'),
                    t('Before ghusl, and between two times with one’s spouse (Muslim 308).', 'قبل الغسل، وبين الجماعين (مسلم 308).', 'Avant le ghousl, et entre deux rapports avec son conjoint (Mouslim 308).'),
                    t('After eating camel meat: he ﷺ said “yes” when asked (Muslim 360). The Hanbali school makes it obligatory.', 'بعد أكل لحم الإبل: قال ﷺ «نَعَمْ» لما سُئل (مسلم 360)، وأوجبه الحنابلة.', 'Après avoir mangé de la viande de chameau : il ﷺ répondit « oui » (Mouslim 360). L’école hanbalite l’oblige.')
                ] }
            ]
        },
        {
            id: 'more', icon: 'hiking', title: t('Socks, casts, and no water', 'الخفان والجبيرة وفقد الماء', 'Chaussettes, plâtres, et sans eau'),
            blocks: [
                { list: [
                    t('Socks or leather khuffs put on after a full wudu can be wiped over instead of washing the feet: a day and a night at home, three days travelling (Muslim 276).', 'الخفان أو الجوربان إذا لُبسا على طهارة كاملة يُمسح عليهما بدل غسل الرجلين: يومًا وليلة للمقيم، وثلاثة أيام للمسافر (مسلم 276).', 'Les chaussettes ou khouffs mis après des ablutions complètes peuvent être essuyés au lieu de laver les pieds : un jour et une nuit chez soi, trois jours en voyage (Mouslim 276).'),
                    t('A cast or bandage that must stay on: wash what is around it and wipe over it with a wet hand, for as long as it is needed.', 'الجبيرة أو اللفافة التي يضر نزعها: يُغسل ما حولها ويُمسح عليها باليد المبلولة ما دامت الحاجة.', 'Un plâtre ou bandage qui doit rester : lavez autour et passez la main mouillée dessus, tant qu’il le faut.'),
                    t('No water, or water would harm you: tayammum with clean earth, striking it once and wiping the face and hands (Bukhari 338; 5:6).', 'فقد الماء أو ضرر استعماله: التيمم بالصعيد الطيب، بضربة واحدة يمسح بها الوجه والكفين (البخاري 338؛ المائدة 6).', 'Pas d’eau, ou elle vous nuirait : le tayammum avec une terre propre, en la frappant une fois et en passant sur le visage et les mains (Boukhari 338 ; 5:6).')
                ] },
                { links: [{ href: '/at-tahara/#khuff', icon: 'hiking', label: t('Wiping over socks, in full', 'المسح على الخفين بالتفصيل', 'Le passage sur les chaussettes, en détail') }, { href: '/at-tahara/#tayammum', icon: 'landscape', label: t('Tayammum, in full', 'التيمم بالتفصيل', 'Le tayammum, en détail') }, { href: '/at-tahara/#ghusl', icon: 'shower', label: t('Ghusl', 'الغسل', 'Le ghousl') }] },
                { links: [{ href: '/taallum-as-salat/', icon: 'accessibility_new', label: t('How to pray', 'كيفية الصلاة', 'Comment prier') }, { href: '/al-mashy-ilal-masjid/', icon: 'directions_walk', label: t('Then walk to the mosque', 'ثم امشِ إلى المسجد', 'Puis marchez vers la mosquée') }] }
            ]
        }
    ]
};

makeGuideApp('wudu', DOC, { ar: 'الوضوء', en: 'Wudu', fr: 'Les ablutions' }, { saveProgress });
