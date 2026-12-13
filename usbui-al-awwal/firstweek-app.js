import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// My first week in Islam: a gentle plan, one day at a time — the testimony and the bath, wudu, al-Fatiha, the five
// prayers, what we believe, daily life, and family and community — each with a few things to tick (kept on the
// device) and the app that teaches it in full. For the topics themselves see /al-muslim-al-jadid/.
// Hadith numbers checked in /api/hadith, verses in /api/quran.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const C = (id, items) => ({ check: { id: `firstweek.${id}`, items: items.map(([en, ar, fr]) => ({ text: t(en, ar, fr) })) } });
const L = (href, ic, en, ar, fr) => ({ href, icon: ic, label: t(en, ar, fr) });

const DOC = {
    lead: t('Welcome, and congratulations! You do not have to learn everything at once. Here is one small step a day for your first week: take your time, and come back to any day you need.',
        'أهلًا بك، ومبارك عليك الإسلام! لست مطالبًا بتعلّم كل شيء دفعة واحدة. هذه خطوة صغيرة كل يوم لأسبوعك الأول: خذ وقتك، وارجع إلى أي يوم تحتاجه.',
        'Bienvenue, et félicitations ! Tu n’as pas à tout apprendre d’un coup. Voici un petit pas par jour pour ta première semaine : prends ton temps, et reviens à n’importe quel jour quand tu en as besoin.'),
    sections: [
        {
            id: 'day1', icon: 'favorite', title: t('Day 1 · A new beginning', 'اليوم الأول · بداية جديدة', 'Jour 1 · Un nouveau départ'),
            blocks: [
                H('“Islam wipes out what came before it.”', '«أَمَا عَلِمْتَ أَنَّ الْإِسْلَامَ يَهْدِمُ مَا كَانَ قَبْلَهُ».', '« L’islam efface ce qui l’a précédé. »', t('Muslim 121', 'مسلم ١٢١', 'Mouslim 121')),
                { p: t('Your past is forgiven (8:38): you start today with a clean page. Understand what you said: there is no god worthy of worship but Allah, and Muhammad ﷺ is His messenger.', 'ماضيك مغفور (الأنفال: ٣٨): تبدأ اليوم بصفحة بيضاء. افهم ما قلت: لا معبود بحق إلا الله، ومحمد ﷺ رسوله.', 'Ton passé est pardonné (8:38) : tu commences aujourd’hui avec une page blanche. Comprends ce que tu as dit : nul ne mérite d’être adoré sauf Allah, et Mouhammad ﷺ est Son messager.') },
                C('d1', [
                    ['I said the shahada and know what it means', 'نطقت بالشهادتين وفهمت معناهما', 'J’ai prononcé la chahada et j’en connais le sens'],
                    ['I took a full bath (ghusl)', 'اغتسلت غسلًا كاملًا', 'J’ai pris un bain complet (ghousl)'],
                    ['I told one Muslim I trust, or a local mosque', 'أخبرت مسلمًا أثق به أو مسجدًا قريبًا', 'J’en ai parlé à un musulman de confiance, ou à une mosquée']
                ]),
                { links: [L('/ash-shahadatan/', 'verified', 'The two testimonies', 'الشهادتان', 'Les deux attestations'), L('/al-muslim-al-jadid/', 'waving_hand', 'The new Muslim', 'المسلم الجديد', 'Le nouveau musulman')] }
            ]
        },
        {
            id: 'day2', icon: 'water_drop', title: t('Day 2 · Wudu', 'اليوم الثاني · الوضوء', 'Jour 2 · Les ablutions'),
            blocks: [
                { p: t('Before each prayer you make wudu: hands, mouth, nose, face, arms, head and ears, feet. It takes two minutes. Practise it a few times today.', 'قبل كل صلاة تتوضّأ: اليدان والفم والأنف والوجه والذراعان والرأس والأذنان والقدمان. يستغرق دقيقتين، فتدرّب عليه مرات اليوم.', 'Avant chaque prière, tu fais tes ablutions : mains, bouche, nez, visage, bras, tête et oreilles, pieds. Cela prend deux minutes. Entraîne-toi quelques fois aujourd’hui.') },
                C('d2', [
                    ['I learnt the steps of wudu', 'تعلّمت خطوات الوضوء', 'J’ai appris les étapes des ablutions'],
                    ['I made wudu on my own', 'توضّأت بنفسي', 'J’ai fait mes ablutions seul'],
                    ['I know what breaks it: the toilet, wind, deep sleep', 'عرفت نواقضه: الخلاء والريح والنوم العميق', 'Je sais ce qui les annule : les toilettes, les gaz, le sommeil profond']
                ]),
                { links: [L('/al-wudu/', 'water_drop', 'Wudu', 'الوضوء', 'Les ablutions'), L('/at-tahara/', 'clean_hands', 'Purity', 'الطهارة', 'La purification')] }
            ]
        },
        {
            id: 'day3', icon: 'menu_book', title: t('Day 3 · Al-Fatiha', 'اليوم الثالث · الفاتحة', 'Jour 3 · Al-Fatiha'),
            blocks: [
                { verse: [1, 1, 7] },
                { p: t('Every rakʿa of prayer has al-Fatiha. Learn it verse by verse, listening to it. Until you know it, you may say in its place: «سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» (Abu Dawud 832).', 'في كل ركعة الفاتحة. احفظها آية آية وأنت تستمع إليها. وحتى تحفظها قل مكانها: «سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» (أبو داود ٨٣٢).', 'Chaque rakʿa contient al-Fatiha. Apprends-la verset par verset en l’écoutant. En attendant, tu peux dire à sa place : «سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» (Abou Daoud 832).') },
                C('d3', [
                    ['I listened to al-Fatiha and read its meaning', 'استمعت إلى الفاتحة وقرأت معناها', 'J’ai écouté al-Fatiha et lu son sens'],
                    ['I can say the first three verses', 'أستطيع قراءة الآيات الثلاث الأولى', 'Je sais dire les trois premiers versets'],
                    ['I can say all seven verses', 'أستطيع قراءة الآيات السبع', 'Je sais dire les sept versets']
                ]),
                { links: [L('/taallum-as-salat/', 'self_improvement', 'Learn the prayer', 'تعلّم الصلاة', 'Apprendre la prière')] }
            ]
        },
        {
            id: 'day4', icon: 'mosque', title: t('Day 4 · The five prayers', 'اليوم الرابع · الصلوات الخمس', 'Jour 4 · Les cinq prières'),
            blocks: [
                H('A man asked what Allah required of him. He said: “Five prayers in the day and night,” then fasting Ramadan and zakat. The man said: “By Allah, I will add nothing and leave nothing out.” He said: “He has succeeded, if he is truthful.”',
                    'سأل رجل عمّا فرض الله عليه، فقال: «خَمْسُ صَلَوَاتٍ فِي الْيَوْمِ وَاللَّيْلَةِ»، ثم صيام رمضان والزكاة. فقال الرجل: والله لا أزيد على هذا ولا أنقص. فقال: «أَفْلَحَ إِنْ صَدَقَ».',
                    'Un homme demanda ce qu’Allah lui imposait. Il dit : « Cinq prières dans le jour et la nuit », puis le jeûne de Ramadan et la zakat. L’homme dit : « Par Allah, je n’ajouterai rien et n’enlèverai rien. » Il dit : « Il a réussi, s’il est sincère. »',
                    t('Bukhari 46', 'البخاري ٤٦', 'Boukhari 46')),
                { p: t('Fajr 2 rakʿas, Dhuhr 4, ʿAsr 4, Maghrib 3, ʿIsha 4. Set your city in the prayer times, and pray what you can today, even reading from your phone.', 'الفجر ركعتان، والظهر أربع، والعصر أربع، والمغرب ثلاث، والعشاء أربع. حدّد مدينتك في مواقيت الصلاة، وصلِّ ما استطعت اليوم ولو قرأت من هاتفك.', 'Fajr 2 rakʿas, Dhohr 4, ʿAsr 4, Maghrib 3, ʿIcha 4. Choisis ta ville dans les horaires, et prie ce que tu peux aujourd’hui, même en lisant sur ton téléphone.') },
                C('d4', [
                    ['Fajr', 'الفجر', 'Fajr'], ['Dhuhr', 'الظهر', 'Dhohr'], ['ʿAsr', 'العصر', 'ʿAsr'], ['Maghrib', 'المغرب', 'Maghrib'], ['ʿIsha', 'العشاء', 'ʿIcha']
                ]),
                { links: [L('/mawaqit-as-salat/', 'schedule', 'Prayer times', 'مواقيت الصلاة', 'Horaires de prière'), L('/taallum-as-salat/', 'self_improvement', 'Learn the prayer', 'تعلّم الصلاة', 'Apprendre la prière')] }
            ]
        },
        {
            id: 'day5', icon: 'lightbulb', title: t('Day 5 · What we believe', 'اليوم الخامس · ما نؤمن به', 'Jour 5 · Ce que nous croyons'),
            blocks: [
                { p: t('Faith has six pillars: Allah, His angels, His books, His messengers, the Last Day, and the decree, its good and its bad. Read about one each evening; get to know Allah through His beautiful names.', 'للإيمان ستة أركان: الله، وملائكته، وكتبه، ورسله، واليوم الآخر، والقدر خيره وشره. اقرأ عن واحد كل مساء، وتعرّف إلى الله بأسمائه الحسنى.', 'La foi a six piliers : Allah, Ses anges, Ses livres, Ses messagers, le Jour dernier, et le décret, son bien et son mal. Lis sur l’un d’eux chaque soir ; apprends à connaître Allah par Ses beaux noms.') },
                C('d5', [
                    ['I can name the six pillars of faith', 'أستطيع ذكر أركان الإيمان الستة', 'Je sais citer les six piliers de la foi'],
                    ['I can name the five pillars of Islam', 'أستطيع ذكر أركان الإسلام الخمسة', 'Je sais citer les cinq piliers de l’islam'],
                    ['I learnt three names of Allah and their meaning', 'تعلّمت ثلاثة من أسماء الله ومعانيها', 'J’ai appris trois noms d’Allah et leur sens']
                ]),
                { links: [L('/arkan-al-iman-as-sitta/', 'lightbulb', 'The pillars of faith', 'أركان الإيمان', 'Les piliers de la foi'), L('/al-asma-al-husna/', 'auto_awesome', 'The names of Allah', 'الأسماء الحسنى', 'Les noms d’Allah')] }
            ]
        },
        {
            id: 'day6', icon: 'restaurant', title: t('Day 6 · Daily life', 'اليوم السادس · حياتك اليومية', 'Jour 6 · La vie quotidienne'),
            blocks: [
                { p: t('Most of life is permitted. Start with the clear things: no pork, no alcohol, no gambling; halal meat; honesty in your work. And remember Allah with light words: «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ» a hundred times erases sins (Bukhari 6405).', 'أكثر الحياة مباح. ابدأ بالواضح: لا لحم خنزير ولا خمر ولا قمار، واللحم الحلال، والصدق في العمل. واذكر الله بكلمات خفيفة: «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ» مئة مرة تحطّ الخطايا (البخاري ٦٤٠٥).', 'La plus grande part de la vie est permise. Commence par le clair : pas de porc, pas d’alcool, pas de jeux d’argent ; viande halal ; honnêteté au travail. Et souviens-toi d’Allah par des mots légers : «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ» cent fois efface les péchés (Boukhari 6405).') },
                C('d6', [
                    ['I checked my kitchen for what is not halal', 'تفقّدت مطبخي مما ليس حلالًا', 'J’ai vérifié ma cuisine pour ce qui n’est pas halal'],
                    ['I said «بِسْمِ اللَّهِ» before eating', 'قلت «بِسْمِ اللَّهِ» قبل الأكل', 'J’ai dit «بِسْمِ اللَّهِ» avant de manger'],
                    ['I said «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ» a hundred times', 'قلت «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ» مئة مرة', 'J’ai dit «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ» cent fois']
                ]),
                { links: [L('/at-taam-al-halal/', 'restaurant', 'Halal food', 'الطعام الحلال', 'La nourriture halal'), L('/adhkar-as-sabah-wal-masa/', 'wb_twilight', 'Morning and evening adhkar', 'أذكار الصباح والمساء', 'Adhkar du matin et du soir')] }
            ]
        },
        {
            id: 'day7', icon: 'groups', title: t('Day 7 · Family and community', 'اليوم السابع · الأهل والمجتمع', 'Jour 7 · Famille et communauté'),
            blocks: [
                { verse: [31, 15, 15] },
                { p: t('Your family is still your family: stay kind and patient with them. Asmaʾ asked if she should keep ties with her mother who was not Muslim; he said: “Yes, keep ties with your mother” (Bukhari 2620). And find your community: the Friday prayer, a mosque, a class for new Muslims.', 'أهلك ما زالوا أهلك: كن معهم رفيقًا صبورًا. سألت أسماء: أأصل أمي وهي مشركة؟ قال: «نَعَمْ، صِلِي أُمَّكِ» (البخاري ٢٦٢٠). وابحث عن مجتمعك: صلاة الجمعة، والمسجد، ودروس المسلمين الجدد.', 'Ta famille reste ta famille : sois doux et patient avec elle. Asmaʾ demanda si elle devait garder le lien avec sa mère non musulmane ; il dit : « Oui, garde le lien avec ta mère » (Boukhari 2620). Et trouve ta communauté : la prière du vendredi, une mosquée, un cours pour nouveaux musulmans.') },
                C('d7', [
                    ['I did something kind for my family', 'قدّمت معروفًا لأهلي', 'J’ai fait quelque chose de gentil pour ma famille'],
                    ['I found the nearest mosque and the time of Friday prayer', 'عرفت أقرب مسجد ووقت صلاة الجمعة', 'J’ai trouvé la mosquée la plus proche et l’heure du vendredi'],
                    ['I chose one thing to learn next week', 'اخترت شيئًا أتعلّمه الأسبوع القادم', 'J’ai choisi une chose à apprendre la semaine prochaine']
                ]),
                { links: [L('/salat-al-jumua/', 'mosque', 'The Friday prayer', 'صلاة الجمعة', 'La prière du vendredi'), L('/birr-al-walidayn/', 'family_restroom', 'Kindness to parents', 'بر الوالدين', 'La bonté envers les parents')] }
            ]
        },
        {
            id: 'gentle', icon: 'spa', title: t('Go gently', 'برفق', 'Avec douceur'),
            blocks: [
                { list: [
                    t('“Make things easy and do not make them hard” (Bukhari 69). “The religion is ease” (Bukhari 39).', '«يَسِّرُوا وَلَا تُعَسِّرُوا» (البخاري ٦٩). و«إِنَّ الدِّينَ يُسْرٌ» (البخاري ٣٩).', '« Facilitez et ne rendez pas difficile » (Boukhari 69). « La religion est facilité » (Boukhari 39).'),
                    t('“Allah does not burden a soul beyond what it can bear” (2:286). A mistake in prayer or a missed one is not the end: learn, and continue.', '«لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا» (البقرة: ٢٨٦). والخطأ في الصلاة أو فواتها ليس النهاية: تعلّم وتابع.', '« Allah n’impose à aucune âme plus qu’elle ne peut porter » (2:286). Une erreur dans la prière ou une prière manquée n’est pas la fin : apprends, et continue.'),
                    t('Beware of anyone who makes you feel you are not Muslim enough, or pushes everything on you at once.', 'احذر ممن يُشعرك أنك لست مسلمًا بما يكفي، أو يحمّلك كل شيء دفعة واحدة.', 'Méfie-toi de qui te fait sentir que tu n’es pas assez musulman, ou t’impose tout d’un coup.'),
                    t('Islam is Allah’s gift to you: “Allah has favoured you by guiding you to faith” (49:17).', 'والإسلام منّة الله عليك: «بَلِ اللَّهُ يَمُنُّ عَلَيْكُمْ أَنْ هَدَاكُمْ لِلْإِيمَانِ» (الحجرات: ١٧).', 'L’islam est un don d’Allah : « C’est Allah qui vous a fait la faveur de vous guider vers la foi » (49:17).')
                ] },
                { links: [L('/ad-durus-al-muhimma/', 'school', 'Important lessons', 'الدروس المهمة', 'Leçons importantes')] }
            ]
        }
    ]
};

makeGuideApp('firstweek', DOC, { ar: 'أسبوعي الأول في الإسلام', en: 'My first week in Islam', fr: 'Ma première semaine en islam' }, { saveProgress });
