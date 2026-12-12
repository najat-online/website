import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The rights of the neighbour: the command, the warning, who is a neighbour, what you owe him, and small deeds
// to start with. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Jibril kept urging the Prophet ﷺ about the neighbour until he thought he would make him an heir. The neighbour is the first person your faith meets every day.',
        'ما زال جبريل يوصي النبي ﷺ بالجار حتى ظنّ أنه سيورّثه. والجار أول من يلقى إيمانك كل يوم.',
        'Jibril n’a cessé de recommander le voisin au Prophète ﷺ, au point qu’il crut qu’il en ferait un héritier. Le voisin est la première personne que ta foi rencontre chaque jour.'),
    sections: [
        {
            id: 'command', icon: 'home', title: t('A command from Allah', 'وصية من الله', 'Un commandement d’Allah'),
            blocks: [
                { verse: [4, 36, 36] },
                H('“Jibril kept urging me about the neighbour until I thought he would make him an heir.”',
                    '«مَا زَالَ يُوصِينِي جِبْرِيلُ بِالْجَارِ حَتَّى ظَنَنْتُ أَنَّهُ سَيُوَرِّثُهُ».',
                    '« Jibril n’a cessé de me recommander le voisin, au point que j’ai cru qu’il en ferait un héritier. »',
                    t('Bukhari 6014, Muslim 2624', 'البخاري ٦٠١٤، مسلم ٢٦٢٤', 'Boukhari 6014, Mouslim 2624')),
                H('“Whoever believes in Allah and the Last Day, let him honour his neighbour.”',
                    '«مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ».',
                    '« Que celui qui croit en Allah et au Jour dernier honore son voisin. »',
                    t('Bukhari 6018', 'البخاري ٦٠١٨', 'Boukhari 6018')),
                H('“The best of neighbours with Allah is the best of them to his neighbour.”',
                    '«وَخَيْرُ الْجِيرَانِ عِنْدَ اللَّهِ خَيْرُهُمْ لِجَارِهِ».',
                    '« Le meilleur des voisins auprès d’Allah est le meilleur d’entre eux envers son voisin. »',
                    t('al-Tirmidhi 1944, graded sahih by al-Albani', 'الترمذي ١٩٤٤، وصححه الألباني', 'at-Tirmidhi 1944, jugé authentique par al-Albani'))
            ]
        },
        {
            id: 'warning', icon: 'warning', title: t('The warning', 'التحذير من أذى الجار', 'L’avertissement'),
            blocks: [
                H('“By Allah, he does not believe! By Allah, he does not believe! By Allah, he does not believe!” They asked: “Who, Messenger of Allah?” He said: “The one whose neighbour is not safe from his harm.”',
                    '«وَاللَّهِ لَا يُؤْمِنُ، وَاللَّهِ لَا يُؤْمِنُ، وَاللَّهِ لَا يُؤْمِنُ». قِيلَ: وَمَنْ يَا رَسُولَ اللَّهِ؟ قَالَ: «الَّذِي لَا يَأْمَنُ جَارُهُ بَوَائِقَهُ».',
                    '« Par Allah, il ne croit pas ! Par Allah, il ne croit pas ! Par Allah, il ne croit pas ! » On demanda : « Qui, ô Messager d’Allah ? » Il dit : « Celui dont le voisin n’est pas à l’abri de ses torts. »',
                    t('Bukhari 6016', 'البخاري ٦٠١٦', 'Boukhari 6016')),
                H('“He will not enter Paradise whose neighbour is not safe from his harm.”',
                    '«لَا يَدْخُلُ الْجَنَّةَ مَنْ لَا يَأْمَنُ جَارُهُ بَوَائِقَهُ».',
                    '« N’entrera pas au Paradis celui dont le voisin n’est pas à l’abri de ses torts. »',
                    t('Muslim 46', 'مسلم ٤٦', 'Mouslim 46')),
                { list: [
                    t('Noise late at night, loud music, banging doors.', 'الإزعاج ليلًا، ورفع الأصوات والموسيقى، وصفق الأبواب.', 'Le bruit tard le soir, la musique forte, les portes qui claquent.'),
                    t('Rubbish, a blocked entrance, a car in his place.', 'رمي النفايات، وسدّ المدخل، وإيقاف السيارة في مكانه.', 'Les ordures, une entrée bloquée, une voiture à sa place.'),
                    t('Looking into his home, and passing on what you saw or heard.', 'النظر إلى بيته، ونقل ما رأيت أو سمعت منه.', 'Regarder chez lui, et répéter ce que tu as vu ou entendu.'),
                    t('Smells, smoke and water dripping onto his side.', 'الروائح والدخان وتسرّب الماء إلى جهته.', 'Les odeurs, la fumée et l’eau qui coule chez lui.')
                ] }
            ]
        },
        {
            id: 'who', icon: 'diversity_3', title: t('Who is my neighbour?', 'من هو جاري؟', 'Qui est mon voisin ?'),
            blocks: [
                { p: t('The verse names “the near neighbour and the far neighbour”: by kinship or by distance. A neighbour who is a relative has two rights; a Muslim neighbour has the right of Islam too; and a non-Muslim neighbour still has the right of the neighbour.',
                    'ذكرت الآية «الْجَارِ ذِي الْقُرْبَىٰ وَالْجَارِ الْجُنُبِ»: قريبًا بالنسب أو بالدار. فالجار القريب له حقّان، والجار المسلم له حق الإسلام أيضًا، والجار غير المسلم له حق الجوار.',
                    'Le verset nomme « le voisin proche et le voisin éloigné » : par la parenté ou par la distance. Un voisin parent a deux droits ; un voisin musulman a aussi le droit de l’islam ; et un voisin non musulman garde le droit du voisinage.') },
                H('ʿAʾisha asked: “I have two neighbours; to which should I give a gift?” He said: “To the one whose door is closer to you.”',
                    'قالت عائشة: يا رسول الله، إن لي جارين، فإلى أيهما أُهدي؟ قال: «إِلَى أَقْرَبِهِمَا مِنْكِ بَابًا».',
                    'ʿAïcha demanda : « J’ai deux voisins ; auquel offrir un cadeau ? » Il dit : « À celui dont la porte est la plus proche de toi. »',
                    t('Bukhari 2259', 'البخاري ٢٢٥٩', 'Boukhari 2259'))
            ]
        },
        {
            id: 'rights', icon: 'volunteer_activism', title: t('What I owe him', 'ما له عليّ', 'Ce que je lui dois'),
            blocks: [
                H('“Abu Dharr, when you cook a broth, add water to it, and look after your neighbours.”',
                    '«يَا أَبَا ذَرٍّ، إِذَا طَبَخْتَ مَرَقَةً فَأَكْثِرْ مَاءَهَا، وَتَعَاهَدْ جِيرَانَكَ».',
                    '« Abou Dharr, quand tu prépares un bouillon, ajoute de l’eau, et prends soin de tes voisins. »',
                    t('Muslim 2625', 'مسلم ٢٦٢٥', 'Mouslim 2625')),
                H('“O Muslim women, let no neighbour belittle a gift to her neighbour, even a sheep’s trotter.”',
                    '«يَا نِسَاءَ الْمُسْلِمَاتِ، لَا تَحْقِرَنَّ جَارَةٌ لِجَارَتِهَا وَلَوْ فِرْسِنَ شَاةٍ».',
                    '« Ô femmes musulmanes, qu’aucune voisine ne méprise un cadeau à sa voisine, fût-ce un pied de mouton. »',
                    t('Bukhari 6017', 'البخاري ٦٠١٧', 'Boukhari 6017')),
                H('“Let no neighbour stop his neighbour from fixing a beam in his wall.”',
                    '«لَا يَمْنَعْ جَارٌ جَارَهُ أَنْ يَغْرِزَ خَشَبَهُ فِي جِدَارِهِ».',
                    '« Qu’aucun voisin n’empêche son voisin de fixer une poutre dans son mur. »',
                    t('Bukhari 2463', 'البخاري ٢٤٦٣', 'Boukhari 2463')),
                { cards: [
                    { icon: 'waving_hand', title: t('Greeting', 'السلام', 'Le salut'), text: t('Greet him first, smile, and ask after him.', 'ابدأه بالسلام، وتبسّم، واسأل عن حاله.', 'Salue-le le premier, souris, et prends de ses nouvelles.') },
                    { icon: 'redeem', title: t('Gifts', 'الهدية', 'Les cadeaux'), text: t('A plate from your table, sweets at the Eid.', 'طبق من طعامك، وحلوى في العيد.', 'Une assiette de ta table, des douceurs à l’Aïd.') },
                    { icon: 'healing', title: t('Visiting', 'العيادة', 'La visite'), text: t('Visit him when ill, console him in grief, congratulate him in joy.', 'عُده إذا مرض، وعزّه في مصابه، وهنّئه في فرحه.', 'Rends-lui visite s’il est malade, console-le dans le deuil, félicite-le dans la joie.') },
                    { icon: 'lock', title: t('Keeping his secrets', 'الستر', 'Garder ses secrets'), text: t('What you see of his home stays with you.', 'ما رأيته من بيته يبقى عندك.', 'Ce que tu vois de chez lui reste avec toi.') },
                    { icon: 'handshake', title: t('Patience', 'الصبر عليه', 'La patience'), text: t('Bear his harm, and answer it with good.', 'احتمل أذاه، وادفعه بالتي هي أحسن.', 'Supporte ses torts, et réponds-y par le bien.') },
                    { icon: 'support', title: t('Help', 'العون', 'L’aide'), text: t('Lend, carry, watch his home when he travels.', 'أقرضه، وأعنه، واحفظ بيته إذا سافر.', 'Prête, porte, surveille sa maison quand il voyage.') }
                ] }
            ]
        },
        {
            id: 'start', icon: 'checklist', title: t('This week', 'هذا الأسبوع', 'Cette semaine'),
            blocks: [
                { check: { id: 'jar.week', items: [
                    { text: t('Learn my neighbours’ names', 'أعرف أسماء جيراني', 'Connaître le nom de mes voisins') },
                    { text: t('Greet each one first', 'أبدأ كل واحد منهم بالسلام', 'Saluer chacun le premier') },
                    { text: t('Send a plate or a small gift', 'أرسل طبقًا أو هدية صغيرة', 'Envoyer une assiette ou un petit cadeau') },
                    { text: t('Check on an elderly or lonely neighbour', 'أتفقّد جارًا مسنًّا أو وحيدًا', 'Prendre des nouvelles d’un voisin âgé ou seul') },
                    { text: t('Remove something of mine that bothers them', 'أزيل شيئًا مني يؤذيهم', 'Retirer une chose à moi qui les gêne') }
                ] } }
            ]
        }
    ]
};

makeGuideApp('jar', DOC, { ar: 'حقوق الجار', en: 'The rights of the neighbour', fr: 'Les droits du voisin' }, { saveProgress });
