import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Friendship: choosing friends, loving for the sake of Allah, the rights of a friend, and the friend who leads
// astray. Hadith numbers checked in /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“A man is upon the religion of his close friend, so let each of you look at whom he befriends” (Abu Dawud 4833). Friends shape who we become, in this life and the next.',
        '«الْمَرْءُ عَلَى دِينِ خَلِيلِهِ، فَلْيَنْظُرْ أَحَدُكُمْ مَنْ يُخَالِلُ» (أبو داود ٤٨٣٣). الأصحاب يصنعون ما نصير إليه في الدنيا والآخرة.',
        '« L’homme suit la religion de son ami intime ; que chacun regarde donc qui il prend pour ami » (Abou Daoud 4833). Les amis façonnent ce que nous devenons, ici-bas et dans l’au-delà.'),
    sections: [
        {
            id: 'choose', icon: 'groups', title: t('Choosing friends', 'اختيار الأصحاب', 'Choisir ses amis'),
            blocks: [
                H('“The good companion and the bad one are like the carrier of musk and the blower of the bellows. The carrier of musk will give you some, or you will buy from him, or at least you will smell its fragrance; the bellows will burn your clothes, or at least you will smell its stench.”',
                    '«مَثَلُ الْجَلِيسِ الصَّالِحِ وَالسَّوْءِ كَحَامِلِ الْمِسْكِ وَنَافِخِ الْكِيرِ، فَحَامِلُ الْمِسْكِ إِمَّا أَنْ يُحْذِيَكَ، وَإِمَّا أَنْ تَبْتَاعَ مِنْهُ، وَإِمَّا أَنْ تَجِدَ مِنْهُ رِيحًا طَيِّبَةً، وَنَافِخُ الْكِيرِ إِمَّا أَنْ يُحْرِقَ ثِيَابَكَ، وَإِمَّا أَنْ تَجِدَ رِيحًا خَبِيثَةً».',
                    '« Le bon compagnon et le mauvais sont comme le porteur de musc et le souffleur de forge. Le porteur de musc t’en offrira, ou tu lui en achèteras, ou du moins tu sentiras son parfum ; le souffleur brûlera tes vêtements, ou du moins tu sentiras une mauvaise odeur. »',
                    t('Bukhari 5534 (Abu Musa)', 'البخاري ٥٥٣٤ (أبو موسى)', 'Boukhari 5534 (Abou Moussa)')),
                { verse: [18, 28] },
                { list: [
                    t('A friend who reminds you of Allah when you see him, and helps you when you remember.', 'صاحب يذكّرك بالله إذا رأيته، ويعينك إذا ذكرت.', 'Un ami qui vous rappelle Allah quand vous le voyez, et vous aide quand vous vous en souvenez.'),
                    t('Who keeps your secret, tells you your faults in private, and defends you in your absence.', 'يحفظ سرّك، وينصحك في الخلوة، ويذبّ عنك في غيبتك.', 'Qui garde votre secret, vous dit vos défauts en privé, et vous défend en votre absence.'),
                    t('Look at his prayer, his tongue and how he speaks of others: he will speak of you the same way.', 'انظر إلى صلاته ولسانه وكلامه عن الناس، فهكذا سيتكلم عنك.', 'Regardez sa prière, sa langue et sa manière de parler des autres : il parlera de vous de la même façon.')
                ] }
            ]
        },
        {
            id: 'love', icon: 'favorite', title: t('Love for Allah', 'الحب في الله', 'Aimer pour Allah'),
            blocks: [
                H('Among the seven whom Allah will shade on the day when there is no shade but His: “two men who love each other for Allah, meeting for that and parting for that.”', 'من السبعة الذين يظلّهم الله في ظله يوم لا ظل إلا ظله: «وَرَجُلَانِ تَحَابَّا فِي اللَّهِ، اجْتَمَعَا عَلَيْهِ وَتَفَرَّقَا عَلَيْهِ».', 'Parmi les sept qu’Allah ombragera le jour où il n’y aura d’ombre que la Sienne : « deux hommes qui s’aiment pour Allah, se réunissant pour cela et se séparant pour cela. »',
                    t('Bukhari 660 (Abu Hurayra)', 'البخاري ٦٦٠ (أبو هريرة)', 'Boukhari 660 (Abou Hourayra)')),
                H('Allah will say on the Day of Resurrection: “Where are those who loved one another for My majesty? Today I shade them in My shade, on the day when there is no shade but Mine.”', '«إِنَّ اللَّهَ يَقُولُ يَوْمَ الْقِيَامَةِ: أَيْنَ الْمُتَحَابُّونَ بِجَلَالِي؟ الْيَوْمَ أُظِلُّهُمْ فِي ظِلِّي يَوْمَ لَا ظِلَّ إِلَّا ظِلِّي».', '« Allah dira au Jour de la Résurrection : Où sont ceux qui s’aimaient pour Ma majesté ? Aujourd’hui Je les ombrage de Mon ombre, le jour où il n’y a d’ombre que la Mienne. »',
                    t('Muslim 2566 (Abu Hurayra)', 'مسلم ٢٥٦٦ (أبو هريرة)', 'Mouslim 2566 (Abou Hourayra)')),
                { verse: [43, 67] }
            ]
        },
        {
            id: 'rights', icon: 'handshake', title: t('A friend’s rights', 'حقوق الصاحب', 'Les droits de l’ami'),
            blocks: [
                H('“None of you truly believes until he loves for his brother what he loves for himself.”', '«لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ».', '« Aucun de vous ne croit vraiment tant qu’il n’aime pas pour son frère ce qu’il aime pour lui-même. »',
                    t('Bukhari 13 (Anas)', 'البخاري ١٣ (أنس)', 'Boukhari 13 (Anas)')),
                H('“The rights of a Muslim over a Muslim are six: when you meet him, greet him; when he invites you, accept; when he asks your advice, advise him; when he sneezes and praises Allah, pray for him; when he is ill, visit him; and when he dies, follow his funeral.”', '«حَقُّ الْمُسْلِمِ عَلَى الْمُسْلِمِ سِتٌّ: إِذَا لَقِيتَهُ فَسَلِّمْ عَلَيْهِ، وَإِذَا دَعَاكَ فَأَجِبْهُ، وَإِذَا اسْتَنْصَحَكَ فَانْصَحْ لَهُ، وَإِذَا عَطَسَ فَحَمِدَ اللَّهَ فَشَمِّتْهُ، وَإِذَا مَرِضَ فَعُدْهُ، وَإِذَا مَاتَ فَاتَّبِعْهُ».', '« Les droits du musulman sur le musulman sont six : quand tu le rencontres, salue-le ; quand il t’invite, réponds ; quand il te demande conseil, conseille-le ; quand il éternue et loue Allah, prie pour lui ; quand il est malade, visite-le ; et quand il meurt, suis son convoi. »',
                    t('Muslim 2162 (Abu Hurayra)', 'مسلم ٢١٦٢ (أبو هريرة)', 'Mouslim 2162 (Abou Hourayra)')),
                { list: [
                    t('Tell him you love him for Allah: the Prophet ﷺ advised saying it (Abu Dawud 5124).', 'أخبره أنك تحبه في الله، فقد أرشد النبي ﷺ إلى ذلك (أبو داود ٥١٢٤).', 'Dites-lui que vous l’aimez pour Allah : le Prophète ﷺ a conseillé de le dire (Abou Daoud 5124).'),
                    t('Pray for him in his absence; an angel says “And for you the same” (Muslim 2732).', 'ادعُ له بظهر الغيب، فالملك يقول: «ولك بمثل» (مسلم ٢٧٣٢).', 'Priez pour lui en son absence ; un ange dit « Et pour toi la même chose » (Mouslim 2732).'),
                    t('Overlook his slips, and keep the bond when he is busy or far.', 'تغاضَ عن زلاته، وصِل الودّ إذا انشغل أو بَعُد.', 'Passez sur ses écarts, et gardez le lien quand il est occupé ou loin.')
                ] }
            ]
        },
        {
            id: 'astray', icon: 'block', title: t('The friend who leads astray', 'صاحب السوء', 'L’ami qui égare'),
            blocks: [
                { verse: [25, 27, 29] },
                { list: [
                    t('If a friend draws you to sin, advise him once and twice; if he persists, step back gently, without exposing him.', 'إن جرّك صاحب إلى المعصية فانصحه مرة ومرتين، فإن أصرّ فابتعد برفق دون أن تفضحه.', 'Si un ami vous entraîne au péché, conseillez-le une fois, deux fois ; s’il persiste, prenez du recul doucement, sans le dénoncer.'),
                    t('Online friends count too: what you watch and who you follow are companions.', 'والأصحاب على الشبكة كذلك: ما تشاهده ومن تتابعه جلساء.', 'Les amis en ligne comptent aussi : ce que vous regardez et qui vous suivez sont des compagnons.'),
                    t('For parents: know your children’s friends by name, welcome them home, and help them find good company rather than only forbidding.', 'وللوالدين: اعرفوا أصحاب أولادكم بأسمائهم، ورحّبوا بهم في البيت، وأعينوهم على الرفقة الصالحة بدل المنع وحده.', 'Pour les parents : connaissez les amis de vos enfants par leur nom, accueillez-les, et aidez-les à trouver une bonne compagnie plutôt que d’interdire seulement.')
                ] },
                { links: [
                    { href: '/adab-al-majlis/', icon: 'groups', label: t('Gatherings', 'آداب المجلس', 'Les assemblées') },
                    { href: '/islah-dhat-al-bayn/', icon: 'handshake', label: t('Making peace', 'إصلاح ذات البين', 'Faire la paix') }] }
            ]
        }
    ]
};

makeGuideApp('suhba', DOC, { ar: 'الصحبة', en: 'Friendship', fr: 'L’amitié' }, { saveProgress });
