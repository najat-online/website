import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Zuhd and contentment: what this world is worth, real wealth is of the soul, zuhd is not poverty, and living
// lightly today. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Zuhd is not owning nothing; it is that nothing owns you. The world in your hand, not in your heart.',
        'الزهد ليس ألّا تملك شيئًا، بل ألّا يملكك شيء. الدنيا في يدك لا في قلبك.',
        'La zuhd, ce n’est pas ne rien posséder ; c’est que rien ne te possède. Le monde dans ta main, pas dans ton cœur.'),
    sections: [
        {
            id: 'worth', icon: 'public', title: t('What the world is worth', 'قيمة الدنيا', 'Ce que vaut ce monde'),
            blocks: [
                { verse: [57, 20, 20] },
                H('“What have I to do with this world? I am in this world only like a rider who shades himself under a tree, then moves on and leaves it.”',
                    '«مَا لِي وَمَا لِلدُّنْيَا، مَا أَنَا فِي الدُّنْيَا إِلَّا كَرَاكِبٍ اسْتَظَلَّ تَحْتَ شَجَرَةٍ ثُمَّ رَاحَ وَتَرَكَهَا».',
                    '« Qu’ai-je à faire de ce monde ? Je ne suis en ce monde que comme un cavalier qui s’abrite à l’ombre d’un arbre, puis repart et le laisse. »',
                    t('al-Tirmidhi 2377, graded sahih', 'الترمذي ٢٣٧٧، وصححه', 'at-Tirmidhi 2377, jugé authentique'))
            ]
        },
        {
            id: 'rich', icon: 'diamond', title: t('Real wealth', 'الغنى الحقيقي', 'La vraie richesse'),
            blocks: [
                H('“Wealth is not having many possessions; wealth is the richness of the soul.”',
                    '«لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ».',
                    '« La richesse n’est pas d’avoir beaucoup de biens ; la richesse est celle de l’âme. »',
                    t('Bukhari 6446', 'البخاري ٦٤٤٦', 'Boukhari 6446')),
                { p: t('“He has succeeded who became Muslim, was given enough, and whom Allah made content with what He gave him” (Muslim 1054). Look at those below you, not above (Muslim 2963).', '«قَدْ أَفْلَحَ مَنْ أَسْلَمَ، وَرُزِقَ كَفَافًا، وَقَنَّعَهُ اللَّهُ بِمَا آتَاهُ» (مسلم ١٠٥٤). وانظر إلى من هو أسفل منك لا إلى من فوقك (مسلم ٢٩٦٣).', '« A réussi celui qui est devenu musulman, a reçu le suffisant, et qu’Allah a rendu satisfait de ce qu’Il lui a donné » (Mouslim 1054). Regarde ceux en dessous de toi, pas au-dessus (Mouslim 2963).') }
            ]
        },
        {
            id: 'not', icon: 'balance', title: t('Zuhd is not poverty', 'الزهد ليس فقرًا', 'La zuhd n’est pas la pauvreté'),
            blocks: [
                { list: [
                    t('ʿUthman and ʿAbd al-Rahman ibn ʿAwf were rich and among the best of the Companions: wealth spent well is a blessing.', 'كان عثمان وعبد الرحمن بن عوف من الأغنياء ومن خيار الصحابة: المال الصالح نعمة.', 'ʿOthman et ʿAbd ar-Rahman ibn ʿAwf étaient riches et parmi les meilleurs Compagnons : la richesse bien dépensée est un bienfait.'),
                    t('“Seek, through what Allah has given you, the home of the Hereafter, and do not forget your share of this world” (28:77).', '«وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ ۖ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا» (القصص: ٧٧).', '« Recherche, par ce qu’Allah t’a donné, la demeure dernière, et n’oublie pas ta part de ce monde » (28:77).'),
                    t('Zuhd is in the heart: not grieving over what you missed, nor exulting over what you got (57:23).', 'الزهد في القلب: ألّا تأسى على ما فاتك ولا تفرح بما آتاك (الحديد: ٢٣).', 'La zuhd est dans le cœur : ne pas s’affliger de ce qu’on a manqué, ni exulter de ce qu’on a reçu (57:23).')
                ] }
            ]
        },
        {
            id: 'today', icon: 'eco', title: t('Living lightly today', 'زهد اليوم', 'Vivre léger aujourd’hui'),
            blocks: [
                { check: { id: 'zuhd.today', items: [
                    { text: t('Before buying: do I need it, or only want it?', 'قبل الشراء: هل أحتاجه أم أشتهيه فقط؟', 'Avant d’acheter : en ai-je besoin, ou envie seulement ?') },
                    { text: t('Give away one thing I no longer use', 'أتصدّق بشيء لم أعد أستعمله', 'Donner une chose que je n’utilise plus') },
                    { text: t('Less time comparing myself on social media', 'وقت أقل في مقارنة نفسي على الشبكات', 'Moins de temps à me comparer sur les réseaux') },
                    { text: t('Remember death once a day', 'أتذكّر الموت مرة كل يوم', 'Me souvenir de la mort une fois par jour') }
                ] } },
                { links: [
                    { href: '/ash-shukr/', icon: 'edit_note', label: t('Gratitude', 'الشكر', 'La gratitude') },
                    { href: '/dhikr-al-mawt/', icon: 'hourglass_empty', label: t('Remembering death', 'ذكر الموت', 'Se souvenir de la mort') }
                ] }
            ]
        }
    ]
};

makeGuideApp('zuhd', DOC, { ar: 'الزهد والقناعة', en: 'Zuhd and contentment', fr: 'La zuhd et le contentement' }, { saveProgress });
