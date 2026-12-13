import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, toast } from '../lib/ui.js';
import { richText, loadSurahs, verseStyles } from '../lib/verse-links.js';
import { store, setQuery, getQuery, saveProgress, logActivity } from '../lib/store.js';
import { t } from '../lib/guide.js';
import { BRAND } from '../lib/brand.js';

// Bedtime companion (رفيق النوم): three tabs.
// - Tonight: the night from Maghrib to Fajr (prayer times cached by /mawaqit-as-salat/), its middle and last third,
//   alarms for Tahajjud and Fajr as calendar files (.ics, the phone's own alarm rings even when the page is
//   closed), the tasbih of Fatima (33·33·34) and the Prophetic checklist.
// - Adhkar & Quran: the bedtime duʿas and surahs, with a recitation played verse by verse from everyayah.com.
// - Sleep log: “I’m going to sleep” / “I woke up”, the last nights and their average, kept on this device.
const EVERYAYAH = 'https://everyayah.com/data/Alafasy_128kbps/';
const pad3 = n => String(n).padStart(3, '0');
const range = (s, a, b) => Array.from({ length: b - a + 1 }, (_, i) => [s, a + i]);
const PLAYLISTS = [
    { id: 'night', icon: 'shield_moon', name: t('Ayat al-Kursi, end of al-Baqara, the three Quls', 'آية الكرسي وخواتيم البقرة والمعوذات', 'Âyat al-Koursî, fin d’al-Baqara, les trois Qouls'),
      verses: [[2, 255], ...range(2, 285, 286), ...range(112, 1, 4), ...range(113, 1, 5), ...range(114, 1, 6)] },
    { id: 'mulk', icon: 'book_2', name: t('Surah al-Mulk', 'سورة الملك', 'Sourate al-Moulk'), verses: range(67, 1, 30) },
    { id: 'sajda', icon: 'menu_book', name: t('Surah as-Sajda', 'سورة السجدة', 'Sourate as-Sajda'), verses: range(32, 1, 30) },
    { id: 'kafirun', icon: 'block', name: t('Surah al-Kafirun', 'سورة الكافرون', 'Sourate al-Kafiroun'), verses: range(109, 1, 6) }
];
const FATIMA = [
    { ar: 'سُبْحَانَ اللَّهِ', n: 33 },
    { ar: 'الْحَمْدُ لِلَّهِ', n: 33 },
    { ar: 'اللَّهُ أَكْبَرُ', n: 34 }
];

// The bedtime duʿas, one per screen in the modal, in the order they are said: the last is the last word.
const BEDTIME = [
    { ar: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ',
      when: t('After dusting the bed three times', 'بعد نفض الفراش ثلاثاً', 'Après avoir épousseté le lit trois fois'),
      meaning: t('In Your name, my Lord, I lay down my side and by You I raise it. If You take my soul, have mercy on it; if You send it back, protect it as You protect Your righteous servants.', '', 'En Ton nom, mon Seigneur, je pose mon côté et par Toi je le relève. Si Tu retiens mon âme, fais-lui miséricorde ; si Tu la renvoies, protège-la comme Tu protèges Tes serviteurs vertueux.'),
      ref: t('Bukhari 6320, Muslim 2714', 'البخاري ٦٣٢٠، مسلم ٢٧١٤', 'Boukhari 6320, Mouslim 2714') },
    { ar: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ', times: 3,
      when: t('On the right side, the right hand under the cheek', 'على الشق الأيمن، واليد اليمنى تحت الخد', 'Sur le côté droit, la main droite sous la joue'),
      meaning: t('O Allah, protect me from Your punishment on the day You raise Your servants.', '', 'Ô Allah, préserve-moi de Ton châtiment le jour où Tu ressusciteras Tes serviteurs.'),
      ref: t('Abu Dawud 5045, al-Tirmidhi 3398', 'أبو داود ٥٠٤٥، الترمذي ٣٣٩٨', 'Abou Daoud 5045, at-Tirmidhi 3398') },
    { ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
      when: t('Lying down', 'عند الاضطجاع', 'En s’allongeant'),
      meaning: t('In Your name, O Allah, I die and I live.', '', 'En Ton nom, ô Allah, je meurs et je vis.'),
      ref: t('Bukhari 6324', 'البخاري ٦٣٢٤', 'Boukhari 6324') },
    { ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ',
      when: t('On going to bed', 'حين تأوي إلى فراشك', 'En allant au lit'),
      meaning: t('None has the right to be worshipped but Allah alone, with no partner; His is the dominion and His is the praise, and He is able to do all things. There is no might and no power except by Allah, the Most High, the Most Great. Glory be to Allah, praise be to Allah, none has the right to be worshipped but Allah, and Allah is the Greatest.', '', 'Nul ne mérite d’être adoré sauf Allah, Seul, sans associé ; à Lui la royauté et à Lui la louange, et Il est capable de toute chose. Il n’y a de force ni de puissance que par Allah, le Très-Haut, le Très-Grand. Gloire à Allah, louange à Allah, nul ne mérite d’être adoré sauf Allah, et Allah est le plus Grand.'),
      ref: t('Ibn Hibban 5528, sahih (al-Albani, Sahih al-Targhib 607) — “his sins are forgiven, even if they are like the foam of the sea”', 'ابن حبان ٥٥٢٨، وصححه الألباني (صحيح الترغيب ٦٠٧) — «غُفِرَتْ لَهُ ذُنُوبُهُ أَوْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ»', 'Ibn Hibban 5528, authentique (al-Albani, Sahih at-Targhib 607) — « ses péchés lui sont pardonnés, fussent-ils comme l’écume de la mer »') },
    { ar: 'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ',
      when: t('The last words before sleep', 'آخر ما تقول قبل النوم', 'Les dernières paroles avant de dormir'),
      meaning: t('O Allah, I submit myself to You, entrust my affair to You and lean my back on You, in hope and fear of You. There is no refuge and no escape from You but to You. I believe in Your Book that You sent down and in Your Prophet whom You sent.', '', 'Ô Allah, je me soumets à Toi, je Te confie mon affaire et m’adosse à Toi, par espoir et crainte de Toi. Nul refuge ni salut loin de Toi si ce n’est vers Toi. Je crois en Ton Livre que Tu as révélé et en Ton Prophète que Tu as envoyé.'),
      ref: t('Bukhari 247, Muslim 2710 — “if you die that night, you die upon the fitra”', 'البخاري ٢٤٧، مسلم ٢٧١٠ — «فَإِنْ مُتَّ مِنْ لَيْلَتِكَ فَأَنْتَ عَلَى الْفِطْرَةِ»', 'Boukhari 247, Mouslim 2710 — « si tu meurs cette nuit, tu meurs sur la fitra »') }
];

