import { makeGuideApp, t } from '../lib/guide.js';
import { meaningsSection } from '../lib/dhikr-meanings.js';
import { saveProgress } from '../lib/store.js';

// Seven treasures of the Sunnah: short words with great reward
// (hawqala, the two light words, «سبحان الله وبحمده» ×100, sayyid al-istighfar, al-Ikhlas, Ayat al-Kursi,
// the testimony after wudu), each with its authentic source, and a list for the day. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

// The list starts empty each day: its id carries the date.
const d = new Date();
const TODAY = `kunuz.day.${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

const DOC = {
    lead: t('Seven short treasures from the Sunnah: a few seconds each, with a reward that can change your whole day. Keep them, and your life will not be the same.',
        'سبعة كنوز قصيرة من السنة: ثوانٍ معدودة لكل منها، وأجرها يغيّر يومك كله. حافظ عليها، ولن تبقى حياتك كما كانت.',
        'Sept courts trésors de la Sunna : quelques secondes chacun, et une récompense qui peut changer toute ta journée. Garde-les, et ta vie ne sera plus la même.'),
    sections: [
        {
            id: 'hawqala', icon: 'lock_open', title: t('1. A treasure of Paradise', '١. كنز من كنوز الجنة', '1. Un trésor du Paradis'),
            blocks: [
                H('He ﷺ said to Abu Musa: “Shall I not guide you to a treasure among the treasures of Paradise? Say: lā ḥawla wa lā quwwata illā billāh (there is no might nor power except with Allah).”',
                    'قال ﷺ لأبي موسى: «أَلَا أَدُلُّكَ عَلَى كَنْزٍ مِنْ كُنُوزِ الْجَنَّةِ؟ قُلْ: لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ».',
                    'Il ﷺ dit à Abou Moussa : « Ne t’indiquerai-je pas un trésor parmi les trésors du Paradis ? Dis : lā ḥawla wa lā quwwata illā billāh (il n’y a de force ni de puissance qu’en Allah). »',
                    t('Bukhari 6384, Muslim 2704', 'البخاري ٦٣٨٤، مسلم ٢٧٠٤', 'Boukhari 6384, Mouslim 2704')),
                { tip: t('Say it when a task is heavy, when you go out, and whenever you feel your own weakness: it hands the matter to Allah.', 'قلها حين يثقل عليك أمر، وحين تخرج من بيتك، وكلما شعرت بضعفك: فهي تفويض الأمر إلى الله.', 'Dis-la quand une tâche te pèse, quand tu sors, et chaque fois que tu sens ta faiblesse : elle remet l’affaire à Allah.') }
            ]
        },
        {
            id: 'light', icon: 'balance', title: t('2. Light on the tongue, heavy on the scale', '٢. خفيفتان على اللسان، ثقيلتان في الميزان', '2. Légères sur la langue, lourdes dans la balance'),
            blocks: [
                H('“Two phrases are light on the tongue, heavy on the scale and beloved to the Most Merciful: subḥāna Allāhi wa biḥamdih, subḥāna Allāhi al-ʿaẓīm (glory be to Allah and praise Him, glory be to Allah the Tremendous).”',
                    '«كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ».',
                    '« Deux paroles sont légères sur la langue, lourdes dans la balance et aimées du Tout Miséricordieux : subḥāna Allāhi wa biḥamdih, subḥāna Allāhi al-ʿaẓīm (gloire à Allah et louange à Lui, gloire à Allah l’Immense). »',
                    t('Bukhari 6406, Muslim 2694', 'البخاري ٦٤٠٦، مسلم ٢٦٩٤', 'Boukhari 6406, Mouslim 2694'))
            ]
        },
        {
            id: 'hundred', icon: 'water', title: t('3. Sins like the foam of the sea', '٣. خطايا ولو كانت مثل زبد البحر', '3. Des péchés comme l’écume de la mer'),
            blocks: [
                H('“Whoever says subḥāna Allāhi wa biḥamdih a hundred times in a day, his sins are wiped away, even if they were like the foam of the sea.”',
                    '«مَنْ قَالَ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، فِي يَوْمٍ مِائَةَ مَرَّةٍ، حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ».',
                    '« Celui qui dit subḥāna Allāhi wa biḥamdih cent fois dans une journée, ses péchés sont effacés, fussent-ils comme l’écume de la mer. »',
                    t('Bukhari 6405, Muslim 2691', 'البخاري ٦٤٠٥، مسلم ٢٦٩١', 'Boukhari 6405, Mouslim 2691')),
                { tip: t('A hundred takes about two minutes: on the way to work, or while waiting.', 'المائة تستغرق نحو دقيقتين: في الطريق إلى العمل، أو وأنت تنتظر.', 'Cent prennent environ deux minutes : sur le chemin du travail, ou en attendant.') },
                { links: [{ href: '/al-misbaha/', icon: 'adjust', label: t('The tasbih counter', 'المسبحة', 'Le chapelet') }] }
            ]
        },
        {
            id: 'istighfar', icon: 'workspace_premium', title: t('4. The master of forgiveness', '٤. سيد الاستغفار', '4. La maîtresse du pardon'),
            blocks: [
                H('“The master of seeking forgiveness is to say: O Allah, You are my Lord, there is no god but You. You created me and I am Your servant, and I keep Your covenant and promise as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You. Whoever says it in the day with certainty and dies before evening is of the people of Paradise, and whoever says it at night with certainty and dies before morning is of the people of Paradise.”',
                    '«سَيِّدُ الِاسْتِغْفَارِ أَنْ تَقُولَ: اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ. مَنْ قَالَهَا مِنَ النَّهَارِ مُوقِنًا بِهَا فَمَاتَ مِنْ يَوْمِهِ قَبْلَ أَنْ يُمْسِيَ فَهُوَ مِنْ أَهْلِ الْجَنَّةِ، وَمَنْ قَالَهَا مِنَ اللَّيْلِ وَهُوَ مُوقِنٌ بِهَا فَمَاتَ قَبْلَ أَنْ يُصْبِحَ فَهُوَ مِنْ أَهْلِ الْجَنَّةِ».',
                    '« La maîtresse des demandes de pardon est de dire : Ô Allah, Tu es mon Seigneur, il n’y a de divinité que Toi. Tu m’as créé et je suis Ton serviteur, et je respecte Ton pacte et Ta promesse autant que je peux. Je cherche refuge auprès de Toi contre le mal que j’ai commis. Je reconnais Ton bienfait envers moi et je reconnais mon péché : pardonne-moi, car nul ne pardonne les péchés que Toi. Celui qui la dit le jour avec certitude et meurt avant le soir est des gens du Paradis, et celui qui la dit la nuit avec certitude et meurt avant le matin est des gens du Paradis. »',
                    t('Bukhari 6306', 'البخاري ٦٣٠٦', 'Boukhari 6306')),
                { links: [{ href: '/sayyid-al-istighfar/', icon: 'workspace_premium', label: t('Sayyid al-Istighfar', 'سيد الاستغفار', 'Sayyid al-Istighfar') }] }
            ]
        },
        {
            id: 'ikhlas', icon: 'menu_book', title: t('5. A third of the Quran', '٥. تعدل ثلث القرآن', '5. Un tiers du Coran'),
            blocks: [
                { verse: [112, 1, 4] },
                H('He ﷺ said: “Is any of you unable to recite a third of the Quran in a night? Qul huwa Allāhu aḥad equals a third of the Quran.”',
                    'قال ﷺ: «أَيَعْجِزُ أَحَدُكُمْ أَنْ يَقْرَأَ فِي لَيْلَةٍ ثُلُثَ الْقُرْآنِ؟ … قُلْ هُوَ اللَّهُ أَحَدٌ تَعْدِلُ ثُلُثَ الْقُرْآنِ».',
                    'Il ﷺ dit : « L’un de vous est-il incapable de réciter un tiers du Coran en une nuit ? … Qul huwa Allāhu aḥad équivaut à un tiers du Coran. »',
                    t('Muslim 811; also Bukhari 5013', 'مسلم ٨١١، وانظر البخاري ٥٠١٣', 'Mouslim 811 ; voir aussi Boukhari 5013'))
            ]
        },
        {
            id: 'kursi', icon: 'shield', title: t('6. Ayat al-Kursi', '٦. آية الكرسي', '6. Le verset du Trône'),
            blocks: [
                { verse: [2, 255, 255] },
                H('The one who came to steal from the zakat of Ramadan told Abu Hurayra: “When you go to bed, recite Ayat al-Kursi: a guardian from Allah will stay with you and no devil will come near you until morning.” The Prophet ﷺ said: “He told you the truth, though he is a liar; that was a devil.”',
                    'قال الذي جاء يسرق من زكاة رمضان لأبي هريرة: «إِذَا أَوَيْتَ إِلَى فِرَاشِكَ فَاقْرَأْ آيَةَ الْكُرْسِيِّ، لَنْ يَزَالَ مَعَكَ مِنَ اللَّهِ حَافِظٌ، وَلَا يَقْرَبُكَ شَيْطَانٌ حَتَّى تُصْبِحَ»، فقال النبي ﷺ: «صَدَقَكَ وَهُوَ كَذُوبٌ، ذَاكَ شَيْطَانٌ».',
                    'Celui qui vint voler la zakat du Ramadan dit à Abou Hourayra : « Quand tu te couches, récite le verset du Trône : un gardien d’Allah restera avec toi et aucun diable ne t’approchera jusqu’au matin. » Le Prophète ﷺ dit : « Il t’a dit vrai, bien qu’il soit menteur ; c’était un diable. »',
                    t('Bukhari 5010', 'البخاري ٥٠١٠', 'Boukhari 5010')),
                { p: t('And after each obligatory prayer: “Whoever recites Ayat al-Kursi after every prescribed prayer, nothing stands between him and entering Paradise but death” (al-Nasaʾi in al-Sunan al-Kubra, graded sahih by al-Albani).',
                    'وبعد كل صلاة مكتوبة: «مَنْ قَرَأَ آيَةَ الْكُرْسِيِّ دُبُرَ كُلِّ صَلَاةٍ مَكْتُوبَةٍ لَمْ يَمْنَعْهُ مِنْ دُخُولِ الْجَنَّةِ إِلَّا أَنْ يَمُوتَ» (النسائي في السنن الكبرى، وصححه الألباني).',
                    'Et après chaque prière obligatoire : « Celui qui récite le verset du Trône après chaque prière prescrite, rien ne le sépare de l’entrée au Paradis sinon la mort » (an-Nasaʾi dans as-Sunan al-Koubra, jugé authentique par al-Albani).') },
                { links: [{ href: '/tafsir-ayat-al-kursi/', icon: 'shield', label: t('The meaning of Ayat al-Kursi', 'تفسير آية الكرسي', 'Le sens du verset du Trône') }] }
            ]
        },
        {
            id: 'wudu', icon: 'water_drop', title: t('7. The eight gates of Paradise', '٧. أبواب الجنة الثمانية', '7. Les huit portes du Paradis'),
            blocks: [
                H('“None of you performs wudu, doing it well, then says: ashhadu an lā ilāha illā Allāhu waḥdahu lā sharīka lah, wa ashhadu anna Muḥammadan ʿabduhu wa rasūluh, except that the eight gates of Paradise are opened for him, to enter by whichever he wishes.”',
                    '«مَا مِنْكُمْ مِنْ أَحَدٍ يَتَوَضَّأُ فَيُسْبِغُ الْوُضُوءَ، ثُمَّ يَقُولُ: أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، إِلَّا فُتِحَتْ لَهُ أَبْوَابُ الْجَنَّةِ الثَّمَانِيَةُ يَدْخُلُ مِنْ أَيِّهَا شَاءَ».',
                    '« Nul d’entre vous ne fait les ablutions, en les accomplissant bien, puis dit : ashhadu an lā ilāha illā Allāhu waḥdahu lā sharīka lah, wa ashhadu anna Muḥammadan ʿabduhu wa rasūluh, sans que les huit portes du Paradis lui soient ouvertes, pour entrer par celle qu’il veut. »',
                    t('Muslim 234', 'مسلم ٢٣٤', 'Mouslim 234')),
                { links: [{ href: '/al-wudu/', icon: 'water_drop', label: t('Wudu, step by step', 'الوضوء خطوة بخطوة', 'Les ablutions, pas à pas') }] }
            ]
        },
        {
            id: 'more', icon: 'spa', title: t('And two more', 'وكنزان آخران', 'Et deux autres'),
            blocks: [
                H('He ﷺ left Juwayriya at dawn in her place of prayer and found her still there in the forenoon. He said: “After you I said four phrases, three times; if they were weighed against what you have said since today began, they would outweigh it: subḥāna Allāhi wa biḥamdih, ʿadada khalqih, wa riḍā nafsih, wa zinata ʿarshih, wa midāda kalimātih (glory and praise be to Allah, as many as His creation, as much as pleases Him, as heavy as His Throne, and as the ink of His words).”',
                    'خرج ﷺ من عند جويرية بكرةً وهي في مسجدها، ثم رجع بعد أن أضحى وهي جالسة، فقال: «لَقَدْ قُلْتُ بَعْدَكِ أَرْبَعَ كَلِمَاتٍ ثَلَاثَ مَرَّاتٍ، لَوْ وُزِنَتْ بِمَا قُلْتِ مُنْذُ الْيَوْمِ لَوَزَنَتْهُنَّ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ».',
                    'Il ﷺ quitta Jouwayriya à l’aube, à sa place de prière, et l’y retrouva dans la matinée. Il dit : « Après toi, j’ai dit quatre paroles, trois fois ; pesées contre ce que tu as dit depuis le début du jour, elles l’emporteraient : subḥāna Allāhi wa biḥamdih, ʿadada khalqih, wa riḍā nafsih, wa zinata ʿarshih, wa midāda kalimātih (gloire et louange à Allah, autant que Ses créatures, autant qu’Il en soit satisfait, autant que le poids de Son Trône et que l’encre de Ses paroles). »',
                    t('Muslim 2726', 'مسلم ٢٧٢٦', 'Mouslim 2726')),
                H('“Whoever says subḥāna Allāhi al-ʿaẓīm wa biḥamdih, a palm tree is planted for him in Paradise.”',
                    '«مَنْ قَالَ: سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ، غُرِسَتْ لَهُ نَخْلَةٌ فِي الْجَنَّةِ».',
                    '« Celui qui dit subḥāna Allāhi al-ʿaẓīm wa biḥamdih, un palmier est planté pour lui au Paradis. »',
                    t('al-Tirmidhi 3464 (graded sahih by al-Albani)', 'الترمذي ٣٤٦٤ (صححه الألباني)', 'at-Tirmidhi 3464 (jugé authentique par al-Albani)')),
                { tip: t('You may hear that three seconds of this dhikr beat “four hours” of remembrance. The hadith gives no number of hours: it says that these words outweigh what she had said since dawn.',
                    'قد تسمع أن ثلاث ثوانٍ من هذا الذكر تغلب «أربع ساعات». ولم يرد في الحديث عدد ساعات، بل إن هذه الكلمات ترجح بما قالته منذ الصبح.',
                    'On entend parfois que trois secondes de ce dhikr valent plus que « quatre heures ». Le hadith ne donne aucun nombre d’heures : il dit que ces mots pèsent plus que ce qu’elle avait dit depuis l’aube.'), icon: 'info' }
            ]
        },
        {
            id: 'today', icon: 'checklist', title: t('My treasures today', 'كنوزي اليوم', 'Mes trésors aujourd’hui'),
            blocks: [
                { check: { id: TODAY, items: [
                    { text: t('Lā ḥawla wa lā quwwata illā billāh', 'لا حول ولا قوة إلا بالله', 'Lā ḥawla wa lā quwwata illā billāh') },
                    { text: t('Subḥāna Allāhi wa biḥamdih, subḥāna Allāhi al-ʿaẓīm', 'سبحان الله وبحمده، سبحان الله العظيم', 'Subḥāna Allāhi wa biḥamdih, subḥāna Allāhi al-ʿaẓīm') },
                    { text: t('Subḥāna Allāhi wa biḥamdih ×100', 'سبحان الله وبحمده ×١٠٠', 'Subḥāna Allāhi wa biḥamdih ×100') },
                    { text: t('Sayyid al-istighfar, morning and evening', 'سيد الاستغفار صباحًا ومساءً', 'Sayyid al-istighfar, matin et soir') },
                    { text: t('Al-Ikhlas', 'سورة الإخلاص', 'Al-Ikhlas') },
                    { text: t('Ayat al-Kursi after the prayers and at bedtime', 'آية الكرسي دبر الصلوات وعند النوم', 'Le verset du Trône après les prières et au coucher') },
                    { text: t('The testimony after wudu', 'الشهادتان بعد الوضوء', 'Le témoignage après les ablutions') },
                ] } },
                { tip: t('Share them: “Whoever guides to good has the reward of the one who does it” (Muslim 1893).', 'شاركها: «مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ» (مسلم ١٨٩٣).', 'Partage-les : « Celui qui guide vers un bien a la récompense de celui qui le fait » (Mouslim 1893).'), icon: 'share' }
            ]
        }
    ]
};

// Last, what the words of the treasures mean.
DOC.sections.push(meaningsSection(['hawqala', 'subhanallahwabihamdihi', 'subhanallahaladhim', 'istighfar']));

makeGuideApp('kunuz', DOC, { ar: 'الكنوز السبعة', en: 'Seven treasures', fr: 'Les sept trésors' }, { saveProgress });
