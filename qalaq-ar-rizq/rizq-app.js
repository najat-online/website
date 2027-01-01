import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Worry about provision (rizq): Allah is the Provider, provision is written, take the means, spend with
// measure, and the means the Revelation names — taqwa, prayer, trust, istighfar, family ties, hajj and
// umrah. Hadith wording checked in /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const DOC = {
    lead: t('Prices rise, salaries are cut, and many worry about tomorrow. A reminder for the heart, from the Quran and the Sunnah.',
        'ترتفع الأسعار وتُمسّ الرواتب، فيقلق كثير من الناس على الغد. تذكرة للقلب من القرآن والسنة.',
        'Les prix montent, les salaires baissent, et beaucoup s’inquiètent du lendemain. Un rappel pour le cœur, du Coran et de la Sunna.'),
    sections: [
        {
            id: 'provider', icon: 'verified', title: t('Allah is the Provider', 'الله هو الرزاق', 'Allah est Celui qui pourvoit'),
            blocks: [
                { p: t('Part of believing in Allah is to know that He alone creates, provides, owns and runs every affair. No creature is forgotten.',
                    'من توحيد الله أن تعتقد أنه الخالق الرزاق المالك المدبّر للأمر، لا تُنسى عنده دابة.',
                    'Croire en Allah, c’est savoir que Lui seul crée, pourvoit, possède et dirige toute chose. Aucune créature n’est oubliée.') },
                { verse: [11, 6] },
                { tip: t('So disobeying Allah for the sake of a livelihood weakens this belief — the very belief that even the idolaters of Quraysh held.',
                    'لذا فالمعصية من أجل الرزق نقصٌ في توحيد الربوبية الذي كان يُقرّ به كفار قريش.',
                    'Désobéir à Allah pour gagner sa vie affaiblit donc cette croyance — celle-là même que reconnaissaient les idolâtres de Quraysh.') }
            ]
        },
        {
            id: 'qayyum', icon: 'self_improvement', title: t('He is the Ever-Living, the Sustainer', 'هو الحيّ القيّوم', 'Il est le Vivant, Celui qui subsiste'),
            blocks: [
                { p: t('So what are you worried about? Why worry about your provision, and why worry about tomorrow? Allah is the Ever-Living, the Sustainer, glorified and exalted is He.',
                    'فممّ أنت قلق؟ لماذا تقلق على رزقك؟ ولماذا تقلق على غدك؟ والله حيٌّ قيّوم، سبحانه وتعالى.',
                    'De quoi vous inquiétez-vous donc ? Pourquoi vous inquiéter pour votre subsistance, et pour demain ? Allah est le Vivant, Celui qui subsiste par Lui-même, gloire à Lui, l’Exalté.') },
                { verse: [3, 2] },
                { p: t('Why fear so-and-so? He is the One who sustains you, and He sustains that person too. So why worry about him, why fear him, and why put your hope in him? He is the Ever-Living, the Sustainer.',
                    'لماذا تخاف من فلان وفلان؟ هو سبحانه القائم عليك، والقائم على فلان أيضًا. فلماذا تقلق منه وتخاف منه؟ ولماذا ترجو فلانًا وفلانًا؟ هو الحيّ القيّوم.',
                    'Pourquoi craindre untel ? C’est Lui qui vous fait subsister, et Il fait subsister cette personne aussi. Pourquoi donc vous inquiéter de lui, le craindre, et placer votre espoir en lui ? Il est le Vivant, Celui qui subsiste.') },
                { tip: t('From a short video by طمأنينة (@qurann_vibe).', 'من مقطع قصير لصفحة «طمأنينة» (@qurann_vibe).', 'D’après une courte vidéo de طمأنينة (@qurann_vibe).'), icon: 'play_arrow' }
            ]
        },
        {
            id: 'written', icon: 'edit_note', title: t('Your provision is already written', 'رزقك مكتوب', 'Votre subsistance est déjà écrite'),
            blocks: [
                { p: t('Your provision and your term were written while you were in your mother’s womb, and you will not die before you have received all of it.',
                    'كُتب رزقك وأجلك وأنت في بطن أمك، ولن تموت حتى تستوفي رزقك.',
                    'Votre subsistance et votre terme ont été écrits quand vous étiez dans le ventre de votre mère, et vous ne mourrez pas avant de l’avoir reçue entière.') },
                { hadith: { text: t('“…then he is commanded to write four things: his deeds, his provision, his term, and whether he will be wretched or happy. Then the soul is breathed into him.”',
                    '«…فَيُؤْمَرُ بِأَرْبَعِ كَلِمَاتٍ، وَيُقَالُ لَهُ اكْتُبْ عَمَلَهُ وَرِزْقَهُ وَأَجَلَهُ وَشَقِيٌّ أَوْ سَعِيدٌ، ثُمَّ يُنْفَخُ فِيهِ الرُّوحُ».',
                    '« …puis il lui est ordonné d’écrire quatre choses : ses œuvres, sa subsistance, son terme, et s’il sera malheureux ou heureux. Puis l’âme lui est insufflée. »'),
                    ref: t('Bukhari 3208', 'البخاري ٣٢٠٨', 'Boukhari 3208') } },
                { hadith: { text: t('“O people, fear Allah and be gentle in seeking, for no soul will die until it has received all its provision, even if it comes slowly. So fear Allah and be gentle in seeking: take what is lawful and leave what is unlawful.”',
                    '«أَيُّهَا النَّاسُ اتَّقُوا اللَّهَ وَأَجْمِلُوا فِي الطَّلَبِ فَإِنَّ نَفْسًا لَنْ تَمُوتَ حَتَّى تَسْتَوْفِيَ رِزْقَهَا وَإِنْ أَبْطَأَ عَنْهَا، فَاتَّقُوا اللَّهَ وَأَجْمِلُوا فِي الطَّلَبِ، خُذُوا مَا حَلَّ وَدَعُوا مَا حَرُمَ».',
                    '« Ô gens, craignez Allah et cherchez avec mesure, car aucune âme ne mourra avant d’avoir reçu toute sa subsistance, même si elle tarde. Craignez donc Allah et cherchez avec mesure : prenez ce qui est licite et laissez ce qui est illicite. »'),
                    ref: t('Ibn Majah 2144', 'ابن ماجه ٢١٤٤', 'Ibn Maja 2144') } },
                { tip: t('The greatest lesson freelance work teaches: the matter is not in your hands. There are people more skilled and better than you — yet the provision came to you.',
                    'أهم درس هتتعلمه من العمل الحر: إن ليس لك من الأمر شيء. فيه أشطر منك وأفضل منك، ولكن الرزق جالك إنت.',
                    'La plus grande leçon du travail en freelance : l’affaire n’est pas entre tes mains. Il y a plus habiles et meilleurs que toi — et pourtant la subsistance est venue à toi.'), icon: 'work' }
            ]
        },
        {
            id: 'heaven', icon: 'cloud', title: t('Your provision is in the heaven', 'وفي السماء رزقكم', 'Votre subsistance est dans le ciel'),
            blocks: [
                { verse: [51, 22, 23] },
                { p: t('Your provision is kept with Allah and written in your name. It may be waiting in a place you do not know yet, and it will reach you in its time: no one else can take it, and your Lord does not forget you.',
                    'رزقك محفوظ عند الله ومكتوب باسمك، وقد يكون موجودًا في مكانٍ لا تعرفه بعد، وسيبلغك في وقته؛ لا يأخذه غيرك، وربك لا ينساك.',
                    'Votre subsistance est gardée auprès d’Allah et écrite à votre nom. Elle attend peut-être en un lieu que vous ne connaissez pas encore, et elle vous parviendra en son temps : nul autre ne la prendra, et votre Seigneur ne vous oublie pas.') },
                { verse: [19, 64] },
                { tip: t('From a short video by خواطر أحمد زيدان.', 'من مقطع قصير لصفحة «خواطر أحمد زيدان».', 'D’après une courte vidéo de خواطر أحمد زيدان.'), icon: 'play_arrow' }
            ]
        },
        {
            id: 'means', icon: 'work', title: t('Take the means', 'خذ بالأسباب', 'Prenez les moyens'),
            blocks: [
                { list: [
                    t('Do your work well and master your trade.', 'أتقن عملك ومهنتك.', 'Faites bien votre travail et maîtrisez votre métier.'),
                    t('Keep learning and improving yourself.', 'طوّر نفسك وتعلّم.', 'Continuez d’apprendre et de vous améliorer.'),
                    t('Be of good character with those you work with.', 'أحسن خُلقك مع من تعمل معهم.', 'Ayez un bon caractère avec ceux qui travaillent avec vous.')] },
                { p: t('In spending, keep to the middle way the Quran describes:', 'وفي الإنفاق التزم الوسط الذي أمر به القرآن:', 'Dans la dépense, tenez-vous au juste milieu que décrit le Coran :') },
                { verse: [17, 29] }
            ]
        },
        {
            id: 'sins', icon: 'balance', title: t('Sins and blessing', 'المعاصي والبركة', 'Les péchés et la bénédiction'),
            blocks: [
                { p: t('Disobedience is a cause of losing provision, and obedience a cause of blessing in it. Allah said of the town whose provision came from everywhere:',
                    'المعاصي سببٌ للحرمان من الرزق، والطاعة سببٌ للبركة فيه وزيادة الخير. قال تعالى عن القرية التي كان يأتيها رزقها من كل مكان:',
                    'La désobéissance fait perdre la subsistance, et l’obéissance y met la bénédiction. Allah a dit de la cité dont la subsistance venait de partout :') },
                { verse: [16, 112] },
                { verse: [7, 96] }
            ]
        },
        {
            id: 'crisis', icon: 'trending_down', title: t('When wealth is shaken', 'إذا اهتزّت الأموال', 'Quand les biens vacillent'),
            blocks: [
                { p: t('Advice for those hit by a financial crisis, from «الأزمة المالية» by Muhammad Salih al-Munajjid, written after the 2008 crash.', 'نصائح لمن أصابته أزمة مالية، من كتاب «الأزمة المالية» للشيخ محمد صالح المنجد، كُتب بعد أزمة ٢٠٠٨.', 'Conseils pour ceux qu’une crise financière a frappés, d’après « La crise financière » de Muhammad Salih al-Munajjid, écrit après le krach de 2008.') },
                { steps: [
                    { title: t('Say what the afflicted say', 'قل ما يقوله المصاب', 'Dites ce que disent les éprouvés'), text: t('“To Allah we belong and to Him we return. O Allah, reward me in my affliction and replace it for me with something better” — Allah then replaces it with better (Muslim 918). These words shelter the heart from the dark thoughts Satan brings.', '«إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا» إلا أخلف الله له خيراً منها (مسلم ٩١٨). فكلمات الاسترجاع ملجأ للمصاب من وساوس الشيطان.', '« Nous sommes à Allah et vers Lui nous retournons. Ô Allah, récompense-moi dans mon épreuve et remplace-la par mieux » — Allah la remplace alors par mieux (Mouslim 918). Ces mots abritent le cœur des pensées sombres de Satan.') },
                    { title: t('Count what you still have', 'تذكّر ما بقي لك', 'Comptez ce qui vous reste'), text: t('“Whoever wakes up safe in his home, healthy in his body, with his food for the day, it is as if the whole world were gathered for him” (al-Tirmidhi 2346). Losing half of a fortune still leaves half; health, faith and family are greater wealth.', '«مَنْ أَصْبَحَ مِنْكُمْ آمِنًا فِي سِرْبِهِ، مُعَافًى فِي جَسَدِهِ، عِنْدَهُ قُوتُ يَوْمِهِ، فَكَأَنَّمَا حِيزَتْ لَهُ الدُّنْيَا» (الترمذي ٢٣٤٦). ومن ذهب نصف ماله فقد بقي له نصفه، والصحة والدين والأهل أعظم الثروات.', '« Celui d’entre vous qui se réveille en sécurité chez lui, en bonne santé, avec sa nourriture du jour, c’est comme si le monde entier lui était réuni » (at-Tirmidhi 2346). Perdre la moitié d’une fortune en laisse la moitié ; la santé, la foi et la famille sont de plus grandes richesses.') },
                    { title: t('Look at those below you', 'انظر إلى من هو أسفل منك', 'Regardez ceux qui ont moins'), text: t('“Look at those below you and not at those above you: it is more fitting so that you do not belittle Allah’s favour on you” (Muslim 2963). Comparing ourselves with others is what pushes us to buy beyond our means: the new car model, the new furniture.', '«انْظُرُوا إِلَى مَنْ أَسْفَلَ مِنْكُمْ، وَلَا تَنْظُرُوا إِلَى مَنْ هُوَ فَوْقَكُمْ، فَهُوَ أَجْدَرُ أَنْ لَا تَزْدَرُوا نِعْمَةَ اللَّهِ» (مسلم ٢٩٦٣). ومقارنة النفس بالغير أكبر ما يدفع إلى التطلع فوق الحال: موديل السنة في السيارات والأثاث.', '« Regardez ceux qui sont en dessous de vous et non ceux qui sont au-dessus : c’est plus digne pour ne pas mépriser le bienfait d’Allah sur vous » (Mouslim 2963). Se comparer aux autres est ce qui pousse à acheter au-delà de ses moyens : le nouveau modèle de voiture, les nouveaux meubles.') },
                    { title: t('Be content with enough', 'اقنع بالكفاف', 'Contentez-vous du suffisant'), text: t('“He has succeeded who became Muslim, was given enough, and was made content by Allah with what He gave him” (Muslim 1054). Of all your wealth, only what you ate, wore or gave in charity is truly yours (Muslim 2958); real richness is the richness of the soul (Bukhari 6446).', '«قَدْ أَفْلَحَ مَنْ أَسْلَمَ، وَرُزِقَ كَفَافًا، وَقَنَّعَهُ اللَّهُ بِمَا آتَاهُ» (مسلم ١٠٥٤). وليس لك من مالك إلا ما أكلت فأفنيت أو لبست فأبليت أو تصدقت فأمضيت (مسلم ٢٩٥٨)، و«لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ» (البخاري ٦٤٤٦).', '« A réussi celui qui est devenu musulman, a reçu le suffisant et qu’Allah a rendu satisfait de ce qu’Il lui a donné » (Mouslim 1054). De tous vos biens, seul ce que vous avez mangé, porté ou donné en aumône est vraiment à vous (Mouslim 2958) ; la vraie richesse est celle de l’âme (Boukhari 6446).') },
                    { title: t('Keep a strong heart', 'قوة القلب', 'Gardez un cœur fort'), text: t('Panic in a crisis is a second disaster, like the crowd that crushes more people than the fire. Patience is at the first blow (Muslim 926). Picture the worst outcome and settle your heart on it, then work to lighten what can be lightened: worry fades with acceptance and useful effort.', 'الذعر عند المصيبة مصيبة أخرى، كالحريق البسيط في الزحام يكون أكثر الموت فيه بالدهس. و«الصَّبْرُ عِنْدَ الصَّدْمَةِ الْأُولَى» (مسلم ٩٢٦). فقدّر أسوأ الاحتمالات ووطّن نفسك عليها، ثم اسعَ في تخفيف ما يمكن، فبالتوطين والسعي تزول الهموم.', 'La panique dans une crise est un second malheur, comme la foule qui écrase plus de monde que le feu. La patience, c’est au premier choc (Mouslim 926). Envisagez le pire et apaisez votre cœur dessus, puis œuvrez à alléger ce qui peut l’être : le souci s’efface avec l’acceptation et l’effort utile.') },
                    { title: t('Spend with moderation, and avoid debt', 'الاقتصاد في النفقة واجتناب الدين', 'Dépensez avec mesure, et évitez la dette'), text: t('“Moderation in spending is half of living,” said one of the salaf; ʿUmar said: “Get used to some roughness, for comfort does not last.” Most of those who lost everything had borrowed from banks to invest in shares; the Prophet ﷺ sought refuge from “the burden of debt and being overpowered by men” together (Bukhari 6369). If you cannot afford to buy a house, think long before a debt of 20 or 25 years: renting within your means may be wiser.', 'قال بعض السلف: «الاقتصاد في النفقة نصف المعيشة»، وقال عمر: «اخشوشنوا فإن النعمة لا تدوم». وأكثر من فقدوا ثرواتهم وقعوا في فخ البنوك التي تقرض المستثمر في الأسهم. وقد قرن ﷺ في استعاذته بين «ضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ» (البخاري ٦٣٦٩). ومن عجز عن تملك بيت فليفكر كثيراً قبل دين طويل لعشرين أو خمس وعشرين سنة، فقد يكون الإيجار بقدر حاله أقرب.', '« La mesure dans la dépense est la moitié de la vie », dit un pieux prédécesseur ; ʿOumar dit : « Habituez-vous à la rudesse, car le confort ne dure pas. » La plupart de ceux qui ont tout perdu avaient emprunté aux banques pour investir en bourse ; le Prophète ﷺ cherchait refuge contre « le poids de la dette et la domination des hommes » ensemble (Boukhari 6369). Si vous ne pouvez acheter une maison, réfléchissez longuement avant une dette de 20 ou 25 ans : louer selon vos moyens peut être plus sage.') },
                    { title: t('Learn the lesson: riba ends in little', 'العبرة: الربا إلى قلّة', 'La leçon : le riba finit en peu'), text: t('“No one consumes much riba but his affair ends in little” (Ibn Majah 2279); crises come from sins and injustice as well as material causes (42:30). Remember the owners of the garden who swore to harvest it at dawn and keep the poor away — and found it burnt (68:17–33). Repentance lifts affliction and brings down provision (71:10–12).', '«مَا أَحَدٌ أَكْثَرَ مِنَ الرِّبَا إِلَّا كَانَ عَاقِبَةُ أَمْرِهِ إِلَى قِلَّةٍ» (ابن ماجه ٢٢٧٩)، وللمصائب أسباب شرعية مع الأسباب المادية (الشورى: ٣٠). وتذكّر أصحاب الجنة الذين أقسموا ليصرمنّها مصبحين ويمنعوا المساكين فأصبحت كالصريم (القلم: ١٧–٣٣). وبالتوبة يُرفع البلاء ويتنزل الرزق (نوح: ١٠–١٢).', '« Nul ne pratique beaucoup le riba sans que son affaire ne finisse en peu » (Ibn Maja 2279) ; les crises viennent des péchés et de l’injustice autant que des causes matérielles (42:30). Rappelez-vous les propriétaires du jardin qui jurèrent de le récolter à l’aube en écartant les pauvres — et le trouvèrent brûlé (68:17–33). Le repentir lève l’épreuve et fait descendre la subsistance (71:10–12).') }
                ] },
                { links: [{ href: '/khatar-ar-riba/', icon: 'money_off', label: t('The danger of riba', 'خطر الربا', 'Le danger du riba') }] }
            ]
        },
        {
            id: 'today', icon: 'today', title: t('Losing your job: live today', 'فقدت عملك؟ عِش يومك', 'Perdre son travail : vivre aujourd’hui'),
            blocks: [
                { p: t('A man told a driver that his whole team would be laid off at the end of the year. The driver asked: “Why worry? You are a Muslim. If you have no loans and a small reserve, you are fine. Those who carry loans for a house, a car and holidays have reason to panic. We should be calm: live today, and leave a good trace.”', 'أخبر رجلٌ سائقاً أن فريقه كله سيُسرَّح من العمل آخر السنة، فقال له السائق: «لماذا القلق؟ أنت مسلم، فإن لم تكن عليك ديون وعندك مدخرات قليلة فأنت بخير. إنما يحق القلق لمن عليه قروض للبيت والسيارة والإجازات. أما نحن فلنهدأ: عِش يومك، واترك أثراً طيباً».', 'Un homme raconta à un chauffeur que toute son équipe serait licenciée en fin d’année. Le chauffeur lui demanda : « Pourquoi t’inquiéter ? Tu es musulman. Si tu n’as pas de crédits et une petite réserve, tout va bien. Ceux qui portent des crédits pour la maison, la voiture et les vacances ont de quoi paniquer. Nous, restons calmes : vis aujourd’hui, et laisse une belle trace. »') },
                { list: [
                    t('Your provision was written before your job: “If you relied on Allah as He should be relied on, He would provide for you as He provides for the birds” (al-Tirmidhi 2344). A job is one of its doors, not its source.', 'رزقك كُتب قبل عملك: «لَوْ أَنَّكُمْ تَوَكَّلُونَ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُمْ كَمَا يَرْزُقُ الطَّيْرَ» (الترمذي ٢٣٤٤). والوظيفة باب من أبوابه، لا مصدره.', 'Votre subsistance a été écrite avant votre emploi : « Si vous vous en remettiez à Allah comme il se doit, Il vous nourrirait comme Il nourrit les oiseaux » (at-Tirmidhi 2344). Un emploi en est une porte, pas la source.'),
                    t('Debt is what makes a layoff frightening: the Prophet ﷺ sought refuge from “the burden of debt” (Bukhari 6369). Living without loans, below your means, with a little set aside, is a freedom.', 'الدَّين هو ما يجعل التسريح مخيفاً، وقد استعاذ ﷺ من «ضَلَعِ الدَّيْنِ» (البخاري ٦٣٦٩). والعيش بلا قروض، دون الطاقة، مع شيء من الادخار، حرية.', 'C’est la dette qui rend un licenciement effrayant : le Prophète ﷺ cherchait refuge contre « le poids de la dette » (Boukhari 6369). Vivre sans crédits, en deçà de ses moyens, avec un peu de côté, est une liberté.'),
                    t('Live today: “When you reach the evening, do not wait for the morning; when you reach the morning, do not wait for the evening” (Ibn ʿUmar, Bukhari 6416). Do today’s work well, and leave tomorrow to Allah.', 'عِش يومك: «إِذَا أَمْسَيْتَ فَلَا تَنْتَظِرِ الصَّبَاحَ، وَإِذَا أَصْبَحْتَ فَلَا تَنْتَظِرِ الْمَسَاءَ» (ابن عمر، البخاري ٦٤١٦). أتقن عمل اليوم، ودع الغد لله.', 'Vivez aujourd’hui : « Quand tu es au soir, n’attends pas le matin ; quand tu es au matin, n’attends pas le soir » (Ibn ʿOumar, Boukhari 6416). Faites bien le travail du jour, et laissez demain à Allah.'),
                    t('Then take the means without regret: “Strive for what benefits you, seek Allah’s help and do not give up; and if something befalls you, do not say ‘if only I had done…’, but say ‘Allah decreed, and what He wills He does’” (Muslim 2664). Leave a good trace where you are, until your last day there.', 'ثم خذ بالأسباب بلا تحسّر: «احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ، وَإِنْ أَصَابَكَ شَيْءٌ فَلَا تَقُلْ: لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا، وَلَكِنْ قُلْ: قَدَرُ اللَّهِ، وَمَا شَاءَ فَعَلَ» (مسلم ٢٦٦٤). واترك أثراً طيباً حيث أنت، حتى آخر يوم لك فيه.', 'Puis prenez les moyens sans regret : « Recherche ce qui t’est utile, demande l’aide d’Allah et ne baisse pas les bras ; et si quelque chose t’atteint, ne dis pas “si j’avais fait…”, mais dis “Allah l’a décrété, et Il fait ce qu’Il veut” » (Mouslim 2664). Laissez une belle trace là où vous êtes, jusqu’à votre dernier jour.')
                ] }
            ]
        },
        {
            id: 'habits', icon: 'block', title: t('Six habits that take the blessing away', 'ست عادات تذهب ببركة الرزق', 'Six habitudes qui ôtent la bénédiction'),
            blocks: [
                { list: [
                    t('Complaining and belittling what you have, when gratitude brings increase (14:7). “Look at those below you and not at those above you: it is more fitting that you do not belittle Allah’s favour upon you” (Muslim 2963).', 'التسخّط وازدراء ما عندك، والشكر سبب الزيادة (إبراهيم: ٧). قال ﷺ: «انْظُرُوا إِلَى مَنْ أَسْفَلَ مِنْكُمْ، وَلَا تَنْظُرُوا إِلَى مَنْ هُوَ فَوْقَكُمْ، فَهُوَ أَجْدَرُ أَنْ لَا تَزْدَرُوا نِعْمَةَ اللَّهِ» (مسلم ٢٩٦٣).', 'Se plaindre et mépriser ce qu’on a, alors que la gratitude amène l’accroissement (14:7). « Regardez ceux qui sont au-dessous de vous, et non ceux qui sont au-dessus : ainsi vous ne mépriserez pas le bienfait d’Allah » (Mouslim 2963).'),
                    t('Sleeping through Fajr and the early hours. He ﷺ prayed: “O Allah, bless my community in its early mornings” (Abu Dawud 2606).', 'النوم عن الفجر وأول النهار، وقد دعا ﷺ: «اللَّهُمَّ بَارِكْ لِأُمَّتِي فِي بُكُورِهَا» (أبو داود ٢٦٠٦).', 'Dormir pendant le Fajr et les premières heures. Il ﷺ a invoqué : « Ô Allah, bénis ma communauté dans ses matinées » (Abou Daoud 2606).'),
                    t('Cutting off relatives, when keeping the ties widens provision (Bukhari 5986).', 'قطيعة الرحم، وصلتها تبسط الرزق (البخاري ٥٩٨٦).', 'Rompre avec ses proches, alors que garder les liens élargit la subsistance (Boukhari 5986).'),
                    t('Stinginess, above all toward your own household. Every morning two angels come down; one says: “O Allah, give the one who spends something in return”, and the other: “O Allah, give the one who withholds loss” (Bukhari 1442). “It is enough sin for a man to neglect those he provides for” (Abu Dawud 1692).', 'البخل، وأشدّه على أهل بيتك. ينزل كل صباح ملكان يقول أحدهما: «اللَّهُمَّ أَعْطِ مُنْفِقًا خَلَفًا»، ويقول الآخر: «اللَّهُمَّ أَعْطِ مُمْسِكًا تَلَفًا» (البخاري ١٤٤٢). و«كَفَى بِالْمَرْءِ إِثْمًا أَنْ يُضَيِّعَ مَنْ يَقُوتُ» (أبو داود ١٦٩٢).', 'L’avarice, surtout envers sa propre maison. Chaque matin deux anges descendent ; l’un dit : « Ô Allah, donne une compensation à celui qui dépense », et l’autre : « Ô Allah, donne la perte à celui qui retient » (Boukhari 1442). « Il suffit comme péché à l’homme de négliger ceux qu’il nourrit » (Abou Daoud 1692).'),
                    t('Persisting in sin without repenting, when seeking forgiveness opens what sin has closed (71:10-12). “A man may be deprived of provision by a sin he commits” (Ibn Majah 4022; graded hasan by al-Albani, weak by others).', 'الإصرار على الذنب بلا توبة، والاستغفار يفتح ما أغلقه الذنب (نوح: ١٠-١٢). قال ﷺ: «وَإِنَّ الرَّجُلَ لَيُحْرَمُ الرِّزْقَ بِالذَّنْبِ يُصِيبُهُ» (ابن ماجه ٤٠٢٢، حسّنه الألباني وضعّفه غيره).', 'Persister dans le péché sans se repentir, alors que demander pardon ouvre ce que le péché a fermé (71:10-12). « L’homme peut être privé de subsistance à cause d’un péché qu’il commet » (Ibn Maja 4022 ; jugé bon par al-Albani, faible par d’autres).'),
                    t('Unlawful gain: riba, whose blessing Allah wipes out (2:276), cheating, and the oath in selling, which “moves the goods and wipes out the blessing” (Bukhari 2087).', 'الكسب الحرام: الربا الذي يمحقه الله (البقرة: ٢٧٦)، والغش، والحلف في البيع: «الْحَلِفُ مُنَفِّقَةٌ لِلسِّلْعَةِ، مُمْحِقَةٌ لِلْبَرَكَةِ» (البخاري ٢٠٨٧).', 'Le gain illicite : le riba, dont Allah efface la bénédiction (2:276), la tromperie, et le serment dans la vente, qui « écoule la marchandise et efface la bénédiction » (Boukhari 2087).')
                ] },
                { tip: t('The list of six is a teaching order, not a hadith. The saying “sleeping in the morning prevents provision” is not authentically established from the Prophet ﷺ. And poverty is no proof of sin: Allah tries whom He wills, with little and with plenty (89:15-17).',
                    'عدّها ستًّا ترتيب للتعليم وليس حديثًا. وحديث «نوم الصبحة يمنع الرزق» لا يثبت عن النبي ﷺ. وليس الفقر دليلًا على الذنب: فالله يبتلي بالقلة والكثرة من يشاء (الفجر: ١٥-١٧).',
                    'Compter six est un ordre pédagogique, non un hadith. La parole « dormir le matin empêche la subsistance » n’est pas établie du Prophète ﷺ. Et la pauvreté ne prouve pas le péché : Allah éprouve qui Il veut, par le peu comme par l’abondance (89:15-17).'), icon: 'info' },
                { links: [{ href: '/silat-ar-rahim/', icon: 'diversity_3', label: t('Family ties', 'صلة الرحم', 'Les liens de parenté') }, { href: '/khatar-ar-riba/', icon: 'block', label: t('The danger of riba', 'خطر الربا', 'Le danger du riba') }, { href: '/at-tawba/', icon: 'refresh', label: t('Repentance', 'التوبة', 'Le repentir') }] }
            ]
        },
        {
            id: 'lessons', icon: 'checklist', title: t('What hardship teaches', 'دروس من ضيق الحال', 'Ce qu’enseigne la gêne'),
            blocks: [
                { list: [
                    t('Provision is not only what you earn but what remains and is blessed: money without blessing or care leaves faster than it came.', 'ليس الرزق ما تكسب فقط، بل ما يبقى ويُبارك فيه: فالمال بلا بركة ولا تدبير يخرج أسرع مما دخل.', 'La subsistance n’est pas seulement ce que vous gagnez, mais ce qui reste et est béni : l’argent sans bénédiction ni soin part plus vite qu’il n’est venu.'),
                    t('Not every crisis comes from a low income; a bad decision can tighten a wide provision. Before a large purchase or a loan, consult (3:159), pray istikhara, and keep between waste and stinginess (25:67).', 'ليست كل أزمة من قلة الدخل، فقد يضيّق سوء القرار رزقًا واسعًا. فقبل شراء كبير أو دين: شاور (آل عمران: ١٥٩)، واستخر، والزم الوسط بين الإسراف والتقتير (الفرقان: ٦٧).', 'Toute crise ne vient pas d’un faible revenu ; une mauvaise décision peut resserrer une large subsistance. Avant un gros achat ou une dette, consultez (3:159), priez l’istikhara, et restez entre le gaspillage et l’avarice (25:67).'),
                    t('Debt teaches simplicity: much of what seemed necessary was not.', 'الدَّين يعلّم البساطة: فكثير مما ظننته ضروريًا لم يكن كذلك.', 'La dette enseigne la simplicité : beaucoup de ce qui semblait nécessaire ne l’était pas.'),
                    t('A loss may wake you before a greater one: put your affairs in order anew.', 'قد توقظك خسارة قبل خسارة أكبر: فرتّب أمورك من جديد.', 'Une perte peut vous réveiller avant une plus grande : remettez vos affaires en ordre.'),
                    t('Gratitude does not cancel ambition: thank Allah for what you have, for He increases the grateful (14:7), and strive for better.', 'الشكر لا يناقض الطموح: اشكر الله على ما عندك، فهو يزيد الشاكرين (إبراهيم: ٧)، واسعَ إلى الأفضل.', 'La gratitude n’annule pas l’ambition : remerciez Allah pour ce que vous avez, car Il accorde davantage aux reconnaissants (14:7), et visez mieux.')
                ] },
                { links: [{ href: '/salat-al-istikhara/', icon: 'explore', label: t('The istikhara prayer', 'صلاة الاستخارة', 'La prière d’istikhara') }, { href: '/ad-dayn/', icon: 'edit_note', label: t('Debt', 'الدَّين', 'La dette') }] }
            ]
        },
        {
            id: 'causes', icon: 'spa', title: t('The means the Revelation names', 'أسباب شرعية للرزق', 'Les moyens que nomme la Révélation'),
            blocks: [
                { p: t('Provision is not only the job and the trade. Allah and His Messenger ﷺ named other causes; hold on to them.',
                    'الرزق ليس قاصراً على الأسباب المادية من الحرفة والوظيفة، بل هناك أسباب شرعية علينا الحرص عليها، منها:',
                    'La subsistance ne dépend pas seulement du métier et de l’emploi. Allah et Son Messager ﷺ ont nommé d’autres causes ; tenez-vous-y.') },
                { p: t('Taqwa — being mindful of Allah:', 'التقوى:', 'La taqwa — la crainte pieuse d’Allah :') },
                { verse: [65, 2, 3] },
                { p: t('Establishing the prayer:', 'إقامة الصلاة:', 'Accomplir la prière :') },
                { verse: [20, 132] },
                { p: t('Trusting Allah:', 'التوكل على الله:', 'Placer sa confiance en Allah :') },
                { hadith: { text: t('“If you relied on Allah as He should be relied upon, He would provide for you as He provides for the birds: they go out hungry in the morning and come back full in the evening.”',
                    '«لَوْ أَنَّكُمْ كُنْتُمْ تَوَكَّلُونَ عَلَى اللَّهِ حَقَّ تَوَكُّلِهِ لَرُزِقْتُمْ كَمَا تُرْزَقُ الطَّيْرُ تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا».',
                    '« Si vous placiez votre confiance en Allah comme il se doit, Il pourvoirait à vos besoins comme Il pourvoit aux oiseaux : ils partent le ventre vide le matin et reviennent rassasiés le soir. »'),
                    ref: t('Tirmidhi 2344 (hasan sahih)', 'الترمذي ٢٣٤٤ (حسن صحيح)', 'at-Tirmidhi 2344 (hasan sahih)') } },
                { tip: t('The birds go out: trust does not mean sitting at home. It is taking the means with a heart that relies on Allah.',
                    'الطير تغدو وتروح: فالتوكل ليس قعوداً، بل أخذٌ بالأسباب وقلبٌ معلّق بالله.',
                    'Les oiseaux sortent : la confiance n’est pas rester assis. C’est prendre les moyens avec un cœur qui s’en remet à Allah.') },
                { p: t('Seeking forgiveness:', 'الاستغفار:', 'Demander pardon :') },
                { verse: [71, 10, 12] },
                { p: t('Keeping family ties:', 'صلة الرحم:', 'Garder les liens de parenté :') },
                { hadith: { text: t('“Whoever would like his provision to be made wide and his life to be lengthened, let him keep his ties of kinship.”',
                    '«مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ».',
                    '« Celui qui aimerait que sa subsistance soit élargie et sa vie prolongée, qu’il entretienne ses liens de parenté. »'),
                    ref: t('Bukhari 5986', 'البخاري ٥٩٨٦', 'Boukhari 5986') } },
                { p: t('Following hajj with umrah:', 'المتابعة بين الحج والعمرة:', 'Enchaîner le hajj et la ʿumra :') },
                { hadith: { text: t('“Follow the hajj with the umrah, for they remove poverty and sins as the bellows removes the impurities of iron, gold and silver.”',
                    '«تَابِعُوا بَيْنَ الْحَجِّ وَالْعُمْرَةِ فَإِنَّهُمَا يَنْفِيَانِ الْفَقْرَ وَالذُّنُوبَ كَمَا يَنْفِي الْكِيرُ خَبَثَ الْحَدِيدِ وَالذَّهَبِ وَالْفِضَّةِ».',
                    '« Enchaînez le hajj et la ʿumra, car ils chassent la pauvreté et les péchés comme le soufflet chasse les scories du fer, de l’or et de l’argent. »'),
                    ref: t('Tirmidhi 810; Nasa’i 2631', 'الترمذي ٨١٠؛ النسائي ٢٦٣١', 'Tirmidhi 810 ; Nasa’i 2631') } },
                { links: [{ href: '/hina-yathqul-al-hamm/', icon: 'spa', label: t('When it is too heavy', 'حين يثقل الهم', 'Quand c’est trop lourd') }, 
                    { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') },
                    { href: '/al-misbaha/', icon: 'adjust', label: t('Istighfar with the tasbih', 'الاستغفار بالمسبحة', 'L’istighfar avec le tasbih') },
                    { href: '/al-hajj/', icon: 'landscape', label: t('Hajj & Umrah', 'الحج والعمرة', 'Hajj et ʿUmra') }] }
            ]
        },
        {
            id: 'hajar', icon: 'water', title: t('Hope, and a good opinion of Allah', 'التفاؤل وحسن الظن بالله', 'L’espoir et la bonne opinion d’Allah'),
            blocks: [
                { p: t('Look at Hajar, peace be upon her. Ibrahim left her and her baby in a barren valley with a bag of dates and a skin of water. She asked him: to whom are you leaving us? He did not answer. Then she asked:',
                    'ولكم في هاجر عليها السلام أسوة حسنة: تركها إبراهيم ورضيعها في وادٍ موحش، ليس معها إلا جرابٌ فيه تمر وسقاءٌ فيه ماء. سألته: إلى من تتركنا؟ فلم يُجبها، فقالت:',
                    'Voyez Hajar, que la paix soit sur elle. Ibrahim la laissa avec son nourrisson dans une vallée aride, avec un sac de dattes et une outre d’eau. Elle lui demanda : à qui nous laisses-tu ? Il ne répondit pas. Elle demanda alors :') },
                { hadith: { text: t('“Is it Allah who commanded you to do this?” He said: “Yes.” She said: “Then He will not let us be lost.”',
                    '«آللَّهُ الَّذِي أَمَرَكَ بِهَذَا؟ قَالَ: نَعَمْ. قَالَتْ: إِذًا لاَ يُضَيِّعُنَا».',
                    '« Est-ce Allah qui t’a ordonné cela ? » Il dit : « Oui. » Elle dit : « Alors Il ne nous laissera pas nous perdre. »'),
                    ref: t('Bukhari 3364', 'البخاري ٣٣٦٤', 'Boukhari 3364') } },
                { p: t('Allah’s provision came quickly, from the spring of Zamzam, and her steps between Safa and Marwa became a rite of hajj and umrah.',
                    'فجاءها رزق الله سريعاً من نبع زمزم، وصارت خطواتها بين الصفا والمروة شعيرةً في الحج والعمرة.',
                    'La subsistance d’Allah vint vite, de la source de Zamzam, et ses pas entre Safa et Marwa devinrent un rite du hajj et de la ʿumra.') }
            ]
        },
        {
            id: 'children', icon: 'family_restroom', title: t('Your children’s future', 'مستقبل الأولاد', 'L’avenir de vos enfants'),
            blocks: [
                { p: t('One of the greatest worries is the future of our children. The Quran shows the way:', 'من أعظم أسباب القلق تأمين مستقبل الأولاد، وقد دلّ القرآن على الطريق:', 'L’un des plus grands soucis est l’avenir de nos enfants. Le Coran montre le chemin :') },
                { verse: [4, 9] },
                { p: t('The way to secure them is taqwa, good deeds and upright words: Allah then takes care of your children — their protection, upbringing and provision. He protects the righteous, in themselves and in their offspring.',
                    'فطريق تأمين مستقبلهم تقوى الله وحسن العمل وسداد القول، فيتكفّل الله لك بأولادك صيانةً ورعايةً ورزقاً وحفظاً، والله يتولى الصالحين في أنفسهم وذرياتهم.',
                    'Le chemin pour les protéger est la taqwa, les bonnes œuvres et la parole juste : Allah prend alors soin de vos enfants — leur protection, leur éducation et leur subsistance. Il protège les vertueux, en eux-mêmes et dans leur descendance.') },
                { tip: t('O Allah, send Your peace and blessings on our master Muhammad, his family and his Companions.', 'اللهم صلِّ وسلم وبارك على سيدنا محمد وعلى آله وصحبه وسلم تسليماً كثيراً.', 'Ô Allah, prie sur notre maître Muhammad, sa famille et ses Compagnons, et accorde-leur la paix.'), icon: 'favorite' }
            ]
        }
    ]
};

makeGuideApp('rizq', DOC, { ar: 'قلق الرزق', en: 'Worry about provision', fr: 'L’inquiétude pour la subsistance' }, { saveProgress });
