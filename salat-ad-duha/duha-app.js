import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Duha prayer (صلاة الضحى): its virtue, its time, how many rakʿas, al-ishraq, and a checklist.
const DOC = {
    lead: t('Two rakʿas in the morning that stand for a charity from every joint of your body: the prayer of those who turn back to Allah.',
        'ركعتان في الضحى تجزئان عن صدقة كل مفصل من جسدك: صلاة الأوّابين.',
        'Deux rakʿas le matin qui valent une aumône pour chaque articulation du corps : la prière de ceux qui reviennent à Allah.'),
    sections: [
        {
            id: 'virtue', icon: 'workspace_premium', title: t('Its virtue', 'فضلها', 'Son mérite'),
            blocks: [
                { hadith: { text: t('“Every morning a charity is due from every joint of each of you: every tasbih is a charity, every tahmid a charity, every tahlil a charity, every takbir a charity, enjoining good is a charity, forbidding evil is a charity — and two rakʿas of Duha suffice for all of that.”', '«يُصْبِحُ عَلَى كُلِّ سُلَامَى مِنْ أَحَدِكُمْ صَدَقَةٌ: فَكُلُّ تَسْبِيحَةٍ صَدَقَةٌ، وَكُلُّ تَحْمِيدَةٍ صَدَقَةٌ، وَكُلُّ تَهْلِيلَةٍ صَدَقَةٌ، وَكُلُّ تَكْبِيرَةٍ صَدَقَةٌ، وَأَمْرٌ بِالْمَعْرُوفِ صَدَقَةٌ، وَنَهْيٌ عَنِ الْمُنْكَرِ صَدَقَةٌ، وَيُجْزِئُ مِنْ ذَلِكَ رَكْعَتَانِ يَرْكَعُهُمَا مِنَ الضُّحَى».', '« Chaque matin, une aumône est due pour chaque articulation de chacun de vous : chaque tasbih est une aumône, chaque tahmid une aumône, chaque tahlil une aumône, chaque takbir une aumône, ordonner le bien est une aumône, interdire le mal est une aumône — et deux rakʿas de Douha suffisent pour tout cela. »'), ref: t('Muslim 720 (Abu Dharr)', 'مسلم ٧٢٠ (أبو ذر)', 'Mouslim 720 (Abou Dharr)') } },
                { hadith: { text: t('“My close friend ﷺ advised me to do three things: fasting three days every month, the two rakʿas of Duha, and praying Witr before I sleep.”', '«أَوْصَانِي خَلِيلِي ﷺ بِثَلَاثٍ: صِيَامِ ثَلَاثَةِ أَيَّامٍ مِنْ كُلِّ شَهْرٍ، وَرَكْعَتَيِ الضُّحَى، وَأَنْ أُوتِرَ قَبْلَ أَنْ أَنَامَ».', '« Mon ami intime ﷺ m’a recommandé trois choses : jeûner trois jours chaque mois, les deux rakʿas du Douha, et prier le Witr avant de dormir. »'), ref: t('Bukhari 1981, Muslim 721 (Abu Hurayra)', 'البخاري ١٩٨١، مسلم ٧٢١ (أبو هريرة)', 'Boukhari 1981, Mouslim 721 (Abou Hourayra)') } }
            ]
        },
        {
            id: 'time', icon: 'schedule', title: t('Its time', 'وقتها', 'Son heure'),
            blocks: [
                { cards: [
                    { icon: 'wb_twilight', title: t('Begins', 'يبدأ', 'Commence'), text: t('When the sun has risen the height of a spear, about 15–20 minutes after sunrise.', 'إذا ارتفعت الشمس قيد رمح، نحو ١٥–٢٠ دقيقة بعد الشروق.', 'Quand le soleil s’est élevé de la hauteur d’une lance, environ 15 à 20 minutes après le lever.') },
                    { icon: 'light_mode', title: t('Best', 'أفضله', 'Le meilleur moment'), text: t('When the morning heat rises: “The prayer of those who turn back to Allah is when the young camels feel the heat of the sand” (Muslim 748).', 'إذا اشتد حرّ الضحى: «صَلَاةُ الْأَوَّابِينَ حِينَ تَرْمَضُ الْفِصَالُ» (مسلم ٧٤٨).', 'Quand la chaleur du matin monte : « La prière de ceux qui reviennent à Allah, c’est quand les chamelons sentent la chaleur du sable » (Mouslim 748).') },
                    { icon: 'hourglass_bottom', title: t('Ends', 'ينتهي', 'Finit'), text: t('A little before noon, about 10–15 minutes before Dhuhr, when prayer is disliked.', 'قبيل الزوال، نحو ١٠–١٥ دقيقة قبل الظهر، وقت النهي.', 'Un peu avant le zénith, environ 10 à 15 minutes avant le Dhohr, moment où la prière est déconseillée.') }] },
                { links: [{ href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Today’s sunrise and Dhuhr', 'شروق اليوم وظهره', 'Le lever et le Dhohr du jour') }] }
            ]
        },
        {
            id: 'how', icon: 'self_improvement', title: t('How many rakʿas', 'عدد ركعاتها', 'Combien de rakʿas'),
            blocks: [
                { list: [
                    t('At least two rakʿas (Muslim 720).', 'أقلها ركعتان (مسلم ٧٢٠).', 'Au moins deux rakʿas (Mouslim 720).'),
                    t('He ﷺ prayed four, and more as Allah willed (Muslim 719, ʿAʾisha).', 'كان ﷺ يصليها أربعاً ويزيد ما شاء الله (مسلم ٧١٩، عائشة).', 'Il ﷺ en priait quatre, et davantage selon ce qu’Allah voulait (Mouslim 719, ʿAʾicha).'),
                    t('On the day of the conquest of Mecca he prayed eight (Bukhari 357, Muslim 336, Umm Haniʾ).', 'وصلى يوم الفتح ثماني ركعات (البخاري ٣٥٧، مسلم ٣٣٦، أم هانئ).', 'Le jour de la conquête de La Mecque il en pria huit (Boukhari 357, Mouslim 336, Oumm Hani).'),
                    t('Pray them two by two, with a salam after each pair. Any surah may be recited.', 'تُصلّى مثنى مثنى، يُسلّم من كل ركعتين، ويقرأ ما تيسّر.', 'Priez-les deux par deux, avec un salam après chaque paire. Toute sourate convient.')] }
            ]
        },
        {
            id: 'ishraq', icon: 'wb_sunny', title: t('Al-ishraq: after Fajr', 'صلاة الإشراق', 'Al-ichraq : après le Fajr'),
            blocks: [
                { hadith: { text: t('“Whoever prays Fajr in congregation, then sits remembering Allah until the sun rises, then prays two rakʿas, has a reward like that of a Hajj and an ʿUmra — complete, complete, complete.”', '«مَنْ صَلَّى الْغَدَاةَ فِي جَمَاعَةٍ ثُمَّ قَعَدَ يَذْكُرُ اللَّهَ حَتَّى تَطْلُعَ الشَّمْسُ، ثُمَّ صَلَّى رَكْعَتَيْنِ كَانَتْ لَهُ كَأَجْرِ حَجَّةٍ وَعُمْرَةٍ تَامَّةٍ تَامَّةٍ تَامَّةٍ».', '« Celui qui prie le Fajr en groupe, puis reste assis à invoquer Allah jusqu’au lever du soleil, puis prie deux rakʿas, a une récompense comme celle d’un Hajj et d’une ʿOumra — complète, complète, complète. »'), ref: t('al-Tirmidhi 586 (Anas), graded hasan by al-Albani; some scholars graded it weak', 'الترمذي ٥٨٦ (أنس)، وحسّنه الألباني، وضعّفه بعض العلماء', 'at-Tirmidhi 586 (Anas), jugé bon par al-Albani ; certains savants l’ont jugé faible') } },
                { p: t('Most scholars hold that al-ishraq is the Duha prayer at its earliest time.', 'وعند أكثر العلماء أن صلاة الإشراق هي صلاة الضحى في أول وقتها.', 'Pour la plupart des savants, al-ichraq est la prière du Douha à son heure la plus précoce.') }
            ]
        },
        {
            id: 'check', icon: 'task_alt', title: t('Today', 'اليوم', 'Aujourd’hui'),
            blocks: [
                { check: { id: 'today', items: [
                    { text: t('I prayed two rakʿas of Duha', 'صليت ركعتي الضحى', 'J’ai prié deux rakʿas de Douha') },
                    { text: t('Four or more', 'أربعاً أو أكثر', 'Quatre ou plus'), tag: 'sunnah' },
                    { text: t('I stayed after Fajr until sunrise', 'جلست بعد الفجر حتى الشروق', 'Je suis resté après le Fajr jusqu’au lever'), tag: 'sunnah' }] } },
                { links: [{ href: '/mutabaat-al-ibadat/', icon: 'task_alt', label: t('Daily tracker', 'متابعة العبادات', 'Suivi quotidien') }, { href: '/ash-shaf-wal-witr/', icon: 'counter_1', label: t('Shafʿ and Witr', 'الشفع والوتر', 'Chafʿ et Witr') }] }
            ]
        }
    ]
};

makeGuideApp('duha', DOC, { ar: 'صلاة الضحى', en: 'The Duha prayer', fr: 'La prière du Douha' }, { saveProgress });
