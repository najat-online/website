import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Good character and good habits: Islam as discipline and ethics brought by the Prophet ﷺ — the day
// in order, the tongue, people, cleanliness — and habits to build, a little and always.
// Hadith wording checked in /api/hadith (except al-Adab al-Mufrad, not hosted); Muslim by its usual numbers.
const DOC = {
    lead: t('Islam is worship, and it is also character and discipline: a way of living the Prophet ﷺ brought and lived. Small good habits, kept every day.',
        'الإسلام عبادة، وهو أيضاً خُلُقٌ وانضباط: منهج حياة جاء به النبي ﷺ وعاشه. عادات حسنة صغيرة، تُحفظ كل يوم.',
        'L’islam est adoration, et aussi caractère et discipline : une manière de vivre que le Prophète ﷺ a apportée et vécue. De petites bonnes habitudes, gardées chaque jour.'),
    sections: [
        {
            id: 'character', icon: 'favorite', title: t('Sent to perfect good character', 'بُعث ليتمّم صالح الأخلاق', 'Envoyé pour parfaire le bon caractère'),
            blocks: [
                { verse: [68, 4] },
                { hadith: { text: t('“I was sent only to perfect good character.”', '«إِنَّمَا بُعِثْتُ لِأُتَمِّمَ صَالِحَ الْأَخْلَاقِ».', '« Je n’ai été envoyé que pour parfaire le bon caractère. »'),
                    ref: t('al-Bukhari, al-Adab al-Mufrad 273; Ahmad', 'البخاري في الأدب المفرد ٢٧٣؛ أحمد', 'al-Boukhari, al-Adab al-Moufrad 273 ; Ahmad') } },
                { hadith: { text: t('ʿAʾisha was asked about his character. She said: “The character of the Prophet of Allah ﷺ was the Quran.”', 'سُئلت عائشة عن خلقه فقالت: «فَإِنَّ خُلُقَ نَبِيِّ اللَّهِ ﷺ كَانَ الْقُرْآنَ».', 'On interrogea ʿAʾicha sur son caractère. Elle dit : « Le caractère du Prophète d’Allah ﷺ était le Coran. »'),
                    ref: t('Muslim 746', 'مسلم ٧٤٦', 'Mouslim 746') } },
                { hadith: { text: t('“The best of you are those with the best character.”', '«إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلاَقًا».', '« Les meilleurs d’entre vous sont ceux qui ont le meilleur caractère. »'), ref: t('Bukhari 3559', 'البخاري ٣٥٥٩', 'Boukhari 3559') } },
                { hadith: { text: t('“Nothing is heavier in the believer’s scale on the Day of Resurrection than good character, and Allah hates the shameless, foul-mouthed person.”', '«مَا شَيْءٌ أَثْقَلُ فِي مِيزَانِ الْمُؤْمِنِ يَوْمَ الْقِيَامَةِ مِنْ خُلُقٍ حَسَنٍ، وَإِنَّ اللَّهَ لَيَبْغَضُ الْفَاحِشَ الْبَذِيءَ».', '« Rien n’est plus lourd dans la balance du croyant au Jour de la Résurrection que le bon caractère, et Allah déteste l’obscène grossier. »'), ref: t('Tirmidhi 2002 (hasan sahih)', 'الترمذي ٢٠٠٢ (حسن صحيح)', 'at-Tirmidhi 2002 (hasan sahih)') } }
            ]
        },
        {
            id: 'discipline', icon: 'trending_up', title: t('Discipline: a little, always', 'الانضباط: قليل دائم', 'La discipline : peu, mais toujours'),
            blocks: [
                { hadith: { text: t('“The deeds most loved by Allah are the most constant, even if small.”', '«أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ».', '« Les œuvres les plus aimées d’Allah sont les plus constantes, même si elles sont peu nombreuses. »'), ref: t('Bukhari 6464', 'البخاري ٦٤٦٤', 'Boukhari 6464') } },
                { hadith: { text: t('“The strong believer is better and more loved by Allah than the weak believer, and there is good in both. Be keen on what benefits you, seek Allah’s help, and do not give up…”', '«الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ، احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلاَ تَعْجِزْ…»', '« Le croyant fort est meilleur et plus aimé d’Allah que le croyant faible, et il y a du bien en chacun. Attache-toi à ce qui te profite, demande l’aide d’Allah et ne baisse pas les bras… »'), ref: t('Muslim 2664', 'مسلم ٢٦٦٤', 'Mouslim 2664') } },
                { hadith: { text: t('“Two blessings many people lose out on: health and free time.”', '«نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ».', '« Deux bienfaits dont beaucoup de gens sont lésés : la santé et le temps libre. »'), ref: t('Bukhari 6412', 'البخاري ٦٤١٢', 'Boukhari 6412') } },
                { tip: t('Start with one habit, keep it until it is easy, then add another. Constancy matters more than quantity.', 'ابدأ بعادة واحدة والزمها حتى تسهل، ثم أضف غيرها. فالمداومة أهم من الكثرة.', 'Commencez par une habitude, gardez-la jusqu’à ce qu’elle devienne facile, puis ajoutez-en une autre. La constance compte plus que la quantité.') }
            ]
        },
        {
            id: 'day', icon: 'wb_sunny', title: t('A day in order', 'يومٌ منظّم', 'Une journée en ordre'),
            blocks: [
                { steps: [
                    { title: t('Rise early', 'بكّر', 'Levez-vous tôt'), text: t('“O Allah, bless my community in its early mornings.” (Abu Dawud 2606; Tirmidhi 1212)', '«اللَّهُمَّ بَارِكْ لأُمَّتِي فِي بُكُورِهَا» (أبو داود ٢٦٠٦؛ الترمذي ١٢١٢).', '« Ô Allah, bénis ma communauté dans ses premières heures. » (Abou Daoud 2606 ; Tirmidhi 1212)') },
                    { title: t('Pray on time', 'صلِّ في الوقت', 'Priez à l’heure'), text: t('Asked which deed is most loved by Allah, he ﷺ said: “The prayer at its time”, then kindness to parents. (Bukhari 527)', 'سُئل ﷺ: أي العمل أحب إلى الله؟ قال: «الصَّلاَةُ عَلَى وَقْتِهَا»، ثم بر الوالدين (البخاري ٥٢٧).', 'Interrogé sur l’œuvre la plus aimée d’Allah, il ﷺ dit : « La prière à son heure », puis la bonté envers les parents. (Boukhari 527)') },
                    { title: t('Work well', 'أتقن عملك', 'Travaillez bien'), text: t('Be on time, keep your word, and do your work as if Allah sees it — because He does.', 'كن في موعدك، وأوفِ بكلمتك، واعمل عملك كأن الله يراه، فإنه يراه.', 'Soyez à l’heure, tenez parole, et faites votre travail comme si Allah le voyait — car Il le voit.') },
                    { title: t('Eat with measure', 'كُل باعتدال', 'Mangez avec mesure'), text: t('“Say bismillah, eat with your right hand and eat from what is in front of you.” (Bukhari 5376) — “No one fills a vessel worse than his stomach.” (Tirmidhi 2380)', '«سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ» (البخاري ٥٣٧٦)، و«مَا مَلأَ آدَمِيٌّ وِعَاءً شَرًّا مِنْ بَطْنٍ» (الترمذي ٢٣٨٠).', '« Dis bismillah, mange de ta main droite et mange de ce qui est devant toi. » (Boukhari 5376) — « Aucun homme ne remplit de récipient pire que son ventre. » (Tirmidhi 2380)') },
                    { title: t('Sleep early', 'نم مبكراً', 'Couchez-vous tôt'), text: t('He ﷺ disliked sleeping before ʿIsha and talking after it. (Bukhari 568)', 'كان ﷺ يكره النوم قبل العشاء والحديث بعدها (البخاري ٥٦٨).', 'Il ﷺ n’aimait pas dormir avant ʿIcha ni parler après. (Boukhari 568)') }] },
                { links: [{ href: '/as-suhba/', icon: 'groups', label: t('Friendship', 'الصحبة', 'L’amitié') }, { href: '/islah-dhat-al-bayn/', icon: 'handshake', label: t('Making peace', 'إصلاح ذات البين', 'Faire la paix') }, 
                    { href: '/adhkar-as-sabah-wal-masa/', icon: 'wb_twilight', label: t('Morning & evening adhkar', 'أذكار الصباح والمساء', 'Adhkar du matin et du soir') },
                    { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') },
                    { href: '/at-tadhkirat/', icon: 'notifications_active', label: t('Reminders', 'التذكيرات', 'Rappels') }] }
            ]
        },
        {
            id: 'tongue', icon: 'record_voice_over', title: t('The tongue', 'اللسان', 'La langue'),
            blocks: [
                { hadith: { text: t('“Whoever believes in Allah and the Last Day, let him say what is good or keep silent.”', '«مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ».', '« Que celui qui croit en Allah et au Jour dernier dise du bien ou se taise. »'), ref: t('Bukhari 6018', 'البخاري ٦٠١٨', 'Boukhari 6018') } },
                { hadith: { text: t('“Part of the excellence of a person’s Islam is leaving what does not concern him.”', '«مِنْ حُسْنِ إِسْلاَمِ الْمَرْءِ تَرْكُهُ مَا لاَ يَعْنِيهِ».', '« Fait partie de l’excellence de l’islam d’une personne de délaisser ce qui ne la regarde pas. »'), ref: t('Tirmidhi 2317', 'الترمذي ٢٣١٧', 'Tirmidhi 2317') } },
                { hadith: { text: t('“Truthfulness leads to righteousness, and righteousness leads to Paradise… and lying leads to wickedness, and wickedness leads to the Fire.”', '«إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ… وَإِنَّ الْكَذِبَ يَهْدِي إِلَى الْفُجُورِ، وَإِنَّ الْفُجُورَ يَهْدِي إِلَى النَّارِ».', '« La véracité mène à la piété, et la piété mène au Paradis… et le mensonge mène à la perversion, et la perversion mène au Feu. »'), ref: t('Bukhari 6094', 'البخاري ٦٠٩٤', 'Boukhari 6094') } },
                { hadith: { text: t('“The signs of a hypocrite are three: when he speaks he lies, when he promises he breaks it, and when he is trusted he betrays.”', '«آيَةُ الْمُنَافِقِ ثَلاَثٌ: إِذَا حَدَّثَ كَذَبَ، وَإِذَا وَعَدَ أَخْلَفَ، وَإِذَا اؤْتُمِنَ خَانَ».', '« Les signes de l’hypocrite sont trois : quand il parle il ment, quand il promet il manque à sa promesse, et quand on lui confie quelque chose il trahit. »'), ref: t('Bukhari 33', 'البخاري ٣٣', 'Boukhari 33') } }
            ]
        },
        {
            id: 'people', icon: 'diversity_3', title: t('With people', 'مع الناس', 'Avec les gens'),
            blocks: [
                { hadith: { text: t('“Your smile in the face of your brother is charity for you.”', '«تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ».', '« Ton sourire au visage de ton frère est pour toi une aumône. »'), ref: t('Tirmidhi 1956', 'الترمذي ١٩٥٦', 'Tirmidhi 1956') } },
                { hadith: { text: t('“Gentleness is not in anything except that it adorns it, and it is not removed from anything except that it disfigures it.”', '«إِنَّ الرِّفْقَ لاَ يَكُونُ فِي شَيْءٍ إِلاَّ زَانَهُ، وَلاَ يُنْزَعُ مِنْ شَيْءٍ إِلاَّ شَانَهُ».', '« La douceur n’est en rien sans l’embellir, et elle n’est ôtée de rien sans l’enlaidir. »'), ref: t('Muslim 2594', 'مسلم ٢٥٩٤', 'Mouslim 2594') } },
                { hadith: { text: t('A man asked for advice. He ﷺ said: “Do not get angry”, and repeated it several times: “Do not get angry.” — “The strong one is not the one who throws others down; the strong one is he who controls himself when angry.”', 'قال رجل: أوصني. قال ﷺ: «لاَ تَغْضَبْ»، فردّد مراراً: «لاَ تَغْضَبْ» (البخاري ٦١١٦)، و«لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ».', 'Un homme demanda un conseil. Il ﷺ dit : « Ne te mets pas en colère », et le répéta plusieurs fois : « Ne te mets pas en colère. » — « Le fort n’est pas celui qui terrasse les autres ; le fort est celui qui se maîtrise dans la colère. »'), ref: t('Bukhari 6116; Bukhari 6114', 'البخاري ٦١١٦؛ البخاري ٦١١٤', 'Boukhari 6116 ; Boukhari 6114') } },
                { hadith: { text: t('“Jibril kept advising me about the neighbour until I thought he would make him an heir.”', '«مَا زَالَ جِبْرِيلُ يُوصِينِي بِالْجَارِ حَتَّى ظَنَنْتُ أَنَّهُ سَيُوَرِّثُهُ».', '« Jibril n’a cessé de me recommander le voisin au point que j’ai cru qu’il allait le faire hériter. »'), ref: t('Bukhari 6015', 'البخاري ٦٠١٥', 'Boukhari 6015') } }
            ]
        },
        {
            id: 'clean', icon: 'clean_hands', title: t('Cleanliness', 'النظافة', 'La propreté'),
            blocks: [
                { hadith: { text: t('“Purity is half of faith…”', '«الطُّهُورُ شَطْرُ الإِيمَانِ…»', '« La purification est la moitié de la foi… »'), ref: t('Muslim 223', 'مسلم ٢٢٣', 'Mouslim 223') } },
                { list: [
                    t('The siwak: “Were it not too hard on my community, I would have ordered them to use the siwak with every prayer.” (Bukhari 887)', 'السواك: «لَوْلاَ أَنْ أَشُقَّ عَلَى أُمَّتِي ـ أَوْ عَلَى النَّاسِ ـ لأَمَرْتُهُمْ بِالسِّوَاكِ مَعَ كُلِّ صَلاَةٍ» (البخاري ٨٨٧).', 'Le siwak : « Si ce n’était trop pénible pour ma communauté, je leur aurais ordonné le siwak à chaque prière. » (Boukhari 887)'),
                    t('The fitra: cutting the nails, trimming the moustache, removing the hair of the armpits and the pubic area. (Bukhari 5889)', 'خصال الفطرة: تقليم الأظفار، وقصّ الشارب، ونتف الإبط، والاستحداد (البخاري ٥٨٨٩).', 'La fitra : couper les ongles, tailler la moustache, épiler les aisselles et raser le pubis. (Boukhari 5889)'),
                    t('Clean clothes, a clean home, a clean street: removing harm from the road is a branch of faith (Muslim 35).', 'نظافة الثوب والبيت والطريق، وإماطة الأذى عن الطريق شعبة من الإيمان (مسلم ٣٥).', 'Des vêtements, une maison et une rue propres : ôter ce qui gêne du chemin est une branche de la foi (Mouslim 35).')] }
            ]
        },
        {
            id: 'habits', icon: 'self_improvement', title: t('Habits to build', 'عادات تبنيها', 'Des habitudes à construire'),
            blocks: [
                { p: t('Tick the habits you keep. Build them one at a time.', 'علّم على العادات التي تحافظ عليها، وابنِها واحدةً واحدة.', 'Cochez les habitudes que vous gardez. Construisez-les une à une.') },
                { check: { id: 'akhlaq.habits', items: [
                    { text: t('The five prayers on time', 'الصلوات الخمس في وقتها', 'Les cinq prières à l’heure') },
                    { text: t('A page of Quran every day', 'صفحة من القرآن كل يوم', 'Une page de Coran chaque jour') },
                    { text: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Les adhkar du matin et du soir') },
                    { text: t('Up early, to bed early', 'البكور في الاستيقاظ والنوم', 'Tôt levé, tôt couché') },
                    { text: t('Truth in every word, and every promise kept', 'الصدق في كل كلمة، والوفاء بكل وعد', 'La vérité dans chaque parole, et chaque promesse tenue') },
                    { text: t('No anger: silence, then wudu', 'لا غضب: سكوتٌ ثم وضوء', 'Pas de colère : le silence, puis les ablutions') },
                    { text: t('A smile and salam for everyone', 'ابتسامة وسلام على كل أحد', 'Un sourire et un salam pour chacun') },
                    { text: t('Call your parents, visit your family', 'اتصل بوالديك وصِل رحمك', 'Appelez vos parents, rendez visite à votre famille') },
                    { text: t('A small charity every day', 'صدقة صغيرة كل يوم', 'Une petite aumône chaque jour') },
                    { text: t('Less screen, more useful time', 'شاشة أقل، ووقت نافع أكثر', 'Moins d’écran, plus de temps utile') }] } }
            ]
        }
    ]
};

makeGuideApp('akhlaq', DOC, { ar: 'الأخلاق والعادات الحسنة', en: 'Good character & habits', fr: 'Bon caractère et bonnes habitudes' }, { saveProgress });
