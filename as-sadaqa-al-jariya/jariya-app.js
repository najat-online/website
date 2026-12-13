import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Sadaqa jariya: the deeds whose reward keeps flowing after death, from the hadiths, and a list of ideas to tick.
const DOC = {
    lead: t('When a person dies, their deeds stop — except for a few that keep running after them. What they are, and simple ways to start one today.',
        'إذا مات الإنسان انقطع عمله إلا أعمالًا تجري له بعده. ما هي، وكيف تبدأ واحدة منها اليوم.',
        'Quand on meurt, les actes s’arrêtent — sauf quelques-uns qui continuent après. Lesquels, et comment en commencer un aujourd’hui.'),
    sections: [
        {
            id: 'three', icon: 'all_inclusive', title: t('The three that do not stop', 'ثلاث لا تنقطع', 'Les trois qui ne s’arrêtent pas'),
            blocks: [
                { hadith: { text: t('“When a person dies, his deeds come to an end except for three: an ongoing charity, knowledge that is benefited from, or a righteous child who prays for him.”',
                    '«إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ»',
                    '« Quand l’homme meurt, ses actes s’arrêtent sauf trois : une aumône continue, un savoir dont on profite, ou un enfant vertueux qui prie pour lui. »'),
                    ref: t('Muslim 1631', 'مسلم ١٦٣١', 'Mouslim 1631') } },
                { p: t('Another hadith names more: knowledge taught and spread, a righteous child, a mushaf left behind, a mosque built, a house built for travellers, a stream made to flow, or charity given from one’s wealth in health and life (Ibn Majah 242, graded hasan by al-Albani).',
                    'وفي حديث آخر: «عِلْمًا عَلَّمَهُ وَنَشَرَهُ، وَوَلَدًا صَالِحًا تَرَكَهُ، وَمُصْحَفًا وَرَّثَهُ، أَوْ مَسْجِدًا بَنَاهُ، أَوْ بَيْتًا لِابْنِ السَّبِيلِ بَنَاهُ، أَوْ نَهْرًا أَجْرَاهُ، أَوْ صَدَقَةً أَخْرَجَهَا مِنْ مَالِهِ فِي صِحَّتِهِ وَحَيَاتِهِ» (ابن ماجه ٢٤٢، وحسّنه الألباني).',
                    'Un autre hadith en cite davantage : un savoir enseigné et diffusé, un enfant vertueux, un mushaf légué, une mosquée bâtie, une maison pour les voyageurs, un cours d’eau creusé, ou une aumône donnée de son bien en bonne santé (Ibn Maja 242, jugé hasan par al-Albani).') }
            ]
        },
        {
            id: 'proofs', icon: 'format_quote', title: t('In the Sunnah', 'من السنة', 'Dans la Sunna'),
            blocks: [
                { cards: [
                    { icon: 'park', title: t('A tree planted', 'غرس شجرة', 'Un arbre planté'), text: t('“No Muslim plants a tree or sows a crop, and a bird, a person or an animal eats from it, but it is charity for him” (Bukhari 2320).', '«مَا مِنْ مُسْلِمٍ يَغْرِسُ غَرْسًا أَوْ يَزْرَعُ زَرْعًا فَيَأْكُلُ مِنْهُ طَيْرٌ أَوْ إِنْسَانٌ أَوْ بَهِيمَةٌ إِلَّا كَانَ لَهُ بِهِ صَدَقَةٌ» (البخاري ٢٣٢٠).', '« Nul musulman ne plante un arbre ou ne sème, dont mange un oiseau, un homme ou une bête, sans que ce soit une aumône pour lui » (Boukhari 2320).') },
                    { icon: 'water_drop', title: t('Water', 'سقي الماء', 'L’eau'), text: t('Saʿd ibn ʿUbada asked which charity is best; he said: “Water” (Abu Dawud 1681). ʿUthman bought the well of Ruma for the Muslims (al-Tirmidhi 3703).', 'سأل سعد بن عبادة: أيّ الصدقة أفضل؟ قال: «الماء» (أبو داود ١٦٨١). واشترى عثمان بئر رومة للمسلمين (الترمذي ٣٧٠٣).', 'Saʿd ibn ʿOubada demanda quelle aumône est la meilleure ; il dit : « L’eau » (Abou Daoud 1681). ʿOthman acheta le puits de Rouma pour les musulmans (at-Tirmidhi 3703).') },
                    { icon: 'mosque', title: t('A mosque', 'بناء مسجد', 'Une mosquée'), text: t('“Whoever builds a mosque for Allah, Allah builds for him the like of it in Paradise” (Bukhari 450).', '«مَنْ بَنَى مَسْجِدًا يَبْتَغِي بِهِ وَجْهَ اللَّهِ بَنَى اللَّهُ لَهُ مِثْلَهُ فِي الْجَنَّةِ» (البخاري ٤٥٠).', '« Qui bâtit une mosquée pour Allah, Allah lui bâtit son pareil au Paradis » (Boukhari 450).') },
                    { icon: 'account_balance', title: t('An endowment (waqf)', 'الوقف', 'Un bien de mainmorte (waqf)'), text: t('ʿUmar had land at Khaybar; the Prophet ﷺ told him: “If you wish, keep the land itself and give its fruits in charity” (Bukhari 2737).', 'أصاب عمر أرضًا بخيبر فقال له النبي ﷺ: «إِنْ شِئْتَ حَبَسْتَ أَصْلَهَا وَتَصَدَّقْتَ بِهَا» (البخاري ٢٧٣٧).', 'ʿOumar avait une terre à Khaybar ; le Prophète ﷺ lui dit : « Si tu veux, garde la terre et donne ses fruits en aumône » (Boukhari 2737).') },
                    { icon: 'school', title: t('Guiding to good', 'الدلالة على الخير', 'Guider vers le bien'), text: t('“Whoever guides to good has the reward of the one who does it” (Muslim 1893).', '«مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ» (مسلم ١٨٩٣).', '« Qui guide vers un bien a la récompense de celui qui le fait » (Mouslim 1893).') },
                    { icon: 'favorite', title: t('For your parents', 'عن والديك', 'Pour vos parents'), text: t('A man said: “My mother died suddenly; if I give charity for her, will she have its reward?” He said: “Yes” (Bukhari 1388).', 'قال رجل: إن أمي افتُلتت نفسها، أفلها أجر إن تصدقت عنها؟ قال: «نعم» (البخاري ١٣٨٨).', 'Un homme dit : « Ma mère est morte subitement ; si je donne une aumône pour elle, en aura-t-elle la récompense ? » Il dit : « Oui » (Boukhari 1388).') }
                ] }
            ]
        },
        {
            id: 'ideas', icon: 'checklist', title: t('Ideas to start one', 'أفكار تبدأ بها', 'Des idées pour commencer'),
            blocks: [
                { check: { id: 'jariya.ideas', items: [
                    { text: t('Give a mushaf to a mosque, a school or a prison', 'أهدِ مصحفًا لمسجد أو مدرسة أو سجن', 'Offrez un mushaf à une mosquée, une école ou une prison') },
                    { text: t('Plant a tree where people or animals will benefit from it', 'اغرس شجرة ينتفع بها الناس أو الدواب', 'Plantez un arbre dont profiteront les gens ou les bêtes') },
                    { text: t('Pay for a well, a water cooler or a water tank', 'ساهم في حفر بئر أو وضع برّادة ماء', 'Financez un puits, une fontaine ou une citerne') },
                    { text: t('Contribute to building or furnishing a mosque', 'ساهم في بناء مسجد أو فرشه', 'Contribuez à bâtir ou meubler une mosquée') },
                    { text: t('Teach someone al-Fatiha, a surah or how to pray', 'علّم أحدًا الفاتحة أو سورة أو الصلاة', 'Apprenez à quelqu’un al-Fatiha, une sourate ou la prière') },
                    { text: t('Share a useful book, lesson or app', 'انشر كتابًا أو درسًا أو تطبيقًا نافعًا', 'Partagez un livre, un cours ou une application utile') },
                    { text: t('Sponsor a student of knowledge or an orphan’s schooling', 'اكفل طالب علم أو تعليم يتيم', 'Parrainez un étudiant en science ou la scolarité d’un orphelin') },
                    { text: t('Raise your children on prayer and good character', 'ربِّ أولادك على الصلاة والخلق الحسن', 'Élevez vos enfants dans la prière et le bon caractère') },
                    { text: t('Write a waqf into your will (up to a third)', 'أوصِ بوقف في حدود الثلث', 'Inscrivez un waqf dans votre testament (jusqu’au tiers)') }
                ] } },
                { tip: t('Small and lasting is better than big and once: a share in a waqf, a mushaf, a tree.', 'القليل الدائم خير من الكثير المنقطع: سهم في وقف، مصحف، شجرة.', 'Petit et durable vaut mieux que grand et ponctuel : une part de waqf, un mushaf, un arbre.') },
                { links: [
                    { href: '/as-sadaqa/', icon: 'volunteer_activism', label: t('Charity', 'الصدقة', 'L’aumône') },
                    { href: '/al-wasiyya/', icon: 'description', label: t('The will', 'الوصية', 'Le testament') },
                    { href: '/birr-al-walidayn/', icon: 'favorite', label: t('Kindness to parents', 'بر الوالدين', 'La bonté envers les parents') }
                ] }
            ]
        }
    ]
};

makeGuideApp('jariya', DOC, { ar: 'الصدقة الجارية', en: 'Sadaqa jariya: the charity that continues', fr: 'La sadaqa jariya : l’aumône continue' }, { saveProgress });