const CHECK = { sections: [{
    id: 'tonight', icon: 'checklist', title: t('The Sunnah of sleep, tonight', 'سنن النوم الليلة', 'Les sunnas du sommeil, ce soir'),
    blocks: [{ check: { id: 'night', items: [
        { text: t('Pray Isha, and Witr if you may not wake', 'صلِّ العشاء، والوتر إن خشيت ألا تقوم', 'Priez Isha, et le Witr si vous craignez de ne pas vous lever'), note: t('Muslim 755', 'مسلم ٧٥٥', 'Mouslim 755') },
        { text: t('Sleep early, avoid late talk after Isha', 'نم مبكراً واترك السمر بعد العشاء', 'Dormez tôt, évitez de veiller après Isha'), note: t('Bukhari 568', 'البخاري ٥٦٨', 'Boukhari 568') },
        { text: t('Close the doors, cover food, put out lights, saying Bismillah', 'أغلق الأبواب وغطِّ الآنية وأطفئ المصابيح مسمّياً', 'Fermez les portes, couvrez la nourriture, éteignez en disant Bismillah'), note: t('Bukhari 3280, Muslim 2012', 'البخاري ٣٢٨٠، مسلم ٢٠١٢', 'Boukhari 3280, Mouslim 2012') },
        { text: t('Make wudu', 'توضأ', 'Faites vos ablutions'), note: t('Bukhari 247', 'البخاري ٢٤٧', 'Boukhari 247'), tag: 'sunnah' },
        { text: t('Dust the bed three times', 'انفض الفراش ثلاثاً', 'Époussetez le lit trois fois'), note: t('Bukhari 6320', 'البخاري ٦٣٢٠', 'Boukhari 6320'), tag: 'sunnah' },
        { text: t('Ayat al-Kursi', 'آية الكرسي', 'Âyat al-Koursî'), note: t('Bukhari 2311', 'البخاري ٢٣١١', 'Boukhari 2311'),
          opens: [{ verse: [2, 255], label: t('Read it', 'اقرأها', 'La lire') }] },
        { text: t('The last two verses of al-Baqara', 'آخر آيتين من البقرة', 'Les deux derniers versets d’al-Baqara'), note: t('Bukhari 5009', 'البخاري ٥٠٠٩', 'Boukhari 5009'),
          opens: [{ verse: [2, 285, 286], label: t('Read them', 'اقرأهما', 'Les lire') }] },
        { text: t('The three Quls, blown into the hands and wiped over the body, three times', 'المعوذات في الكفين ومسح الجسد ثلاثاً', 'Les trois Qouls, soufflés dans les mains et passés sur le corps, trois fois'), note: t('Bukhari 5017', 'البخاري ٥٠١٧', 'Boukhari 5017'),
          opens: [{ verse: [112, 1, 4], label: t('al-Ikhlas', 'الإخلاص', 'al-Ikhlas') }, { verse: [113, 1, 5], label: t('al-Falaq', 'الفلق', 'al-Falaq') }, { verse: [114, 1, 6], label: t('an-Nas', 'الناس', 'an-Nas') }] },
        { text: t('Al-Mulk (and as-Sajda)', 'الملك (والسجدة)', 'Al-Moulk (et as-Sajda)'), note: t('al-Tirmidhi 2892', 'الترمذي ٢٨٩٢', 'at-Tirmidhi 2892'), tag: 'sunnah',
          opens: [{ verse: [67, 1, 30], label: t('al-Mulk', 'الملك', 'al-Moulk') }, { verse: [32, 1, 30], label: t('as-Sajda', 'السجدة', 'as-Sajda') }] },
        { text: t('Tasbih of Fatima: 33 · 33 · 34', 'تسبيح فاطمة: ٣٣ · ٣٣ · ٣٤', 'Tasbih de Fatima : 33 · 33 · 34'), note: t('Bukhari 3705', 'البخاري ٣٧٠٥', 'Boukhari 3705') },
        { text: t('Lie on your right side and say: “O Allah, I submit myself to You…”', 'اضطجع على شقك الأيمن وقل: «اللهم أسلمت نفسي إليك…»', 'Allongez-vous sur le côté droit et dites : « Ô Allah, je me soumets à Toi… »'),
          note: t('Bukhari 247, Muslim 2710: the last words before sleep', 'البخاري ٢٤٧، مسلم ٢٧١٠: آخر ما تقول قبل النوم', 'Boukhari 247, Mouslim 2710 : les dernières paroles avant de dormir'),
          opens: [{ event: 'duas', icon: 'bedtime', label: t('The bedtime duʿas', 'أدعية النوم', 'Les invocations du coucher') }] },
        { text: t('Intend to wake for Tahajjud and Fajr', 'انوِ القيام للتهجد والفجر', 'Ayez l’intention de vous lever pour le Tahajjud et le Fajr') }] } }]
}] };

