import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Guarding the tongue: speaking good or staying silent, backbiting, tale-carrying, lying, and the
// expiation of a gathering. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The tongue is small and light, and nothing weighs more on the scale, for good or for bad. Speak good, or stay silent.',
        'اللسان صغير خفيف، ولا شيء أثقل منه في الميزان خيرًا أو شرًّا. فقل خيرًا أو اصمت.',
        'La langue est petite et légère, et rien ne pèse plus lourd dans la balance, en bien ou en mal. Dites du bien, ou taisez-vous.'),
    sections: [
        {
            id: 'good', icon: 'record_voice_over', title: t('Good, or silence', 'خيرًا أو صمتًا', 'Le bien, ou le silence'),
            blocks: [
                { verse: [50, 18] },
                H('“Whoever believes in Allah and the Last Day, let him speak good or stay silent.”',
                    '«مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ».',
                    '« Que celui qui croit en Allah et au Jour dernier dise du bien ou se taise. »',
                    t('Bukhari 6018 (Abu Hurayra)', 'البخاري ٦٠١٨ (أبو هريرة)', 'Boukhari 6018 (Abou Hourayra)')),
                H('“Whoever guarantees me what is between his jaws and what is between his legs, I guarantee him Paradise.”',
                    '«مَنْ يَضْمَنْ لِي مَا بَيْنَ لَحْيَيْهِ وَمَا بَيْنَ رِجْلَيْهِ أَضْمَنْ لَهُ الْجَنَّةَ».',
                    '« Celui qui me garantit ce qui est entre ses mâchoires et ce qui est entre ses jambes, je lui garantis le Paradis. »',
                    t('Bukhari 6474 (Sahl ibn Saʿd)', 'البخاري ٦٤٧٤ (سهل بن سعد)', 'Boukhari 6474 (Sahl ibn Saʿd)')),
                H('Muʿadh asked: “Will we be taken to account for what we say?” He ﷺ said: “May your mother lose you, Muʿadh! Are people thrown on their faces into the Fire for anything but the harvest of their tongues?”',
                    'قال معاذ: «وَإِنَّا لَمُؤَاخَذُونَ بِمَا نَتَكَلَّمُ بِهِ؟» فقال ﷺ: «ثَكِلَتْكَ أُمُّكَ يَا مُعَاذُ، وَهَلْ يَكُبُّ النَّاسَ فِي النَّارِ عَلَى وُجُوهِهِمْ إِلَّا حَصَائِدُ أَلْسِنَتِهِمْ».',
                    'Mouʿadh demanda : « Serons-nous jugés pour ce que nous disons ? » Il ﷺ dit : « Que ta mère te perde, Mouʿadh ! Les gens sont-ils jetés face contre terre dans le Feu pour autre chose que la récolte de leurs langues ? »',
                    t('al-Tirmidhi 2616 (Muʿadh ibn Jabal)', 'الترمذي ٢٦١٦ (معاذ بن جبل)', 'at-Tirmidhi 2616 (Mouʿadh ibn Jabal)'))
            ]
        },
        {
            id: 'ghiba', icon: 'voice_over_off', title: t('Backbiting', 'الغيبة', 'La médisance'),
            blocks: [
                { verse: [49, 12] },
                H('“Do you know what backbiting is?” They said: “Allah and His Messenger know best.” He said: “Your mentioning your brother with what he dislikes.” It was said: “And if what I say is in him?” He said: “If it is in him, you have backbitten him; and if it is not, you have slandered him.”',
                    '«أَتَدْرُونَ مَا الْغِيبَةُ؟» قَالُوا: اللَّهُ وَرَسُولُهُ أَعْلَمُ، قَالَ: «ذِكْرُكَ أَخَاكَ بِمَا يَكْرَهُ». قِيلَ: أَفَرَأَيْتَ إِنْ كَانَ فِي أَخِي مَا أَقُولُ؟ قَالَ: «إِنْ كَانَ فِيهِ مَا تَقُولُ فَقَدِ اغْتَبْتَهُ، وَإِنْ لَمْ يَكُنْ فِيهِ فَقَدْ بَهَتَّهُ».',
                    '« Savez-vous ce qu’est la médisance ? » Ils dirent : « Allah et Son Messager savent mieux. » Il dit : « C’est mentionner ton frère par ce qu’il déteste. » On dit : « Et si ce que je dis est vrai ? » Il dit : « Si c’est vrai, tu as médit de lui ; et si ce n’est pas vrai, tu l’as calomnié. »',
                    t('Muslim 2589 (Abu Hurayra)', 'مسلم ٢٥٨٩ (أبو هريرة)', 'Mouslim 2589 (Abou Hourayra)')),
                { list: [
                    t('It is backbiting even when it is true, and even by a gesture, an imitation or “you know who I mean”.', 'هي غيبة ولو كان صدقًا، ولو بإشارة أو محاكاة أو «تعرف من أقصد».', 'C’est de la médisance même si c’est vrai, même par un geste, une imitation ou un « tu vois de qui je parle ».'),
                    t('Listening and agreeing shares in it: defend your brother, change the subject, or leave.', 'السامع المقرّ شريك: دافع عن أخيك، أو غيّر الحديث، أو قم.', 'Écouter et approuver, c’est y participer : défendez votre frère, changez de sujet, ou partez.'),
                    t('The scholars allowed mentioning a fault only for a need: a complaint of injustice to who can stop it, asking for a fatwa, warning someone about a partner in marriage or business, and someone open about his sin.', 'أجاز العلماء ذكر العيب لحاجة فقط: التظلم لمن يرفع الظلم، والاستفتاء، والتحذير عند المشورة في زواج أو شراكة، والمجاهر بفسقه.', 'Les savants n’ont permis de mentionner un défaut que par nécessité : se plaindre d’une injustice à qui peut la faire cesser, demander une fatwa, avertir lors d’un conseil pour un mariage ou une association, et celui qui affiche son péché.')
                ] }
            ]
        },
        {
            id: 'namima', icon: 'forum', title: t('Tale-carrying and lying', 'النميمة والكذب', 'Colporter et mentir'),
            blocks: [
                H('“The tale-carrier will not enter Paradise.”',
                    '«لَا يَدْخُلُ الْجَنَّةَ قَتَّاتٌ».',
                    '« Le colporteur n’entrera pas au Paradis. »',
                    t('Bukhari 6056 (Hudhayfa)', 'البخاري ٦٠٥٦ (حذيفة)', 'Boukhari 6056 (Houdhayfa)')),
                { list: [
                    t('Tale-carrying is passing words from one person to another to spoil things between them. Whoever brings you tales will carry yours.', 'النميمة نقل الكلام بين الناس للإفساد بينهم. ومن نمّ إليك نمّ عليك.', 'Colporter, c’est rapporter des paroles d’une personne à l’autre pour les brouiller. Qui vous rapporte des paroles rapportera les vôtres.'),
                    t('Lying, even as a joke, even to children, even “a small one”. Making peace between people is the one place the Sunnah allowed gentle words that are not exact.', 'الكذب ولو مزاحًا، ولو على الأطفال، ولو «كذبة صغيرة». وأُذن في الإصلاح بين الناس بكلام لين غير دقيق.', 'Le mensonge, même pour rire, même aux enfants, même « un petit ». Réconcilier les gens est le seul cas où la Sunna a permis des paroles douces qui ne sont pas exactes.'),
                    t('Mockery, nicknames and spreading what you have not checked: “It is enough of a lie for a man to repeat everything he hears.”', 'السخرية والألقاب ونشر ما لم تتثبت منه: «كَفَى بِالْمَرْءِ كَذِبًا أَنْ يُحَدِّثَ بِكُلِّ مَا سَمِعَ».', 'La moquerie, les surnoms, et répandre sans vérifier : « Il suffit comme mensonge à un homme de répéter tout ce qu’il entend. »')
                ] }
            ]
        },
        {
            id: 'repair', icon: 'build', title: t('Repairing it', 'الإصلاح', 'Réparer'),
            blocks: [
                { steps: [
                    { title: t('Repent', 'التوبة', 'Se repentir'), text: t('Stop, regret, and resolve not to return.', 'أقلع، واندم، واعزم ألا تعود.', 'Cessez, regrettez, et résolvez de ne pas recommencer.') },
                    { title: t('Undo the harm', 'ارفع الضرر', 'Réparer le tort'), text: t('Praise him in the gatherings where you spoke ill of him, and pray for him. Ask his pardon if it will not cause a greater harm.', 'اذكره بخير في المجالس التي اغتبته فيها، وادعُ له. واستحلّه إن لم يترتب على ذلك ضرر أكبر.', 'Dites du bien de lui là où vous en avez dit du mal, et priez pour lui. Demandez-lui pardon si cela ne cause pas un plus grand tort.') },
                    { title: t('Close every gathering', 'كفارة المجلس', 'Clore chaque assemblée'), text: t('«سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ»: what happened in it is forgiven (al-Tirmidhi 3433).', '«سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ»: غُفر له ما كان في مجلسه (الترمذي ٣٤٣٣).', '«سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ» : ce qui s’y est passé est pardonné (at-Tirmidhi 3433).') }
                ] },
                { check: { id: 'lisan.today', items: [
                    { text: t('Today I did not speak of anyone who was absent', 'لم أذكر غائبًا اليوم', 'Aujourd’hui je n’ai parlé d’aucun absent'), tag: 'practical' },
                    { text: t('I defended someone, or changed the subject', 'دافعت عن أحد أو غيّرت الحديث', 'J’ai défendu quelqu’un, ou changé de sujet'), tag: 'practical' },
                    { text: t('I checked before forwarding a message', 'تثبّتُّ قبل أن أنشر رسالة', 'J’ai vérifié avant de transférer un message'), tag: 'practical' },
                    { text: t('I closed my gatherings with the expiation', 'ختمت مجالسي بالكفارة', 'J’ai clos mes assemblées par l’expiation'), tag: 'sunnah' }
                ] } },
                { links: [{ href: '/adab-al-majmuat/', icon: 'chat', label: t('Group chats', 'آداب المجموعات', 'Les groupes de discussion') }, { href: '/al-amana-wal-ahd/', icon: 'verified_user', label: t('Trust and promises', 'الأمانة والوفاء', 'Confiance et promesses') }, 
                    { href: '/al-akhlaq-wal-adat-al-hasana/', icon: 'self_improvement', label: t('Good character', 'حسن الخلق', 'Le bon caractère') },
                    { href: '/tahdiat-al-ghadab/', icon: 'air', label: t('Calm your anger', 'الغضب', 'Calmer sa colère') }
                ] }
            ]
        }
    ]
};

makeGuideApp('lisan', DOC, { ar: 'حفظ اللسان', en: 'Guarding the tongue', fr: 'Garder sa langue' }, { saveProgress });
