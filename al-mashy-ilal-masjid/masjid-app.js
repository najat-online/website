import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base } from '../lib/ui.js';
import { calcStyles } from '../lib/calc.js';
import { store, saveProgress, logActivity, dayKey } from '../lib/store.js';
import { t } from '../lib/guide.js';

// To the mosque (المشي إلى المسجد): your walk counted in steps — each one raises a degree and erases a sin
// (Bukhari 647), the way back written too (Muslim 663) — the prayers prayed at the mosque today and this week,
// then the guide: the virtue of walking, leaving home, entering and leaving, tahiyyat al-masjid, etiquette.
// Idea from MosqueSteps (ummah.build); no step sensor: the distance is entered once and kept on the device.
const PRAYERS = [t('Fajr', 'الفجر', 'Fajr'), t('Dhuhr', 'الظهر', 'Dhohr'), t('ʿAsr', 'العصر', 'ʿAsr'), t('Maghrib', 'المغرب', 'Maghrib'), t('ʿIsha', 'العشاء', 'ʿIcha')];
const STEP_M = 0.75; // an average step, in metres
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const GUIDE = {
    sections: [
        {
            id: 'walk', icon: 'directions_walk', title: t('Every step is written', 'كل خطوة تُكتب', 'Chaque pas est écrit'),
            blocks: [
                H('“Whoever purifies himself in his house, then walks to one of the houses of Allah to fulfil one of the obligations of Allah, one of his steps erases a sin and the other raises a degree.”',
                    '«مَنْ تَطَهَّرَ فِي بَيْتِهِ، ثُمَّ مَشَى إِلَى بَيْتٍ مِنْ بُيُوتِ اللَّهِ، لِيَقْضِيَ فَرِيضَةً مِنْ فَرَائِضِ اللَّهِ، كَانَتْ خَطْوَتَاهُ إِحْدَاهُمَا تَحُطُّ خَطِيئَةً، وَالْأُخْرَى تَرْفَعُ دَرَجَةً».',
                    '« Celui qui se purifie chez lui puis marche vers l’une des maisons d’Allah pour accomplir l’une des obligations d’Allah, l’un de ses pas efface un péché et l’autre élève d’un degré. »',
                    t('Muslim 666 (Abu Hurayra)', 'مسلم ٦٦٦ (أبو هريرة)', 'Mouslim 666 (Abou Hourayra)')),
                H('“…then he goes out to the mosque, nothing taking him out but the prayer: he takes no step without being raised a degree by it and a sin being removed from him. When he prays, the angels keep praying for him as long as he is in his place: O Allah, bless him; O Allah, have mercy on him.”',
                    '«…ثُمَّ خَرَجَ إِلَى الْمَسْجِدِ لَا يُخْرِجُهُ إِلَّا الصَّلَاةُ، لَمْ يَخْطُ خَطْوَةً إِلَّا رُفِعَتْ لَهُ بِهَا دَرَجَةٌ، وَحُطَّ عَنْهُ بِهَا خَطِيئَةٌ، فَإِذَا صَلَّى لَمْ تَزَلِ الْمَلَائِكَةُ تُصَلِّي عَلَيْهِ مَا دَامَ فِي مُصَلَّاهُ: اللَّهُمَّ صَلِّ عَلَيْهِ، اللَّهُمَّ ارْحَمْهُ».',
                    '« …puis il sort vers la mosquée, rien ne le faisant sortir que la prière : il ne fait aucun pas sans être élevé d’un degré et sans qu’un péché lui soit ôté. Quand il prie, les anges ne cessent de prier pour lui tant qu’il reste à sa place : Ô Allah, bénis-le ; Ô Allah, fais-lui miséricorde. »',
                    t('Bukhari 647 (Abu Hurayra)', 'البخاري ٦٤٧ (أبو هريرة)', 'Boukhari 647 (Abou Hourayra)')),
                { p: t('The farther, the greater: “The people with the greatest reward for the prayer are those who walk the farthest to it” (Bukhari 651). When Banu Salima wanted to move next to the mosque he ﷺ said: “Your homes! Your footprints are written” (Muslim 665). And the way home is counted too: a man far from the mosque wanted “my walk to the mosque and my return to my family” written, and he ﷺ said: “Allah has gathered all of that for you” (Muslim 663).',
                    'وكلما بعُد كان أعظم: «أَعْظَمُ النَّاسِ أَجْرًا فِي الصَّلَاةِ أَبْعَدُهُمْ فَأَبْعَدُهُمْ مَمْشًى» (البخاري ٦٥١). ولما أراد بنو سلمة أن ينتقلوا قرب المسجد قال ﷺ: «دِيَارَكُمْ تُكْتَبْ آثَارُكُمْ» (مسلم ٦٦٥). والرجوع يُكتب أيضاً: أراد رجل بعيد الدار أن يُكتب له «مَمْشَايَ إِلَى الْمَسْجِدِ وَرُجُوعِي إِذَا رَجَعْتُ إِلَى أَهْلِي»، فقال ﷺ: «قَدْ جَمَعَ اللَّهُ لَكَ ذَلِكَ كُلَّهُ» (مسلم ٦٦٣).',
                    'Plus c’est loin, plus c’est grand : « Ceux qui ont la plus grande récompense pour la prière sont ceux qui marchent le plus loin pour y venir » (Boukhari 651). Quand les Banou Salima voulurent s’installer près de la mosquée, il ﷺ dit : « Restez chez vous ! Vos pas sont écrits » (Mouslim 665). Et le retour compte aussi : un homme loin de la mosquée voulait que soient écrits « ma marche vers la mosquée et mon retour chez les miens », et il ﷺ dit : « Allah t’a réuni tout cela » (Mouslim 663).') },
                H('“Give glad tidings to those who walk in the darkness to the mosques of complete light on the Day of Resurrection.”',
                    '«بَشِّرِ الْمَشَّائِينَ فِي الظُّلَمِ إِلَى الْمَسَاجِدِ بِالنُّورِ التَّامِّ يَوْمَ الْقِيَامَةِ».',
                    '« Annonce à ceux qui marchent dans l’obscurité vers les mosquées une lumière complète le Jour de la Résurrection. »',
                    t('Abu Dawud 561 (Burayda), sahih', 'أبو داود ٥٦١ (بريدة)، صحيح', 'Abou Daoud 561 (Bourayda), authentique')),
                { p: t('“Shall I tell you what Allah erases sins and raises degrees by? Wudu done well despite hardship, many steps to the mosques, and waiting for the prayer after the prayer: that is the ribat” (Muslim 251).', '«أَلَا أَدُلُّكُمْ عَلَى مَا يَمْحُو اللَّهُ بِهِ الْخَطَايَا وَيَرْفَعُ بِهِ الدَّرَجَاتِ؟ إِسْبَاغُ الْوُضُوءِ عَلَى الْمَكَارِهِ، وَكَثْرَةُ الْخُطَا إِلَى الْمَسَاجِدِ، وَانْتِظَارُ الصَّلَاةِ بَعْدَ الصَّلَاةِ، فَذَلِكُمُ الرِّبَاطُ» (مسلم ٢٥١).', '« Voulez-vous que je vous indique ce par quoi Allah efface les péchés et élève les degrés ? Les ablutions bien faites malgré la difficulté, les nombreux pas vers les mosquées, et l’attente de la prière après la prière : voilà le ribat » (Mouslim 251).') },
                { p: t('Prayer in congregation is twenty-seven degrees above prayer alone (Bukhari 645), and whoever goes to the mosque morning or evening, Allah prepares for him a place in Paradise each time (Bukhari 662).', 'وصلاة الجماعة تفضل صلاة الفذّ بسبع وعشرين درجة (البخاري ٦٤٥)، و«مَنْ غَدَا إِلَى الْمَسْجِدِ وَرَاحَ أَعَدَّ اللَّهُ لَهُ نُزُلَهُ مِنَ الْجَنَّةِ كُلَّمَا غَدَا أَوْ رَاحَ» (البخاري ٦٦٢).', 'La prière en groupe dépasse de vingt-sept degrés la prière seul (Boukhari 645), et celui qui va à la mosquée matin ou soir, Allah lui prépare une demeure au Paradis à chaque fois (Boukhari 662).') }
            ]
        },
        {
            id: 'way', icon: 'door_open', title: t('From home to the mosque', 'من البيت إلى المسجد', 'De la maison à la mosquée'),
            blocks: [
                { steps: [
                    { title: t('Wudu at home', 'الوضوء في البيت', 'Les ablutions à la maison'), text: t('“Whoever purifies himself in his house…” (Muslim 666). Wear clean clothes; avoid garlic and onion (Muslim 564).', '«مَنْ تَطَهَّرَ فِي بَيْتِهِ…» (مسلم ٦٦٦). والبس نظيفاً، واجتنب الثوم والبصل (مسلم ٥٦٤).', '« Celui qui se purifie chez lui… » (Mouslim 666). Portez des habits propres ; évitez l’ail et l’oignon (Mouslim 564).') },
                    { title: t('Leaving home', 'الخروج من البيت', 'En sortant'), text: t('«بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ»: “You are guided, sufficed and protected” (Abu Dawud 5095).', '«بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ»، فيقال له: «هُدِيتَ وَكُفِيتَ وَوُقِيتَ» (أبو داود ٥٠٩٥).', '«بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» : « Tu es guidé, suffi et protégé » (Abou Daoud 5095).') },
                    { title: t('On the way', 'في الطريق', 'En chemin'), text: t('The duʿa of going to the mosque in Hisn al-Muslim, from the night Ibn ʿAbbas spent with him ﷺ: «اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا…» (Bukhari 6316, Muslim 763). Do not interlace your fingers: you are already in prayer (Abu Dawud 562).', 'ودعاء الذهاب إلى المسجد في حصن المسلم، من ليلة ابن عباس عند النبي ﷺ: «اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا…» (البخاري ٦٣١٦، مسلم ٧٦٣). ولا تشبّك بين أصابعك فإنك في صلاة (أبو داود ٥٦٢).', 'L’invocation pour aller à la mosquée de Hisn al-Mouslim, de la nuit qu’Ibn ʿAbbas passa auprès de lui ﷺ : «اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا…» (Boukhari 6316, Mouslim 763). N’entrecroisez pas les doigts : vous êtes déjà en prière (Abou Daoud 562).') },
                    { title: t('With calm', 'بالسكينة', 'Avec calme'), text: t('“When the iqama is called, do not come running; come walking with calm. Pray what you catch and complete what you missed” (Bukhari 908, Muslim 602).', '«إِذَا أُقِيمَتِ الصَّلَاةُ فَلَا تَأْتُوهَا تَسْعَوْنَ، وَأْتُوهَا تَمْشُونَ وَعَلَيْكُمُ السَّكِينَةُ، فَمَا أَدْرَكْتُمْ فَصَلُّوا، وَمَا فَاتَكُمْ فَأَتِمُّوا» (البخاري ٩٠٨، مسلم ٦٠٢).', '« Quand l’iqama est appelée, n’y venez pas en courant ; venez en marchant avec calme. Priez ce que vous rattrapez et complétez ce que vous avez manqué » (Boukhari 908, Mouslim 602).') },
                    { title: t('Entering, right foot first', 'الدخول باليمنى', 'Entrer du pied droit'), text: t('Send salam on the Prophet ﷺ, then: «اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ» (Muslim 713, Abu Dawud 465).', 'سلّم على النبي ﷺ ثم قل: «اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ» (مسلم ٧١٣، أبو داود ٤٦٥).', 'Saluez le Prophète ﷺ, puis : «اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ» (Mouslim 713, Abou Daoud 465).') },
                    { title: t('Two rakʿas before sitting', 'ركعتان قبل الجلوس', 'Deux rakʿas avant de s’asseoir'), text: t('“When one of you enters the mosque, let him pray two rakʿas before he sits” (Bukhari 444). The Sunnah prayer or the obligatory one counts for it.', '«إِذَا دَخَلَ أَحَدُكُمُ الْمَسْجِدَ فَلْيَرْكَعْ رَكْعَتَيْنِ قَبْلَ أَنْ يَجْلِسَ» (البخاري ٤٤٤). وتجزئ عنها السنة الراتبة أو الفريضة.', '« Quand l’un de vous entre à la mosquée, qu’il prie deux rakʿas avant de s’asseoir » (Boukhari 444). La sunna ou la prière obligatoire en tient lieu.') },
                    { title: t('Waiting for the prayer', 'انتظار الصلاة', 'Attendre la prière'), text: t('“The angels pray for one of you as long as he stays in his place of prayer: O Allah, forgive him; O Allah, have mercy on him. He is in prayer as long as the prayer holds him back” (Bukhari 659). Fill the wait with Quran and dhikr, and stand for the iqama when you see the imam (Bukhari 637).', '«الْمَلَائِكَةُ تُصَلِّي عَلَى أَحَدِكُمْ مَا دَامَ فِي مُصَلَّاهُ: اللَّهُمَّ اغْفِرْ لَهُ، اللَّهُمَّ ارْحَمْهُ، لَا يَزَالُ أَحَدُكُمْ فِي صَلَاةٍ مَا دَامَتِ الصَّلَاةُ تَحْبِسُهُ» (البخاري ٦٥٩). املأ الانتظار بالقرآن والذكر، وقم للإقامة إذا رأيت الإمام (البخاري ٦٣٧).', '« Les anges prient pour l’un de vous tant qu’il reste à sa place de prière : Ô Allah, pardonne-lui ; Ô Allah, fais-lui miséricorde. Il est en prière tant que la prière le retient » (Boukhari 659). Remplissez l’attente de Coran et de dhikr, et levez-vous pour l’iqama quand vous voyez l’imam (Boukhari 637).') },
                    { title: t('Leaving, left foot first', 'الخروج باليسرى', 'Sortir du pied gauche'), text: t('«اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ» (Muslim 713).', '«اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ» (مسلم ٧١٣).', '«اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ» (Mouslim 713).') }
                ] }
            ]
        },
        {
            id: 'adab', icon: 'volume_off', title: t('Inside the mosque', 'آداب المسجد', 'Dans la mosquée'),
            blocks: [
                H('“The places dearest to Allah are the mosques, and the places most hated by Allah are the markets.”',
                    '«أَحَبُّ الْبِلَادِ إِلَى اللَّهِ مَسَاجِدُهَا، وَأَبْغَضُ الْبِلَادِ إِلَى اللَّهِ أَسْوَاقُهَا».',
                    '« Les lieux les plus aimés d’Allah sont les mosquées, et les plus détestés d’Allah sont les marchés. »',
                    t('Muslim 671 (Abu Hurayra)', 'مسلم ٦٧١ (أبو هريرة)', 'Mouslim 671 (Abou Hourayra)')),
                { list: [
                    t('Do not pass in front of someone praying: “if he knew what is on him, standing forty would be better for him” (Bukhari 510).', 'لا تمرّ بين يدي المصلي: «لَوْ يَعْلَمُ الْمَارُّ… لَكَانَ أَنْ يَقِفَ أَرْبَعِينَ خَيْرًا لَهُ» (البخاري ٥١٠).', 'Ne passez pas devant quelqu’un qui prie : « s’il savait ce qu’il encourt, rester debout quarante serait meilleur pour lui » (Boukhari 510).'),
                    t('No buying, selling or announcing lost things: “mosques were not built for this” (Muslim 568, Tirmidhi 1321).', 'لا بيع ولا شراء ولا إنشاد ضالّة: «فَإِنَّ الْمَسَاجِدَ لَمْ تُبْنَ لِهَذَا» (مسلم ٥٦٨، الترمذي ١٣٢١).', 'Ni achat, ni vente, ni annonce d’objet perdu : « les mosquées n’ont pas été bâties pour cela » (Mouslim 568, Tirmidhi 1321).'),
                    t('Keep it clean: spitting in the mosque is a sin and its expiation is removing it (Bukhari 415).', 'حافظ على نظافته: «الْبُزَاقُ فِي الْمَسْجِدِ خَطِيئَةٌ، وَكَفَّارَتُهَا دَفْنُهَا» (البخاري ٤١٥).', 'Gardez-la propre : cracher dans la mosquée est un péché et son expiation est de l’enlever (Boukhari 415).'),
                    t('Lower your voice, put the phone on silent, and do not disturb those reciting.', 'اخفض صوتك، وأسكت هاتفك، ولا تشوّش على القارئين.', 'Baissez la voix, mettez le téléphone en silencieux, et ne dérangez pas ceux qui récitent.'),
                    t('Fill the front rows first and close the gaps.', 'أتمّ الصف الأول فالأول، وسُدّ الفُرَج.', 'Complétez les premiers rangs d’abord et comblez les vides.'),
                    t('Sit waiting for the prayer: the angels pray for you as long as you are in your place and have not broken wudu (Bukhari 659).', 'اجلس منتظراً الصلاة: «الْمَلَائِكَةُ تُصَلِّي عَلَى أَحَدِكُمْ مَا دَامَ فِي مُصَلَّاهُ مَا لَمْ يُحْدِثْ» (البخاري ٦٥٩).', 'Asseyez-vous en attendant la prière : les anges prient pour vous tant que vous êtes à votre place et n’avez pas rompu vos ablutions (Boukhari 659).')
                ] }
            ]
        },
        {
            id: 'heart', icon: 'favorite', title: t('A heart attached to the mosques', 'قلب معلّق بالمساجد', 'Un cœur attaché aux mosquées'),
            blocks: [
                { p: t('Among the seven whom Allah shades on the day there is no shade but His: “a man whose heart is attached to the mosques” (Bukhari 660). And “whoever builds a mosque for Allah, Allah builds for him the like of it in Paradise” (Bukhari 450, Muslim 533): giving to a mosque, cleaning it or bringing others to it are shares of that.',
                    'ومن السبعة الذين يظلّهم الله في ظله يوم لا ظل إلا ظله: «وَرَجُلٌ قَلْبُهُ مُعَلَّقٌ فِي الْمَسَاجِدِ» (البخاري ٦٦٠). و«مَنْ بَنَى مَسْجِدًا لِلَّهِ بَنَى اللَّهُ لَهُ فِي الْجَنَّةِ مِثْلَهُ» (البخاري ٤٥٠، مسلم ٥٣٣): والإنفاق على المسجد وتنظيفه ودعوة الناس إليه من ذلك.',
                    'Parmi les sept qu’Allah ombrage le jour où il n’y a d’ombre que la Sienne : « un homme dont le cœur est attaché aux mosquées » (Boukhari 660). Et « celui qui bâtit une mosquée pour Allah, Allah lui bâtit son pareil au Paradis » (Boukhari 450, Mouslim 533) : donner à une mosquée, la nettoyer ou y amener d’autres en sont des parts.') },
                { p: t('Women: “Do not prevent the female servants of Allah from the mosques of Allah” (Bukhari 900), “and their houses are better for them” (Abu Dawud 567). She goes out without perfume (Muslim 443).',
                    'والنساء: «لَا تَمْنَعُوا إِمَاءَ اللَّهِ مَسَاجِدَ اللَّهِ» (البخاري ٩٠٠)، «وَبُيُوتُهُنَّ خَيْرٌ لَهُنَّ» (أبو داود ٥٦٧). وتخرج غير متطيّبة (مسلم ٤٤٣).',
                    'Les femmes : « N’empêchez pas les servantes d’Allah d’aller aux mosquées d’Allah » (Boukhari 900), « et leurs maisons sont meilleures pour elles » (Abou Daoud 567). Elle sort sans parfum (Mouslim 443).') },
                { links: [
                    { href: '/al-wudu/', icon: 'water_drop', label: t('Wudu step by step', 'الوضوء خطوة بخطوة', 'Les ablutions pas à pas') },
                    { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') },
                    { href: '/salat-al-jumua/', icon: 'campaign', label: t('Friday', 'الجمعة', 'Le vendredi') }
                ] }
            ]
        }
    ]
};

export class MasjidApp extends I18nElement {
    static properties = { metres: { state: true }, log: { state: true } };

    static strings = {
        en: { lead: 'Walk to the prayer: every step raises you a degree and erases a sin, the way home too.', walk: 'Your walk', metres: 'Distance to the mosque (metres, one way)', perPrayer: 'Steps for one prayer, there and back', perDay: 'If you pray the five there', today: 'Prayed at the mosque today', week: 'This week: {n} prayers at the mosque', hint: 'An estimate, at 0.75 m a step. The reward is with Allah: count it to keep going, not to keep score.' },
        ar: { lead: 'امشِ إلى الصلاة: كل خطوة ترفعك درجة وتحطّ عنك خطيئة، والرجوع كذلك.', walk: 'ممشاك', metres: 'المسافة إلى المسجد (بالمتر، ذهاباً)', perPrayer: 'خطواتك في صلاة واحدة، ذهاباً وإياباً', perDay: 'إن صليت الخمس فيه', today: 'صليتُ في المسجد اليوم', week: 'هذا الأسبوع: {n} صلاة في المسجد', hint: 'تقدير بخطوة طولها ٠٫٧٥ متر. والأجر عند الله: عُدّها لتثبت، لا لتحسب.' },
        fr: { lead: 'Marchez vers la prière : chaque pas vous élève d’un degré et efface un péché, le retour aussi.', walk: 'Votre marche', metres: 'Distance jusqu’à la mosquée (mètres, aller)', perPrayer: 'Pas pour une prière, aller-retour', perDay: 'Si vous y priez les cinq', today: 'Prié à la mosquée aujourd’hui', week: 'Cette semaine : {n} prières à la mosquée', hint: 'Une estimation, à 0,75 m le pas. La récompense est auprès d’Allah : comptez pour persévérer, pas pour faire des comptes.' }
    };

    static styles = [base, calcStyles, css`
        :host { --c: #2f7f66; }
        .big { font-size: 1.4rem; color: var(--ct); }
        .row { display: flex; flex-wrap: wrap; gap: 6px; }
        .hint { color: var(--bb-muted); font-size: .85rem; line-height: 1.6; }
    `];

    constructor() {
        super();
        this.metres = store.get('masjid.metres', '');
        this.log = store.get('masjid.log', {});
    }

    connectedCallback() {
        super.connectedCallback();
        saveProgress('masjid', { ar: 'المشي إلى المسجد', en: 'To the mosque', fr: 'Vers la mosquée' });
    }

    setMetres(v) {
        this.metres = v;
        store.set('masjid.metres', v);
    }

    toggle(i) {
        const day = dayKey(), done = this.log[day] || [];
        const on = !done.includes(i);
        // Only the last 14 days are kept.
        const keep = Object.fromEntries(Object.entries(this.log).filter(([d]) => d >= dayKey(new Date(Date.now() - 13 * 86400000))));
        this.log = { ...keep, [day]: on ? [...done, i].sort() : done.filter(x => x !== i) };
        store.set('masjid.log', this.log);
        if (on) logActivity('masjid', 1, { label: PRAYERS[i] });
    }

    week() {
        const from = dayKey(new Date(Date.now() - 6 * 86400000));
        return Object.entries(this.log).filter(([d]) => d >= from).reduce((n, [, v]) => n + v.length, 0);
    }

    render() {
        const L = this.lang, m = parseFloat(String(this.metres).replace(',', '.'));
        const steps = m > 0 ? Math.round((2 * m) / STEP_M) : 0;
        const done = this.log[dayKey()] || [];
        return html`
            <bb-app-bar app="masjid"></bb-app-bar>
            <main>
                <p class="intro">${this.t('lead')}</p>
                <section class="form card">
                    <label class="field"><span>${this.t('metres')}</span>
                        <input inputmode="numeric" placeholder="500" .value=${String(this.metres || '')} @input=${e => this.setMetres(e.target.value)}></label>
                    ${steps ? html`
                        <div class="line"><span>${this.t('perPrayer')}</span><b class="big">${this.num(steps)}</b></div>
                        <div class="line"><span>${this.t('perDay')}</span><b>${this.num(steps * 5)}</b></div>` : ''}
                    <p class="hint">${this.t('hint')}</p>
                </section>
                <section class="form card">
                    <b>${this.t('today')}</b>
                    <div class="row">${PRAYERS.map((p, i) => html`<button class="chip ${done.includes(i) ? 'active' : ''}" aria-pressed=${done.includes(i)} @click=${() => this.toggle(i)}>${pick(p, L)}</button>`)}</div>
                    <p class="note">${this.t('week', { n: this.num(this.week()) })}</p>
                </section>
                <bb-guide .doc=${GUIDE} key="masjid"></bb-guide>
            </main>`;
    }
}

customElements.get('masjid-app') || customElements.define('masjid-app', MasjidApp);