const DUAS = { sections: [
    {
        id: 'duas', icon: 'bedtime', title: t('The duʿas of sleep', 'أدعية النوم', 'Les invocations du sommeil'),
        blocks: [
            { hadith: { text: t('«بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا» “In Your name, O Allah, I die and I live.”', '«بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا».', '«بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا» « En Ton nom, ô Allah, je meurs et je vis. »'), ref: t('Bukhari 6324 (Hudhayfa)', 'البخاري ٦٣٢٤ (حذيفة)', 'Boukhari 6324 (Houdhayfa)') } },
            { hadith: { text: t('“When you go to your bed, make wudu as for prayer, lie on your right side and say: «اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ». If you die that night, you die upon the fitra. Make them the last words you say.”', '«إِذَا أَتَيْتَ مَضْجَعَكَ فَتَوَضَّأْ وُضُوءَكَ لِلصَّلَاةِ، ثُمَّ اضْطَجِعْ عَلَى شِقِّكَ الْأَيْمَنِ، ثُمَّ قُلِ: اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ، فَإِنْ مُتَّ مِنْ لَيْلَتِكَ فَأَنْتَ عَلَى الْفِطْرَةِ، وَاجْعَلْهُنَّ آخِرَ مَا تَتَكَلَّمُ بِهِ».', '« Quand tu vas te coucher, fais tes ablutions comme pour la prière, allonge-toi sur le côté droit et dis : «اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ». Si tu meurs cette nuit, tu meurs sur la fitra. Fais-en tes dernières paroles. »'), ref: t('Bukhari 247, Muslim 2710 (al-Baraʾ ibn ʿAzib)', 'البخاري ٢٤٧، مسلم ٢٧١٠ (البراء بن عازب)', 'Boukhari 247, Mouslim 2710 (al-Baraʾ ibn ʿAzib)') } },
            { hadith: { text: t('Dust the bed three times with the edge of your garment, then say: «بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ».', 'انفض فراشك بداخلة إزارك ثلاثاً ثم قل: «بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ».', 'Époussetez le lit trois fois avec le bord de votre vêtement, puis dites : «بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ».'), ref: t('Bukhari 6320, Muslim 2714 (Abu Hurayra)', 'البخاري ٦٣٢٠، مسلم ٢٧١٤ (أبو هريرة)', 'Boukhari 6320, Mouslim 2714 (Abou Hourayra)') } },
            { hadith: { text: t('His right hand under his cheek, three times: «اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ» “O Allah, protect me from Your punishment on the day You raise Your servants.”', 'يضع يده اليمنى تحت خده ويقول ثلاثاً: «اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ».', 'La main droite sous la joue, trois fois : «اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ» « Ô Allah, préserve-moi de Ton châtiment le jour où Tu ressusciteras Tes serviteurs. »'), ref: t('Abu Dawud 5045 (Hafsa), al-Tirmidhi 3398', 'أبو داود ٥٠٤٥ (حفصة)، الترمذي ٣٣٩٨', 'Abou Daoud 5045 (Hafsa), at-Tirmidhi 3398') } }
        ]
    },
    {
        id: 'quran', icon: 'menu_book', title: t('The Quran of the night', 'قرآن الليل', 'Le Coran de la nuit'),
        blocks: [
            { verse: [2, 255] },
            { p: t('“When you go to bed, recite Ayat al-Kursi: a guardian from Allah will stay with you and no devil will come near you until morning” (Bukhari 2311).', '«إِذَا أَوَيْتَ إِلَى فِرَاشِكَ فَاقْرَأْ آيَةَ الْكُرْسِيِّ، لَنْ يَزَالَ عَلَيْكَ مِنَ اللَّهِ حَافِظٌ، وَلَا يَقْرَبُكَ شَيْطَانٌ حَتَّى تُصْبِحَ» (البخاري ٢٣١١).', '« Quand tu vas te coucher, récite Âyat al-Koursî : un gardien d’Allah restera avec toi et aucun diable ne t’approchera jusqu’au matin » (Boukhari 2311).') },
            { verse: [2, 285, 286] },
            { p: t('“Whoever recites the last two verses of Surah al-Baqara at night, they will suffice him” (Bukhari 5009, Muslim 807).', '«مَنْ قَرَأَ بِالْآيَتَيْنِ مِنْ آخِرِ سُورَةِ الْبَقَرَةِ فِي لَيْلَةٍ كَفَتَاهُ» (البخاري ٥٠٠٩، مسلم ٨٠٧).', '« Celui qui récite les deux derniers versets de la sourate al-Baqara la nuit, ils lui suffiront » (Boukhari 5009, Mouslim 807).') },
            { p: t('Every night he ﷺ joined his palms, blew into them, recited al-Ikhlas, al-Falaq and an-Nas, and wiped as much of his body as he could, beginning with the head and face, three times (Bukhari 5017). He did not sleep until he had recited as-Sajda and al-Mulk (al-Tirmidhi 2892), and taught al-Kafirun before sleep: “it is a release from shirk” (Abu Dawud 5055).', 'كان ﷺ كل ليلة يجمع كفيه فينفث فيهما ويقرأ الإخلاص والفلق والناس، ثم يمسح بهما ما استطاع من جسده، يبدأ برأسه ووجهه، ثلاث مرات (البخاري ٥٠١٧). وكان لا ينام حتى يقرأ السجدة والملك (الترمذي ٢٨٩٢)، وعلّم قراءة الكافرون قبل النوم: «فَإِنَّهَا بَرَاءَةٌ مِنَ الشِّرْكِ» (أبو داود ٥٠٥٥).', 'Chaque nuit il ﷺ joignait ses paumes, soufflait dedans, récitait al-Ikhlas, al-Falaq et an-Nas, et les passait sur ce qu’il pouvait de son corps, en commençant par la tête et le visage, trois fois (Boukhari 5017). Il ne dormait pas avant d’avoir récité as-Sajda et al-Moulk (at-Tirmidhi 2892), et enseigna al-Kafiroun avant de dormir : « c’est un désaveu du polythéisme » (Abou Daoud 5055).') }
        ]
    },
    {
        id: 'fatima', icon: 'adjust', title: t('Better than a servant', 'خير من خادم', 'Mieux qu’un serviteur'),
        blocks: [
            { hadith: { text: t('Fatima asked for a servant. He ﷺ said: “Shall I not tell you of something better than a servant? When you go to bed, say SubhanAllah thirty-three times, Alhamdulillah thirty-three times and Allahu akbar thirty-four times.”', 'سألت فاطمة خادماً، فقال ﷺ: «أَلَا أَدُلُّكُمَا عَلَى خَيْرٍ مِمَّا سَأَلْتُمَا؟ إِذَا أَخَذْتُمَا مَضَاجِعَكُمَا فَسَبِّحَا ثَلَاثًا وَثَلَاثِينَ، وَاحْمَدَا ثَلَاثًا وَثَلَاثِينَ، وَكَبِّرَا أَرْبَعًا وَثَلَاثِينَ، فَهُوَ خَيْرٌ لَكُمَا مِنْ خَادِمٍ».', 'Fatima demanda un serviteur. Il ﷺ dit : « Ne vous indiquerai-je pas mieux qu’un serviteur ? Quand vous vous couchez, dites SoubhanAllah trente-trois fois, Alhamdoulillah trente-trois fois et Allahou akbar trente-quatre fois. »'), ref: t('Bukhari 3705, Muslim 2727 (ʿAli)', 'البخاري ٣٧٠٥، مسلم ٢٧٢٧ (علي)', 'Boukhari 3705, Mouslim 2727 (ʿAli)') } },
            { links: [{ href: '/adab-al-istiqaz/', icon: 'alarm', label: t('Waking up', 'آداب الاستيقاظ', 'Au réveil') }, { href: '/adhkar-as-sabah-wal-masa/', icon: 'wb_twilight', label: t('Evening adhkar', 'أذكار المساء', 'Invocations du soir') }] }
        ]
    }
] };

