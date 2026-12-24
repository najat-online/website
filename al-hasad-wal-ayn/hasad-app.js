import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Envy and the evil eye: the eye is real, praying for blessing, the envy that is forbidden and the one that is
// praised, protection and treatment, and against exaggeration. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The evil eye is real, and envy is a disease of the heart. The Sunnah gives a protection for the one who fears it and a cure for the one who feels it, without fear taking over life.',
        'العين حق، والحسد مرض في القلب. والسنة تعطي من يخافها حصنًا، ومن يجدها علاجًا، دون أن يتحكّم الخوف في الحياة.',
        'Le mauvais œil est réel, et l’envie est une maladie du cœur. La Sunna donne une protection à qui le craint et un remède à qui le ressent, sans que la peur ne prenne le dessus.'),
    sections: [
        {
            id: 'real', icon: 'visibility', title: t('The eye is real', 'العين حق', 'Le mauvais œil est réel'),
            blocks: [
                H('“The eye is real. If anything were to outstrip the decree, the eye would outstrip it. And when you are asked to wash, then wash.”',
                    '«الْعَيْنُ حَقٌّ، وَلَوْ كَانَ شَيْءٌ سَابَقَ الْقَدَرَ سَبَقَتْهُ الْعَيْنُ، وَإِذَا اسْتُغْسِلْتُمْ فَاغْسِلُوا».',
                    '« Le mauvais œil est réel. Si quelque chose devait devancer le décret, ce serait l’œil. Et quand on vous demande de vous laver, lavez-vous. »',
                    t('Muslim 2188', 'مسلم ٢١٨٨', 'Mouslim 2188')),
                { p: t('It does nothing except by Allah’s permission: it is part of the decree, not outside it.', 'ولا تضرّ إلا بإذن الله: فهي من القدر لا خارجة عنه.', 'Il n’agit qu’avec la permission d’Allah : il fait partie du décret, non en dehors.') }
            ]
        },
        {
            id: 'baraka', icon: 'auto_awesome', title: t('Say «بارك الله»', 'قل: بارك الله', 'Dis «بارك الله»'),
            blocks: [
                H('“When one of you sees in his brother, in himself or in his wealth something that pleases him, let him pray for blessing on it, for the eye is real.”',
                    '«إِذَا رَأَى أَحَدُكُمْ مِنْ نَفْسِهِ أَوْ مَالِهِ أَوْ مِنْ أَخِيهِ مَا يُعْجِبُهُ فَلْيَدْعُ لَهُ بِالْبَرَكَةِ، فَإِنَّ الْعَيْنَ حَقٌّ».',
                    '« Quand l’un de vous voit chez lui-même, dans ses biens ou chez son frère quelque chose qui lui plaît, qu’il invoque la bénédiction dessus, car l’œil est réel. »',
                    t('Ibn Majah 3509, graded sahih by al-Albani', 'ابن ماجه ٣٥٠٩، وصححه الألباني', 'Ibn Maja 3509, jugé authentique par al-Albani')),
                { p: t('Say «بارك الله فيه» or «ما شاء الله، لا قوة إلا بالله» (18:39): a habit that protects others from you.', 'قل: «بارك الله فيه» أو «مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ» (الكهف: ٣٩)، عادة تحمي الناس منك.', 'Dis «بارك الله فيه» ou «مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ» (18:39) : une habitude qui protège les autres de toi.') }
            ]
        },
        {
            id: 'envy', icon: 'heart_broken', title: t('Envy: the forbidden and the praised', 'الحسد المذموم والغبطة', 'L’envie : l’interdite et la louable'),
            blocks: [
                { p: t('“Do not envy one another, do not hate one another, do not turn your backs on one another; be, servants of Allah, brothers” (Bukhari 6065). Envy is wishing a blessing would leave someone.', '«لَا تَبَاغَضُوا، وَلَا تَحَاسَدُوا، وَلَا تَدَابَرُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا» (البخاري ٦٠٦٥). والحسد تمنّي زوال النعمة عن الغير.', '« Ne vous haïssez pas, ne vous enviez pas, ne vous tournez pas le dos ; soyez, serviteurs d’Allah, des frères » (Boukhari 6065). L’envie, c’est souhaiter qu’un bienfait quitte autrui.') },
                H('“No envy except in two: a man whom Allah gave wealth and who spends it in truth, and a man whom Allah gave wisdom and who judges and teaches by it.”',
                    '«لَا حَسَدَ إِلَّا فِي اثْنَتَيْنِ: رَجُلٌ آتَاهُ اللَّهُ مَالًا فَسُلِّطَ عَلَى هَلَكَتِهِ فِي الْحَقِّ، وَرَجُلٌ آتَاهُ اللَّهُ الْحِكْمَةَ فَهُوَ يَقْضِي بِهَا وَيُعَلِّمُهَا».',
                    '« Pas d’envie sauf en deux cas : un homme à qui Allah a donné des biens et qui les dépense dans le vrai, et un homme à qui Allah a donné la sagesse et qui juge et enseigne par elle. »',
                    t('Bukhari 73', 'البخاري ٧٣', 'Boukhari 73')),
                { tip: t('That is ghibta: wishing for the same blessing without wishing it gone from him. When you feel envy, pray for the person: it kills it at the root.', 'وهي الغبطة: أن تتمنّى مثل النعمة دون زوالها عنه. وإذا وجدت الحسد فادعُ لصاحب النعمة، فذلك يقتله من جذوره.', 'C’est la ghibta : souhaiter le même bienfait sans vouloir qu’il le perde. Quand tu sens l’envie, invoque pour la personne : cela la tue à la racine.') }
            ]
        },
        {
            id: 'protect', icon: 'shield', title: t('Protection and treatment', 'التحصين والعلاج', 'Protection et traitement'),
            blocks: [
                H('He ﷺ sought refuge for al-Hasan and al-Husayn with: “I seek refuge for you both in the perfect words of Allah from every devil and every poisonous thing, and from every evil eye.”',
                    'كان ﷺ يعوّذ الحسن والحسين: «أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ».',
                    'Il ﷺ plaçait al-Hasan et al-Housayn sous protection par : « Je vous place tous deux sous la protection des paroles parfaites d’Allah, contre tout démon et toute bête venimeuse, et contre tout œil malveillant. »',
                    t('Bukhari 3371', 'البخاري ٣٣٧١', 'Boukhari 3371')),
                { list: [
                    t('The morning and evening adhkar, and Ayat al-Kursi at bedtime.', 'أذكار الصباح والمساء، وآية الكرسي عند النوم.', 'Les adhkar du matin et du soir, et le verset du Trône au coucher.'),
                    t('Al-Ikhlas, al-Falaq and al-Nas: blow into your palms and wipe your body, three times (Bukhari 5017).', 'الإخلاص والمعوّذتان: تنفث في كفّيك وتمسح جسدك، ثلاثًا (البخاري ٥٠١٧).', 'Al-Ikhlas, al-Falaq et an-Nas : souffle dans tes paumes et passe-les sur ton corps, trois fois (Boukhari 5017).'),
                    t('He ﷺ commanded ruqya for the eye (Bukhari 5738).', 'وأمر ﷺ بالاسترقاء من العين (البخاري ٥٧٣٨).', 'Il ﷺ ordonna la ruqya contre l’œil (Boukhari 5738).'),
                    t('If the one who gave the eye is known, he is asked to wash and the water is poured over the afflicted (Muslim 2188).', 'وإن عُرف العائن طُلب منه أن يغتسل، ويُصبّ الماء على المصاب (مسلم ٢١٨٨).', 'Si celui qui a donné l’œil est connu, on lui demande de se laver et l’eau est versée sur l’atteint (Mouslim 2188).')
                ] },
                { verse: [113, 1, 5] },
                { tip: t('Do not blame every illness, failure or quarrel on the eye, and do not suspect people: see a doctor, take the means, and trust in Allah. Sorcerers and fortune-tellers are not a cure.', 'لا تنسب كل مرض أو فشل أو خلاف إلى العين، ولا تتّهم الناس: راجع الطبيب، وخذ بالأسباب، وتوكّل على الله. وليس السحرة والمشعوذون علاجًا.', 'N’attribue pas chaque maladie, échec ou dispute à l’œil, et ne soupçonne pas les gens : vois un médecin, prends les moyens, et remets-t’en à Allah. Les sorciers et voyants ne sont pas un remède.') },
                { links: [
                    { href: '/ar-ruqya-ash-shariyya/', icon: 'healing', label: t('Ruqya', 'الرقية الشرعية', 'La ruqya') },
                    { href: '/adhkar-as-sabah-wal-masa/', icon: 'contrast', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Invocations du matin et du soir') }
                ] }
            ]
        },
        {
            id: 'balance', icon: 'balance', title: t('Without obsession', 'بلا وسواس', 'Sans obsession'),
            blocks: [
                { list: [
                    t('Not every illness, quarrel or failed exam is the eye: look first at the ordinary causes.', 'ليس كل مرض أو خلاف أو رسوب عينًا، فانظر أولًا في الأسباب المعتادة.', 'Toute maladie, dispute ou examen raté n’est pas le mauvais œil : regarde d’abord les causes ordinaires.'),
                    t('Do not accuse people without proof: suspicion breaks family ties.', 'لا تتّهم الناس بلا بيّنة، فالظن يقطع الأرحام.', 'N’accuse personne sans preuve : le soupçon brise les liens de famille.'),
                    t('Beware of those who “diagnose” the eye for money with strange rituals: that is the door of sorcery.', 'احذر من يشخّص العين بالمال وبطقوس غريبة، فذلك باب السحر.', 'Méfie-toi de ceux qui « diagnostiquent » le mauvais œil contre de l’argent avec des rituels étranges : c’est la porte de la sorcellerie.')
                ] },
                { links: [{ href: '/as-sihr-wal-kahana/', icon: 'block', label: t('Sorcery and fortune-telling', 'السحر والكهانة', 'Sorcellerie et divination') }] }
            ]
        }
    ]
};

makeGuideApp('hasad', DOC, { ar: 'الحسد والعين', en: 'Envy and the evil eye', fr: 'L’envie et le mauvais œil' }, { saveProgress });
