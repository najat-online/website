import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Surah al-Qadr (97) and the Night of Decree: the surah, what it says, when to seek the night and its supplication.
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
        }
    ]
};

makeGuideApp('qadr', DOC, { ar: 'سورة القدر', en: 'Surah al-Qadr', fr: 'Sourate al-Qadr' }, { saveProgress });