export class SleepApp extends I18nElement {
    static properties = { tab: { state: true }, count: { state: true }, log: { state: true }, asleep: { state: true }, playing: { state: true }, now: { state: true }, dua: { state: true }, quickLeft: { state: true } };

    static strings = {
        en: {
            tabs: { tonight: 'Tonight', adhkar: 'Adhkar & Quran', log: 'Sleep log' },
            duas: 'Bedtime duʿas', duasHint: 'One by one, in the order they are said', times: '×{n}', of: '{a} / {b}', next: 'Next', prev: 'Previous', close: 'Close', sweet: 'Sleep well. May Allah protect you tonight.',
            night: 'The night', maghrib: 'Maghrib', isha: 'Isha', middle: 'Middle of the night', third: 'Last third begins', fajr: 'Fajr',
            noTimes: 'Open Prayer times once today: the night is computed from your Maghrib and Fajr.', openPrayer: 'Prayer times',
            alarmTahajjud: 'Tahajjud alarm', alarmFajr: 'Fajr alarm', alarmHint: 'Adds an event with an alarm to your calendar: your phone rings even with the page closed.',
            descent: '“Our Lord descends every night to the lowest heaven when the last third remains, and says: Who calls on Me, that I may answer him?” (Bukhari 1145)',
            quick: '30 seconds before sleep', quickHint: 'Say it once as you lie down: it takes half a minute.', start: 'Start', again: 'Again', quickDone: 'Done. Sleep well.', secs: '{n} s',
            fatima: 'Tasbih of Fatima', tap: 'Tap', reset: 'Reset', done: 'Done — may Allah accept',
            play: 'Play', stop: 'Stop', recitation: 'Listen before sleep', reciter: 'Mishary Alafasy, verse by verse (everyayah.com)',
            sleepNow: 'I’m going to sleep', woke: 'I woke up', sleepingSince: 'Asleep since {t}', avg: 'Average of the last 7 nights', none: 'No night recorded yet. Tap “I’m going to sleep” at bedtime and “I woke up” in the morning.',
            hm: '{h} h {m} min', del: 'Delete', goodnight: 'Good night. Say your adhkar and sleep on your right side.', morning: 'Good morning! Say: Praise be to Allah who gave us life after He made us die.',
            ics: { tahajjud: 'Tahajjud — the last third of the night', fajr: 'Fajr' }
        },
        ar: {
            tabs: { tonight: 'الليلة', adhkar: 'الأذكار والقرآن', log: 'سجل النوم' },
            duas: 'أدعية النوم', duasHint: 'واحداً بعد واحد بترتيبها', times: '×{n}', of: '{a} / {b}', next: 'التالي', prev: 'السابق', close: 'إغلاق', sweet: 'نومًا هنيئًا، حفظك الله الليلة.',
            night: 'الليل', maghrib: 'المغرب', isha: 'العشاء', middle: 'منتصف الليل', third: 'بداية الثلث الأخير', fajr: 'الفجر',
            noTimes: 'افتح «مواقيت الصلاة» مرة اليوم: يُحسب الليل من مغربك وفجرك.', openPrayer: 'مواقيت الصلاة',
            alarmTahajjud: 'منبّه التهجد', alarmFajr: 'منبّه الفجر', alarmHint: 'يضيف موعداً بمنبّه إلى تقويمك: يرنّ هاتفك ولو أُغلقت الصفحة.',
            descent: '«يَنْزِلُ رَبُّنَا تَبَارَكَ وَتَعَالَى كُلَّ لَيْلَةٍ إِلَى السَّمَاءِ الدُّنْيَا حِينَ يَبْقَى ثُلُثُ اللَّيْلِ الْآخِرُ، يَقُولُ: مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ؟» (البخاري ١١٤٥)',
            quick: '٣٠ ثانية قبل النوم', quickHint: 'قلها مرة حين تأوي إلى فراشك: لا تأخذ إلا نصف دقيقة.', start: 'ابدأ', again: 'مرة أخرى', quickDone: 'تمّ. نومًا هنيئًا.', secs: '{n} ث',
            fatima: 'تسبيح فاطمة', tap: 'اضغط', reset: 'إعادة', done: 'تمّ — تقبّل الله',
            play: 'تشغيل', stop: 'إيقاف', recitation: 'استمع قبل النوم', reciter: 'مشاري العفاسي، آيةً آية (everyayah.com)',
            sleepNow: 'سأنام الآن', woke: 'استيقظت', sleepingSince: 'نائم منذ {t}', avg: 'متوسط آخر ٧ ليالٍ', none: 'لم تُسجَّل ليلة بعد. اضغط «سأنام الآن» عند النوم و«استيقظت» في الصباح.',
            hm: '{h} س {m} د', del: 'حذف', goodnight: 'تصبح على خير. قل أذكارك ونم على شقك الأيمن.', morning: 'صباح الخير! قل: الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور.',
            ics: { tahajjud: 'التهجد — الثلث الأخير من الليل', fajr: 'الفجر' }
        },
        fr: {
            tabs: { tonight: 'Ce soir', adhkar: 'Invocations et Coran', log: 'Journal du sommeil' },
            duas: 'Invocations du coucher', duasHint: 'Une par une, dans l’ordre où on les dit', times: '×{n}', of: '{a} / {b}', next: 'Suivante', prev: 'Précédente', close: 'Fermer', sweet: 'Dormez bien. Qu’Allah vous protège cette nuit.',
            night: 'La nuit', maghrib: 'Maghrib', isha: 'Isha', middle: 'Milieu de la nuit', third: 'Début du dernier tiers', fajr: 'Fajr',
            noTimes: 'Ouvrez les Horaires de prière une fois aujourd’hui : la nuit est calculée depuis votre Maghrib et votre Fajr.', openPrayer: 'Horaires de prière',
            alarmTahajjud: 'Alarme du Tahajjud', alarmFajr: 'Alarme du Fajr', alarmHint: 'Ajoute un événement avec alarme à votre agenda : le téléphone sonne même page fermée.',
            descent: '« Notre Seigneur descend chaque nuit au ciel le plus bas quand il reste le dernier tiers, et dit : Qui M’invoque, que Je l’exauce ? » (Boukhari 1145)',
            quick: '30 secondes avant de dormir', quickHint: 'Dites-la une fois en vous couchant : cela prend une demi-minute.', start: 'Commencer', again: 'Encore', quickDone: 'Terminé. Dormez bien.', secs: '{n} s',
            fatima: 'Tasbih de Fatima', tap: 'Touchez', reset: 'Recommencer', done: 'Terminé — qu’Allah accepte',
            play: 'Écouter', stop: 'Arrêter', recitation: 'Écouter avant de dormir', reciter: 'Mishary Alafasy, verset par verset (everyayah.com)',
            sleepNow: 'Je vais dormir', woke: 'Je me suis réveillé', sleepingSince: 'Endormi depuis {t}', avg: 'Moyenne des 7 dernières nuits', none: 'Aucune nuit notée. Touchez « Je vais dormir » au coucher et « Je me suis réveillé » le matin.',
            hm: '{h} h {m} min', del: 'Supprimer', goodnight: 'Bonne nuit. Dites vos invocations et dormez sur le côté droit.', morning: 'Bonjour ! Dites : Louange à Allah qui nous a rendu la vie après nous avoir fait mourir.',
            ics: { tahajjud: 'Tahajjud — le dernier tiers de la nuit', fajr: 'Fajr' }
        }
    };

