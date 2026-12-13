import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// al-Israʾ and al-Miʿraj: the Night Journey to Jerusalem and the ascent through the heavens, step by step from
// the authentic hadiths; the gift of the five prayers; what is known of its date, and what is not done on it.
const DOC = {
    lead: t('In one night the Prophet ﷺ was taken from Mecca to Jerusalem, then up through the seven heavens to the Lote Tree of the Boundary — and came back with the five prayers.',
        'في ليلة واحدة أُسري بالنبي ﷺ من مكة إلى بيت المقدس، ثم عُرج به في السماوات السبع إلى سدرة المنتهى — وعاد بالصلوات الخمس.',
        'En une nuit, le Prophète ﷺ fut transporté de La Mecque à Jérusalem, puis élevé à travers les sept cieux jusqu’au Jujubier de la Limite — et revint avec les cinq prières.'),
    sections: [
        {
            id: 'quran', icon: 'menu_book', title: t('In the Quran', 'في القرآن', 'Dans le Coran'),
            blocks: [
                { verse: [17, 1] },
                { p: t('And the ascent, in Surah al-Najm: “He saw him at another descent, at the Lote Tree of the Boundary… He saw of the greatest signs of his Lord” (53:13–18).',
                    'والمعراج في سورة النجم: ﴿وَلَقَدْ رَآهُ نَزْلَةً أُخْرَىٰ ۝ عِندَ سِدْرَةِ الْمُنتَهَىٰ﴾ إلى قوله ﴿لَقَدْ رَأَىٰ مِنْ آيَاتِ رَبِّهِ الْكُبْرَىٰ﴾ (النجم ١٣–١٨).',
                    'Et l’ascension, dans la sourate an-Najm : « Il l’a pourtant vu, lors d’une autre descente, près du Jujubier de la Limite… Il a vu certes des plus grands signes de son Seigneur » (53:13–18).') },
                { verse: [53, 13, 18] }
            ]
        },
        {
            id: 'isra', icon: 'travel_explore', title: t('The Night Journey', 'الإسراء', 'Le Voyage nocturne'),
            blocks: [
                { steps: [
                    { title: t('His chest is opened', 'شقّ الصدر', 'Sa poitrine est ouverte'), text: t('Jibril opened his chest, washed it with Zamzam water and filled it with wisdom and faith (Bukhari 349).', 'شقّ جبريل صدره وغسله بماء زمزم، ثم ملأه حكمة وإيمانًا (البخاري ٣٤٩).', 'Jibril ouvrit sa poitrine, la lava avec l’eau de Zamzam et la remplit de sagesse et de foi (Boukhari 349).') },
                    { title: t('al-Buraq', 'البراق', 'al-Bouraq'), text: t('A white mount, larger than a donkey and smaller than a mule, whose stride reaches as far as its eye sees (Muslim 162).', 'دابة أبيض، فوق الحمار ودون البغل، يضع حافره عند منتهى طرفه (مسلم ١٦٢).', 'Une monture blanche, plus grande qu’un âne et plus petite qu’un mulet, dont le pas atteint aussi loin que porte son regard (Mouslim 162).') },
                    { title: t('Jerusalem', 'بيت المقدس', 'Jérusalem'), text: t('He tied it at the gate of the mosque, prayed two rakʿas there, and was offered wine and milk: he chose the milk, and Jibril said: “You have chosen the fitra” (Muslim 162).', 'ربطه بالحلقة التي يربط بها الأنبياء، وصلّى في المسجد ركعتين، ثم أُتي بإناء من خمر وإناء من لبن فاختار اللبن، فقال جبريل: «اخْتَرْتَ الْفِطْرَةَ» (مسلم ١٦٢).', 'Il l’attacha à la porte de la mosquée, y pria deux rakʿas, et on lui offrit du vin et du lait : il choisit le lait, et Jibril dit : « Tu as choisi la fitra » (Mouslim 162).') }
                ] }
            ]
        },
        {
            id: 'miraj', icon: 'stairs', title: t('The ascent through the heavens', 'المعراج', 'L’ascension à travers les cieux'),
            blocks: [
                { p: t('At each heaven the gate was opened for him and a prophet welcomed him: “Welcome to the righteous brother and the righteous prophet” (Bukhari 3887):', 'في كل سماء يُستفتح له فيُفتح، ويرحّب به نبي: «مَرْحَبًا بِالْأَخِ الصَّالِحِ وَالنَّبِيِّ الصَّالِحِ» (البخاري ٣٨٨٧):', 'À chaque ciel la porte lui fut ouverte et un prophète l’accueillit : « Bienvenue au frère vertueux et au prophète vertueux » (Boukhari 3887) :') },
                { cards: [
                    { icon: 'looks_one', title: t('First heaven: Adam', 'السماء الأولى: آدم', 'Premier ciel : Adam'), text: t('“Welcome to the righteous son.”', '«مرحبًا بالابن الصالح»', '« Bienvenue au fils vertueux. »') },
                    { icon: 'looks_two', title: t('Second: Yahya and ʿIsa', 'الثانية: يحيى وعيسى', 'Deuxième : Yahya et ʿIsa'), text: t('The two cousins.', 'ابنا الخالة.', 'Les deux cousins.') },
                    { icon: 'looks_3', title: t('Third: Yusuf', 'الثالثة: يوسف', 'Troisième : Youssouf'), text: t('Given half of beauty (Muslim 162).', 'أُعطي شطر الحسن (مسلم ١٦٢).', 'Doté de la moitié de la beauté (Mouslim 162).') },
                    { icon: 'looks_4', title: t('Fourth: Idris', 'الرابعة: إدريس', 'Quatrième : Idris'), text: t('“We raised him to a high place” (19:57).', '﴿وَرَفَعْنَاهُ مَكَانًا عَلِيًّا﴾ (مريم ٥٧).', '« Nous l’élevâmes à un haut rang » (19:57).') },
                    { icon: 'looks_5', title: t('Fifth: Harun', 'الخامسة: هارون', 'Cinquième : Haroun'), text: t('The brother of Musa.', 'أخو موسى.', 'Le frère de Moussa.') },
                    { icon: 'looks_6', title: t('Sixth: Musa', 'السادسة: موسى', 'Sixième : Moussa'), text: t('He wept: a young man sent after him would bring more of his nation into Paradise.', 'بكى لأن غلامًا بُعث بعده يدخل الجنة من أمته أكثر ممن يدخلها من أمته.', 'Il pleura : un jeune homme envoyé après lui ferait entrer au Paradis plus de sa communauté.') },
                    { icon: 'counter_7', title: t('Seventh: Ibrahim', 'السابعة: إبراهيم', 'Septième : Ibrahim'), text: t('Leaning against the Frequented House, which 70,000 angels enter every day and never return to (Bukhari 3207).', 'مسندًا ظهره إلى البيت المعمور، يدخله كل يوم سبعون ألف ملك لا يعودون إليه (البخاري ٣٢٠٧).', 'Adossé à la Maison peuplée, où entrent chaque jour 70 000 anges qui n’y reviennent jamais (Boukhari 3207).') }
                ] },
                { p: t('Then he was raised to the Lote Tree of the Boundary, its leaves like elephants’ ears and its fruit like jars, covered by what covered it (Bukhari 3887).', 'ثم رُفع إلى سدرة المنتهى، ورقها كآذان الفيلة ونبقها كالقلال، فغشيها ما غشيها (البخاري ٣٨٨٧).', 'Puis il fut élevé jusqu’au Jujubier de la Limite, aux feuilles comme des oreilles d’éléphant et aux fruits comme des jarres, recouvert de ce qui le recouvrit (Boukhari 3887).') }
            ]
        },
        {
            id: 'salat', icon: 'mosque', title: t('The gift: the five prayers', 'الهدية: الصلوات الخمس', 'Le cadeau : les cinq prières'),
            blocks: [
                { p: t('Fifty prayers were prescribed. On the way down Musa said: “Your nation cannot bear it, go back and ask for less.” He went back again and again until they were five — and Allah said: “They are five, and they are fifty”: five in deed, fifty in reward.',
                    'فُرضت خمسون صلاة، فلما نزل قال له موسى: إن أمتك لا تطيق ذلك، فارجع فاسأله التخفيف. فما زال يراجع حتى صارت خمسًا، فقال الله تعالى: «هِيَ خَمْسٌ وَهِيَ خَمْسُونَ، لَا يُبَدَّلُ الْقَوْلُ لَدَيَّ»: خمس في العمل وخمسون في الأجر.',
                    'Cinquante prières furent prescrites. À la descente, Moussa lui dit : « Ta communauté ne le supportera pas, retourne demander un allègement. » Il revint encore et encore jusqu’à ce qu’elles soient cinq — et Allah dit : « Elles sont cinq, et elles sont cinquante » : cinq en acte, cinquante en récompense.'),
                },
                { hadith: { text: t('“They are five, and they are fifty; the word does not change with Me.”', '«هِيَ خَمْسٌ وَهِيَ خَمْسُونَ، لَا يُبَدَّلُ الْقَوْلُ لَدَيَّ»', '« Elles sont cinq, et elles sont cinquante ; la parole ne change pas auprès de Moi. »'), ref: t('Bukhari 349', 'البخاري ٣٤٩', 'Boukhari 349') } },
                { p: t('He was also given the last verses of Surah al-Baqara, and forgiveness of the major sins for whoever of his nation dies associating nothing with Allah (Muslim 173).', 'وأُعطي خواتيم سورة البقرة، وغُفر لمن لم يشرك بالله من أمته شيئًا المقحمات (مسلم ١٧٣).', 'Il reçut aussi les derniers versets de la sourate al-Baqara, et le pardon des grands péchés pour qui de sa communauté meurt sans rien associer à Allah (Mouslim 173).') },
                { tip: t('The only worship prescribed in the heavens: guard it.', 'هي العبادة الوحيدة التي فُرضت في السماء: فحافظ عليها.', 'Le seul culte prescrit dans les cieux : préservez-le.'), icon: 'mosque' }
            ]
        },
        {
            id: 'morning', icon: 'wb_sunny', title: t('The morning after', 'صبيحة الإسراء', 'Le lendemain matin'),
            blocks: [
                { p: t('Quraysh mocked him and asked him to describe Jerusalem; Allah displayed it before him and he described it while looking at it (Bukhari 3886). This was a test: “We made the vision We showed you only a trial for people” (17:60) — Ibn ʿAbbas said it was a vision of the eye, not a dream (Bukhari 3888).',
                    'كذّبته قريش وسألته أن يصف بيت المقدس، فجلّاه الله له فطفق يخبرهم عن آياته وهو ينظر إليه (البخاري ٣٨٨٦). وكانت فتنة: ﴿وَمَا جَعَلْنَا الرُّؤْيَا الَّتِي أَرَيْنَاكَ إِلَّا فِتْنَةً لِّلنَّاسِ﴾ (الإسراء ٦٠) — قال ابن عباس: هي رؤيا عين أُريها، لا رؤيا منام (البخاري ٣٨٨٨).',
                    'Qouraych se moqua de lui et lui demanda de décrire Jérusalem ; Allah la lui dévoila et il la décrivit en la regardant (Boukhari 3886). Ce fut une épreuve : « Nous n’avons fait de la vision que Nous t’avons montrée qu’une épreuve pour les gens » (17:60) — Ibn ʿAbbas dit que ce fut une vision des yeux, non un rêve (Boukhari 3888).') },
                { p: t('Abu Bakr was told and said: “If he said it, he has spoken the truth” — and was named al-Siddiq (al-Hakim; authenticated by al-Albani, al-Silsila al-Sahiha 306).',
                    'وقيل لأبي بكر فقال: «لَئِنْ كَانَ قَالَ ذَلِكَ لَقَدْ صَدَقَ»، فسُمّي الصدّيق (الحاكم، وصححه الألباني في السلسلة الصحيحة ٣٠٦).',
                    'On le dit à Abou Bakr qui répondit : « S’il l’a dit, il a dit vrai » — et fut nommé as-Siddiq (al-Hakim ; authentifié par al-Albani, as-Silsila as-Sahiha 306).') }
            ]
        },
        {
            id: 'qa', icon: 'help', title: t('Questions', 'مسائل', 'Questions'),
            blocks: [
                { qa: [
                    { q: t('Did he see Allah that night?', 'هل رأى ربه ليلتئذ؟', 'A-t-il vu Allah cette nuit-là ?'),
                      a: t('Asked, he said: “A light — how could I see Him?” (Muslim 178). ʿAʾisha held that he did not (Bukhari 4855); what he saw in al-Najm was Jibril in his true form.', 'سُئل فقال: «نُورٌ أَنَّى أَرَاهُ» (مسلم ١٧٨)، وأنكرت عائشة أن يكون رآه (البخاري ٤٨٥٥)، والذي رآه في سورة النجم هو جبريل على صورته.', 'Interrogé, il dit : « Une lumière — comment Le verrais-je ? » (Mouslim 178). ʿAʾicha tenait qu’il ne L’a pas vu (Boukhari 4855) ; ce qu’il vit dans an-Najm, c’est Jibril sous sa vraie forme.') },
                    { q: t('Was it in body and soul?', 'أكان بالروح والجسد؟', 'Fut-ce en corps et en âme ?'),
                      a: t('Yes, in the view of the great majority: awake, in body and soul — otherwise it would have been no test for Quraysh.', 'نعم عند جمهور العلماء: يقظةً بروحه وجسده، ولو كان منامًا لما كان فتنة لقريش.', 'Oui, selon la grande majorité : éveillé, en corps et en âme — sinon ce n’eût été aucune épreuve pour Qouraych.') },
                    { q: t('When was it?', 'متى كان؟', 'Quand eut-il lieu ?'),
                      a: t('In Mecca, a year or so before the Hijra. Its month and day are not established: Ibn Hajar lists more than ten opinions (Fath al-Bari). The 27th of Rajab is a custom, not a proven date.', 'بمكة قبل الهجرة بنحو سنة. ولم يثبت شهره ولا يومه، وقد ذكر ابن حجر فيه أكثر من عشرة أقوال (فتح الباري). والسابع والعشرون من رجب عُرف لا تاريخ ثابت.', 'À La Mecque, environ un an avant l’Hégire. Ni son mois ni son jour ne sont établis : Ibn Hajar cite plus de dix avis (Fath al-Bari). Le 27 Rajab est une coutume, non une date prouvée.') },
                    { q: t('Is the night marked with a special worship?', 'هل تُخصّ ليلته بعبادة؟', 'La nuit se marque-t-elle par un culte particulier ?'),
                      a: t('No special prayer, fast or gathering is reported for it from the Prophet ﷺ or his companions. Its lesson is lived every day: the five prayers, and love of al-Aqsa.', 'لم يُنقل عن النبي ﷺ ولا عن أصحابه تخصيصها بصلاة ولا صيام ولا اجتماع. ودرسها يُعاش كل يوم: الصلوات الخمس، ومحبة الأقصى.', 'Aucune prière, jeûne ou réunion particulière n’est rapporté du Prophète ﷺ ni de ses compagnons. Sa leçon se vit chaque jour : les cinq prières, et l’amour d’al-Aqsa.') },
                    { q: t('What does it teach about al-Aqsa?', 'ما صلته بالأقصى؟', 'Que dit-il d’al-Aqsa ?'),
                      a: t('It is the third of the three mosques to which one travels for worship (Bukhari 1189), the place where he led the prophets in prayer, and the first qibla.', 'هو ثالث المساجد التي تُشدّ إليها الرحال (البخاري ١١٨٩)، وفيه أمّ النبي ﷺ الأنبياء، وهو القبلة الأولى.', 'C’est la troisième des trois mosquées vers lesquelles on voyage pour le culte (Boukhari 1189), le lieu où il dirigea la prière des prophètes, et la première qibla.') }
                ] },
                { links: [
                    { href: '/al-masajid-ath-thalatha/', icon: 'mosque', label: t('The three mosques', 'المساجد الثلاثة', 'Les trois mosquées') },
                    { href: '/as-salat-imad-ad-din/', icon: 'self_improvement', label: t('The prayer, pillar of the religion', 'الصلاة عماد الدين', 'La prière, pilier de la religion') },
                    { href: '/shahr-rajab/', icon: 'event', label: t('The month of Rajab', 'شهر رجب', 'Le mois de Rajab') },
                    { href: '/tartib-ahdath-as-sira/', icon: 'date_range', label: t('The Seerah year by year', 'ترتيب أحداث السيرة', 'La Sira année par année') }
                ] }
            ]
        }
    ]
};

makeGuideApp('isra', DOC, { ar: 'الإسراء والمعراج', en: 'al-Israʾ and al-Miʿraj', fr: 'al-Israʾ et al-Miʿraj' }, { saveProgress });
