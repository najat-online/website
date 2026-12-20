import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Work and striving (العمل والسعي): no idleness, no laziness. The worth of work in the Quran and Sunnah, the
// prophets who worked, laziness and its cure, balance, and the duʿas against laziness and for work and exams.
const d = (text, ref) => ({ hadith: { text, ref } });

const DOC = {
    lead: t('“And say: Work, for Allah will see your work.” (9:105) Islam honours effort and seeks refuge from laziness: take the means, do it well, then rely on Allah.',
        '«وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ» (التوبة: ١٠٥). الإسلام يكرّم السعي ويستعيذ من الكسل: خذ بالأسباب، وأتقن، ثم توكّل على الله.',
        '« Et dis : Œuvrez, car Allah verra votre œuvre. » (9:105) L’islam honore l’effort et cherche refuge contre la paresse : prenez les moyens, faites bien, puis remettez-vous-en à Allah.'),
    sections: [
        {
            id: 'quran', icon: 'menu_book', title: t('Work in the Quran', 'العمل في القرآن', 'Le travail dans le Coran'),
            blocks: [
                { verse: [67, 15] },
                { verse: [62, 10] },
                { verse: [53, 39, 40] },
                { verse: [94, 7, 8] }
            ]
        },
        {
            id: 'sunnah', icon: 'history_edu', title: t('Work in the Sunnah', 'العمل في السنة', 'Le travail dans la Sunna'),
            blocks: [
                d(t('“No one has ever eaten better food than what he eats from the work of his hands; the Prophet of Allah Dawud ate from the work of his hands.”', '«مَا أَكَلَ أَحَدٌ طَعَامًا قَطُّ خَيْرًا مِنْ أَنْ يَأْكُلَ مِنْ عَمَلِ يَدِهِ، وَإِنَّ نَبِيَّ اللَّهِ دَاوُدَ عَلَيْهِ السَّلَامُ كَانَ يَأْكُلُ مِنْ عَمَلِ يَدِهِ».', '« Nul n’a jamais mangé meilleure nourriture que celle du travail de ses mains ; le prophète d’Allah Dawoud mangeait du travail de ses mains. »'), t('Bukhari 2072 (al-Miqdam)', 'البخاري ٢٠٧٢ (المقدام)', 'Boukhari 2072 (al-Miqdam)')),
                { list: [
                    t('“That one of you takes his rope and brings a bundle of firewood on his back to sell is better for him than begging people” (Bukhari 1471).', '«لَأَنْ يَأْخُذَ أَحَدُكُمْ حَبْلَهُ فَيَأْتِيَ بِحُزْمَةِ الْحَطَبِ عَلَى ظَهْرِهِ فَيَبِيعَهَا… خَيْرٌ لَهُ مِنْ أَنْ يَسْأَلَ النَّاسَ» (البخاري ١٤٧١).', '« Que l’un de vous prenne sa corde et rapporte un fagot de bois sur son dos pour le vendre vaut mieux pour lui que de mendier » (Boukhari 1471).'),
                    t('“Allah loves, when one of you does a work, that he does it well” (al-Bayhaqi, Shuʿab al-Iman 4929, graded hasan by al-Albani).', '«إِنَّ اللَّهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلًا أَنْ يُتْقِنَهُ» (البيهقي في شعب الإيمان ٤٩٢٩، وحسّنه الألباني).', '« Allah aime, quand l’un de vous fait un travail, qu’il le fasse bien » (al-Bayhaqi, Chouʿab al-Iman 4929, jugé bon par al-Albani).'),
                    t('“If the Hour comes while one of you has a palm seedling in his hand, let him plant it if he can” (Ahmad 12902, al-Bukhari in al-Adab al-Mufrad 479).', '«إِنْ قَامَتِ السَّاعَةُ وَفِي يَدِ أَحَدِكُمْ فَسِيلَةٌ، فَإِنِ اسْتَطَاعَ أَنْ لَا تَقُومَ حَتَّى يَغْرِسَهَا فَلْيَغْرِسْهَا» (أحمد ١٢٩٠٢، البخاري في الأدب المفرد ٤٧٩).', '« Si l’Heure arrive alors que l’un de vous tient une jeune pousse de palmier, qu’il la plante s’il le peut » (Ahmad 12902, al-Boukhari dans al-Adab al-Moufrad 479).'),
                    t('“Tie it, and rely on Allah” — said of a camel left untied in the name of trust (al-Tirmidhi 2517).', '«اعْقِلْهَا وَتَوَكَّلْ» (الترمذي ٢٥١٧).', '« Attache-la, et remets-t’en à Allah » — dit d’une chamelle laissée libre au nom de la confiance (at-Tirmidhi 2517).')] }
            ]
        },
        {
            id: 'prophets', icon: 'construction', title: t('The prophets worked', 'الأنبياء عملوا', 'Les prophètes travaillaient'),
            blocks: [
                { cards: [
                    { icon: 'pets', title: t('Shepherds', 'رعاة الغنم', 'Bergers'), text: t('“Allah sent no prophet who did not tend sheep” — and he ﷺ did so for the people of Mecca (Bukhari 2262).', '«مَا بَعَثَ اللَّهُ نَبِيًّا إِلَّا رَعَى الْغَنَمَ»، ورعاها ﷺ لأهل مكة (البخاري ٢٢٦٢).', '« Allah n’a envoyé aucun prophète qui n’ait gardé des moutons » — et lui ﷺ le fit pour les Mecquois (Boukhari 2262).') },
                    { icon: 'carpenter', title: t('Zakariyya, a carpenter', 'زكريا نجّاراً', 'Zakariyya, charpentier'), text: t('Muslim 2379.', 'مسلم ٢٣٧٩.', 'Mouslim 2379.') },
                    { icon: 'shield', title: t('Dawud, a smith', 'داود حدّاداً', 'Dawoud, forgeron'), text: t('“We taught him the making of armour for you” (21:80).', '«وَعَلَّمْنَاهُ صَنْعَةَ لَبُوسٍ لَكُمْ» (الأنبياء: ٨٠).', '« Nous lui apprîmes à fabriquer des cottes de mailles pour vous » (21:80).') },
                    { icon: 'storefront', title: t('The Prophet ﷺ, a trader', 'النبي ﷺ تاجراً', 'Le Prophète ﷺ, commerçant'), text: t('He traded with Khadija’s goods before the revelation, known as the Trustworthy.', 'تاجر في مال خديجة قبل البعثة، وعُرف بالأمين.', 'Il commerça avec les biens de Khadija avant la révélation, connu comme le Digne de confiance.') }] }
            ]
        },
        {
            id: 'laziness', icon: 'bedtime_off', title: t('Laziness and idleness', 'الكسل والخمول', 'La paresse et l’oisiveté'),
            blocks: [
                { verse: [4, 142] },
                { list: [
                    t('Laziness in prayer is a trait of the hypocrites (4:142): begin with the prayer, the rest follows.', 'الكسل عن الصلاة من صفات المنافقين (النساء: ١٤٢): فابدأ بالصلاة يتبعها الباقي.', 'La paresse dans la prière est un trait des hypocrites (4:142) : commencez par la prière, le reste suit.'),
                    t('“Two blessings many people lose: health and free time” (Bukhari 6412).', '«نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ» (البخاري ٦٤١٢).', '« Deux bienfaits que beaucoup gaspillent : la santé et le temps libre » (Boukhari 6412).'),
                    t('“Seize five before five: your youth before old age, health before illness, wealth before poverty, free time before busyness, and life before death” (al-Hakim 7846, graded sahih).', '«اغْتَنِمْ خَمْسًا قَبْلَ خَمْسٍ: شَبَابَكَ قَبْلَ هَرَمِكَ، وَصِحَّتَكَ قَبْلَ سَقَمِكَ، وَغِنَاكَ قَبْلَ فَقْرِكَ، وَفَرَاغَكَ قَبْلَ شُغْلِكَ، وَحَيَاتَكَ قَبْلَ مَوْتِكَ» (الحاكم ٧٨٤٦، وصحّحه).', '« Profite de cinq avant cinq : ta jeunesse avant ta vieillesse, ta santé avant ta maladie, ta richesse avant ta pauvreté, ton temps libre avant tes occupations, ta vie avant ta mort » (al-Hakim 7846, jugé authentique).'),
                    t('Wasting the morning: “O Allah, bless my community in its early mornings” (Abu Dawud 2606).', 'تضييع البكور: «اللَّهُمَّ بَارِكْ لِأُمَّتِي فِي بُكُورِهَا» (أبو داود ٢٦٠٦).', 'Gaspiller la matinée : « Ô Allah, bénis ma communauté dans ses matinées » (Abou Daoud 2606).'),
                    t('Reliance (tawakkul) is not giving up the means: that is helplessness, not trust (Muslim 2664: “and do not give up”).', 'التوكل لا يعني ترك الأسباب، فذلك عجز لا توكل (مسلم ٢٦٦٤: «وَلَا تَعْجَزْ»).', 'La confiance (tawakkoul) n’est pas l’abandon des moyens : c’est de l’impuissance, pas de la confiance (Mouslim 2664 : « et ne baisse pas les bras »).')] }
            ]
        },
        {
            id: 'cure', icon: 'bolt', title: t('Out of laziness, step by step', 'الخروج من الكسل خطوة خطوة', 'Sortir de la paresse, pas à pas'),
            blocks: [
                { steps: [
                    { title: t('Wake for Fajr', 'قم للفجر', 'Levez-vous pour le Fajr'), text: t('Remember Allah, make wudu, pray: the three knots of Shaytan are untied and you wake up lively (Bukhari 1142).', 'اذكر الله وتوضأ وصلِّ: تنحلّ عقد الشيطان الثلاث وتصبح نشيطاً (البخاري ١١٤٢).', 'Évoquez Allah, faites vos ablutions, priez : les trois nœuds de Satan se défont et vous vous levez alerte (Boukhari 1142).') },
                    { title: t('Make an intention', 'انوِ', 'Formulez une intention'), text: t('Work to feed your family, to be free of need and to help others: the work becomes worship (Bukhari 55).', 'اعمل لتنفق على أهلك وتستغني عن الناس وتعين غيرك، فيصير عملك عبادة (البخاري ٥٥).', 'Travaillez pour nourrir votre famille, ne dépendre de personne et aider autrui : le travail devient adoration (Boukhari 55).') },
                    { title: t('Begin small, and keep it up', 'ابدأ صغيراً وداوم', 'Commencez petit, et persévérez'), text: t('“The deeds most loved by Allah are the most constant, even if small” (Bukhari 6464).', '«أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ» (البخاري ٦٤٦٤).', '« Les œuvres les plus aimées d’Allah sont les plus constantes, même petites » (Boukhari 6464).') },
                    { title: t('Do it well', 'أتقن', 'Faites-le bien'), text: t('One task at a time, finished and done well; then the next (94:7).', 'مهمة واحدة في كل مرة، تُتمّها وتتقنها، ثم التي تليها (الشرح: ٧).', 'Une tâche à la fois, finie et bien faite ; puis la suivante (94:7).') },
                    { title: t('Rest, without idling', 'استرح دون خمول', 'Reposez-vous, sans oisiveté'), text: t('“Your body has a right over you, your eyes have a right, and your family has a right” (Bukhari 1975): sleep, the Sunnah midday nap and time with family give strength; endless screens take it.', '«فَإِنَّ لِجَسَدِكَ عَلَيْكَ حَقًّا، وَإِنَّ لِعَيْنِكَ عَلَيْكَ حَقًّا، وَإِنَّ لِزَوْجِكَ عَلَيْكَ حَقًّا» (البخاري ١٩٧٥): فالنوم والقيلولة ووقت الأهل قوة، والشاشات بلا حد تسلبها.', '« Ton corps a un droit sur toi, tes yeux ont un droit, et ta famille a un droit » (Boukhari 1975) : le sommeil, la sieste de la Sunna et le temps en famille donnent de la force ; les écrans sans fin la prennent.') },
                    { title: t('Then rely on Allah', 'ثم توكّل', 'Puis remettez-vous-en à Allah'), text: t('You owe the effort; the result is His (65:3).', 'عليك السعي وليس عليك إدراك النتائج (الطلاق: ٣).', 'L’effort vous revient ; le résultat est à Lui (65:3).') }] }
            ]
        },
        {
            id: 'duas', icon: 'volunteer_activism', title: t('Duʿas against laziness, for work and exams', 'أدعية للكسل والعمل والامتحان', 'Invocations contre la paresse, pour le travail et les examens'),
            blocks: [
                d(t('«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْهَرَمِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ» “O Allah, I seek refuge in You from helplessness and laziness, cowardice, old age and miserliness; I seek refuge in You from the punishment of the grave and the trials of life and death.”', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْهَرَمِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ».', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْهَرَمِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ» « Ô Allah, je cherche refuge auprès de Toi contre l’impuissance et la paresse, la lâcheté, la décrépitude et l’avarice ; contre le châtiment de la tombe et les épreuves de la vie et de la mort. »'), t('Bukhari 2823, Muslim 2706 (Anas)', 'البخاري ٢٨٢٣، مسلم ٢٧٠٦ (أنس)', 'Boukhari 2823, Mouslim 2706 (Anas)')),
                d(t('Every morning: «… رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ» “My Lord, I seek refuge in You from laziness and the misery of old age…”', 'في الصباح والمساء: «… رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ».', 'Chaque matin : «… رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ» « Seigneur, je cherche refuge auprès de Toi contre la paresse et les maux de la vieillesse… »'), t('Muslim 2723 (Ibn Masʿud), in the morning and evening adhkar', 'مسلم ٢٧٢٣ (ابن مسعود)، من أذكار الصباح والمساء', 'Mouslim 2723 (Ibn Masʿoud), dans les adhkar du matin et du soir')),
                d(t('For work, after Fajr: «اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا».', 'للعمل، بعد الفجر: «اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا».', 'Pour le travail, après le Fajr : «اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا».'), t('Ibn Majah 925 (Umm Salama)', 'ابن ماجه ٩٢٥ (أم سلمة)', 'Ibn Maja 925 (Oumm Salama)')),
                { p: t('Before an exam, or any hard task: “My Lord, expand my chest, ease my task, and untie the knot from my tongue so they understand my speech” (20:25–28), and «اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا» (Ibn Hibban 974).', 'قبل الامتحان أو أي أمر صعب: «رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي» (طه: ٢٥–٢٨)، و«اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا» (ابن حبان ٩٧٤).', 'Avant un examen, ou toute tâche difficile : « Seigneur, ouvre-moi ma poitrine, facilite-moi ma tâche, et dénoue ma langue afin qu’ils comprennent mes paroles » (20:25–28), et «اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا» (Ibn Hibban 974).') },
                { links: [{ href: '/al-muslim-fil-amal/', icon: 'work', label: t('At work and school', 'المسلم في العمل والدراسة', 'Au travail et à l’école') }, { href: '/adiyat-al-amal-wad-dirasa/', icon: 'work', label: t('All the duʿas for work and study', 'أدعية العمل والدراسة كلها', 'Toutes les invocations pour le travail et les études') }, { href: '/qalaq-ar-rizq/', icon: 'spa', label: t('Worry about provision', 'قلق الرزق', 'L’inquiétude pour la subsistance') }, { href: '/adab-al-istiqaz/', icon: 'alarm', label: t('Waking up', 'آداب الاستيقاظ', 'Au réveil') }] }
            ]
        },
        {
            id: 'check', icon: 'task_alt', title: t('Today', 'اليوم', 'Aujourd’hui'),
            blocks: [
                { check: { id: 'today', items: [
                    { text: t('Up for Fajr, and the morning not wasted', 'قمت للفجر ولم أضيّع البكور', 'Levé pour le Fajr, matinée non gaspillée') },
                    { text: t('I said the duʿa against laziness', 'قلت دعاء الاستعاذة من الكسل', 'J’ai dit l’invocation contre la paresse') },
                    { text: t('I finished my most important task, and did it well', 'أنجزت أهم مهامي وأتقنتها', 'J’ai fini ma tâche la plus importante, et bien') },
                    { text: t('I earned or learnt something lawful and useful', 'كسبت أو تعلّمت شيئاً حلالاً نافعاً', 'J’ai gagné ou appris quelque chose de licite et d’utile') },
                    { text: t('I rested without idling', 'استرحت دون خمول', 'Je me suis reposé sans oisiveté') }] } }
            ]
        }
    ]
};

makeGuideApp('amal', DOC, { ar: 'العمل والسعي', en: 'Work and striving', fr: 'Le travail et l’effort' }, { saveProgress });