    static styles = [base, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #8a6a3a; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        .seg { width: 100%; }
        .seg button { flex: 1; }
        .night { padding: 16px; display: grid; gap: 10px; background: linear-gradient(160deg, #1d2440, #3a3156); color: #f3eedf; border: 0; }
        .night h2 { font-size: var(--bb-h2, 1.05rem); display: flex; align-items: center; gap: 8px; }
        .times { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; }
        .times div { padding: 10px 12px; border-radius: var(--bb-radius); background: rgba(255, 255, 255, .08); display: grid; gap: 2px; }
        .times div.key { background: rgba(255, 214, 140, .2); }
        .times small { opacity: .8; font-size: .8rem; }
        .times b { font-size: 1.25rem; font-variant-numeric: tabular-nums; }
        .night p { font-size: .9rem; line-height: 1.7; opacity: .9; }
        .night .row { display: flex; gap: 8px; flex-wrap: wrap; }
        .night .btn { background: rgba(255, 255, 255, .14); color: inherit; }
        .night small.hint { opacity: .75; font-size: .8rem; line-height: 1.6; }
        .empty { padding: 16px; display: grid; gap: 10px; justify-items: start; color: var(--bb-muted); line-height: 1.7; }
        .quick { padding: 16px; display: grid; gap: 12px; justify-items: center; text-align: center; background: linear-gradient(160deg, #1d2440, #3a3156); color: #f3eedf; border: 0; }
        .quick header { width: 100%; display: flex; align-items: center; gap: 8px; font-weight: 600; }
        .quick header .icon { color: #ffd68c; }
        .ring { width: 120px; height: 120px; border-radius: 50%; border: 0; cursor: pointer; display: grid; place-items: center; font: inherit; color: inherit;
            background: radial-gradient(closest-side, #262c4c 84%, transparent 85%), conic-gradient(#ffd68c var(--p, 0%), rgba(255, 255, 255, .14) 0); }
        .ring b { font-size: 1.9rem; font-variant-numeric: tabular-nums; }
        .ring small { font-size: .85rem; opacity: .85; }
        .quick .ar { font-family: var(--bb-font-quran); font-size: 1.25rem; line-height: 2; direction: rtl; }
        .quick .ar.dim { opacity: .55; }
        .quick p, .quick cite { font-size: .88rem; line-height: 1.7; opacity: .85; font-style: normal; }
        .fatima { padding: 16px; display: grid; gap: 12px; justify-items: center; text-align: center; }
        .fatima header { width: 100%; display: flex; justify-content: space-between; align-items: center; }
        .tap { width: 170px; height: 170px; border-radius: 50%; border: 0; cursor: pointer; display: grid; place-content: center; gap: 4px;
            color: var(--bb-on-primary); background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--c) 70%, white), var(--c));
            box-shadow: 0 10px 30px color-mix(in srgb, var(--c) 35%, transparent); transition: transform .08s; -webkit-tap-highlight-color: transparent; }
        .tap:active { transform: scale(.96); }
        .tap .ar { font-size: 1.35rem; }
        .tap b { font-size: 2rem; font-variant-numeric: tabular-nums; }
        .dots { display: flex; gap: 6px; }
        .dots i { width: 46px; height: 6px; border-radius: 999px; background: var(--bb-surface-2); overflow: hidden; }
        .dots i span { display: block; height: 100%; background: var(--c); }
        .play { padding: 14px 16px; display: grid; gap: 8px; }
        .play button.item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px 12px; border-radius: var(--bb-radius); border: 0;
            background: var(--bb-surface); color: var(--bb-text); font: inherit; cursor: pointer; text-align: start; }
        .play button.item.on { outline: 2px solid var(--c); }
        .play button.item .icon { color: var(--ct); }
        .play button.item span:nth-child(2) { flex: 1; }
        .play small { color: var(--bb-muted); }
        .track { padding: 16px; display: grid; gap: 12px; }
        .track .btn { justify-self: stretch; min-height: 52px; font-size: 1.05rem; }
        .track .since { text-align: center; color: var(--bb-muted); }
        .avg { display: flex; justify-content: space-between; align-items: baseline; }
        .avg b { font-size: 1.4rem; color: var(--ct); }
        .nights { display: grid; gap: 6px; }
        .nights .n { display: grid; grid-template-columns: 90px 1fr auto auto; gap: 8px; align-items: center; font-size: .88rem; }
        .nights .n i { height: 10px; border-radius: 999px; background: var(--c); opacity: .8; }
        .nights .n small { color: var(--bb-muted); font-variant-numeric: tabular-nums; }
        .muted { color: var(--bb-muted); line-height: 1.7; }
        .open-duas { border: 0; cursor: pointer; width: 100%; padding: 16px; border-radius: var(--bb-radius); display: flex; align-items: center; gap: 12px;
            text-align: start; font: inherit; color: #f3eedf; background: linear-gradient(135deg, #2b2f55, #4a3a6a); }
        .open-duas > .icon { font-size: 32px; color: #ffd68c; }
        .open-duas span { flex: 1; display: grid; gap: 2px; }
        .open-duas small { opacity: .8; }
        .modal { position: fixed; inset: 0; z-index: 60; overflow-y: auto; color: #f3eedf; background: linear-gradient(170deg, #141a33, #2c2448);
            display: grid; }
        .modal .inner { max-width: 620px; width: 100%; margin: 0 auto; padding: calc(14px + env(safe-area-inset-top)) var(--bb-gutter) calc(18px + env(safe-area-inset-bottom));
            display: grid; grid-template-rows: auto auto 1fr auto; gap: 14px; min-height: 100%; }
        .modal header { display: flex; align-items: center; justify-content: space-between; opacity: .85; }
        .modal .icon-btn { color: inherit; }
        .modal .dots { justify-content: center; }
        .modal .dots i { width: 28px; background: rgba(255, 255, 255, .15); }
        .modal .dots i.on span { width: 100%; }
        .modal .dots i span { width: 0; background: #ffd68c; }
        .modal .dua { display: grid; align-content: center; gap: 16px; text-align: center; }
        .modal .when { color: #ffd68c; font-weight: 600; font-size: .9rem; }
        .modal .dua .ar { font-family: var(--bb-font-quran); font-size: clamp(1.5rem, 1.1rem + 2.2vw, 2.1rem); line-height: 2.1; direction: rtl; }
        .modal .times { justify-self: center; padding: 2px 12px; border-radius: 999px; border: 1px solid currentColor; font-size: .85rem; }
        .modal .dua p { line-height: 1.8; opacity: .88; }
        .modal cite { font-style: normal; font-size: .85rem; opacity: .7; }
        .modal nav { display: flex; gap: 8px; }
        .modal nav .btn { flex: 1; min-height: 50px; }
        .modal nav .btn.ghost { color: inherit; border-color: rgba(255, 255, 255, .3); background: transparent; }
    `];

    constructor() {
        super();
        const tab = getQuery('tab');
        this.tab = ['tonight', 'adhkar', 'log'].includes(tab) ? tab : 'tonight';
        this.count = 0;
        this.log = store.get('sleep.log', []);
        this.asleep = store.get('sleep.open', null);
        this.playing = null;
        this.now = new Date();
        this.audio = null;
        // ?dua=1 (the home page's «Now» after 9 pm) opens the bedtime duʿas.
        this.dua = getQuery('dua') ? 0 : -1;
        this.quickLeft = null;
        this._key = e => {
            if (this.dua < 0) return;
            const rtl = document.documentElement.dir === 'rtl';
            if (e.key === 'Escape') this.closeDua();
            else if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) this.dua = Math.min(BEDTIME.length - 1, this.dua + 1);
            else if (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft')) this.dua = Math.max(0, this.dua - 1);
        };
    }

    connectedCallback() {
        super.connectedCallback();
        loadSurahs().then(() => this.requestUpdate(), () => {});
        saveProgress('sleep', { ar: 'رفيق النوم', en: 'Bedtime companion', fr: 'Compagnon du coucher' });
        this._tick = setInterval(() => (this.now = new Date()), 60000);
        addEventListener('keydown', this._key);
    }

    disconnectedCallback() {
        clearInterval(this._tick);
        clearInterval(this._quick);
        removeEventListener('keydown', this._key);
        this.stop();
        super.disconnectedCallback();
    }

    // The 30-second card: a ring that fills while the remembrance is said, then wishes a good night.
    startQuick() {
        clearInterval(this._quick);
        this.quickLeft = 30;
        this._quick = setInterval(() => {
            this.quickLeft -= 1;
            if (this.quickLeft <= 0) { clearInterval(this._quick); this.quickLeft = 0; logActivity('sleep', 1, { label: { en: '30 seconds before sleep', ar: '٣٠ ثانية قبل النوم', fr: '30 secondes avant de dormir' } }); }
        }, 1000);
    }

    renderQuick() {
        const d = BEDTIME.find(b => b.ref.en.startsWith('Ibn Hibban'));
        const left = this.quickLeft, run = left !== null && left > 0, done = left === 0;
        const p = left === null ? 0 : ((30 - left) / 30) * 100;
        return html`<section class="card quick">
            <header>${icon('timer')}${this.t('quick')}</header>
            <button class="ring" style="--p:${p}%" @click=${() => !run && this.startQuick()} aria-live="polite">
                ${run ? html`<b>${this.num(left)}</b>` : done ? html`${icon('check_circle', 'fill')}<small>${this.t('again')}</small>`
                    : html`<b>${this.num(30)}</b><small>${this.t('start')}</small>`}
            </button>
            <div class="ar ${left === null ? 'dim' : ''}">${d.ar}</div>
            ${this.lang !== 'ar' ? html`<p>${pick(d.meaning, this.lang)}</p>` : ''}
            <p>${done ? this.t('quickDone') : this.t('quickHint')}</p>
            <cite>${pick(d.ref, this.lang)}</cite>
        </section>`;
    }

    setTab(tab) {
        this.tab = tab;
        setQuery({ tab: tab === 'tonight' ? null : tab });
    }

    /* ── the night ─────────────────────────────────────── */

    /** Maghrib → Fajr around now, from the timings /mawaqit-as-salat/ cached today; null if none. */
    night() {
        const cache = store.get('prayer.cache');
        if (!cache || cache.day !== new Date().toDateString()) return null;
        const at = (name, dayShift = 0) => {
            const [h, m] = (cache.timings[name] || '').split(':').map(Number);
            if (Number.isNaN(h)) return null;
            const d = new Date(this.now);
            d.setHours(h, m, 0, 0);
            d.setDate(d.getDate() + dayShift);
            return d;
        };
        const fajrToday = at('Fajr');
        if (!fajrToday || !at('Maghrib')) return null;
        // Before today's Fajr the night began yesterday; after it, tonight ends at tomorrow's Fajr (about the same time).
        const before = this.now < fajrToday;
        const maghrib = at('Maghrib', before ? -1 : 0);
        const isha = at('Isha', before ? -1 : 0);
        const fajr = at('Fajr', before ? 0 : 1);
        const len = fajr - maghrib;
        return { maghrib, isha, middle: new Date(+maghrib + len / 2), third: new Date(+maghrib + (len * 2) / 3), fajr };
    }

    time(d) {
        return new Intl.DateTimeFormat(this.locale('gregory'), { hour: 'numeric', minute: '2-digit' }).format(d);
    }

    /** A calendar file with one event and an alarm at its start. */
    alarm(when, title) {
        const p = n => String(n).padStart(2, '0');
        const local = d => `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
        const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
        const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${BRAND.en}//Bedtime//EN`, 'BEGIN:VEVENT',
            `UID:${local(when)}-${title.length}@${BRAND.domain}`, `DTSTAMP:${stamp}`, `DTSTART:${local(when)}`, 'DURATION:PT20M',
            `SUMMARY:${title}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0M', `DESCRIPTION:${title}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
        a.download = `${title.split(' ')[0].toLowerCase()}.ics`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }

    /* ── tasbih of Fatima ──────────────────────────────── */

    phase() {
        let left = this.count;
        for (let i = 0; i < FATIMA.length; i++) {
            if (left < FATIMA[i].n) return { i, n: left };
            left -= FATIMA[i].n;
        }
        return { i: FATIMA.length, n: 0 };
    }

    tapFatima() {
        if (this.count >= 100) return;
        this.count++;
        const { n } = this.phase();
        navigator.vibrate?.(n === 0 || this.count === 100 ? 60 : 8);
        if (this.count === 100) logActivity('sleep', 1, { label: { en: 'Tasbih of Fatima', ar: 'تسبيح فاطمة', fr: 'Tasbih de Fatima' } });
    }

    /* ── recitation ────────────────────────────────────── */

    play(list) {
        if (this.playing === list.id) return this.stop();
        this.stop();
        this.playing = list.id;
        let i = 0;
        const next = () => {
            if (this.playing !== list.id || i >= list.verses.length) return this.stop();
            const [s, a] = list.verses[i++];
            this.audio.src = `${EVERYAYAH}${pad3(s)}${pad3(a)}.mp3`;
            this.audio.play().catch(() => this.stop());
        };
        this.audio = new Audio();
        this.audio.addEventListener('ended', next);
        this.audio.addEventListener('error', next);
        next();
    }

    stop() {
        this.audio?.pause();
        this.audio = null;
        this.playing = null;
    }

    /* ── sleep log ─────────────────────────────────────── */

    goSleep() {
        this.asleep = Date.now();
        store.set('sleep.open', this.asleep);
        toast(this.t('goodnight'), 'bedtime');
    }

    wake() {
        const start = this.asleep, end = Date.now();
        this.asleep = null;
        store.remove('sleep.open');
        if (end - start > 10 * 60000 && end - start < 20 * 3600000) {
            this.log = [{ start, end }, ...this.log].slice(0, 120);
            store.set('sleep.log', this.log);
            logActivity('sleep', 1, { label: { en: 'Night recorded', ar: 'تسجيل ليلة', fr: 'Nuit notée' } });
        }
        toast(this.t('morning'), 'wb_twilight');
    }

    remove(i) {
        this.log = this.log.filter((_, j) => j !== i);
        store.set('sleep.log', this.log);
    }

    hm(ms) {
        const m = Math.round(ms / 60000);
        return this.t('hm', { h: this.num(Math.floor(m / 60)), m: this.num(m % 60) });
    }

    /* ── the bedtime duʿas, in a modal ──────────────────── */

    openDua() {
        this.dua = 0;
    }

    closeDua(done = false) {
        this.dua = -1;
        setQuery({ dua: null });
        if (done) {
            toast(this.t('sweet'), 'bedtime');
            logActivity('sleep', 1, { label: { en: 'Bedtime duʿas', ar: 'أدعية النوم', fr: 'Invocations du coucher' } });
        }
    }

    renderOpenDuas() {
        return html`<button class="open-duas" @click=${() => this.openDua()}>${icon('bedtime')}
            <span><b>${this.t('duas')}</b><small>${this.t('duasHint')}</small></span>${icon('chevron_right', 'flip')}</button>`;
    }

    renderDuaModal() {
        const d = BEDTIME[this.dua], L = this.lang, last = this.dua === BEDTIME.length - 1;
        return html`
            <div class="modal" role="dialog" aria-modal="true" aria-label=${this.t('duas')}>
                <div class="inner">
                    <header><span>${this.t('duas')} · ${this.t('of', { a: this.num(this.dua + 1), b: this.num(BEDTIME.length) })}</span>
                        <button class="icon-btn" @click=${() => this.closeDua()} aria-label=${this.t('close')} title=${this.t('close')}>${icon('close')}</button></header>
                    <div class="dots">${BEDTIME.map((_, i) => html`<i class=${i <= this.dua ? 'on' : ''}><span></span></i>`)}</div>
                    <div class="dua">
                        <span class="when">${pick(d.when, L)}</span>
                        <p class="ar" lang="ar">${d.ar}</p>
                        ${d.times ? html`<span class="times">${this.t('times', { n: this.num(d.times) })}</span>` : ''}
                        ${L === 'ar' ? '' : html`<p>${pick(d.meaning, L)}</p>`}
                        <cite>${richText(this.digitsIn(pick(d.ref, L)))}</cite>
                    </div>
                    <nav>
                        ${this.dua ? html`<button class="btn ghost" @click=${() => this.dua--}>${icon('arrow_back', 'flip')}${this.t('prev')}</button>` : ''}
                        ${last ? html`<button class="btn" @click=${() => this.closeDua(true)}>${icon('bedtime')}${this.t('done')}</button>`
                            : html`<button class="btn" @click=${() => this.dua++}>${this.t('next')}${icon('arrow_forward', 'flip')}</button>`}
                    </nav>
                </div>
            </div>`;
    }

    /* ── render ────────────────────────────────────────── */

    renderTonight() {
        const n = this.night();
        const L = this.lang;
        const ph = this.phase();
        return html`
            ${this.renderOpenDuas()}
            ${n ? html`
                <section class="card night">
                    <h2>${icon('nights_stay')}${this.t('night')}</h2>
                    <div class="times">
                        <div><small>${this.t('maghrib')}</small><b>${this.time(n.maghrib)}</b></div>
                        <div><small>${this.t('isha')}</small><b>${this.time(n.isha)}</b></div>
                        <div><small>${this.t('middle')}</small><b>${this.time(n.middle)}</b></div>
                        <div class="key"><small>${this.t('third')}</small><b>${this.time(n.third)}</b></div>
                        <div class="key"><small>${this.t('fajr')}</small><b>${this.time(n.fajr)}</b></div>
                    </div>
                    <p>${richText(this.t('descent'))}</p>
                    <div class="row">
                        <button class="btn" @click=${() => this.alarm(n.third, this.t('ics').tahajjud)}>${icon('alarm_add')}${this.t('alarmTahajjud')}</button>
                        <button class="btn" @click=${() => this.alarm(n.fajr, this.t('ics').fajr)}>${icon('alarm')}${this.t('alarmFajr')}</button>
                    </div>
                    <small class="hint">${this.t('alarmHint')}</small>
                </section>` : html`
                <section class="card empty">${icon('schedule')}<span>${this.t('noTimes')}</span>
                    <a class="btn ghost" href="/mawaqit-as-salat/">${icon('mosque')}${this.t('openPrayer')}</a></section>`}

            ${this.renderQuick()}

            <section class="card fatima">
                <header><b>${this.t('fatima')}</b>${this.count ? html`<button class="chip" @click=${() => (this.count = 0)}>${icon('restart_alt')}${this.t('reset')}</button>` : ''}</header>
                <button class="tap" @click=${() => this.tapFatima()} aria-label=${this.t('tap')}>
                    ${ph.i < FATIMA.length
                        ? html`<span class="ar">${FATIMA[ph.i].ar}</span><b>${this.num(ph.n)} / ${this.num(FATIMA[ph.i].n)}</b>`
                        : html`<span>${icon('check_circle', 'fill')}</span><span>${this.t('done')}</span>`}
                </button>
                <div class="dots">${FATIMA.map((f, i) => html`<i><span style="width:${i < ph.i ? 100 : i === ph.i ? (ph.n / f.n) * 100 : 0}%"></span></i>`)}</div>
            </section>

            <bb-guide .doc=${CHECK} key="sleep" @guide-open=${e => e.detail === 'duas' && this.openDua()}></bb-guide>
            `;
    }

    renderAdhkar() {
        const L = this.lang;
        return html`
            ${this.renderOpenDuas()}
            <section class="card play">
                <b>${icon('headphones')} ${this.t('recitation')}</b>
                ${PLAYLISTS.map(p => html`
                    <button class="item ${this.playing === p.id ? 'on' : ''}" @click=${() => this.play(p)}>
                        ${icon(p.icon)}<span>${pick(p.name, L)}</span>${icon(this.playing === p.id ? 'stop_circle' : 'play_circle', 'fill')}
                    </button>`)}
                <small>${this.t('reciter')}</small>
            </section>
            <bb-guide .doc=${DUAS} key="sleep.duas"></bb-guide>`;
    }

    renderLog() {
        const week = this.log.slice(0, 7);
        const avg = week.length ? week.reduce((s, x) => s + (x.end - x.start), 0) / week.length : 0;
        const day = d => new Intl.DateTimeFormat(this.locale('gregory'), { weekday: 'short', day: 'numeric', month: 'short' }).format(d);
        return html`
            <section class="card track">
                ${this.asleep
                    ? html`<p class="since">${this.t('sleepingSince', { t: this.time(new Date(this.asleep)) })}</p>
                        <button class="btn" @click=${() => this.wake()}>${icon('wb_twilight')}${this.t('woke')}</button>`
                    : html`<button class="btn" @click=${() => this.goSleep()}>${icon('bedtime')}${this.t('sleepNow')}</button>`}
            </section>
            ${this.log.length ? html`
                <section class="card track">
                    <div class="avg"><span class="muted">${this.t('avg')}</span><b>${this.hm(avg)}</b></div>
                    <div class="nights">${this.log.slice(0, 14).map((x, i) => html`
                        <div class="n"><small>${day(new Date(x.start))}</small>
                            <i style="width:${Math.min(100, ((x.end - x.start) / (10 * 3600000)) * 100)}%"></i>
                            <small>${this.time(new Date(x.start))}–${this.time(new Date(x.end))} · ${this.hm(x.end - x.start)}</small>
                            <button class="icon-btn" @click=${() => this.remove(i)} aria-label=${this.t('del')} title=${this.t('del')}>${icon('close')}</button></div>`)}
                    </div>
                </section>` : html`<p class="card empty">${this.t('none')}</p>`}`;
    }

    render() {
        const tabs = this.t('tabs');
        return html`
            <bb-app-bar app="sleep"></bb-app-bar>
            <main style="--app-color:var(--c)">
                <div class="seg" role="tablist">
                    ${Object.keys(tabs).map(k => html`<button role="tab" aria-selected=${this.tab === k} aria-pressed=${this.tab === k} @click=${() => this.setTab(k)}>${tabs[k]}</button>`)}
                </div>
                ${this.tab === 'tonight' ? this.renderTonight() : this.tab === 'adhkar' ? this.renderAdhkar() : this.renderLog()}
            </main>
            ${this.dua >= 0 ? this.renderDuaModal() : ''}`;
    }
}

customElements.get('sleep-app') || customElements.define('sleep-app', SleepApp);
