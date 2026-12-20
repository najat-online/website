import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Hajj and ʿUmra for women: the reward, the mahram question, ihram and clothing, a period or nifas during the
// rites, tawaf al-ifada and the farewell tawaf, the crowds, and the hair. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('ʿAʾisha asked whether women should go out for jihad. The Prophet ﷺ said: “No, but the best jihad is an accepted Hajj” (Bukhari 1520). What is particular to a woman in the rites.',
        'سألت عائشة: ألا نجاهد؟ فقال النبي ﷺ: «لَا، لَكِنَّ أَفْضَلَ الْجِهَادِ حَجٌّ مَبْرُورٌ» (البخاري ١٥٢٠). ما يخصّ المرأة في المناسك.',
        'ʿAïcha demanda si les femmes devaient partir au jihad. Le Prophète ﷺ dit : « Non, mais le meilleur jihad est un Hajj agréé » (Boukhari 1520). Ce qui est propre à la femme dans les rites.'),
    sections: [
        {
            id: 'mahram', icon: 'groups', title: t('The mahram', 'المحرم', 'Le mahram'),
            blocks: [
                H('“A woman does not travel except with a mahram, and no man enters upon her unless a mahram is with her.” A man said: I want to go out with such an army, and my wife wants to make Hajj. He said: “Go out with her.”', '«لَا تُسَافِرِ الْمَرْأَةُ إِلَّا مَعَ ذِي مَحْرَمٍ، وَلَا يَدْخُلُ عَلَيْهَا رَجُلٌ إِلَّا وَمَعَهَا مَحْرَمٌ». فقال رجل: إني أريد أن أخرج في جيش كذا، وامرأتي تريد الحج. فقال: «اخْرُجْ مَعَهَا».', '« La femme ne voyage qu’avec un mahram, et aucun homme n’entre chez elle sans qu’un mahram soit avec elle. » Un homme dit : je veux partir avec telle armée, et ma femme veut faire le Hajj. Il dit : « Pars avec elle. »',
                    t('Bukhari 1862 (Ibn ʿAbbas)', 'البخاري ١٨٦٢ (ابن عباس)', 'Boukhari 1862 (Ibn ʿAbbas)')),
                { list: [
                    t('A mahram: husband, father, son, brother, uncle, nephew, or a milk or in-law mahram.', 'المحرم: الزوج، والأب، والابن، والأخ، والعم، والخال، وابن الأخ، أو محرم من الرضاع أو المصاهرة.', 'Un mahram : mari, père, fils, frère, oncle, neveu, ou un mahram de lait ou par alliance.'),
                    t('The Hanafis and Hanbalis require a mahram for the obligatory Hajj; the Malikis and Shafiʿis allow it in a safe group of trustworthy women. Saudi rules now let women come for Hajj and ʿUmra in organised groups without a mahram, but that is a visa rule, not a fatwa; ask a scholar for your case.', 'يشترط الحنفية والحنابلة المحرم لحج الفريضة، وأجازه المالكية والشافعية مع رفقة مأمونة من النساء الثقات. وتسمح الأنظمة السعودية اليوم للنساء بالقدوم للحج والعمرة في مجموعات منظمة بلا محرم، وهذا نظام تأشيرة لا فتوى، فاسألي عالمًا عن حالتك.', 'Les hanafites et les hanbalites exigent un mahram pour le Hajj obligatoire ; les malikites et les chafiʿites le permettent dans un groupe sûr de femmes de confiance. Les règles saoudiennes permettent aujourd’hui aux femmes de venir pour le Hajj et la ʿOumra en groupes organisés sans mahram, mais c’est une règle de visa, non une fatwa ; demandez à un savant pour votre cas.'),
                    t('A husband should not prevent his wife from the obligatory Hajj when she has the means and a mahram.', 'ولا ينبغي للزوج أن يمنع زوجته من حج الفريضة إذا استطاعت ووجد المحرم.', 'Le mari ne doit pas empêcher sa femme de faire le Hajj obligatoire si elle en a les moyens et un mahram.')
                ] }
            ]
        },
        {
            id: 'ihram', icon: 'checkroom', title: t('Ihram and clothing', 'الإحرام واللباس', 'L’ihram et les vêtements'),
            blocks: [
                H('“The woman in ihram does not wear the niqab, nor gloves.”', '«وَلَا تَنْتَقِبِ الْمَرْأَةُ الْمُحْرِمَةُ، وَلَا تَلْبَسِ الْقُفَّازَيْنِ».', '« La femme en ihram ne porte pas le niqab, ni de gants. »',
                    t('Bukhari 1838 (Ibn ʿUmar)', 'البخاري ١٨٣٨ (ابن عمر)', 'Boukhari 1838 (Ibn ʿOmar)')),
                { list: [
                    t('A woman wears her ordinary modest clothes, of any colour, not adorned or perfumed; no special white garment is required.', 'تلبس المرأة ثيابها الساترة المعتادة بأي لون، غير متزينة ولا متطيبة، ولا يلزمها لباس أبيض خاص.', 'La femme porte ses vêtements pudiques habituels, de toute couleur, sans parure ni parfum ; aucun vêtement blanc particulier n’est exigé.'),
                    t('She does not cover her face with a niqab, but may lower a cloth over it when men pass close, as the wives of the Prophet ﷺ did.', 'لا تنتقب، ولها أن تسدل على وجهها إذا مرّ بها الرجال قريبًا، كما فعلت أمهات المؤمنين.', 'Elle ne se couvre pas le visage d’un niqab, mais peut rabattre un tissu dessus quand des hommes passent près, comme les épouses du Prophète ﷺ.'),
                    t('Socks and shoes, a watch and glasses are fine. She raises her voice in the talbiya only enough to hear herself.', 'لها الجوارب والحذاء والساعة والنظارة، وتخفض صوتها بالتلبية بحيث تسمع نفسها.', 'Chaussettes et chaussures, montre et lunettes sont permises. Elle prononce la talbiya juste assez pour s’entendre.')
                ] }
            ]
        },
        {
            id: 'period', icon: 'water_drop', title: t('A period during the rites', 'الحيض في أثناء المناسك', 'Les règles pendant les rites'),
            blocks: [
                H('ʿAʾisha began her period on the way to Hajj and wept. He ﷺ said: “This is something Allah has written for the daughters of Adam. Do what the pilgrim does, except that you do not circle the House until you are pure.”', 'حاضت عائشة في طريقها إلى الحج فبكت، فقال ﷺ: «إِنَّ هَذَا أَمْرٌ كَتَبَهُ اللَّهُ عَلَى بَنَاتِ آدَمَ، فَاقْضِي مَا يَقْضِي الْحَاجُّ، غَيْرَ أَنْ لَا تَطُوفِي بِالْبَيْتِ حَتَّى تَطْهُرِي».', 'ʿAïcha eut ses règles en route vers le Hajj et pleura. Il ﷺ dit : « C’est une chose qu’Allah a prescrite aux filles d’Adam. Fais tout ce que fait le pèlerin, sauf tourner autour de la Maison jusqu’à ce que tu sois pure. »',
                    t('Bukhari 305', 'البخاري ٣٠٥', 'Boukhari 305')),
                { list: [
                    t('She enters ihram (ghusl is still recommended), stands at ʿArafa, stays at Muzdalifa and Mina, and throws the pebbles: all of it without purity.', 'تُحرم (ويُستحب لها الغسل)، وتقف بعرفة، وتبيت بمزدلفة ومنى، وترمي الجمار: كل ذلك بلا طهارة.', 'Elle entre en ihram (le ghousl reste recommandé), se tient à ʿArafa, passe la nuit à Mouzdalifa et Mina, et lance les cailloux : tout cela sans pureté.'),
                    t('Only the tawaf waits until she is pure; the saʿy follows the tawaf.', 'ولا يتأخر إلا الطواف حتى تطهر، والسعي يتبع الطواف.', 'Seul le tawaf attend qu’elle soit pure ; le saʿy suit le tawaf.'),
                    t('Some women take medicine to delay the period for the rites; it is allowed if a doctor says it is safe.', 'وتأخذ بعض النساء دواء لتأخير الحيض لأجل المناسك، وهو جائز إن أمن الطبيب ضرره.', 'Certaines femmes prennent un médicament pour retarder les règles pendant les rites ; c’est permis si un médecin le juge sans danger.')
                ] }
            ]
        },
        {
            id: 'tawaf', icon: 'autorenew', title: t('Tawaf al-ifada and the farewell', 'طواف الإفاضة والوداع', 'Le tawaf al-ifada et l’adieu'),
            blocks: [
                H('Safiyya began her period after the tawaf al-ifada. He ﷺ said: “Is she going to hold us back?” They said: she has already done the ifada. He said: “Then let her go.”', 'حاضت صفية بعد ما أفاضت، فقال ﷺ: «أَحَابِسَتُنَا هِيَ؟» قالوا: إنها قد أفاضت. قال: «فَلَا إِذًا».', 'Safiyya eut ses règles après le tawaf al-ifada. Il ﷺ dit : « Va-t-elle nous retenir ? » On dit : elle a déjà fait l’ifada. Il dit : « Alors non. »',
                    t('Bukhari 1757 (ʿAʾisha)', 'البخاري ١٧٥٧ (عائشة)', 'Boukhari 1757 (ʿAïcha)')),
                { list: [
                    t('The tawaf al-ifada is a pillar: she waits until she is pure to do it, even if the group must wait or she must come back.', 'طواف الإفاضة ركن: تنتظر حتى تطهر ثم تطوف، ولو انتظرتها الرفقة أو احتاجت إلى الرجوع.', 'Le tawaf al-ifada est un pilier : elle attend d’être pure pour le faire, même si le groupe doit attendre ou si elle doit revenir.'),
                    t('If she truly cannot stay or return, some scholars (Ibn Taymiyya among them) allow her to make the tawaf with protection, out of necessity; ask a scholar on the spot.', 'فإن عجزت حقًّا عن البقاء والرجوع أجاز بعض العلماء (منهم ابن تيمية) أن تطوف متحفّظة للضرورة، فاسألي عالمًا هناك.', 'Si elle ne peut vraiment ni rester ni revenir, certains savants (dont Ibn Taymiyya) lui permettent le tawaf avec protection, par nécessité ; demandez à un savant sur place.'),
                    t('The farewell tawaf is waived for a woman in her period or nifas.', 'ويسقط طواف الوداع عن الحائض والنفساء.', 'Le tawaf d’adieu est levé pour la femme en règles ou en nifas.')
                ] }
            ]
        },
        {
            id: 'crowds', icon: 'shield', title: t('The crowds and the hair', 'الزحام والتقصير', 'La foule et les cheveux'),
            blocks: [
                { list: [
                    t('Women may leave Muzdalifa after midnight to throw before the crowds, as the Prophet ﷺ allowed the weak (Bukhari 1679).', 'للنساء أن يدفعن من مزدلفة بعد منتصف الليل ليرمين قبل الزحام، كما أذن النبي ﷺ للضعفة (البخاري ١٦٧٩).', 'Les femmes peuvent quitter Mouzdalifa après minuit pour lancer avant la foule, comme le Prophète ﷺ l’a permis aux faibles (Boukhari 1679).'),
                    t('If the crowd is a danger, she may appoint someone to throw for her.', 'وإن كان الزحام خطرًا وكّلت من يرمي عنها.', 'Si la foule est un danger, elle peut charger quelqu’un de lancer pour elle.'),
                    t('In tawaf she keeps to the outer rings and does not push to touch the Black Stone; a gesture from afar is enough.', 'تطوف من بعيد ولا تزاحم الرجال لاستلام الحجر، وتكفيها الإشارة.', 'Au tawaf elle reste sur les cercles extérieurs et ne pousse pas pour toucher la Pierre noire ; un geste de loin suffit.'),
                    t('A woman does not shave: she cuts a fingertip’s length from the ends of her hair.', 'ولا تحلق المرأة، بل تقصّر من أطراف شعرها قدر أنملة.', 'La femme ne se rase pas : elle coupe la longueur d’un bout de doigt à l’extrémité de ses cheveux.')
                ] },
                { links: [
                    { href: '/al-hajj/', icon: 'mosque', label: t('Hajj', 'الحج', 'Le Hajj') },
                    { href: '/al-umra/', icon: 'mosque', label: t('ʿUmra', 'العمرة', 'La ʿOumra') },
                    { href: '/qaimat-al-hajj/', icon: 'checklist', label: t('Hajj checklist', 'قائمة الحج', 'Liste du Hajj') },
                    { href: '/daftar-al-hayd/', icon: 'event_note', label: t('Period log', 'دفتر الحيض', 'Carnet des règles') }] }
            ]
        }
    ]
};

makeGuideApp('hajjmara', DOC, { ar: 'حج المرأة وعمرتها', en: 'Hajj and ʿUmra for women', fr: 'Hajj et ʿOumra pour les femmes' }, { saveProgress });
