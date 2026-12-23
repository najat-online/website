import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Miscarriage and stillbirth: grief and its words, the rulings by stage (the bleeding, washing, the funeral prayer,
// naming), and the promises for parents who lose a child. Hadith numbers checked in /api/hadith; Muslim by
// ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Losing a pregnancy or a baby is a real loss, even when others do not see it. Grief is not weak faith. Here are words of comfort from the Sunnah, and the rulings you may need, gently.',
        'فقدان الحمل أو الجنين مصيبة حقيقية وإن لم يرها الناس، والحزن ليس ضعف إيمان. هذه كلمات مواساة من السنة، والأحكام التي قد تحتاجينها، برفق.',
        'Perdre une grossesse ou un bébé est une perte réelle, même quand les autres ne la voient pas. Le chagrin n’est pas une foi faible. Voici des paroles de réconfort tirées de la Sunna, et les règles dont tu pourrais avoir besoin, avec douceur.'),
    sections: [
        {
            id: 'grief', icon: 'favorite_border', title: t('The heart grieves', 'القلب يحزن', 'Le cœur s’attriste'),
            blocks: [
                H('When his son Ibrahim was dying, the eyes of the Prophet ﷺ filled with tears. ʿAbd ar-Rahman ibn ʿAwf said: “You too, O Messenger of Allah?” He said: “It is mercy.” Then he said: “The eye weeps and the heart grieves, and we say only what pleases our Lord. We are saddened by your parting, O Ibrahim.”',
                    'لما كان ابنه إبراهيم يجود بنفسه ذرفت عينا رسول الله ﷺ، فقال عبد الرحمن بن عوف: وأنت يا رسول الله؟ فقال: «يَا ابْنَ عَوْفٍ، إِنَّهَا رَحْمَةٌ»، ثم قال: «إِنَّ الْعَيْنَ تَدْمَعُ، وَالْقَلْبَ يَحْزَنُ، وَلَا نَقُولُ إِلَّا مَا يَرْضَى رَبُّنَا، وَإِنَّا بِفِرَاقِكَ يَا إِبْرَاهِيمُ لَمَحْزُونُونَ».',
                    'Quand son fils Ibrahim agonisait, les yeux du Prophète ﷺ se remplirent de larmes. ʿAbd ar-Rahman ibn ʿAwf dit : « Toi aussi, ô Messager d’Allah ? » Il dit : « C’est de la miséricorde. » Puis il dit : « L’œil pleure et le cœur s’attriste, et nous ne disons que ce qui plaît à notre Seigneur. Nous sommes attristés par ta séparation, ô Ibrahim. »',
                    t('Bukhari 1303 (Anas)', 'البخاري ١٣٠٣ (أنس)', 'Boukhari 1303 (Anas)')),
                H('“No Muslim is struck by a calamity and says what Allah commanded — inna lillāhi wa inna ilayhi rājiʿūn, Allāhumma ʾjurnī fī muṣībatī wa akhlif lī khayran minhā — but Allah gives him something better in its place.”',
                    '«مَا مِنْ مُسْلِمٍ تُصِيبُهُ مُصِيبَةٌ فَيَقُولُ مَا أَمَرَهُ اللَّهُ: إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا، إِلَّا أَخْلَفَ اللَّهُ لَهُ خَيْرًا مِنْهَا».',
                    '« Aucun musulman n’est frappé par un malheur et ne dit ce qu’Allah a ordonné — inna lillâhi wa inna ilayhi râjiʿoûn, Allâhoumma ʾjournî fî mouçîbatî wa akhlif lî khayran minhâ — sans qu’Allah ne lui donne mieux à la place. »',
                    t('Muslim 918 (Umm Salama)', 'مسلم ٩١٨ (أم سلمة)', 'Mouslim 918 (Oumm Salama)')),
                { tip: t('It was not your fault. Most early miscarriages have causes no one could prevent; Allah wrote the term of every soul before it began (Bukhari 3208).', 'ليس ذنبك. أكثر حالات الإسقاط المبكر لأسباب لا يملك أحد دفعها، وقد كتب الله أجل كل نفس قبل أن تبدأ (البخاري ٣٢٠٨).', 'Ce n’était pas ta faute. La plupart des fausses couches précoces ont des causes que personne ne pouvait empêcher ; Allah a écrit le terme de chaque âme avant qu’elle ne commence (Boukhari 3208).') }
            ]
        },
        {
            id: 'rulings', icon: 'rule', title: t('The rulings, by stage', 'الأحكام بحسب المرحلة', 'Les règles, selon le stade'),
            blocks: [
                { p: t('The scholars build these on the hadith of the stages of creation: forty days, then forty, then forty, then the soul is breathed in (Bukhari 3208). The details differ between schools; ask locally if unsure.',
                    'بنى العلماء هذه الأحكام على حديث أطوار الخلق: أربعون يومًا ثم أربعون ثم أربعون ثم يُنفخ الروح (البخاري ٣٢٠٨). وفي التفاصيل خلاف بين المذاهب، فاسألي أهل العلم عند الشك.',
                    'Les savants les fondent sur le hadith des étapes de la création : quarante jours, puis quarante, puis quarante, puis l’âme est insufflée (Boukhari 3208). Les détails diffèrent selon les écoles ; demande localement en cas de doute.') },
                { steps: [
                    { title: t('Before a human form appears (about the first 80 days)', 'قبل ظهور خلق الإنسان (نحو ٨٠ يومًا الأولى)', 'Avant qu’une forme humaine n’apparaisse (environ les 80 premiers jours)'), text: t('For most scholars the bleeding is not nifas but irregular bleeding: she makes wudu for each prayer, prays and fasts. Nothing is required for what came out beyond burying it respectfully.', 'الدم عند الجمهور ليس نفاسًا بل دم فساد: تتوضأ لكل صلاة وتصلي وتصوم. ولا يلزم في السقط إلا دفنه باحترام.', 'Pour la plupart des savants, le saignement n’est pas des lochies mais un saignement irrégulier : elle fait ses ablutions pour chaque prière, prie et jeûne. Rien n’est requis pour ce qui est sorti sinon de l’enterrer avec respect.') },
                    { title: t('Once a human form is visible (around 80–90 days)', 'إذا تبيّن فيه خلق الإنسان (نحو ٨٠–٩٠ يومًا)', 'Une fois une forme humaine visible (vers 80–90 jours)'), text: t('The bleeding is nifas: she leaves prayer and fasting until it stops (at most forty days for most scholars), then makes ghusl.', 'الدم نفاس: تترك الصلاة والصوم حتى ينقطع (وأكثره أربعون يومًا عند الجمهور)، ثم تغتسل.', 'Le saignement est des lochies : elle délaisse la prière et le jeûne jusqu’à l’arrêt (quarante jours au plus pour la plupart des savants), puis fait le ghousl.') },
                    { title: t('After four months (120 days)', 'بعد أربعة أشهر (١٢٠ يومًا)', 'Après quatre mois (120 jours)'), text: t('The child is washed, shrouded, prayed over and buried among the Muslims, and given a name; many recommend the ʿaqiqa as well. The bleeding is nifas.', 'يُغسَّل ويُكفَّن ويُصلّى عليه ويُدفن في مقابر المسلمين ويُسمّى، واستحب كثيرون العقيقة عنه. والدم نفاس.', 'L’enfant est lavé, enveloppé d’un linceul, on prie sur lui et on l’enterre parmi les musulmans, et on lui donne un nom ; beaucoup recommandent aussi l’ʿaqiqa. Le saignement est des lochies.') }
                ] },
                { links: [{ href: '/al-hayd-wan-nifas/', icon: 'cycle', label: t('Menstruation and nifas', 'أحكام الحيض والنفاس', 'Les règles et les lochies') }, { href: '/al-janaza/', icon: 'deceased', label: t('The funeral', 'الجنازة', 'Les funérailles') }] }
            ]
        },
        {
            id: 'promise', icon: 'local_florist', title: t('What is promised', 'ما وُعد به', 'Ce qui est promis'),
            blocks: [
                H('“By the One in whose hand is my soul, the miscarried child will draw its mother by its umbilical cord into Paradise, if she hoped for its reward.”',
                    '«وَالَّذِي نَفْسِي بِيَدِهِ، إِنَّ السِّقْطَ لَيَجُرُّ أُمَّهُ بِسَرَرِهِ إِلَى الْجَنَّةِ إِذَا احْتَسَبَتْهُ».',
                    '« Par Celui qui tient mon âme en Sa main, l’enfant né avant terme tirera sa mère par son cordon ombilical jusqu’au Paradis, si elle a espéré sa récompense. »',
                    t('Ibn Majah 1609 (Muʿadh ibn Jabal)', 'ابن ماجه ١٦٠٩ (معاذ بن جبل)', 'Ibn Maja 1609 (Muʿadh ibn Jabal)')),
                H('“When a servant’s child dies, Allah says to His angels: Have you taken the child of My servant? — Yes. — Have you taken the fruit of his heart? — Yes. — What did My servant say? — He praised You and said inna lillāhi wa inna ilayhi rājiʿūn. Allah says: Build for My servant a house in Paradise, and name it the House of Praise.”',
                    '«إِذَا مَاتَ وَلَدُ الْعَبْدِ قَالَ اللَّهُ لِمَلَائِكَتِهِ: قَبَضْتُمْ وَلَدَ عَبْدِي؟ فَيَقُولُونَ: نَعَمْ، فَيَقُولُ: قَبَضْتُمْ ثَمَرَةَ فُؤَادِهِ؟ فَيَقُولُونَ: نَعَمْ، فَيَقُولُ: مَاذَا قَالَ عَبْدِي؟ فَيَقُولُونَ: حَمِدَكَ وَاسْتَرْجَعَ، فَيَقُولُ اللَّهُ: ابْنُوا لِعَبْدِي بَيْتًا فِي الْجَنَّةِ، وَسَمُّوهُ بَيْتَ الْحَمْدِ».',
                    '« Quand l’enfant d’un serviteur meurt, Allah dit à Ses anges : Avez-vous pris l’enfant de Mon serviteur ? — Oui. — Avez-vous pris le fruit de son cœur ? — Oui. — Qu’a dit Mon serviteur ? — Il T’a loué et a dit inna lillâhi wa inna ilayhi râjiʿoûn. Allah dit : Bâtissez pour Mon serviteur une maison au Paradis, et nommez-la la Maison de la Louange. »',
                    t('Tirmidhi 1021 (Abu Musa), hasan', 'الترمذي ١٠٢١ (أبو موسى)، حسن', 'Tirmidhi 1021 (Abou Moussa), hasan')),
                H('“No Muslim loses three children who had not reached puberty but Allah admits him to Paradise by His mercy to them.” A woman asked: “And two?” He said: “And two.”',
                    '«مَا مِنَ النَّاسِ مِنْ مُسْلِمٍ يُتَوَفَّى لَهُ ثَلَاثٌ لَمْ يَبْلُغُوا الْحِنْثَ إِلَّا أَدْخَلَهُ اللَّهُ الْجَنَّةَ بِفَضْلِ رَحْمَتِهِ إِيَّاهُمْ».',
                    '« Aucun musulman ne perd trois enfants qui n’avaient pas atteint la puberté sans qu’Allah ne le fasse entrer au Paradis par Sa miséricorde envers eux. »',
                    t('Bukhari 1248 (Anas); “and two” in Bukhari 1249', 'البخاري ١٢٤٨ (أنس)، و«واثنان» في البخاري ١٢٤٩', 'Boukhari 1248 (Anas) ; « et deux » en Boukhari 1249')),
                { links: [{ href: '/at-taziya/', icon: 'volunteer_activism', label: t('Condolences', 'التعزية', 'Les condoléances') }, { href: '/al-hamm-wal-huzn/', icon: 'cloud', label: t('Anxiety and sadness', 'الهم والحزن', 'L’angoisse et la tristesse') }, { href: '/intizar-al-walad/', icon: 'spa', label: t('Waiting for a child', 'انتظار الولد', 'Attendre un enfant') }] }
            ]
        }
    ]
};

makeGuideApp('siqt', DOC, { ar: 'الإسقاط وفقد الجنين', en: 'Miscarriage and stillbirth', fr: 'Fausse couche et enfant mort-né' }, { saveProgress });
