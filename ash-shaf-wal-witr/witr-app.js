import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Shafʿ and Witr (الشفع والوتر): the virtue and ruling of Witr, its time, its number, how to pray the shafʿ and
// the witr with their surahs, the qunut, what to say after, and a missed Witr. The Maliki practice is given.
const DOC = {
    lead: t('“Allah is Witr (One) and loves the witr.” Close your night with it: two rakʿas of shafʿ, then one of witr.',
        '«إِنَّ اللَّهَ وِتْرٌ يُحِبُّ الْوِتْرَ». فاختم ليلك به: ركعتا الشفع ثم ركعة الوتر.',
        '« Allah est Witr (Un) et aime l’impair. » Terminez votre nuit par lui : deux rakʿas de chafʿ, puis une de witr.'),
    sections: [
        {
            id: 'ruling', icon: 'gavel', title: t('Its ruling and virtue', 'حكمه وفضله', 'Son statut et son mérite'),
            blocks: [
                { hadith: { text: t('“Allah is Witr and loves the witr; so pray Witr, O people of the Quran.”', '«إِنَّ اللَّهَ وِتْرٌ يُحِبُّ الْوِتْرَ، فَأَوْتِرُوا يَا أَهْلَ الْقُرْآنِ».', '« Allah est Witr et aime l’impair ; priez donc le Witr, ô gens du Coran. »'), ref: t('Abu Dawud 1416, al-Tirmidhi 453 (ʿAli)', 'أبو داود ١٤١٦، الترمذي ٤٥٣ (علي)', 'Abou Daoud 1416, at-Tirmidhi 453 (ʿAli)') } },
                { p: t('Witr is a confirmed Sunnah for the Maliki, Shafiʿi and Hanbali schools — he ﷺ never left it, travelling or at home — and obligatory (wajib) for the Hanafi school.', 'الوتر سنة مؤكدة عند المالكية والشافعية والحنابلة، لم يتركه ﷺ حضراً ولا سفراً، وواجب عند الحنفية.', 'Le Witr est une sunna confirmée pour les malikites, chaféites et hanbalites — il ﷺ ne l’a jamais délaissé, en voyage ou chez lui — et obligatoire (wajib) pour les hanafites.') }
            ]
        },
        {
            id: 'time', icon: 'nights_stay', title: t('Its time', 'وقته', 'Son heure'),
            blocks: [
                { p: t('From after Isha until Fajr. “Make Witr the last of your prayer at night” (Bukhari 998, Muslim 751).', 'من بعد صلاة العشاء إلى طلوع الفجر. «اجْعَلُوا آخِرَ صَلَاتِكُمْ بِاللَّيْلِ وِتْرًا» (البخاري ٩٩٨، مسلم ٧٥١).', 'Après le Icha jusqu’au Fajr. « Faites du Witr la dernière de vos prières la nuit » (Boukhari 998, Mouslim 751).') },
                { hadith: { text: t('“Whoever fears he will not get up at the end of the night, let him pray Witr at its beginning; whoever hopes to get up at its end, let him pray Witr at the end of the night, for prayer at the end of the night is witnessed, and that is better.”', '«مَنْ خَافَ أَنْ لَا يَقُومَ مِنْ آخِرِ اللَّيْلِ فَلْيُوتِرْ أَوَّلَهُ، وَمَنْ طَمِعَ أَنْ يَقُومَ آخِرَهُ فَلْيُوتِرْ آخِرَ اللَّيْلِ، فَإِنَّ صَلَاةَ آخِرِ اللَّيْلِ مَشْهُودَةٌ، وَذَلِكَ أَفْضَلُ».', '« Celui qui craint de ne pas se lever à la fin de la nuit, qu’il prie le Witr au début ; celui qui espère se lever à la fin, qu’il prie le Witr à la fin de la nuit, car la prière de la fin de la nuit a des témoins, et c’est meilleur. »'), ref: t('Muslim 755 (Jabir)', 'مسلم ٧٥٥ (جابر)', 'Mouslim 755 (Jabir)') } },
                { tip: t('If you prayed Witr early and then wake for Tahajjud, pray two by two and do not repeat the Witr: “There are no two witrs in one night” (Abu Dawud 1439, al-Tirmidhi 470).', 'إن أوترت أول الليل ثم قمت للتهجد فصلِّ مثنى مثنى ولا تُعِد الوتر: «لَا وِتْرَانِ فِي لَيْلَةٍ» (أبو داود ١٤٣٩، الترمذي ٤٧٠).', 'Si vous avez prié le Witr tôt puis vous réveillez pour le Tahajjud, priez deux par deux sans refaire le Witr : « Pas deux witr dans une nuit » (Abou Daoud 1439, at-Tirmidhi 470).') }
            ]
        },
        {
            id: 'number', icon: 'counter_1', title: t('How many rakʿas', 'عدد ركعاته', 'Combien de rakʿas'),
            blocks: [
                { hadith: { text: t('“The night prayer is two by two; when one of you fears the dawn, let him pray one rakʿa, which makes what he prayed odd.”', '«صَلَاةُ اللَّيْلِ مَثْنَى مَثْنَى، فَإِذَا خَشِيَ أَحَدُكُمُ الصُّبْحَ صَلَّى رَكْعَةً وَاحِدَةً تُوتِرُ لَهُ مَا قَدْ صَلَّى».', '« La prière de nuit se fait deux par deux ; quand l’un de vous craint l’aube, qu’il prie une rakʿa qui rend impair ce qu’il a prié. »'), ref: t('Bukhari 990, Muslim 749 (Ibn ʿUmar)', 'البخاري ٩٩٠، مسلم ٧٤٩ (ابن عمر)', 'Boukhari 990, Mouslim 749 (Ibn ʿOumar)') } },
                { list: [
                    t('One rakʿa is enough (Muslim 752); three is the most common; he ﷺ also prayed five, seven, nine and eleven.', 'تجزئ ركعة واحدة (مسلم ٧٥٢)، والثلاث أشهر، وأوتر ﷺ بخمس وسبع وتسع وإحدى عشرة.', 'Une rakʿa suffit (Mouslim 752) ; trois est le plus courant ; il ﷺ en pria aussi cinq, sept, neuf et onze.'),
                    t('He ﷺ did not pray more than eleven at night, in Ramadan or outside it (Bukhari 1147, ʿAʾisha).', 'ما كان ﷺ يزيد في رمضان ولا في غيره على إحدى عشرة ركعة (البخاري ١١٤٧، عائشة).', 'Il ﷺ ne priait pas plus de onze la nuit, en Ramadan ou non (Boukhari 1147, ʿAʾicha).')] }
            ]
        },
        {
            id: 'how', icon: 'checklist', title: t('Praying shafʿ and witr', 'كيفية الشفع والوتر', 'Prier le chafʿ et le witr'),
            blocks: [
                { steps: [
                    { title: t('Shafʿ: two rakʿas', 'الشفع: ركعتان', 'Le chafʿ : deux rakʿas'), text: t('After al-Fatiha, recite al-Aʿla (87) in the first and al-Kafirun (109) in the second, then the tashahhud and the salam.', 'تقرأ بعد الفاتحة في الأولى «سبّح اسم ربك الأعلى»، وفي الثانية «قل يا أيها الكافرون»، ثم تتشهد وتسلّم.', 'Après al-Fatiha, récitez al-Aʿla (87) dans la première et al-Kafiroun (109) dans la seconde, puis le tachahhoud et le salam.') },
                    { title: t('Witr: one rakʿa', 'الوتر: ركعة', 'Le witr : une rakʿa'), text: t('Stand again: al-Fatiha, then al-Ikhlas (112) — some add al-Falaq and an-Nas — then bow, prostrate, the tashahhud and the salam (Abu Dawud 1423, al-Tirmidhi 463).', 'ثم قم فاقرأ الفاتحة والإخلاص — ويزيد بعضهم المعوذتين — ثم اركع واسجد وتشهّد وسلّم (أبو داود ١٤٢٣، الترمذي ٤٦٣).', 'Relevez-vous : al-Fatiha, puis al-Ikhlas (112) — certains ajoutent al-Falaq et an-Nas — puis inclinaison, prosternations, tachahhoud et salam (Abou Daoud 1423, at-Tirmidhi 463).') },
                    { title: t('Separate, or joined', 'مفصولاً أو موصولاً', 'Séparé, ou joint'), text: t('Separating the shafʿ from the witr with a salam is the Maliki practice and that of Ibn ʿUmar (Bukhari 991). The three may also be prayed together with one tashahhud at the end; do not sit after the second, so it is not like Maghrib.', 'الفصل بين الشفع والوتر بسلام هو مذهب المالكية وفعل ابن عمر (البخاري ٩٩١)، ويجوز وصل الثلاث بتشهد واحد في آخرها، ولا يجلس بعد الثانية لئلا تشبه المغرب.', 'Séparer le chafʿ du witr par un salam est la pratique malikite et celle d’Ibn ʿOumar (Boukhari 991). On peut aussi prier les trois d’un trait avec un seul tachahhoud final ; sans s’asseoir après la deuxième, pour ne pas ressembler au Maghrib.') }] }
            ]
        },
        {
            id: 'qunut', icon: 'front_hand', title: t('The qunut and after the Witr', 'القنوت وما بعد الوتر', 'Le qunout et après le Witr'),
            blocks: [
                { hadith: { text: t('He ﷺ taught al-Hasan to say in the Witr: «اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ».', 'علّم ﷺ الحسن أن يقول في الوتر: «اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ».', 'Il ﷺ apprit à al-Hasan à dire dans le Witr : «اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ».'), ref: t('Abu Dawud 1425, al-Tirmidhi 464 (al-Hasan ibn ʿAli)', 'أبو داود ١٤٢٥، الترمذي ٤٦٤ (الحسن بن علي)', 'Abou Daoud 1425, at-Tirmidhi 464 (al-Hasan ibn ʿAli)') } },
                { list: [
                    t('The qunut in Witr is a Sunnah for the Hanafi and Hanbali schools all year, for the Shafiʿi school in the second half of Ramadan; the Maliki school does not make it in Witr.', 'القنوت في الوتر سنة عند الحنفية والحنابلة طوال السنة، وعند الشافعية في النصف الثاني من رمضان، ولا يقنت المالكية في الوتر.', 'Le qunout dans le Witr est une sunna pour les hanafites et hanbalites toute l’année, pour les chaféites dans la seconde moitié du Ramadan ; les malikites ne le font pas dans le Witr.'),
                    t('After the salam say three times «سُبْحَانَ الْمَلِكِ الْقُدُّوسِ», raising the voice on the third (al-Nasaʾi 1699, Abu Dawud 1430).', 'وبعد السلام قل ثلاثاً: «سُبْحَانَ الْمَلِكِ الْقُدُّوسِ»، يرفع صوته في الثالثة (النسائي ١٦٩٩، أبو داود ١٤٣٠).', 'Après le salam, dites trois fois «سُبْحَانَ الْمَلِكِ الْقُدُّوسِ», en élevant la voix la troisième (an-Nasaʾi 1699, Abou Daoud 1430).'),
                    t('A Witr missed through sleep is made up in the day as an even number: when he ﷺ missed his night prayer, he prayed twelve rakʿas in the day (Muslim 746).', 'ومن نام عن وتره قضاه نهاراً شفعاً: كان ﷺ إذا فاته قيام الليل صلى من النهار ثنتي عشرة ركعة (مسلم ٧٤٦).', 'Un Witr manqué par le sommeil se rattrape le jour en nombre pair : quand il ﷺ manquait sa prière de nuit, il priait douze rakʿas le jour (Mouslim 746).')] },
                { links: [{ href: '/dua-al-qunut/', icon: 'front_hand', label: t('Duʿa al-Qunut', 'دعاء القنوت', 'La doua du qunout') }, { href: '/rafiq-an-nawm/', icon: 'bedtime', label: t('Tahajjud time', 'وقت التهجد', 'L’heure du Tahajjud') }, { href: '/mutabaat-al-ibadat/', icon: 'task_alt', label: t('Daily tracker', 'متابعة العبادات', 'Suivi quotidien') }] }
            ]
        }
    ]
};

makeGuideApp('witr', DOC, { ar: 'الشفع والوتر', en: 'Shafʿ and Witr', fr: 'Le Chafʿ et le Witr' }, { saveProgress });
