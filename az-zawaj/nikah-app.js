import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Marriage (النكاح): why marry, choosing a spouse, the proposal and the look, istikhara, the contract (guardian,
// witnesses, consent, mahr — with the views of the schools), the wedding and the walima, rights on both sides,
// and resolving disputes. Intimacy is in /adab-al-jima/ (locked). Every hadith checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Marriage is a Sunnah of the prophets and a sign of Allah: tranquillity, affection and mercy. Here is the way from the choice to the home.',
        'الزواج سنة الأنبياء وآية من آيات الله: سكنٌ ومودّة ورحمة. وهذا الطريق من الاختيار إلى البيت.',
        'Le mariage est une sunna des prophètes et un signe d’Allah : sérénité, affection et miséricorde. Voici le chemin, du choix jusqu’au foyer.'),
    sections: [
        {
            id: 'why', icon: 'favorite', title: t('Why marry', 'لماذا الزواج', 'Pourquoi se marier'),
            blocks: [
                { verse: [30, 21] },
                H('“O young people, whoever of you can afford marriage, let him marry, for it lowers the gaze and guards chastity. Whoever cannot, let him fast, for it is a shield for him.”',
                    '«يَا مَعْشَرَ الشَّبَابِ، مَنِ اسْتَطَاعَ مِنْكُمُ الْبَاءَةَ فَلْيَتَزَوَّجْ، فَإِنَّهُ أَغَضُّ لِلْبَصَرِ وَأَحْصَنُ لِلْفَرْجِ، وَمَنْ لَمْ يَسْتَطِعْ فَعَلَيْهِ بِالصَّوْمِ فَإِنَّهُ لَهُ وِجَاءٌ».',
                    '« Ô jeunes gens, que celui d’entre vous qui en a les moyens se marie, car cela baisse le regard et préserve la chasteté. Celui qui ne le peut pas, qu’il jeûne, car c’est pour lui une protection. »',
                    t('Bukhari 5066, Muslim 1400 (Ibn Masʿud)', 'البخاري ٥٠٦٦، مسلم ١٤٠٠ (ابن مسعود)', 'Boukhari 5066, Mouslim 1400 (Ibn Masʿoud)')),
                { p: t('To three men who wanted to pray all night, fast every day and never marry, he ﷺ said: “I pray and I sleep, I fast and I break my fast, and I marry women. Whoever turns away from my Sunnah is not of me” (Bukhari 5063).',
                    'وقال ﷺ للثلاثة الذين أراد أحدهم قيام الليل أبداً، والآخر صيام الدهر، والثالث اعتزال النساء: «لَكِنِّي أَصُومُ وَأُفْطِرُ، وَأُصَلِّي وَأَرْقُدُ، وَأَتَزَوَّجُ النِّسَاءَ، فَمَنْ رَغِبَ عَنْ سُنَّتِي فَلَيْسَ مِنِّي» (البخاري ٥٠٦٣).',
                    'À trois hommes dont l’un voulait prier toute la nuit, l’autre jeûner sans cesse et le troisième ne jamais se marier, il ﷺ dit : « Moi je jeûne et je romps le jeûne, je prie et je dors, et j’épouse des femmes. Celui qui se détourne de ma Sunna n’est pas des miens » (Boukhari 5063).') },
                { verse: [24, 32] }
            ]
        },
        {
            id: 'choose', icon: 'search', title: t('Choosing a spouse', 'اختيار الزوج', 'Choisir son conjoint'),
            blocks: [
                H('“A woman is married for four things: her wealth, her lineage, her beauty and her religion. Win the one with religion, may your hands be blessed.”',
                    '«تُنْكَحُ الْمَرْأَةُ لِأَرْبَعٍ: لِمَالِهَا، وَلِحَسَبِهَا، وَلِجَمَالِهَا، وَلِدِينِهَا، فَاظْفَرْ بِذَاتِ الدِّينِ تَرِبَتْ يَدَاكَ».',
                    '« On épouse une femme pour quatre choses : sa fortune, sa lignée, sa beauté et sa religion. Choisis celle qui a la religion, que tes mains soient bénies. »',
                    t('Bukhari 5090, Muslim 1466 (Abu Hurayra)', 'البخاري ٥٠٩٠، مسلم ١٤٦٦ (أبو هريرة)', 'Boukhari 5090, Mouslim 1466 (Abou Hourayra)')),
                H('“If someone whose religion and character please you comes to you with a proposal, marry him. If you do not, there will be trial on earth and great corruption.”',
                    '«إِذَا خَطَبَ إِلَيْكُمْ مَنْ تَرْضَوْنَ دِينَهُ وَخُلُقَهُ فَزَوِّجُوهُ، إِلَّا تَفْعَلُوا تَكُنْ فِتْنَةٌ فِي الْأَرْضِ وَفَسَادٌ عَرِيضٌ».',
                    '« Si se présente à vous quelqu’un dont la religion et le caractère vous satisfont, mariez-le. Sinon, il y aura sur terre une épreuve et une grande corruption. »',
                    t('Tirmidhi 1084 (Abu Hurayra), hasan', 'الترمذي ١٠٨٤ (أبو هريرة)، حسن', 'Tirmidhi 1084 (Abou Hourayra), hasan')),
                { cards: [
                    { icon: 'mosque', title: t('Religion', 'الدين', 'La religion'), text: t('Prayer kept, honesty, fear of Allah in private: the foundation that lasts.', 'محافظة على الصلاة، وصدق، وخشية لله في السر: الأساس الذي يبقى.', 'La prière gardée, l’honnêteté, la crainte d’Allah en privé : la base qui dure.') },
                    { icon: 'sentiment_satisfied', title: t('Character', 'الخُلُق', 'Le caractère'), text: t('Gentleness, patience, how they treat their parents, how they speak when angry.', 'الرفق والصبر، وكيف يعامل والديه، وكيف يتكلم إذا غضب.', 'La douceur, la patience, la façon de traiter ses parents, de parler sous la colère.') },
                    { icon: 'handshake', title: t('Compatibility', 'الكفاءة والتوافق', 'La compatibilité'), text: t('Goals, where to live, children, work, family: talk about them before, not after.', 'الأهداف، ومكان السكن، والأولاد، والعمل، والأهل: تحدّثا فيها قبلُ لا بعدُ.', 'Projets, lieu de vie, enfants, travail, familles : parlez-en avant, pas après.') }
                ] }
            ]
        },
        {
            id: 'proposal', icon: 'forum', title: t('The proposal and the look', 'الخِطبة والنظر', 'La demande et le regard'),
            blocks: [
                { p: t('A man told him ﷺ he would marry a woman of the Ansar. He asked: “Have you looked at her?” — “No.” — “Go and look at her” (Muslim 1424). And to al-Mughira: “Look at her, for it is more likely to bring lasting love between you” (Tirmidhi 1087).',
                    'أخبره ﷺ رجل أنه تزوج امرأة من الأنصار فقال: «أَنَظَرْتَ إِلَيْهَا؟» قال: لا، قال: «فَاذْهَبْ فَانْظُرْ إِلَيْهَا» (مسلم ١٤٢٤). وقال للمغيرة: «انْظُرْ إِلَيْهَا فَإِنَّهُ أَحْرَى أَنْ يُؤْدَمَ بَيْنَكُمَا» (الترمذي ١٠٨٧).',
                    'Un homme lui ﷺ annonça qu’il allait épouser une femme des Ansar. Il demanda : « L’as-tu regardée ? » — « Non. » — « Va la regarder » (Mouslim 1424). Et à al-Moughira : « Regarde-la, car cela favorise une entente durable entre vous » (Tirmidhi 1087).') },
                { list: [
                    t('The look is at the face and hands, with her knowledge or her family’s, once the intention to propose is serious.', 'النظر إلى الوجه والكفّين، بعلمها أو علم أهلها، إذا عزم على الخطبة.', 'Le regard porte sur le visage et les mains, à sa connaissance ou à celle de sa famille, une fois l’intention sérieuse.'),
                    t('Meetings in the presence of a mahram, never alone: the fiancée is still a stranger until the contract.', 'اللقاء بحضور محرم، لا خلوة: المخطوبة أجنبية حتى العقد.', 'Les rencontres en présence d’un mahram, jamais seuls : la fiancée reste étrangère jusqu’au contrat.'),
                    t('Do not propose over your brother’s proposal until he leaves it or allows it (Bukhari 5142).', 'لا يخطب على خطبة أخيه حتى يترك أو يأذن (البخاري ٥١٤٢).', 'Ne pas demander une femme déjà demandée par un frère, sauf s’il renonce ou le permet (Boukhari 5142).'),
                    t('Be truthful about yourself: health, debts, past marriages, work.', 'اصدُق عن نفسك: الصحة والدَّين والزواج السابق والعمل.', 'Soyez véridique sur vous-même : santé, dettes, mariages passés, travail.'),
                    t('Pray istikhara, consult people who know, then decide and trust Allah.', 'صلِّ الاستخارة، واستشر من يعرف، ثم اعزم وتوكّل على الله.', 'Priez l’istikhara, consultez ceux qui savent, puis décidez et faites confiance à Allah.')
                ] },
                { links: [{ href: '/adiyat-al-amal-wad-dirasa/#decide', icon: 'alt_route', label: t('The istikhara prayer and duʿa', 'صلاة الاستخارة ودعاؤها', 'La prière et l’invocation de l’istikhara') }] }
            ]
        },
        {
            id: 'contract', icon: 'edit_note', title: t('The contract', 'عقد النكاح', 'Le contrat'),
            blocks: [
                { steps: [
                    { title: t('Consent of both', 'رضا الطرفين', 'Le consentement des deux'), text: t('“A previously married woman is not married until she is consulted, nor a virgin until her permission is asked” — and her permission is her silence (Bukhari 5136, Muslim 1419). A forced marriage can be annulled.', '«لَا تُنْكَحُ الْأَيِّمُ حَتَّى تُسْتَأْمَرَ، وَلَا تُنْكَحُ الْبِكْرُ حَتَّى تُسْتَأْذَنَ»، وإذنها أن تسكت (البخاري ٥١٣٦، مسلم ١٤١٩). ومن زُوّجت كارهةً فلها الفسخ.', '« La femme déjà mariée n’est mariée qu’après avoir été consultée, ni la vierge sans que sa permission soit demandée » — et sa permission est son silence (Boukhari 5136, Mouslim 1419). Un mariage forcé peut être annulé.') },
                    { title: t('The guardian (wali)', 'الوليّ', 'Le tuteur (wali)'), text: t('“There is no marriage without a guardian” (Abu Dawud 2085, Tirmidhi 1101): the view of the Malikis, Shafiʿis and Hanbalis. The Hanafis let an adult woman contract her own marriage with a suitable match. The wali may not refuse a suitable man out of self-interest.', '«لَا نِكَاحَ إِلَّا بِوَلِيٍّ» (أبو داود ٢٠٨٥، الترمذي ١١٠١): وهو قول المالكية والشافعية والحنابلة، وأجاز الحنفية للبالغة أن تزوّج نفسها من كفء. ولا يحلّ للوليّ أن يعضلها عن كفء لهواه.', '« Pas de mariage sans tuteur » (Abou Daoud 2085, Tirmidhi 1101) : l’avis des malikites, chafiʿites et hanbalites. Les hanafites permettent à la femme majeure de conclure son mariage avec un homme convenable. Le wali ne peut refuser un homme convenable par intérêt.') },
                    { title: t('Witnesses and announcement', 'الشهود والإعلان', 'Témoins et annonce'), text: t('Two upright witnesses for most scholars; for the Malikis the announcement is what is required, and witnesses before consummation. A secret marriage is not a marriage.', 'شاهدا عدل عند الجمهور، والمالكية يشترطون الإعلان والإشهاد قبل الدخول. ونكاح السرّ ليس نكاحاً.', 'Deux témoins intègres pour la majorité ; pour les malikites c’est l’annonce qui est requise, et les témoins avant la consommation. Un mariage secret n’est pas un mariage.') },
                    { title: t('The mahr', 'المهر', 'La dot (mahr)'), text: t('Her right, not her family’s: “Give women their dowries as a gift” (4:4). Keep it easy: “Marry, even with an iron ring” (Bukhari 5150).', 'حقٌّ لها لا لأهلها: ﴿وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً﴾ (النساء: ٤). ويسّروه: «تَزَوَّجْ وَلَوْ بِخَاتَمٍ مِنْ حَدِيدٍ» (البخاري ٥١٥٠).', 'Son droit, pas celui de sa famille : « Donnez aux femmes leur dot de bon cœur » (4:4). Facilitez-la : « Marie-toi, ne serait-ce qu’avec un anneau de fer » (Boukhari 5150).') },
                    { title: t('Offer and acceptance', 'الإيجاب والقبول', 'L’offre et l’acceptation'), text: t('The wali says “I marry you to…”, the groom says “I accept”, after the khutbat al-haja that begins «إِنَّ الْحَمْدَ لِلَّهِ نَحْمَدُهُ وَنَسْتَعِينُهُ…» with 4:1, 3:102 and 33:70–71 (Abu Dawud 2118).', 'يقول الوليّ: زوّجتك…، ويقول الزوج: قبلت، بعد خطبة الحاجة: «إِنَّ الْحَمْدَ لِلَّهِ نَحْمَدُهُ وَنَسْتَعِينُهُ…» مع آيات النساء: ١، وآل عمران: ١٠٢، والأحزاب: ٧٠–٧١ (أبو داود ٢١١٨).', 'Le wali dit « Je te donne en mariage… », le marié répond « J’accepte », après la khoutbat al-haja qui commence par «إِنَّ الْحَمْدَ لِلَّهِ نَحْمَدُهُ وَنَسْتَعِينُهُ…» avec 4:1, 3:102 et 33:70–71 (Abou Daoud 2118).') }
                ] },
                { tip: t('Register the marriage with the civil authorities too: it protects the wife’s and the children’s rights where you live.', 'وثّق الزواج رسمياً أيضاً: فهو يحفظ حقوق الزوجة والأولاد في بلدك.', 'Enregistrez aussi le mariage auprès de l’état civil : cela protège les droits de l’épouse et des enfants là où vous vivez.') }
            ]
        },
        {
            id: 'wedding', icon: 'celebration', title: t('The wedding and the walima', 'العرس والوليمة', 'Les noces et le walima'),
            blocks: [
                H('Congratulating a newly married person he ﷺ said: «بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ» “May Allah bless you, shower blessings upon you and join you together in good.”',
                    'كان ﷺ إذا رفّأ الإنسان إذا تزوّج قال: «بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ».',
                    'Pour féliciter un jeune marié il ﷺ disait : «بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ» « Qu’Allah te bénisse, répande sur toi Ses bénédictions et vous unisse dans le bien. »',
                    t('Abu Dawud 2130, Tirmidhi 1091 (Abu Hurayra), sahih', 'أبو داود ٢١٣٠، الترمذي ١٠٩١ (أبو هريرة)، صحيح', 'Abou Daoud 2130, Tirmidhi 1091 (Abou Hourayra), authentique')),
                { list: [
                    t('The walima is Sunnah: “Give a walima, even with one sheep” (Bukhari 5167).', 'الوليمة سنة: «أَوْلِمْ وَلَوْ بِشَاةٍ» (البخاري ٥١٦٧).', 'Le walima est une sunna : « Offre un repas de noces, ne serait-ce qu’un mouton » (Boukhari 5167).'),
                    t('Accept the invitation: “When one of you is invited to a walima, let him come” (Bukhari 5173).', 'أجب الدعوة: «إِذَا دُعِيَ أَحَدُكُمْ إِلَى الْوَلِيمَةِ فَلْيَأْتِهَا» (البخاري ٥١٧٣).', 'Répondez à l’invitation : « Quand l’un de vous est invité à un walima, qu’il y aille » (Boukhari 5173).'),
                    t('Invite the poor too: “The worst food is the walima to which the rich are invited and the poor left out” (Bukhari 5177).', 'وادعُ الفقراء: «شَرُّ الطَّعَامِ طَعَامُ الْوَلِيمَةِ يُدْعَى لَهَا الْأَغْنِيَاءُ وَيُتْرَكُ الْفُقَرَاءُ» (البخاري ٥١٧٧).', 'Invitez aussi les pauvres : « Le pire repas est le walima où l’on invite les riches et délaisse les pauvres » (Boukhari 5177).'),
                    t('Announce it, with the daff and singing: “What separates the lawful from the unlawful is the daff and the voice” (Tirmidhi 1088, hasan).', 'أعلنوه بالدفّ والغناء المباح: «فَصْلُ مَا بَيْنَ الْحَرَامِ وَالْحَلَالِ الدُّفُّ وَالصَّوْتُ» (الترمذي ١٠٨٨، حسن).', 'Annoncez-le, avec le daff et le chant : « Ce qui sépare le licite de l’illicite, c’est le daff et la voix » (Tirmidhi 1088, hasan).'),
                    t('No extravagance, debt for show, mixing that exposes awrah, or missing the prayer during the celebration.', 'بلا إسراف، ولا ديون للتفاخر، ولا اختلاط يكشف العورات، ولا تضييع للصلاة في الحفل.', 'Sans gaspillage, ni dettes pour paraître, ni mixité qui découvre les ʿawra, ni prière manquée pendant la fête.')
                ] }
            ]
        },
        {
            id: 'rights', icon: 'balance', title: t('Rights on both sides', 'الحقوق بين الزوجين', 'Les droits de chacun'),
            blocks: [
                { verse: [2, 228] },
                H('“The best of you is the best to his family, and I am the best of you to my family.”',
                    '«خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي».',
                    '« Le meilleur d’entre vous est le meilleur envers sa famille, et je suis le meilleur d’entre vous envers ma famille. »',
                    t('Tirmidhi 3895 (ʿAʾisha), sahih', 'الترمذي ٣٨٩٥ (عائشة)، صحيح', 'Tirmidhi 3895 (ʿAʾicha), authentique')),
                { cards: [
                    { icon: 'woman', title: t('Her rights', 'حقوقها', 'Ses droits à elle'), text: t('Her mahr, spending on her food, clothing and home (Muslim 995: the best dinar is the one spent on your family), kindness — “live with them in kindness” (4:19) — her own lodging, and justice.', 'مهرها، والنفقة طعاماً وكسوة وسكناً (مسلم ٩٩٥: أعظم الدنانير أجراً ما أنفقته على أهلك)، والمعاشرة بالمعروف ﴿وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ﴾ (النساء: ١٩)، وسكن مستقل، والعدل.', 'Sa dot, sa nourriture, ses vêtements et son logement (Mouslim 995 : le meilleur dinar est celui dépensé pour ta famille), la bonté — « vivez avec elles selon le bien » (4:19) — un logement à elle, et la justice.') },
                    { icon: 'man', title: t('His rights', 'حقوقه', 'Ses droits à lui'), text: t('Being followed in what is good, the home guarded in his absence (4:34), not letting in whom he dislikes. “The woman is a shepherd in her husband’s house and responsible for it” (Bukhari 893).', 'الطاعة في المعروف، وحفظه في غيبته ﴿حَافِظَاتٌ لِلْغَيْبِ﴾ (النساء: ٣٤)، وألّا تُدخل بيته من يكره. «وَالْمَرْأَةُ رَاعِيَةٌ فِي بَيْتِ زَوْجِهَا وَمَسْئُولَةٌ عَنْ رَعِيَّتِهَا» (البخاري ٨٩٣).', 'Être suivi dans le bien, le foyer gardé en son absence (4:34), ne pas faire entrer qui il n’aime pas. « La femme est bergère dans la maison de son mari et responsable de celle-ci » (Boukhari 893).') },
                    { icon: 'diversity_1', title: t('Shared', 'المشترك', 'En commun'), text: t('Mercy, keeping secrets, good words, intimacy, and raising the children. He ﷺ served his family at home (Bukhari 676), and even the morsel you put in your wife’s mouth is a charity (Bukhari 56).', 'الرحمة، وحفظ السرّ، والكلمة الطيبة، والعشرة، وتربية الأولاد. وكان ﷺ في مهنة أهله (البخاري ٦٧٦)، وحتى اللقمة تضعها في فم امرأتك صدقة (البخاري ٥٦).', 'La miséricorde, garder les secrets, la bonne parole, l’intimité, et l’éducation des enfants. Il ﷺ aidait sa famille à la maison (Boukhari 676), et même la bouchée que tu mets dans la bouche de ta femme est une aumône (Boukhari 56).') }
                ] },
                H('“A believing man should not hate a believing woman: if he dislikes one of her traits, he will be pleased with another.”',
                    '«لَا يَفْرَكْ مُؤْمِنٌ مُؤْمِنَةً، إِنْ كَرِهَ مِنْهَا خُلُقًا رَضِيَ مِنْهَا آخَرَ».',
                    '« Qu’un croyant ne déteste pas une croyante : si un trait de son caractère lui déplaît, un autre lui plaira. »',
                    t('Muslim 1469 (Abu Hurayra)', 'مسلم ١٤٦٩ (أبو هريرة)', 'Mouslim 1469 (Abou Hourayra)'))
            ]
        },
        {
            id: 'disputes', icon: 'diversity_3', title: t('When things go wrong', 'إذا وقع الخلاف', 'Quand cela va mal'),
            blocks: [
                { verse: [4, 35] },
                { list: [
                    t('Talk in private and early; do not take the dispute to social media or to everyone.', 'تحدّثا على انفراد ومبكراً، ولا تنشرا الخلاف على الناس ووسائل التواصل.', 'Parlez-vous en privé et tôt ; ne portez pas le conflit sur les réseaux ou devant tout le monde.'),
                    t('Each one counts the other’s good (Muslim 1469) and asks forgiveness for their own share.', 'ليعدّ كلٌّ محاسن الآخر (مسلم ١٤٦٩)، وليستغفر من نصيبه.', 'Chacun compte les qualités de l’autre (Mouslim 1469) et demande pardon pour sa part.'),
                    t('No harm, no insults, no hitting the face: he ﷺ never struck a woman or a servant (Muslim 2328).', 'لا ضرر ولا سبّ ولا ضرب للوجه، وما ضرب ﷺ امرأة ولا خادماً قط (مسلم ٢٣٢٨).', 'Aucun mal, aucune insulte, jamais frapper au visage : il ﷺ n’a jamais frappé une femme ni un serviteur (Mouslim 2328).'),
                    t('Ask a trusted arbiter from each family, an imam or a counsellor before deciding anything.', 'استعينا بحكَم من أهله وحكَم من أهلها، أو بإمام أو مستشار، قبل أي قرار.', 'Faites appel à un arbitre de chaque famille, à un imam ou à un conseiller avant toute décision.'),
                    t('Divorce is allowed when life together has become harm, “then retain in kindness or release in kindness” (2:229). The hadith “the most hated of lawful things to Allah is divorce” is weak.', 'والطلاق مباح إذا صارت العشرة ضرراً، ﴿فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ﴾ (البقرة: ٢٢٩). وحديث «أبغض الحلال إلى الله الطلاق» ضعيف.', 'Le divorce est permis quand la vie commune est devenue un mal : « soit on garde selon le bien, soit on libère avec bonté » (2:229). Le hadith « le licite le plus détesté d’Allah est le divorce » est faible.')
                ] },
                { links: [{ href: '/al-khitba/', icon: 'favorite', label: t('The engagement', 'الخطبة', 'Les fiançailles') }, { href: '/al-walima/', icon: 'celebration', label: t('The wedding and walima', 'الوليمة والعرس', 'Les noces et la walima') }, 
                    { href: '/at-talaq/', icon: 'heart_broken', label: t('Divorce', 'الطلاق', 'Le divorce') },
                    { href: '/al-mara-fil-islam/', icon: 'woman', label: t('Women in Islam', 'المرأة في الإسلام', 'La femme en islam') },
                    { href: '/al-haml/', icon: 'pregnant_woman', label: t('Pregnancy', 'الحمل', 'La grossesse') },
                    { href: '/al-mawlud/', icon: 'child_friendly', label: t('The newborn', 'المولود', 'Le nouveau-né') }
                ] }
            ]
        }
    ]
};

makeGuideApp('nikah', DOC, { ar: 'الزواج', en: 'Marriage', fr: 'Le mariage' }, { saveProgress });
