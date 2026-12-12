import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Salat al-istikhara: asking Allah to choose, as the Prophet ﷺ taught it «as he taught us a surah of the Quran»
// (Bukhari 1162, Jabir): two rakʿas, then the duʿa, then go ahead.
const DOC = {
    lead: t('Before a decision — a marriage, a journey, a job — ask the One who knows what you do not know to choose for you.',
        'قبل كل قرار — زواج أو سفر أو عمل — اسأل من يعلم ما لا تعلم أن يختار لك.',
        'Avant une décision — un mariage, un voyage, un travail — demande à Celui qui sait ce que tu ignores de choisir pour toi.'),
    sections: [
        {
            id: 'how', icon: 'format_list_numbered', title: t('How to pray it', 'كيفيتها', 'Comment la prier'),
            blocks: [
                { steps: [
                    { title: t('Two rakʿas', 'ركعتان', 'Deux rakʿas'), text: t('Pray two voluntary rakʿas, other than the obligatory prayer, at any time outside the forbidden times.', 'صلِّ ركعتين من غير الفريضة، في أي وقت غير أوقات النهي.', 'Prie deux rakʿas surérogatoires, en dehors de la prière obligatoire, à tout moment hors des temps interdits.') },
                    { title: t('Then the duʿa', 'ثم الدعاء', 'Puis l’invocation'), text: t('After the salam (or before it, after the tashahhud), say the duʿa below, naming your matter where it says «this matter».', 'بعد السلام (أو قبله بعد التشهد)، قل الدعاء أدناه، وسمِّ حاجتك عند قوله «هذا الأمر».', 'Après le salam (ou avant, après le tachahhoud), dis l’invocation ci-dessous, en nommant ton affaire là où il est dit « cette affaire ».') },
                    { title: t('Then go ahead', 'ثم امضِ', 'Puis avance'), text: t('Take the means and go ahead with what you were inclined to; if it is good, Allah makes it easy, and if not, He turns it away. You may repeat it.', 'خذ بالأسباب وامضِ فيما عزمت عليه؛ فإن كان خيراً يسّره الله، وإلا صرفه عنك. ولك أن تكررها.', 'Prends les moyens et avance dans ce vers quoi tu penchais ; si c’est un bien, Allah le facilite, sinon Il l’écarte. Tu peux la répéter.') }
                ] }
            ]
        },
        {
            id: 'dua', icon: 'volunteer_activism', title: t('The duʿa', 'دعاء الاستخارة', 'L’invocation'),
            blocks: [
                { hadith: { text: t('“O Allah, I ask You to choose for me by Your knowledge, I ask You for power by Your power, and I ask You of Your great bounty; for You are able and I am not, You know and I do not, and You are the Knower of the unseen. O Allah, if You know that this matter is good for me in my religion, my livelihood and the outcome of my affair, then decree it for me, make it easy for me, then bless it for me. And if You know that this matter is bad for me in my religion, my livelihood and the outcome of my affair, then turn it away from me and turn me away from it, and decree for me the good wherever it is, then make me content with it.”',
                    '«اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ».',
                    '« Ô Allah, je Te demande de choisir pour moi par Ta science, je Te demande la capacité par Ta puissance, et je Te demande de Ta grâce immense ; car Tu peux et je ne peux pas, Tu sais et je ne sais pas, et Tu es le Connaisseur de l’invisible. Ô Allah, si Tu sais que cette affaire est un bien pour moi dans ma religion, ma vie et l’issue de mon affaire, décrète-la pour moi, facilite-la-moi, puis bénis-la pour moi. Et si Tu sais que cette affaire est un mal pour moi dans ma religion, ma vie et l’issue de mon affaire, écarte-la de moi et écarte-moi d’elle, décrète pour moi le bien où qu’il soit, puis rends-moi satisfait de lui. »'),
                    ref: t('Bukhari 1162 (Jabir ibn ʿAbdillah)', 'البخاري ١١٦٢ (جابر بن عبد الله)', 'Boukhari 1162 (Jabir ibn ʿAbdillah)') } },
                { tip: t('It is not waiting for a dream or a feeling: it is handing the choice to Allah, then acting. Consult people of good counsel too.', 'ليست انتظار رؤيا أو شعور، بل تفويض الاختيار إلى الله ثم العمل. واستشر أهل الرأي أيضاً.', 'Ce n’est pas attendre un rêve ou une sensation : c’est remettre le choix à Allah, puis agir. Consulte aussi les gens de bon conseil.') },
                { links: [{ href: '/adiyat-al-amal-wad-dirasa/', icon: 'work', label: t('Duʿas for work and study', 'أدعية العمل والدراسة', 'Douas pour le travail et les études') }, { href: '/az-zawaj/', icon: 'diversity_1', label: t('Marriage', 'الزواج', 'Le mariage') }] }
            ]
        }
    ]
};

makeGuideApp('istikhara', DOC, { ar: 'صلاة الاستخارة', en: 'Istikhara', fr: 'L’istikhara' }, { saveProgress });
