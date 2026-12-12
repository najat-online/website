import { KidsCards, kidsStrings } from '../lib/kids-cards.js';

// Good manners for children, one per card with the hadith or verse that teaches it and what to do. Hadith
// texts and numbers are from /api/hadith (Muslim by its standard number); those outside Bukhari and Muslim
// are graded sahih there.
const t = (en, ar, fr) => ({ en, ar, fr });
const CARDS = [
    { icon: 'restaurant', color: '#e07a3f', title: t('Eat with your right hand', 'كُل بيمينك', 'Mange de la main droite'),
      ar: 'يَا غُلَامُ، سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ',
      meaning: t('Young boy, say the name of Allah, eat with your right hand, and eat from what is in front of you.', 'يا بُنيّ، قل: بسم الله، وكُل بيدك اليمنى، ومن الطعام الذي أمامك.', 'Jeune garçon, prononce le nom d’Allah, mange de ta main droite et mange de ce qui est devant toi.'),
      tip: t('Say “Bismillah”, use your right hand, and take from your side of the plate.', 'قل «بسم الله»، واستعمل يدك اليمنى، وكُل من جهتك.', 'Dis « Bismillah », utilise ta main droite et sers-toi de ton côté du plat.'),
      ref: t('Bukhari 5376 · Muslim 2022', 'البخاري 5376 · مسلم 2022', 'Boukhari 5376 · Mouslim 2022') },
    { icon: 'waving_hand', color: '#d9a441', title: t('Say salam to everyone', 'أفشِ السلام', 'Salue tout le monde'),
      ar: 'أَفْشُوا السَّلَامَ بَيْنَكُمْ',
      meaning: t('Spread the greeting of peace among yourselves.', 'أكثِروا من إلقاء السلام بينكم.', 'Répandez le salut de paix entre vous.'),
      tip: t('Say “As-salāmu ʿalaykum” to the people you know and those you do not know: it makes hearts love each other.', 'سلِّم على من عرفت ومن لم تعرف، فالسلام يجعل القلوب تتحاب.', 'Dis « As-salâmou ʿalaykoum » à ceux que tu connais et à ceux que tu ne connais pas : cela fait s’aimer les cœurs.'),
      ref: t('Muslim 54', 'مسلم 54', 'Mouslim 54') },
    { icon: 'sentiment_satisfied', color: '#e0a03f', title: t('Smile', 'ابتسم', 'Souris'),
      ar: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
      meaning: t('Your smile at your brother is a charity.', 'ابتسامتك في وجه أخيك صدقة لك.', 'Ton sourire à ton frère est une aumône.'),
      tip: t('A smile costs nothing and Allah rewards you for it.', 'الابتسامة لا تكلّفك شيئًا، والله يأجرك عليها.', 'Un sourire ne coûte rien et Allah t’en récompense.'),
      ref: t('Tirmidhi 1956 (sahih)', 'الترمذي 1956', 'Tirmidhi 1956 (sahih)') },
    { icon: 'family_restroom', color: '#4a8a5c', title: t('Be good to your parents', 'برّ والديك', 'Sois bon envers tes parents'),
      ar: 'وَبِالْوَالِدَيْنِ إِحْسَانًا',
      meaning: t('And to parents, good treatment.', 'وأحسِنوا إلى الوالدين.', 'Et (marquez) de la bonté envers les père et mère.'),
      tip: t('Obey them in good things, help at home, speak gently and never say “uff” to them.', 'أطعهما في المعروف، وساعد في البيت، وكلّمهما بلطف، ولا تقل لهما «أفّ».', 'Obéis-leur dans le bien, aide à la maison, parle-leur avec douceur et ne leur dis jamais « fi ».'),
      verse: [17, 23], ref: t('Quran 17:23', 'الإسراء: 23', 'Coran 17:23') },
    { icon: 'verified', color: '#2f9e6e', title: t('Tell the truth', 'اصدق', 'Dis la vérité'),
      ar: 'إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ',
      meaning: t('Truthfulness leads to goodness, and goodness leads to Paradise.', 'الصدق يوصل إلى الخير، والخير يوصل إلى الجنة.', 'La véracité mène à la bonté, et la bonté mène au Paradis.'),
      tip: t('Tell the truth even when it is hard, and even when joking.', 'قل الصدق ولو كان صعبًا، وحتى في المزاح.', 'Dis la vérité même quand c’est difficile, et même en plaisantant.'),
      ref: t('Bukhari 6094 · Muslim 2607', 'البخاري 6094 · مسلم 2607', 'Boukhari 6094 · Mouslim 2607') },
    { icon: 'chat', color: '#3b82c4', title: t('Say something good or stay quiet', 'قل خيرًا أو اصمت', 'Dis du bien ou tais-toi'),
      ar: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
      meaning: t('Whoever believes in Allah and the Last Day, let him say something good or keep silent.', 'من كان يؤمن بالله واليوم الآخر فليتكلم بالخير أو يسكت.', 'Que celui qui croit en Allah et au Jour dernier dise du bien ou se taise.'),
      tip: t('Before you speak, ask yourself: is it good? If not, stay quiet.', 'قبل أن تتكلم اسأل نفسك: هل هذا خير؟ وإلا فاسكت.', 'Avant de parler, demande-toi : est-ce du bien ? Sinon, tais-toi.'),
      ref: t('Bukhari 6018', 'البخاري 6018', 'Boukhari 6018') },
    { icon: 'self_improvement', color: '#7a6a4f', title: t('Do not get angry', 'لا تغضب', 'Ne te mets pas en colère'),
      ar: 'لَا تَغْضَبْ',
      meaning: t('Do not get angry.', 'لا تغضب.', 'Ne te mets pas en colère.'),
      tip: t('A man asked for advice and the Prophet ﷺ repeated: “Do not get angry.” Take a breath, say “Aʿūdhu bi-llāhi mina-sh-shayṭāni-r-rajīm”, and calm down.', 'طلب رجل النصيحة فكرّر النبي ﷺ: «لا تغضب». تنفّس بهدوء، وقل: أعوذ بالله من الشيطان الرجيم.', 'Un homme demanda conseil et le Prophète ﷺ répéta : « Ne te mets pas en colère. » Respire, dis « Aʿoûdhou billâhi mina-ch-chaytâni-r-rajîm » et calme-toi.'),
      ref: t('Bukhari 6116', 'البخاري 6116', 'Boukhari 6116') },
    { icon: 'diversity_1', color: '#993945', title: t('Love for others what you love for yourself', 'أحبّ لغيرك ما تحب لنفسك', 'Aime pour les autres ce que tu aimes pour toi'),
      ar: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
      meaning: t('None of you truly believes until he loves for his brother what he loves for himself.', 'لا يكمل إيمان أحدكم حتى يحب لأخيه ما يحب لنفسه.', 'Aucun de vous ne croit vraiment tant qu’il n’aime pas pour son frère ce qu’il aime pour lui-même.'),
      tip: t('Share your toys, be happy when your friend succeeds, and wish him good.', 'شارك ألعابك، وافرح بنجاح صديقك، وتمنَّ له الخير.', 'Partage tes jouets, réjouis-toi quand ton ami réussit et souhaite-lui du bien.'),
      ref: t('Bukhari 13', 'البخاري 13', 'Boukhari 13') },
    { icon: 'elderly', color: '#a8663e', title: t('Be kind to the young, respect the old', 'ارحم الصغير ووقّر الكبير', 'Sois doux avec les petits, respecte les grands'),
      ar: 'لَيْسَ مِنَّا مَنْ لَمْ يَرْحَمْ صَغِيرَنَا وَيُوَقِّرْ كَبِيرَنَا',
      meaning: t('He is not one of us who does not show mercy to our young and respect to our elders.', 'ليس على طريقتنا من لا يرحم الصغير ولا يحترم الكبير.', 'N’est pas des nôtres celui qui n’est pas miséricordieux envers nos petits et ne respecte pas nos aînés.'),
      tip: t('Be gentle with younger children, and give your seat and the first word to older people.', 'كن لطيفًا مع الأصغر منك، وقدّم الكبير في المجلس والكلام.', 'Sois doux avec les plus petits, et laisse ta place et la parole aux plus âgés.'),
      ref: t('Tirmidhi 1919 (sahih)', 'الترمذي 1919', 'Tirmidhi 1919 (sahih)') },
    { icon: 'door_front', color: '#5b4fa8', title: t('Ask permission before entering', 'استأذن قبل الدخول', 'Demande la permission avant d’entrer'),
      ar: 'الِاسْتِئْذَانُ ثَلَاثٌ، فَإِنْ أُذِنَ لَكَ وَإِلَّا فَارْجِعْ',
      meaning: t('Asking permission is three times: if you are allowed, enter; otherwise go back.', 'الاستئذان ثلاث مرات، فإن أُذن لك فادخل وإلا فارجع.', 'La demande de permission se fait trois fois : si on te le permet, entre ; sinon, repars.'),
      tip: t('Knock, say salam and wait, even at your parents’ bedroom door.', 'اطرق الباب وسلّم وانتظر، حتى عند غرفة والديك.', 'Frappe, salue et attends, même à la porte de la chambre de tes parents.'),
      ref: t('Muslim 2153', 'مسلم 2153', 'Mouslim 2153') },
    { icon: 'cleaning_services', color: '#2ca4ab', title: t('Remove harm from the road', 'أمِط الأذى عن الطريق', 'Enlève ce qui gêne sur le chemin'),
      ar: 'وَيُمِيطُ الْأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ',
      meaning: t('Removing something harmful from the road is a charity.', 'إزالة ما يؤذي الناس من الطريق صدقة.', 'Enlever ce qui nuit sur le chemin est une aumône.'),
      tip: t('Pick up a stone, glass or rubbish from the path, and never throw litter.', 'ارفع الحجر أو الزجاج أو القمامة من الطريق، ولا ترمِ الأوساخ.', 'Ramasse une pierre, du verre ou un déchet sur le chemin, et ne jette jamais rien par terre.'),
      ref: t('Bukhari 2989', 'البخاري 2989', 'Boukhari 2989') },
    { icon: 'pets', color: '#8a5a9e', title: t('Be kind to animals', 'ارفق بالحيوان', 'Sois bon avec les animaux'),
      ar: 'فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ',
      meaning: t('There is a reward for kindness to every living creature.', 'في الإحسان إلى كل كائن حي أجر.', 'Il y a une récompense pour la bonté envers tout être vivant.'),
      tip: t('A man gave water to a thirsty dog and Allah forgave him. Feed animals and never hurt them.', 'سقى رجل كلبًا عطشان فغفر الله له. أطعم الحيوان ولا تؤذه.', 'Un homme donna à boire à un chien assoiffé et Allah lui pardonna. Nourris les animaux et ne leur fais jamais de mal.'),
      ref: t('Bukhari 2363 · Muslim 2244', 'البخاري 2363 · مسلم 2244', 'Boukhari 2363 · Mouslim 2244') },
    { icon: 'clean_hands', color: '#1f7a8c', title: t('Keep clean', 'كن نظيفًا', 'Sois propre'),
      ar: 'الطُّهُورُ شَطْرُ الْإِيمَانِ',
      meaning: t('Purity is half of faith.', 'الطهارة نصف الإيمان.', 'La purification est la moitié de la foi.'),
      tip: t('Make wudu well, wash your hands, brush your teeth and keep your clothes clean.', 'أحسِن الوضوء، واغسل يديك، ونظّف أسنانك وثيابك.', 'Fais bien tes ablutions, lave-toi les mains, brosse-toi les dents et garde tes vêtements propres.'),
      ref: t('Muslim 223', 'مسلم 223', 'Mouslim 223') }
];

export class KidsadabApp extends KidsCards {
    static app = 'kidsadab';
    static cards = CARDS;
    static strings = kidsStrings({
        en: { title: 'Manners for kids', lead: 'One good manner per card: tap to see the hadith and what to do.', learnt: 'I do it!' },
        ar: { title: 'آداب الأطفال', lead: 'في كل بطاقة أدب جميل: اضغط لترى الحديث وما تفعله.', learnt: 'أفعله!' },
        fr: { title: 'Bonnes manières pour enfants', lead: 'Une bonne manière par carte : touche pour voir le hadith et ce qu’il faut faire.', learnt: 'Je le fais !' }
    });
}

customElements.get('kidsadab-app') || customElements.define('kidsadab-app', KidsadabApp);
