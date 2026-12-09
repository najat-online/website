import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Seerah (السيرة النبوية): the life of the Prophet ﷺ as a timeline in four periods — before the
// prophethood, the call in Mecca, Medina, and the farewell — each event with its year (CE and AH) and its
// verse or hadith. Dates follow the usual view (al-Raheeq al-Makhtum); where the historians differ, it is said.
const S = (when, en, ar, fr, ten, tar, tfr) => ({ title: t(`${when.en} · ${en}`, `${when.ar} · ${ar}`, `${when.fr} · ${fr}`), text: t(ten, tar, tfr) });
const Y = (en, ar, fr) => ({ en, ar, fr });

const DOC = {
    lead: t('“There has certainly been for you in the Messenger of Allah an excellent example” (33:21). Sixty-three years, from the Year of the Elephant to the Farewell Pilgrimage.',
        '﴿لَقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ﴾ (الأحزاب: ٢١). ثلاث وستون سنة، من عام الفيل إلى حجة الوداع.',
        '« Vous avez dans le Messager d’Allah un excellent modèle » (33:21). Soixante-trois ans, de l’année de l’Éléphant au pèlerinage d’adieu.'),
    sections: [
        {
            id: 'before', icon: 'wb_twilight', title: t('Before the prophethood', 'قبل البعثة', 'Avant la prophétie'),
            blocks: [
                { steps: [
                    S(Y('570 CE', '٥٧٠م', '570'), 'Birth', 'المولد', 'La naissance',
                        'In Mecca, in the Year of the Elephant, on a Monday of Rabiʿ al-Awwal (the 12th or the 9th). His father ʿAbdullah had died before his birth. “That is the day I was born” (Muslim 1162).',
                        'وُلد بمكة عام الفيل، يوم الاثنين من ربيع الأول (الثاني عشر أو التاسع)، وقد مات أبوه عبد الله قبل مولده. «ذَاكَ يَوْمٌ وُلِدْتُ فِيهِ» (مسلم ١١٦٢).',
                        'À La Mecque, l’année de l’Éléphant, un lundi de Rabiʿ al-Awwal (le 12 ou le 9). Son père ʿAbdallah était mort avant sa naissance. « C’est le jour où je suis né » (Mouslim 1162).'),
                    S(Y('Age 4', 'في الرابعة', 'À 4 ans'), 'With Halima in the desert', 'عند حليمة في البادية', 'Chez Halima au désert',
                        'Nursed among Banu Saʿd, where Jibril opened his chest and washed his heart (Muslim 162).',
                        'استُرضع في بني سعد، وهناك شقّ جبريل صدره وغسل قلبه (مسلم ١٦٢).',
                        'Allaité chez les Banou Saʿd, où Jibril lui ouvrit la poitrine et lava son cœur (Mouslim 162).'),
                    S(Y('Age 6–8', 'من ٦ إلى ٨', 'De 6 à 8 ans'), 'An orphan', 'اليُتم', 'Orphelin',
                        'His mother Amina died at al-Abwaʾ, then his grandfather ʿAbd al-Muttalib; his uncle Abu Talib raised him. “Did He not find you an orphan and give you refuge?” (93:6).',
                        'ماتت أمه آمنة بالأبواء، ثم جده عبد المطلب، فكفله عمه أبو طالب. ﴿أَلَمْ يَجِدْكَ يَتِيمًا فَآوَى﴾ (الضحى: ٦).',
                        'Sa mère Amina mourut à al-Abwaʾ, puis son grand-père ʿAbd al-Mouttalib ; son oncle Abou Talib l’éleva. « Ne t’a-t-Il pas trouvé orphelin et ne t’a-t-Il pas accueilli ? » (93:6).'),
                    S(Y('Age 25', 'في الخامسة والعشرين', 'À 25 ans'), 'Marriage to Khadija', 'الزواج من خديجة', 'Mariage avec Khadija',
                        'Known as al-Amin, the trustworthy, he traded with Khadija’s goods and she proposed to him. She was the first to believe.',
                        'وكان يُعرف بالأمين، فتاجر في مال خديجة، فخطبته لنفسها، وكانت أول من آمن به.',
                        'Connu comme al-Amin, le digne de confiance, il fit commerce avec les biens de Khadija, qui le demanda en mariage. Elle fut la première à croire.'),
                    S(Y('Age 35', 'في الخامسة والثلاثين', 'À 35 ans'), 'The Black Stone', 'وضع الحجر الأسود', 'La Pierre noire',
                        'Rebuilding the Kaʿba, the tribes nearly fought over who would place the Black Stone. He set it on a cloak that every chief held, then put it in place himself.',
                        'لما أعادت قريش بناء الكعبة كادت القبائل تقتتل على وضع الحجر الأسود، فوضعه في رداء أمسك كل زعيم بطرفه، ثم رفعه بيده إلى مكانه.',
                        'À la reconstruction de la Kaʿba, les tribus faillirent se battre pour placer la Pierre noire. Il la posa sur un manteau que chaque chef tint, puis la mit en place lui-même.')
                ] }
            ]
        },
        {
            id: 'mecca', icon: 'light_mode', title: t('The call in Mecca', 'الدعوة في مكة', 'L’appel à La Mecque'),
            blocks: [
                { steps: [
                    S(Y('610 · age 40', '٦١٠م · في الأربعين', '610 · à 40 ans'), 'The first revelation', 'بدء الوحي', 'La première révélation',
                        'In the cave of Hiraʾ, in Ramadan, Jibril came: “Read in the name of your Lord who created” (96:1–5). He returned trembling to Khadija, who comforted him (Bukhari 3).',
                        'في غار حراء في رمضان جاءه جبريل: ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾ (العلق: ١–٥)، فرجع ترجف بوادره إلى خديجة فثبّتته (البخاري ٣).',
                        'Dans la grotte de Hiraʾ, en Ramadan, Jibril vint : « Lis au nom de ton Seigneur qui a créé » (96:1–5). Il revint tremblant auprès de Khadija, qui le réconforta (Boukhari 3).'),
                    S(Y('613', '٦١٣م', '613'), 'The open call', 'الجهر بالدعوة', 'L’appel public',
                        'After three years in secret came “and warn your closest kin” (26:214). He called Quraysh from al-Safa, and Abu Lahab answered with insult (Bukhari 4770).',
                        'بعد ثلاث سنين سرّاً نزل ﴿وَأَنْذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ﴾ (الشعراء: ٢١٤)، فصعد الصفا ونادى قريشاً، فردّ أبو لهب بالشتم (البخاري ٤٧٧٠).',
                        'Après trois ans en secret vint « Et avertis tes plus proches parents » (26:214). Il appela Qouraych depuis al-Safa, et Abou Lahab répondit par l’insulte (Boukhari 4770).'),
                    S(Y('615', '٦١٥م', '615'), 'Hijra to Abyssinia', 'الهجرة إلى الحبشة', 'L’émigration en Abyssinie',
                        'Under persecution — Bilal, Sumayya and Yasir among the tortured — he sent believers to the just Christian king al-Najashi.',
                        'ولما اشتد الأذى — وعُذّب بلال وسمية وياسر — أذن لأصحابه بالهجرة إلى النجاشي الملك العادل.',
                        'Sous la persécution — Bilal, Soumayya et Yasir parmi les torturés — il envoya des croyants auprès d’al-Najachi, le roi chrétien juste.'),
                    S(Y('616–619', '٦١٦–٦١٩م', '616–619'), 'The boycott', 'حصار الشِّعب', 'Le boycott',
                        'Banu Hashim were shut in the valley of Abu Talib for about three years, eating leaves, until the pact was torn.',
                        'حوصر بنو هاشم في شعب أبي طالب نحو ثلاث سنين حتى أكلوا ورق الشجر، ثم نُقضت الصحيفة.',
                        'Les Banou Hachim furent enfermés dans la vallée d’Abou Talib environ trois ans, mangeant des feuilles, jusqu’à ce que le pacte soit déchiré.'),
                    S(Y('619', '٦١٩م', '619'), 'The year of sorrow, and Taʾif', 'عام الحزن والطائف', 'L’année de la tristesse, et Taʾif',
                        'Abu Talib and Khadija died. At Taʾif he was stoned; offered that the mountains crush them, he said: “I hope Allah will bring out of their descendants people who worship Allah alone” (Bukhari 3231).',
                        'مات أبو طالب وخديجة. وفي الطائف رُجم بالحجارة، وعُرض عليه أن يُطبق عليهم الأخشبين، فقال: «بَلْ أَرْجُو أَنْ يُخْرِجَ اللَّهُ مِنْ أَصْلَابِهِمْ مَنْ يَعْبُدُ اللَّهَ وَحْدَهُ» (البخاري ٣٢٣١).',
                        'Abou Talib et Khadija moururent. À Taʾif il fut lapidé ; quand on lui offrit d’écraser la ville entre les montagnes, il dit : « J’espère plutôt qu’Allah fera sortir de leur descendance des gens qui adoreront Allah seul » (Boukhari 3231).'),
                    S(Y('c. 620', 'نحو ٦٢٠م', 'Vers 620'), 'Al-Israʾ and al-Miʿraj', 'الإسراء والمعراج', 'Al-Israʾ et al-Miʿraj',
                        'From Mecca to Jerusalem, then through the heavens; the five daily prayers were given (17:1, Muslim 162). The date is debated.',
                        'من مكة إلى بيت المقدس، ثم إلى السماوات، وفُرضت الصلوات الخمس (الإسراء: ١، مسلم ١٦٢). واختُلف في تاريخها.',
                        'De La Mecque à Jérusalem, puis à travers les cieux ; les cinq prières furent prescrites (17:1, Mouslim 162). La date est discutée.'),
                    S(Y('621–622', '٦٢١–٦٢٢م', '621–622'), 'The pledges of ʿAqaba', 'بيعتا العقبة', 'Les serments d’ʿAqaba',
                        'Men of Yathrib (Medina) pledged to believe, then to protect him, and Musʿab ibn ʿUmayr went to teach them.',
                        'بايعه رجال من يثرب على الإيمان ثم على النصرة، وأرسل معهم مصعب بن عمير يعلّمهم.',
                        'Des hommes de Yathrib (Médine) prêtèrent serment de foi puis de protection, et Mousʿab ibn ʿOumayr partit les instruire.')
                ] }
            ]
        },
        {
            id: 'medina', icon: 'mosque', title: t('Medina', 'المدينة', 'Médine'),
            blocks: [
                { steps: [
                    S(Y('622 · 1 AH', '٦٢٢م · ١هـ', '622 · an 1'), 'The Hijra', 'الهجرة', 'L’Hégire',
                        'With Abu Bakr, three nights in the cave of Thawr: “What do you think of two whose third is Allah?” (Bukhari 3653, 9:40). Then Quba, the mosque, the brotherhood of Muhajirun and Ansar. The Hijri calendar starts here.',
                        'مع أبي بكر، ثلاث ليال في غار ثور: «مَا ظَنُّكَ يَا أَبَا بَكْرٍ بِاثْنَيْنِ اللَّهُ ثَالِثُهُمَا» (البخاري ٣٦٥٣، التوبة: ٤٠). ثم قباء، وبناء المسجد، والمؤاخاة بين المهاجرين والأنصار. ومنها يبدأ التاريخ الهجري.',
                        'Avec Abou Bakr, trois nuits dans la grotte de Thawr : « Que penses-tu de deux dont le troisième est Allah ? » (Boukhari 3653, 9:40). Puis Qouba, la mosquée, la fraternité entre Mouhajirun et Ansar. Le calendrier hégirien commence ici.'),
                    S(Y('624 · 2 AH', '٦٢٤م · ٢هـ', '624 · an 2'), 'The qibla, Ramadan and Badr', 'القبلة ورمضان وبدر', 'La qibla, le Ramadan et Badr',
                        'The qibla turned to the Kaʿba (2:144), the fast of Ramadan and zakat al-fitr were prescribed, and on 17 Ramadan 313 believers won at Badr: “Allah gave you victory at Badr when you were few” (3:123).',
                        'تحوّلت القبلة إلى الكعبة (البقرة: ١٤٤)، وفُرض صيام رمضان وزكاة الفطر، وفي ١٧ رمضان انتصر ٣١٣ مؤمناً في بدر: ﴿وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنْتُمْ أَذِلَّةٌ﴾ (آل عمران: ١٢٣).',
                        'La qibla fut tournée vers la Kaʿba (2:144), le jeûne du Ramadan et la zakat al-fitr prescrits, et le 17 Ramadan 313 croyants l’emportèrent à Badr : « Allah vous a donné la victoire à Badr alors que vous étiez faibles » (3:123).'),
                    S(Y('625 · 3 AH', '٦٢٥م · ٣هـ', '625 · an 3'), 'Uhud', 'أُحد', 'Ouhoud',
                        'The archers left the hill, and the victory turned; Hamza was martyred and the Prophet ﷺ wounded. A lesson in obedience (3:152).',
                        'ترك الرماة الجبل فانقلب النصر، واستُشهد حمزة وجُرح النبي ﷺ. درس في الطاعة (آل عمران: ١٥٢).',
                        'Les archers quittèrent la colline et la victoire tourna ; Hamza tomba martyr et le Prophète ﷺ fut blessé. Une leçon d’obéissance (3:152).'),
                    S(Y('627 · 5 AH', '٦٢٧م · ٥هـ', '627 · an 5'), 'The Trench', 'الخندق (الأحزاب)', 'La Tranchée',
                        'Ten thousand confederates besieged Medina; a trench, a wind and hosts unseen turned them back (33:9).',
                        'حاصر عشرة آلاف من الأحزاب المدينة، فردّهم الخندق والريح وجنود لم تُرَ (الأحزاب: ٩).',
                        'Dix mille coalisés assiégèrent Médine ; une tranchée, un vent et des armées invisibles les repoussèrent (33:9).'),
                    S(Y('628 · 6 AH', '٦٢٨م · ٦هـ', '628 · an 6'), 'Al-Hudaybiya', 'صلح الحديبية', 'Al-Houdaybiya',
                        'Turned back from ʿUmra, he accepted a hard truce; Allah called it “a clear victory” (48:1). Letters went to Heraclius, Chosroes and the kings.',
                        'صُدّ عن العمرة فقبل صلحاً شديداً، فسمّاه الله ﴿فَتْحًا مُبِينًا﴾ (الفتح: ١)، وأرسل كتبه إلى هرقل وكسرى والملوك.',
                        'Empêché de faire la ʿOmra, il accepta une trêve dure ; Allah l’appela « une victoire éclatante » (48:1). Des lettres partirent vers Héraclius, Chosroès et les rois.'),
                    S(Y('630 · 8 AH', '٦٣٠م · ٨هـ', '630 · an 8'), 'The conquest of Mecca', 'فتح مكة', 'La conquête de La Mecque',
                        'In Ramadan he entered Mecca almost without fighting, broke the idols reciting “Truth has come and falsehood has vanished” (17:81, Bukhari 4287), and pardoned his enemies.',
                        'في رمضان دخل مكة بلا قتال يُذكر، وكسر الأصنام وهو يقرأ ﴿جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ﴾ (الإسراء: ٨١، البخاري ٤٢٨٧)، وعفا عن أعدائه.',
                        'En Ramadan il entra à La Mecque presque sans combat, brisa les idoles en récitant « La vérité est venue et le faux a disparu » (17:81, Boukhari 4287), et pardonna à ses ennemis.'),
                    S(Y('630 · 9 AH', '٦٣٠م · ٩هـ', '630 · an 9'), 'Tabuk and the delegations', 'تبوك وعام الوفود', 'Tabouk et les délégations',
                        'The march to Tabuk in the heat, then tribes came from all Arabia to accept Islam: “people entering the religion of Allah in multitudes” (110:2).',
                        'غزوة تبوك في الحرّ، ثم جاءت الوفود من كل جزيرة العرب: ﴿وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا﴾ (النصر: ٢).',
                        'L’expédition de Tabouk dans la chaleur, puis les tribus de toute l’Arabie vinrent embrasser l’islam : « les gens entrer en foule dans la religion d’Allah » (110:2).')
                ] }
            ]
        },
        {
            id: 'farewell', icon: 'landscape', title: t('The farewell', 'الوداع', 'L’adieu'),
            blocks: [
                { steps: [
                    S(Y('632 · 10 AH', '٦٣٢م · ١٠هـ', '632 · an 10'), 'The Farewell Pilgrimage', 'حجة الوداع', 'Le pèlerinage d’adieu',
                        'At ʿArafa: “Your blood and your property are sacred to one another…” and the advice about women (Muslim 1218). Then came “Today I have perfected your religion for you” (5:3).',
                        'في عرفة: «إِنَّ دِمَاءَكُمْ وَأَمْوَالَكُمْ حَرَامٌ عَلَيْكُمْ…» والوصية بالنساء (مسلم ١٢١٨)، ونزل ﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ﴾ (المائدة: ٣).',
                        'À ʿArafa : « Votre sang et vos biens vous sont sacrés… » et la recommandation au sujet des femmes (Mouslim 1218). Puis vint « Aujourd’hui J’ai parachevé pour vous votre religion » (5:3).'),
                    S(Y('632 · 11 AH', '٦٣٢م · ١١هـ', '632 · an 11'), 'His death', 'الوفاة', 'Sa mort',
                        'On a Monday of Rabiʿ al-Awwal, in ʿAʾisha’s room, at sixty-three (Bukhari 3536). Abu Bakr said: “Whoever worshipped Muhammad, Muhammad has died; whoever worships Allah, Allah is alive and does not die,” and recited 3:144.',
                        'يوم الاثنين من ربيع الأول، في حجرة عائشة، وهو ابن ثلاث وستين (البخاري ٣٥٣٦). وقال أبو بكر: من كان يعبد محمداً فإن محمداً قد مات، ومن كان يعبد الله فإن الله حيّ لا يموت، وتلا آل عمران: ١٤٤.',
                        'Un lundi de Rabiʿ al-Awwal, dans la chambre de ʿAʾicha, à soixante-trois ans (Boukhari 3536). Abou Bakr dit : « Qui adorait Muhammad, Muhammad est mort ; qui adore Allah, Allah est vivant et ne meurt pas », puis récita 3:144.')
                ] },
                { verse: [3, 144] },
                { verse: [33, 56] },
                { links: [
                    { href: '/tartib-ahdath-as-sira/', icon: 'date_range', label: t('The Seerah year by year', 'ترتيب أحداث السيرة', 'La Sira année par année') },
                    { href: '/hifz-nasab-an-nabi/', icon: 'schema', label: t('Memorise the Prophet’s lineage ﷺ', 'حفظ نسب النبي ﷺ', 'Mémoriser la lignée du Prophète ﷺ') },
                    { href: '/as-salat-al-ibrahimiyya/', icon: 'flare', label: t('Salat Ibrahimiya', 'الصلاة الإبراهيمية', 'La prière abrahamique') },
                    { href: '/shakhsiyyat-min-al-quran-was-sunna/', icon: 'person_book', label: t('People of the Quran and Sunnah', 'شخصيات من القرآن والسنة', 'Figures du Coran et de la Sunna') },
                    { href: '/al-hadith-an-nabawi/', icon: 'history_edu', label: t('Hadith', 'الحديث', 'Hadith') }
                ] }
            ]
        }
    ]
};

makeGuideApp('sira', DOC, { ar: 'السيرة النبوية', en: 'The Seerah', fr: 'La Sira' }, { saveProgress });
