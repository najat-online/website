import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Breaking an addiction (smoking, vaping, pornography, gambling, alcohol and drugs): hope first (39:53), the
// ruling briefly, practical steps, a plan checklist, relapse without despair, and when to seek professional help.
// Hadith numbers checked in /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('If you are reading this, part of you already wants to stop. That wish is from Allah. An addiction is a heavy chain, but chains are broken one link at a time, and the door of repentance is open until the last breath.',
        'إن كنت تقرأ هذا فجزء منك يريد التوقف، وهذه الرغبة من الله. الإدمان قيد ثقيل، لكن القيود تُكسر حلقة حلقة، وباب التوبة مفتوح إلى آخر نفَس.',
        'Si vous lisez ceci, une part de vous veut déjà arrêter. Ce désir vient d’Allah. Une addiction est une lourde chaîne, mais les chaînes se brisent maillon par maillon, et la porte du repentir reste ouverte jusqu’au dernier souffle.'),
    sections: [
        {
            id: 'hope', icon: 'wb_sunny', title: t('Hope first', 'الرجاء أولًا', 'L’espoir d’abord'),
            blocks: [
                { verse: [39, 53] },
                H('“Every son of Adam sins, and the best of those who sin are those who repent.”', '«كُلُّ ابْنِ آدَمَ خَطَّاءٌ، وَخَيْرُ الْخَطَّائِينَ التَّوَّابُونَ».', '« Tout fils d’Adam pèche, et les meilleurs des pécheurs sont ceux qui se repentent. »',
                    t('Tirmidhi 2499 (Anas)', 'الترمذي ٢٤٩٩ (أنس)', 'Tirmidhi 2499 (Anas)')),
                H('“By Allah, I seek Allah’s forgiveness and repent to Him more than seventy times a day.”', '«وَاللَّهِ إِنِّي لَأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً».', '« Par Allah, je demande pardon à Allah et me repens à Lui plus de soixante-dix fois par jour. »',
                    t('Bukhari 6307 (Abu Hurayra)', 'البخاري ٦٣٠٧ (أبو هريرة)', 'Boukhari 6307 (Abou Hourayra)')),
                { p: t('Shaytan says: you have failed so often, you are a hypocrite, stop praying. That is his lie. Keep praying and keep repenting: the prayer is what will pull you out.',
                    'يقول الشيطان: فشلت كثيرًا، أنت منافق، اترك الصلاة. وهذه كذبته. واصل الصلاة والتوبة، فالصلاة هي التي ستنتشلك.',
                    'Le Chaytan dit : tu as échoué si souvent, tu es un hypocrite, arrête de prier. C’est son mensonge. Continuez à prier et à vous repentir : c’est la prière qui vous sortira de là.') }
            ]
        },
        {
            id: 'ruling', icon: 'rule', title: t('The ruling, briefly', 'الحكم باختصار', 'Le statut, en bref'),
            blocks: [
                { list: [
                    t('Alcohol and drugs: “every intoxicant is khamr, and every intoxicant is forbidden” (Muslim 2003).', 'الخمر والمخدرات: «كُلُّ مُسْكِرٍ خَمْرٌ، وَكُلُّ مُسْكِرٍ حَرَامٌ» (مسلم ٢٠٠٣).', 'L’alcool et la drogue : « tout enivrant est khamr, et tout enivrant est interdit » (Mouslim 2003).'),
                    t('Gambling and betting, including online casinos and betting apps: “wine, gambling … are filth from the work of Shaytan, so avoid it” (5:90).', 'القمار والرهان، ومنه الكازينوهات وتطبيقات المراهنة: ﴿إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ … رِجْسٌ مِنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ﴾ (المائدة ٩٠).', 'Les jeux d’argent et paris, y compris casinos en ligne et applis de paris : « le vin, les jeux de hasard … sont une souillure, œuvre du Chaytan ; écartez-vous-en » (5:90).'),
                    t('Pornography: the gaze (24:30), the private parts (23:5–7), and what it does to the heart and the marriage.', 'الإباحية: غض البصر (النور ٣٠)، وحفظ الفرج (المؤمنون ٥–٧)، وما تفعله بالقلب والزواج.', 'La pornographie : le regard (24:30), les parties intimes (23:5–7), et ce qu’elle fait au cœur et au couple.'),
                    t('Smoking and vaping: most contemporary scholars forbid them for the harm (2:195) and the waste of money.', 'التدخين والسجائر الإلكترونية: حرّمها أكثر المعاصرين للضرر (البقرة ١٩٥) وتبذير المال.', 'Le tabac et la vapoteuse : la plupart des savants contemporains les interdisent pour le tort (2:195) et le gaspillage d’argent.')
                ] }
            ]
        },
        {
            id: 'steps', icon: 'stairs', title: t('Steps that help', 'خطوات تعين', 'Des étapes qui aident'),
            blocks: [
                { steps: [
                    { title: t('Decide and make a day', 'اعزم وحدّد يومًا', 'Décidez et fixez un jour'), text: t('Choose a quit day, tell Allah in duʿa, and tell one trusted person.', 'اختر يومًا للتوقف، وأخبر الله في دعائك، وأخبر شخصًا واحدًا تثق به.', 'Choisissez un jour d’arrêt, dites-le à Allah dans vos invocations, et à une personne de confiance.') },
                    { title: t('Close the doors', 'أغلق الأبواب', 'Fermez les portes'), text: t('Delete the apps, block the sites, remove the supply, change the route home, avoid the friends who pull you back.', 'احذف التطبيقات، واحجب المواقع، وأبعد المادة، وغيّر طريقك، وابتعد عن الرفقة التي تجرّك.', 'Supprimez les applis, bloquez les sites, éloignez la source, changez de trajet, évitez les amis qui vous ramènent en arrière.') },
                    { title: t('Know your triggers', 'اعرف المثيرات', 'Connaissez vos déclencheurs'), text: t('Hungry, angry, lonely, tired, bored, alone with the phone at night: plan what you will do in each.', 'الجوع والغضب والوحدة والتعب والفراغ والخلوة بالهاتف ليلًا: خطّط لما تفعله في كلٍّ منها.', 'Faim, colère, solitude, fatigue, ennui, seul avec le téléphone la nuit : prévoyez quoi faire dans chaque cas.') },
                    { title: t('Fill the gap', 'املأ الفراغ', 'Comblez le vide'), text: t('Sport, a walk, a call, wudu and two rakʿas, a page of Quran: the urge passes in minutes if you move.', 'رياضة، أو مشي، أو اتصال، أو وضوء وركعتان، أو صفحة من القرآن، فالرغبة تمرّ في دقائق إن تحركت.', 'Sport, marche, un appel, des ablutions et deux rakʿas, une page de Coran : l’envie passe en quelques minutes si vous bougez.') },
                    { title: t('Fast', 'صم', 'Jeûnez'), text: t('“Whoever cannot, let him fast, for it is a shield for him” (Bukhari 5066).', '«وَمَنْ لَمْ يَسْتَطِعْ فَعَلَيْهِ بِالصَّوْمِ فَإِنَّهُ لَهُ وِجَاءٌ» (البخاري ٥٠٦٦).', '« Celui qui ne peut pas, qu’il jeûne, car c’est pour lui une protection » (Boukhari 5066).') },
                    { title: t('Count the days', 'عدّ الأيام', 'Comptez les jours'), text: t('A small daily win is worth more than a big promise.', 'النصر اليومي الصغير أنفع من الوعد الكبير.', 'Une petite victoire quotidienne vaut plus qu’une grande promesse.') }
                ] },
                { check: { id: 'idman.plan', items: [
                    { text: t('I have chosen my quit day', 'اخترت يوم التوقف', 'J’ai choisi mon jour d’arrêt') },
                    { text: t('I have told one person I trust', 'أخبرت شخصًا أثق به', 'Je l’ai dit à une personne de confiance') },
                    { text: t('Apps deleted, sites blocked, supply removed', 'حذفت التطبيقات وحجبت المواقع وأبعدت المادة', 'Applis supprimées, sites bloqués, source éloignée') },
                    { text: t('I know my three biggest triggers', 'أعرف أكبر ثلاثة مثيرات', 'Je connais mes trois plus grands déclencheurs') },
                    { text: t('I have a plan for the urge: move, call, wudu', 'لي خطة عند الرغبة: أتحرك، أتصل، أتوضأ', 'J’ai un plan face à l’envie : bouger, appeler, ablutions') },
                    { text: t('I pray every prayer, even after a fall', 'أصلي كل صلاة ولو بعد السقوط', 'Je fais chaque prière, même après une chute') }
                ] } }
            ]
        },
        {
            id: 'relapse', icon: 'replay', title: t('If you fall', 'إن سقطت', 'Si vous rechutez'),
            blocks: [
                H('“By the One in whose hand is my soul, if you did not sin, Allah would take you away and bring a people who sin, then seek Allah’s forgiveness, and He would forgive them.”', '«وَالَّذِي نَفْسِي بِيَدِهِ لَوْ لَمْ تُذْنِبُوا لَذَهَبَ اللَّهُ بِكُمْ، وَلَجَاءَ بِقَوْمٍ يُذْنِبُونَ فَيَسْتَغْفِرُونَ اللَّهَ فَيَغْفِرُ لَهُمْ».', '« Par Celui qui tient mon âme dans Sa main, si vous ne péchiez pas, Allah vous ferait disparaître et amènerait des gens qui pèchent, puis demandent pardon à Allah, et Il leur pardonnerait. »',
                    t('Muslim 2749 (Abu Hurayra)', 'مسلم ٢٧٤٩ (أبو هريرة)', 'Mouslim 2749 (Abou Hourayra)')),
                { list: [
                    t('A fall is not the end of the road: most people who quit fall several times before they stop for good.', 'السقوط ليس نهاية الطريق، فأكثر من يتوقف يسقط مرات قبل أن يقلع نهائيًّا.', 'Une chute n’est pas la fin du chemin : la plupart de ceux qui arrêtent rechutent plusieurs fois avant d’arrêter pour de bon.'),
                    t('Repent at once, make wudu, pray, and ask what triggered it. Then close that door.', 'تب فورًا، وتوضأ وصلِّ، واسأل نفسك ما الذي أثارك، ثم أغلق ذلك الباب.', 'Repentez-vous tout de suite, faites vos ablutions, priez, et demandez-vous ce qui a déclenché la chute. Puis fermez cette porte.'),
                    t('Do not expose your sin to people; Allah has covered you. Tell only the one helping you.', 'لا تفضح ذنبك أمام الناس وقد سترك الله، ولا تخبر إلا من يعينك.', 'N’exposez pas votre péché aux gens ; Allah vous a couvert. Ne le dites qu’à celui qui vous aide.'),
                    t('Follow a bad deed with a good one: it wipes it out (11:114).', 'أتبع السيئة الحسنة تمحها (هود ١١٤).', 'Faites suivre une mauvaise action d’une bonne : elle l’efface (11:114).')
                ] }
            ]
        },
        {
            id: 'help', icon: 'support', title: t('Getting help', 'طلب المساعدة', 'Se faire aider'),
            blocks: [
                H('“Allah has not sent down a disease without sending down a cure for it.”', '«مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً».', '« Allah n’a fait descendre aucune maladie sans faire descendre pour elle un remède. »',
                    t('Bukhari 5678 (Abu Hurayra)', 'البخاري ٥٦٧٨ (أبو هريرة)', 'Boukhari 5678 (Abou Hourayra)')),
                { list: [
                    t('Seeking treatment is part of trusting Allah, not a lack of it.', 'طلب العلاج من التوكل لا ينافيه.', 'Se soigner fait partie de la confiance en Allah, ce n’est pas un manque de confiance.'),
                    t('Alcohol, drugs and some medicines can be dangerous to stop suddenly: see a doctor first.', 'التوقف المفاجئ عن الكحول والمخدرات وبعض الأدوية قد يكون خطرًا، فراجع طبيبًا أولًا.', 'Arrêter brutalement l’alcool, la drogue ou certains médicaments peut être dangereux : voyez d’abord un médecin.'),
                    t('Doctors, quit-smoking services, addiction clinics and support groups exist in most countries, many free and confidential.', 'الأطباء وخدمات الإقلاع عن التدخين وعيادات الإدمان ومجموعات الدعم موجودة في أكثر البلدان، وكثير منها مجاني وسري.', 'Médecins, services d’aide à l’arrêt du tabac, centres d’addictologie et groupes de soutien existent dans la plupart des pays, souvent gratuits et confidentiels.'),
                    t('Gambling debts: talk to a debt adviser and block gambling payments with your bank.', 'ديون القمار: كلّم مستشار ديون، واطلب من بنكك حجب مدفوعات المراهنة.', 'Dettes de jeu : parlez à un conseiller en surendettement et faites bloquer les paiements de jeux par votre banque.')
                ] },
                { links: [
                    { href: '/at-tawba/', icon: 'replay', label: t('Repentance', 'التوبة', 'Le repentir') },
                    { href: '/ghadd-al-basar/', icon: 'visibility_off', label: t('Lowering the gaze', 'غض البصر', 'Baisser le regard') },
                    { href: '/ash-shashat/', icon: 'smartphone', label: t('Screens and social media', 'الشاشات ووسائل التواصل', 'Écrans et réseaux sociaux') },
                    { href: '/hina-yathqul-al-hamm/', icon: 'spa', label: t('When it is too heavy', 'حين يثقل الهم', 'Quand c’est trop lourd') }] }
            ]
        }
    ]
};

makeGuideApp('idman', DOC, { ar: 'التخلص من الإدمان', en: 'Breaking an addiction', fr: 'Se libérer d’une addiction' }, { saveProgress });
