import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Love of the Prophet ﷺ: that it is part of faith, why we love him, the signs of a true love (following him, the
// salawat, loving his family and Companions, defending him), and what it is not. Hadith numbers checked in
// /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Loving the Messenger of Allah ﷺ is not a feeling added to faith: it is part of faith. It is proven by following him, and it brings us to his company.',
        'محبة رسول الله ﷺ ليست شعورًا زائدًا على الإيمان، بل هي من الإيمان. يصدّقها الاتباع، وتبلغ بصاحبها صحبته.',
        'Aimer le Messager d’Allah ﷺ n’est pas un sentiment ajouté à la foi : c’est une part de la foi. On la prouve en le suivant, et elle mène à sa compagnie.'),
    sections: [
        {
            id: 'faith', icon: 'favorite_border', title: t('Part of faith', 'من الإيمان', 'Une part de la foi'),
            blocks: [
                H('“None of you believes until I am dearer to him than his father, his child and all people.”',
                    '«لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ».',
                    '« Aucun de vous ne croit vraiment tant que je ne lui suis pas plus cher que son père, son enfant et tous les gens. »',
                    t('Bukhari 15 (Anas)', 'البخاري ١٥ (أنس)', 'Boukhari 15 (Anas)')),
                H('ʿUmar said: “O Messenger of Allah, you are dearer to me than everything except myself.” He ﷺ said: “No, by the One in whose hand is my soul, not until I am dearer to you than yourself.” ʿUmar said: “Now, by Allah, you are dearer to me than myself.” He said: “Now, O ʿUmar.”',
                    'قال عمر: يا رسول الله، لأنت أحب إليّ من كل شيء إلا من نفسي، فقال ﷺ: «لَا، وَالَّذِي نَفْسِي بِيَدِهِ، حَتَّى أَكُونَ أَحَبَّ إِلَيْكَ مِنْ نَفْسِكَ»، فقال عمر: فإنه الآن والله لأنت أحب إليّ من نفسي، فقال: «الْآنَ يَا عُمَرُ».',
                    'ʿOmar dit : « Ô Messager d’Allah, tu m’es plus cher que tout, sauf moi-même. » Il ﷺ dit : « Non, par Celui qui tient mon âme en Sa main, pas avant que je te sois plus cher que toi-même. » ʿOmar dit : « Maintenant, par Allah, tu m’es plus cher que moi-même. » Il dit : « Maintenant, ô ʿOmar. »',
                    t('Bukhari 6632 (ʿAbdullah ibn Hisham)', 'البخاري ٦٦٣٢ (عبد الله بن هشام)', 'Boukhari 6632 (ʿAbdallah ibn Hicham)')),
                { verse: [33, 6] }
            ]
        },
        {
            id: 'why', icon: 'volunteer_activism', title: t('Why we love him', 'لماذا نحبه', 'Pourquoi nous l’aimons'),
            blocks: [
                { list: [
                    t('Through him Allah guided us: every prayer we pray, every verse we know, came by him.', 'به هدانا الله: كل صلاة نصليها، وكل آية نعرفها، جاءتنا عن طريقه.', 'Par lui Allah nous a guidés : chaque prière que nous faisons, chaque verset que nous connaissons, nous est venu par lui.'),
                    t('His mercy and care for his Umma: “grievous to him is what you suffer, eager for your good” (9:128).', 'رحمته وحرصه على أمته: ﴿عَزِيزٌ عَلَيْهِ مَا عَنِتُّمْ حَرِيصٌ عَلَيْكُمْ﴾ (التوبة ١٢٨).', 'Sa miséricorde et son souci de sa communauté : « il lui est pénible que vous souffriez, il est soucieux de votre bien » (9:128).'),
                    t('He kept his special duʿa for us, as intercession on the Day of Resurrection (Bukhari 6304).', 'ادّخر دعوته المستجابة شفاعة لأمته يوم القيامة (البخاري ٦٣٠٤).', 'Il a gardé son invocation exaucée pour nous, en intercession au Jour de la Résurrection (Boukhari 6304).'),
                    t('His character: “you are of a great character” (68:4).', 'خُلُقه: ﴿وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ﴾ (القلم ٤).', 'Son caractère : « tu es certes d’un caractère éminent » (68:4).')
                ] },
                { links: [{ href: '/ash-shamail/', icon: 'face', label: t('The description of the Prophet ﷺ', 'شمائل النبي ﷺ', 'La description du Prophète ﷺ') }, { href: '/as-sira-an-nabawiyya/', icon: 'history', label: t('The Seerah', 'السيرة النبوية', 'La Sira') }] }
            ]
        },
        {
            id: 'signs', icon: 'checklist', title: t('The signs of a true love', 'علامات المحبة الصادقة', 'Les signes d’un amour vrai'),
            blocks: [
                { verse: [3, 31] },
                { steps: [
                    { title: t('Following him', 'اتباعه', 'Le suivre'), text: t('Obeying what he commanded, leaving what he forbade, and taking his Sunnah as the way: “whatever the Messenger gives you, take it” (59:7).', 'طاعته فيما أمر، واجتناب ما نهى، واتخاذ سنته منهجًا: ﴿وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ﴾ (الحشر ٧).', 'Obéir à ce qu’il a ordonné, délaisser ce qu’il a interdit, et prendre sa Sunna comme voie : « ce que le Messager vous donne, prenez-le » (59:7).') },
                    { title: t('Accepting his judgement', 'التسليم لحكمه', 'Accepter son jugement'), text: t('Without resentment in the heart: “they do not believe until they make you judge… then find no discomfort” (4:65).', 'دون حرج في الصدر: ﴿فَلَا وَرَبِّكَ لَا يُؤْمِنُونَ حَتَّىٰ يُحَكِّمُوكَ﴾ (النساء ٦٥).', 'Sans gêne dans le cœur : « ils ne croiront pas tant qu’ils ne t’auront pas pris pour juge… sans ressentir de gêne » (4:65).') },
                    { title: t('Many salawat', 'الإكثار من الصلاة عليه', 'Beaucoup de salawat'), text: t('“Whoever sends one prayer on me, Allah sends ten on him” (Muslim 408); on Friday, and whenever his name is mentioned.', '«مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا» (مسلم ٤٠٨)، ولا سيما يوم الجمعة وعند ذكره.', '« Celui qui prie une fois sur moi, Allah prie dix fois sur lui » (Mouslim 408) ; le vendredi, et chaque fois que son nom est mentionné.') },
                    { title: t('Learning his life', 'معرفة سيرته', 'Connaître sa vie'), text: t('One cannot love whom one does not know: read his Seerah, his description and his sayings.', 'لا يُحَبّ من لا يُعرف: فاقرأ سيرته وشمائله وأحاديثه.', 'On ne peut aimer celui qu’on ne connaît pas : lis sa Sira, sa description et ses paroles.') },
                    { title: t('Loving those he loved', 'محبة من أحب', 'Aimer ceux qu’il aimait'), text: t('His family, his wives the Mothers of the Believers, and his Companions.', 'آل بيته، وأزواجه أمهات المؤمنين، وأصحابه.', 'Sa famille, ses épouses les Mères des croyants, et ses Compagnons.') },
                    { title: t('Spreading and defending his message', 'نشر رسالته والذبّ عنها', 'Transmettre et défendre son message'), text: t('With knowledge and good character, not insults: the best answer to those who mock him is to live by his Sunnah.', 'بالعلم وحسن الخلق لا بالسباب: وخير رد على من يستهزئ به أن تحيا بسنته.', 'Par le savoir et le bon caractère, pas les insultes : la meilleure réponse à ceux qui se moquent de lui est de vivre selon sa Sunna.') }
                ] },
                H('“All my Umma will enter Paradise except whoever refuses.” — “Who would refuse, O Messenger of Allah?” — “Whoever obeys me enters Paradise, and whoever disobeys me has refused.”',
                    '«كُلُّ أُمَّتِي يَدْخُلُونَ الْجَنَّةَ إِلَّا مَنْ أَبَى»، قالوا: يا رسول الله، ومن يأبى؟ قال: «مَنْ أَطَاعَنِي دَخَلَ الْجَنَّةَ، وَمَنْ عَصَانِي فَقَدْ أَبَى».',
                    '« Toute ma communauté entrera au Paradis, sauf celui qui refuse. » — « Qui refuserait, ô Messager d’Allah ? » — « Celui qui m’obéit entre au Paradis, et celui qui me désobéit a refusé. »',
                    t('Bukhari 7280 (Abu Hurayra)', 'البخاري ٧٢٨٠ (أبو هريرة)', 'Boukhari 7280 (Abou Hourayra)'))
            ]
        },
        {
            id: 'not', icon: 'block', title: t('What love is not', 'ما ليس من المحبة', 'Ce que l’amour n’est pas'),
            blocks: [
                { list: [
                    t('Raising him above his rank: he ﷺ said “do not overpraise me as the Christians overpraised the son of Maryam; I am only a servant, so say: the servant of Allah and His Messenger” (Bukhari 3445).', 'الغلو فيه: قال ﷺ: «لَا تُطْرُونِي كَمَا أَطْرَتِ النَّصَارَى ابْنَ مَرْيَمَ، فَإِنَّمَا أَنَا عَبْدُهُ، فَقُولُوا: عَبْدُ اللَّهِ وَرَسُولُهُ» (البخاري ٣٤٤٥).', 'L’élever au-dessus de son rang : il ﷺ a dit « ne m’exaltez pas comme les chrétiens ont exalté le fils de Maryam ; je ne suis qu’un serviteur, dites donc : le serviteur d’Allah et Son Messager » (Boukhari 3445).'),
                    t('Calling on him instead of Allah: duʿa is asked of Allah alone, and we ask Allah to grant us his intercession.', 'دعاؤه من دون الله: فالدعاء لله وحده، ونسأل الله أن يشفّعه فينا.', 'L’invoquer à la place d’Allah : l’invocation se fait à Allah seul, et nous demandons à Allah de nous accorder son intercession.'),
                    t('Words without deeds: a love that leaves his prayer and his Sunnah is a claim, not a love.', 'قول بلا عمل: فمحبة تترك صلاته وسنته دعوى لا محبة.', 'Des paroles sans actes : un amour qui délaisse sa prière et sa Sunna est une prétention, pas un amour.')
                ] }
            ]
        },
        {
            id: 'with', icon: 'diversity_3', title: t('With the one you love', 'مع من أحببت', 'Avec celui que tu aimes'),
            blocks: [
                H('A man asked: “When is the Hour?” He ﷺ said: “What have you prepared for it?” He said: “Nothing, except that I love Allah and His Messenger.” He said: “You will be with those you love.” Anas said: we were never happier with anything than with these words.',
                    'سأل رجل: متى الساعة؟ قال ﷺ: «وَمَاذَا أَعْدَدْتَ لَهَا؟» قال: لا شيء، إلا أني أحب الله ورسوله، فقال: «أَنْتَ مَعَ مَنْ أَحْبَبْتَ». قال أنس: فما فرحنا بشيء فرحَنا بقوله هذا.',
                    'Un homme demanda : « Quand est l’Heure ? » Il ﷺ dit : « Qu’as-tu préparé pour elle ? » Il dit : « Rien, sinon que j’aime Allah et Son Messager. » Il dit : « Tu seras avec ceux que tu aimes. » Anas dit : rien ne nous a autant réjouis que ces paroles.',
                    t('Bukhari 3688 (Anas)', 'البخاري ٣٦٨٨ (أنس)', 'Boukhari 3688 (Anas)')),
                { links: [{ href: '/salli-ala-an-nabi/', icon: 'favorite', label: t('Salli ʿala an-Nabi ﷺ', 'صلِّ على النبي ﷺ', 'Salli ʿala an-Nabi ﷺ') }, { href: '/as-sunna-wal-bida/', icon: 'route', label: t('Following the Sunnah', 'اتباع السنة', 'Suivre la Sunna') }] }
            ]
        }
    ]
};

makeGuideApp('hubb', DOC, { ar: 'محبة النبي ﷺ', en: 'Love of the Prophet ﷺ', fr: 'L’amour du Prophète ﷺ' }, { saveProgress });
