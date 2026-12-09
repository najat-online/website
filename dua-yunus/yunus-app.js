import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The supplication of Yunus in the belly of the whale (21:87–88), and the hadith that it is answered.
const DOC = {
    lead: t('In three darknesses — the night, the sea and the whale — Yunus called on Allah with a few words, and was saved. Whoever calls with them is answered.',
        'في ظلمات ثلاث، الليل والبحر وبطن الحوت، دعا يونس ربه بكلمات قليلة فنجّاه. ومن دعا بها استُجيب له.',
        'Dans trois ténèbres — la nuit, la mer et la baleine — Younous invoqua Allah en quelques mots, et fut sauvé. Qui les dit est exaucé.'),
    sections: [
        {
            id: 'verse', icon: 'water', title: t('The supplication', 'الدعاء', 'L’invocation'),
            blocks: [
                { verse: [21, 87, 88] },
                { p: t('«لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ» — There is no god but You; glory be to You; I have been one of the wrongdoers.',
                    '«لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ».',
                    '«لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ» — Il n’y a de dieu que Toi ; gloire à Toi ; j’ai été parmi les injustes.') }
            ]
        },
        {
            id: 'virtue', icon: 'verified', title: t('It is answered', 'دعاء مستجاب', 'Une invocation exaucée'),
            blocks: [
                { hadith: { text: t('“The supplication of Dhu l-Nun when he called from the belly of the whale… No Muslim ever calls with it for anything but Allah answers him.”',
                    '«دَعْوَةُ ذِي النُّونِ إِذْ دَعَا وَهُوَ فِي بَطْنِ الْحُوتِ: لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ، فَإِنَّهُ لَمْ يَدْعُ بِهَا رَجُلٌ مُسْلِمٌ فِي شَيْءٍ قَطُّ إِلَّا اسْتَجَابَ اللَّهُ لَهُ».',
                    '« L’invocation de Dhou n-Noun lorsqu’il invoqua dans le ventre de la baleine… Aucun musulman ne la dit pour quoi que ce soit sans qu’Allah ne l’exauce. »'),
                    ref: t('al-Tirmidhi 3505 (Saʿd ibn Abi Waqqas)', 'الترمذي ٣٥٠٥ (سعد بن أبي وقاص)', 'at-Tirmidhi 3505 (Saʿd ibn Abi Waqqas)') } },
                { p: t('“And thus We save the believers” (21:88): the rescue is not for Yunus alone, but for every believer who calls the same way.',
                    '﴿وَكَذَٰلِكَ نُنجِي الْمُؤْمِنِينَ﴾: ليست النجاة ليونس وحده، بل لكل مؤمن دعا بدعائه.',
                    '« Et c’est ainsi que Nous sauvons les croyants » (21:88) : le salut n’est pas pour Younous seul, mais pour tout croyant qui invoque ainsi.') }
            ]
        },
        {
            id: 'lessons', icon: 'school', title: t('Three parts of it', 'أركانه الثلاثة', 'Ses trois parties'),
            blocks: [
                { cards: [
                    { icon: 'looks_one', title: t('Tawhid', 'التوحيد', 'L’unicité'), text: t('“There is no god but You”: only He can save.', '«لا إله إلا أنت»: لا منجي إلا هو.', '« Pas de dieu sauf Toi » : Lui seul sauve.') },
                    { icon: 'auto_awesome', title: t('Glorifying', 'التسبيح', 'La glorification'), text: t('“Glory be to You”: He has done you no wrong.', '«سبحانك»: تنزيهه عن الظلم.', '« Gloire à Toi » : Il ne vous a fait aucun tort.') },
                    { icon: 'undo', title: t('Owning the fault', 'الاعتراف', 'L’aveu'), text: t('“I have been a wrongdoer”: the fault is mine.', '«إني كنت من الظالمين»: الذنب ذنبي.', '« J’ai été injuste » : la faute est la mienne.') }] },
                { tip: t('Say it in distress, worry or debt, and with every need: it asks nothing by name, yet it opens every door.', 'قله في الكرب والهم والدَّين وفي كل حاجة: لا يسأل شيئاً بعينه، ويفتح كل باب.', 'Dites-la dans la détresse, le souci ou la dette, et pour tout besoin : elle ne demande rien par son nom, et ouvre pourtant toutes les portes.') },
                { links: [{ href: '/qalaq-ar-rizq/', icon: 'spa', label: t('Worry about provision', 'هم الرزق', 'Le souci de la subsistance') }] }
            ]
        }
    ]
};

makeGuideApp('yunus', DOC, { ar: 'دعاء يونس', en: 'The dua of Yunus', fr: 'L’invocation de Younous' }, { saveProgress });
