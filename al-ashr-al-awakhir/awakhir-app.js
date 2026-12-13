import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './ten-nights.js';

// The last ten nights of Ramadan: the planner (<ten-nights>), then how the Prophet ﷺ lived them and Laylat al-Qadr.
const DOC = {
    lead: t('The best nights of the year, and among them a night better than a thousand months. A night-by-night plan, and how the Prophet ﷺ lived them.',
        'أفضل ليالي السنة، وفيها ليلة خير من ألف شهر. خطة ليلة بليلة، وكيف كان النبي ﷺ يحييها.',
        'Les meilleures nuits de l’année, dont une meilleure que mille mois. Un plan nuit par nuit, et comment le Prophète ﷺ les vivait.'),
    sections: [
        { id: 'plan', icon: 'checklist', title: t('Night by night', 'ليلة بليلة', 'Nuit par nuit'), blocks: [{ html: html`<ten-nights></ten-nights>` }] },
        {
            id: 'sunnah', icon: 'nights_stay', title: t('How he lived them ﷺ', 'كيف كان يحييها ﷺ', 'Comment il les vivait ﷺ'),
            blocks: [
                { hadith: { text: t('“When the ten began, he would tighten his waist-wrapper, stay up the night and wake his family.”', '«كَانَ النَّبِيُّ ﷺ إِذَا دَخَلَ الْعَشْرُ شَدَّ مِئْزَرَهُ، وَأَحْيَا لَيْلَهُ، وَأَيْقَظَ أَهْلَهُ»', '« Quand les dix commençaient, il serrait son pagne, veillait la nuit et réveillait sa famille. »'), ref: t('Bukhari 2024', 'البخاري ٢٠٢٤', 'Boukhari 2024') } },
                { hadith: { text: t('“He would strive in the last ten as he did not strive at any other time.”', '«كَانَ رَسُولُ اللَّهِ ﷺ يَجْتَهِدُ فِي الْعَشْرِ الْأَوَاخِرِ مَا لَا يَجْتَهِدُ فِي غَيْرِهِ»', '« Il s’efforçait durant les dix dernières comme jamais en un autre temps. »'), ref: t('Muslim 1175', 'مسلم ١١٧٥', 'Mouslim 1175') } },
                { p: t('He made iʿtikaf in the mosque in the last ten until Allah took him, and his wives after him (Bukhari 2026).', 'وكان يعتكف العشر الأواخر حتى توفاه الله، ثم اعتكف أزواجه من بعده (البخاري ٢٠٢٦).', 'Il faisait la retraite (iʿtikaf) à la mosquée durant les dix dernières jusqu’à sa mort, et ses épouses après lui (Boukhari 2026).') }
            ]
        },
        {
            id: 'qadr', icon: 'brightness_2', title: t('Laylat al-Qadr', 'ليلة القدر', 'Laylat al-Qadr'),
            blocks: [
                { verse: [97, 1, 5] },
                { hadith: { text: t('“Seek Laylat al-Qadr in the odd nights of the last ten of Ramadan.”', '«تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الْأَوَاخِرِ مِنْ رَمَضَانَ»', '« Recherchez Laylat al-Qadr dans les nuits impaires des dix dernières de Ramadan. »'), ref: t('Bukhari 2017', 'البخاري ٢٠١٧', 'Boukhari 2017') } },
                { hadith: { text: t('“Whoever stands in prayer on Laylat al-Qadr out of faith and hoping for reward, his past sins are forgiven.”', '«مَنْ قَامَ لَيْلَةَ الْقَدْرِ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ»', '« Qui prie la nuit d’al-Qadr avec foi et en espérant la récompense, ses péchés passés lui sont pardonnés. »'), ref: t('Bukhari 1901', 'البخاري ١٩٠١', 'Boukhari 1901') } },
                { hadith: { text: t('ʿAʾisha asked what to say if she knew which night it was. He said: “Say: Allahumma innaka ʿafuwwun tuhibbu al-ʿafwa faʿfu ʿanni — O Allah, You are Pardoning and love to pardon, so pardon me.”', 'قالت عائشة: أرأيتَ إن علمتُ أيّ ليلة ليلة القدر ما أقول فيها؟ قال: «قُولِي: اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي»', 'ʿAʾicha demanda que dire si elle savait quelle nuit c’était. Il dit : « Dis : Allahumma innaka ʿafuwwun tuhibbu al-ʿafwa faʿfu ʿanni — Ô Allah, Tu es Celui qui pardonne et Tu aimes le pardon, pardonne-moi donc. »'), ref: t('al-Tirmidhi 3513', 'الترمذي ٣٥١٣', 'at-Tirmidhi 3513') } },
                { tip: t('One of its signs: the sun rises the next morning white, without rays (Muslim 762). Signs are seen after the night — so live all ten, and you will not miss it.', 'ومن علاماتها أن الشمس تطلع صبيحتها بيضاء لا شعاع لها (مسلم ٧٦٢). والعلامات تُرى بعد الليلة، فأحيِ العشر كلها تصبها.', 'Un de ses signes : le soleil se lève le lendemain blanc, sans rayons (Mouslim 762). Les signes se voient après la nuit — vivez donc les dix, et vous ne la manquerez pas.') }
            ]
        },
        {
            id: 'more', icon: 'link', title: t('To go further', 'للمزيد', 'Pour aller plus loin'),
            blocks: [
                { links: [
                    { href: '/surat-al-qadr/', icon: 'brightness_2', label: t('Surah al-Qadr', 'سورة القدر', 'Sourate al-Qadr') },
                    { href: '/qiyam-al-layl/', icon: 'mode_night', label: t('The night prayer', 'قيام الليل', 'La prière de nuit') },
                    { href: '/ramadan-was-siyam/', icon: 'dark_mode', label: t('Ramadan and fasting', 'رمضان والصيام', 'Ramadan et le jeûne') },
                    { href: '/zakat-al-fitr/', icon: 'payments', label: t('Zakat al-Fitr', 'زكاة الفطر', 'Zakat al-Fitr') }
                ] }
            ]
        }
    ]
};

makeGuideApp('awakhir', DOC, { ar: 'العشر الأواخر من رمضان', en: 'The last ten nights of Ramadan', fr: 'Les dix dernières nuits de Ramadan' }, { saveProgress });
