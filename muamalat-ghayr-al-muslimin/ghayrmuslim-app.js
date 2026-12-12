import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Dealing with non-Muslims: justice and kindness, family ties, neighbours and colleagues, covenants and safety,
// greetings, and calling to Islam by good example. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Justice to everyone, kindness to those who do not fight us, and good character that speaks before words: this is how the Prophet ﷺ lived with the people of other faiths around him.',
        'العدل مع الجميع، والبرّ بمن لم يقاتلنا، وخلق حسن يتكلّم قبل الكلام: هكذا عاش النبي ﷺ مع من حوله من أهل الأديان الأخرى.',
        'La justice envers tous, la bonté envers ceux qui ne nous combattent pas, et un bon caractère qui parle avant les mots : ainsi vécut le Prophète ﷺ avec les gens des autres religions autour de lui.'),
    sections: [
        {
            id: 'justice', icon: 'balance', title: t('Justice and kindness', 'العدل والبر', 'Justice et bonté'),
            blocks: [
                { verse: [60, 8, 8] },
                { verse: [5, 8, 8] },
                { p: t('“There is no compulsion in religion” (2:256): faith is a choice of the heart.', '«لَا إِكْرَاهَ فِي الدِّينِ» (البقرة: ٢٥٦): الإيمان اختيار القلب.', '« Nulle contrainte en religion » (2:256) : la foi est un choix du cœur.') }
            ]
        },
        {
            id: 'family', icon: 'family_restroom', title: t('Family and neighbours', 'الأهل والجيران', 'Famille et voisins'),
            blocks: [
                H('Asmaʾ said: “My mother came to me while she was still a polytheist. I asked the Prophet ﷺ: She longs to see me; shall I keep ties with her? He said: Yes, keep ties with your mother.”',
                    'قالت أسماء: قدمت عليّ أمي وهي مشركة، فاستفتيت النبي ﷺ قلت: إن أمي قدمت وهي راغبة، أفأصل أمي؟ قال: «نَعَمْ، صِلِي أُمَّكِ».',
                    'Asmaʾ dit : « Ma mère vint me voir alors qu’elle était encore polythéiste. J’interrogeai le Prophète ﷺ : Elle désire me voir ; dois-je garder le lien avec elle ? Il dit : Oui, garde le lien avec ta mère. »',
                    t('Bukhari 2620', 'البخاري ٢٦٢٠', 'Boukhari 2620')),
                { list: [
                    t('Parents who are not Muslim keep all their rights of kindness: “and accompany them in this world with kindness” (31:15).', 'والوالدان غير المسلمين لهما حق البرّ كاملًا: «وَصَاحِبْهُمَا فِي الدُّنْيَا مَعْرُوفًا» (لقمان: ١٥).', 'Des parents non musulmans gardent tous leurs droits de bonté : « et tiens-leur compagnie ici-bas convenablement » (31:15).'),
                    t('The Prophet ﷺ visited a sick Jewish boy who served him (Bukhari 1356).', 'وعاد النبي ﷺ غلامًا يهوديًّا كان يخدمه لما مرض (البخاري ١٣٥٦).', 'Le Prophète ﷺ rendit visite à un jeune juif malade qui le servait (Boukhari 1356).'),
                    t('He stood for a Jewish funeral and said: “Is it not a soul?” (Bukhari 1312).', 'وقام لجنازة يهودي وقال: «أَلَيْسَتْ نَفْسًا؟» (البخاري ١٣١٢).', 'Il se leva pour un convoi funèbre juif et dit : « N’est-ce pas une âme ? » (Boukhari 1312).'),
                    t('The neighbour’s right does not depend on his religion.', 'وحق الجار لا يتوقّف على دينه.', 'Le droit du voisin ne dépend pas de sa religion.')
                ] },
                { links: [{ href: '/haqq-al-jar/', icon: 'holiday_village', label: t('The rights of the neighbour', 'حقوق الجار', 'Les droits du voisin') }] }
            ]
        },
        {
            id: 'deal', icon: 'handshake', title: t('Trade, work, covenants', 'المعاملة والعهود', 'Commerce, travail, engagements'),
            blocks: [
                { p: t('The Prophet ﷺ died while his armour was pawned with a Jew for some barley (Bukhari 2916): trade, contracts and work with non-Muslims are lawful, with honesty.', 'توفّي النبي ﷺ ودرعه مرهونة عند يهودي بشعير (البخاري ٢٩١٦): فالبيع والعقود والعمل مع غير المسلمين جائزة، مع الصدق.', 'Le Prophète ﷺ mourut alors que son armure était gagée chez un juif contre de l’orge (Boukhari 2916) : le commerce, les contrats et le travail avec les non-musulmans sont permis, avec honnêteté.') },
                H('“Whoever kills one under a covenant will not smell the scent of Paradise, though its scent is found at a distance of forty years.”',
                    '«مَنْ قَتَلَ مُعَاهَدًا لَمْ يَرِحْ رَائِحَةَ الْجَنَّةِ، وَإِنَّ رِيحَهَا تُوجَدُ مِنْ مَسِيرَةِ أَرْبَعِينَ عَامًا».',
                    '« Celui qui tue une personne sous pacte ne sentira pas le parfum du Paradis, alors que son parfum se sent à quarante ans de marche. »',
                    t('Bukhari 3166', 'البخاري ٣١٦٦', 'Boukhari 3166')),
                { p: t('“Whoever wrongs one under a covenant, belittles him, burdens him beyond his ability or takes something from him without his consent, I will be his opponent on the Day of Resurrection” (Abu Dawud 3052, graded sahih by al-Albani).', '«أَلَا مَنْ ظَلَمَ مُعَاهِدًا، أَوِ انْتَقَصَهُ، أَوْ كَلَّفَهُ فَوْقَ طَاقَتِهِ، أَوْ أَخَذَ مِنْهُ شَيْئًا بِغَيْرِ طِيبِ نَفْسٍ، فَأَنَا حَجِيجُهُ يَوْمَ الْقِيَامَةِ» (أبو داود ٣٠٥٢، وصححه الألباني).', '« Celui qui lèse une personne sous pacte, la rabaisse, la charge au-delà de ses forces ou lui prend quelque chose sans son consentement, je serai son adversaire au Jour de la Résurrection » (Abou Daoud 3052, jugé authentique par al-Albani).') },
                { tip: t('Living in a country as a citizen or resident is a covenant: its laws, contracts and people’s safety are kept, except in what is disobedience to Allah.', 'والإقامة في بلد بصفة مواطن أو مقيم عهد: تُحترم قوانينه وعقوده وأمن أهله، إلا ما كان معصية لله.', 'Vivre dans un pays comme citoyen ou résident est un engagement : ses lois, ses contrats et la sécurité des gens sont respectés, sauf ce qui est désobéissance à Allah.') }
            ]
        },
        {
            id: 'greet', icon: 'waving_hand', title: t('Greetings and occasions', 'التحية والمناسبات', 'Salutations et occasions'),
            blocks: [
                { list: [
                    t('If one of the People of the Book greets you with salam, reply: «وعليكم» (Bukhari 6258); and greet with good words such as “good morning”.', 'إذا سلّم عليك أحد من أهل الكتاب فقل: «وَعَلَيْكُمْ» (البخاري ٦٢٥٨)، وحيِّ بالكلام الطيب كـ«صباح الخير».', 'Si l’un des gens du Livre te salue par le salam, réponds : «وعليكم» (Boukhari 6258) ; et salue par de bonnes paroles comme « bonjour ».'),
                    t('Their food (slaughtered by the People of the Book) is lawful, and marrying their chaste women (5:5).', 'وطعام أهل الكتاب (ذبائحهم) حلال، والمحصنات من نسائهم (المائدة: ٥).', 'La nourriture des gens du Livre (leurs bêtes égorgées) est licite, ainsi que le mariage avec leurs femmes chastes (5:5).'),
                    t('Taking part in the rites of their religious feasts is not allowed; kindness, gifts and good relations at other times remain.', 'ولا تُشارك في شعائر أعيادهم الدينية، ويبقى البرّ والهدية وحسن العلاقة في سائر الأوقات.', 'Participer aux rites de leurs fêtes religieuses n’est pas permis ; la bonté, les cadeaux et les bonnes relations restent à tout autre moment.')
                ] }
            ]
        },
        {
            id: 'call', icon: 'campaign', title: t('Calling with wisdom', 'الدعوة بالحكمة', 'Appeler avec sagesse'),
            blocks: [
                { verse: [16, 125, 125] },
                { p: t('“And do not argue with the People of the Book except in the best way” (29:46). Your honesty, your word kept and your smile are the first call.', '«وَلَا تُجَادِلُوا أَهْلَ الْكِتَابِ إِلَّا بِالَّتِي هِيَ أَحْسَنُ» (العنكبوت: ٤٦). وصدقك ووفاؤك وابتسامتك أول دعوة.', '« Et ne discutez avec les gens du Livre que de la meilleure manière » (29:46). Ton honnêteté, ta parole tenue et ton sourire sont le premier appel.') },
                { links: [{ href: '/taarraf-ala-al-islam/', icon: 'waving_hand', label: t('Discover Islam', 'تعرّف على الإسلام', 'Découvrir l’islam') }] }
            ]
        }
    ]
};

makeGuideApp('ghayrmuslim', DOC, { ar: 'التعامل مع غير المسلمين', en: 'Dealing with non-Muslims', fr: 'Relations avec les non-musulmans' }, { saveProgress });
