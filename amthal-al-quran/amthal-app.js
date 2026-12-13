import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The parables of the Quran: why Allah strikes them, then sixteen of them in three groups (faith and disbelief,
// spending, this world), each with its verse and its lesson. Verse numbers checked in /api/quran.
const C = (icon, ref, en, ar, fr, ten, tar, tfr) => ({ icon, title: t(en, ar, fr), text: t(`${ten} (${ref})`, `${tar} (${ref})`, `${tfr} (${ref})`) });

const DOC = {
    lead: t('“And these parables We strike for people, but none understand them except those who know” (29:43). A parable turns an idea into a picture you never forget.',
        '«وَتِلْكَ الْأَمْثَالُ نَضْرِبُهَا لِلنَّاسِ ۖ وَمَا يَعْقِلُهَا إِلَّا الْعَالِمُونَ» (العنكبوت: ٤٣). المثل يحوّل المعنى إلى صورة لا تُنسى.',
        '« Ces paraboles, Nous les citons aux gens, mais seuls les savants les comprennent » (29:43). Une parabole change une idée en image inoubliable.'),
    sections: [
        {
            id: 'faith', icon: 'lightbulb', title: t('Faith and disbelief', 'الإيمان والكفر', 'Foi et mécréance'),
            blocks: [
                { verse: [14, 24, 26] },
                { cards: [
                    C('wb_incandescent', '24:35', 'Light upon light', 'نور على نور', 'Lumière sur lumière', 'A niche, a lamp in glass like a shining star, lit from a blessed olive tree: Allah’s light in the believer’s heart.', 'مشكاة فيها مصباح في زجاجة كأنها كوكب دري، يوقد من شجرة مباركة زيتونة: نور الله في قلب المؤمن.', 'Une niche, une lampe dans un verre comme un astre brillant, allumée d’un olivier béni : la lumière d’Allah dans le cœur du croyant.'),
                    C('local_fire_department', '2:17–18', 'The one who lit a fire', 'الذي استوقد نارًا', 'Celui qui alluma un feu', 'The hypocrite saw the light for a moment, then Allah took it away and left him in darkness.', 'المنافق أبصر النور لحظة، ثم ذهب الله بنوره وتركه في ظلمات.', 'L’hypocrite vit la lumière un instant, puis Allah la lui ôta et le laissa dans les ténèbres.'),
                    C('thunderstorm', '2:19–20', 'The rainstorm', 'الصيّب', 'L’averse', 'Rain, darkness, thunder and lightning: they walk when it flashes and stop when it is dark. Faith that moves only with benefit.', 'مطر فيه ظلمات ورعد وبرق: يمشون إذا أضاء، ويقفون إذا أظلم. إيمان يتحرّك مع المنفعة فقط.', 'Pluie, ténèbres, tonnerre et éclair : ils marchent quand ça brille et s’arrêtent dans le noir. Une foi qui ne bouge qu’avec l’intérêt.'),
                    C('water', '24:39', 'The mirage', 'السراب', 'Le mirage', 'The deeds of the disbelievers are like a mirage: the thirsty man thinks it water, and when he reaches it finds nothing.', 'أعمال الكفار كسراب يحسبه الظمآن ماءً، حتى إذا جاءه لم يجده شيئًا.', 'Les œuvres des mécréants sont comme un mirage : l’assoiffé le croit eau, et quand il l’atteint, il ne trouve rien.'),
                    C('pest_control', '29:41', 'The spider’s house', 'بيت العنكبوت', 'La maison de l’araignée', 'Whoever takes protectors besides Allah leans on the weakest of houses.', 'من اتخذ من دون الله أولياء فقد استند إلى أوهن البيوت.', 'Qui prend des protecteurs en dehors d’Allah s’appuie sur la plus fragile des maisons.'),
                    C('bug_report', '22:73', 'The fly', 'الذباب', 'La mouche', 'All they worship could not create a fly, and if it took something from them they could not get it back.', 'كل ما يعبدون من دون الله لن يخلقوا ذبابًا، وإن يسلبهم الذباب شيئًا لا يستنقذوه منه.', 'Tous ceux qu’ils adorent ne pourraient créer une mouche, et si elle leur prenait quelque chose, ils ne pourraient le reprendre.'),
                    C('groups', '39:29', 'One master or many', 'رجل فيه شركاء', 'Un maître ou plusieurs', 'A slave owned by quarrelling partners, and one who belongs to one man: are they equal? The peace of tawhid.', 'رجل فيه شركاء متشاكسون، ورجل سَلَمًا لرجل: هل يستويان؟ راحة التوحيد.', 'Un esclave à plusieurs associés qui se disputent, et un autre qui appartient à un seul : sont-ils égaux ? La paix du tawhid.')
                ] }
            ]
        },
        {
            id: 'spend', icon: 'volunteer_activism', title: t('Spending', 'الإنفاق', 'La dépense'),
            blocks: [
                { verse: [2, 261, 261] },
                { cards: [
                    C('landscape', '2:264', 'Dust on a rock', 'صفوان عليه تراب', 'Poussière sur un rocher', 'Charity followed by reminders and hurt is like soil on a smooth rock: the rain comes and leaves it bare.', 'الصدقة المتبوعة بالمنّ والأذى كتراب على صخر أملس، أصابه وابل فتركه صلدًا.', 'L’aumône suivie de rappels et d’offenses est comme de la terre sur un rocher lisse : la pluie vient et le laisse nu.'),
                    C('park', '2:265', 'The garden on a hill', 'جنّة بربوة', 'Le jardin sur une colline', 'Spending sincerely is a garden on high ground: heavy rain doubles its fruit, and even drizzle is enough.', 'الإنفاق ابتغاء مرضاة الله جنّة بربوة، يصيبها الوابل فتؤتي أكلها ضعفين، فإن لم يصبها وابل فطلّ.', 'Dépenser sincèrement, c’est un jardin sur une hauteur : la forte pluie double ses fruits, et même la bruine suffit.'),
                    C('local_fire_department', '2:266', 'The garden burnt in old age', 'الجنّة التي أصابها إعصار', 'Le jardin brûlé dans la vieillesse', 'A man grows old with weak children, and a fiery whirlwind burns his garden: deeds lost when most needed.', 'رجل كبر وله ذرية ضعفاء، فأصاب جنّته إعصار فيه نار فاحترقت: أعمال تضيع ساعة الحاجة إليها.', 'Un homme vieillit avec des enfants faibles, et un tourbillon de feu brûle son jardin : des œuvres perdues au moment où on en a le plus besoin.')
                ] }
            ]
        },
        {
            id: 'world', icon: 'public', title: t('This world', 'الدنيا', 'Ce monde'),
            blocks: [
                { verse: [18, 45, 45] },
                { cards: [
                    C('yard', '18:32–44', 'The two gardens', 'صاحب الجنّتين', 'Le maître des deux jardins', 'A rich man proud of his gardens forgot Allah; in a night they were ruined. “If only you had said: Ma shaʾ Allah” (18:39).', 'رجل غني اغترّ بجنّتيه ونسي الله، فأُحيط بثمره. «وَلَوْلَا إِذْ دَخَلْتَ جَنَّتَكَ قُلْتَ مَا شَاءَ اللَّهُ» (الكهف: ٣٩).', 'Un riche fier de ses jardins oublia Allah ; en une nuit ils furent ruinés. « Si seulement tu avais dit : Ma cha Allah » (18:39).'),
                    C('menu_book', '62:5', 'The donkey carrying books', 'الحمار يحمل أسفارًا', 'L’âne portant des livres', 'Those given the Book and not acting on it are like a donkey carrying volumes: weight without benefit.', 'من حُمّل الكتاب ثم لم يعمل به كالحمار يحمل أسفارًا: ثقل بلا انتفاع.', 'Ceux qui ont reçu le Livre sans le mettre en pratique sont comme un âne chargé de livres : un poids sans profit.'),
                    C('pets', '7:175–176', 'The panting dog', 'الكلب يلهث', 'Le chien haletant', 'A man given signs who clung to the earth and followed his desire: pants whether you chase him or leave him.', 'رجل آتاه الله آياته فانسلخ منها وأخلد إلى الأرض واتبع هواه: يلهث إن حملت عليه أو تركته.', 'Un homme qui reçut des signes, s’attacha à la terre et suivit son désir : il halète qu’on le chasse ou qu’on le laisse.')
                ] },
                { links: [
                    { href: '/ar-rijal-fil-quran/', icon: 'man', label: t('Men in the Quran', 'الرجال في القرآن', 'Les hommes dans le Coran') },
                    { href: '/qisas-al-quran/', icon: 'auto_stories', label: t('Stories of the Quran', 'قصص القرآن', 'Les récits du Coran') }
                ] }
            ]
        }
    ]
};

makeGuideApp('amthal', DOC, { ar: 'أمثال القرآن', en: 'The parables of the Quran', fr: 'Les paraboles du Coran' }, { saveProgress });
