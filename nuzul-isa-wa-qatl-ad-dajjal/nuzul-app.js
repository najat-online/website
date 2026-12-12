import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The descent of ʿIsa, peace be on him, a major sign of the Hour, and the end of the Dajjal: from a reel of
// «الطريق إلى الجنة», each point checked against the Quran and the authentic hadiths (Muslim 2937 for the core).
const H = (text, ref) => ({ hadith: { text, ref } });
const V = (...r) => ({ verse: r });

const DOC = {
    lead: t('A major sign of the Hour that every believer must believe in: ʿIsa, peace be on him, alive in the heaven, will come down at the end of time, end the Dajjal and rule by the law of Islam.',
        'علامة من علامات الساعة الكبرى يجب على كل مؤمن الإيمان بها: عيسى عليه السلام حيٌّ في السماء، ينزل في آخر الزمان، فيقتل الدجال ويحكم بشريعة الإسلام.',
        'Un signe majeur de l’Heure auquel tout croyant doit croire : ʿIssa, paix sur lui, vivant au ciel, descendra à la fin des temps, mettra fin au Dajjal et gouvernera selon la loi de l’islam.'),
    sections: [
        {
            id: 'sign', icon: 'hourglass_top', title: t('A sign of the Hour', 'علامة للساعة', 'Un signe de l’Heure'),
            blocks: [
                { p: t('Allah says of ʿIsa: “And he is a sign of the Hour, so have no doubt about it”, and that every one of the People of the Book will believe in him before his death.',
                    'قال الله تعالى عن عيسى: ﴿وَإِنَّهُ لَعِلْمٌ لِّلسَّاعَةِ فَلَا تَمْتَرُنَّ بِهَا﴾، وأخبر أنه ما من أحد من أهل الكتاب إلا ليؤمننّ به قبل موته.',
                    'Allah dit de ʿIssa : « Il est un signe de l’Heure, n’en doutez donc pas », et que chacun des gens du Livre croira en lui avant sa mort.') },
                V(43, 61), V(4, 159),
                H(t('Among the ten signs before the Hour the Prophet ﷺ named “the descent of ʿIsa son of Maryam” and the Dajjal.',
                    'ذكر النبي ﷺ من العلامات العشر قبل الساعة: «نُزُولَ عِيسَى ابْنِ مَرْيَمَ» والدجال.',
                    'Parmi les dix signes avant l’Heure, le Prophète ﷺ cita « la descente de ʿIssa fils de Maryam » et le Dajjal.'),
                    t('Muslim 2901 (Hudhayfa ibn Asid)', 'مسلم ٢٩٠١ (حذيفة بن أسيد)', 'Mouslim 2901 (Houdhayfa ibn Asid)')),
                { p: t('He was not killed nor crucified: Allah raised him to Himself (4:157–158). On the night of the ascension the Prophet ﷺ met him in the second heaven.',
                    'لم يُقتل ولم يُصلب، بل رفعه الله إليه (النساء ١٥٧–١٥٨)، ولقيه النبي ﷺ ليلة المعراج في السماء الثانية.',
                    'Il n’a été ni tué ni crucifié : Allah l’a élevé vers Lui (4:157–158). La nuit de l’ascension, le Prophète ﷺ le rencontra au deuxième ciel.') },
                H(t('“…then we ascended to the second heaven… and there were Yahya and ʿIsa.”', '«…ثُمَّ صَعِدَ حَتَّى أَتَى السَّمَاءَ الثَّانِيَةَ… فَإِذَا يَحْيَى وَعِيسَى».', '« …puis nous montâmes au deuxième ciel… et voici Yahya et ʿIssa. »'),
                    t('Bukhari 3207; Muslim 164', 'البخاري ٣٢٠٧؛ مسلم ١٦٤', 'Boukhari 3207 ; Mouslim 164'))
            ]
        },
        {
            id: 'descent', icon: 'flight_land', title: t('Where and how he comes down', 'أين ينزل وكيف', 'Où et comment il descend'),
            blocks: [
                H(t('“He will come down at the white minaret east of Damascus, wearing two dyed garments, his hands on the wings of two angels.”',
                    '«فَيَنْزِلُ عِنْدَ الْمَنَارَةِ الْبَيْضَاءِ شَرْقِيَّ دِمَشْقَ، بَيْنَ مَهْرُودَتَيْنِ، وَاضِعًا كَفَّيْهِ عَلَى أَجْنِحَةِ مَلَكَيْنِ».',
                    '« Il descendra près du minaret blanc à l’est de Damas, vêtu de deux habits teints, les mains posées sur les ailes de deux anges. »'),
                    t('Muslim 2937 (al-Nawwas ibn Samʿan)', 'مسلم ٢٩٣٧ (النواس بن سمعان)', 'Mouslim 2937 (an-Nawwas ibn Samʿan)')),
                { p: t('The Muslims will be standing for prayer. Their leader will ask him to lead it, and he will refuse, out of the honour Allah gave this Umma: one of its own men leads, and ʿIsa prays behind him.',
                    'ويجد المسلمين قد أقيمت صلاتهم، فيقدّمه أميرهم ليصلي بهم فيأبى، تكرمةً من الله لهذه الأمة، فيصلي بهم رجل منها ويصلي عيسى خلفه.',
                    'Les musulmans seront debout pour la prière. Leur chef lui demandera de la diriger et il refusera, par l’honneur qu’Allah a fait à cette Oumma : l’un des siens la dirige, et ʿIssa prie derrière lui.') },
                H(t('“Their leader will say: Come, lead us in prayer. He will say: No, some of you are leaders over others, an honour from Allah to this Umma.”',
                    '«فَيَقُولُ أَمِيرُهُمْ: تَعَالَ صَلِّ لَنَا، فَيَقُولُ: لَا، إِنَّ بَعْضَكُمْ عَلَى بَعْضٍ أُمَرَاءُ، تَكْرِمَةَ اللَّهِ هَذِهِ الْأُمَّةَ».',
                    '« Leur chef dira : Viens, dirige-nous dans la prière. Il dira : Non, certains d’entre vous sont chefs des autres, un honneur d’Allah pour cette Oumma. »'),
                    t('Muslim 156 (Jabir)', 'مسلم ١٥٦ (جابر)', 'Mouslim 156 (Jabir)'))
            ]
        },
        {
            id: 'dajjal', icon: 'gpp_bad', title: t('The end of the Dajjal', 'نهاية الدجال', 'La fin du Dajjal'),
            blocks: [
                H(t('“When the enemy of Allah sees him, he will melt as salt melts in water; were he left alone he would melt away, but Allah kills him by his hand.”',
                    '«فَإِذَا رَآهُ عَدُوُّ اللَّهِ ذَابَ كَمَا يَذُوبُ الْمِلْحُ فِي الْمَاءِ، فَلَوْ تَرَكَهُ لَانْذَابَ حَتَّى يَهْلِكَ، وَلَكِنْ يَقْتُلُهُ اللَّهُ بِيَدِهِ».',
                    '« Quand l’ennemi d’Allah le verra, il fondra comme le sel fond dans l’eau ; s’il le laissait, il fondrait jusqu’à périr, mais Allah le tue de sa main. »'),
                    t('Muslim 2897 (Abu Hurayra)', 'مسلم ٢٨٩٧ (أبو هريرة)', 'Mouslim 2897 (Abou Hourayra)')),
                H(t('“He will pursue him until he catches him at the gate of Ludd, and kill him.”', '«فَيَطْلُبُهُ حَتَّى يُدْرِكَهُ بِبَابِ لُدٍّ فَيَقْتُلُهُ».', '« Il le poursuivra jusqu’à le rattraper à la porte de Loudd, et le tuera. »'),
                    t('Muslim 2937', 'مسلم ٢٩٣٧', 'Mouslim 2937')),
                { tip: t('Protection from the Dajjal: learn the first ten verses of al-Kahf (Muslim 809), and in every prayer, after the tashahhud, seek refuge in Allah from the trial of the Dajjal (Muslim 588).',
                    'العصمة من الدجال: احفظ عشر آيات من أول سورة الكهف (مسلم ٨٠٩)، واستعذ بالله في كل صلاة بعد التشهد من فتنة المسيح الدجال (مسلم ٥٨٨).',
                    'Protection contre le Dajjal : apprenez les dix premiers versets d’al-Kahf (Mouslim 809), et dans chaque prière, après le tashahhud, cherchez refuge auprès d’Allah contre l’épreuve du Dajjal (Mouslim 588).'), icon: 'shield' }
            ]
        },
        {
            id: 'rule', icon: 'balance', title: t('What he does after', 'ما يكون بعد ذلك', 'Ce qu’il fait ensuite'),
            blocks: [
                H(t('“The son of Maryam will soon come down among you as a just ruler: he will break the cross, kill the swine and abolish the jizya, and wealth will overflow until no one accepts it.”',
                    '«لَيُوشِكَنَّ أَنْ يَنْزِلَ فِيكُمُ ابْنُ مَرْيَمَ حَكَمًا عَدْلًا، فَيَكْسِرَ الصَّلِيبَ، وَيَقْتُلَ الْخِنْزِيرَ، وَيَضَعَ الْجِزْيَةَ، وَيَفِيضَ الْمَالُ حَتَّى لَا يَقْبَلَهُ أَحَدٌ».',
                    '« Le fils de Maryam descendra bientôt parmi vous en juge équitable : il brisera la croix, tuera le porc, abolira la jizya, et les richesses abonderont au point que personne ne les acceptera. »'),
                    t('Bukhari 2222; Muslim 155 (Abu Hurayra)', 'البخاري ٢٢٢٢؛ مسلم ١٥٥ (أبو هريرة)', 'Boukhari 2222 ; Mouslim 155 (Abou Hourayra)')),
                { p: t('He rules by the law of Islam, for no religion remains but Islam. He performs Hajj or ʿUmra, entering ihram from Fajj al-Rawhaʾ near Medina (Muslim 1252). He stays on earth forty years, then dies and the Muslims pray over him (Abu Dawud 4324).',
                    'ويحكم بشريعة الإسلام فلا يبقى دين إلا الإسلام، ويحجّ أو يعتمر مُهِلًّا من فجّ الرَّوحاء قرب المدينة (مسلم ١٢٥٢)، ويمكث في الأرض أربعين سنة ثم يُتوفّى ويصلي عليه المسلمون (أبو داود ٤٣٢٤).',
                    'Il gouverne selon la loi de l’islam, et il ne reste d’autre religion que l’islam. Il fait le Hajj ou la ʿOmra, en ihram depuis Fajj ar-Rawhaʾ près de Médine (Mouslim 1252). Il reste sur terre quarante ans, puis meurt et les musulmans prient sur lui (Abou Daoud 4324).') },
                { p: t('That he will be buried beside the Prophet ﷺ in Medina is reported by some historians, but no authentic hadith states it (the report in al-Tirmidhi 3617 is weak). Allah knows best.',
                    'وأما أنه يُدفن بجوار النبي ﷺ في المدينة فنقله بعض المؤرخين، ولا يصح فيه حديث (وما في الترمذي ٣٦١٧ ضعيف)، والله أعلم.',
                    'Qu’il sera enterré à côté du Prophète ﷺ à Médine est rapporté par certains historiens, mais aucun hadith authentique ne l’affirme (le récit d’at-Tirmidhi 3617 est faible). Allah sait mieux.') },
                { links: [
                    { href: '/surat-al-kahf/', icon: 'bookmark', label: t('Surat al-Kahf', 'سورة الكهف', 'Sourate al-Kahf') },
                    { href: '/yawm-al-qiyama/', icon: 'gavel', label: t('The Day of Resurrection', 'يوم القيامة', 'Le Jour de la Résurrection') }] }
            ]
        }
    ]
};

makeGuideApp('nuzul', DOC, { ar: 'نزول عيسى عليه السلام', en: 'The descent of ʿIsa', fr: 'La descente de ʿIssa' }, { saveProgress });
