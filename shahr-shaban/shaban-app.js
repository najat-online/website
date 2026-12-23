import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Shaʿban: why it, its fasting, a daily and a weekly programme, the night of mid-Shaʿban and clean
// hearts, supplications with their sources, and getting ready for Ramadan. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

// The daily list starts empty each day: its id carries the date.
const d = new Date();
const TODAY = `shaban.day.${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

const DOC = {
    lead: t('The month people neglect between Rajab and Ramadan, the month the Prophet ﷺ fasted most after Ramadan, and the month of watering what you sowed in Rajab.',
        'شهر يغفل الناس عنه بين رجب ورمضان، وأكثر شهر كان النبي ﷺ يصومه بعد رمضان، وشهر سقي ما زرعته في رجب.',
        'Le mois que les gens négligent entre Rajab et Ramadan, le mois que le Prophète ﷺ jeûnait le plus après le Ramadan, et le mois où l’on arrose ce qu’on a semé en Rajab.'),
    sections: [
        {
            id: 'why', icon: 'help', title: t('Why Shaʿban', 'لماذا شعبان؟', 'Pourquoi Chaʿban'),
            blocks: [
                H('Usama ibn Zayd said: I never saw you fast in a month as you fast in Shaʿban. He said: “That is a month people neglect, between Rajab and Ramadan; it is a month in which deeds are raised to the Lord of the worlds, and I love that my deeds be raised while I am fasting.”',
                    'قال أسامة بن زيد: لم أرك تصوم شهرًا من الشهور ما تصوم من شعبان، قال: «ذَلِكَ شَهْرٌ يَغْفُلُ النَّاسُ عَنْهُ بَيْنَ رَجَبٍ وَرَمَضَانَ، وَهُوَ شَهْرٌ تُرْفَعُ فِيهِ الْأَعْمَالُ إِلَى رَبِّ الْعَالَمِينَ، فَأُحِبُّ أَنْ يُرْفَعَ عَمَلِي وَأَنَا صَائِمٌ».',
                    'Oussama ibn Zayd dit : je ne t’ai jamais vu jeûner un mois comme tu jeûnes Chaʿban. Il répondit : « C’est un mois que les gens négligent, entre Rajab et Ramadan ; c’est un mois où les actes sont élevés vers le Seigneur des mondes, et j’aime que mes actes soient élevés alors que je jeûne. »',
                    t('al-Nasaʾi 2357, graded hasan by al-Albani', 'النسائي ٢٣٥٧، وحسّنه الألباني', 'an-Nasaʾi 2357, jugé hasan par al-Albani')),
                { p: t('Abu Bakr al-Balkhi said: Rajab is the month of sowing, Shaʿban the month of watering the crop, and Ramadan the month of harvest (Ibn Rajab, Lataʾif al-Maʿarif).', 'قال أبو بكر البلخي: شهر رجب شهر للزرع، وشعبان شهر السقي للزرع، ورمضان شهر حصاد الزرع (ابن رجب، لطائف المعارف).', 'Abou Bakr al-Balkhi a dit : Rajab est le mois des semailles, Chaʿban celui de l’arrosage, et Ramadan celui de la moisson (Ibn Rajab, Lataʾif al-Maʿarif).') },
                { links: [{ href: '/shahr-rajab/', icon: 'park', label: t('The month of Rajab', 'شهر رجب', 'Le mois de Rajab') }] }
            ]
        },
        {
            id: 'fast', icon: 'no_meals', title: t('Fasting much of it', 'الإكثار من الصيام', 'Jeûner une grande partie'),
            blocks: [
                H('ʿAʾisha said: “I never saw the Messenger of Allah ﷺ complete the fast of a month except Ramadan, and I never saw him fast more in a month than in Shaʿban.”',
                    'قالت عائشة: «مَا رَأَيْتُ رَسُولَ اللَّهِ ﷺ اسْتَكْمَلَ صِيَامَ شَهْرٍ إِلَّا رَمَضَانَ، وَمَا رَأَيْتُهُ أَكْثَرَ صِيَامًا مِنْهُ فِي شَعْبَانَ».',
                    'ʿAïcha a dit : « Je n’ai jamais vu le Messager d’Allah ﷺ jeûner un mois entier sauf le Ramadan, et je ne l’ai jamais vu jeûner davantage en un mois qu’en Chaʿban. »',
                    t('Bukhari 1969, Muslim 1156', 'البخاري ١٩٦٩، مسلم ١١٥٦', 'Boukhari 1969, Mouslim 1156')),
                { list: [
                    t('Make up the days of last Ramadan you still owe before the next one: ʿAʾisha made hers up in Shaʿban (Bukhari 1950).', 'اقضِ ما عليك من رمضان الماضي قبل أن يدخل التالي: كانت عائشة تقضي في شعبان (البخاري ١٩٥٠).', 'Rattrape les jours du dernier Ramadan avant le prochain : ʿAïcha rattrapait les siens en Chaʿban (Boukhari 1950).'),
                    t('Fast Monday and Thursday, and the white days (13, 14, 15).', 'صم الاثنين والخميس، والأيام البيض (١٣، ١٤، ١٥).', 'Jeûne le lundi et le jeudi, et les jours blancs (13, 14, 15).'),
                    t('Do not fast the day or two just before Ramadan to “greet” it, unless it is a day you usually fast (Bukhari 1914).', 'لا تتقدّم رمضان بصوم يوم أو يومين، إلا يومًا كنت تصومه عادة (البخاري ١٩١٤).', 'Ne jeûne pas le jour ou les deux jours juste avant le Ramadan pour « l’accueillir », sauf un jour que tu jeûnes d’habitude (Boukhari 1914).'),
                    t('“When Shaʿban is half gone, do not fast” (Abu Dawud 2337, al-Tirmidhi 738): some scholars authenticated it, Ahmad and others weakened it; whoever has a habit of fasting, or began before the middle, or is making up days, goes on.', '«إِذَا انْتَصَفَ شَعْبَانُ فَلَا تَصُومُوا» (أبو داود ٢٣٣٧، الترمذي ٧٣٨): صححه بعض العلماء وضعّفه أحمد وغيره، ومن كانت له عادة، أو بدأ قبل النصف، أو يقضي، فله أن يصوم.', '« Quand Chaʿban est à moitié passé, ne jeûnez pas » (Abou Daoud 2337, at-Tirmidhi 738) : certains savants l’ont authentifié, Ahmad et d’autres l’ont affaibli ; celui qui a l’habitude de jeûner, ou a commencé avant la mi-mois, ou rattrape des jours, continue.')
                ] },
                { links: [
                    { href: '/siyam-at-tatawwu/', icon: 'no_meals', label: t('The fasting days of the year', 'أيام الصيام في العام', 'Les jours de jeûne de l’année') },
                    { href: '/hasibat-al-fidya/', icon: 'rice_bowl', label: t('Missed fasts and fidya', 'القضاء والفدية', 'Jeûnes manqués et fidya') }
                ] }
            ]
        },
        {
            id: 'day', icon: 'checklist', title: t('Every day of Shaʿban', 'كل يوم في شعبان', 'Chaque jour de Chaʿban'),
            blocks: [
                { check: { id: TODAY, items: [
                    { text: t('The prayers, each on time', 'الصلوات في وقتها', 'Les prières, chacune à l’heure'), note: t('Bukhari 527', 'البخاري ٥٢٧', 'Boukhari 527'), tag: 'rite' },
                    { text: t('The morning and evening adhkar', 'أذكار الصباح والمساء', 'Les invocations du matin et du soir') },
                    { text: t('Quran: even one page after each prayer, five pages a day', 'القرآن: ولو صفحة بعد كل صلاة، فهي خمس صفحات في اليوم', 'Le Coran : même une page après chaque prière, cinq pages par jour'), tag: 'practical' },
                    { text: t('Seek forgiveness a hundred times', 'الاستغفار مئة مرة', 'Demander pardon cent fois'), note: t('Bukhari 6307', 'البخاري ٦٣٠٧', 'Boukhari 6307') },
                    { text: t('Blessings on the Prophet ﷺ a hundred times', 'الصلاة على النبي ﷺ مئة مرة', 'Prier sur le Prophète ﷺ cent fois'), note: t('“Whoever sends one blessing on me, Allah sends ten on him”: Muslim 408', '«مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا»: مسلم ٤٠٨', '« Celui qui prie une fois sur moi, Allah prie dix fois sur lui » : Mouslim 408') }
                ] } },
                { links: [
                    { href: '/adhkar-as-sabah-wal-masa/', icon: 'contrast', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Invocations du matin et du soir') },
                    { href: '/al-misbaha/?d=salawat&t=100', icon: 'adjust', label: t('Count them: the tasbih', 'عدّها في المسبحة', 'Les compter : le chapelet') },
                    { href: '/mukhattat-al-khatma/', icon: 'event_available', label: t('Plan a khatma', 'خطّط للختمة', 'Planifier une khatma') }
                ] }
            ]
        },
        {
            id: 'week', icon: 'date_range', title: t('Every week', 'كل أسبوع', 'Chaque semaine'),
            blocks: [
                { list: [
                    t('Fast Monday and Thursday if you can: deeds are presented on those days (al-Tirmidhi 747).', 'صم الاثنين والخميس إن قدرت: تُعرض فيهما الأعمال (الترمذي ٧٤٧).', 'Jeûne le lundi et le jeudi si tu peux : les actes y sont présentés (at-Tirmidhi 747).'),
                    t('A longer portion of Quran: half a juzʾ or a juzʾ.', 'وِرد أطول من القرآن: نصف جزء أو جزء.', 'Une portion de Coran plus longue : un demi-juzʾ ou un juzʾ.'),
                    t('Keep your ties: a call, a message, a visit. “Whoever would like his provision widened and his life lengthened, let him keep his ties of kinship” (Bukhari 5986).', 'صلة الرحم: مكالمة أو رسالة أو زيارة. «مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ» (البخاري ٥٩٨٦).', 'Entretiens tes liens : un appel, un message, une visite. « Que celui qui aimerait que sa subsistance soit élargie et sa vie prolongée entretienne ses liens de parenté » (Boukhari 5986).'),
                    t('A charity, even a small one: “Protect yourselves from the Fire, even with half a date” (Bukhari 1417).', 'صدقة ولو بسيطة: «اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ» (البخاري ١٤١٧).', 'Une aumône, même petite : « Protégez-vous du Feu, ne serait-ce qu’avec une moitié de datte » (Boukhari 1417).')
                ] }
            ]
        },
        {
            id: 'nisf', icon: 'brightness_2', title: t('The night of mid-Shaʿban, and clean hearts', 'ليلة النصف من شعبان وتصفية القلوب', 'La nuit de la mi-Chaʿban, et des cœurs purs'),
            blocks: [
                H('“Allah looks upon His creation on the night of mid-Shaʿban, and forgives all His creation, except one who associates partners with Him or one who holds hatred.”',
                    '«إِنَّ اللَّهَ لَيَطَّلِعُ فِي لَيْلَةِ النِّصْفِ مِنْ شَعْبَانَ فَيَغْفِرُ لِجَمِيعِ خَلْقِهِ إِلَّا لِمُشْرِكٍ أَوْ مُشَاحِنٍ».',
                    '« Allah regarde Sa création la nuit de la mi-Chaʿban, et pardonne à toute Sa création, sauf à celui qui Lui associe d’autres divinités ou à celui qui garde de la haine. »',
                    t('Ibn Majah 1390 (Abu Musa); al-Albani graded it sahih by its many routes (al-Silsila al-Sahiha 1144), other scholars weakened them', 'ابن ماجه ١٣٩٠ (أبو موسى)؛ صححه الألباني بمجموع طرقه (السلسلة الصحيحة ١١٤٤)، وضعّفها غيره', 'Ibn Maja 1390 (Abou Moussa) ; al-Albani l’a jugé authentique par ses nombreuses voies (as-Silsila as-Sahiha 1144), d’autres savants les ont affaiblies')),
                H('“The gates of Paradise are opened on Monday and Thursday, and every servant who associates nothing with Allah is forgiven, except a man between whom and his brother there is hatred: it is said, wait for these two until they reconcile.”',
                    '«تُفْتَحُ أَبْوَابُ الْجَنَّةِ يَوْمَ الِاثْنَيْنِ وَيَوْمَ الْخَمِيسِ، فَيُغْفَرُ لِكُلِّ عَبْدٍ لَا يُشْرِكُ بِاللَّهِ شَيْئًا، إِلَّا رَجُلًا كَانَتْ بَيْنَهُ وَبَيْنَ أَخِيهِ شَحْنَاءُ، فَيُقَالُ: أَنْظِرُوا هَذَيْنِ حَتَّى يَصْطَلِحَا».',
                    '« Les portes du Paradis s’ouvrent le lundi et le jeudi, et tout serviteur qui n’associe rien à Allah est pardonné, sauf un homme entre qui et son frère il y a de la haine : on dit, attendez ces deux-là jusqu’à ce qu’ils se réconcilient. »',
                    t('Muslim 2565 (Abu Hurayra)', 'مسلم ٢٥٦٥ (أبو هريرة)', 'Mouslim 2565 (Abou Hourayra)')),
                { h: t('Clean your heart', 'صفِّ قلبك', 'Purifie ton cœur') },
                { list: [
                    t('Forgive, and ask those you wronged to forgive you.', 'سامح، واطلب السماح ممن ظلمته.', 'Pardonne, et demande pardon à ceux à qui tu as fait du tort.'),
                    t('Step back from quarrels: no boycott beyond three days (Bukhari 6077).', 'ابتعد عن الخصام: لا هجر فوق ثلاث (البخاري ٦٠٧٧).', 'Éloigne-toi des disputes : pas de rupture au-delà de trois jours (Boukhari 6077).'),
                    t('Take the rancour out of your heart: “and put not in our hearts any rancour toward those who believe” (59:10).', 'انزع الغلّ من قلبك: ﴿وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا﴾ (الحشر ١٠).', 'Ôte la rancune de ton cœur : « et ne mets dans nos cœurs aucune rancune envers ceux qui croient » (59:10).')
                ] },
                { h: t('That night', 'في تلك الليلة', 'Cette nuit-là') },
                { list: [
                    t('ʿIsha and Fajr in congregation: ʿIsha is like half a night of prayer, and Fajr with it like a whole night (Muslim 656).', 'العشاء والفجر في جماعة: من صلى العشاء في جماعة فكأنما قام نصف الليل، ومن صلى الصبح في جماعة فكأنما صلى الليل كله (مسلم ٦٥٦).', 'Le ʿIcha et le Fajr en assemblée : le ʿIcha vaut une demi-nuit de prière, et le Fajr avec lui une nuit entière (Mouslim 656).'),
                    t('Quran, duʿa and seeking forgiveness, as on any night you stand.', 'القرآن والدعاء والاستغفار، كما تقوم في سائر الليالي.', 'Coran, invocation et demande de pardon, comme toute nuit où tu veilles.'),
                    t('Pardon people, and you will be pardoned.', 'اعفُ عن الناس يعفُ الله عنك.', 'Pardonne aux gens, et tu seras pardonné.')
                ] },
                { tip: t('No special prayer for this night is authentic: the prayer of a hundred rakʿas (al-alfiyya) was called a reprehensible innovation by al-Nawawi, and the hadith «قوموا ليلها وصوموا نهارها» (Ibn Majah 1388) is very weak. The 15th is one of the white days, fasted as in every month.',
                    'لم تصح لهذه الليلة صلاة مخصوصة: صلاة مئة ركعة (الألفية) قال النووي إنها بدعة منكرة، وحديث «قوموا ليلها وصوموا نهارها» (ابن ماجه ١٣٨٨) ضعيف جدًا. والخامس عشر من الأيام البيض، يُصام كما في كل شهر.',
                    'Aucune prière particulière n’est authentique pour cette nuit : la prière de cent rakʿas (al-alfiyya) a été qualifiée d’innovation blâmable par an-Nawawi, et le hadith «قوموا ليلها وصوموا نهارها» (Ibn Maja 1388) est très faible. Le 15 est l’un des jours blancs, jeûné comme chaque mois.') }
            ]
        },
        {
            id: 'duas', icon: 'volunteer_activism', title: t('Supplications', 'أدعية', 'Invocations'),
            blocks: [
                H('“O Allah, forgive me all my sins: the small and the great, the first and the last, the open and the secret.”', '«اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ».', '« Ô Allah, pardonne-moi tous mes péchés : les petits et les grands, les premiers et les derniers, les apparents et les cachés. »',
                    t('Muslim 483 — said in prostration', 'مسلم ٤٨٣ — كان يقوله في سجوده', 'Mouslim 483 — dit en prosternation')),
                H('“O Turner of hearts, make my heart firm upon Your religion.”', '«يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ».', '« Ô Toi qui retournes les cœurs, affermis mon cœur sur Ta religion. »',
                    t('al-Tirmidhi 2140 (Anas)', 'الترمذي ٢١٤٠ (أنس)', 'at-Tirmidhi 2140 (Anas)')),
                H('“O Allah, I ask You for beneficial knowledge, good provision and accepted deeds.”', '«اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا».', '« Ô Allah, je Te demande une science utile, une subsistance pure et des actes acceptés. »',
                    t('Ibn Majah 925 — after Fajr', 'ابن ماجه ٩٢٥ — بعد صلاة الصبح', 'Ibn Maja 925 — après le Fajr')),
                H('“O Allah, I seek refuge in You from worry and grief, from weakness and laziness, from miserliness and cowardice, from the burden of debt and from being overpowered by men.”', '«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ».', '« Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l’impuissance et la paresse, l’avarice et la lâcheté, le poids de la dette et la domination des hommes. »',
                    t('Bukhari 6369 (Anas)', 'البخاري ٦٣٦٩ (أنس)', 'Boukhari 6369 (Anas)')),
                { tip: t('«اللهم بارك لنا في شعبان، وبلّغنا رمضان» is often shared, but it is not an authentic hadith (the narration with Rajab, Ahmad 2346, is weak). Ask Allah to let you reach Ramadan in your own words, without calling it a hadith.',
                    '«اللهم بارك لنا في شعبان وبلّغنا رمضان» يُتداول كثيرًا، وليس حديثًا صحيحًا (والرواية التي فيها رجب عند أحمد ٢٣٤٦ ضعيفة). فاسأل الله أن يبلّغك رمضان بكلامك، دون أن تنسبه حديثًا.',
                    '«اللهم بارك لنا في شعبان، وبلّغنا رمضان» circule beaucoup, mais ce n’est pas un hadith authentique (la version avec Rajab, Ahmad 2346, est faible). Demande à Allah de te faire atteindre le Ramadan avec tes mots, sans l’appeler hadith.') }
            ]
        },
        {
            id: 'ramadan', icon: 'nightlight', title: t('Getting ready for Ramadan', 'الاستعداد لرمضان', 'Se préparer au Ramadan'),
            blocks: [
                { steps: [
                    { title: t('Renew your intention', 'جدّد نيتك', 'Renouvelle ton intention'), text: t('Decide now what Ramadan will be for you: a khatma, the night prayer every night, a charity a day.', 'حدّد من الآن ماذا سيكون رمضان لك: ختمة، وقيام كل ليلة، وصدقة كل يوم.', 'Décide dès maintenant ce que sera ton Ramadan : une khatma, la prière de nuit chaque soir, une aumône par jour.') },
                    { title: t('Clear what you owe', 'أدِّ ما عليك', 'Règle ce que tu dois'), text: t('Missed fasts made up, debts and rights returned, and repentance made.', 'قضاء الفوائت من الصيام، وردّ الديون والحقوق، والتوبة.', 'Les jeûnes manqués rattrapés, les dettes et les droits rendus, et le repentir fait.') },
                    { title: t('Train the body and the heart', 'درّب بدنك وقلبك', 'Entraîne le corps et le cœur'), text: t('Fasting days, a longer Quran portion and less screen time, so Ramadan does not begin with the habit.', 'أيام صيام، ووِرد أطول، وتقليل الشاشات، حتى لا يبدأ رمضان بتكوين العادة.', 'Des jours de jeûne, une portion de Coran plus longue et moins d’écrans, pour ne pas commencer le Ramadan en prenant l’habitude.') }
                ] },
                { p: t('What matters is not doing everything, but keeping on, even with a little, so that you enter Ramadan with your heart ready.', 'المهم ليس أن تعمل كل شيء، بل الاستمرار ولو بالقليل، حتى تدخل رمضان وقلبك جاهز.', 'L’important n’est pas de tout faire, mais de persévérer, même un peu, pour entrer dans le Ramadan le cœur prêt.') },
                { links: [
                    { href: '/al-add-at-tanazuli-li-ramadan/', icon: 'nightlight', label: t('Countdown to Ramadan', 'العد التنازلي لرمضان', 'Compte à rebours du Ramadan') },
                    { href: '/ramadan-was-siyam/#day', icon: 'schedule', label: t('A day in Ramadan', 'يومك في رمضان', 'Une journée de Ramadan') }
                ] }
            ]
        },
        everyMonth(8)
    ]
};

makeGuideApp('shaban', DOC, { ar: '٠٨ · شهر شعبان', en: '08 · The month of Shaʿban', fr: '08 · Le mois de Chaʿban' }, { saveProgress });
