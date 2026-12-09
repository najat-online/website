import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Praying in congregation: its virtue (Bukhari 645), straight rows (Bukhari 723, 719), following the imam (Bukhari
// 722), and the latecomer (Bukhari 636).
const DOC = {
    lead: t('“The prayer in congregation surpasses the prayer alone by twenty-seven degrees” (Bukhari 645, Muslim 650).',
        '«صَلَاةُ الْجَمَاعَةِ تَفْضُلُ صَلَاةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً» (البخاري ٦٤٥، مسلم ٦٥٠).',
        '« La prière en assemblée surpasse la prière seul de vingt-sept degrés » (Boukhari 645, Mouslim 650).'),
    sections: [
        {
            id: 'rows', icon: 'view_column', title: t('Straight rows', 'تسوية الصفوف', 'Des rangs droits'),
            blocks: [
                { hadith: { text: t('“Straighten your rows, for straightening the rows is part of establishing the prayer.”', '«سَوُّوا صُفُوفَكُمْ، فَإِنَّ تَسْوِيَةَ الصُّفُوفِ مِنْ إِقَامَةِ الصَّلَاةِ».', '« Alignez vos rangs, car aligner les rangs fait partie de l’accomplissement de la prière. »'), ref: t('Bukhari 723 (Anas)', 'البخاري ٧٢٣ (أنس)', 'Boukhari 723 (Anas)') } },
                { list: [
                    t('Shoulder to shoulder and foot to foot, no gaps: “Set your rows and close them up” (Bukhari 719, 725).', 'المنكب بالمنكب والقدم بالقدم، بلا فُرَج: «أقيموا صفوفكم وتراصّوا» (البخاري ٧١٩، ٧٢٥).', 'Épaule contre épaule et pied contre pied, sans vide : « Dressez vos rangs et serrez-les » (Boukhari 719, 725).'),
                    t('Complete the first row, then the next (Abu Dawud 671); “if people knew what is in the first row, they would draw lots for it” (Bukhari 615).', 'أتمّوا الصف الأول ثم الذي يليه (أبو داود ٦٧١)، «ولو يعلمون ما في الصف الأول لاستهموا عليه» (البخاري ٦١٥).', 'Complétez le premier rang, puis le suivant (Abou Daoud 671) ; « si les gens savaient ce qu’il y a dans le premier rang, ils tireraient au sort pour lui » (Boukhari 615).')
                ] }
            ]
        },
        {
            id: 'imam', icon: 'person', title: t('Following the imam', 'متابعة الإمام', 'Suivre l’imam'),
            blocks: [
                { hadith: { text: t('“The imam is there to be followed: when he says Allahu akbar, say Allahu akbar; when he bows, bow; when he prostrates, prostrate.”', '«إِنَّمَا جُعِلَ الْإِمَامُ لِيُؤْتَمَّ بِهِ، فَإِذَا كَبَّرَ فَكَبِّرُوا، وَإِذَا رَكَعَ فَارْكَعُوا، وَإِذَا سَجَدَ فَاسْجُدُوا».', '« L’imam n’est là que pour être suivi : quand il dit Allahou akbar, dites Allahou akbar ; quand il s’incline, inclinez-vous ; quand il se prosterne, prosternez-vous. »'), ref: t('Bukhari 722, Muslim 414 (Abu Hurayra)', 'البخاري ٧٢٢، مسلم ٤١٤ (أبو هريرة)', 'Boukhari 722, Mouslim 414 (Abou Hourayra)') } },
                { p: t('Move after him, not before him nor with him; in a loud prayer, listen to his recitation and say «Amin» with him.', 'تابعه بعده، لا قبله ولا معه، وفي الجهرية أنصت لقراءته وأمّن مع تأمينه.', 'Bouge après lui, ni avant ni en même temps ; dans une prière à voix haute, écoute sa récitation et dis « Amin » avec lui.') }
            ]
        },
        {
            id: 'late', icon: 'directions_walk', title: t('If you arrive late', 'المسبوق', 'Si tu arrives en retard'),
            blocks: [
                { steps: [
                    { title: t('Walk calmly', 'امشِ بسكينة', 'Marche calmement'), text: t('“Walk to the prayer with calm and dignity, do not hurry: what you catch, pray it, and what you missed, complete it” (Bukhari 636).', '«ائتوا الصلاة وعليكم السكينة والوقار، ولا تسرعوا، فما أدركتم فصلّوا، وما فاتكم فأتمّوا» (البخاري ٦٣٦).', '« Venez à la prière avec calme et dignité, ne vous pressez pas : ce que vous rattrapez, priez-le, et ce que vous avez manqué, complétez-le » (Boukhari 636).') },
                    { title: t('Join him as he is', 'ادخل معه على حاله', 'Rejoins-le là où il est'), text: t('Say the opening takbir standing, then join the imam in whatever position he is in.', 'كبّر تكبيرة الإحرام قائماً، ثم ادخل مع الإمام على الحال التي هو عليها.', 'Dis le takbir d’ouverture debout, puis rejoins l’imam dans la position où il se trouve.') },
                    { title: t('A rakʿa is caught with the rukuʿ', 'تُدرك الركعة بالركوع', 'La rakʿa se rattrape avec le roukouʿ'), text: t('If you bow with the imam before he rises, you have caught the rakʿa, as most scholars hold; Abu Bakra joined in rukuʿ and the Prophet ﷺ did not tell him to repeat it (Bukhari 783).', 'من أدرك الركوع مع الإمام قبل أن يرفع فقد أدرك الركعة عند الجمهور؛ ركع أبو بكرة دون الصف فلم يأمره النبي ﷺ بالإعادة (البخاري ٧٨٣).', 'Si tu t’inclines avec l’imam avant qu’il ne se relève, tu as rattrapé la rakʿa, selon la plupart des savants ; Abou Bakra rejoignit au roukouʿ et le Prophète ﷺ ne lui ordonna pas de la refaire (Boukhari 783).') },
                    { title: t('Complete after his salam', 'أتمّ بعد سلامه', 'Complète après son salam'), text: t('When the imam says the salam, stand without saying it, and pray what you missed.', 'إذا سلّم الإمام فقم دون أن تسلّم، وأتمّ ما فاتك.', 'Quand l’imam dit le salam, lève-toi sans le dire, et prie ce que tu as manqué.') }
                ] },
                { links: [{ href: '/al-mashy-ilal-masjid/', icon: 'directions_walk', label: t('To the mosque', 'إلى المسجد', 'À la mosquée') }] }
            ]
        }
    ]
};

makeGuideApp('jamaa', DOC, { ar: 'صلاة الجماعة', en: 'Praying in congregation', fr: 'La prière en assemblée' }, { saveProgress });
