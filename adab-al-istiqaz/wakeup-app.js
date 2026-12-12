import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Waking up (آداب الاستيقاظ): the first words, the three knots of Shaytan, siwak, washing the hands and
// the nose, waking in the night, dreams, and Fajr. A checklist for the morning ends the guide.
const DOC = {
    lead: t('Sleep is the little death and waking a new life. Begin it with Allah: a word of praise, water, siwak and the Fajr prayer.',
        'النوم موتة صغرى، والاستيقاظ حياة جديدة. فابدأها بالله: حمدٌ وماءٌ وسواك وصلاة الفجر.',
        'Le sommeil est une petite mort et le réveil une vie nouvelle. Commencez-la avec Allah : une louange, de l’eau, le siwak et la prière du Fajr.'),
    sections: [
        {
            id: 'first', icon: 'wb_twilight', title: t('The first words', 'أول ما تقول', 'Les premiers mots'),
            blocks: [
                { hadith: { text: t('On waking he ﷺ said: «الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ» “Praise be to Allah who gave us life after He made us die, and to Him is the rising.”', 'كان ﷺ إذا استيقظ قال: «الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ».', 'Au réveil il ﷺ disait : «الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ» « Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et vers Lui est la résurrection. »'), ref: t('Bukhari 6312 (Hudhayfa)', 'البخاري ٦٣١٢ (حذيفة)', 'Boukhari 6312 (Houdhayfa)') } },
                { verse: [39, 42] },
                { p: t('Then wipe the sleep from your face with your hand, look at the sky and recite the last verses of Al ʿImran, from “In the creation of the heavens and the earth…” to the end (Bukhari 183, Muslim 763, Ibn ʿAbbas).', 'ثم امسح النوم عن وجهك بيدك، وانظر إلى السماء، واقرأ خواتيم آل عمران: «إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ…» إلى آخر السورة (البخاري ١٨٣، مسلم ٧٦٣، ابن عباس).', 'Puis essuyez le sommeil de votre visage avec la main, regardez le ciel et récitez la fin d’Al ʿImran, de « Dans la création des cieux et de la terre… » jusqu’à la fin (Boukhari 183, Mouslim 763, Ibn ʿAbbas).') },
                { verse: [3, 190, 191] }
            ]
        },
        {
            id: 'knots', icon: 'link_off', title: t('Untie the three knots', 'حلّ العقد الثلاث', 'Défaire les trois nœuds'),
            blocks: [
                { hadith: { text: t('“Shaytan ties three knots at the back of the head of one of you when he sleeps… If he wakes and remembers Allah, a knot is untied; if he makes wudu, a knot is untied; if he prays, the last knot is untied, and he wakes up lively and in good spirits. Otherwise he wakes up sluggish and in bad spirits.”', '«يَعْقِدُ الشَّيْطَانُ عَلَى قَافِيَةِ رَأْسِ أَحَدِكُمْ إِذَا هُوَ نَامَ ثَلَاثَ عُقَدٍ… فَإِنِ اسْتَيْقَظَ فَذَكَرَ اللَّهَ انْحَلَّتْ عُقْدَةٌ، فَإِنْ تَوَضَّأَ انْحَلَّتْ عُقْدَةٌ، فَإِنْ صَلَّى انْحَلَّتْ عُقْدَةٌ، فَأَصْبَحَ نَشِيطًا طَيِّبَ النَّفْسِ، وَإِلَّا أَصْبَحَ خَبِيثَ النَّفْسِ كَسْلَانَ».', '« Satan noue trois nœuds sur la nuque de l’un de vous quand il dort… S’il se réveille et mentionne Allah, un nœud se défait ; s’il fait ses ablutions, un nœud se défait ; s’il prie, le dernier se défait, et il se lève alerte et de bonne humeur. Sinon, il se lève lourd et de mauvaise humeur. »'), ref: t('Bukhari 1142, Muslim 776 (Abu Hurayra)', 'البخاري ١١٤٢، مسلم ٧٧٦ (أبو هريرة)', 'Boukhari 1142, Mouslim 776 (Abou Hourayra)') } },
                { steps: [
                    { title: t('Remember Allah', 'اذكر الله', 'Mentionnez Allah'), text: t('The duʿa of waking: the first knot.', 'دعاء الاستيقاظ: العقدة الأولى.', 'L’invocation du réveil : le premier nœud.') },
                    { title: t('Make wudu', 'توضأ', 'Faites vos ablutions'), text: t('The second knot.', 'العقدة الثانية.', 'Le deuxième nœud.') },
                    { title: t('Pray', 'صلِّ', 'Priez'), text: t('Two rakʿas of the night, or the Sunnah of Fajr: the third.', 'ركعتان من الليل أو سنة الفجر: العقدة الثالثة.', 'Deux rakʿas de nuit, ou la sunna du Fajr : le troisième.') }] }
            ]
        },
        {
            id: 'clean', icon: 'water_drop', title: t('Siwak, hands and nose', 'السواك واليدان والأنف', 'Siwak, mains et nez'),
            blocks: [
                { list: [
                    t('When he ﷺ rose at night he cleaned his mouth with the siwak (Bukhari 245, Muslim 255).', 'كان ﷺ إذا قام من الليل يشوص فاه بالسواك (البخاري ٢٤٥، مسلم ٢٥٥).', 'Quand il ﷺ se levait la nuit, il se nettoyait la bouche au siwak (Boukhari 245, Mouslim 255).'),
                    t('Wash your hands three times before putting them in a vessel: “for none of you knows where his hand spent the night” (Bukhari 162, Muslim 278).', 'اغسل يديك ثلاثاً قبل أن تدخلهما في الإناء، «فَإِنَّ أَحَدَكُمْ لَا يَدْرِي أَيْنَ بَاتَتْ يَدُهُ» (البخاري ١٦٢، مسلم ٢٧٨).', 'Lavez-vous les mains trois fois avant de les plonger dans un récipient : « car nul ne sait où sa main a passé la nuit » (Boukhari 162, Mouslim 278).'),
                    t('Rinse and blow your nose three times, “for Shaytan spends the night in its passages” (Bukhari 3295, Muslim 238).', 'استنثر ثلاثاً، «فَإِنَّ الشَّيْطَانَ يَبِيتُ عَلَى خَيَاشِيمِهِ» (البخاري ٣٢٩٥، مسلم ٢٣٨).', 'Rincez et mouchez le nez trois fois, « car Satan passe la nuit dans ses narines » (Boukhari 3295, Mouslim 238).')] },
                { links: [{ href: '/al-wudu/', icon: 'water_drop', label: t('Wudu step by step', 'الوضوء خطوة خطوة', 'Les ablutions pas à pas') }] }
            ]
        },
        {
            id: 'night', icon: 'nights_stay', title: t('Waking in the night', 'إذا تعارّ من الليل', 'Réveillé dans la nuit'),
            blocks: [
                { hadith: { text: t('“Whoever wakes at night and says: «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» then says «اللَّهُمَّ اغْفِرْ لِي» or makes a duʿa, he is answered; and if he makes wudu and prays, his prayer is accepted.”', '«مَنْ تَعَارَّ مِنَ اللَّيْلِ فَقَالَ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، ثُمَّ قَالَ: اللَّهُمَّ اغْفِرْ لِي، أَوْ دَعَا، اسْتُجِيبَ لَهُ، فَإِنْ تَوَضَّأَ وَصَلَّى قُبِلَتْ صَلَاتُهُ».', '« Celui qui se réveille la nuit et dit : «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» puis dit «اللَّهُمَّ اغْفِرْ لِي» ou invoque, il est exaucé ; s’il fait ses ablutions et prie, sa prière est acceptée. »'), ref: t('Bukhari 1154 (ʿUbada ibn al-Samit)', 'البخاري ١١٥٤ (عبادة بن الصامت)', 'Boukhari 1154 (ʿOubada ibn as-Samit)') } },
                { steps: [
                    { title: t('Say the words of waking', 'قل ذكر التعارّ', 'Dire les mots du réveil'), text: t('Then ask: “O Allah, forgive me”, or any duʿa — it is answered.', 'ثم قل: «اللهم اغفر لي» أو ادعُ بما شئت، يُستجب لك.', 'Puis demandez : « Ô Allah, pardonne-moi », ou toute invocation — elle est exaucée.') },
                    { title: t('Wudu, then two light rakʿas', 'توضأ ثم ركعتين خفيفتين', 'Ablutions, puis deux rakʿas légères'), text: t('“When one of you gets up at night, let him begin his prayer with two light rakʿas” (Muslim 768).', '«إِذَا قَامَ أَحَدُكُمْ مِنَ اللَّيْلِ فَلْيَفْتَتِحْ صَلَاتَهُ بِرَكْعَتَيْنِ خَفِيفَتَيْنِ» (مسلم ٧٦٨).', '« Quand l’un de vous se lève la nuit, qu’il commence sa prière par deux rakʿas légères » (Mouslim 768).') },
                    { title: t('Pray two by two, then the Witr', 'مثنى مثنى ثم الوتر', 'Deux par deux, puis le Witr'), text: t('As much as you can, and a real duʿa in the prostration; close with the Witr if you have not prayed it.', 'ما استطعت، مع دعاء حقيقي في السجود، واختم بالوتر إن لم تكن أوترت.', 'Autant que possible, avec une vraie invocation en prosternation ; finissez par le Witr si vous ne l’avez pas prié.') }
                ] },
                { links: [{ href: '/qiyam-al-layl/#tahajjud', icon: 'mode_night', label: t('Night prayer', 'قيام الليل', 'La prière de la nuit') }] },
                { tip: t('The last third of the night is the time of the descent: a short Tahajjud and a duʿa then are worth more than long hours awake. The Bedtime companion shows when it begins.', 'الثلث الأخير وقت النزول الإلهي: قليل من التهجد ودعاء فيه خير من سهر طويل. ويُريك «رفيق النوم» متى يبدأ.', 'Le dernier tiers de la nuit est le moment de la descente : un court Tahajjud et une invocation valent mieux que de longues veilles. Le Compagnon du coucher indique quand il commence.') }
            ]
        },
        {
            id: 'dreams', icon: 'cloud', title: t('Dreams', 'الرؤى والأحلام', 'Les rêves'),
            blocks: [
                { cards: [
                    { icon: 'sentiment_satisfied', title: t('A good dream', 'الرؤيا الصالحة', 'Un bon rêve'), text: t('It is from Allah: praise Him and tell it only to those you love (Bukhari 6985, 7044).', 'من الله: فاحمد الله عليها، ولا تحدّث بها إلا من تحب (البخاري ٦٩٨٥، ٧٠٤٤).', 'Il vient d’Allah : louez-Le et ne le racontez qu’à ceux que vous aimez (Boukhari 6985, 7044).') },
                    { icon: 'sentiment_dissatisfied', title: t('A bad dream', 'الحلم المكروه', 'Un mauvais rêve'), text: t('It is from Shaytan: spit lightly to your left three times, seek refuge in Allah from Shaytan and from its evil three times, turn onto your other side, tell no one — it will not harm you; or get up and pray (Muslim 2261, 2262, 2263).', 'من الشيطان: انفث عن يسارك ثلاثاً، واستعذ بالله من الشيطان ومن شرها ثلاثاً، وتحوّل عن جنبك، ولا تحدّث بها أحداً فإنها لا تضرك، أو قم فصلِّ (مسلم ٢٢٦١، ٢٢٦٢، ٢٢٦٣).', 'Il vient de Satan : crachotez trois fois à gauche, cherchez refuge auprès d’Allah contre Satan et son mal trois fois, changez de côté, n’en parlez à personne — il ne vous nuira pas ; ou levez-vous et priez (Mouslim 2261, 2262, 2263).') }] }
            ]
        },
        {
            id: 'fajr', icon: 'mosque', title: t('Fajr and the blessed morning', 'الفجر وبركة البكور', 'Le Fajr et le matin béni'),
            blocks: [
                { list: [
                    t('“The two rakʿas of Fajr are better than the world and all it holds” (Muslim 725).', '«رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا» (مسلم ٧٢٥).', '« Les deux rakʿas du Fajr valent mieux que ce bas monde et ce qu’il contient » (Mouslim 725).'),
                    t('“Whoever prays the morning prayer is under the protection of Allah” (Muslim 657).', '«مَنْ صَلَّى الصُّبْحَ فَهُوَ فِي ذِمَّةِ اللَّهِ» (مسلم ٦٥٧).', '« Celui qui prie la prière du matin est sous la protection d’Allah » (Mouslim 657).'),
                    t('“O Allah, bless my community in its early mornings” (Abu Dawud 2606, al-Tirmidhi 1212): begin your work early.', '«اللَّهُمَّ بَارِكْ لِأُمَّتِي فِي بُكُورِهَا» (أبو داود ٢٦٠٦، الترمذي ١٢١٢): فابدأ عملك باكراً.', '« Ô Allah, bénis ma communauté dans ses matinées » (Abou Daoud 2606, at-Tirmidhi 1212) : commencez tôt votre travail.'),
                    t('After Fajr, the morning adhkar until sunrise.', 'وبعد الفجر أذكار الصباح إلى طلوع الشمس.', 'Après le Fajr, les invocations du matin jusqu’au lever du soleil.')] },
                { links: [{ href: '/adhkar-as-sabah/', icon: 'brightness_7', label: t('Morning adhkar', 'أذكار الصباح', 'Invocations du matin') }, { href: '/rafiq-an-nawm/', icon: 'bedtime', label: t('Bedtime companion', 'رفيق النوم', 'Compagnon du coucher') }] }
            ]
        },
        {
            id: 'check', icon: 'task_alt', title: t('This morning', 'صباح اليوم', 'Ce matin'),
            blocks: [
                { check: { id: 'morning', items: [
                    { text: t('The duʿa of waking', 'دعاء الاستيقاظ', 'L’invocation du réveil'),
                      opens: [{ hadith: ['bukhari', 6312], label: t('The duʿa', 'الدعاء', 'L’invocation') }, { verse: [3, 190, 200], label: t('End of Al ʿImran', 'خواتيم آل عمران', 'Fin d’Al ʿImran') }] },
                    { text: t('Wiped my face, looked at the sky', 'مسحت وجهي ونظرت إلى السماء', 'Essuyé mon visage, regardé le ciel'), tag: 'sunnah' },
                    { text: t('Siwak', 'السواك', 'Le siwak'), tag: 'sunnah' },
                    { text: t('Washed my hands and nose three times', 'غسلت يدي واستنثرت ثلاثاً', 'Lavé mains et nez trois fois') },
                    { text: t('Wudu', 'الوضوء', 'Les ablutions') },
                    { text: t('The Sunnah of Fajr', 'سنة الفجر', 'La sunna du Fajr'), tag: 'sunnah',
                      opens: [{ hadith: ['muslim', 725], label: t('Its virtue', 'فضلها', 'Son mérite') }, { href: '/as-sunan-ar-rawatib/#fajr', icon: 'wb_twilight', label: t('How to pray it', 'كيف تصليها', 'Comment la prier') }] },
                    { text: t('Fajr on time', 'الفجر في وقته', 'Le Fajr à l’heure') },
                    { text: t('Morning adhkar', 'أذكار الصباح', 'Invocations du matin') }] } }
            ]
        }
    ]
};

makeGuideApp('wakeup', DOC, { ar: 'آداب الاستيقاظ', en: 'Waking up', fr: 'Au réveil' }, { saveProgress });
