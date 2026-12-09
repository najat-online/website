import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The sutra of the one praying: what it is, its size, where it goes, passing in front and the imam's
// sutra. Inspired by sutraprayer.com (سترة المصلي). Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Something upright placed in front of you when you pray: a wall, a pillar, a chair, a bag. It keeps your gaze and your heart in the prayer, and keeps people from passing between you and your qibla.',
        'شيء قائم تضعه أمامك إذا صليت: جدار أو سارية أو كرسي أو حقيبة. تحفظ بصرك وقلبك في الصلاة، وتمنع المرور بينك وبين قبلتك.',
        'Un objet dressé devant vous quand vous priez : un mur, un pilier, une chaise, un sac. Il garde votre regard et votre cœur dans la prière, et empêche de passer entre vous et votre qibla.'),
    sections: [
        {
            id: 'what', icon: 'crop_portrait', title: t('What it is', 'ما السترة', 'Ce qu’est la soutra'),
            blocks: [
                H('“When one of you prays, let him pray toward a sutra and come close to it.”',
                    '«إِذَا صَلَّى أَحَدُكُمْ فَلْيُصَلِّ إِلَى سُتْرَةٍ وَلْيَدْنُ مِنْهَا».',
                    '« Lorsque l’un de vous prie, qu’il prie vers une soutra et qu’il s’en approche. »',
                    t('Abu Dawud 698 (Abu Saʿid al-Khudri)', 'أبو داود ٦٩٨ (أبو سعيد الخدري)', 'Abou Daoud 698 (Abou Saʿid al-Khoudri)')),
                { p: t('The Prophet ﷺ prayed toward a sutra at home, in the mosque and on journeys. The majority hold it a confirmed sunnah for the imam and for whoever prays alone, man or woman; some scholars, Ahmad among them in one report, held it obligatory. In the Maliki school it is asked of whoever fears that someone will pass in front of him.',
                    'كان النبي ﷺ يصلي إلى سترة في بيته وفي المسجد وفي السفر. وهي عند الجمهور سنة مؤكدة للإمام والمنفرد، رجلًا كان أو امرأة؛ وقال بعض العلماء بوجوبها. وعند المالكية تُطلب ممن يخشى أن يمر أحد بين يديه.',
                    'Le Prophète ﷺ priait vers une soutra chez lui, à la mosquée et en voyage. Pour la majorité, c’est une sunna confirmée pour l’imam et pour celui qui prie seul, homme ou femme ; certains savants l’ont jugée obligatoire. Chez les malikites, elle est demandée à celui qui craint qu’on passe devant lui.') },
                { cards: [
                    { icon: 'visibility', title: t('The gaze', 'البصر', 'Le regard'), text: t('Your eyes stop at the sutra and do not wander.', 'يقف بصرك عند السترة ولا يتشتت.', 'Vos yeux s’arrêtent à la soutra et ne s’égarent pas.') },
                    { icon: 'self_improvement', title: t('The heart', 'الخشوع', 'Le recueillement'), text: t('Fewer things cross in front of you, fewer thoughts cross your mind.', 'قلة ما يمر أمامك قلة لما يمر بخاطرك.', 'Moins de choses passent devant vous, moins de pensées traversent l’esprit.') },
                    { icon: 'shield', title: t('The prayer', 'الصلاة', 'La prière'), text: t('It protects the prayer from whoever passes, and protects him from the sin of passing.', 'تحفظ الصلاة ممن يمر، وتحفظه من إثم المرور.', 'Elle protège la prière du passant, et le passant du péché de passer.') }
                ] }
            ]
        },
        {
            id: 'size', icon: 'straighten', title: t('What can be a sutra', 'ما يصلح سترة', 'Ce qui peut servir de soutra'),
            blocks: [
                H('“When one of you puts in front of him something like the back of a saddle, let him pray, and not mind who passes beyond it.”',
                    '«إِذَا وَضَعَ أَحَدُكُمْ بَيْنَ يَدَيْهِ مِثْلَ مُؤْخِرَةِ الرَّحْلِ فَلْيُصَلِّ، وَلَا يُبَالِ مَنْ مَرَّ وَرَاءَ ذَلِكَ».',
                    '« Lorsque l’un de vous place devant lui l’équivalent du dossier d’une selle, qu’il prie et ne se soucie pas de qui passe au-delà. »',
                    t('Muslim 499 (Talha ibn ʿUbaydillah)', 'مسلم ٤٩٩ (طلحة بن عبيد الله)', 'Mouslim 499 (Talha ibn ʿOubaydillah)')),
                { list: [
                    t('Height: like the back of a camel saddle, about a forearm (some 45 cm), or a little less.', 'الارتفاع: مثل مؤخرة الرحل، نحو ذراع (قرابة ٤٥ سم) أو أقل قليلًا.', 'Hauteur : comme le dossier d’une selle de chameau, environ une coudée (quelque 45 cm), ou un peu moins.'),
                    t('He ﷺ prayed toward a wall, a pillar, a spear planted in the ground, his mount and a bed.', 'صلى ﷺ إلى الجدار والسارية والحربة المركوزة وراحلته والسرير.', 'Il ﷺ a prié vers un mur, un pilier, une lance plantée en terre, sa monture et un lit.'),
                    t('Today: a wall or pillar, a chair, a bag, a backpack, a folded prayer stand. Whatever stands upright is enough.', 'اليوم: جدار أو عمود، كرسي، حقيبة، محفظة ظهر، حامل قابل للطي. كل ما انتصب يكفي.', 'Aujourd’hui : un mur ou un pilier, une chaise, un sac, un sac à dos, un support pliant. Tout ce qui se dresse suffit.'),
                    t('The hadith of drawing a line on the ground when nothing is at hand (Abu Dawud 689) is weak for many scholars; others acted on it. Stand an object when you can.', 'حديث الخط على الأرض إن لم يجد شيئًا (أبو داود ٦٨٩) ضعّفه كثير من العلماء، وعمل به آخرون. فانصب شيئًا ما استطعت.', 'Le hadith du trait tracé au sol faute de mieux (Abou Daoud 689) est faible pour beaucoup de savants ; d’autres l’ont appliqué. Dressez un objet quand vous le pouvez.')
                ] },
                H('“When he went out on the day of Eid, he ordered the spear to be planted in front of him, and prayed toward it with the people behind him; he did so on journeys too.”',
                    'كَانَ رَسُولُ اللَّهِ ﷺ إِذَا خَرَجَ يَوْمَ الْعِيدِ أَمَرَ بِالْحَرْبَةِ فَتُوضَعُ بَيْنَ يَدَيْهِ، فَيُصَلِّي إِلَيْهَا وَالنَّاسُ وَرَاءَهُ، وَكَانَ يَفْعَلُ ذَلِكَ فِي السَّفَرِ.',
                    '« Le jour de l’Aïd, il faisait planter la lance devant lui et priait vers elle, les gens derrière lui ; il faisait de même en voyage. »',
                    t('Bukhari 494 (Ibn ʿUmar)', 'البخاري ٤٩٤ (ابن عمر)', 'Boukhari 494 (Ibn ʿOumar)'))
            ]
        },
        {
            id: 'place', icon: 'social_distance', title: t('How close', 'المسافة', 'La distance'),
            blocks: [
                H('“Between the place where the Messenger of Allah ﷺ prayed and the wall there was room for a sheep to pass.”',
                    '«كَانَ بَيْنَ مُصَلَّى رَسُولِ اللَّهِ ﷺ وَبَيْنَ الْجِدَارِ مَمَرُّ الشَّاةِ».',
                    '« Entre l’endroit où priait le Messager d’Allah ﷺ et le mur, il y avait le passage d’un mouton. »',
                    t('Bukhari 496 (Sahl ibn Saʿd)', 'البخاري ٤٩٦ (سهل بن سعد)', 'Boukhari 496 (Sahl ibn Saʿd)')),
                { steps: [
                    { title: t('In front of the place of prostration', 'أمام موضع السجود', 'Devant l’endroit de la prosternation'), text: t('Leave just enough room to prostrate: about a sheep’s width between your forehead and the sutra.', 'اترك قدر ما تسجد فيه: نحو ممر شاة بين جبهتك والسترة.', 'Laissez juste la place de vous prosterner : environ le passage d’un mouton entre votre front et la soutra.') },
                    { title: t('Standing: about three cubits', 'وأنت قائم: نحو ثلاثة أذرع', 'Debout : environ trois coudées'), text: t('Inside the Kaʿba he ﷺ stood with about three cubits between him and the wall (Bukhari 506).', 'صلى ﷺ في الكعبة وبينه وبين الجدار نحو ثلاثة أذرع (البخاري ٥٠٦).', 'Dans la Kaʿba, il ﷺ s’est tenu à environ trois coudées du mur (Boukhari 506).') },
                    { title: t('Straight ahead or a little to the side', 'أمامك أو منحرفة قليلًا', 'Droit devant ou un peu de côté'), text: t('Both are fine; what matters is that it stands between you and whoever passes.', 'كلاهما جائز؛ المهم أن تكون بينك وبين المار.', 'Les deux conviennent ; l’essentiel est qu’elle soit entre vous et le passant.') }
                ] }
            ]
        },
        {
            id: 'passing', icon: 'do_not_step', title: t('Passing in front', 'المرور بين يدي المصلي', 'Passer devant celui qui prie'),
            blocks: [
                H('“If the one who passes in front of a person praying knew what is upon him, standing forty would be better for him than passing in front of him.” The narrator said: I do not know whether he said forty days, months or years.',
                    '«لَوْ يَعْلَمُ الْمَارُّ بَيْنَ يَدَيِ الْمُصَلِّي مَاذَا عَلَيْهِ لَكَانَ أَنْ يَقِفَ أَرْبَعِينَ خَيْرًا لَهُ مِنْ أَنْ يَمُرَّ بَيْنَ يَدَيْهِ». قال أبو النضر: لا أدري أقال أربعين يومًا أو شهرًا أو سنة.',
                    '« Si celui qui passe devant celui qui prie savait ce qui pèse sur lui, rester debout quarante lui vaudrait mieux que de passer devant lui. » Le narrateur dit : je ne sais s’il a dit quarante jours, mois ou années.',
                    t('Bukhari 510, Muslim 507 (Abu Juhaym)', 'البخاري ٥١٠، مسلم ٥٠٧ (أبو جهيم)', 'Boukhari 510, Mouslim 507 (Abou Jouhaym)')),
                H('“When one of you prays toward something that screens him from people and someone wants to pass in front of him, let him push him back; if he refuses, let him fight him, for he is only a devil.”',
                    '«إِذَا صَلَّى أَحَدُكُمْ إِلَى شَيْءٍ يَسْتُرُهُ مِنَ النَّاسِ، فَأَرَادَ أَحَدٌ أَنْ يَجْتَازَ بَيْنَ يَدَيْهِ فَلْيَدْفَعْهُ، فَإِنْ أَبَى فَلْيُقَاتِلْهُ، فَإِنَّمَا هُوَ شَيْطَانٌ».',
                    '« Lorsque l’un de vous prie vers quelque chose qui le sépare des gens et que quelqu’un veut passer devant lui, qu’il le repousse ; s’il refuse, qu’il le combatte, car ce n’est qu’un diable. »',
                    t('Bukhari 509, Muslim 505 (Abu Saʿid al-Khudri)', 'البخاري ٥٠٩، مسلم ٥٠٥ (أبو سعيد الخدري)', 'Boukhari 509, Mouslim 505 (Abou Saʿid al-Khoudri)')),
                { list: [
                    t('The sin is on whoever passes between you and your sutra, or close in front of you when you have none. Beyond the sutra there is no harm.', 'الإثم على من مر بينك وبين سترتك، أو قريبًا أمامك إن لم تكن لك سترة. وما وراء السترة لا يضر.', 'Le péché est sur celui qui passe entre vous et votre soutra, ou juste devant vous si vous n’en avez pas. Au-delà de la soutra, aucun mal.'),
                    t('“Push him back” means with the hand, gently first, without leaving the prayer. The scholars say it is asked of whoever prays toward a sutra.', '«فليدفعه» أي بيده، برفق أولًا، دون أن يخرج من صلاته. وقال العلماء: إنما يُطلب ممن صلى إلى سترة.', '« Qu’il le repousse » : de la main, doucement d’abord, sans quitter la prière. Les savants disent que cela concerne celui qui prie vers une soutra.'),
                    t('Do not pray in a doorway or a busy path, then blame those who pass.', 'لا تصلِّ في باب أو ممر الناس ثم تلوم من يمر.', 'Ne priez pas dans une porte ou un passage fréquenté pour ensuite reprocher aux gens de passer.')
                ] },
                H('“When one of you stands to pray, he is screened if there is in front of him something like the back of a saddle. If there is not, his prayer is cut by the donkey, the woman and the black dog.”',
                    '«إِذَا قَامَ أَحَدُكُمْ يُصَلِّي فَإِنَّهُ يَسْتُرُهُ إِذَا كَانَ بَيْنَ يَدَيْهِ مِثْلُ آخِرَةِ الرَّحْلِ، فَإِذَا لَمْ يَكُنْ بَيْنَ يَدَيْهِ مِثْلُ آخِرَةِ الرَّحْلِ فَإِنَّهُ يَقْطَعُ صَلَاتَهُ الْحِمَارُ وَالْمَرْأَةُ وَالْكَلْبُ الْأَسْوَدُ».',
                    '« Lorsque l’un de vous se lève pour prier, il est protégé s’il y a devant lui l’équivalent du dossier d’une selle. Sinon, sa prière est coupée par l’âne, la femme et le chien noir. »',
                    t('Muslim 510 (Abu Dharr)', 'مسلم ٥١٠ (أبو ذر)', 'Mouslim 510 (Abou Dharr)')),
                { p: t('Malik, Abu Hanifa and al-Shafiʿi understood “cut” as cutting its reward and its focus, not making it void, citing ʿAʾisha, who lay in front of the Prophet ﷺ while he prayed at night. Ahmad held that the black dog voids it. Either way, nothing is lost for the one who prayed toward a sutra.',
                    'حمل مالك وأبو حنيفة والشافعي «يقطع» على نقص الأجر وذهاب الخشوع لا البطلان، واحتجوا بحديث عائشة أنها كانت تعترض بين يدي النبي ﷺ وهو يصلي من الليل. وقال أحمد: يقطعها الكلب الأسود. وعلى كل قول لا يضر من صلى إلى سترة.',
                    'Malik, Abou Hanifa et ach-Chafiʿi ont compris « coupe » comme une perte de récompense et de recueillement, non une annulation, d’après ʿAʾicha, allongée devant le Prophète ﷺ pendant sa prière de nuit. Ahmad a jugé que le chien noir l’annule. Dans tous les cas, celui qui prie vers une soutra ne perd rien.') }
            ]
        },
        {
            id: 'imam', icon: 'groups', title: t('In congregation', 'في الجماعة', 'En assemblée'),
            blocks: [
                H('“I came riding a she-donkey… the Messenger of Allah ﷺ was leading the prayer at Mina, toward no wall. I passed in front of part of the row, let the donkey graze and joined the row, and no one objected.”',
                    '«أَقْبَلْتُ رَاكِبًا عَلَى حِمَارٍ أَتَانٍ… وَرَسُولُ اللَّهِ ﷺ يُصَلِّي بِمِنًى إِلَى غَيْرِ جِدَارٍ، فَمَرَرْتُ بَيْنَ يَدَيْ بَعْضِ الصَّفِّ، وَأَرْسَلْتُ الْأَتَانَ تَرْتَعُ، فَدَخَلْتُ فِي الصَّفِّ، فَلَمْ يُنْكَرْ ذَلِكَ عَلَيَّ».',
                    '« J’arrivai sur une ânesse… le Messager d’Allah ﷺ dirigeait la prière à Mina, vers aucun mur. Je passai devant une partie du rang, laissai l’ânesse paître et rejoignis le rang, et personne ne me le reprocha. »',
                    t('Bukhari 76 (Ibn ʿAbbas)', 'البخاري ٧٦ (ابن عباس)', 'Boukhari 76 (Ibn ʿAbbas)')),
                { list: [
                    t('The imam’s sutra is the sutra of those behind him: the followers do not take one, and passing in front of a row is not like passing in front of the imam.', 'سترة الإمام سترة لمن خلفه: فلا يتخذ المأمومون سترة، والمرور بين يدي الصف ليس كالمرور بين يدي الإمام.', 'La soutra de l’imam est celle de ceux qui le suivent : ils n’en prennent pas, et passer devant un rang n’est pas comme passer devant l’imam.'),
                    t('Whoever stands up to complete a missed rakʿa is now praying alone: he may step forward a little to a pillar, or put out a hand to stop someone passing.', 'من قام يقضي ما فاته صار منفردًا: فله أن يتقدم قليلًا إلى سارية، أو يمد يده ليمنع المار.', 'Celui qui se lève pour rattraper une rakʿa prie désormais seul : il peut avancer un peu vers un pilier, ou tendre la main pour arrêter le passant.'),
                    t('In the Sacred Mosque of Mecca, where the crowd is great, many scholars were lenient about passing in front.', 'وفي المسجد الحرام، مع شدة الزحام، تسامح كثير من العلماء في المرور.', 'À la Mosquée sacrée de La Mecque, avec la foule, beaucoup de savants ont été indulgents pour le passage.')
                ] }
            ]
        },
        {
            id: 'habit', icon: 'task_alt', title: t('Make it a habit', 'اجعلها عادة', 'En faire une habitude'),
            blocks: [
                { check: { id: 'sutra.habit', items: [
                    { text: t('At home, I pray facing a wall or a piece of furniture', 'في البيت أصلي إلى جدار أو قطعة أثاث', 'À la maison, je prie face à un mur ou un meuble'), tag: 'sunnah' },
                    { text: t('In the mosque, I head for a pillar or the wall before the sunna prayers', 'في المسجد أقصد سارية أو الجدار قبل السنن', 'À la mosquée, je vais vers un pilier ou le mur avant les prières surérogatoires'), tag: 'sunnah' },
                    { text: t('Outside, my bag or a chair is my sutra', 'في الخارج حقيبتي أو كرسي سترتي', 'Dehors, mon sac ou une chaise est ma soutra'), tag: 'practical' },
                    { text: t('I go around, never in front of, someone praying', 'أدور حول المصلي ولا أمر بين يديه', 'Je contourne celui qui prie, sans jamais passer devant lui'), tag: 'practical' },
                    { text: t('I teach my children the sutra and not to pass in front', 'أعلّم أولادي السترة وألا يمروا بين يدي المصلي', 'J’apprends à mes enfants la soutra et à ne pas passer devant'), tag: 'practical' }
                ] } },
                { links: [
                    { href: '/taallum-as-salat/', icon: 'accessibility_new', label: t('How to pray', 'صفة الصلاة', 'Comment prier') },
                    { href: '/al-mashy-ilal-masjid/', icon: 'directions_walk', label: t('To the mosque', 'إلى المسجد', 'Vers la mosquée') }
                ] }
            ]
        }
    ]
};

makeGuideApp('sutra', DOC, { ar: 'سترة المصلي', en: 'The sutra in prayer', fr: 'La soutra du priant' }, { saveProgress });
