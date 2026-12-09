import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Lowering the gaze (غض البصر): the command for men and women, the first glance and the second, why the eye
// matters, the gaze in the age of screens (practical steps), and turning back to Allah after a slip.
// Inspired by HaramBlur and Porda-AI (blurring tools); this page is about the heart. Hadiths checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The eye is the door of the heart. Lowering the gaze is not shame of the world: it is guarding what you love from what would spoil it.',
        'العين باب القلب. وغضّ البصر ليس هروباً من الدنيا، بل حفظٌ لما تحب مما يفسده.',
        'L’œil est la porte du cœur. Baisser le regard n’est pas fuir le monde : c’est protéger ce qu’on aime de ce qui le gâterait.'),
    sections: [
        {
            id: 'command', icon: 'visibility_off', title: t('The command', 'الأمر بغض البصر', 'L’ordre divin'),
            blocks: [
                { verse: [24, 30] },
                { verse: [24, 31] },
                { p: t('The command comes to men first, then to women: each one is responsible for his own eyes. And “the hearing, the sight and the heart — all of these will be questioned” (17:36).',
                    'جاء الأمر للرجال أولاً ثم للنساء: فكلٌّ مسؤول عن عينيه. و﴿إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَئِكَ كَانَ عَنْهُ مَسْئُولًا﴾ (الإسراء: ٣٦).',
                    'L’ordre s’adresse d’abord aux hommes, puis aux femmes : chacun répond de ses propres yeux. Et « l’ouïe, la vue et le cœur, de tout cela on sera interrogé » (17:36).') },
                { verse: [40, 19] }
            ]
        },
        {
            id: 'glance', icon: 'visibility', title: t('The first glance and the second', 'النظرة الأولى والثانية', 'Le premier regard et le second'),
            blocks: [
                H('“O ʿAli, do not follow a glance with another: the first is for you, but the second is not.”',
                    '«يَا عَلِيُّ، لَا تُتْبِعِ النَّظْرَةَ النَّظْرَةَ، فَإِنَّ لَكَ الْأُولَى وَلَيْسَتْ لَكَ الْآخِرَةُ».',
                    '« Ô ʿAli, ne fais pas suivre un regard d’un autre : le premier t’est pardonné, mais pas le second. »',
                    t('Abu Dawud 2149 (Burayda), hasan', 'أبو داود ٢١٤٩ (بريدة)، حسن', 'Abou Daoud 2149 (Bourayda), hasan')),
                H('Jarir asked him ﷺ about the sudden glance, and he told him to turn his eyes away.',
                    'سأل جريرٌ رسولَ الله ﷺ عن نظر الفجاءة، فأمره أن يصرف بصره.',
                    'Jarir l’interrogea ﷺ sur le regard soudain, et il lui ordonna de détourner les yeux.',
                    t('Muslim 2159 (Jarir ibn ʿAbdillah)', 'مسلم ٢١٥٩ (جرير بن عبد الله)', 'Mouslim 2159 (Jarir ibn ʿAbdillah)')),
                { tip: t('The sudden glance is not a sin; staying on it, coming back to it or searching for it is. The skill is in the second second.', 'النظرة الفجائية لا إثم فيها، وإنما الإثم في إطالتها أو العودة إليها أو طلبها. والمهارة في الثانية التالية.', 'Le regard soudain n’est pas un péché ; s’y attarder, y revenir ou le chercher l’est. Tout se joue dans la seconde suivante.') }
            ]
        },
        {
            id: 'why', icon: 'favorite', title: t('Why the eye matters', 'لماذا العين', 'Pourquoi l’œil compte'),
            blocks: [
                H('“The share of zina written for the son of Adam he will meet without doubt: the zina of the eye is the look, the zina of the tongue is speech; the soul wishes and desires, and the private parts confirm it or deny it.”',
                    '«إِنَّ اللَّهَ كَتَبَ عَلَى ابْنِ آدَمَ حَظَّهُ مِنَ الزِّنَا، أَدْرَكَ ذَلِكَ لَا مَحَالَةَ، فَزِنَا الْعَيْنِ النَّظَرُ، وَزِنَا اللِّسَانِ الْمَنْطِقُ، وَالنَّفْسُ تَمَنَّى وَتَشْتَهِي، وَالْفَرْجُ يُصَدِّقُ ذَلِكَ كُلَّهُ وَيُكَذِّبُهُ».',
                    '« Allah a écrit pour le fils d’Adam sa part de fornication, qu’il atteindra immanquablement : la fornication de l’œil est le regard, celle de la langue est la parole ; l’âme souhaite et désire, et le sexe confirme ou dément. »',
                    t('Bukhari 6243 (Abu Hurayra)', 'البخاري ٦٢٤٣ (أبو هريرة)', 'Boukhari 6243 (Abou Hourayra)')),
                { list: [
                    t('The look is the first step: Allah said “do not come near zina” (17:32), and the gaze is the nearest door.', 'النظر أول الخطوات، وقد قال الله: ﴿وَلَا تَقْرَبُوا الزِّنَا﴾ (الإسراء: ٣٢)، والنظر أقرب أبوابه.', 'Le regard est le premier pas : Allah a dit « n’approchez pas la fornication » (17:32), et le regard en est la porte la plus proche.'),
                    t('Allah is jealous, “and Allah’s jealousy is that the believer does what Allah has forbidden” (Bukhari 5223).', '«إِنَّ اللَّهَ يَغَارُ، وَغَيْرَةُ اللَّهِ أَنْ يَأْتِيَ الْمُؤْمِنُ مَا حَرَّمَ اللَّهُ» (البخاري ٥٢٢٣).', 'Allah est jaloux, « et la jalousie d’Allah, c’est que le croyant fasse ce qu’Allah a interdit » (Boukhari 5223).'),
                    t('One of the rights of the road is lowering the gaze (Bukhari 2465).', 'ومن حق الطريق: غضّ البصر (البخاري ٢٤٦٥).', 'L’un des droits de la route est de baisser le regard (Boukhari 2465).'),
                    t('“Whoever guarantees me what is between his jaws and what is between his legs, I guarantee him Paradise” (Bukhari 6474).', '«مَنْ يَضْمَنْ لِي مَا بَيْنَ لَحْيَيْهِ وَمَا بَيْنَ رِجْلَيْهِ أَضْمَنْ لَهُ الْجَنَّةَ» (البخاري ٦٤٧٤).', '« Celui qui me garantit ce qui est entre ses mâchoires et ce qui est entre ses jambes, je lui garantis le Paradis » (Boukhari 6474).'),
                    t('He ﷺ warned: “I have left no trial more harmful to men than women” (Bukhari 5096) — and the screen brings it into every room.', 'وحذّر ﷺ: «مَا تَرَكْتُ بَعْدِي فِتْنَةً أَضَرَّ عَلَى الرِّجَالِ مِنَ النِّسَاءِ» (البخاري ٥٠٩٦)، والشاشة تُدخلها كل غرفة.', 'Il ﷺ a averti : « Je n’ai laissé après moi aucune épreuve plus nuisible aux hommes que les femmes » (Boukhari 5096) — et l’écran la fait entrer dans chaque pièce.')
                ] }
            ]
        },
        {
            id: 'screens', icon: 'devices', title: t('In the age of screens', 'في زمن الشاشات', 'À l’ère des écrans'),
            blocks: [
                { p: t('Most of what the eye meets today comes through a phone. Guard the door before the moment of weakness, not during it.', 'أكثر ما تلقاه العين اليوم يأتي من الهاتف. فاحرس الباب قبل لحظة الضعف لا في أثنائها.', 'La plupart de ce que l’œil rencontre aujourd’hui passe par un téléphone. Gardez la porte avant le moment de faiblesse, pas pendant.') },
                { check: { id: 'basar.screens', items: [
                    { text: t('A content filter on the phone and the home router (family DNS)', 'فلتر للمحتوى على الهاتف وجهاز الإنترنت في البيت (DNS عائلي)', 'Un filtre de contenu sur le téléphone et la box (DNS familial)'), tag: 'practical' },
                    { text: t('A blurring extension for images and videos in the browser', 'إضافة تطمس الصور والفيديو في المتصفح', 'Une extension qui floute images et vidéos dans le navigateur'), tag: 'practical' },
                    { text: t('Unfollow the accounts that bring the second look', 'ألغِ متابعة الحسابات التي تجرّ النظرة الثانية', 'Ne plus suivre les comptes qui amènent le second regard'), tag: 'practical' },
                    { text: t('No phone in bed; leave it charging outside the bedroom', 'لا هاتف في الفراش، واشحنه خارج غرفة النوم', 'Pas de téléphone au lit ; le laisser charger hors de la chambre'), tag: 'practical' },
                    { text: t('Turn off autoplay and endless feeds', 'أوقف التشغيل التلقائي والتمرير اللانهائي', 'Désactiver la lecture automatique et les fils sans fin'), tag: 'practical' },
                    { text: t('Fast on Mondays and Thursdays if marriage is not yet possible', 'صُم الاثنين والخميس إن لم يتيسّر الزواج', 'Jeûner lundi et jeudi si le mariage n’est pas encore possible'), tag: 'sunnah' }
                ] } },
                H('“I know people of my nation who will come on the Day of Resurrection with good deeds like the mountains of Tihama, white, and Allah will make them scattered dust… They are of your skin and take of the night as you do, but they are people who, when alone with what Allah has forbidden, violate it.”',
                    '«لَأَعْلَمَنَّ أَقْوَامًا مِنْ أُمَّتِي يَأْتُونَ يَوْمَ الْقِيَامَةِ بِحَسَنَاتٍ أَمْثَالِ جِبَالِ تِهَامَةَ بِيضًا، فَيَجْعَلُهَا اللَّهُ هَبَاءً مَنْثُورًا… أَمَا إِنَّهُمْ إِخْوَانُكُمْ وَمِنْ جِلْدَتِكُمْ، وَيَأْخُذُونَ مِنَ اللَّيْلِ كَمَا تَأْخُذُونَ، وَلَكِنَّهُمْ أَقْوَامٌ إِذَا خَلَوْا بِمَحَارِمِ اللَّهِ انْتَهَكُوهَا».',
                    '« Je connais des gens de ma communauté qui viendront le Jour de la Résurrection avec des bonnes actions pareilles aux montagnes de Tihama, blanches, et Allah les rendra poussière dispersée… Ce sont vos frères, de votre peau, et ils prient la nuit comme vous, mais quand ils sont seuls avec les interdits d’Allah, ils les transgressent. »',
                    t('Ibn Majah 4245 (Thawban), sahih according to al-Albani', 'ابن ماجه ٤٢٤٥ (ثوبان)، صححه الألباني', 'Ibn Maja 4245 (Thawban), authentique selon al-Albani'))
            ]
        },
        {
            id: 'help', icon: 'self_improvement', title: t('What helps', 'ما يعين', 'Ce qui aide'),
            blocks: [
                { cards: [
                    { icon: 'favorite', title: t('Marriage', 'الزواج', 'Le mariage'), text: t('“It lowers the gaze and guards chastity” (Bukhari 5066). Make it easy for the young.', '«فَإِنَّهُ أَغَضُّ لِلْبَصَرِ وَأَحْصَنُ لِلْفَرْجِ» (البخاري ٥٠٦٦). فيسّروه للشباب.', '« Cela baisse le regard et préserve la chasteté » (Boukhari 5066). Facilitez-le aux jeunes.') },
                    { icon: 'no_meals', title: t('Fasting', 'الصيام', 'Le jeûne'), text: t('“Whoever cannot, let him fast, for it is a shield for him” (Bukhari 5066).', '«وَمَنْ لَمْ يَسْتَطِعْ فَعَلَيْهِ بِالصَّوْمِ فَإِنَّهُ لَهُ وِجَاءٌ» (البخاري ٥٠٦٦).', '« Celui qui ne peut pas, qu’il jeûne, car c’est une protection pour lui » (Boukhari 5066).') },
                    { icon: 'groups', title: t('Good company', 'الصحبة الصالحة', 'La bonne compagnie'), text: t('Friends who remind you of Allah, and full days: idleness is the open door.', 'أصحاب يذكّرونك بالله، وأيام عامرة: فالفراغ باب مفتوح.', 'Des amis qui rappellent Allah, et des journées pleines : l’oisiveté est une porte ouverte.') },
                    { icon: 'visibility', title: t('He sees you', 'إنه يراك', 'Il te voit'), text: t('“Does he not know that Allah sees?” (96:14). Remember it at the moment the eye is tempted.', '﴿أَلَمْ يَعْلَمْ بِأَنَّ اللَّهَ يَرَى﴾ (العلق: ١٤). تذكّرها لحظة تهمّ العين.', '« Ne sait-il pas qu’Allah voit ? » (96:14). Rappelez-le-vous au moment où l’œil est tenté.') }
                ] }
            ]
        },
        {
            id: 'back', icon: 'replay', title: t('After a slip', 'إذا زلّت العين', 'Après un faux pas'),
            blocks: [
                { verse: [39, 53] },
                { verse: [3, 135] },
                { list: [
                    t('Do not despair: despair is the devil’s second trap after the sin.', 'لا تيأس: فاليأس فخّ الشيطان الثاني بعد الذنب.', 'Ne désespérez pas : le désespoir est le second piège du diable après le péché.'),
                    t('Repent at once: regret, stop, resolve not to return. Pray two rakʿas and ask forgiveness.', 'تُب في الحال: ندم وإقلاع وعزم ألّا تعود، وصلِّ ركعتين واستغفر.', 'Repentez-vous aussitôt : regret, arrêt, résolution de ne pas revenir. Priez deux rakʿas et demandez pardon.'),
                    t('Follow the bad deed with a good one: “good deeds remove bad deeds” (11:114).', 'أتبع السيئة الحسنة: ﴿إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ﴾ (هود: ١١٤).', 'Faites suivre la mauvaise action d’une bonne : « les bonnes actions effacent les mauvaises » (11:114).'),
                    t('Close the door it came through, and keep it private: Allah covered it, do not uncover it.', 'أغلق الباب الذي جاء منه، واستر على نفسك: فقد ستر الله فلا تفضح نفسك.', 'Fermez la porte par laquelle c’est venu, et gardez-le secret : Allah l’a couvert, ne le découvrez pas.')
                ] },
                { links: [
                    { href: '/sayyid-al-istighfar/', icon: 'workspace_premium', label: t('Sayyid al-Istighfar', 'سيد الاستغفار', 'Sayyid al-Istighfar') },
                    { href: '/az-zawaj/', icon: 'diversity_1', label: t('Marriage', 'الزواج', 'Le mariage') }
                ] }
            ]
        }
    ]
};

makeGuideApp('basar', DOC, { ar: 'غض البصر', en: 'Lowering the gaze', fr: 'Baisser le regard' }, { saveProgress });
