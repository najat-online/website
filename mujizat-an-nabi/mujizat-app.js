import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The miracles of the Prophet ﷺ: the Quran first, then the signs the Companions saw, then what he foretold.
// Only what is in the Quran or authentic hadith. Hadith numbers checked in /api/hadith.
const C = (icon, en, ar, fr, ten, tar, tfr) => ({ icon, title: t(en, ar, fr), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('Every prophet was given signs; the greatest given to Muhammad ﷺ is a Book that is still read, unchanged, and still challenges. And the Companions saw many more with their own eyes.',
        'ما من نبي إلا أُعطي آيات، وأعظم ما أُعطيه محمد ﷺ كتاب ما زال يُتلى كما نزل ويتحدّى. ورأى الصحابة غير ذلك كثيرًا بأعينهم.',
        'Chaque prophète reçut des signes ; le plus grand donné à Mouhammad ﷺ est un Livre toujours récité, inchangé, et qui défie encore. Et les Compagnons en virent bien d’autres de leurs yeux.'),
    sections: [
        {
            id: 'quran', icon: 'menu_book', title: t('The Quran, the lasting miracle', 'القرآن، المعجزة الباقية', 'Le Coran, le miracle durable'),
            blocks: [
                { verse: [17, 88, 88] },
                { p: t('It was revealed to a man who could not read or write (29:48), it challenges to bring one surah like it (2:23), and it is preserved: “Indeed, We sent down the Reminder, and We will be its guardian” (15:9).', 'أُنزل على رجل أمّي لا يقرأ ولا يكتب (العنكبوت: ٤٨)، وتحدّى أن يؤتى بسورة من مثله (البقرة: ٢٣)، وهو محفوظ: «إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ» (الحجر: ٩).', 'Il fut révélé à un homme qui ne savait ni lire ni écrire (29:48), il défie de produire une seule sourate semblable (2:23), et il est préservé : « C’est Nous qui avons fait descendre le Rappel, et c’est Nous qui en sommes gardien » (15:9).') }
            ]
        },
        {
            id: 'seen', icon: 'visibility', title: t('Signs the Companions saw', 'آيات رآها الصحابة', 'Des signes vus par les Compagnons'),
            blocks: [
                { cards: [
                    C('dark_mode', 'The moon split', 'انشقاق القمر', 'La lune fendue', 'The Makkans asked for a sign and the moon split in two (Bukhari 3636): “The Hour has come near, and the moon has split” (54:1).', 'سأل أهل مكة آية فانشقّ القمر شقّتين (البخاري ٣٦٣٦): «اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ» (القمر: ١).', 'Les Mecquois demandèrent un signe et la lune se fendit en deux (Boukhari 3636) : « L’Heure approche, et la lune s’est fendue » (54:1).'),
                    C('water_drop', 'Water from his fingers', 'نبع الماء من بين أصابعه', 'L’eau entre ses doigts', 'With a little water in a vessel, water flowed from between his fingers until all made wudu (Bukhari 3576).', 'وضع يده في إناء فيه ماء قليل، فجعل الماء ينبع من بين أصابعه حتى توضّأ القوم (البخاري ٣٥٧٦).', 'Avec un peu d’eau dans un récipient, l’eau jaillit d’entre ses doigts jusqu’à ce que tous fassent leurs ablutions (Boukhari 3576).'),
                    C('forest', 'The weeping palm trunk', 'حنين الجذع', 'Le tronc qui pleura', 'When he moved to the new minbar, the palm trunk he used to lean on cried like a child until he came and held it (Bukhari 3583).', 'لما تحوّل إلى المنبر حنّ الجذع الذي كان يخطب عليه كالصبي، حتى نزل فضمّه (البخاري ٣٥٨٣).', 'Quand il passa au nouveau minbar, le tronc de palmier sur lequel il s’appuyait pleura comme un enfant, jusqu’à ce qu’il vienne l’étreindre (Boukhari 3583).'),
                    C('restaurant', 'Food that multiplied', 'تكثير الطعام', 'La nourriture multipliée', 'At the Trench, a small goat and a little barley fed a thousand men, and the pot was still full (Bukhari 4101).', 'يوم الخندق أطعم عناقًا وصاعًا من شعير ألف رجل، والبرمة ما زالت تغطّ (البخاري ٤١٠١).', 'Lors de la Tranchée, un chevreau et un peu d’orge nourrirent mille hommes, et la marmite restait pleine (Boukhari 4101).'),
                    C('hearing', 'Food that glorified Allah', 'تسبيح الطعام', 'La nourriture qui glorifiait', 'Ibn Masʿud: “We used to hear the food glorifying Allah while it was being eaten” (Bukhari 3579).', 'قال ابن مسعود: «وَلَقَدْ كُنَّا نَسْمَعُ تَسْبِيحَ الطَّعَامِ وَهُوَ يُؤْكَلُ» (البخاري ٣٥٧٩).', 'Ibn Masʿoud : « Nous entendions la nourriture glorifier Allah pendant qu’on la mangeait » (Boukhari 3579).'),
                    C('landscape', 'The stone that greeted him', 'الحجر يسلّم عليه', 'La pierre qui le saluait', '“I know a stone in Makka that used to greet me before I was sent” (Muslim 2277).', '«إِنِّي لَأَعْرِفُ حَجَرًا بِمَكَّةَ كَانَ يُسَلِّمُ عَلَيَّ قَبْلَ أَنْ أُبْعَثَ» (مسلم ٢٢٧٧).', '« Je connais une pierre à La Mecque qui me saluait avant que je sois envoyé » (Mouslim 2277).'),
                    C('flight', 'The Night Journey', 'الإسراء والمعراج', 'Le Voyage nocturne', 'From Makka to al-Aqsa and up through the heavens in one night (17:1).', 'من مكة إلى الأقصى ثم إلى السماوات في ليلة واحدة (الإسراء: ١).', 'De La Mecque à al-Aqsa puis à travers les cieux en une seule nuit (17:1).')
                ] }
            ]
        },
        {
            id: 'foretold', icon: 'campaign', title: t('What he foretold', 'ما أخبر به', 'Ce qu’il annonça'),
            blocks: [
                { list: [
                    t('The victory of the Romans within a few years, after their defeat (30:2–4).', 'غلبة الروم في بضع سنين بعد هزيمتهم (الروم: ٢–٤).', 'La victoire des Romains en quelques années, après leur défaite (30:2–4).'),
                    t('That Fatima would be the first of his family to join him (Bukhari 3624).', 'أن فاطمة أول أهله لحوقًا به (البخاري ٣٦٢٤).', 'Que Fatima serait la première de sa famille à le rejoindre (Boukhari 3624).'),
                    t('That ʿUthman would be given Paradise “with a trial that will befall him” (Bukhari 3695).', 'وبشّر عثمان بالجنة «عَلَى بَلْوَى تُصِيبُهُ» (البخاري ٣٦٩٥).', 'Que ʿOthman aurait le Paradis « avec une épreuve qui l’atteindra » (Boukhari 3695).'),
                    t('The signs of the Hour, many already seen.', 'وعلامات الساعة، وقد ظهر كثير منها.', 'Les signes de l’Heure, dont beaucoup sont déjà apparus.')
                ] },
                { links: [
                    { href: '/alamat-as-saa/', icon: 'hourglass_empty', label: t('The signs of the Hour', 'علامات الساعة', 'Les signes de l’Heure') },
                    { href: '/ash-shamail/', icon: 'face', label: t('His description ﷺ', 'الشمائل المحمدية', 'Sa description ﷺ') }
                ] }
            ]
        }
    ]
};

makeGuideApp('mujizat', DOC, { ar: 'معجزات النبي ﷺ', en: 'The miracles of the Prophet ﷺ', fr: 'Les miracles du Prophète ﷺ' }, { saveProgress });
