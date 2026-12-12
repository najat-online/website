import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Stories of the Quran beyond the prophets' own (those are in /qisas-al-anbiya/): believers, tyrants and
// peoples, each with its verses and its lesson, then two stories the Prophet ﷺ told. Verse numbers checked in
// /api/quran, hadith numbers in /api/hadith.
const S = (ref, en, ar, fr, ten, tar, tfr) => ({ title: t(en, ar, fr), text: t(`${ten} (${ref})`, `${tar} (${ref})`, `${tfr} (${ref})`) });

const DOC = {
    lead: t('“In their stories there is a lesson for people of understanding” (12:111). Here are the believers, the arrogant and the peoples of the Quran, whose stories are told so that we do not repeat them, or so that we do.',
        '«لَقَدْ كَانَ فِي قَصَصِهِمْ عِبْرَةٌ لِّأُولِي الْأَلْبَابِ» (يوسف: ١١١). هؤلاء مؤمنون ومتكبّرون وأقوام من القرآن، تُروى قصصهم لنتّعظ بها أو نقتدي.',
        '« Dans leurs récits il y a une leçon pour les doués d’intelligence » (12:111). Voici les croyants, les arrogants et les peuples du Coran, racontés pour qu’on ne les imite pas, ou qu’on les imite.'),
    sections: [
        {
            id: 'kahf', icon: 'landscape', title: t('Surat al-Kahf', 'قصص سورة الكهف', 'Les récits d’al-Kahf'),
            blocks: [
                { steps: [
                    S('18:9–26', 'The young men of the cave', 'أصحاب الكهف', 'Les jeunes gens de la caverne', 'Believers who fled a tyrant to a cave; Allah made them sleep 309 years. Lesson: faith worth leaving everything for.', 'فتية آمنوا بربهم ففرّوا من ملك ظالم إلى كهف، فأنامهم الله ثلاثمئة سنة وتسعًا. العبرة: إيمان يستحق ترك كل شيء.', 'Des croyants fuyant un tyran se réfugièrent dans une caverne ; Allah les fit dormir 309 ans. Leçon : une foi qui vaut de tout quitter.'),
                    S('18:32–44', 'The owner of two gardens', 'صاحب الجنّتين', 'Le maître des deux jardins', 'Wealth made him forget Allah and the Hereafter. Lesson: say «ما شاء الله».', 'أنسته الثروة ربه والآخرة. العبرة: قل «ما شاء الله».', 'La richesse lui fit oublier Allah et l’au-delà. Leçon : dis «ما شاء الله».'),
                    S('18:60–82', 'Musa and al-Khidr', 'موسى والخضر', 'Moussa et al-Khidr', 'A ship damaged, a boy killed, a wall rebuilt: hidden wisdom behind what seemed wrong (Bukhari 4726). Lesson: humility in knowledge.', 'سفينة تُخرق، وغلام يُقتل، وجدار يُقام: حكمة خفية وراء ما يبدو شرًّا (البخاري ٤٧٢٦). العبرة: التواضع في العلم.', 'Un bateau abîmé, un garçon tué, un mur relevé : une sagesse cachée derrière ce qui semblait mal (Boukhari 4726). Leçon : l’humilité dans le savoir.'),
                    S('18:83–98', 'Dhu al-Qarnayn', 'ذو القرنين', 'Dhou al-Qarnayn', 'A just king who reached east and west and built a barrier against Yaʾjuj and Maʾjuj. Lesson: power used for good, credited to Allah.', 'ملك عادل بلغ المشرق والمغرب، وبنى السدّ دون يأجوج ومأجوج. العبرة: قوة في الخير تُنسب إلى الله.', 'Un roi juste qui atteignit l’orient et l’occident et bâtit une barrière contre Yajouj et Majouj. Leçon : la puissance au service du bien, rapportée à Allah.')
                ] },
                { links: [{ href: '/surat-al-kahf/', icon: 'auto_stories', label: t('Surat al-Kahf on Friday', 'سورة الكهف يوم الجمعة', 'Sourate al-Kahf le vendredi') }] }
            ]
        },
        {
            id: 'arrogant', icon: 'trending_down', title: t('Pride before the fall', 'عاقبة المتكبّرين', 'L’orgueil avant la chute'),
            blocks: [
                { steps: [
                    S('28:76–82', 'Qarun', 'قارون', 'Qaroun', 'His keys were too heavy for strong men; he said “I was given it by my knowledge”, and the earth swallowed him and his house.', 'كانت مفاتح كنوزه تنوء بالعصبة أولي القوة، فقال «إِنَّمَا أُوتِيتُهُ عَلَىٰ عِلْمٍ عِندِي»، فخسف الله به وبداره الأرض.', 'Ses clés pesaient trop pour des hommes forts ; il dit « Je ne l’ai obtenu que par mon savoir », et la terre l’engloutit avec sa maison.'),
                    S('68:17–33', 'The owners of the garden', 'أصحاب الجنّة', 'Les maîtres du jardin', 'Brothers who swore to harvest at dawn and give nothing to the poor; they found their garden burnt in the night.', 'إخوة أقسموا ليصرمنّها مصبحين ولا يعطوا المساكين، فطاف عليها طائف من ربك وهم نائمون.', 'Des frères jurèrent de récolter à l’aube sans rien donner aux pauvres ; ils trouvèrent leur jardin brûlé dans la nuit.'),
                    S('34:15–19', 'The people of Sabaʾ', 'قوم سبأ', 'Le peuple de Saba', 'Two gardens and a safe road; they turned away and the dam burst. Lesson: blessings stay with gratitude.', 'جنّتان وطريق آمن، فأعرضوا فأرسل الله عليهم سيل العرم. العبرة: النعم تدوم بالشكر.', 'Deux jardins et une route sûre ; ils se détournèrent et la digue céda. Leçon : les bienfaits demeurent par la gratitude.'),
                    S('105:1–5', 'The army of the elephant', 'أصحاب الفيل', 'Les gens de l’éléphant', 'Abraha marched on the Kaʿba; birds in flocks pelted his army with stones of baked clay, the year the Prophet ﷺ was born.', 'سار أبرهة لهدم الكعبة، فأرسل الله عليهم طيرًا أبابيل ترميهم بحجارة من سجيل، في عام مولد النبي ﷺ.', 'Abraha marcha sur la Kaʿba ; des oiseaux en nuées lapidèrent son armée de pierres d’argile cuite, l’année de la naissance du Prophète ﷺ.')
                ] }
            ]
        },
        {
            id: 'believers', icon: 'favorite', title: t('Believers who stood firm', 'مؤمنون ثبتوا', 'Des croyants restés fermes'),
            blocks: [
                { steps: [
                    S('85:4–10', 'The people of the trench', 'أصحاب الأخدود', 'Les gens de la tranchée', 'Believers thrown into a fire-pit for saying “Our Lord is Allah”. Lesson: the real victory is keeping faith.', 'مؤمنون أُلقوا في أخدود من نار لقولهم ربنا الله. العبرة: النصر الحقيقي الثبات على الإيمان.', 'Des croyants jetés dans une fosse de feu pour avoir dit « Notre Seigneur est Allah ». Leçon : la vraie victoire est de garder la foi.'),
                    S('36:13–27', 'The man from the far end of the city', 'رجل من أقصى المدينة', 'L’homme du bout de la ville', 'He came running to defend the messengers and was killed; in Paradise he said: “If only my people knew” (36:26).', 'جاء يسعى ينصر الرسل فقُتل، فقيل ادخل الجنة، قال: «يَا لَيْتَ قَوْمِي يَعْلَمُونَ» (يس: ٢٦).', 'Il accourut défendre les messagers et fut tué ; au Paradis il dit : « Si seulement mon peuple savait » (36:26).'),
                    S('40:28–45', 'The believer of Pharaoh’s family', 'مؤمن آل فرعون', 'Le croyant de la famille de Pharaon', 'He hid his faith, then spoke up for Musa: “Will you kill a man because he says: My Lord is Allah?”', 'كان يكتم إيمانه، ثم قام ينصر موسى: «أَتَقْتُلُونَ رَجُلًا أَن يَقُولَ رَبِّيَ اللَّهُ».', 'Il cachait sa foi, puis défendit Moussa : « Tuerez-vous un homme parce qu’il dit : Mon Seigneur est Allah ? »'),
                    S('2:246–251', 'Talut and Jalut', 'طالوت وجالوت', 'Talout et Jalout', 'A small army tested at a river; the few who remained defeated Jalut, and Dawud killed him. “How many a small company has overcome a large one by Allah’s permission.”', 'جيش قليل ابتُلي بنهر، فهزم القلة الصابرة جالوت، وقتله داود. «كَم مِّن فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةً بِإِذْنِ اللَّهِ».', 'Une petite armée éprouvée à une rivière ; les quelques restants vainquirent Jalout, et Daoud le tua. « Que de fois une petite troupe a vaincu une grande, par la permission d’Allah. »'),
                    S('2:259', 'The man who passed a ruined town', 'الذي مرّ على قرية', 'L’homme qui passa près d’un village en ruine', 'He wondered how Allah would revive it; Allah made him die a hundred years and brought him back, his food unspoiled.', 'تعجّب كيف يحيي الله هذه بعد موتها، فأماته الله مئة عام ثم بعثه، وطعامه لم يتغيّر.', 'Il se demanda comment Allah la ferait revivre ; Allah le fit mourir cent ans puis le ressuscita, sa nourriture intacte.')
                ] }
            ]
        },
        {
            id: 'sunnah', icon: 'history_edu', title: t('Two stories the Prophet ﷺ told', 'قصتان رواهما النبي ﷺ', 'Deux récits du Prophète ﷺ'),
            blocks: [
                { list: [
                    t('Three men trapped in a cave by a rock: each asked Allah by a sincere deed — kindness to parents, chastity, honesty with a worker’s wage — and the rock moved away (Bukhari 3465).', 'ثلاثة نفر انطبقت عليهم صخرة في غار، فدعا كلٌّ بعمل صالح أخلص فيه: برّ الوالدين، والعفّة، وأداء أجر الأجير، فانفرجت الصخرة (البخاري ٣٤٦٥).', 'Trois hommes enfermés dans une grotte par un rocher : chacun invoqua Allah par une œuvre sincère — la bonté envers les parents, la chasteté, l’honnêteté envers un ouvrier — et le rocher s’écarta (Boukhari 3465).'),
                    t('A man who killed ninety-nine, then a hundred, set out to repent; he died on the way, and the angels of mercy took him (Bukhari 3470).', 'رجل قتل تسعة وتسعين نفسًا ثم أتمّها مئة، فخرج تائبًا فمات في الطريق، فقبضته ملائكة الرحمة (البخاري ٣٤٧٠).', 'Un homme qui tua quatre-vingt-dix-neuf personnes, puis cent, partit se repentir ; il mourut en chemin, et les anges de la miséricorde le prirent (Boukhari 3470).')
                ] },
                { links: [
                    { href: '/qisas-al-anbiya/', icon: 'auto_stories', label: t('Stories of the prophets', 'قصص الأنبياء', 'Histoires des prophètes') },
                    { href: '/amthal-al-quran/', icon: 'lightbulb', label: t('The parables of the Quran', 'أمثال القرآن', 'Les paraboles du Coran') }
                ] }
            ]
        }
    ]
};

makeGuideApp('qisasq', DOC, { ar: 'قصص القرآن', en: 'Stories of the Quran', fr: 'Les récits du Coran' }, { saveProgress });
