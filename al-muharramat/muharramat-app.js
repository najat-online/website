import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The forbidden (المحرّمات): what Allah has forbidden, field by field, each with its proof. The rule first:
// all is lawful but what He named, so the list is short next to all that is allowed.
const DOC = {
    lead: t('All good things are lawful, and what is forbidden has been named. This list is short next to all that Allah allowed — keep away from it and the rest is open to you.',
        'الأصل في الأشياء الإباحة، وقد فصّل الله ما حرّم. وهذه القائمة قليلة إلى جانب ما أحلّ، فاجتنبها والباقي لك واسع.',
        'Toutes les bonnes choses sont licites, et l’interdit a été nommé. Cette liste est courte à côté de tout ce qu’Allah a permis — évitez-la et le reste vous est ouvert.'),
    sections: [
        {
            id: 'rule', icon: 'rule', title: t('The rule', 'القاعدة', 'La règle'),
            blocks: [
                { verse: [6, 151, 152] },
                { verse: [7, 33] },
                { hadith: { text: t('“The lawful is clear and the unlawful is clear, and between them are doubtful matters that many people do not know. Whoever guards against the doubtful has kept his religion and his honour clean.”', '«الْحَلَالُ بَيِّنٌ وَالْحَرَامُ بَيِّنٌ، وَبَيْنَهُمَا مُشَبَّهَاتٌ لَا يَعْلَمُهَا كَثِيرٌ مِنَ النَّاسِ، فَمَنِ اتَّقَى الْمُشَبَّهَاتِ اسْتَبْرَأَ لِدِينِهِ وَعِرْضِهِ».', '« Le licite est clair et l’illicite est clair, et entre les deux il y a des choses ambiguës que beaucoup ignorent. Celui qui se garde des choses ambiguës a préservé sa religion et son honneur. »'), ref: t('Bukhari 52, Muslim 1599 (al-Nuʿman ibn Bashir)', 'البخاري ٥٢، مسلم ١٥٩٩ (النعمان بن بشير)', 'Boukhari 52, Mouslim 1599 (an-Nouʿman ibn Bachir)') } },
                { hadith: { text: t('“What I forbid you, avoid it; and what I command you, do of it what you can.”', '«مَا نَهَيْتُكُمْ عَنْهُ فَاجْتَنِبُوهُ، وَمَا أَمَرْتُكُمْ بِهِ فَأْتُوا مِنْهُ مَا اسْتَطَعْتُمْ».', '« Ce que je vous interdis, évitez-le ; et ce que je vous ordonne, faites-en ce que vous pouvez. »'), ref: t('Bukhari 7288, Muslim 1337', 'البخاري ٧٢٨٨، مسلم ١٣٣٧', 'Boukhari 7288, Mouslim 1337') } },
                { tip: t('Necessity lifts the ban as far as it goes: “whoever is forced, not desiring it nor going beyond, there is no sin on him” (2:173).', 'والضرورة تبيح المحظور بقدرها: «فَمَنِ اضْطُرَّ غَيْرَ بَاغٍ وَلَا عَادٍ فَلَا إِثْمَ عَلَيْهِ» (البقرة: ١٧٣).', 'La nécessité lève l’interdit dans sa mesure : « quiconque y est contraint, sans le désirer ni transgresser, nul péché sur lui » (2:173).'), icon: 'balance' }
            ]
        },
        {
            id: 'food', icon: 'restaurant', title: t('Food and drink', 'الطعام والشراب', 'Nourriture et boisson'),
            blocks: [
                { verse: [5, 3] },
                { list: [
                    t('Carrion, flowing blood, the flesh of swine, and what is slaughtered in a name other than Allah’s (5:3).', 'الميتة والدم المسفوح ولحم الخنزير وما أُهلّ لغير الله به (المائدة: ٣).', 'La bête morte, le sang répandu, la chair de porc, et ce qui est sacrifié au nom d’un autre qu’Allah (5:3).'),
                    t('Every beast of prey with fangs and every bird with talons (Muslim 1934), and domestic donkeys (Bukhari 4219, Muslim 1941).', 'كل ذي ناب من السباع وكل ذي مخلب من الطير (مسلم ١٩٣٤)، والحمر الأهلية (البخاري ٤٢١٩، مسلم ١٩٤١).', 'Tout fauve à crocs et tout oiseau à serres (Mouslim 1934), et les ânes domestiques (Boukhari 4219, Mouslim 1941).'),
                    t('Wine and every intoxicant: “Every intoxicant is khamr, and every intoxicant is forbidden” (Muslim 2003).', 'الخمر وكل مسكر: «كُلُّ مُسْكِرٍ خَمْرٌ، وَكُلُّ مُسْكِرٍ حَرَامٌ» (مسلم ٢٠٠٣).', 'Le vin et tout enivrant : « Tout enivrant est khamr, et tout enivrant est interdit » (Mouslim 2003).'),
                    t('Eating and drinking from vessels of gold and silver (Bukhari 5426, Muslim 2067).', 'الأكل والشرب في آنية الذهب والفضة (البخاري ٥٤٢٦، مسلم ٢٠٦٧).', 'Manger et boire dans des récipients d’or et d’argent (Boukhari 5426, Mouslim 2067).')] },
                { links: [{ href: '/at-taam-al-halal/', icon: 'restaurant', label: t('Halal food', 'الطعام الحلال', 'La nourriture halal') }, { href: '/al-khamr-wal-mukhaddirat/', icon: 'do_not_disturb_on', label: t('Alcohol and drugs', 'الخمر والمخدرات', 'L’alcool et les drogues') }] }
            ]
        },
        {
            id: 'money', icon: 'payments', title: t('Money', 'المال', 'L’argent'),
            blocks: [
                { verse: [4, 29] },
                { list: [
                    t('Riba, in lending and in trade (2:275–279).', 'الربا في القرض والبيع (البقرة: ٢٧٥–٢٧٩).', 'Le riba, dans le prêt et le commerce (2:275–279).'),
                    t('Gambling and games of chance (5:90).', 'الميسر والقمار (المائدة: ٩٠).', 'Les jeux de hasard (5:90).'),
                    t('Theft (5:38), and taking land unjustly: “Whoever wrongfully takes a hand-span of land, it will be hung around his neck from seven earths” (Bukhari 2453, Muslim 1612).', 'السرقة (المائدة: ٣٨)، وغصب الأرض: «مَنْ ظَلَمَ قِيدَ شِبْرٍ مِنَ الْأَرْضِ طُوِّقَهُ مِنْ سَبْعِ أَرَضِينَ» (البخاري ٢٤٥٣، مسلم ١٦١٢).', 'Le vol (5:38), et prendre une terre injustement : « Quiconque prend injustement un empan de terre, il lui sera passé au cou depuis sept terres » (Boukhari 2453, Mouslim 1612).'),
                    t('Bribery: the Messenger of Allah ﷺ cursed the one who gives a bribe and the one who takes it (Abu Dawud 3580, al-Tirmidhi 1337).', 'الرشوة: لَعَنَ رَسُولُ اللَّهِ ﷺ الرَّاشِيَ وَالْمُرْتَشِيَ (أبو داود ٣٥٨٠، الترمذي ١٣٣٧).', 'La corruption : le Messager d’Allah ﷺ a maudit celui qui donne le pot-de-vin et celui qui le prend (Abou Dawoud 3580, at-Tirmidhi 1337).'),
                    t('Cheating in sale and short measure: “Whoever cheats us is not one of us” (Muslim 101); “Woe to those who give less” (83:1).', 'الغش وتطفيف الكيل: «مَنْ غَشَّنَا فَلَيْسَ مِنَّا» (مسلم ١٠١)، «وَيْلٌ لِّلْمُطَفِّفِينَ» (المطففين: ١).', 'Tromper dans la vente et frauder sur la mesure : « Celui qui nous trompe n’est pas des nôtres » (Mouslim 101) ; « Malheur aux fraudeurs » (83:1).'),
                    t('Hoarding goods to raise their price: “No one hoards but a sinner” (Muslim 1605).', 'الاحتكار: «لَا يَحْتَكِرُ إِلَّا خَاطِئٌ» (مسلم ١٦٠٥).', 'Stocker des denrées pour en faire monter le prix : « Seul un pécheur accapare » (Mouslim 1605).'),
                    t('The wealth of orphans (4:10), and withholding a worker’s wage or a debt one can pay: “The delay of the rich is injustice” (Bukhari 2287).', 'مال اليتيم (النساء: ١٠)، ومنع الأجير أجره، ومطل الدين مع القدرة: «مَطْلُ الْغَنِيِّ ظُلْمٌ» (البخاري ٢٢٨٧).', 'Les biens de l’orphelin (4:10), retenir le salaire d’un ouvrier ou une dette qu’on peut payer : « Le retard du riche est une injustice » (Boukhari 2287).')] },
                { links: [{ href: '/khatar-ar-riba/', icon: 'money_off', label: t('The danger of riba', 'خطر الربا', 'Le danger du riba') }] }
            ]
        },
        {
            id: 'words', icon: 'voice_over_off', title: t('Words', 'اللسان', 'Les paroles'),
            blocks: [
                { verse: [49, 11, 12] },
                { list: [
                    t('Lying: “Truth leads to righteousness… and lying leads to wickedness, and wickedness leads to the Fire” (Bukhari 6094, Muslim 2607).', 'الكذب: «إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ… وَإِنَّ الْكَذِبَ يَهْدِي إِلَى الْفُجُورِ، وَإِنَّ الْفُجُورَ يَهْدِي إِلَى النَّارِ» (البخاري ٦٠٩٤، مسلم ٢٦٠٧).', 'Le mensonge : « La vérité mène à la piété… et le mensonge mène à la perversion, et la perversion mène au Feu » (Boukhari 6094, Mouslim 2607).'),
                    t('False witness and false oaths, which the Prophet ﷺ named among the greatest sins (Bukhari 2654).', 'شهادة الزور واليمين الكاذبة، وقد عدّها ﷺ من أكبر الكبائر (البخاري ٢٦٥٤).', 'Le faux témoignage et les faux serments, que le Prophète ﷺ compta parmi les plus grands péchés (Boukhari 2654).'),
                    t('Backbiting, spying and suspicion (49:12), mockery and insulting names (49:11), carrying tales (Muslim 105).', 'الغيبة والتجسس وسوء الظن (الحجرات: ١٢)، والسخرية والتنابز بالألقاب (الحجرات: ١١)، والنميمة (مسلم ١٠٥).', 'La médisance, l’espionnage et la suspicion (49:12), la moquerie et les sobriquets (49:11), le colportage (Mouslim 105).'),
                    t('Slandering the chaste (24:4, 24:23).', 'قذف المحصنين والمحصنات (النور: ٤، ٢٣).', 'Calomnier les gens chastes (24:4, 24:23).'),
                    t('Swearing by other than Allah: “Whoever swears by other than Allah has disbelieved or associated” (al-Tirmidhi 1535).', 'الحلف بغير الله: «مَنْ حَلَفَ بِغَيْرِ اللَّهِ فَقَدْ كَفَرَ أَوْ أَشْرَكَ» (الترمذي ١٥٣٥).', 'Jurer par un autre qu’Allah : « Quiconque jure par un autre qu’Allah a mécru ou associé » (at-Tirmidhi 1535).')] },
                { links: [{ href: '/hifz-al-lisan/', icon: 'voice_over_off', label: t('Guarding the tongue', 'حفظ اللسان', 'Garder sa langue') }] }
            ]
        },
        {
            id: 'body', icon: 'visibility_off', title: t('The gaze, the body and dress', 'النظر والجسد واللباس', 'Le regard, le corps et l’habit'),
            blocks: [
                { verse: [24, 30, 31] },
                { list: [
                    t('Looking at what is forbidden, on the street or on a screen (24:30–31), and being alone with a non-mahram: “No man is alone with a woman except with a mahram” (Bukhari 5233, Muslim 1341).', 'النظر المحرّم في الطريق أو على الشاشة (النور: ٣٠–٣١)، والخلوة بالأجنبية: «لَا يَخْلُوَنَّ رَجُلٌ بِامْرَأَةٍ إِلَّا مَعَ ذِي مَحْرَمٍ» (البخاري ٥٢٣٣، مسلم ١٣٤١).', 'Le regard interdit, dans la rue ou sur un écran (24:30–31), et l’isolement avec une personne non mahram : « Qu’aucun homme ne s’isole avec une femme sauf en présence d’un mahram » (Boukhari 5233, Mouslim 1341).'),
                    t('Changing the creation of Allah for beauty: tattooing, plucking the eyebrows, filing the teeth apart (Bukhari 4886, Muslim 2125).', 'تغيير خلق الله للحسن: الوشم والنمص وتفليج الأسنان (البخاري ٤٨٨٦، مسلم ٢١٢٥).', 'Changer la création d’Allah pour s’embellir : le tatouage, l’épilation des sourcils, l’écartement des dents (Boukhari 4886, Mouslim 2125).'),
                    t('Men imitating women and women imitating men (Bukhari 5885).', 'تشبّه الرجال بالنساء والنساء بالرجال (البخاري ٥٨٨٥).', 'Les hommes qui imitent les femmes et les femmes qui imitent les hommes (Boukhari 5885).'),
                    t('Gold and silk for men (al-Tirmidhi 1720), and trailing the garment out of pride (Bukhari 5783, Muslim 2085).', 'الذهب والحرير على الرجال (الترمذي ١٧٢٠)، وجرّ الثوب خيلاء (البخاري ٥٧٨٣، مسلم ٢٠٨٥).', 'L’or et la soie pour les hommes (at-Tirmidhi 1720), et laisser traîner son habit par orgueil (Boukhari 5783, Mouslim 2085).')] },
                { links: [{ href: '/ghadd-al-basar/', icon: 'visibility_off', label: t('Lowering the gaze', 'غضّ البصر', 'Baisser le regard') }, { href: '/khatar-az-zina/', icon: 'do_not_step', label: t('Do not come near zina', 'ولا تقربوا الزنى', 'N’approchez pas la fornication') }] }
            ]
        },
        {
            id: 'people', icon: 'groups', title: t('Dealings with people', 'المعاملة مع الناس', 'Les relations avec les gens'),
            blocks: [
                { hadith: { text: t('“Your blood, your wealth and your honour are sacred to one another.”', '«إِنَّ دِمَاءَكُمْ وَأَمْوَالَكُمْ وَأَعْرَاضَكُمْ عَلَيْكُمْ حَرَامٌ».', '« Votre sang, vos biens et votre honneur vous sont sacrés les uns envers les autres. »'), ref: t('Bukhari 67, Muslim 1679 (the Farewell Sermon)', 'البخاري ٦٧، مسلم ١٦٧٩ (خطبة الوداع)', 'Boukhari 67, Mouslim 1679 (le sermon d’adieu)') } },
                { list: [
                    t('Disobeying parents (17:23) and cutting the ties of kinship (Bukhari 5984).', 'عقوق الوالدين (الإسراء: ٢٣)، وقطيعة الرحم (البخاري ٥٩٨٤).', 'Désobéir aux parents (17:23) et rompre les liens de parenté (Boukhari 5984).'),
                    t('Harming the neighbour: “By Allah, he does not believe… the one whose neighbour is not safe from his harm” (Bukhari 6016).', 'أذى الجار: «وَاللَّهِ لَا يُؤْمِنُ… الَّذِي لَا يَأْمَنُ جَارُهُ بَوَائِقَهُ» (البخاري ٦٠١٦).', 'Nuire au voisin : « Par Allah, il n’a pas la foi… celui dont le voisin n’est pas à l’abri de ses torts » (Boukhari 6016).'),
                    t('Shunning a Muslim for more than three nights (Bukhari 6077, Muslim 2560), envy and hatred: “Do not envy one another, do not hate one another” (Muslim 2564).', 'هجر المسلم فوق ثلاث (البخاري ٦٠٧٧، مسلم ٢٥٦٠)، والحسد والتباغض: «لَا تَحَاسَدُوا، وَلَا تَبَاغَضُوا» (مسلم ٢٥٦٤).', 'Bouder un musulman plus de trois nuits (Boukhari 6077, Mouslim 2560), l’envie et la haine : « Ne vous enviez pas, ne vous haïssez pas » (Mouslim 2564).'),
                    t('Betraying a trust, breaking a promise, and injustice of every kind (see Injustice).', 'خيانة الأمانة وإخلاف الوعد والظلم بأنواعه (انظر: الظلم).', 'Trahir un dépôt, manquer à sa promesse, et l’injustice sous toutes ses formes (voir L’injustice).')] },
                { links: [{ href: '/az-zulm/', icon: 'pan_tool', label: t('Injustice', 'الظلم', 'L’injustice') }, { href: '/silat-ar-rahim/', icon: 'link', label: t('Ties of kinship', 'صلة الرحم', 'Les liens de parenté') }, { href: '/al-kabair/', icon: 'warning', label: t('The major sins', 'الكبائر', 'Les grands péchés') }] }
            ]
        },
        {
            id: 'back', icon: 'restart_alt', title: t('If you fell into one of them', 'إن وقعت في شيء منها', 'Si vous y êtes tombé'),
            blocks: [
                { verse: [11, 114] },
                { p: t('Stop, regret, resolve not to return, and give back any right you took. Then follow the bad deed with a good one: it wipes it away.', 'أقلع واندم واعزم ألا تعود، وردّ ما أخذت من حقوق، ثم أتبع السيئة الحسنة تمحها.', 'Arrêtez, regrettez, décidez de ne pas revenir, et rendez tout droit pris. Puis faites suivre la mauvaise action d’une bonne : elle l’efface.') },
                { links: [{ href: '/salat-at-tawba/', icon: 'restart_alt', label: t('The prayer of repentance', 'صلاة التوبة', 'La prière du repentir') }] }
            ]
        }
    ]
};

makeGuideApp('muharramat', DOC, { ar: 'المحرّمات', en: 'The forbidden', fr: 'Les interdits' }, { saveProgress });
