import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Sincerity and showing off: deeds are by intentions, what showing off does to a deed, its hidden doors, what
// is not showing off, and the cure. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Two people pray side by side: the same movements, and between their two prayers is what lies between heaven and earth. The difference is in the heart: for whom is it?',
        'رجلان يصلّيان جنبًا إلى جنب: الحركات واحدة، وبين صلاتيهما كما بين السماء والأرض. والفرق في القلب: لمن العمل؟',
        'Deux hommes prient côte à côte : les mêmes gestes, et entre leurs deux prières ce qui sépare le ciel de la terre. La différence est dans le cœur : pour qui est l’œuvre ?'),
    sections: [
        {
            id: 'intention', icon: 'favorite', title: t('Deeds are by intentions', 'إنما الأعمال بالنيات', 'Les actes valent par les intentions'),
            blocks: [
                { verse: [98, 5, 5] },
                H('“Actions are only by intentions, and every person will have only what he intended.”',
                    '«إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى».',
                    '« Les actes ne valent que par les intentions, et chacun n’aura que ce qu’il a eu l’intention de faire. »',
                    t('Bukhari 1', 'البخاري ١', 'Boukhari 1')),
                H('“Allah does not look at your bodies or your forms, but He looks at your hearts and your deeds.”',
                    '«إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ».',
                    '« Allah ne regarde ni vos apparences ni vos biens, mais Il regarde vos cœurs et vos œuvres. »',
                    t('Muslim 2564', 'مسلم ٢٥٦٤', 'Mouslim 2564')),
                { tip: t('An ordinary act becomes worship with an intention: eating to have strength to obey, sleeping to rise for Fajr, working to feed your family.', 'والعادة تصير عبادة بالنية: تأكل لتتقوّى على الطاعة، وتنام لتقوم للفجر، وتعمل لتنفق على أهلك.', 'Un acte ordinaire devient adoration par l’intention : manger pour avoir la force d’obéir, dormir pour se lever au Fajr, travailler pour nourrir sa famille.') }
            ]
        },
        {
            id: 'riya', icon: 'theater_comedy', title: t('What showing off does', 'ماذا يفعل الرياء', 'Ce que fait l’ostentation'),
            blocks: [
                H('Allah said: “I am the One most free of need of partners. Whoever does a deed in which he associates another with Me, I leave him and his partner.”',
                    'قال الله تعالى: «أَنَا أَغْنَى الشُّرَكَاءِ عَنِ الشِّرْكِ، مَنْ عَمِلَ عَمَلًا أَشْرَكَ فِيهِ مَعِي غَيْرِي تَرَكْتُهُ وَشِرْكَهُ».',
                    'Allah a dit : « Je suis Celui qui a le moins besoin d’associés. Quiconque fait une œuvre en M’y associant un autre, Je le laisse, lui et son associé. »',
                    t('Muslim 2985', 'مسلم ٢٩٨٥', 'Mouslim 2985')),
                { p: t('The first to be judged on the Day of Resurrection are a man killed in battle, a man who learned and taught and recited the Quran, and a man given wealth who spent it. Each did it “so that it would be said”, and it was said, and they are dragged on their faces into the Fire (Muslim 1905).', 'أول من يُقضى عليهم يوم القيامة: رجل قُتل في القتال، ورجل تعلّم العلم وعلّمه وقرأ القرآن، ورجل وُسّع عليه فأنفق. كلٌّ فعل «لِيُقَالَ»، فقد قيل، ثم يُسحبون على وجوههم إلى النار (مسلم ١٩٠٥).', 'Les premiers jugés au Jour de la Résurrection : un homme tué au combat, un homme qui apprit, enseigna et récita le Coran, et un homme comblé de biens qui les dépensa. Chacun le fit « pour qu’on le dise », et on l’a dit, et ils sont traînés sur le visage jusqu’au Feu (Mouslim 1905).') },
                { list: [
                    t('Beautifying a prayer because someone is watching.', 'تحسين الصلاة لأن أحدًا ينظر.', 'Embellir sa prière parce que quelqu’un regarde.'),
                    t('Mentioning your fasting, night prayer or charity to be admired.', 'ذكر صيامك أو قيامك أو صدقتك ليُعجب بك الناس.', 'Évoquer son jeûne, sa prière de nuit ou son aumône pour être admiré.'),
                    t('Posting your worship for likes.', 'نشر عباداتك لأجل الإعجابات.', 'Publier ses adorations pour des « j’aime ».'),
                    t('Humbling yourself in words so that people praise your humility.', 'ذمّ نفسك أمام الناس ليمدحوا تواضعك.', 'Se rabaisser en paroles pour qu’on loue son humilité.')
                ] }
            ]
        },
        {
            id: 'not', icon: 'check_circle', title: t('What is not showing off', 'ما ليس رياءً', 'Ce qui n’est pas de l’ostentation'),
            blocks: [
                H('He ﷺ was asked about a man who does good and people praise him for it. He said: “That is the believer’s glad tidings, given in advance.”',
                    'سُئل ﷺ عن الرجل يعمل العمل من الخير ويحمده الناس عليه، فقال: «تِلْكَ عَاجِلُ بُشْرَى الْمُؤْمِنِ».',
                    'On l’interrogea ﷺ sur l’homme qui fait le bien et que les gens en louent. Il dit : « C’est la bonne nouvelle anticipée du croyant. »',
                    t('Muslim 2642', 'مسلم ٢٦٤٢', 'Mouslim 2642')),
                { list: [
                    t('Joy at being praised without having sought it.', 'الفرح بالثناء من غير طلب له.', 'La joie d’être loué sans l’avoir cherché.'),
                    t('Doing good openly to be followed, when the intention is for Allah.', 'إظهار العمل ليُقتدى بك، والنية لله.', 'Faire le bien ouvertement pour être imité, l’intention étant pour Allah.'),
                    t('Leaving a deed for fear of showing off is itself a trick of Shaytan: do it, and correct the intention.', 'وترك العمل خوف الرياء من مكائد الشيطان: اعمل، وصحّح النية.', 'Abandonner une œuvre par peur de l’ostentation est une ruse de Satan : fais-la, et corrige l’intention.')
                ] }
            ]
        },
        {
            id: 'cure', icon: 'healing', title: t('The cure', 'العلاج', 'Le remède'),
            blocks: [
                { steps: [
                    { title: t('Know Allah', 'معرفة الله', 'Connaître Allah'), text: t('People can neither benefit nor harm you; their praise adds nothing and their blame takes nothing.', 'الناس لا يملكون لك نفعًا ولا ضرًّا، لا يزيدك مدحهم ولا ينقصك ذمّهم.', 'Les gens ne peuvent ni te profiter ni te nuire ; leur louange n’ajoute rien, leur blâme n’ôte rien.') },
                    { title: t('Hidden deeds', 'عمل الخبيئة', 'Les œuvres cachées'), text: t('Keep a deed that no one knows: two rakʿas at night, a secret charity.', 'اجعل لك عملًا لا يعلمه أحد: ركعتان في الليل، أو صدقة سرّ.', 'Garde une œuvre que personne ne connaît : deux rakʿas la nuit, une aumône secrète.') },
                    { title: t('Check before, during and after', 'تفقّد النية قبل العمل وأثناءه وبعده', 'Vérifie avant, pendant et après'), text: t('Before: for whom? During: push away the thought. After: do not tell it.', 'قبله: لمن؟ وأثناءه: ادفع الخاطر. وبعده: لا تحدّث به.', 'Avant : pour qui ? Pendant : repousse la pensée. Après : ne le raconte pas.') },
                    { title: t('The duʿa', 'الدعاء', 'L’invocation'), text: t('«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ» (al-Bukhari in al-Adab al-Mufrad, graded sahih by al-Albani).', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ» (البخاري في الأدب المفرد، وصححه الألباني).', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ» (al-Boukhari dans al-Adab al-Moufrad, jugé authentique par al-Albani).') }
                ] },
                { links: [{ href: '/amal-al-qulub/', icon: 'favorite', label: t('Deeds of the heart', 'أعمال القلوب', 'Les œuvres du cœur') }] }
            ]
        }
    ]
};

makeGuideApp('ikhlas', DOC, { ar: 'الإخلاص والرياء', en: 'Sincerity and showing off', fr: 'Sincérité et ostentation' }, { saveProgress });
