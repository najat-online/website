import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The grave and the Barzakh: the first stage of the Hereafter, the three questions, its bliss and its punishment,
// what protects from it, and what helps the dead. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The grave is the first stage of the Hereafter: between death and the Resurrection lies the Barzakh. What happens in it is told to us so that we prepare, not so that we fear without hope.',
        'القبر أول منازل الآخرة، وبين الموت والبعث البرزخ. وأُخبرنا بما يكون فيه لنستعدّ، لا لنخاف بلا رجاء.',
        'La tombe est la première étape de l’au-delà : entre la mort et la Résurrection s’étend le Barzakh. Ce qui s’y passe nous est dit pour que nous nous préparions, non pour craindre sans espoir.'),
    sections: [
        {
            id: 'barzakh', icon: 'hourglass_empty', title: t('The Barzakh', 'البرزخ', 'Le Barzakh'),
            blocks: [
                { verse: [23, 99, 100] },
                H('“When the servant is placed in his grave and his companions turn away, he hears the sound of their sandals. Two angels come to him, sit him up and say: What did you say about this man, Muhammad? The believer says: I bear witness that he is the servant of Allah and His Messenger. It is said: Look at your seat in the Fire: Allah has exchanged it for a seat in Paradise.”',
                    '«إِنَّ الْعَبْدَ إِذَا وُضِعَ فِي قَبْرِهِ وَتَوَلَّى عَنْهُ أَصْحَابُهُ، وَإِنَّهُ لَيَسْمَعُ قَرْعَ نِعَالِهِمْ، أَتَاهُ مَلَكَانِ فَيُقْعِدَانِهِ فَيَقُولَانِ: مَا كُنْتَ تَقُولُ فِي هَذَا الرَّجُلِ لِمُحَمَّدٍ ﷺ؟ فَأَمَّا الْمُؤْمِنُ فَيَقُولُ: أَشْهَدُ أَنَّهُ عَبْدُ اللَّهِ وَرَسُولُهُ، فَيُقَالُ لَهُ: انْظُرْ إِلَى مَقْعَدِكَ مِنَ النَّارِ، قَدْ أَبْدَلَكَ اللَّهُ بِهِ مَقْعَدًا مِنَ الْجَنَّةِ».',
                    '« Quand le serviteur est placé dans sa tombe et que ses compagnons s’en vont, il entend le bruit de leurs sandales. Deux anges viennent à lui, l’assoient et disent : Que disais-tu de cet homme, Mouhammad ? Le croyant dit : J’atteste qu’il est le serviteur d’Allah et Son Messager. On lui dit : Regarde ta place dans le Feu : Allah te l’a échangée contre une place au Paradis. »',
                    t('Bukhari 1338', 'البخاري ١٣٣٨', 'Boukhari 1338'))
            ]
        },
        {
            id: 'questions', icon: 'help', title: t('The three questions', 'الأسئلة الثلاثة', 'Les trois questions'),
            blocks: [
                { steps: [
                    { title: t('Who is your Lord?', 'من ربك؟', 'Qui est ton Seigneur ?'), text: t('«My Lord is Allah.»', '«ربي الله».', '« Mon Seigneur est Allah. »') },
                    { title: t('What is your religion?', 'ما دينك؟', 'Quelle est ta religion ?'), text: t('«My religion is Islam.»', '«ديني الإسلام».', '« Ma religion est l’islam. »') },
                    { title: t('Who is this man who was sent among you?', 'ما هذا الرجل الذي بُعث فيكم؟', 'Qui est cet homme envoyé parmi vous ?'), text: t('«He is the Messenger of Allah ﷺ.» (Abu Dawud 4753, the hadith of al-Baraʾ, graded sahih by al-Albani)', '«هو رسول الله ﷺ». (أبو داود ٤٧٥٣، حديث البراء، وصححه الألباني)', '« C’est le Messager d’Allah ﷺ. » (Abou Daoud 4753, le hadith d’al-Baraʾ, jugé authentique par al-Albani)') }
                ] },
                { verse: [14, 27, 27] },
                H('“When the dead is buried, two angels come to him, black and blue, one called al-Munkar and the other an-Nakir.” They ask him about the Prophet ﷺ; when the believer answers, his grave is widened seventy cubits by seventy and lit for him, and it is said: “Sleep.” He says: “Let me go back to my family to tell them.” They say: “Sleep like the bride whom only the dearest of her family wakes,” until Allah raises him.',
                    '«إِذَا قُبِرَ الْمَيِّتُ أَتَاهُ مَلَكَانِ أَسْوَدَانِ أَزْرَقَانِ، يُقَالُ لِأَحَدِهِمَا الْمُنْكَرُ وَلِلْآخَرِ النَّكِيرُ»، فيسألانه عن النبي ﷺ، فإذا أجاب المؤمن فُسح له في قبره سبعون ذراعًا في سبعين ونُوّر له فيه، ثم يقال: نَمْ، فيقول: أرجع إلى أهلي فأخبرهم، فيقولان: «نَمْ كَنَوْمَةِ الْعَرُوسِ الَّذِي لَا يُوقِظُهُ إِلَّا أَحَبُّ أَهْلِهِ إِلَيْهِ» حتى يبعثه الله.',
                    '« Quand le mort est enterré, deux anges viennent à lui, noirs et bleus, l’un appelé al-Mounkar et l’autre an-Nakir. » Ils l’interrogent sur le Prophète ﷺ ; quand le croyant répond, sa tombe est élargie de soixante-dix coudées sur soixante-dix et illuminée, et on lui dit : « Dors. » Il dit : « Laissez-moi retourner à ma famille pour les informer. » Ils disent : « Dors comme la mariée que seul le plus cher de sa famille réveille », jusqu’à ce qu’Allah le ressuscite.',
                    t('Tirmidhi 1071 (Abu Hurayra), hasan gharib', 'الترمذي ١٠٧١ (أبو هريرة)، حسن غريب', 'Tirmidhi 1071 (Abou Hourayra), hasan gharib')),
                { tip: t('The answers are not memorized for that day: they are lived now. Whoever lived by them is made firm by Allah.', 'هذه الأجوبة لا تُحفظ لذلك اليوم، بل تُعاش الآن، ومن عاش بها ثبّته الله.', 'Ces réponses ne s’apprennent pas pour ce jour-là : elles se vivent maintenant. Qui a vécu par elles, Allah l’affermit.') }
            ]
        },
        {
            id: 'bliss', icon: 'contrast', title: t('Bliss and punishment', 'النعيم والعذاب', 'Félicité et châtiment'),
            blocks: [
                H('“When one of you dies, his seat is shown to him morning and evening: if he is of the people of Paradise, from Paradise; if of the people of the Fire, from the Fire. It is said: This is your seat until Allah raises you on the Day of Resurrection.”',
                    '«إِنَّ أَحَدَكُمْ إِذَا مَاتَ عُرِضَ عَلَيْهِ مَقْعَدُهُ بِالْغَدَاةِ وَالْعَشِيِّ، إِنْ كَانَ مِنْ أَهْلِ الْجَنَّةِ فَمِنْ أَهْلِ الْجَنَّةِ، وَإِنْ كَانَ مِنْ أَهْلِ النَّارِ فَمِنْ أَهْلِ النَّارِ، فَيُقَالُ: هَذَا مَقْعَدُكَ حَتَّى يَبْعَثَكَ اللَّهُ يَوْمَ الْقِيَامَةِ».',
                    '« Quand l’un de vous meurt, sa place lui est montrée matin et soir : s’il est des gens du Paradis, au Paradis ; s’il est des gens du Feu, au Feu. On lui dit : Voici ta place jusqu’à ce qu’Allah te ressuscite au Jour de la Résurrection. »',
                    t('Bukhari 1379', 'البخاري ١٣٧٩', 'Boukhari 1379')),
                H('He ﷺ passed by two graves and said: “They are being punished, and not for something great: one did not guard himself from urine, and the other went about spreading tales.”',
                    'مرّ ﷺ بقبرين فقال: «إِنَّهُمَا لَيُعَذَّبَانِ، وَمَا يُعَذَّبَانِ فِي كَبِيرٍ: أَمَّا أَحَدُهُمَا فَكَانَ لَا يَسْتَتِرُ مِنَ الْبَوْلِ، وَأَمَّا الْآخَرُ فَكَانَ يَمْشِي بِالنَّمِيمَةِ».',
                    'Il ﷺ passa près de deux tombes et dit : « Ils sont châtiés, et non pour une chose grave : l’un ne se préservait pas de l’urine, et l’autre colportait des médisances. »',
                    t('Bukhari 1378', 'البخاري ١٣٧٨', 'Boukhari 1378'))
            ]
        },
        {
            id: 'protect', icon: 'shield', title: t('What protects from it', 'ما ينجّي منه', 'Ce qui en protège'),
            blocks: [
                { list: [
                    t('Seeking refuge in every prayer before the salam: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ» (Muslim 588).', 'الاستعاذة في كل صلاة قبل السلام: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ» (مسلم ٥٨٨).', 'Chercher refuge à chaque prière avant le salam : «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ» (Mouslim 588).'),
                    t('Surah al-Mulk: “It is the protector” from the punishment of the grave (al-Tirmidhi 2890, graded hasan).', 'سورة الملك: «هِيَ الْمَانِعَةُ» من عذاب القبر (الترمذي ٢٨٩٠، وحسّنه).', 'La sourate al-Moulk : « Elle est la protectrice » contre le châtiment de la tombe (at-Tirmidhi 2890, jugé hasan).'),
                    t('Guarding against urine and leaving tale-bearing (Bukhari 1378).', 'التنزّه من البول وترك النميمة (البخاري ١٣٧٨).', 'Se préserver de l’urine et laisser la médisance (Boukhari 1378).'),
                    t('Holding firm to the prayer, the Quran, and good character.', 'المحافظة على الصلاة والقرآن وحسن الخلق.', 'Tenir fermement la prière, le Coran et le bon caractère.')
                ] },
                { links: [{ href: '/juz-tabarak/', icon: 'menu_book', label: t('Juz Tabarak', 'جزء تبارك', 'Le juz Tabarak') }] }
            ]
        },
        {
            id: 'help', icon: 'volunteer_activism', title: t('What helps the dead', 'ما ينفع الميت', 'Ce qui profite au défunt'),
            blocks: [
                H('When he ﷺ finished burying the dead, he would stand by the grave and say: “Ask forgiveness for your brother and ask that he be made firm, for he is being questioned now.”',
                    'كان ﷺ إذا فرغ من دفن الميت وقف عليه فقال: «اسْتَغْفِرُوا لِأَخِيكُمْ، وَسَلُوا لَهُ التَّثْبِيتَ، فَإِنَّهُ الْآنَ يُسْأَلُ».',
                    'Quand il ﷺ avait fini d’enterrer le défunt, il se tenait près de la tombe et disait : « Demandez pardon pour votre frère et demandez qu’il soit affermi, car il est interrogé maintenant. »',
                    t('Abu Dawud 3221, graded sahih by al-Albani', 'أبو داود ٣٢٢١، وصححه الألباني', 'Abou Daoud 3221, jugé authentique par al-Albani')),
                H('“When a person dies, his deeds end except for three: an ongoing charity, knowledge that benefits, or a righteous child who prays for him.”',
                    '«إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ».',
                    '« Quand l’homme meurt, ses œuvres cessent sauf trois : une aumône continue, une science utile, ou un enfant vertueux qui invoque pour lui. »',
                    t('Muslim 1631', 'مسلم ١٦٣١', 'Mouslim 1631')),
                { links: [{ href: '/ziyarat-al-qubur/', icon: 'grass', label: t('Visiting graves', 'زيارة القبور', 'Visiter les tombes') }, 
                    { href: '/al-janaza/', icon: 'deceased', label: t('The funeral', 'الجنازة', 'Les funérailles') },
                    { href: '/dhikr-al-mawt/', icon: 'hourglass_bottom', label: t('Remembering death', 'ذكر الموت', 'Se souvenir de la mort') },
                    { href: '/yawm-al-qiyama/', icon: 'gavel', label: t('The Day of Resurrection', 'يوم القيامة', 'Le Jour de la Résurrection') }
                ] }
            ]
        }
    ]
};

makeGuideApp('qabr', DOC, { ar: 'القبر والبرزخ', en: 'The grave and the Barzakh', fr: 'La tombe et le Barzakh' }, { saveProgress });
