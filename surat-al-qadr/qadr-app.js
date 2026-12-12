import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Surah al-Qadr (97) and the Night of Decree: the surah, what it says, when to seek the night and its supplication,
// what to do in it as the exegetes said, and its signs. Hadith numbers checked in /api/hadith.
const now = new Date();
const NIGHT = `qadr.night.${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
const DOC = {
    lead: t('Five verses about one night better than a thousand months: the night the Quran came down.',
        'خمس آيات عن ليلة خير من ألف شهر: الليلة التي نزل فيها القرآن.',
        'Cinq versets sur une nuit meilleure que mille mois : la nuit où le Coran est descendu.'),
    sections: [
        {
            id: 'surah', icon: 'auto_stories', title: t('The surah', 'السورة', 'La sourate'),
            blocks: [{ verse: [97, 1, 5] }]
        },
        {
            id: 'meaning', icon: 'lightbulb', title: t('What it says', 'معانيها', 'Ce qu’elle dit'),
            blocks: [
                { cards: [
                    { icon: 'menu_book', title: t('The Quran came down', 'نزول القرآن', 'La descente du Coran'), text: t('Allah sent the Quran down on that night, in Ramadan (2:185).', 'أنزل الله فيها القرآن، وهي في رمضان (البقرة ١٨٥).', 'Allah fit descendre le Coran cette nuit-là, en Ramadan (2:185).') },
                    { icon: 'gavel', title: t('Al-Qadr', 'القدر', 'Al-Qadr'), text: t('The night of honour, and the night the year’s decrees are set out (44:4).', 'ليلة الشرف، وفيها يُفرق كل أمر حكيم (الدخان ٤).', 'La nuit de l’honneur, où les décrets de l’année sont détaillés (44:4).') },
                    { icon: 'calendar_month', title: t('A thousand months', 'ألف شهر', 'Mille mois'), text: t('Worship in it is better than over eighty-three years without it.', 'العبادة فيها خير من عبادة ثلاث وثمانين سنة ليس فيها ليلة القدر.', 'L’adoration y vaut mieux que quatre-vingt-trois ans sans elle.') },
                    { icon: 'flight_land', title: t('Angels descend', 'تنزّل الملائكة', 'Les anges descendent'), text: t('The angels and Jibril come down, and it is peace until dawn.', 'تنزل الملائكة وجبريل، وهي سلام حتى مطلع الفجر.', 'Les anges et Jibril descendent ; elle est paix jusqu’à l’aube.') }] }
            ]
        },
        {
            id: 'seek', icon: 'nights_stay', title: t('Seeking the night', 'تحرّي ليلة القدر', 'Chercher la nuit'),
            blocks: [
                { hadith: { text: t('“Whoever stands in prayer on the Night of Decree with faith and hoping for reward, his past sins are forgiven.”', '«مَنْ قَامَ لَيْلَةَ الْقَدْرِ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ».', '« Qui prie la Nuit du Destin avec foi et en espérant la récompense, ses péchés passés lui sont pardonnés. »'), ref: t('Bukhari 1901', 'البخاري ١٩٠١', 'Boukhari 1901') } },
                { hadith: { text: t('“Seek the Night of Decree in the odd nights of the last ten of Ramadan.”', '«تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الأَوَاخِرِ مِنْ رَمَضَانَ».', '« Cherchez la Nuit du Destin dans les nuits impaires des dix dernières de Ramadan. »'), ref: t('Bukhari 2017 (ʿAʾisha)', 'البخاري ٢٠١٧ (عائشة)', 'Boukhari 2017 (ʿAïcha)') } },
                { hadith: { text: t('ʿAʾisha asked what to say if she knew the night. He said: “Say: O Allah, You are Pardoning, You love to pardon, so pardon me.”', 'قالت عائشة: أرأيت إن علمت أي ليلة ليلة القدر ما أقول فيها؟ قال: «قُولِي: اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي».', 'ʿAïcha demanda quoi dire si elle connaissait la nuit. Il dit : « Dis : Ô Allah, Tu es Celui qui pardonne, Tu aimes le pardon, pardonne-moi. »'), ref: t('al-Tirmidhi 3513', 'الترمذي ٣٥١٣', 'at-Tirmidhi 3513') } },
                { links: [{ href: '/al-add-at-tanazuli-li-ramadan/', icon: 'nightlight', label: t('Ramadan', 'رمضان', 'Ramadan') }] }
            ]
        },
        {
            id: 'deeds', icon: 'auto_awesome', title: t('What to do on the night', 'أعمال ليلة القدر', 'Que faire cette nuit-là'),
            blocks: [
                { p: t('“Better than a thousand months”: the exegetes (Mujahid, al-Tabari, Ibn Kathir, al-Qurtubi, al-Saʿdi and others) explain that worship in this one night is better than worship in a thousand months without it. Mujahid reported that the verse came down when the Prophet ﷺ mentioned a man of the Children of Israel who carried arms in Allah’s path for a thousand months (al-Tabari).',
                    '﴿خَيْرٌ مِّنْ أَلْفِ شَهْرٍ﴾: قال المفسرون (مجاهد والطبري وابن كثير والقرطبي والسعدي وغيرهم): العمل في هذه الليلة الواحدة خير من العمل في ألف شهر ليس فيها ليلة القدر. وروى مجاهد أن النبي ﷺ ذكر رجلًا من بني إسرائيل لبس السلاح في سبيل الله ألف شهر، فنزلت الآية (الطبري).',
                    '« Meilleure que mille mois » : les exégètes (Moujahid, at-Tabari, Ibn Kathir, al-Qourtoubi, as-Saʿdi et d’autres) expliquent que l’adoration en cette seule nuit vaut mieux que mille mois d’adoration sans elle. Moujahid rapporte que le verset est descendu quand le Prophète ﷺ évoqua un homme des fils d’Israël qui porta les armes dans le sentier d’Allah mille mois (at-Tabari).') },
                { steps: [
                    { title: t('Maghrib and ʿIsha in congregation', 'المغرب والعشاء في جماعة', 'Le Maghrib et le ʿIcha en assemblée'),
                      text: t('Saʿid ibn al-Musayyab said: “Whoever attends ʿIsha on Laylat al-Qadr has taken his share of it” (Malik, al-Muwattaʾ).', 'قال سعيد بن المسيب: «من شهد العشاء من ليلة القدر فقد أخذ بحظه منها» (مالك، الموطأ).', 'Saʿid ibn al-Moussayyab a dit : « Celui qui assiste au ʿIcha la Nuit du Destin en a pris sa part » (Malik, al-Mouwattaʾ).') },
                    { title: t('Stand in prayer', 'القيام', 'Prier la nuit'),
                      text: t('With faith and hoping for the reward, and your past sins are forgiven (Bukhari 1901): the Tarawih with the imam, then what you can at the end of the night.', 'إيمانًا واحتسابًا، فيُغفر لك ما تقدم من ذنبك (البخاري ١٩٠١): التراويح مع الإمام، ثم ما تيسر في آخر الليل.', 'Avec foi et en espérant la récompense, et tes péchés passés sont pardonnés (Boukhari 1901) : les Tarawih avec l’imam, puis ce que tu peux à la fin de la nuit.') },
                    { title: t('Ask for pardon', 'سؤال العفو', 'Demander le pardon'),
                      text: t('Say it again and again: «اللهم إنك عفوّ تحب العفو فاعفُ عني» (al-Tirmidhi 3513), and ask for this world and the next.', 'أكثر من: «اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي» (الترمذي ٣٥١٣)، وسل خيري الدنيا والآخرة.', 'Répète-la encore et encore : «اللهم إنك عفوّ تحب العفو فاعفُ عني» (at-Tirmidhi 3513), et demande le bien de ce monde et de l’autre.') },
                    { title: t('The Quran and remembrance', 'القرآن والذكر', 'Le Coran et le rappel'),
                      text: t('It is the night the Quran came down: read it, reflect on it, and fill the hours with remembrance and seeking forgiveness.', 'هي ليلة نزول القرآن: فاقرأه وتدبّره، واملأ ساعاتها بالذكر والاستغفار.', 'C’est la nuit où le Coran est descendu : lis-le, médite-le, et remplis les heures de rappel et de demandes de pardon.') },
                    { title: t('Wake your family', 'أيقظ أهلك', 'Réveille ta famille'),
                      text: t('In the last ten he ﷺ tightened his waist-wrap, gave life to the night and woke his family (Bukhari 2024); and he stayed in the mosque in iʿtikaf (Bukhari 2026).', 'كان ﷺ إذا دخل العشر شدّ مئزره، وأحيا ليله، وأيقظ أهله (البخاري ٢٠٢٤)، وكان يعتكف (البخاري ٢٠٢٦).', 'Dans les dix dernières, il ﷺ serrait son pagne, veillait la nuit et réveillait sa famille (Boukhari 2024) ; et il faisait l’iʿtikaf à la mosquée (Boukhari 2026).') }
                ] },
                { check: { id: NIGHT, items: [
                    { text: t('Maghrib and ʿIsha in congregation', 'المغرب والعشاء في جماعة', 'Le Maghrib et le ʿIcha en assemblée'), tag: 'rite' },
                    { text: t('The night prayer', 'القيام', 'La prière de nuit'), tag: 'sunnah' },
                    { text: t('The duʿa of pardon, many times', 'دعاء العفو مرارًا', 'L’invocation du pardon, maintes fois') },
                    { text: t('A portion of Quran', 'وِرد من القرآن', 'Une portion de Coran') },
                    { text: t('A charity tonight', 'صدقة الليلة', 'Une aumône ce soir') },
                    { text: t('Family woken for the prayer', 'إيقاظ الأهل للصلاة', 'La famille réveillée pour prier'), tag: 'practical' }
                ] } }
            ]
        },
        {
            id: 'signs', icon: 'wb_sunny', title: t('Its signs', 'علاماتها', 'Ses signes'),
            blocks: [
                { hadith: { text: t('“On the morning after it, the sun rises white, without rays.”', '«تَطْلُعُ الشَّمْسُ صَبِيحَةَ يَوْمِهَا بَيْضَاءَ لَا شُعَاعَ لَهَا».', '« Le matin qui la suit, le soleil se lève blanc, sans rayons. »'),
                    ref: t('Muslim 762 (Ubayy ibn Kaʿb)', 'مسلم ٧٦٢ (أبي بن كعب)', 'Mouslim 762 (Oubayy ibn Kaʿb)') } },
                { p: t('Its signs are mostly seen after it has passed, and its date is not known for sure: so give every odd night its due, and do not wait for a sign to begin.', 'وأكثر علاماتها تُرى بعد انقضائها، وتاريخها غير معلوم يقينًا: فأعطِ كل ليلة وتر حقها، ولا تنتظر علامة لتبدأ.', 'Ses signes se voient surtout après son passage, et sa date n’est pas connue avec certitude : donne donc à chaque nuit impaire son dû, sans attendre un signe pour commencer.') },
                { tip: t('From «أعمال ليلة القدر كما قاله المفسرون» (saaid.org), checked against the hadiths.', 'من «أعمال ليلة القدر كما قاله المفسرون» (صيد الفوائد)، مع مراجعة الأحاديث.', 'D’après «أعمال ليلة القدر كما قاله المفسرون» (saaid.org), vérifié avec les hadiths.'), icon: 'menu_book' }
            ]
        }
    ]
};

makeGuideApp('qadr', DOC, { ar: 'سورة القدر', en: 'Surah al-Qadr', fr: 'Sourate al-Qadr' }, { saveProgress });
