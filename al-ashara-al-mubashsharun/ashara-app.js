import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Ten promised Paradise: the hadith that names them, then each one with what he is known for. Hadith numbers
// checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const C = (icon, en, ar, fr, ten, tar, tfr) => ({ icon, title: t(en, ar, fr), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('Ten men named in one hadith, each told by the Prophet ﷺ in his lifetime that he is in Paradise. Many others were promised it too; these ten were named together.',
        'عشرة رجال ذُكروا في حديث واحد، بشّر كلًّا منهم النبي ﷺ في حياته بالجنة. وبُشّر بها غيرهم كثير، لكن هؤلاء ذُكروا معًا.',
        'Dix hommes nommés dans un seul hadith, à chacun desquels le Prophète ﷺ annonça de son vivant qu’il est au Paradis. Beaucoup d’autres reçurent cette promesse ; ces dix furent nommés ensemble.'),
    sections: [
        {
            id: 'hadith', icon: 'format_quote', title: t('The hadith', 'الحديث', 'Le hadith'),
            blocks: [
                H('“Abu Bakr is in Paradise, ʿUmar is in Paradise, ʿUthman is in Paradise, ʿAli is in Paradise, Talha is in Paradise, al-Zubayr is in Paradise, ʿAbd al-Rahman ibn ʿAwf is in Paradise, Saʿd is in Paradise, Saʿid is in Paradise, and Abu ʿUbayda ibn al-Jarrah is in Paradise.”',
                    '«أَبُو بَكْرٍ فِي الْجَنَّةِ، وَعُمَرُ فِي الْجَنَّةِ، وَعُثْمَانُ فِي الْجَنَّةِ، وَعَلِيٌّ فِي الْجَنَّةِ، وَطَلْحَةُ فِي الْجَنَّةِ، وَالزُّبَيْرُ فِي الْجَنَّةِ، وَعَبْدُ الرَّحْمَنِ بْنُ عَوْفٍ فِي الْجَنَّةِ، وَسَعْدٌ فِي الْجَنَّةِ، وَسَعِيدٌ فِي الْجَنَّةِ، وَأَبُو عُبَيْدَةَ بْنُ الْجَرَّاحِ فِي الْجَنَّةِ».',
                    '« Abou Bakr est au Paradis, ʿOmar est au Paradis, ʿOthman est au Paradis, ʿAli est au Paradis, Talha est au Paradis, az-Zoubayr est au Paradis, ʿAbd ar-Rahman ibn ʿAwf est au Paradis, Saʿd est au Paradis, Saʿid est au Paradis, et Abou ʿOubayda ibn al-Jarrah est au Paradis. »',
                    t('al-Tirmidhi 3747, Abu Dawud 4649, graded sahih', 'الترمذي ٣٧٤٧، أبو داود ٤٦٤٩، وصححه', 'at-Tirmidhi 3747, Abou Daoud 4649, jugé authentique')),
                H('“Do not insult my Companions: if one of you spent gold like Uhud, it would not reach a handful of theirs, nor half of it.”',
                    '«لَا تَسُبُّوا أَصْحَابِي، فَلَوْ أَنَّ أَحَدَكُمْ أَنْفَقَ مِثْلَ أُحُدٍ ذَهَبًا مَا بَلَغَ مُدَّ أَحَدِهِمْ وَلَا نَصِيفَهُ».',
                    '« N’insultez pas mes Compagnons : si l’un de vous dépensait l’équivalent d’Ouhoud en or, il n’atteindrait pas une poignée de l’un d’eux, ni sa moitié. »',
                    t('Bukhari 3673', 'البخاري ٣٦٧٣', 'Boukhari 3673'))
            ]
        },
        {
            id: 'four', icon: 'workspace_premium', title: t('The four caliphs', 'الخلفاء الأربعة', 'Les quatre califes'),
            blocks: [
                { cards: [
                    C('verified', 'Abu Bakr al-Siddiq', 'أبو بكر الصديق', 'Abou Bakr as-Siddiq',
                        'The first man to believe, his companion in the cave (9:40), and the first caliph. On Uhud the Prophet ﷺ said: “Be still, Uhud: on you are a prophet, a siddiq and two martyrs” (Bukhari 3675).',
                        'أول من آمن من الرجال، وصاحبه في الغار (التوبة: ٤٠)، وأول الخلفاء. وعلى أحد قال ﷺ: «اثْبُتْ أُحُدُ، فَإِنَّمَا عَلَيْكَ نَبِيٌّ وَصِدِّيقٌ وَشَهِيدَانِ» (البخاري ٣٦٧٥).',
                        'Le premier homme à croire, son compagnon dans la grotte (9:40), et le premier calife. Sur Ouhoud le Prophète ﷺ dit : « Reste immobile, Ouhoud : sur toi il y a un prophète, un siddiq et deux martyrs » (Boukhari 3675).'),
                    C('gavel', 'ʿUmar ibn al-Khattab', 'عمر بن الخطاب', 'ʿOmar ibn al-Khattab',
                        'Al-Faruq, whose conversion strengthened the Muslims; the second caliph, who founded the Hijri calendar. “Never does Shaytan meet you on a path without taking a path other than yours” (Bukhari 3683).',
                        'الفاروق، أعزّ الله بإسلامه المسلمين، وثاني الخلفاء، ووضع التاريخ الهجري. «مَا لَقِيَكَ الشَّيْطَانُ سَالِكًا فَجًّا قَطُّ إِلَّا سَلَكَ فَجًّا غَيْرَ فَجِّكَ» (البخاري ٣٦٨٣).',
                        'Al-Farouq, dont la conversion renforça les musulmans ; le deuxième calife, qui fonda le calendrier de l’Hégire. « Jamais Satan ne te croise sur un chemin sans en prendre un autre que le tien » (Boukhari 3683).'),
                    C('menu_book', 'ʿUthman ibn ʿAffan', 'عثمان بن عفان', 'ʿOthman ibn ʿAffan',
                        'Dhu al-Nurayn, married to two daughters of the Prophet ﷺ; he equipped the army of Tabuk and gathered the Ummah on one mushaf. He was given the glad tidings of Paradise “with a trial that will befall him” (Bukhari 3695), and died a martyr.',
                        'ذو النورين، تزوّج ابنتين للنبي ﷺ، جهّز جيش العسرة، وجمع الأمة على مصحف واحد. بُشّر بالجنة «عَلَى بَلْوَى تُصِيبُهُ» (البخاري ٣٦٩٥)، وقُتل شهيدًا.',
                        'Dhou an-Nourayn, époux de deux filles du Prophète ﷺ ; il équipa l’armée de Tabouk et réunit la Oumma sur un seul mushaf. Il reçut la bonne nouvelle du Paradis « avec une épreuve qui l’atteindra » (Boukhari 3695), et mourut martyr.'),
                    C('shield', 'ʿAli ibn Abi Talib', 'علي بن أبي طالب', 'ʿAli ibn Abi Talib',
                        'His cousin and son-in-law, the first boy to believe, the hero of Khaybar who received the banner (Bukhari 4210), and the fourth caliph. “Are you not content to be to me as Harun was to Musa?” (Bukhari 3706).',
                        'ابن عمه وصهره، أول من أسلم من الصبيان، فاتح خيبر الذي أُعطي الراية (البخاري ٤٢١٠)، ورابع الخلفاء. «أَمَا تَرْضَى أَنْ تَكُونَ مِنِّي بِمَنْزِلَةِ هَارُونَ مِنْ مُوسَى؟» (البخاري ٣٧٠٦).',
                        'Son cousin et gendre, le premier enfant à croire, le héros de Khaybar qui reçut l’étendard (Boukhari 4210), et le quatrième calife. « N’es-tu pas satisfait d’être pour moi ce que Haroun était pour Moussa ? » (Boukhari 3706).')
                ] }
            ]
        },
        {
            id: 'six', icon: 'groups', title: t('The other six', 'الستة الباقون', 'Les six autres'),
            blocks: [
                { cards: [
                    C('front_hand', 'Talha ibn ʿUbaydullah', 'طلحة بن عبيد الله', 'Talha ibn ʿOubaydoullah',
                        'At Uhud he shielded the Prophet ﷺ with his own hand until it was paralysed; Talha used to tell of that day.',
                        'يوم أحد وقى النبي ﷺ بيده حتى شُلّت، وكان يحدّث عن ذلك اليوم.',
                        'À Ouhoud, il protégea le Prophète ﷺ de sa propre main jusqu’à ce qu’elle reste paralysée ; Talha racontait ce jour.'),
                    C('military_tech', 'al-Zubayr ibn al-ʿAwwam', 'الزبير بن العوام', 'az-Zoubayr ibn al-ʿAwwam',
                        'His cousin, son of Safiyya: “Every prophet has a disciple, and my disciple is al-Zubayr” (Bukhari 2846).',
                        'ابن عمته صفية: «إِنَّ لِكُلِّ نَبِيٍّ حَوَارِيًّا، وَحَوَارِيَّ الزُّبَيْرُ» (البخاري ٢٨٤٦).',
                        'Son cousin, fils de Safiyya : « Chaque prophète a un apôtre, et mon apôtre est az-Zoubayr » (Boukhari 2846).'),
                    C('storefront', 'ʿAbd al-Rahman ibn ʿAwf', 'عبد الرحمن بن عوف', 'ʿAbd ar-Rahman ibn ʿAwf',
                        'He arrived in Madina with nothing, refused his brother’s offer of half his wealth, asked for the market, and became among the richest and most generous of the Companions (Bukhari 2049).',
                        'قدم المدينة لا يملك شيئًا، فأبى أن يأخذ شطر مال أخيه وقال: دلّوني على السوق، فصار من أغنى الصحابة وأكثرهم صدقة (البخاري ٢٠٤٩).',
                        'Il arriva à Médine sans rien, refusa la moitié des biens offerte par son frère, demanda le marché, et devint l’un des Compagnons les plus riches et les plus généreux (Boukhari 2049).'),
                    C('my_location', 'Saʿd ibn Abi Waqqas', 'سعد بن أبي وقاص', 'Saʿd ibn Abi Waqqas',
                        'The first to shoot an arrow for Allah; at Uhud the Prophet ﷺ said to him: “Shoot, may my father and mother be your ransom” (Bukhari 4059). He led the conquest of Iraq.',
                        'أول من رمى بسهم في سبيل الله، وقال له ﷺ يوم أحد: «ارْمِ فِدَاكَ أَبِي وَأُمِّي» (البخاري ٤٠٥٩). وقاد فتح العراق.',
                        'Le premier à tirer une flèche pour Allah ; à Ouhoud le Prophète ﷺ lui dit : « Tire, que mon père et ma mère soient ta rançon » (Boukhari 4059). Il mena la conquête de l’Irak.'),
                    C('person', 'Saʿid ibn Zayd', 'سعيد بن زيد', 'Saʿid ibn Zayd',
                        'Son of Zayd ibn ʿAmr, who sought the religion of Ibrahim before Islam; ʿUmar’s brother-in-law, in whose house ʿUmar heard the Quran and believed. He is the one who narrated the hadith of the Ten.',
                        'ابن زيد بن عمرو الذي طلب دين إبراهيم قبل الإسلام، وصهر عمر، في بيته سمع عمر القرآن فأسلم. وهو راوي حديث العشرة.',
                        'Fils de Zayd ibn ʿAmr, qui chercha la religion d’Ibrahim avant l’islam ; beau-frère de ʿOmar, chez qui ʿOmar entendit le Coran et crut. C’est lui qui rapporta le hadith des Dix.'),
                    C('handshake', 'Abu ʿUbayda ibn al-Jarrah', 'أبو عبيدة بن الجراح', 'Abou ʿOubayda ibn al-Jarrah',
                        '“Every nation has a trustworthy one, and the trustworthy one of this Ummah is Abu ʿUbayda” (Bukhari 3744). He led the armies in Syria and died there of the plague.',
                        '«إِنَّ لِكُلِّ أُمَّةٍ أَمِينًا، وَإِنَّ أَمِينَنَا أَيَّتُهَا الْأُمَّةُ أَبُو عُبَيْدَةَ بْنُ الْجَرَّاحِ» (البخاري ٣٧٤٤). قاد الجيوش في الشام ومات فيها بالطاعون.',
                        '« Chaque nation a son homme de confiance, et celui de cette Oumma est Abou ʿOubayda » (Boukhari 3744). Il mena les armées en Syrie et y mourut de la peste.')
                ] },
                { links: [
                    { href: '/as-sahaba-wa-al-al-bayt/', icon: 'groups', label: t('The Companions and the Prophet’s family', 'الصحابة وآل البيت', 'Les Compagnons et la famille du Prophète') },
                    { href: '/as-sira-an-nabawiyya/', icon: 'auto_stories', label: t('The Sira', 'السيرة النبوية', 'La Sira') }
                ] }
            ]
        }
    ]
};

makeGuideApp('ashara', DOC, { ar: 'العشرة المبشرون بالجنة', en: 'The Ten promised Paradise', fr: 'Les Dix promis au Paradis' }, { saveProgress });
