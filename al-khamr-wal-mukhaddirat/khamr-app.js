import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Alcohol and drugs (الخمر والمخدرات): forbidden step by step in the Quran, every intoxicant in the Sunnah,
// drugs and harm, and getting free. Addiction is spoken of as an illness to be treated, with Allah's help.
const DOC = {
    lead: t('Allah forbade wine to guard the mind, the gift that makes us responsible. Every intoxicant takes it away — and whoever is caught in it can still get free.',
        'حرّم الله الخمر حفظاً للعقل، النعمة التي بها التكليف. وكل مسكر يذهب به، ومن وقع فيه فالخروج ممكن.',
        'Allah a interdit le vin pour préserver la raison, le don qui nous rend responsables. Tout enivrant l’emporte — et qui y est pris peut encore s’en libérer.'),
    sections: [
        {
            id: 'quran', icon: 'menu_book', title: t('In the Quran', 'في القرآن', 'Dans le Coran'),
            blocks: [
                { verse: [5, 90, 91] },
                { p: t('It was forbidden in stages: first, its harm is greater than its benefit (2:219); then, do not come to the prayer drunk (4:43); lastly, the verses of al-Maʾida: “so will you not desist?” They said: “We desist, our Lord.” On that day the streets of Madina ran with poured-out wine (Bukhari 2464, Muslim 1980).',
                    'حُرّمت بالتدريج: أولاً أن إثمها أكبر من نفعها (البقرة: ٢١٩)، ثم لا تقربوا الصلاة وأنتم سكارى (النساء: ٤٣)، وأخيراً آيات المائدة: «فَهَلْ أَنتُم مُّنتَهُونَ»، فقالوا: انتهينا ربنا. وجرت الخمر يومئذ في سكك المدينة (البخاري ٢٤٦٤، مسلم ١٩٨٠).',
                    'Il fut interdit par étapes : d’abord, son mal est plus grand que son profit (2:219) ; puis, n’approchez pas la prière ivres (4:43) ; enfin les versets d’al-Maʾida : « allez-vous donc cesser ? » Ils dirent : « Nous cessons, Seigneur. » Ce jour-là, le vin versé coula dans les rues de Médine (Boukhari 2464, Mouslim 1980).') }
            ]
        },
        {
            id: 'sunnah', icon: 'history_edu', title: t('In the Sunnah', 'في السنة', 'Dans la Sunna'),
            blocks: [
                { hadith: { text: t('“Every intoxicant is khamr, and every intoxicant is forbidden.”', '«كُلُّ مُسْكِرٍ خَمْرٌ، وَكُلُّ مُسْكِرٍ حَرَامٌ».', '« Tout enivrant est khamr, et tout enivrant est interdit. »'), ref: t('Muslim 2003 (Ibn ʿUmar)', 'مسلم ٢٠٠٣ (ابن عمر)', 'Mouslim 2003 (Ibn ʿOumar)') } },
                { hadith: { text: t('“What intoxicates in a large amount, a small amount of it is forbidden.”', '«مَا أَسْكَرَ كَثِيرُهُ فَقَلِيلُهُ حَرَامٌ».', '« Ce qui enivre en grande quantité, en petite quantité est interdit. »'), ref: t('Abu Dawud 3681, al-Tirmidhi 1865', 'أبو داود ٣٦٨١، الترمذي ١٨٦٥', 'Abou Dawoud 3681, at-Tirmidhi 1865') } },
                { hadith: { text: t('The Messenger of Allah ﷺ cursed ten for wine: the one who presses it, the one it is pressed for, the one who drinks it, the one who carries it, the one it is carried to, the one who serves it, the one who sells it, the one who eats its price, the one who buys it and the one it is bought for.', 'لَعَنَ رَسُولُ اللَّهِ ﷺ فِي الْخَمْرِ عَشَرَةً: عَاصِرَهَا، وَمُعْتَصِرَهَا، وَشَارِبَهَا، وَحَامِلَهَا، وَالْمَحْمُولَةَ إِلَيْهِ، وَسَاقِيَهَا، وَبَائِعَهَا، وَآكِلَ ثَمَنِهَا، وَالْمُشْتَرِيَ لَهَا، وَالْمُشْتَرَاةَ لَهُ.', 'Le Messager d’Allah ﷺ a maudit dix personnes pour le vin : qui le presse, celui pour qui on le presse, qui le boit, qui le porte, celui à qui on le porte, qui le sert, qui le vend, qui mange son prix, qui l’achète et celui pour qui on l’achète.'), ref: t('al-Tirmidhi 1295 (Anas)', 'الترمذي ١٢٩٥ (أنس)', 'at-Tirmidhi 1295 (Anas)') } },
                { list: [
                    t('“Whoever drinks wine in this world and does not repent of it will be denied it in the Hereafter” (Bukhari 5575, Muslim 2003) — the door is “and does not repent”.', '«مَنْ شَرِبَ الْخَمْرَ فِي الدُّنْيَا ثُمَّ لَمْ يَتُبْ مِنْهَا حُرِمَهَا فِي الْآخِرَةِ» (البخاري ٥٥٧٥، مسلم ٢٠٠٣)، والباب: «ثُمَّ لَمْ يَتُبْ».', '« Celui qui boit du vin ici-bas sans s’en repentir en sera privé dans l’au-delà » (Boukhari 5575, Mouslim 2003) — la porte est « sans s’en repentir ».'),
                    t('The drinker’s prayer is not accepted for forty mornings, and if he repents Allah accepts his repentance (al-Tirmidhi 1862). He must still pray: the duty does not fall.', 'لا تُقبل صلاة شارب الخمر أربعين صباحاً، فإن تاب تاب الله عليه (الترمذي ١٨٦٢). ولا تسقط عنه الصلاة، بل يجب أن يصلي.', 'La prière du buveur n’est pas acceptée quarante matins, et s’il se repent Allah accepte son repentir (at-Tirmidhi 1862). Il doit quand même prier : l’obligation ne tombe pas.'),
                    t('Asked about wine as a medicine, he ﷺ said: “It is not a medicine, it is a disease” (Muslim 1984).', 'وسُئل ﷺ عن الخمر يُتداوى بها فقال: «إِنَّهُ لَيْسَ بِدَوَاءٍ وَلَكِنَّهُ دَاءٌ» (مسلم ١٩٨٤).', 'Interrogé sur le vin comme remède, il ﷺ dit : « Ce n’est pas un remède, c’est une maladie » (Mouslim 1984).'),
                    t('ʿUthman called wine “the mother of all wrongs”: it opens the door to the others (al-Nasaʾi, his own saying).', 'وسمّاها عثمان «أمّ الخبائث»، لأنها تفتح باب غيرها (النسائي، من قوله).', 'ʿOuthman appela le vin « la mère des turpitudes » : il ouvre la porte aux autres (an-Nasaʾi, sa propre parole).')] }
            ]
        },
        {
            id: 'drugs', icon: 'do_not_disturb_on', title: t('Drugs and harm', 'المخدرات والضرر', 'Les drogues et le mal'),
            blocks: [
                { p: t('Drugs that cloud the mind take the rule of wine by the agreement of the scholars, for “every intoxicant is forbidden”; Ibn Taymiyya said hashish is worse than wine. Whatever destroys the body is also forbidden: “and do not kill yourselves” (4:29), “and do not throw yourselves into destruction” (2:195), “No harm and no harming” (Ibn Majah 2341).',
                    'المخدرات التي تُذهب العقل حكمها حكم الخمر باتفاق العلماء، فـ«كُلُّ مُسْكِرٍ حَرَامٌ»، وقال ابن تيمية إن الحشيشة شرّ من الخمر. وكل ما يُهلك البدن حرام أيضاً: «وَلَا تَقْتُلُوا أَنفُسَكُمْ» (النساء: ٢٩)، «وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ» (البقرة: ١٩٥)، و«لَا ضَرَرَ وَلَا ضِرَارَ» (ابن ماجه ٢٣٤١).',
                    'Les drogues qui troublent la raison prennent la règle du vin par accord des savants, car « tout enivrant est interdit » ; Ibn Taymiyya a dit que le haschisch est pire que le vin. Ce qui détruit le corps est aussi interdit : « ne vous tuez pas » (4:29), « ne vous jetez pas de vos mains dans la perdition » (2:195), « Ni nuire ni se nuire » (Ibn Maja 2341).') },
                { tip: t('Medicines prescribed by a doctor are lawful in their dose, even if they act on the mind; the harm is in misuse. Smoking: most councils of fiqh today forbid it for its proven harm, while some earlier scholars only disliked it.', 'الأدوية التي يصفها الطبيب مباحة بقدرها وإن أثّرت على الذهن، والضرر في سوء استعمالها. والتدخين: حرّمه أكثر المجامع الفقهية اليوم لضرره الثابت، وكرهه بعض المتقدمين.', 'Les médicaments prescrits par un médecin sont licites à leur dose, même s’ils agissent sur l’esprit ; le mal est dans l’abus. Le tabac : la plupart des académies de fiqh l’interdisent aujourd’hui pour son mal avéré, certains savants anciens le jugeaient seulement détestable.'), icon: 'balance' }
            ]
        },
        {
            id: 'free', icon: 'logout', title: t('Getting free', 'طريق التحرّر', 'Se libérer'),
            blocks: [
                { steps: [
                    { title: t('Repent and decide', 'تُب واعزم', 'Repentez-vous et décidez'), text: t('Today, not after the last time. Pour it out as the Companions did.', 'اليوم، لا بعد «المرة الأخيرة». وأرِقها كما أراقها الصحابة.', 'Aujourd’hui, pas après « la dernière fois ». Versez-le comme l’ont fait les Compagnons.') },
                    { title: t('Seek treatment', 'اطلب العلاج', 'Faites-vous soigner'), text: t('Addiction is an illness of the body as well: see a doctor or a centre. “Seek treatment, for Allah did not send a disease without its cure” (Abu Dawud 3855).', 'الإدمان مرض للبدن أيضاً: راجع طبيباً أو مركزاً. «تَدَاوَوْا، فَإِنَّ اللَّهَ لَمْ يَضَعْ دَاءً إِلَّا وَضَعَ لَهُ دَوَاءً» (أبو داود ٣٨٥٥).', 'L’addiction est aussi une maladie du corps : voyez un médecin ou un centre. « Soignez-vous, car Allah n’a pas mis de maladie sans mettre son remède » (Abou Dawoud 3855).') },
                    { title: t('Leave the places and the company', 'اترك الأماكن والرفقة', 'Quittez les lieux et les fréquentations'), text: t('Change the road home, the numbers in your phone, the evenings. Find a friend who helps you.', 'غيّر طريقك والأرقام في هاتفك وسهراتك، واتخذ صاحباً يعينك.', 'Changez de chemin, de numéros dans votre téléphone, de soirées. Trouvez un ami qui vous aide.') },
                    { title: t('Hold to the prayer', 'الزم الصلاة', 'Tenez-vous à la prière'), text: t('“Indeed the prayer keeps away from immorality and wrongdoing” (29:45). Pray even on bad days.', '«إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ» (العنكبوت: ٤٥). صلِّ ولو في الأيام الصعبة.', '« La prière préserve de la turpitude et du blâmable » (29:45). Priez même les mauvais jours.') },
                    { title: t('If you fall, rise', 'إن سقطت فقم', 'Si vous tombez, relevez-vous'), text: t('A relapse is not the end. Repent again and go on; the one who drank in the time of the Prophet ﷺ was not called an enemy of Allah, for “he loves Allah and His Messenger” (Bukhari 6780).', 'الانتكاسة ليست النهاية. تُب من جديد وامضِ؛ وقد نهى ﷺ عن لعن رجل كان يشرب وقال: «إِنَّهُ يُحِبُّ اللَّهَ وَرَسُولَهُ» (البخاري ٦٧٨٠).', 'Une rechute n’est pas la fin. Repentez-vous encore et continuez ; le Prophète ﷺ interdit de maudire un homme qui buvait et dit : « il aime Allah et Son Messager » (Boukhari 6780).') }] },
                { links: [{ href: '/salat-at-tawba/', icon: 'restart_alt', label: t('The prayer of repentance', 'صلاة التوبة', 'La prière du repentir') }, { href: '/al-muharramat/', icon: 'block', label: t('The forbidden', 'المحرّمات', 'Les interdits') }] }
            ]
        }
    ]
};

makeGuideApp('khamr', DOC, { ar: 'الخمر والمخدرات', en: 'Alcohol and drugs', fr: 'L’alcool et les drogues' }, { saveProgress });
