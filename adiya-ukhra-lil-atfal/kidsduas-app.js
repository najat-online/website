import { KidsCards, kidsStrings } from '../lib/kids-cards.js';

// More duas for children, after those of Duas for kids: the weather, clothes, the sick, wudu, the new moon,
// the adhan, greeting and thanking. Hadith texts and numbers are from /api/hadith (Muslim by its standard
// number); those outside Bukhari and Muslim are graded sahih or hasan there.
const t = (en, ar, fr) => ({ en, ar, fr });
const CARDS = [
    { icon: 'rainy', color: '#3b82c4', title: t('When it rains', 'عند نزول المطر', 'Quand il pleut'),
      ar: 'اللَّهُمَّ صَيِّبًا نَافِعًا', latin: 'Allāhumma ṣayyiban nāfiʿā',
      meaning: t('O Allah, make it a beneficial rain.', 'يا الله اجعله مطرًا نافعًا.', 'Ô Allah, fais-en une pluie bénéfique.'), ref: t('Bukhari 1032', 'البخاري 1032', 'Boukhari 1032') },
    { icon: 'water_drop', color: '#2f8fa8', title: t('After the rain', 'بعد المطر', 'Après la pluie'),
      ar: 'مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ', latin: 'Muṭirnā bi-faḍli-llāhi wa raḥmatih',
      meaning: t('We were given rain by the grace and mercy of Allah.', 'نزل علينا المطر بفضل الله ورحمته.', 'Nous avons reçu la pluie par la grâce et la miséricorde d’Allah.'), ref: t('Bukhari 846', 'البخاري 846', 'Boukhari 846') },
    { icon: 'air', color: '#5a7f9e', title: t('When the wind blows', 'عند هبوب الريح', 'Quand le vent souffle'),
      ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا فِيهَا وَخَيْرَ مَا أُرْسِلَتْ بِهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا فِيهَا وَشَرِّ مَا أُرْسِلَتْ بِهِ',
      latin: 'Allāhumma innī asʾaluka khayrahā wa khayra mā fīhā wa khayra mā ursilat bih, wa aʿūdhu bika min sharrihā wa sharri mā fīhā wa sharri mā ursilat bih',
      meaning: t('O Allah, I ask You for its good, the good within it and the good it is sent with, and I seek refuge in You from its evil, the evil within it and the evil it is sent with.',
          'يا الله أسألك خير هذه الريح وخير ما فيها وما أُرسلت به، وأعوذ بك من شرّها وشرّ ما فيها وما أُرسلت به.',
          'Ô Allah, je Te demande son bien, le bien qu’il contient et le bien avec lequel il est envoyé, et je cherche refuge auprès de Toi contre son mal, le mal qu’il contient et le mal avec lequel il est envoyé.'),
      ref: t('Muslim 899', 'مسلم 899', 'Mouslim 899') },
    { icon: 'checkroom', color: '#8a5a9e', title: t('Wearing new clothes', 'عند لبس الثوب', 'En mettant un vêtement'),
      ar: 'الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
      latin: 'Al-ḥamdu li-llāhi-lladhī kasānī hādha-th-thawba wa razaqanīhi min ghayri ḥawlin minnī wa lā quwwa',
      meaning: t('Praise be to Allah who clothed me with this and provided it for me, without any power or strength from me.', 'الحمد لله الذي ألبسني هذا الثوب ورزقني إياه بلا حول مني ولا قوة.', 'Louange à Allah qui m’a vêtu de ceci et me l’a accordé, sans force ni puissance de ma part.'),
      ref: t('Abu Dawud 4023 (hasan)', 'أبو داود 4023', 'Abou Daoud 4023 (hasan)') },
    { icon: 'sick', color: '#4a8a5c', title: t('Visiting someone who is sick', 'عند زيارة المريض', 'En visitant un malade'),
      ar: 'لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ', latin: 'Lā baʾs, ṭahūrun in shāʾa-llāh',
      meaning: t('No harm: it is a purification, if Allah wills.', 'لا بأس عليك، هذا المرض يطهّرك من الذنوب إن شاء الله.', 'Ce n’est rien : c’est une purification, si Allah le veut.'), ref: t('Bukhari 3616', 'البخاري 3616', 'Boukhari 3616') },
    { icon: 'wash', color: '#2ca4ab', title: t('After wudu', 'بعد الوضوء', 'Après les ablutions'),
      ar: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
      latin: 'Ashhadu an lā ilāha illa-llāhu waḥdahu lā sharīka lah, wa ashhadu anna Muḥammadan ʿabduhu wa rasūluh',
      meaning: t('I bear witness that there is no god but Allah alone, with no partner, and that Muhammad is His servant and messenger.', 'أشهد أنه لا معبود بحق إلا الله وحده لا شريك له، وأن محمدًا عبده ورسوله.', 'J’atteste qu’il n’y a de divinité qu’Allah, seul, sans associé, et que Muhammad est Son serviteur et Son messager.'),
      tip: t('Whoever says it after a good wudu, the eight gates of Paradise are opened for him.', 'من قالها بعد أن يُحسن الوضوء فُتحت له أبواب الجنة الثمانية.', 'Celui qui la dit après de bonnes ablutions, les huit portes du Paradis lui sont ouvertes.'),
      ref: t('Muslim 234', 'مسلم 234', 'Mouslim 234') },
    { icon: 'dark_mode', color: '#5b4fa8', title: t('Seeing the new moon', 'عند رؤية الهلال', 'En voyant le croissant de lune'),
      ar: 'اللَّهُمَّ أَهْلِلْهُ عَلَيْنَا بِالْيُمْنِ وَالْإِيمَانِ وَالسَّلَامَةِ وَالْإِسْلَامِ، رَبِّي وَرَبُّكَ اللَّهُ',
      latin: 'Allāhumma ahlilhu ʿalaynā bi-l-yumni wa-l-īmāni wa-s-salāmati wa-l-islām, rabbī wa rabbuka-llāh',
      meaning: t('O Allah, bring it over us with blessing, faith, safety and Islam. My Lord and your Lord is Allah.', 'يا الله اجعل هذا الشهر علينا بالبركة والإيمان والسلامة والإسلام، ربي وربك الله.', 'Ô Allah, fais-le venir sur nous avec la bénédiction, la foi, la paix et l’islam. Mon Seigneur et ton Seigneur est Allah.'),
      ref: t('Tirmidhi 3451 (hasan)', 'الترمذي 3451', 'Tirmidhi 3451 (hasan)') },
    { icon: 'campaign', color: '#2f9e6e', title: t('Hearing the adhan', 'عند سماع الأذان', 'En entendant l’adhan'),
      ar: 'إِذَا سَمِعْتُمُ النِّدَاءَ فَقُولُوا مِثْلَ مَا يَقُولُ الْمُؤَذِّنُ',
      meaning: t('When you hear the call to prayer, say what the muezzin says.', 'إذا سمعت الأذان فردّد ما يقوله المؤذّن.', 'Quand vous entendez l’appel à la prière, dites ce que dit le muezzin.'),
      tip: t('Listen quietly and repeat each sentence after the muezzin.', 'استمع بهدوء وردّد كل جملة بعد المؤذّن.', 'Écoute calmement et répète chaque phrase après le muezzin.'),
      ref: t('Bukhari 611', 'البخاري 611', 'Boukhari 611') },
    { icon: 'waving_hand', color: '#d9a441', title: t('Greeting people', 'عند السلام', 'En saluant'),
      ar: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ', latin: 'As-salāmu ʿalaykum wa raḥmatu-llāhi wa barakātuh',
      meaning: t('Peace be upon you, and the mercy of Allah and His blessings.', 'السلام عليكم ورحمة الله وبركاته.', 'Que la paix soit sur vous, ainsi que la miséricorde d’Allah et Ses bénédictions.'),
      tip: t('The whole greeting is worth thirty good deeds.', 'السلام كاملًا له ثلاثون حسنة.', 'La salutation complète vaut trente bonnes actions.'),
      ref: t('Tirmidhi 2689 (sahih)', 'الترمذي 2689', 'Tirmidhi 2689 (sahih)') },
    { icon: 'favorite', color: '#c0563b', title: t('Thanking someone', 'عند شكر من أحسن إليك', 'Pour remercier quelqu’un'),
      ar: 'جَزَاكَ اللَّهُ خَيْرًا', latin: 'Jazāka-llāhu khayrā',
      meaning: t('May Allah reward you with good.', 'أسأل الله أن يكافئك بالخير.', 'Qu’Allah te récompense en bien.'),
      tip: t('Whoever says it to someone who did him a favour has praised him in the best way.', 'من قالها لمن صنع إليه معروفًا فقد أبلغ في الثناء.', 'Celui qui la dit à qui lui a rendu service l’a remercié de la meilleure façon.'),
      ref: t('Tirmidhi 2035 (sahih)', 'الترمذي 2035', 'Tirmidhi 2035 (sahih)') },
    { icon: 'sentiment_very_satisfied', color: '#e07a3f', title: t('When something good happens', 'عند الخبر السار', 'Quand il arrive une bonne chose'),
      ar: 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ', latin: 'Al-ḥamdu li-llāhi-lladhī bi-niʿmatihi tatimmu-ṣ-ṣāliḥāt',
      meaning: t('Praise be to Allah, by whose grace good things are completed.', 'الحمد لله الذي بنعمته تكتمل الأمور الطيبة.', 'Louange à Allah, par la grâce de qui les bonnes choses s’accomplissent.'),
      ref: t('Ibn Majah 3803 (hasan)', 'ابن ماجه 3803', 'Ibn Majah 3803 (hasan)') },
    { icon: 'sentiment_dissatisfied', color: '#7a6a4f', title: t('When something sad happens', 'عند ما يُحزن', 'Quand il arrive une chose triste'),
      ar: 'الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ', latin: 'Al-ḥamdu li-llāhi ʿalā kulli ḥāl',
      meaning: t('Praise be to Allah in every situation.', 'الحمد لله في كل الأحوال.', 'Louange à Allah en toute situation.'),
      ref: t('Ibn Majah 3803 (hasan)', 'ابن ماجه 3803', 'Ibn Majah 3803 (hasan)') },
    { icon: 'mood', color: '#993945', title: t('When you are scared or sad', 'عند الخوف والضيق', 'Quand tu as peur ou du chagrin'),
      ar: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ', latin: 'Lā ilāha illā anta subḥānaka innī kuntu mina-ẓ-ẓālimīn',
      meaning: t('There is no god but You; glory be to You. I have been among the wrongdoers.', 'لا معبود بحق إلا أنت، سبحانك، إني كنت من الظالمين.', 'Pas de divinité à part Toi ! Pureté à Toi ! J’ai été du nombre des injustes.'),
      tip: t('The dua of the prophet Yunus (Jonah) inside the whale.', 'دعاء النبي يونس عليه السلام في بطن الحوت.', 'L’invocation du prophète Younous (Jonas) dans le ventre de la baleine.'),
      verse: [21, 87], ref: t('Quran 21:87', 'الأنبياء: 87', 'Coran 21:87') },
    { icon: 'all_inclusive', color: '#1f7a8c', title: t('The Prophet’s favourite dua', 'أكثر دعاء النبي ﷺ', 'L’invocation préférée du Prophète'),
      ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', latin: 'Rabbanā ātinā fi-d-dunyā ḥasanatan wa fi-l-ākhirati ḥasanatan wa qinā ʿadhāba-n-nār',
      meaning: t('Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.', 'يا ربنا أعطنا الخير في الدنيا والخير في الآخرة، واحفظنا من عذاب النار.', 'Seigneur ! Accorde-nous belle part ici-bas, et belle part aussi dans l’au-delà, et protège-nous du châtiment du Feu.'),
      tip: t('Anas said it was the dua the Prophet ﷺ made most often (Bukhari 6389).', 'قال أنس: كان أكثر دعاء النبي ﷺ (البخاري 6389).', 'Anas a dit que c’était l’invocation que le Prophète ﷺ faisait le plus (Boukhari 6389).'),
      verse: [2, 201], ref: t('Quran 2:201', 'البقرة: 201', 'Coran 2:201') }
];

export class KidsduasApp extends KidsCards {
    static app = 'kidsduas';
    static cards = CARDS;
    static strings = kidsStrings({
        en: { title: 'More duas for kids', lead: 'Tap the card to see the dua, then say it with your family.' },
        ar: { title: 'أدعية أخرى للأطفال', lead: 'اضغط على البطاقة لترى الدعاء، ثم قُله مع أهلك.' },
        fr: { title: 'Encore des douas pour enfants', lead: 'Touche la carte pour voir la doua, puis dis-la avec ta famille.' }
    });
}

customElements.get('kidsduas-app') || customElements.define('kidsduas-app', KidsduasApp);
