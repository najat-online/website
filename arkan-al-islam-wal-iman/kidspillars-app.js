import { KidsCards, kidsStrings } from '../lib/kids-cards.js';

// The five pillars of Islam (in the order of Muslim 16: fasting before Hajj) and the six articles of faith (the hadith of Jibril,
// Muslim 8), one per card with a simple explanation for children. Hadith numbers are from /api/hadith.
const t = (en, ar, fr) => ({ en, ar, fr });
const pillar = n => t(`Pillar of Islam ${n} of 5`, `ركن الإسلام ${n} من 5`, `Pilier de l’islam ${n} sur 5`);
const article = n => t(`Article of faith ${n} of 6`, `ركن الإيمان ${n} من 6`, `Pilier de la foi ${n} sur 6`);
const ISLAM = t('Bukhari 8 · Muslim 16', 'البخاري 8 · مسلم 16', 'Boukhari 8 · Mouslim 16');
const IMAN = t('Muslim 8 (the hadith of Jibril)', 'مسلم 8 (حديث جبريل)', 'Mouslim 8 (le hadith de Jibrîl)');
const CARDS = [
    { icon: 'front_hand', color: '#2f9e6e', tag: pillar(1), title: t('The testimony of faith', 'الشهادتان', 'L’attestation de foi'),
      ar: 'شَهَادَةُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
      meaning: t('To bear witness that there is no god but Allah, and that Muhammad is the messenger of Allah.', 'أن تشهد أنه لا معبود بحق إلا الله، وأن محمدًا رسول الله.', 'Attester qu’il n’y a de divinité qu’Allah et que Muhammad est le messager d’Allah.'),
      tip: t('We worship Allah alone and follow the way of His Prophet ﷺ.', 'نعبد الله وحده، ونتّبع النبي ﷺ.', 'On n’adore qu’Allah et on suit la voie de Son Prophète ﷺ.'), ref: ISLAM },
    { icon: 'mosque', color: '#2ca4ab', tag: pillar(2), title: t('Prayer', 'الصلاة', 'La prière'),
      ar: 'إِقَامُ الصَّلَاةِ',
      meaning: t('To establish the prayer.', 'أن تؤدّي الصلاة كما أمر الله.', 'Accomplir la prière.'),
      tip: t('Five prayers every day: Fajr, Dhuhr, ʿAsr, Maghrib and ʿIshāʾ, on time.', 'خمس صلوات كل يوم: الفجر والظهر والعصر والمغرب والعشاء، في وقتها.', 'Cinq prières chaque jour : Fajr, Dhohr, ʿAsr, Maghrib et ʿIchâ, à l’heure.'), ref: ISLAM },
    { icon: 'payments', color: '#d9a441', tag: pillar(3), title: t('Zakat', 'الزكاة', 'La zakat'),
      ar: 'إِيتَاءُ الزَّكَاةِ',
      meaning: t('To give the zakat.', 'أن تُخرج الزكاة.', 'Verser la zakat.'),
      tip: t('Whoever has enough money gives a small part of it to the poor each year.', 'من عنده مال كافٍ يعطي جزءًا صغيرًا منه للفقراء كل سنة.', 'Celui qui a assez d’argent en donne une petite part aux pauvres chaque année.'), ref: ISLAM },
    { icon: 'nightlight', color: '#5b4fa8', tag: pillar(4), title: t('Fasting Ramadan', 'صوم رمضان', 'Le jeûne du Ramadan'),
      ar: 'صَوْمُ رَمَضَانَ',
      meaning: t('To fast the month of Ramadan.', 'أن تصوم شهر رمضان.', 'Jeûner le mois de Ramadan.'),
      tip: t('From dawn to sunset, no eating or drinking, for a whole month every year.', 'لا أكل ولا شرب من الفجر إلى المغرب، شهرًا كاملًا كل سنة.', 'De l’aube au coucher du soleil, ni manger ni boire, pendant un mois chaque année.'), ref: ISLAM },
    { icon: 'landscape', color: '#a8663e', tag: pillar(5), title: t('Hajj', 'الحج', 'Le Hajj'),
      ar: 'حَجُّ الْبَيْتِ',
      meaning: t('The pilgrimage to the House (the Kaʿba).', 'أن تحجّ إلى بيت الله الحرام.', 'Le pèlerinage à la Maison (la Kaʿba).'),
      tip: t('Once in a lifetime, for whoever is able, we go to Makkah to visit the Kaʿba.', 'مرة في العمر لمن استطاع، نذهب إلى مكة لزيارة الكعبة.', 'Une fois dans la vie, pour qui le peut, on va à La Mecque visiter la Kaʿba.'), ref: ISLAM },
    { icon: 'favorite', color: '#993945', tag: article(1), title: t('Belief in Allah', 'الإيمان بالله', 'La foi en Allah'),
      ar: 'أَنْ تُؤْمِنَ بِاللَّهِ',
      meaning: t('To believe in Allah.', 'أن تؤمن بالله.', 'Croire en Allah.'),
      tip: t('Allah is One, He created everything, and only He deserves to be worshipped.', 'الله واحد، خلق كل شيء، ولا يستحق العبادة غيره.', 'Allah est Unique, Il a tout créé, et Lui seul mérite d’être adoré.'), ref: IMAN },
    { icon: 'flare', color: '#3b82c4', tag: article(2), title: t('Belief in the angels', 'الإيمان بالملائكة', 'La foi aux anges'),
      ar: 'وَمَلَائِكَتِهِ',
      meaning: t('And in His angels.', 'وأن تؤمن بملائكته.', 'Et en Ses anges.'),
      tip: t('Allah created the angels from light. They always obey Him; Jibrīl brought the revelation.', 'خلق الله الملائكة من نور، وهم يطيعونه دائمًا، وجبريل نزل بالوحي.', 'Allah a créé les anges de lumière. Ils Lui obéissent toujours ; Jibrîl a apporté la révélation.'), ref: IMAN },
    { icon: 'menu_book', color: '#1f7a8c', tag: article(3), title: t('Belief in the books', 'الإيمان بالكتب', 'La foi aux Livres'),
      ar: 'وَكُتُبِهِ',
      meaning: t('And in His books.', 'وأن تؤمن بكتبه.', 'Et en Ses Livres.'),
      tip: t('Allah sent books to guide people: the Torah, the Gospel, the Psalms, and the last one, the Quran.', 'أنزل الله كتبًا لهداية الناس: التوراة والإنجيل والزبور، وآخرها القرآن.', 'Allah a révélé des Livres pour guider les gens : la Torah, l’Évangile, les Psaumes, et le dernier, le Coran.'), ref: IMAN },
    { icon: 'groups', color: '#4a8a5c', tag: article(4), title: t('Belief in the messengers', 'الإيمان بالرسل', 'La foi aux messagers'),
      ar: 'وَرُسُلِهِ',
      meaning: t('And in His messengers.', 'وأن تؤمن برسله.', 'Et en Ses messagers.'),
      tip: t('Allah sent messengers like Nūḥ, Ibrāhīm, Mūsā and ʿĪsā; the last of them is Muhammad ﷺ.', 'أرسل الله رسلًا مثل نوح وإبراهيم وموسى وعيسى، وآخرهم محمد ﷺ.', 'Allah a envoyé des messagers comme Noûh, Ibrâhîm, Moûsâ et ʿÎsâ ; le dernier est Muhammad ﷺ.'), ref: IMAN },
    { icon: 'hourglass_bottom', color: '#7a6a4f', tag: article(5), title: t('Belief in the Last Day', 'الإيمان باليوم الآخر', 'La foi au Jour dernier'),
      ar: 'وَالْيَوْمِ الْآخِرِ',
      meaning: t('And in the Last Day.', 'وأن تؤمن باليوم الآخر.', 'Et au Jour dernier.'),
      tip: t('One day everyone will be brought back to life, and good deeds will lead to Paradise.', 'سيبعث الله الناس يوم القيامة، والأعمال الصالحة طريق إلى الجنة.', 'Un jour, tout le monde sera ressuscité, et les bonnes actions mèneront au Paradis.'), ref: IMAN },
    { icon: 'auto_awesome', color: '#8a5a9e', tag: article(6), title: t('Belief in the divine decree', 'الإيمان بالقدر', 'La foi au destin'),
      ar: 'وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ',
      meaning: t('And to believe in the divine decree, its good and its bad.', 'وأن تؤمن بأن كل ما يحدث بتقدير الله، خيرًا كان أو شرًّا.', 'Et croire au destin, en son bien et en son mal.'),
      tip: t('Allah knows and decrees everything: “Indeed, all things We created with predestination” (54:49). We do our best and trust Him.', 'الله يعلم كل شيء وقدّره: ﴿إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ﴾. نعمل ونتوكّل عليه.', 'Allah sait et décrète toute chose : « Nous avons créé toute chose avec mesure » (54:49). On fait de notre mieux et on se remet à Lui.'),
      verse: [54, 49], ref: IMAN }
];

export class KidspillarsApp extends KidsCards {
    static app = 'kidspillars';
    static cards = CARDS;
    static strings = kidsStrings({
        en: { title: 'Pillars of Islam & faith', lead: 'The 5 pillars of Islam and the 6 articles of faith: tap a card to learn it.' },
        ar: { title: 'أركان الإسلام والإيمان', lead: 'أركان الإسلام الخمسة وأركان الإيمان الستة: اضغط على البطاقة لتتعلّمها.' },
        fr: { title: 'Piliers de l’islam et de la foi', lead: 'Les 5 piliers de l’islam et les 6 piliers de la foi : touche une carte pour l’apprendre.' }
    });
}

customElements.get('kidspillars-app') || customElements.define('kidspillars-app', KidspillarsApp);
