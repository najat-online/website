// Registry of every Albayan app: drives the home page and the app switcher.
// Each section has its own hue and its apps are shades of it. An app with `merged: 'id'` lives inside
// that app: it keeps its page and its history but has no card of its own. The parent's app bar links to
// it and its back arrow returns to the parent; with `tab: true` the parent shows it in its own row of tabs.
// An app with `linked: 'id'` has its own card and is also reached from that app's bar.
// Every app is in exactly one group.
// `keywords` (optional): more words, in any of the three languages, that find the app in the home page's search and
// the site search (/al-bahth-ash-shamil/), e.g. «breastfeeding» for Nursing.
// An app with `locked: true` stays out of sight (home page, app switcher, credits) until its code is entered
// in the profile (/profile/), for UNLOCK_MINUTES, then asks for it again: see UNLOCK below. It is never
// remembered: no position, no activity, so it is not in «continue», the recent apps or the profile.
import { store } from './store.js';

// GROUPS are listed in the order of the home page. A group's apps follow the order of APPS, unless the group has
// `order`: those ids first, in that order, then its other apps (groupApps below).
export const GROUPS = [
    { id: 'daily', icon: 'today', name: { en: 'Every day', ar: 'كل يوم', fr: 'Chaque jour' }, order: ['alan', 'dayplan', 'today', 'suggest', 'reminders', 'wird', 'wakeup', 'sunan', 'sleep'] },
    { id: 'tools', icon: 'handyman', name: { en: 'Tools', ar: 'أدوات', fr: 'Outils' }, order: ['prayer', 'timetable', 'qibla', 'calendar', 'hijriage', 'tasbih', 'salli', 'qada', 'fidya', 'idda', 'inheritance'] },
    { id: 'read', icon: 'menu_book', name: { en: 'Read the Quran', ar: 'اقرأ القرآن', fr: 'Lire le Coran' }, order: ['quran', 'mushaf', 'juzamma', 'tajwid', 'adabmushaf', 'record', 'tilawa'] },
    { id: 'listen', icon: 'headphones', name: { en: 'Listen to the Quran', ar: 'استمع إلى القرآن', fr: 'Écouter le Coran' }, order: ['recitations', 'radio', 'muqri'] },
    { id: 'search', icon: 'search', name: { en: 'Search the Quran', ar: 'ابحث في القرآن', fr: 'Chercher dans le Coran' }, order: ['searchall', 'qsearch', 'newsearch', 'ayat', 'mujam'] },
    { id: 'understand', icon: 'lightbulb', name: { en: 'Understand the Quran', ar: 'تدبّر القرآن', fr: 'Comprendre le Coran' }, order: ['tafsir', 'fatiha', 'ibnkathir', 'zahrawayn', 'encyclopedia', 'goals', 'ammawords', 'quranwords', 'nahw', 'tadabbur'] },
    { id: 'discover', icon: 'explore', name: { en: 'Discover the Quran', ar: 'من كنوز القرآن', fr: 'Découvrir le Coran' }, order: ['suwar', 'fadail', 'tartib', 'qisasq', 'amthal', 'rijal', 'nisa', 'nabat', 'dayn'] },
    { id: 'habits', icon: 'trending_up', name: { en: 'Memorise & keep it up', ar: 'الحفظ والمداومة', fr: 'Mémoriser et persévérer' }, order: ['khatma', 'groupkhatma', 'hifzplan', 'hifz', 'mutashabihat', 'akmil', 'rattib', 'tracker', 'harvest'] },
    { id: 'remember', icon: 'volunteer_activism', name: { en: 'Adhkar', ar: 'الأذكار', fr: 'Adhkar' }, order: ['sabah', 'masa', 'badsalat', 'adhan', 'hisn', 'istighfar', 'kunuz', 'khams'] },
    { id: 'dua', icon: 'front_hand', name: { en: 'Duʿa', ar: 'الدعاء', fr: 'Invocations' }, order: ['adabdua', 'duas', 'myduas', 'collections', 'tawfiq', 'yunus', 'istiadhat', 'ruqya'] },
    { id: 'know', icon: 'psychology_alt', name: { en: 'Allah and His prophets', ar: 'معرفة الله وأنبيائه', fr: 'Allah et Ses prophètes' }, order: ['names', 'tawhid', 'kursi', 'signs', 'anbiya', 'masajid', 'khilafa'] },
    { id: 'seerah', icon: 'route', name: { en: 'The Prophet ﷺ and his Seerah', ar: 'النبي ﷺ وسيرته', fr: 'Le Prophète ﷺ et sa Sira' }, order: ['sira', 'ahdath', 'nasab', 'asmanabi', 'shamail', 'hubb', 'mujizat', 'isra', 'ghazawat', 'rasail', 'wadaa', 'hijra'] },
    { id: 'people', icon: 'groups', name: { en: 'Companions & great figures', ar: 'الصحابة والأعلام', fr: 'Compagnons et grandes figures' }, order: ['sahaba', 'ashara', 'ummahat', 'sahabiyat', 'sahabasuwar', 'aimma', 'salaf', 'alam', 'figures'] },
    { id: 'sunnah', icon: 'history_edu', name: { en: 'Hadith & Sunnah', ar: 'الحديث والسنة', fr: 'Hadith et Sunna' }, order: ['hadith', 'mawdu', 'mustalah', 'ikhtilaf', 'bida', 'arbain', 'wasaya', 'fawaid'] },
    { id: 'purity', icon: 'clean_hands', name: { en: 'Purity', ar: 'الطهارة', fr: 'La purification' }, order: ['tahara', 'wudu', 'tayammum', 'hayd', 'haydlog', 'fitra'] },
    { id: 'prayer', icon: 'mosque', name: { en: 'The prayer', ar: 'الصلاة', fr: 'La prière' }, order: ['salat', 'arkansalat', 'ibrahimiya', 'masjid', 'adabmasjid'] },
    { id: 'five', icon: 'event_repeat', name: { en: 'The five prayers', ar: 'الصلوات الخمس', fr: 'Les cinq prières' }, order: ['salawat', 'fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] },
    { id: 'friday', icon: 'event', name: { en: 'The Friday prayer', ar: 'صلاة الجمعة', fr: 'La prière du vendredi' }, order: ['jumua', 'kahf', 'saa'] },
    { id: 'prayerfix', icon: 'verified', name: { en: 'Perfecting the prayer', ar: 'إتقان الصلاة', fr: 'Parfaire la prière' }, order: ['khushu', 'tumanina', 'sujud', 'akhta', 'sahw', 'sutra', 'jamaa'] },
    { id: 'nawafil', icon: 'nights_stay', name: { en: 'Voluntary & special prayers', ar: 'النوافل والصلوات الخاصة', fr: 'Prières surérogatoires et particulières' }, order: ['rawatib', 'witr', 'qiyam', 'tahajjud', 'duha', 'tahiyya', 'wuduprayer', 'istikhara', 'tawba', 'qunoot', 'safar', 'rakib', 'kusuf'] },
    { id: 'zakat', icon: 'payments', name: { en: 'Zakat & charity', ar: 'الزكاة والصدقة', fr: 'Zakat et aumône' }, order: ['zakat', 'hawl', 'sadaqa', 'sadaqalog', 'jariya'] },
    { id: 'fasting', icon: 'nightlight', name: { en: 'Fasting', ar: 'الصيام', fr: 'Le jeûne' }, order: ['sawm', 'ramadan', 'ramadanready', 'suhur', 'qadr', 'awakhir', 'siyam', 'siyamtrack'] },
    { id: 'months', icon: 'calendar_view_month', name: { en: 'The months of the year', ar: 'شهور السنة', fr: 'Les mois de l’année' }, order: ['timeline', 'muharram', 'ashura', 'shahrsafar', 'rabi1', 'rabi2', 'jumada1', 'jumada2', 'rajab', 'shaban', 'shahrramadan', 'shawwal', 'dhulqada', 'shahrhijja'] },
    { id: 'hajj', icon: 'landscape', name: { en: 'Hajj & Umrah', ar: 'الحج والعمرة', fr: 'Hajj et ʿOmra' }, order: ['hajj', 'umrah', 'hajjmara', 'rounds', 'hajjcheck', 'dhulhijja'] },
    { id: 'eid', icon: 'celebration', name: { en: 'The two Eids', ar: 'العيدان', fr: 'Les deux Aïds' }, order: ['fitr', 'zakatfitr', 'adha', 'udhiya', 'eidprayer', 'eid'] },
    { id: 'faith', icon: 'favorite', name: { en: 'Faith & the heart', ar: 'الإيمان والقلب', fr: 'La foi et le cœur' }, order: ['ikhlas', 'tawakkul', 'raja', 'shukr', 'rida', 'tawbah', 'haya', 'tawadu', 'zuhd', 'tazkiya', 'hidaya', 'qalbiyya', 'qulubamal', 'qulub', 'nasiha'] },
    { id: 'hardship', icon: 'healing', name: { en: 'Hard times', ar: 'الشدائد والهموم', fr: 'Les épreuves et les soucis' }, order: ['feelings', 'ibtila', 'sabr', 'huzn', 'heavy', 'idman', 'rizq', 'anger', 'waswas', 'hasad'] },
    { id: 'character', icon: 'self_improvement', name: { en: 'Character & conduct', ar: 'الأخلاق والسلوك', fr: 'Caractère et conduite' }, order: ['akhlaq', 'suhba', 'islah', 'lisan', 'amana', 'tanammur', 'majmuat', 'basar', 'majlis', 'tariq', 'atas', 'diyafa', 'libas', 'adorn', 'hatif', 'screens', 'khawatir', 'ghayrmuslim', 'rifq', 'bia'] },
    { id: 'sins', icon: 'block', name: { en: 'Sins & the forbidden', ar: 'الذنوب والمحرّمات', fr: 'Péchés et interdits' }, order: ['kabair', 'saghair', 'muharramat', 'zulm', 'zina', 'khamr', 'sihr'] },
    { id: 'home', icon: 'cottage', name: { en: 'Family & home', ar: 'الأسرة والبيت', fr: 'Famille et foyer' }, order: ['khitba', 'nikah', 'walima', 'zawjayn', 'saliha', 'inlaws', 'jima', 'haml', 'intizar', 'siqt', 'newborn', 'radaa', 'babynames', 'awlad', 'labusalli', 'masruf', 'khushuna', 'bulugh', 'yatim', 'walidayn', 'kibar', 'silat', 'silalog', 'jar', 'talaq', 'hadana', 'women', 'hijab', 'hijabguide'] },
    { id: 'life', icon: 'balance', name: { en: 'Daily life & rulings', ar: 'الحياة والأحكام', fr: 'Vie quotidienne et règles' }, order: ['halal', 'taam', 'amal', 'work', 'amalmara', 'sidq', 'riba', 'buyu', 'maliyya', 'qard', 'ayman', 'wasiyya', 'safaradab', 'marid', 'ajz', 'badan', 'iyada', 'tibb', 'lostfound', 'ruya'] },
    { id: 'hereafter', icon: 'hourglass_empty', name: { en: 'Death & the Hereafter', ar: 'الموت والآخرة', fr: 'La mort et l’au-delà' }, order: ['death', 'janaza', 'taziya', 'qabr', 'ziyara', 'ashrat', 'nuzul', 'qiyama', 'janna', 'malaika', 'jinn'] },
    { id: 'arabic', icon: 'school', name: { en: 'Learn & test yourself', ar: 'تعلّم واختبر نفسك', fr: 'Apprendre et se tester' }, order: ['arabic', 'kalimat', 'terms', 'phrases', 'talab', 'quiz'] },
    { id: 'newcomers', icon: 'waving_hand', name: { en: 'New to Islam', ar: 'التعريف بالإسلام', fr: 'Découvrir l’islam' }, order: ['discover', 'shahada', 'arkan', 'iman', 'durus', 'newmuslim', 'ahlmuslim', 'path', 'firstweek'] },
    { id: 'family', icon: 'family_restroom', name: { en: 'Kids', ar: 'الأطفال', fr: 'Enfants' }, order: ['salatkids', 'wudukids', 'starweek', 'kidscards', 'sirakids', 'qisaskids', 'huruf', 'memory', 'arqam', 'wildaniyya', 'kids'] }
];

export const APPS = [
    {
        id: 'today', path: '/ayat-al-yawm-wa-hadithuh/', icon: 'wb_sunny', color: '#945233', group: 'daily',
        name: { en: 'Ayah & hadith of the day', ar: 'آية اليوم وحديثه', fr: 'Verset et hadith du jour' },
        desc: {
            en: 'A verse, a hadith and a Name of Allah for every day: hear the verse, read its tafsir, go back to the days before; and the texts of the day: Friday, the white days, Ramadan…',
            ar: 'آية وحديث واسم من أسماء الله لكل يوم: استمع إلى الآية واقرأ تفسيرها وارجع إلى الأيام السابقة؛ ونصوص المناسبة: الجمعة والأيام البيض ورمضان…',
            fr: 'Un verset, un hadith et un Nom d’Allah chaque jour : écoutez le verset, lisez son tafsir, revenez aux jours passés ; et les textes du jour : vendredi, jours blancs, Ramadan…'
        }
    },
    {
        id: 'suggest', path: '/muqtarahat/', icon: 'event_note', color: '#a06340', group: 'daily',
        name: { en: 'Suggestions', ar: 'مقترحات', fr: 'Suggestions' },
        desc: {
            en: 'What fits this Hijri month and this day: its occasions with their sources, and the apps for them. Swipe to the next or previous month or day.',
            ar: 'ما يناسب هذا الشهر الهجري وهذا اليوم: مناسباته بأدلتها، والتطبيقات المناسبة لها. اسحب للشهر أو اليوم التالي والسابق.',
            fr: 'Ce qui convient à ce mois hégirien et à ce jour : ses occasions avec leurs sources, et les applications pour elles. Glisse vers le mois ou le jour suivant ou précédent.'
        }
    },
    {
        id: 'reminders', path: '/at-tadhkirat/', icon: 'notifications_active', color: '#814e2c', group: 'daily',
        name: { en: 'Reminders', ar: 'التذكيرات', fr: 'Rappels' },
        desc: {
            en: 'The five prayers on time — men at the mosque, women at home — remembrance, charity, the Quran, with their proofs.',
            ar: 'الصلوات الخمس في وقتها (الرجال في المسجد والنساء في البيوت)، والذكر والصدقة والقرآن، مع أدلتها.',
            fr: 'Les cinq prières à l’heure — les hommes à la mosquée, les femmes à la maison — le rappel, l’aumône, le Coran, avec leurs preuves.'
        }
    },
    {
        id: 'wakeup', path: '/adab-al-istiqaz/', icon: 'alarm', color: '#a76d39', group: 'daily',
        name: { en: 'Waking up', ar: 'آداب الاستيقاظ', fr: 'Au réveil' },
        desc: {
            en: 'The first words on waking, untying the three knots of Shaytan, the siwak, waking in the night, dreams, and Fajr.',
            ar: 'أول ما يقال عند الاستيقاظ، وحلّ عقد الشيطان الثلاث، والسواك، والتعارّ من الليل، والرؤى، وصلاة الفجر.',
            fr: 'Les premiers mots au réveil, défaire les trois nœuds de Satan, le siwak, le réveil dans la nuit, les rêves, et le Fajr.'
        }
    },
    {
        id: 'sunan', path: '/sunan-at-taam-wan-nawm/', icon: 'bedtime', color: '#7c5831', group: 'daily',
        name: { en: 'Sleep and the night', ar: 'سنن النوم والليل', fr: 'Le sommeil et la nuit' },
        desc: {
            en: 'The Sunnah of sleeping early, and rising in the night to pray and call on Allah.',
            ar: 'سنة النوم المبكر، والقيام في الليل للصلاة والدعاء.',
            fr: 'La Sunna : dormir tôt, et se lever la nuit pour prier et invoquer Allah.'
        }
    },
    {
        id: 'sleep', path: '/rafiq-an-nawm/', icon: 'hotel', color: '#946833', group: 'daily',
        name: { en: 'Bedtime companion', ar: 'رفيق النوم', fr: 'Compagnon du coucher' },
        desc: {
            en: 'The Prophetic bedtime checklist, the adhkar and surahs of the night, the tasbih of Fatima, Tahajjud and Fajr times with alarms, and a sleep log.',
            ar: 'سنن النوم في قائمة، وأذكار الليل وسوره، وتسبيح فاطمة، ووقت التهجد والفجر مع منبّه، وسجلّ النوم.',
            fr: 'Les sunnas du coucher en liste, les invocations et sourates du soir, le tasbih de Fatima, l’heure du Tahajjud et du Fajr avec alarme, et un journal du sommeil.'
        }
    },
    {
        id: 'hijriage', path: '/al-umr-bil-hijri/', icon: 'event_note', color: '#3f6f6a', group: 'tools',
        name: { en: 'Hijri age', ar: 'العمر بالهجري', fr: 'Âge hégirien' },
        keywords: 'hijri age calculator lunar age birthday converter how old islamic age العمر بالهجري حاسبة العمر الهجري تاريخ الميلاد âge hégirien calculateur',
        desc: {
            en: 'Your age in Hijri years, months and days from your birth date, your Hijri birthday, and the milestones of 15 and 40 Hijri years.',
            ar: 'عمرك بالسنين والأشهر والأيام الهجرية من تاريخ ميلادك، وذكرى ميلادك الهجرية، وبلوغ ١٥ و٤٠ سنة هجرية.',
            fr: 'Ton âge en années, mois et jours hégiriens à partir de ta date de naissance, ton anniversaire hégirien, et les étapes de 15 et 40 années hégiriennes.'
        }
    },
    {
        id: 'prayer', path: '/mawaqit-as-salat/', icon: 'schedule', color: '#455868', group: 'tools',
        name: { en: 'Prayer times', ar: 'مواقيت الصلاة', fr: 'Horaires de prière' },
        keywords: 'prayer times salah namaz adhan athan today fajr dhuhr asr maghrib isha مواقيت أذان horaires prière adhan',
        desc: {
            en: 'Times for your location with a countdown to the next prayer.',
            ar: 'مواقيت مدينتك مع عدّ تنازلي للصلاة القادمة.',
            fr: 'Les horaires de votre ville et le compte à rebours.'
        }
    },
    {
        id: 'qibla', path: '/ittijah-al-qibla/', icon: 'explore', color: '#4a647d', group: 'tools',
        name: { en: 'Qibla', ar: 'اتجاه القبلة', fr: 'Qibla' },
        keywords: 'qibla direction compass kaaba makkah قبلة اتجاه بوصلة كعبة direction boussole kaaba',
        desc: {
            en: 'Find the direction of the Kaaba from where you are.',
            ar: 'اعرف اتجاه الكعبة من موقعك.',
            fr: 'Trouvez la direction de la Kaaba depuis votre position.'
        }
    },
    {
        id: 'calendar', path: '/at-taqwim-al-hijri/', icon: 'calendar_month', color: '#5a6f87', group: 'tools',
        name: { en: 'Hijri calendar', ar: 'التقويم الهجري', fr: 'Calendrier hégirien' },
        keywords: 'hijri islamic calendar date today months converter تقويم هجري تاريخ تحويل calendrier hégirien date',
        desc: {
            en: 'Hijri dates, the white days, the key days of the year and a Hijri ↔ Gregorian converter.',
            ar: 'التاريخ الهجري والأيام البيض ومواسم العام، ومحوّل التاريخ بين الهجري والميلادي.',
            fr: "Dates hégiriennes, jours blancs, grandes dates de l'année et convertisseur hégirien ↔ grégorien."
        }
    },
    {
        id: 'tasbih', path: '/al-misbaha/', icon: 'adjust', color: '#40546d', group: 'tools',
        name: { en: 'Tasbih', ar: 'المسبحة', fr: 'Tasbih' },
        keywords: 'tasbih tasbeeh counter dhikr beads misbaha subhanallah مسبحة عداد تسبيح ذكر chapelet compteur',
        desc: {
            en: 'A calm digital counter for dhikr with targets and daily totals.',
            ar: 'مسبحة إلكترونية هادئة مع أهداف وإحصاء يومي.',
            fr: 'Un compteur de dhikr apaisant avec objectifs et total du jour.'
        }
    },
    {
        id: 'salli', path: '/salli-ala-an-nabi/', icon: 'favorite', color: '#506077', group: 'tools',
        name: { en: 'Salli ʿala an-Nabi ﷺ', ar: 'صلِّ على النبي ﷺ', fr: 'Prie sur le Prophète ﷺ' },
        desc: {
            en: 'Count your prayers on the Prophet ﷺ: four forms, a daily goal, the week and its virtue.',
            ar: 'عدّاد الصلاة على النبي ﷺ: أربع صيغ، وهدف يومي، والأسبوع، وفضلها ومواطنها.',
            fr: 'Comptez vos prières sur le Prophète ﷺ : quatre formules, un objectif du jour, la semaine et son mérite.'
        }
    },
    {
        id: 'anger', path: '/tahdiat-al-ghadab/', icon: 'air', color: '#4e5a79', group: 'hardship',
        name: { en: 'Calm your anger', ar: 'تهدئة الغضب', fr: 'Calmer sa colère' },
        desc: {
            en: 'An emergency calming flow from the Sunnah, breathing with dhikr, a mood and anger journal, and lessons from the Quran and Sunnah.',
            ar: 'خطوات عاجلة من السنة لتهدئة الغضب، وتنفّس مع الذكر، وسجلّ للمزاج والغضب، ودروس من القرآن والسنة.',
            fr: 'Un parcours d’urgence tiré de la Sunna, une respiration avec dhikr, un journal de l’humeur et de la colère, et des leçons du Coran et de la Sunna.'
        }
    },
    {
        id: 'qada', path: '/hasibat-qada-as-salawat/', icon: 'restore', color: '#53698d', group: 'tools',
        name: { en: 'Missed prayers calculator', ar: 'حاسبة قضاء الصلوات', fr: 'Calculateur des prières manquées' },
        keywords: 'missed prayers make up qada calculator قضاء الصلوات الفائتة rattraper prières manquées',
        desc: {
            en: 'Estimate the prayers you missed since puberty and how long making them up will take.',
            ar: 'قدّر الصلوات الفائتة منذ البلوغ، والمدة اللازمة لقضائها.',
            fr: 'Estimez les prières manquées depuis la puberté et le temps pour les rattraper.'
        }
    },
    {
        id: 'fidya', path: '/hasibat-al-fidya/', icon: 'rice_bowl', color: '#455168', group: 'tools',
        name: { en: 'Fidya calculator', ar: 'حاسبة الفدية', fr: 'Calculateur de fidya' },
        desc: {
            en: 'Missed fasts: make-up days, fidya or kaffara by your reason, with the views of the schools.',
            ar: 'الأيام الفائتة من رمضان: القضاء أو الفدية أو الكفارة بحسب السبب، مع أقوال المذاهب.',
            fr: 'Jeûnes manqués : rattrapage, fidya ou kaffara selon la raison, avec les avis des écoles.'
        }
    },
    {
        id: 'inheritance', path: '/al-mawarith/', icon: 'account_tree', color: '#5a6687', group: 'tools',
        name: { en: 'Inheritance', ar: 'المواريث', fr: 'L’héritage' },
        keywords: 'inheritance calculator heirs shares mirath faraid estate إرث ميراث فرائض ورثة حاسبة héritage calculateur héritiers',
        desc: {
            en: 'Divide an estate by the Quranic shares, with the reason for each, and a guide: who inherits, how much and why.',
            ar: 'قسمة التركة على الفرائض مع سبب كل نصيب، ودليل: من يرث، وكم، ولماذا.',
            fr: 'Partager une succession selon les parts du Coran, avec la raison de chacune, et un guide : qui hérite, combien et pourquoi.'
        }
    },
    {
        id: 'adabmushaf', path: '/adab-al-mushaf/', icon: 'bookmark', color: '#6b4e2e', group: 'read',
        name: { en: 'Etiquette of the mushaf', ar: 'آداب المصحف', fr: 'Les égards dus au mushaf' },
        keywords: 'mushaf quran touching wudu menses period phone recite etiquette old burn مصحف مس وضوء حائض جنب آداب التلاوة mushaf toucher ablutions règles',
        desc: {
            en: 'Touching it with wudu, reciting in janaba or during menses, the phone, the manners of recitation, and what to do with an old mushaf.',
            ar: 'مسّه بوضوء، والقراءة للجنب والحائض، والهاتف، وآداب التلاوة، وما يُفعل بالمصحف القديم.',
            fr: 'Le toucher avec les ablutions, réciter en janaba ou pendant les règles, le téléphone, les bonnes manières de la récitation, et que faire d’un vieux mushaf.'
        }
    },
    {
        id: 'quran', path: '/al-quran-al-karim/', icon: 'menu_book', color: '#316d7c', group: 'read',
        name: { en: 'Quran', ar: 'القرآن الكريم', fr: 'Coran' },
        keywords: 'quran read surah ayah mushaf text translation قرآن سورة آية قراءة ترجمة coran lire sourate traduction',
        desc: {
            en: 'Read by surah with translations, recitation and a reel mode.',
            ar: 'اقرأ السور مع الترجمات والتلاوة وعرض الآيات المتتابع.',
            fr: 'Lisez par sourate avec traductions, récitation et mode défilement.'
        }
    },
    {
        id: 'mushaf', path: '/al-mushaf-ash-sharif/', icon: 'chrome_reader_mode', color: '#337a94', group: 'read',
        name: { en: 'Quran as a book', ar: 'المصحف الشريف', fr: 'Le Coran en livre' },
        desc: {
            en: 'Two facing pages of the Madani mushaf, turned like a book, with the surahs and juz to jump to.',
            ar: 'صفحتان متقابلتان من مصحف المدينة، تقلّبهما كالكتاب، مع فهرس السور والأجزاء.',
            fr: 'Deux pages en vis-à-vis du mushaf de Médine, tournées comme un livre, avec les sourates et les juz.'
        }
    },
    {
        id: 'juzamma', path: '/al-ajza-ath-thalatha/', icon: 'auto_stories', color: '#4080a0', group: 'read',
        name: { en: 'The last three juz', ar: 'الأجزاء الثلاثة الأخيرة', fr: 'Les trois derniers juz' },
        desc: {
            en: 'Juz ʿAmma, Tabārak and Qad Samiʿa: read the short surahs, listen verse by verse and tick the ones you have memorised.',
            ar: 'جزء عمّ وتبارك وقد سمع: اقرأ السور واستمع إليها آيةً آية، وعلّم على ما حفظت.',
            fr: 'Juz ʿAmma, Tabārak et Qad Samiʿa : lisez les sourates, écoutez-les verset par verset et cochez celles que vous savez.'
        }
    },
    {
        id: 'tabarak', path: '/juz-tabarak/', icon: 'book_2', color: '#397d99', group: 'read', merged: 'juzamma', tab: true,
        name: { en: 'Juz Tabārak', ar: 'جزء تبارك', fr: 'Juz Tabārak' },
        desc: {
            en: 'The 11 surahs from al-Mulk to al-Mursalat: read, listen verse by verse and tick the ones you have memorised.',
            ar: 'السور من الملك إلى المرسلات: اقرأ واستمع آيةً آية، وعلّم على ما حفظت.',
            fr: 'Les 11 sourates d’al-Mulk à al-Mursalat : lisez, écoutez verset par verset et cochez celles que vous savez.'
        }
    },
    {
        id: 'qadsamia', path: '/juz-qad-samia/', icon: 'book_4', color: '#33678a', group: 'read', merged: 'juzamma', tab: true,
        name: { en: 'Juz Qad Samiʿa', ar: 'جزء قد سمع', fr: 'Juz Qad Samiʿa' },
        desc: {
            en: 'The 9 Medinan surahs from al-Mujadila to at-Tahrim: read, listen verse by verse and tick the ones you have memorised.',
            ar: 'السور المدنية من المجادلة إلى التحريم: اقرأ واستمع آيةً آية، وعلّم على ما حفظت.',
            fr: 'Les 9 sourates médinoises d’al-Mujadila à at-Tahrim : lisez, écoutez verset par verset et cochez celles que vous savez.'
        }
    },
    {
        id: 'qsearch', path: '/al-bahth-fil-quran/', icon: 'manage_search', color: '#315e7d', group: 'search',
        name: { en: 'Quran search', ar: 'البحث في القرآن', fr: 'Recherche dans le Coran' },
        desc: {
            en: 'Find a word or a phrase in the Quran, in Arabic, English or French.',
            ar: 'ابحث عن كلمة أو عبارة في القرآن الكريم، بالعربية أو الإنجليزية أو الفرنسية.',
            fr: 'Trouvez un mot ou une expression dans le Coran, en arabe, anglais ou français.'
        }
    },
    {
        id: 'newsearch', path: '/al-bahth-al-mutaqaddim/', icon: 'troubleshoot', color: '#326595', group: 'search', linked: 'qsearch',
        name: { en: 'Advanced Quran search', ar: 'البحث المتقدم في القرآن', fr: 'Recherche avancée dans le Coran' },
        desc: {
            en: 'By part of a word, whole word or root; all the words or any; between two verses. With the forms of each root and the count by surah.',
            ar: 'بجزء من الكلمة أو بالكلمة مستقلة أو بالجذر؛ كل الكلمات أو أيّها؛ بين آيتين. مع صيغ كل جذر وعددها في كل سورة.',
            fr: 'Par partie de mot, mot entier ou racine ; tous les mots ou l’un d’eux ; entre deux versets. Avec les formes de chaque racine et le compte par sourate.'
        }
    },
    {
        id: 'mujam', path: '/al-mujam-al-mufahras/', icon: 'sort_by_alpha', color: '#2b4882', group: 'search',
        name: { en: 'Index of the Quran’s words', ar: 'المعجم المفهرس لألفاظ القرآن', fr: 'Index des mots du Coran' },
        desc: {
            en: 'Every word under its root, as in ʿAbd al-Baqi’s al-Muʿjam al-Mufahras: roots by letter, verbs then nouns, and every verse where each occurs.',
            ar: 'كل كلمة تحت جذرها، على طريقة المعجم المفهرس لمحمد فؤاد عبد الباقي: الجذور على الحروف، الأفعال ثم الأسماء، ومع كل صيغة آياتها.',
            fr: 'Chaque mot sous sa racine, comme dans al-Muʿjam al-Mufahras de ʿAbd al-Baqi : racines par lettre, verbes puis noms, et tous les versets de chacun.'
        }
    },
    {
        id: 'ayat', path: '/ayat-hasab-al-mawdu/', icon: 'format_quote', color: '#3f69a2', group: 'search',
        name: { en: 'Verses by topic', ar: 'آيات حسب الموضوع', fr: 'Versets par thème' },
        desc: {
            en: 'Verses of the Quran for what you carry: anxiety, grief, hope, parents, marriage, wealth and 19 more topics.',
            ar: 'آيات من القرآن لما تحمله: القلق والحزن والرجاء والوالدين والزواج والمال وتسعة عشر موضوعاً آخر.',
            fr: 'Des versets du Coran pour ce que vous portez : anxiété, chagrin, espoir, parents, mariage, richesse et 19 autres thèmes.'
        }
    },
    {
        id: 'recitations', path: '/maktabat-at-tilawat/', icon: 'library_music', color: '#2f7c7f', group: 'listen',
        name: { en: 'Recitations', ar: 'مكتبة التلاوات', fr: 'Récitations' },
        keywords: 'quran audio listen mp3 reciter recitation download تلاوة قارئ استماع صوت coran audio écouter récitateur',
        desc: {
            en: 'Whole surahs by 243 reciters, in the different riwayat, played one after another.',
            ar: 'سور كاملة بأصوات ٢٤٣ قارئاً وبروايات مختلفة، تُتلى سورةً بعد سورة.',
            fr: 'Des sourates entières par 243 récitateurs, selon les lectures, jouées à la suite.'
        }
    },
    {
        id: 'radio', path: '/idhaat-al-quran/', icon: 'radio', color: '#308697', group: 'listen',
        name: { en: 'Quran radio', ar: 'إذاعات القرآن', fr: 'Radios du Coran' },
        keywords: 'quran radio live stream audio listen إذاعة بث مباشر استماع radio coran direct',
        desc: {
            en: 'Over 170 live stations: well-known reciters, riwayat, translations and the Eid takbirat.',
            ar: 'أكثر من ١٧٠ إذاعة مباشرة: مشاهير القرّاء والروايات وترجمات المعاني وتكبيرات العيد.',
            fr: 'Plus de 170 radios en direct : récitateurs connus, lectures, traductions et takbirs de l’Aïd.'
        }
    },
    {
        id: 'muqri', path: '/al-muqri/', icon: 'record_voice_over', color: '#3d85a4', group: 'listen',
        name: { en: 'Muqri', ar: 'المقرئ', fr: 'Muqri' },
        keywords: 'reciter teacher listen repeat recitation audio مقرئ تلقين تكرار récitateur répéter',
        desc: {
            en: 'Listen and repeat one verse at a time, with your own repeats and a pause to recite it back.',
            ar: 'استمع وردّد آيةً آية، بعدد التكرار الذي تختاره ومهلة لتقرأها بعد القارئ.',
            fr: 'Écoutez et répétez verset par verset, avec vos répétitions et une pause pour le réciter.'
        }
    },
    {
        id: 'fatiha', path: '/tafsir-al-fatiha/', icon: 'auto_stories', color: '#2e6e8e', group: 'understand',
        name: { en: 'Al-Fatiha explained', ar: 'تفسير الفاتحة', fr: 'Al-Fatiha expliquée' },
        keywords: 'fatiha fatihah opening surah tafsir meaning explained ummul kitab الفاتحة تفسير أم الكتاب السبع المثاني fatiha ouverture explication',
        desc: {
            en: 'The greatest surah, verse by verse: its names, the prayer divided between Allah and His servant, the covenant of iyyāka naʿbudu, and the request for guidance.',
            ar: 'أعظم سورة آيةً آية: أسماؤها، وقسمة الصلاة بين الله وعبده، وعهد «إياك نعبد»، وسؤال الهداية.',
            fr: 'La plus grande sourate, verset par verset : ses noms, la prière partagée entre Allah et Son serviteur, le pacte de iyyâka naʿboudou, et la demande de guidée.'
        }
    },
    {
        id: 'tafsir', path: '/at-tafsir/', icon: 'import_contacts', color: '#374876', group: 'understand',
        name: { en: 'Tafsir', ar: 'التفسير', fr: 'Tafsir' },
        desc: {
            en: 'The classical tafsirs in Arabic — al-Tabari, al-Baghawi, al-Qurtubi, al-Jalalayn — verse by verse.',
            ar: 'كتب التفسير: الطبري والبغوي والقرطبي والجلالين، آيةً آية.',
            fr: 'Les tafsirs classiques en arabe — at-Tabari, al-Baghawi, al-Qurtubi, al-Jalalayn — verset par verset.'
        }
    },
    {
        id: 'zahrawayn', path: '/tafsir-az-zahrawayn/', icon: 'filter_3', color: '#485599', group: 'understand',
        name: { en: 'Tafsir of the two radiant ones', ar: 'تفسير الزهراوين', fr: 'Tafsir des deux radieuses' },
        desc: {
            en: 'Al-Fatiha, al-Baqara and Al ʿImran: their names, virtues and aims, benefits juz by juz, and all 3,984 of the book, by verse.',
            ar: 'الفاتحة والبقرة وآل عمران: أسماؤها وفضلها ومقاصدها، وفوائدها جزءاً جزءاً، وكل فوائد الكتاب (٣٩٨٤) بالآية.',
            fr: 'Al-Fatiha, al-Baqara et Al ʿImran : leurs noms, vertus et buts, des bienfaits juz par juz, et les 3 984 du livre, par verset.'
        }
    },
    {
        id: 'ibnkathir', path: '/fawaid-ibn-kathir/', icon: 'local_library', color: '#3a4c8d', group: 'understand',
        name: { en: 'Ibn Kathir insights', ar: 'فوائد من تفسير ابن كثير', fr: 'Perles du tafsir d’Ibn Kathir' },
        desc: {
            en: 'Selected insights from the tafsir of Ibn Kathir on verses of the Quran (in Arabic).',
            ar: 'مقتطفات الفوائد من تفسير ابن كثير على آيات من القرآن الكريم.',
            fr: 'Des extraits choisis du tafsir d’Ibn Kathir sur des versets du Coran (en arabe).'
        }
    },
    {
        id: 'encyclopedia', path: '/mawsuat-at-tafsir/', icon: 'library_books', color: '#323a7b', group: 'understand',
        name: { en: 'Quran encyclopedia', ar: 'موسوعة التفسير الموضوعي', fr: 'Encyclopédie du Coran' },
        desc: {
            en: 'Guide to the 349 papers of the Encyclopedia of Thematic Tafsir: by volume, topic or verse.',
            ar: 'دليل أبحاث موسوعة التفسير الموضوعي للقرآن الكريم: بالمجلد أو الموضوع أو الآية.',
            fr: 'Guide des 349 études de l’Encyclopédie du tafsir thématique : par volume, thème ou verset.'
        }
    },
    {
        id: 'goals', path: '/ahdaf-as-suwar/', icon: 'flag', color: '#404387', group: 'understand',
        name: { en: 'Surah goals', ar: 'أهداف السور', fr: 'Objectifs des sourates' },
        desc: {
            en: 'The main goal of each surah and how its stories serve it (in Arabic).',
            ar: 'الهدف الرئيسي لكل سورة وكيف تخدمه آياتها وقصصها.',
            fr: 'Le but de chaque sourate et comment ses récits le servent (en arabe).'
        }
    },
    {
        id: 'fadail', path: '/fadail-as-suwar/', icon: 'verified', color: '#7a5a2e', group: 'discover',
        name: { en: 'Virtues of surahs and verses', ar: 'فضائل السور والآيات', fr: 'Les mérites des sourates et versets' },
        keywords: 'virtues surah fadail kahf mulk baqara ikhlas yasin waqia ayat kursi reward فضائل فضل سورة الكهف الملك يس الواقعة mérites sourate',
        desc: {
            en: 'What is authentic about al-Kahf, al-Mulk, al-Baqara, al-Ikhlas and Ayat al-Kursi, and well-known virtues that are not, like Yasin and al-Waqiʿa.',
            ar: 'ما ثبت في فضل الكهف والملك والبقرة والإخلاص وآية الكرسي، وما اشتهر ولا يصح كفضل يس والواقعة.',
            fr: 'Ce qui est authentique sur al-Kahf, al-Moulk, al-Baqara, al-Ikhlas et le verset du Trône, et des mérites célèbres qui ne le sont pas, comme Yasin et al-Waqiʿa.'
        }
    },
    {
        id: 'tartib', path: '/tartib-al-quran/', icon: 'format_list_numbered', color: '#433e89', group: 'discover',
        name: { en: 'Order of the surahs', ar: 'أسرار ترتيب القرآن', fr: 'L’ordre des sourates' },
        desc: {
            en: 'Why each surah follows the one before it, and how they connect (in Arabic).',
            ar: 'لماذا جاءت كل سورة بعد التي قبلها، ووجوه المناسبة بين السور.',
            fr: 'Pourquoi chaque sourate suit la précédente et ce qui les relie (en arabe).'
        }
    },
    {
        id: 'dayn', path: '/atwal-aya-fil-quran/', icon: 'receipt_long', color: '#543e89', group: 'discover',
        name: { en: 'The longest verse', ar: 'أطول آية في القرآن', fr: 'Le plus long verset' },
        desc: {
            en: 'Ayat al-Dayn (2:282), the verse of debt: write it down, witnesses, fairness and trust.',
            ar: 'آية الدَّين (البقرة: ٢٨٢): الكتابة والإشهاد والعدل والأمانة.',
            fr: 'Ayat al-Dayn (2:282), le verset de la dette : l’écrire, les témoins, l’équité et la confiance.'
        }
    },
    {
        id: 'khatma', path: '/mukhattat-al-khatma/', icon: 'event_available', color: '#367841', group: 'habits',
        name: { en: 'Khatma planner', ar: 'مخطط الختمة', fr: 'Planificateur de khatma' },
        desc: {
            en: 'Finish the Quran by a date you choose: a daily portion in pages, juz or hizb that adjusts when you fall behind.',
            ar: 'اختم القرآن في الموعد الذي تختاره: وِرد يومي بالصفحات أو الأجزاء أو الأحزاب يتكيّف إن تأخرت.',
            fr: 'Terminez le Coran à la date choisie : une portion quotidienne en pages, juz ou hizb qui s’ajuste si vous prenez du retard.'
        }
    },
    {
        id: 'hifz', path: '/al-mushaf-al-muhaffiz/', icon: 'psychology', color: '#469b5b', group: 'habits',
        name: { en: 'Memorise', ar: 'المصحف المحفّظ', fr: 'Mémoriser' },
        desc: {
            en: 'Memorise page by page: words are hidden, slide your finger to reveal them.',
            ar: 'احفظ صفحة صفحة: الكلمات مخفية، مرّر إصبعك لتظهر وتتحقق من حفظك.',
            fr: 'Mémorisez page par page : les mots sont masqués, glissez le doigt pour les révéler.'
        }
    },
    {
        id: 'tracker', path: '/mutabaat-al-ibadat/', icon: 'task_alt', color: '#367852', group: 'habits',
        name: { en: 'Worship tracker', ar: 'متابعة العبادات', fr: 'Suivi des adorations' },
        desc: {
            en: 'A daily checklist: the five prayers, the twelve Sunnah rakʿas and the voluntary prayers, Quran, adhkar and good deeds, with your week in numbers. Kept on your device.',
            ar: 'قائمة يومية: الصلوات الخمس والسنن الرواتب والنوافل والقرآن والأذكار والأعمال الصالحة، مع حصيلة أسبوعك، تبقى على جهازك.',
            fr: 'Une liste quotidienne : les cinq prières, les douze rakʿas sunna et les prières surérogatoires, le Coran, les adhkar et les bonnes actions, avec votre semaine en chiffres.'
        }
    },
    {
        id: 'arabic', path: '/taallum-qiraat-al-arabiyya/', icon: 'abc', color: '#40606d', group: 'arabic',
        name: { en: 'Learn to read Arabic', ar: 'تعلّم قراءة العربية', fr: 'Apprendre à lire l’arabe' },
        desc: {
            en: 'The 28 letters with their forms and a Quran word each, joining, the vowel marks, and a quiz.',
            ar: 'الحروف الثمانية والعشرون بصورها وكلمة قرآنية لكل حرف، والوصل، والحركات، واختبار.',
            fr: 'Les 28 lettres avec leurs formes et un mot du Coran chacune, la liaison, les voyelles, et un quiz.'
        }
    },
    {
        id: 'terms', path: '/al-mustalahat-al-islamiyya/', icon: 'dictionary', color: '#53768d', group: 'arabic',
        name: { en: 'Islamic terms', ar: 'المصطلحات الإسلامية', fr: 'Termes islamiques' },
        desc: {
            en: 'Over 170 words from A to Z — adhan, barakah, taqwa… — with their Arabic and meaning.',
            ar: 'أكثر من ١٧٠ مصطلحاً مرتّبة على الحروف، مع معناها.',
            fr: 'Plus de 170 mots de A à Z — adhan, baraka, taqwa… — avec leur arabe et leur sens.'
        }
    },
    {
        id: 'phrases', path: '/ibarat-islamiyya/', icon: 'chat', color: '#3b5972', group: 'arabic',
        name: { en: 'Islamic phrases', ar: 'عبارات إسلامية', fr: 'Expressions islamiques' },
        desc: {
            en: 'Thirty-one words Muslims say every day: what they mean, when to say them and how to reply.',
            ar: 'إحدى وثلاثون كلمة يقولها المسلم كل يوم: معناها، ومتى تقال، وكيف يُرد عليها.',
            fr: 'Trente et une expressions dites chaque jour : leur sens, quand les dire et comment répondre.'
        }
    },
    {
        id: 'tawhid', path: '/at-tawhid/', icon: 'looks_one', color: '#2f6b5b', group: 'know',
        name: { en: 'Tawhid and its opposite', ar: 'التوحيد', fr: 'Le tawhid et son contraire' },
        keywords: 'tawhid tawheed tauhid monotheism oneness shirk polytheism amulet talisman evil eye charm swearing aqida aqeedah creed belief توحيد شرك تميمة تمائم حلف عقيدة ربوبية ألوهية monothéisme associationnisme amulette croyance',
        desc: {
            en: 'Singling Allah out: His lordship, His worship, His names; major and minor shirk, and everyday forms like amulets and swearing by other than Allah.',
            ar: 'إفراد الله بالربوبية والألوهية والأسماء والصفات، والشرك الأكبر والأصغر، وصوره اليومية كالتمائم والحلف بغير الله.',
            fr: 'Vouer à Allah seul Sa seigneurie, Son adoration, Ses noms ; le shirk majeur et mineur, et ses formes quotidiennes comme les amulettes et jurer par autre qu’Allah.'
        }
    },
    {
        id: 'names', path: '/al-asma-al-husna/', icon: 'auto_awesome', color: '#7d5e31', group: 'know',
        name: { en: '99 Names', ar: 'الأسماء الحسنى', fr: 'Les 99 Noms' },
        keywords: '99 names of allah asma ul husna أسماء الله الحسنى noms d’allah',
        desc: {
            en: 'The beautiful names of Allah with meanings to memorise.',
            ar: 'أسماء الله الحسنى مع معانيها للحفظ والتدبر.',
            fr: "Les plus beaux noms d'Allah et leurs significations."
        }
    },
    {
        id: 'kursi', path: '/tafsir-ayat-al-kursi/', icon: 'shield', color: '#957332', group: 'know',
        name: { en: 'Ayat al-Kursi explained', ar: 'تفسير آية الكرسي', fr: 'Ayat al-Kursi expliqué' },
        desc: {
            en: 'The greatest verse of the Quran, phrase by phrase: who Allah is, its virtues and what it teaches.',
            ar: 'أعظم آية في القرآن جملةً جملة: من هو الله، وفضلها، وما تعلّمك إياه.',
            fr: 'Le plus grand verset du Coran, phrase par phrase : qui est Allah, ses mérites et ses leçons.'
        }
    },
    {
        id: 'signs', path: '/ayat-fil-kawn/', icon: 'travel_explore', color: '#a2853f', group: 'know',
        name: { en: 'Signs in the Quran', ar: 'آيات في الكون', fr: 'Signes dans le Coran' },
        desc: {
            en: 'Verses on the heavens, the earth, the seas and the human being, read with balance.',
            ar: 'آيات السماوات والأرض والبحار وخلق الإنسان، تُقرأ باعتدال.',
            fr: 'Les versets sur les cieux, la terre, les mers et l’être humain, lus avec mesure.'
        }
    },
    {
        id: 'hijra', path: '/al-hijra/', icon: 'route', color: '#5f7a3a', group: 'seerah',
        name: { en: 'The Hijra, step by step', ar: 'الهجرة النبوية', fr: 'L’Hégire, pas à pas' },
        keywords: 'hijra hijrah migration medina madina thawr cave suraqa quba 622 هجرة الهجرة غار ثور سراقة قباء المدينة hégire émigration',
        desc: {
            en: 'From the pledges of ʿAqaba to Medina: the plot, the cave of Thawr, Suraqa, Quba, the mosque and the brotherhood.',
            ar: 'من بيعتي العقبة إلى المدينة: المؤامرة، وغار ثور، وسراقة، وقباء، والمسجد والمؤاخاة.',
            fr: 'Des serments de ʿAqaba à Médine : le complot, la grotte de Thawr, Souraqa, Qouba, la mosquée et la fraternité.'
        }
    },
    {
        id: 'wadaa', path: '/khutbat-al-wada/', icon: 'campaign', color: '#7d5b3a', group: 'seerah',
        name: { en: 'The Farewell Sermon', ar: 'خطبة الوداع', fr: 'Le sermon d’adieu' },
        keywords: 'farewell sermon khutba hajj wada last arafa speech خطبة الوداع حجة الوداع عرفة sermon adieu',
        desc: {
            en: 'The Farewell Hajj, point by point: sacred blood and wealth, the ways of ignorance abolished, the rights of women, the Book of Allah, and “let those present tell those absent”.',
            ar: 'حجة الوداع وصيةً وصية: حرمة الدماء والأموال، وإبطال أمر الجاهلية، وحقوق النساء، وكتاب الله، و«ليبلّغ الشاهد الغائب».',
            fr: 'Le Hajj d’adieu, point par point : le sang et les biens sacrés, les usages de l’ignorance abolis, les droits des femmes, le Livre d’Allah, et « que les présents transmettent aux absents ».'
        }
    },
    {
        id: 'hubb', path: '/mahabbat-an-nabi/', icon: 'favorite_border', color: '#a0445a', group: 'seerah',
        name: { en: 'Love of the Prophet ﷺ', ar: 'محبة النبي ﷺ', fr: 'L’amour du Prophète ﷺ' },
        keywords: 'love prophet muhammad mahabba follow sunnah salawat محبة حب النبي الرسول اتباع amour prophète',
        desc: {
            en: 'Part of faith: why we love him, the signs of a true love — following him, the salawat, his family and Companions — and what love is not.',
            ar: 'من الإيمان: لماذا نحبه، وعلامات المحبة الصادقة من الاتباع والصلاة عليه ومحبة آله وأصحابه، وما ليس من المحبة.',
            fr: 'Une part de la foi : pourquoi nous l’aimons, les signes d’un amour vrai — le suivre, les salawat, sa famille et ses Compagnons — et ce que l’amour n’est pas.'
        }
    },
    {
        id: 'sira', path: '/as-sira-an-nabawiyya/', icon: 'history', color: '#7b4d32', group: 'seerah',
        name: { en: 'The Seerah', ar: 'السيرة النبوية', fr: 'La Sira' },
        desc: {
            en: 'The life of the Prophet ﷺ as a timeline: before the prophethood, the call in Mecca, Medina and the farewell, each event with its year and its verse or hadith.',
            ar: 'حياة النبي ﷺ على خطّ الزمن: قبل البعثة، والدعوة في مكة، والمدينة، والوداع، وكل حدث بسنته وآيته أو حديثه.',
            fr: 'La vie du Prophète ﷺ en frise : avant la prophétie, l’appel à La Mecque, Médine et l’adieu, chaque événement avec son année et son verset ou hadith.'
        }
    },
    {
        id: 'ahdath', path: '/tartib-ahdath-as-sira/', icon: 'date_range', color: '#935a34', group: 'seerah', linked: 'sira',
        name: { en: 'The Seerah year by year', ar: 'ترتيب أحداث السيرة', fr: 'La Sira année par année' },
        desc: {
            en: 'Every event in order, from the birth to the year 11, then the Prophet’s ﷺ expeditions, scribes, envoys, wives and children (in Arabic).',
            ar: 'أحداث السيرة مرتّبة من المولد إلى السنة الحادية عشرة، ثم سراياه وكتّابه ورسله وأزواجه وأولاده ﷺ.',
            fr: 'Chaque événement dans l’ordre, de la naissance à l’an 11, puis les expéditions, scribes, envoyés, épouses et enfants du Prophète ﷺ (en arabe).'
        }
    },
    {
        id: 'nasab', path: '/hifz-nasab-an-nabi/', icon: 'schema', color: '#9f6a41', group: 'seerah', linked: 'sira',
        name: { en: 'Memorise the lineage of the Prophet ﷺ', ar: 'حفظ نسب النبي ﷺ', fr: 'Mémoriser la lignée du Prophète ﷺ' },
        desc: {
            en: 'The agreed lineage of the Prophet Muhammad ﷺ up to ʿAdnan: a mind map in five groups of four, a sentence and links for each, and a quiz to put the names in order.',
            ar: 'احفظ نسب النبي محمد ﷺ المتفق عليه إلى عدنان: خريطة ذهنية في خمس مجموعات من أربعة أسماء، لكل منها جملة وروابط، واختبار لترتيب الأسماء.',
            fr: 'La lignée admise du Prophète Muhammad ﷺ jusqu’à ʿAdnan : une carte mentale en cinq groupes de quatre, une phrase et des liens pour chacun, et un quiz pour remettre les noms en ordre.'
        }
    },
    {
        id: 'figures', path: '/shakhsiyyat-min-al-quran-was-sunna/', icon: 'person_book', color: '#824f92', group: 'people',
        name: { en: 'People of the Quran and Sunnah', ar: 'شخصيات من القرآن والسنة', fr: 'Figures du Coran et de la Sunna' },
        desc: {
            en: 'Twelve lives: Muhammad ﷺ, Ibrahim, Musa, ʿIsa, Yusuf, Adam, Nuh, Yunus, Maryam, Khadija, ʿAʾisha and Fatima.',
            ar: 'اثنتا عشرة سيرة: محمد ﷺ وإبراهيم وموسى وعيسى ويوسف وآدم ونوح ويونس ومريم وخديجة وعائشة وفاطمة.',
            fr: 'Douze vies : Mouhammad ﷺ, Ibrahim, Moussa, ʿIssa, Youssouf, Adam, Nouh, Younous, Maryam, Khadija, ʿAïcha et Fatima.'
        }
    },
    {
        id: 'masajid', path: '/al-masajid-ath-thalatha/', icon: 'mosque', color: '#8f7f38', group: 'know',
        name: { en: 'The three mosques', ar: 'المساجد الثلاثة', fr: 'Les trois mosquées' },
        desc: {
            en: 'al-Masjid al-Haram and its landmarks, the Prophet’s Mosque ﷺ and Quba, and al-Aqsa: their virtue and their history.',
            ar: 'المسجد الحرام ومعالمه، والمسجد النبوي وقباء، والمسجد الأقصى: فضلها وتاريخها.',
            fr: 'al-Masjid al-Haram et ses repères, la Mosquée du Prophète ﷺ et Qouba, et al-Aqsa : leur mérite et leur histoire.'
        }
    },
    {
        id: 'khilafa', path: '/tarikh-al-khilafa/', icon: 'castle', color: '#a89938', group: 'know',
        name: { en: 'The caliphate in history', ar: 'تاريخ الخلافة', fr: 'Le califat dans l’histoire' },
        desc: {
            en: 'The Rightly Guided, the Umayyads, the Abbasids, Hattin and ʿAyn Jalut, the Ottomans: thirteen centuries and their lessons.',
            ar: 'الراشدون والأمويون والعباسيون، وحطين وعين جالوت، والعثمانيون: ثلاثة عشر قرنًا ودروسها.',
            fr: 'Les Bien-Guidés, les Omeyyades, les Abbassides, Hattin et ʿAyn Jalout, les Ottomans : treize siècles et leurs leçons.'
        }
    },
    {
        id: 'aimma', path: '/al-aimma-al-arbaa/', icon: 'school', color: '#7e4899', group: 'people',
        name: { en: 'The four imams', ar: 'الأئمة الأربعة', fr: 'Les quatre imams' },
        desc: {
            en: 'Abu Hanifa, Malik, al-Shafiʿi and Ahmad: one chain of teachers, how to live with their differences, and the great books of hadith and tafsir.',
            ar: 'أبو حنيفة ومالك والشافعي وأحمد: سلسلة شيوخ واحدة، وأدب الخلاف، وأمّهات كتب الحديث والتفسير.',
            fr: 'Abou Hanifa, Malik, ach-Chafiʿi et Ahmad : une seule chaîne de maîtres, vivre avec leurs divergences, et les grands livres de hadith et de tafsir.'
        }
    },
    {
        id: 'ikhtilaf', path: '/adab-al-ikhtilaf/', icon: 'balance', color: '#4f6b7d', group: 'sunnah',
        name: { en: 'When scholars differ', ar: 'أدب الاختلاف', fr: 'Quand les savants divergent' },
        keywords: 'ikhtilaf disagreement difference madhhab madhab schools fanaticism taqlid ijtihad اختلاف مذاهب تعصب تقليد اجتهاد divergence écoles madhhab',
        desc: {
            en: 'Why the scholars and the four schools differ, what the imams said, and how to follow without fanaticism or picking the easy views.',
            ar: 'لماذا يختلف العلماء والمذاهب الأربعة، وماذا قال الأئمة، وكيف تتبع دون تعصب ولا تتبع للرخص.',
            fr: 'Pourquoi les savants et les quatre écoles divergent, ce qu’ont dit les imams, et comment suivre sans fanatisme ni choisir les avis faciles.'
        }
    },
    {
        id: 'mustalah', path: '/mustalah-al-hadith/', icon: 'fact_check', color: '#5b5a8a', group: 'sunnah',
        name: { en: 'Hadith science basics', ar: 'مبادئ علم الحديث', fr: 'Les bases de la science du hadith' },
        keywords: 'mustalah hadith science isnad chain sahih hasan daif grading bukhari muslim six books مصطلح الحديث إسناد سند متن صحيح حسن ضعيف الكتب الستة science hadith chaîne',
        desc: {
            en: 'The isnad and the text, sahih, hasan, daʿif and mawduʿ, mutawatir and ahad, how the hadith was written down, and the six books.',
            ar: 'السند والمتن، والصحيح والحسن والضعيف والموضوع، والمتواتر والآحاد، وكيف دُوّن الحديث، والكتب الستة.',
            fr: 'L’isnad et le texte, sahih, hasan, daʿif et mawdouʿ, moutawatir et ahad, comment le hadith fut mis par écrit, et les six livres.'
        }
    },
    {
        id: 'mawdu', path: '/ahadith-la-tasihh/', icon: 'gpp_bad', color: '#8a4b3a', group: 'sunnah',
        name: { en: 'Hadiths that are not authentic', ar: 'أحاديث لا تصح', fr: 'Hadiths non authentiques' },
        keywords: 'weak fabricated fake hadith mawdu daif false chain message forward whatsapp check authentic موضوع ضعيف مكذوب لا يصح أحاديث منتشرة رسائل faible inventé faux hadith vérifier',
        desc: {
            en: 'Well-known sayings wrongly given to the Prophet ﷺ — China, mothers’ feet, the homeland — with the authentic instead, and how to check before sharing.',
            ar: 'أقوال مشهورة نُسبت إلى النبي ﷺ ولا تصح، كالصين وأقدام الأمهات وحب الوطن، مع الصحيح بدلها، وكيف تتثبّت قبل النشر.',
            fr: 'Des paroles célèbres attribuées à tort au Prophète ﷺ — la Chine, les pieds des mères, la patrie — avec l’authentique à la place, et comment vérifier avant de partager.'
        }
    },
    {
        id: 'hadith', path: '/al-hadith-an-nabawi/', icon: 'history_edu', color: '#787836', group: 'sunnah',
        name: { en: 'Hadith', ar: 'الحديث النبوي', fr: 'Hadith' },
        keywords: 'hadith bukhari muslim collections sunnah search حديث بخاري مسلم سنة recueils',
        desc: {
            en: 'The forty Nawawi, Qudsi, Bukhari, Muslim and more, one hadith at a time.',
            ar: 'الأربعون النووية والقدسية والبخاري ومسلم وغيرها، حديثاً حديثاً.',
            fr: 'Les quarante de Nawawi, Qudsi, Boukhari, Mouslim… un hadith à la fois.'
        }
    },
    {
        id: 'bida', path: '/as-sunna-wal-bida/', icon: 'route', color: '#7a5c3a', group: 'sunnah',
        name: { en: 'Following the Sunnah', ar: 'السنة والبدعة', fr: 'Suivre la Sunna' },
        keywords: 'sunnah bidah bida innovation sects disagreement ijtihad madhhab unity بدعة سنة اتباع خلاف اجتهاد مذهب وحدة innovation sunna divergence école unité',
        desc: {
            en: 'What an innovation in worship is, worship and custom, a good sunna, and keeping unity and manners when Muslims differ.',
            ar: 'ما البدعة في العبادة، والعبادة والعادة، والسنة الحسنة، وحفظ الوحدة والأدب عند الخلاف.',
            fr: 'Ce qu’est une innovation dans l’adoration, adoration et coutume, une bonne sunna, et garder l’unité et les manières quand les musulmans divergent.'
        }
    },
    {
        id: 'sahaba', path: '/as-sahaba-wa-al-al-bayt/', icon: 'groups_3', color: '#573d71', group: 'people',
        name: { en: 'The Companions and the household', ar: 'الصحابة وآل البيت', fr: 'Les Compagnons et la famille du Prophète' },
        desc: {
            en: 'The ten promised Paradise, his household, the carriers of the Quran, the people of sacrifice and the truthful like Abu Dharr and ʿAmmar: 38 lives, each with the hadith about them.',
            ar: 'العشرة المبشرون بالجنة، وآل بيته، وحملة القرآن، وأهل التضحية، وأهل الصدق كأبي ذر وعمار: ثمان وثلاثون سيرة، مع كل واحد الحديث الوارد فيه.',
            fr: 'Les dix promis au Paradis, sa famille, les porteurs du Coran, les gens du sacrifice et les véridiques comme Abou Dharr et ʿAmmar : 38 vies, chacune avec le hadith qui la concerne.'
        }
    },
    {
        id: 'sahabasuwar', path: '/suwar-min-hayat-as-sahaba/', icon: 'diversity_3', color: '#6b4681', group: 'people', linked: 'sahaba',
        name: { en: 'Lives of the Companions', ar: 'صور من حياة الصحابة', fr: 'Vies des Compagnons' },
        desc: {
            en: '108 stories of the Companions, told in full, with the meaning of their rare words (in Arabic).',
            ar: 'مئة وثماني قصص من حياة الصحابة، كاملة، مع معاني كلماتها الغريبة.',
            fr: '108 récits de la vie des Compagnons, en entier, avec le sens des mots rares (en arabe).'
        }
    },
    {
        id: 'wasaya', path: '/wasaya-nabawiyya/', icon: 'tips_and_updates', color: '#8c9b46', group: 'sunnah',
        name: { en: 'Prophetic counsels', ar: 'وصايا نبوية', fr: 'Conseils du Prophète' },
        desc: {
            en: '102 counsels of the Prophet ﷺ, mostly from Bukhari and Muslim (in Arabic).',
            ar: 'مئة وصيتان من وصايا النبي ﷺ، أكثرها من الصحيحين، وصيةً وصية.',
            fr: '102 conseils du Prophète ﷺ, tirés surtout de Boukhari et Mouslim (en arabe).'
        }
    },
    {
        id: 'fawaid', path: '/fawaid-muntaqat/', icon: 'sticky_note_2', color: '#697d31', group: 'sunnah',
        name: { en: 'Selected benefits', ar: 'فوائد منتقاة', fr: 'Perles choisies' },
        desc: {
            en: '5,582 short benefits from Ibn al-Qayyim, Ibn Rajab, Ibn al-Jawzi, al-Ghazali, Fath al-Bari and short da‘wa videos (in Arabic).',
            ar: 'فوائد قصيرة من كتب ابن القيم وابن رجب وابن الجوزي والغزالي وفتح الباري، ومن مقاطع دعوية قصيرة.',
            fr: '5 582 courtes perles d’Ibn al-Qayyim, Ibn Rajab, Ibn al-Jawzi, al-Ghazali, Fath al-Bari et de courtes vidéos de prédication (en arabe).'
        }
    },
    {
        id: 'sabah', path: '/adhkar-as-sabah/', icon: 'brightness_7', color: '#7d3133', group: 'remember',
        name: { en: 'Morning adhkar', ar: 'أذكار الصباح', fr: 'Adhkar du matin' },
        desc: {
            en: 'The adhkar of the morning, from Fajr to sunrise, with counters and virtues.',
            ar: 'أذكار الصباح من الفجر إلى الشروق، مع العدّاد والفضل.',
            fr: 'Les adhkar du matin, de l’aube au lever du soleil, avec compteur et mérites.'
        }
    },
    {
        id: 'masa', path: '/adhkar-al-masa/', icon: 'clear_night', color: '#953332', group: 'remember',
        name: { en: 'Evening adhkar', ar: 'أذكار المساء', fr: 'Adhkar du soir' },
        desc: {
            en: 'The adhkar of the evening, from ʿAsr to Maghrib, with counters and virtues.',
            ar: 'أذكار المساء من العصر إلى المغرب، مع العدّاد والفضل.',
            fr: 'Les adhkar du soir, de ʿAsr au Maghrib, avec compteur et mérites.'
        }
    },
    {
        // The former page with both: it now opens the morning or the evening by the hour (old links, history).
        id: 'azkar', path: '/adhkar-as-sabah-wal-masa/', icon: 'contrast', color: '#9e3b3a', group: 'remember', merged: 'sabah', tab: true,
        name: { en: 'Morning & Evening', ar: 'أذكار الصباح والمساء', fr: 'Matin et soir' },
        desc: { en: 'Morning or evening adhkar, by the hour.', ar: 'أذكار الصباح أو المساء بحسب الوقت.', fr: 'Adhkar du matin ou du soir, selon l’heure.' }
    },
    {
        id: 'hisn', path: '/hisn-al-muslim/', icon: 'shield_moon', color: '#82342b', group: 'remember',
        name: { en: 'Hisn al-Muslim', ar: 'حصن المسلم', fr: 'La Citadelle du musulman' },
        keywords: 'hisn al muslim fortress of the muslim adhkar duas حصن المسلم أذكار citadelle',
        desc: {
            en: 'Supplications for every moment of life, by theme, to read or swipe, with the explanation of each chapter.',
            ar: 'أدعية لكل لحظة من الحياة مرتبة حسب الموضوع، للقراءة أو العرض المتتابع، مع شرح كل باب.',
            fr: 'Des invocations pour chaque moment de la vie, par thème, à lire ou à faire défiler, avec l’explication de chaque chapitre.'
        }
    },
    {
        id: 'sharh', path: '/sharh-hisn-al-muslim/', icon: 'school', color: '#824830', group: 'remember', merged: 'hisn', tab: true,
        name: { en: 'Hisn explained', ar: 'شرح حصن المسلم', fr: 'Hisn expliqué' },
        desc: {
            en: 'The explanation of each supplication of Hisn al-Muslim, chapter by chapter (in Arabic).',
            ar: 'شرح أذكار حصن المسلم وأدعيته، باباً باباً.',
            fr: 'L’explication des invocations de Hisn al-Muslim, chapitre par chapitre (en arabe).'
        }
    },
    {
        id: 'adabdua', path: '/adab-ad-dua/', icon: 'back_hand', color: '#78364f', group: 'dua',
        name: { en: 'Etiquette of duʿa', ar: 'آداب الدعاء', fr: 'Les règles de l’invocation' },
        desc: {
            en: 'How to ask Allah: praise and salawat first, raised hands, certainty, the times that are answered, and what holds a duʿa back.',
            ar: 'كيف تدعو الله: الحمد والصلاة على النبي أولاً، ورفع اليدين، واليقين، وأوقات الإجابة، وموانعها.',
            fr: 'Comment invoquer Allah : la louange et la prière sur le Prophète d’abord, les mains levées, la certitude, les moments exaucés et ce qui retient une invocation.'
        }
    },
    {
        id: 'duas', path: '/adiya-min-al-quran/', icon: 'volunteer_activism', color: '#8f3855', group: 'dua',
        name: { en: 'Quran duʿas', ar: 'أدعية من القرآن', fr: 'Invocations du Coran' },
        desc: {
            en: 'The supplications of the Quran — of the prophets, the angels and the believers — one at a time.',
            ar: 'أدعية القرآن الكريم: أدعية الأنبياء والملائكة والمؤمنين، دعاءً دعاءً.',
            fr: 'Les invocations du Coran — des prophètes, des anges et des croyants — une à une.'
        }
    },
    {
        id: 'collections', path: '/adiya-hasab-al-hal/', icon: 'collections_bookmark', color: '#9b465f', group: 'dua',
        name: { en: 'Duʿas by need', ar: 'أدعية حسب الحال', fr: 'Invocations selon le besoin' },
        desc: {
            en: 'Du’as from the Quran and Sunnah for anxiety, hardship, forgiveness, sleep and protection, morning and evening.',
            ar: 'أدعية من القرآن والسنة للقلق والكرب والمغفرة والنوم والتحصين والصباح والمساء.',
            fr: 'Des invocations du Coran et de la Sunna pour l’anxiété, l’épreuve, le pardon, le sommeil et la protection, le matin et le soir.'
        }
    },
    {
        id: 'tawfiq', path: '/adiyat-al-amal-wad-dirasa/', icon: 'work', color: '#7d3144', group: 'dua',
        name: { en: 'Duʿas for work and study', ar: 'أدعية العمل والدراسة', fr: 'Invocations pour le travail et les études' },
        desc: {
            en: 'What to say leaving home, for provision, before studying and exams, when worry comes, and before a decision.',
            ar: 'ما تقوله عند الخروج من البيت، وللرزق، وقبل المذاكرة والامتحان، وإذا نزل الهم، وقبل القرار.',
            fr: 'Que dire en sortant, pour la subsistance, avant d’étudier et les examens, quand l’inquiétude vient, et avant une décision.'
        }
    },
    {
        id: 'kunuz', path: '/al-kunuz-as-sabaa/', icon: 'diamond', color: '#a84d38', group: 'remember',
        name: { en: 'Seven treasures', ar: 'الكنوز السبعة', fr: 'Les sept trésors' },
        desc: {
            en: 'Seven short adhkar of the Sunnah with great reward, from a treasure of Paradise to the eight gates.',
            ar: 'سبعة أذكار قصيرة من السنة بأجر عظيم، من كنز من كنوز الجنة إلى أبواب الجنة الثمانية.',
            fr: 'Sept courtes invocations de la Sunna à la grande récompense, d’un trésor du Paradis aux huit portes.'
        }
    },
    {
        id: 'istighfar', path: '/sayyid-al-istighfar/', icon: 'workspace_premium', color: '#8f4438', group: 'remember',
        name: { en: 'Sayyid al-Istighfar', ar: 'سيد الاستغفار', fr: 'Sayyid al-Istighfar' },
        desc: {
            en: 'The master of the prayers for forgiveness, and the one for every sin, even those you forgot.',
            ar: 'سيد الاستغفار، والدعاء بمغفرة الذنب كله حتى ما نسيته.',
            fr: 'La maîtresse des demandes de pardon, et celle pour chaque péché, même oublié.'
        }
    },
    {
        id: 'yunus', path: '/dua-yunus/', icon: 'water', color: '#893e4d', group: 'dua',
        name: { en: 'The duʿa of Yunus', ar: 'دعاء يونس', fr: 'L’invocation de Younous' },
        desc: {
            en: 'The words Yunus said in the belly of the whale, and the promise that they are answered.',
            ar: 'دعاء ذي النون في بطن الحوت، وأنه ما دعا به مسلم إلا استجيب له.',
            fr: 'Les mots de Younous dans le ventre de la baleine, et la promesse qu’ils sont exaucés.'
        }
    },
    {
        id: 'khams', path: '/sadaqa-abdi/', icon: 'counter_5', color: '#7d4231', group: 'remember',
        name: { en: 'Truly, My servant', ar: 'صدق عبدي', fr: 'Mon serviteur a dit vrai' },
        desc: {
            en: 'Five sayings of tawhid that Allah confirms one by one; whoever is granted them in illness is not touched by the Fire.',
            ar: 'خمس كلمات من التوحيد يصدّق الله قائلها في كل واحدة؛ ومن قالها في مرضه ثم مات لم تطعمه النار.',
            fr: 'Cinq paroles d’unicité qu’Allah confirme une à une ; celui qui les dit dans sa maladie, le Feu ne le touchera pas.'
        }
    },
    {
        id: 'istiadhat', path: '/al-arbaun-fil-istiadhat/', icon: 'fort', color: '#a23f4f', group: 'dua',
        name: { en: 'Forty prophetic refuges', ar: 'الأربعون في الاستعاذات النبوية', fr: 'Quarante refuges prophétiques' },
        desc: {
            en: 'Forty hadiths in which the Prophet ﷺ sought refuge with Allah: in prayer, morning and evening, travelling, from worry, debt and illness.',
            ar: 'أربعون حديثاً في استعاذات النبي ﷺ: في الصلاة، والصباح والمساء، والسفر، ومن الهمّ والدَّين والمرض.',
            fr: 'Quarante hadiths où le Prophète ﷺ cherchait refuge auprès d’Allah : dans la prière, matin et soir, en voyage, contre le souci, la dette et la maladie.'
        }
    },
    {
        id: 'ruqya', path: '/ar-ruqya-ash-shariyya/', icon: 'healing', color: '#78363d', group: 'dua',
        name: { en: 'Ruqya', ar: 'الرقية الشرعية', fr: 'La roqya' },
        desc: {
            en: 'Healing with the Quran and the Prophetic duʿas: the verses, how to recite over yourself or the sick, the evil eye, daily protection, and amulets and soothsayers to avoid.',
            ar: 'الاستشفاء بالقرآن والأدعية النبوية: الآيات، وكيف ترقي نفسك والمريض، والعين، والتحصين اليومي، والتحذير من التمائم والعرّافين.',
            fr: 'Se soigner par le Coran et les invocations prophétiques : les versets, comment réciter sur soi ou le malade, le mauvais œil, la protection quotidienne, et les amulettes et devins à éviter.'
        }
    },
    {
        id: 'tahara', path: '/at-tahara/', icon: 'clean_hands', color: '#317d7d', group: 'purity',
        name: { en: 'Purity (Tahara)', ar: 'الطهارة', fr: 'La purification' },
        desc: {
            en: 'Water, impurities and how to clean them, the toilet, ghusl, tayammum, wiping over socks and the menses.',
            ar: 'المياه، والنجاسات وتطهيرها، وآداب الخلاء، والغسل، والتيمم، والمسح على الخفين، والحيض.',
            fr: 'L’eau, les souillures et leur nettoyage, les toilettes, le ghousl, le tayammum, les chaussettes et les règles.'
        }
    },
    {
        id: 'fitra', path: '/sunan-al-fitra/', icon: 'content_cut', color: '#38788f', group: 'purity',
        name: { en: 'Sunnah of fitra', ar: 'سنن الفطرة', fr: 'La fitra' },
        desc: {
            en: 'Nails, moustache, armpits and pubic hair: the days since each, the forty-day limit, and a weekly reminder.',
            ar: 'تقليم الأظفار وقص الشارب ونتف الإبط وحلق العانة: الأيام منذ آخر مرة، وحدّ الأربعين، وتذكير أسبوعي.',
            fr: 'Ongles, moustache, aisselles et pubis : les jours depuis la dernière fois, la limite de quarante jours, et un rappel chaque semaine.'
        }
    },
    {
        id: 'wudu', path: '/al-wudu/', icon: 'water_drop', color: '#328f95', group: 'purity',
        name: { en: 'Wudu', ar: 'الوضوء', fr: 'Les ablutions' },
        keywords: 'wudu ablution how to make wudu steps وضوء كيفية ablutions étapes',
        desc: {
            en: 'Ablution step by step, what breaks it, and the supplication after it.',
            ar: 'الوضوء خطوة بخطوة، ونواقضه، والذكر بعده.',
            fr: 'Les ablutions pas à pas, ce qui les annule, et l’invocation qui les suit.'
        }
    },
    {
        id: 'ahlmuslim', path: '/ahl-al-muslim-al-jadid/', icon: 'family_restroom', color: '#6b5a8a', group: 'newcomers',
        name: { en: 'Telling your family', ar: 'إخبار الأهل بإسلامك', fr: 'Annoncer sa conversion à sa famille' },
        keywords: 'convert revert new muslim family parents tell christmas non-muslim parents مسلم جديد إخبار الأهل الوالدين غير المسلمين converti famille parents annoncer',
        desc: {
            en: 'For new Muslims: kindness to non-Muslim parents, how to tell them, hard reactions, meals and holidays, and never stopping duʿa.',
            ar: 'للمسلم الجديد: البر بالوالدين غير المسلمين، وكيف تخبرهم، وإذا كان الرد قاسيًا، والطعام والأعياد، والدعاء لهم.',
            fr: 'Pour les nouveaux musulmans : la bonté envers des parents non musulmans, comment le leur dire, les réactions dures, les repas et les fêtes, et l’invocation sans relâche.'
        }
    },
    {
        id: 'arkan', path: '/arkan-al-islam-al-khamsa/', icon: 'view_week', color: '#46889b', group: 'newcomers',
        name: { en: 'The five pillars of Islam', ar: 'أركان الإسلام الخمسة', fr: 'Les cinq piliers de l’islam' },
        desc: {
            en: 'Islam is built on five: the two testimonies, the prayer, zakat, fasting Ramadan and the Hajj, and the hadith of Jibril.',
            ar: 'بُني الإسلام على خمس: الشهادتين والصلاة والزكاة وصوم رمضان والحج، مع حديث جبريل.',
            fr: 'L’islam est bâti sur cinq : les deux attestations, la prière, la zakat, le jeûne du Ramadan et le Hajj, avec le hadith de Jibril.'
        }
    },
    {
        id: 'shahada', path: '/ash-shahadatan/', icon: 'how_to_reg', color: '#38808f', group: 'newcomers',
        name: { en: 'The two testimonies', ar: 'الشهادتان', fr: 'Les deux attestations' },
        desc: {
            en: 'La ilaha illa Allah, Muhammadun rasul Allah: their meaning, the negation and the affirmation, the seven conditions and their virtue.',
            ar: 'لا إله إلا الله، محمد رسول الله: معناهما، والنفي والإثبات، والشروط السبعة، وفضلهما.',
            fr: 'La ilaha illa Allah, Mouhammadoun rasoulou Allah : leur sens, la négation et l’affirmation, les sept conditions et leur mérite.'
        }
    },
    {
        id: 'salat', path: '/taallum-as-salat/', icon: 'accessibility_new', color: '#317d66', group: 'prayer',
        name: { en: 'Learn the prayer', ar: 'تعلّم الصلاة', fr: 'Apprendre la prière' },
        keywords: 'how to pray learn salah step by step beginners تعلم الصلاة كيفية prier apprendre étape',
        desc: {
            en: 'Step by step: wudu, every posture and what to say, with transliteration and meaning.',
            ar: 'خطوة خطوة: الوضوء، وكل هيئة من هيئات الصلاة وما يُقال فيها مع معناه.',
            fr: 'Pas à pas : les ablutions, chaque posture et ce qu’il faut dire, avec translittération et sens.'
        }
    },
    {
        id: 'arkansalat', path: '/arkan-as-salat/', icon: 'foundation', color: '#32957e', group: 'prayer',
        name: { en: 'The pillars of the prayer', ar: 'أركان الصلاة', fr: 'Les piliers de la prière' },
        desc: {
            en: 'Its nine conditions, fourteen pillars, eight obligations and Sunnahs; what to do if one is left, and where the schools differ.',
            ar: 'شروطها التسعة وأركانها الأربعة عشر وواجباتها الثمانية وسننها؛ وما الحكم إن تُرك شيء منها، وأين تختلف المذاهب.',
            fr: 'Ses neuf conditions, quatorze piliers, huit obligations et sunnas ; que faire si l’un manque, et où les écoles divergent.'
        }
    },
    {
        id: 'ibrahimiya', path: '/as-salat-al-ibrahimiyya/', icon: 'flare', color: '#3fa291', group: 'prayer',
        name: { en: 'Salat Ibrahimiya', ar: 'الصلاة الإبراهيمية', fr: 'La prière abrahamique' },
        desc: {
            en: 'The blessing on the Prophet ﷺ said in every prayer: its words, when and where to say it, and its virtue.',
            ar: 'الصلاة على النبي ﷺ في كل صلاة: نصها، ومتى وأين تقال، وفضلها.',
            fr: 'La prière sur le Prophète ﷺ dite à chaque prière : ses mots, quand et où la dire, et son mérite.'
        }
    },
    {
        id: 'masjid', path: '/al-mashy-ilal-masjid/', icon: 'directions_walk', color: '#2b8279', group: 'prayer',
        name: { en: 'To the mosque', ar: 'المشي إلى المسجد', fr: 'Vers la mosquée' },
        desc: {
            en: 'Your steps to the prayer counted, the prayers prayed at the mosque this week, and the virtue and etiquette of walking there, entering and leaving.',
            ar: 'خطواتك إلى الصلاة محسوبة، وصلواتك في المسجد هذا الأسبوع، وفضل المشي إليه وآداب دخوله والخروج منه.',
            fr: 'Vos pas vers la prière comptés, les prières faites à la mosquée cette semaine, et la valeur et les règles de la marche, de l’entrée et de la sortie.'
        }
    },
    {
        id: 'salawat', path: '/as-salat-imad-ad-din/', icon: 'looks_5', color: '#2f7f59', group: 'five',
        name: { en: 'The prayer, pillar of the religion', ar: 'الصلاة عماد الدين', fr: 'La prière, pilier de la religion' },
        desc: {
            en: 'Their place, their times and rakʿas, in congregation and on time, and the gravity of leaving them.',
            ar: 'منزلتها وأوقاتها وركعاتها، والجماعة والوقت، وخطر تركها.',
            fr: 'Leur place, leurs heures et rakʿas, en assemblée et à l’heure, et la gravité de les délaisser.'
        }
    },
    {
        id: 'fajr', path: '/salat-al-fajr/', icon: 'wb_twilight', color: '#30976b', group: 'five',
        name: { en: 'Fajr', ar: 'صلاة الفجر', fr: 'Fajr' },
        desc: {
            en: 'Two rakʿas aloud at dawn: its time and Sunnah, the prayer step by step, the surahs he ﷺ recited, the duʿas of rukuʿ and sujud.',
            ar: 'ركعتان جهراً عند الفجر: وقتها وسنّتها، والصلاة خطوة خطوة، والسور التي كان يقرؤها ﷺ، وأدعية الركوع والسجود.',
            fr: 'Deux rakʿas à voix haute à l’aube : son heure et sa sunna, la prière pas à pas, les sourates qu’il ﷺ récitait, les invocations du roukouʿ et de la prosternation.'
        }
    },
    {
        id: 'dhuhr', path: '/salat-adh-dhuhr/', icon: 'light_mode', color: '#3da47c', group: 'five',
        name: { en: 'Dhuhr', ar: 'صلاة الظهر', fr: 'Dhohr' },
        desc: {
            en: 'Four silent rakʿas at noon: its time, four before and two after, step by step, what to recite and the duʿas of the prayer.',
            ar: 'أربع ركعات سرّاً عند الزوال: وقتها، وأربع قبلها وركعتان بعدها، خطوة خطوة، وما يُقرأ فيها وأدعيتها.',
            fr: 'Quatre rakʿas à voix basse à midi : son heure, quatre avant et deux après, pas à pas, que réciter et les invocations de la prière.'
        }
    },
    {
        id: 'jumua', path: '/salat-al-jumua/', icon: 'campaign', color: '#307688', group: 'friday',
        name: { en: 'The Friday prayer', ar: 'صلاة الجمعة', fr: 'La prière du vendredi' },
        desc: {
            en: 'The best day: who must attend, the bath and coming early, the sermon and its etiquette, the prayer, and the deeds of Friday.',
            ar: 'خير يوم: على من تجب، والغسل والتبكير، والخطبة وآدابها، والصلاة، وأعمال يوم الجمعة.',
            fr: 'Le meilleur jour : qui doit y assister, le bain et venir tôt, le sermon et ses règles, la prière, et les œuvres du vendredi.'
        }
    },
    {
        id: 'asr', path: '/salat-al-asr/', icon: 'partly_cloudy_day', color: '#2a8464', group: 'five',
        name: { en: 'ʿAsr', ar: 'صلاة العصر', fr: 'ʿAsr' },
        desc: {
            en: 'The middle prayer, four silent rakʿas: its time, the four before it, step by step, what to recite and the duʿas of the prayer.',
            ar: 'الصلاة الوسطى، أربع ركعات سرّاً: وقتها، والأربع قبلها، خطوة خطوة، وما يُقرأ فيها وأدعيتها.',
            fr: 'La prière médiane, quatre rakʿas à voix basse : son heure, les quatre d’avant, pas à pas, que réciter et les invocations de la prière.'
        }
    },
    {
        id: 'maghrib', path: '/salat-al-maghrib/', icon: 'brightness_5', color: '#369174', group: 'five',
        name: { en: 'Maghrib', ar: 'صلاة المغرب', fr: 'Maghrib' },
        desc: {
            en: 'Three rakʿas at sunset, two aloud: its time, the two after, step by step, what he ﷺ recited and the duʿas of the prayer.',
            ar: 'ثلاث ركعات عند الغروب، اثنتان جهراً: وقتها، والركعتان بعدها، خطوة خطوة، وما كان يقرؤه ﷺ وأدعيتها.',
            fr: 'Trois rakʿas au coucher du soleil, deux à voix haute : son heure, les deux d’après, pas à pas, ce qu’il ﷺ récitait et les invocations de la prière.'
        }
    },
    {
        id: 'isha', path: '/salat-al-isha/', icon: 'star', color: '#36ab8a', group: 'five',
        name: { en: 'ʿIsha', ar: 'صلاة العشاء', fr: 'ʿIcha' },
        desc: {
            en: 'Four rakʿas at night, two aloud: its time, the two after and the witr, step by step, what to recite and the duʿas of the prayer.',
            ar: 'أربع ركعات ليلاً، اثنتان جهراً: وقتها، والركعتان بعدها والوتر، خطوة خطوة، وما يُقرأ فيها وأدعيتها.',
            fr: 'Quatre rakʿas la nuit, deux à voix haute : son heure, les deux d’après et le witr, pas à pas, que réciter et les invocations de la prière.'
        }
    },
    {
        id: 'khushu', path: '/al-khushu-fis-salat/', icon: 'center_focus_strong', color: '#36786f', group: 'prayerfix',
        name: { en: 'Khushu in prayer', ar: 'الخشوع في الصلاة', fr: 'Le recueillement dans la prière' },
        desc: {
            en: '33 ways to a present heart in prayer: eighteen that bring khushu and fifteen that drive distraction away.',
            ar: '٣٣ سببًا لحضور القلب في الصلاة: ثمانية عشر تجلب الخشوع وخمسة عشر تدفع الشرود.',
            fr: '33 moyens d’un cœur présent dans la prière : dix-huit qui apportent le recueillement et quinze qui chassent la distraction.'
        }
    },
    {
        id: 'tumanina', path: '/at-tumanina-fis-salat/', icon: 'timer', color: '#388f87', group: 'prayerfix',
        name: { en: 'Stillness in the prayer', ar: 'الطمأنينة في الصلاة', fr: 'Le calme dans la prière' },
        desc: {
            en: '“Go back and pray, for you have not prayed”: stillness in rukuʿ, rising, sujud and between the prostrations.',
            ar: '«ارجع فصلِّ فإنك لم تصلِّ»: الطمأنينة في الركوع والاعتدال والسجود وبين السجدتين.',
            fr: '« Retourne prier, car tu n’as pas prié » : le calme au roukouʿ, au redressement, dans la prosternation et entre les deux.'
        }
    },
    {
        id: 'sujud', path: '/as-sujud/', icon: 'airline_seat_flat', color: '#469b97', group: 'prayerfix',
        name: { en: 'Prostration', ar: 'السجود', fr: 'La prosternation' },
        desc: {
            en: 'Its virtue, how to prostrate and what to say; and when: in every rakʿa, for forgetfulness, at a verse of prostration, in thanks.',
            ar: 'فضله، وكيف تسجد وماذا تقول؛ ومتى: في كل ركعة، وللسهو، وعند آية السجدة، وشكراً لله.',
            fr: 'Son mérite, comment se prosterner et que dire ; et quand : à chaque rakʿa, pour l’oubli, à un verset de prosternation, en remerciement.'
        }
    },
    {
        id: 'sutra', path: '/sutrat-al-musalli/', icon: 'crop_portrait', color: '#3f99a2', group: 'prayerfix',
        name: { en: 'The sutra in prayer', ar: 'سترة المصلي', fr: 'La soutra du priant' },
        desc: {
            en: 'What to put in front of you when you pray, how close, passing in front and the imam’s sutra.',
            ar: 'ما تضعه أمامك إذا صليت، والمسافة، والمرور بين يدي المصلي، وسترة الإمام.',
            fr: 'Ce qu’on place devant soi pour prier, à quelle distance, passer devant et la soutra de l’imam.'
        }
    },
    {
        id: 'sahw', path: '/sujud-as-sahw/', icon: 'undo', color: '#3e8689', group: 'prayerfix',
        name: { en: 'Prostration of forgetfulness', ar: 'سجود السهو', fr: 'La prosternation de l’oubli' },
        desc: {
            en: 'Added, left out or unsure in prayer: the four cases from the Sunnah, and before or after the salam in the four schools.',
            ar: 'زدت أو نقصت أو شككت في الصلاة: الحالات الأربع من السنة، وقبل السلام أو بعده في المذاهب الأربعة.',
            fr: 'Ajout, oubli ou doute dans la prière : les quatre cas de la Sunna, et avant ou après le salam selon les quatre écoles.'
        }
    },
    {
        id: 'akhta', path: '/akhta-fis-salat/', icon: 'report', color: '#317d7d', group: 'prayerfix',
        name: { en: 'Common mistakes in the prayer', ar: 'أخطاء في الصلاة', fr: 'Erreurs fréquentes dans la prière' },
        desc: {
            en: 'Rushing, racing the imam, looking up, turning, passing in front, praying hungry or holding a need… each with its hadith.',
            ar: 'العجلة، ومسابقة الإمام، ورفع البصر، والالتفات، والمرور بين يدي المصلي… مع حديث كل منها.',
            fr: 'La précipitation, devancer l’imam, lever les yeux, se retourner, passer devant celui qui prie… chacune avec son hadith.'
        }
    },
    {
        id: 'jamaa', path: '/salat-al-jamaa/', icon: 'groups', color: '#366f78', group: 'prayerfix',
        name: { en: 'Praying in congregation', ar: 'صلاة الجماعة', fr: 'La prière en assemblée' },
        desc: {
            en: 'Twenty-seven degrees: straight rows, following the imam, and what to do if you arrive late.',
            ar: 'سبع وعشرون درجة: تسوية الصفوف، ومتابعة الإمام، وما يفعله المسبوق.',
            fr: 'Vingt-sept degrés : des rangs droits, suivre l’imam, et que faire si tu arrives en retard.'
        }
    },
    {
        id: 'rawatib', path: '/as-sunan-ar-rawatib/', icon: 'repeat_on', color: '#327b4f', group: 'nawafil',
        name: { en: 'The Sunnah prayers', ar: 'السنن الرواتب', fr: 'Les prières surérogatoires' },
        desc: {
            en: 'The twelve rakʿas around the five prayers, the two of Fajr first, and the views of the schools.',
            ar: 'الركعات الاثنتا عشرة حول الصلوات الخمس، وفي مقدمتها ركعتا الفجر، وأقوال المذاهب.',
            fr: 'Les douze rakʿas autour des cinq prières, les deux du Fajr d’abord, et les avis des écoles.'
        }
    },
    {
        id: 'duha', path: '/salat-ad-duha/', icon: 'sunny', color: '#2d8054', group: 'nawafil',
        name: { en: 'The Duha prayer', ar: 'صلاة الضحى', fr: 'La prière du Douha' },
        desc: {
            en: 'Two rakʿas that stand for a charity from every joint: their virtue, their time, how many, and al-ishraq.',
            ar: 'ركعتان تجزئان عن صدقة كل مفصل: فضلها ووقتها وعدد ركعاتها وصلاة الإشراق.',
            fr: 'Deux rakʿas qui valent une aumône pour chaque articulation : leur mérite, leur heure, leur nombre, et al-ichraq.'
        }
    },
    {
        id: 'qiyam', path: '/qiyam-al-layl/', icon: 'mode_night', color: '#419f6b', group: 'nawafil',
        name: { en: 'Night prayer', ar: 'قيام الليل', fr: 'La prière de la nuit' },
        desc: {
            en: 'Tahajjud in the last third of the night, Tarawih in Ramadan, how to keep it, and the salaf at night.',
            ar: 'التهجد في الثلث الأخير، والتراويح في رمضان، وكيف تداوم عليه، وأخبار السلف في قيامهم.',
            fr: 'Le Tahajjoud au dernier tiers de la nuit, les Tarawih en Ramadan, comment la garder, et les nuits des salaf.'
        }
    },
    {
        id: 'witr', path: '/ash-shaf-wal-witr/', icon: 'counter_1', color: '#34935c', group: 'nawafil',
        name: { en: 'Shafʿ and Witr', ar: 'الشفع والوتر', fr: 'Le Chafʿ et le Witr' },
        desc: {
            en: 'Close the night with it: its ruling and time, how many rakʿas, the surahs of shafʿ and witr, the qunut, and a missed Witr.',
            ar: 'اختم به ليلك: حكمه ووقته وعدد ركعاته وسور الشفع والوتر والقنوت وقضاء الوتر.',
            fr: 'Terminez la nuit par lui : statut et heure, nombre de rakʿas, sourates du chafʿ et du witr, le qunout, et le Witr manqué.'
        }
    },
    {
        id: 'qunoot', path: '/dua-al-qunut/', icon: 'front_hand', color: '#419f79', group: 'nawafil',
        name: { en: 'Duʿa al-Qunut', ar: 'دعاء القنوت', fr: 'Douʿa al-Qounout' },
        desc: {
            en: 'The supplication of the Witr taught to al-Hasan: its words, meaning and when to say it.',
            ar: 'دعاء الوتر الذي علّمه النبي ﷺ الحسن: ألفاظه ومعناه ومتى يقال.',
            fr: 'L’invocation du Witr apprise à al-Hassan : ses mots, son sens et quand la dire.'
        }
    },
    {
        id: 'istikhara', path: '/salat-al-istikhara/', icon: 'alt_route', color: '#327b5a', group: 'nawafil',
        name: { en: 'Istikhara', ar: 'صلاة الاستخارة', fr: 'L’istikhara' },
        desc: {
            en: 'Two rakʿas and the duʿa to ask Allah to choose for you before a decision, as the Prophet ﷺ taught it.',
            ar: 'ركعتان ودعاء تسأل فيه الله أن يختار لك قبل القرار، كما علّمه النبي ﷺ.',
            fr: 'Deux rakʿas et l’invocation pour demander à Allah de choisir pour toi avant une décision, comme le Prophète ﷺ l’enseigna.'
        }
    },
    {
        id: 'tahiyya', path: '/tahiyyat-al-masjid/', icon: 'door_open', color: '#3a8d63', group: 'nawafil',
        name: { en: 'Greeting the mosque', ar: 'تحية المسجد', fr: 'Salutation de la mosquée' },
        desc: {
            en: 'Two rakʿas before you sit in the mosque, even during the Friday sermon, and the duʿa of entering.',
            ar: 'ركعتان قبل الجلوس في المسجد، ولو والإمام يخطب يوم الجمعة، ودعاء الدخول.',
            fr: 'Deux rakʿas avant de t’asseoir à la mosquée, même pendant le sermon du vendredi, et l’invocation d’entrée.'
        }
    },
    {
        id: 'wuduprayer', path: '/rakata-al-wudu/', icon: 'shower', color: '#3aa672', group: 'nawafil',
        name: { en: 'Two rakʿas after wudu', ar: 'ركعتا الوضوء', fr: 'Deux rakʿas après les ablutions' },
        desc: {
            en: 'A short prayer after every wudu: past sins forgiven, and Bilal’s footsteps heard in Paradise.',
            ar: 'صلاة قصيرة بعد كل وضوء: تُغفر بها الذنوب، وبها سُمع دفّ نعلي بلال في الجنة.',
            fr: 'Une courte prière après chaque ablution : les péchés passés pardonnés, et les pas de Bilal entendus au Paradis.'
        }
    },
    {
        id: 'tawba', path: '/salat-at-tawba/', icon: 'restart_alt', color: '#34936a', group: 'nawafil',
        name: { en: 'The prayer of repentance', ar: 'صلاة التوبة', fr: 'La prière du repentir' },
        desc: {
            en: 'After a sin: purify yourself, pray two rakʿas, ask forgiveness; the conditions of a true repentance.',
            ar: 'بعد الذنب: تطهّر وصلِّ ركعتين واستغفر؛ وشروط التوبة النصوح.',
            fr: 'Après un péché : purifie-toi, prie deux rakʿas, demande pardon ; les conditions d’un repentir sincère.'
        }
    },
    {
        id: 'kusuf', path: '/al-kusuf-wal-istisqa/', icon: 'brightness_4', color: '#3aa682', group: 'nawafil',
        name: { en: 'Eclipse and rain prayers', ar: 'الكسوف والاستسقاء', fr: 'Prières de l’éclipse et de la pluie' },
        desc: {
            en: 'How to pray when the sun or moon is eclipsed and when rain is held back, and the du’as of rain.',
            ar: 'صلاة الكسوف والخسوف، وصلاة الاستسقاء، وأدعية المطر.',
            fr: 'Prier lors d’une éclipse et quand la pluie manque, et les invocations de la pluie.'
        }
    },
    {
        id: 'safar', path: '/salat-al-musafir/', icon: 'luggage', color: '#2d8061', group: 'nawafil',
        name: { en: 'Prayer when travelling', ar: 'صلاة المسافر وأهل الأعذار', fr: 'La prière en voyage' },
        desc: {
            en: 'Shortening and combining: the conditions, how long you stay, Friday on the road, praying in a plane, the sick and the rain.',
            ar: 'القصر والجمع: شروطهما، ومدة الإقامة، والجمعة في السفر، والصلاة في الطائرة، والمريض والمطر.',
            fr: 'Raccourcir et réunir : les conditions, la durée du séjour, le vendredi en voyage, prier en avion, le malade et la pluie.'
        }
    },
    {
        id: 'rakib', path: '/as-salat-alal-markub/', icon: 'flight', color: '#3a8d6f', group: 'nawafil', linked: 'safar',
        name: { en: 'Praying on the move', ar: 'الصلاة على المركوب', fr: 'Prier en route' },
        desc: {
            en: 'On a camel, in a plane, a train, a car or a ship: the voluntary prayer seated, the obligatory one on the ground, and how to pray on board.',
            ar: 'على الراحلة وفي الطائرة والقطار والسيارة والسفينة: النافلة جالساً، والفريضة على الأرض، وكيف تصلي وأنت راكب.',
            fr: 'À dos de chameau, en avion, en train, en voiture ou en bateau : le surérogatoire assis, l’obligatoire au sol, et comment prier à bord.'
        }
    },
    {
        id: 'kahf', path: '/surat-al-kahf/', icon: 'bookmark', color: '#36799b', group: 'friday',
        name: { en: 'Surah al-Kahf on Friday', ar: 'سورة الكهف', fr: 'Al-Kahf le vendredi' },
        desc: {
            en: 'A light from one Friday to the next: read it, its virtue, and its four stories and their lessons.',
            ar: 'نورٌ ما بين الجمعتين: اقرأها، وفضلها، وقصصها الأربع ودروسها.',
            fr: 'Une lumière d’un vendredi à l’autre : la lire, son mérite, et ses quatre récits et leurs leçons.'
        }
    },
    {
        id: 'zakat', path: '/az-zakat/', icon: 'payments', color: '#763763', group: 'zakat',
        name: { en: 'Zakat', ar: 'الزكاة', fr: 'La zakat' },
        keywords: 'zakat calculator gold silver savings nisab money زكاة حاسبة نصاب ذهب فضة calculateur nisab or argent',
        desc: {
            en: 'Calculator and guide: how to count it, real examples, zakat al-fitr and the Eid sacrifice.',
            ar: 'حاسبة ودليل: كيف تحسبها، وأمثلة من الواقع، وزكاة الفطر، والأضحية.',
            fr: 'Calcul et guide : comment la compter, exemples concrets, zakat al-fitr et sacrifice de l’Aïd.'
        }
    },
    {
        id: 'zakatfitr', path: '/zakat-al-fitr/', icon: 'local_dining', color: '#953261', group: 'eid',
        name: { en: 'Zakat al-fitr', ar: 'زكاة الفطر', fr: 'La zakat al-fitr' },
        desc: {
            en: 'A saʿ of food for every Muslim before the Eid prayer: who pays and for whom, how much and of what, when, and to whom.',
            ar: 'صاع من طعام عن كل مسلم قبل صلاة العيد: على من تجب وعمّن، ومقدارها ونوعها، ووقتها، ولمن تُعطى.',
            fr: 'Un saʿ de nourriture pour chaque musulman avant la prière de l’Aïd : qui paie et pour qui, combien et de quoi, quand, et à qui.'
        }
    },
    {
        id: 'sadaqa', path: '/as-sadaqa/', icon: 'paid', color: '#8d3a69', group: 'zakat',
        name: { en: 'Sadaqa, charity', ar: 'الصدقة', fr: 'L’aumône (sadaqa)' },
        desc: {
            en: 'Charity does not decrease wealth: its virtue, the best charity, who comes first, the charity that continues, and what spoils it.',
            ar: 'ما نقصت صدقة من مال: فضلها وأفضلها ومن أولى بها والصدقة الجارية وما يبطلها.',
            fr: 'L’aumône ne diminue pas les biens : son mérite, la meilleure aumône, qui passe en premier, l’aumône continue, et ce qui la gâche.'
        }
    },
    {
        id: 'ramadan', path: '/al-add-at-tanazuli-li-ramadan/', icon: 'nightlight', color: '#7a3c8b', group: 'fasting',
        name: { en: 'Ramadan countdown', ar: 'العد التنازلي لرمضان', fr: 'Compte à rebours du Ramadan' },
        desc: {
            en: 'Days, hours and minutes until Ramadan; during the month, the day you are on and the time to the last ten nights and the Eid.',
            ar: 'الأيام والساعات والدقائق الباقية على رمضان، وفي الشهر: اليوم الذي أنت فيه وما بقي على العشر الأواخر والعيد.',
            fr: 'Jours, heures et minutes avant le Ramadan ; pendant le mois, le jour en cours et le temps restant avant les dix dernières nuits et l’Aïd.'
        }
    },
    {
        id: 'sawm', path: '/ramadan-was-siyam/', icon: 'dark_mode', color: '#643974', group: 'fasting',
        name: { en: 'Ramadan & fasting', ar: 'رمضان والصيام', fr: 'Ramadan et le jeûne' },
        keywords: 'fasting ramadan sawm rulings what breaks the fast صيام رمضان مفطرات jeûne ramadan',
        desc: {
            en: 'The virtues of the month, the rulings of the fast, who is excused, the night prayer, the last ten nights and Laylat al-Qadr.',
            ar: 'فضائل الشهر، وأحكام الصيام، وأصحاب الأعذار، والقيام، والعشر الأواخر وليلة القدر.',
            fr: 'Les mérites du mois, les règles du jeûne, les excusés, la prière de nuit, les dix dernières nuits et Laylat al-Qadr.'
        }
    },
    {
        id: 'suhur', path: '/as-suhur-wal-iftar/', icon: 'bakery_dining', color: '#894a96', group: 'fasting',
        name: { en: 'Suhur and iftar', ar: 'السحور والإفطار', fr: 'Souhour et iftar' },
        desc: {
            en: 'The time left for the suhur and until the iftar, from your prayer times, and the Sunnah of the suhur.',
            ar: 'الوقت الباقي للسحور وحتى الإفطار من مواقيتك، وسنن السحور.',
            fr: 'Le temps qui reste pour le souhour et jusqu’à l’iftar, d’après vos horaires, et la Sunna du souhour.'
        }
    },
    {
        id: 'qadr', path: '/surat-al-qadr/', icon: 'brightness_2', color: '#703479', group: 'fasting',
        name: { en: 'Surah al-Qadr', ar: 'سورة القدر', fr: 'Sourate al-Qadr' },
        desc: {
            en: 'The surah of the Night of Decree: its meaning, when to seek the night and what to say in it.',
            ar: 'سورة ليلة القدر: معانيها، ومتى تُتحرّى الليلة، وما يقال فيها.',
            fr: 'La sourate de la Nuit du Destin : son sens, quand chercher la nuit et quoi y dire.'
        }
    },
    {
        id: 'siyam', path: '/siyam-at-tatawwu/', icon: 'no_meals', color: '#99439d', group: 'fasting',
        name: { en: 'Voluntary fasting', ar: 'صيام التطوع', fr: 'Jeûnes surérogatoires' },
        desc: {
            en: 'The recommended and forbidden fasting days of the coming year, with their sources.',
            ar: 'أيام الصيام المستحبة والمنهي عنها في العام القادم، مع مصادرها.',
            fr: 'Les jours de jeûne recommandés et interdits de l’année à venir, avec leurs sources.'
        }
    },
    {
        id: 'ashura', path: '/yawm-ashura/', icon: 'sailing', color: '#2c8fab', group: 'months',
        name: { en: 'The day of Ashura', ar: 'يوم عاشوراء', fr: 'Le jour de ʿAchoura' },
        keywords: 'ashura ashoura achoura tasua ninth tenth muharram fasting musa moses pharaoh عاشوراء تاسوعاء صيام عاشوراء موسى فرعون achoura jeûne',
        desc: {
            en: 'The 10th of Muharram: the day Musa was saved, fasting it with the 9th, its reward of a year, and what is not established.',
            ar: 'العاشر من محرم: يوم نجاة موسى، وصيامه مع التاسع، وأجره تكفير سنة، وما لم يثبت.',
            fr: 'Le 10 de Mouharram : le jour où Moussa fut sauvé, le jeûner avec le 9, sa récompense d’une année, et ce qui n’est pas établi.'
        }
    },
    {
        id: 'shahrhijja', path: '/shahr-dhi-al-hijja/', icon: 'celebration', color: '#9a6a2a', group: 'months',
        name: { en: '12 · The month of Dhu al-Hijja', ar: '١٢ · شهر ذي الحجة', fr: '12 · Le mois de Dhou al-Hijja' },
        keywords: 'dhul hijjah dhu al hijja zulhijja month hajj arafah eid adha tashriq ذو الحجة ذي الحجة عرفة عيد الأضحى التشريق mois dhou hijja',
        desc: {
            en: 'The last month: the ten days, ʿArafa, Eid and the sacrifice, the days of tashriq, the Farewell Hajj, and the end of the year.',
            ar: 'الشهر الأخير: العشر، وعرفة، والعيد والأضحية، وأيام التشريق، وحجة الوداع، وختام العام.',
            fr: 'Le dernier mois : les dix jours, ʿArafa, l’Aïd et le sacrifice, les jours de tachriq, le Hajj d’adieu, et la fin de l’année.'
        }
    },
    {
        id: 'dhulqada', path: '/shahr-dhi-al-qada/', icon: 'shield', color: '#7a4a4a', group: 'months',
        name: { en: '11 · The month of Dhu al-Qaʿda', ar: '١١ · شهر ذي القعدة', fr: '11 · Le mois de Dhou al-Qaʿda' },
        keywords: 'dhul qadah dhu al qida zulqada month sacred umrah hudaybiyyah ذو القعدة ذي القعدة شهر حرام عمرة الحديبية mois dhou qaada',
        desc: {
            en: 'The eleventh month: a sacred month, the month of the Prophet’s ﷺ ʿumras and al-Hudaybiyya, and getting ready for Hajj and the sacrifice.',
            ar: 'الشهر الحادي عشر: شهر حرام، شهر عُمَر النبي ﷺ والحديبية، والاستعداد للحج والأضحية.',
            fr: 'Le onzième mois : un mois sacré, celui des ʿoumras du Prophète ﷺ et d’al-Houdaybiya, et se préparer au Hajj et au sacrifice.'
        }
    },
    {
        id: 'shawwal', path: '/shahr-shawwal/', icon: 'looks_6', color: '#8a5a7a', group: 'months',
        name: { en: '10 · The month of Shawwal', ar: '١٠ · شهر شوال', fr: '10 · Le mois de Chawwal' },
        keywords: 'shawwal shawal month six days fasting marriage uhud شوال ست من شوال الزواج أحد mois chawwal six jours',
        desc: {
            en: 'The tenth month: the six days of fasting, marrying in Shawwal, the first month of Hajj, Uhud and the Trench.',
            ar: 'الشهر العاشر: صيام الست، والزواج في شوال، وأول أشهر الحج، وأحد والخندق.',
            fr: 'Le dixième mois : les six jours de jeûne, se marier en Chawwal, le premier mois du Hajj, Ouhoud et la Tranchée.'
        }
    },
    {
        id: 'shahrramadan', path: '/shahr-ramadan/', icon: 'nights_stay', color: '#3a5a8a', group: 'months',
        name: { en: '09 · The month of Ramadan', ar: '٠٩ · شهر رمضان', fr: '09 · Le mois de Ramadan' },
        keywords: 'ramadan ramazan month badr conquest mecca fath quran رمضان شهر بدر فتح مكة نزول القرآن mois ramadan',
        desc: {
            en: 'The ninth month: the Quran sent down, its virtues, Badr and the conquest of Mecca, with the fasting guide and tools.',
            ar: 'الشهر التاسع: نزول القرآن، وفضائله، وبدر وفتح مكة، مع دليل الصيام وأدواته.',
            fr: 'Le neuvième mois : la descente du Coran, ses mérites, Badr et la conquête de La Mecque, avec le guide du jeûne et ses outils.'
        }
    },
    {
        id: 'jumada2', path: '/shahr-jumada-al-akhira/', icon: 'person', color: '#6a5a8a', group: 'months',
        name: { en: '06 · The month of Jumada al-Akhira', ar: '٠٦ · شهر جمادى الآخرة', fr: '06 · Le mois de Joumada al-Akhira' },
        keywords: 'jumada al akhira jumada al thani jumadal akhir month abu bakr جمادى الآخرة جمادى الثانية أبو بكر mois joumada',
        desc: {
            en: 'The sixth month: the death of Abu Bakr, and getting ready for Rajab, Shaʿban and Ramadan.',
            ar: 'الشهر السادس: وفاة أبي بكر، والاستعداد لرجب وشعبان ورمضان.',
            fr: 'Le sixième mois : la mort d’Abou Bakr, et se préparer à Rajab, Chaʿban et Ramadan.'
        }
    },
    {
        id: 'jumada1', path: '/shahr-jumada-al-ula/', icon: 'thermostat', color: '#4a6f8a', group: 'months',
        name: { en: '05 · The month of Jumada al-Ula', ar: '٠٥ · شهر جمادى الأولى', fr: '05 · Le mois de Joumada al-Oula' },
        keywords: 'jumada al ula jumada al awwal jumadal oula month muta mutah جمادى الأولى مؤتة mois joumada',
        desc: {
            en: 'The fifth month: its name, and the battle of Muʾta with its three leaders.',
            ar: 'الشهر الخامس: تسميته، وغزوة مؤتة وأمراؤها الثلاثة.',
            fr: 'Le cinquième mois : son nom, et la bataille de Mouʾta et ses trois chefs.'
        }
    },
    {
        id: 'rabi2', path: '/shahr-rabi-al-akhir/', icon: 'eco', color: '#5a8a4a', group: 'months',
        name: { en: '04 · The month of Rabiʿ al-Akhir', ar: '٠٤ · شهر ربيع الآخر', fr: '04 · Le mois de Rabiʿ al-Akhir' },
        keywords: 'rabi al akhir rabi al thani rabiul akhir month ربيع الآخر ربيع الثاني mois rabi thani',
        desc: {
            en: 'The fourth month, for the steady deeds: your daily wird, one small habit kept until Ramadan, and fasts to make up.',
            ar: 'الشهر الرابع، للعمل الدائم: وردك اليومي، وعادة صغيرة تلزمها حتى رمضان، وقضاء ما فاتك.',
            fr: 'Le quatrième mois, pour les œuvres régulières : ton wird quotidien, une petite habitude gardée jusqu’au Ramadan, et les jeûnes à rattraper.'
        }
    },
    {
        id: 'rabi1', path: '/shahr-rabi-al-awwal/', icon: 'auto_awesome', color: '#4a7f9a', group: 'months',
        name: { en: '03 · The month of Rabiʿ al-Awwal', ar: '٠٣ · شهر ربيع الأول', fr: '03 · Le mois de Rabiʿ al-Awwal' },
        keywords: 'rabi al awwal rabiul awal month mawlid milad birth prophet ربيع الأول مولد النبي المولد النبوي mois rabi mawlid naissance prophète',
        desc: {
            en: 'The month of the Prophet’s ﷺ birth, his arrival in Medina and his death; fasting Monday, and the scholars on the mawlid.',
            ar: 'شهر مولد النبي ﷺ وقدومه المدينة ووفاته، وصيام الاثنين، وأقوال العلماء في المولد.',
            fr: 'Le mois de la naissance du Prophète ﷺ, de son arrivée à Médine et de sa mort ; le jeûne du lundi, et les savants sur le mawlid.'
        }
    },
    {
        id: 'shahrsafar', path: '/shahr-safar/', icon: 'air', color: '#8a7a3a', group: 'months',
        name: { en: '02 · The month of Safar', ar: '٠٢ · شهر صفر', fr: '02 · Le mois de Safar' },
        keywords: 'safar month hijri bad luck omen superstition last wednesday صفر شهر شؤم تشاؤم الأربعاء الأخير mois safar malchance',
        desc: {
            en: 'The second month: no bad luck in Safar, its events, and what is not established, like the last Wednesday.',
            ar: 'الشهر الثاني: لا شؤم في صفر، وأحداثه، وما لا يثبت كالأربعاء الأخير.',
            fr: 'Le deuxième mois : pas de malchance en Safar, ses événements, et ce qui n’est pas établi, comme le dernier mercredi.'
        }
    },
    {
        id: 'rajab', path: '/shahr-rajab/', icon: 'park', color: '#905187', group: 'months',
        name: { en: '07 · The month of Rajab', ar: '٠٧ · شهر رجب', fr: '07 · Le mois de Rajab' },
        desc: {
            en: 'A sacred month: a daily and weekly programme of legislated deeds, sowing for Ramadan, and what is not established about Rajab.',
            ar: 'شهر حرام: برنامج يومي وأسبوعي من العبادات المشروعة، والزرع لرمضان، وما لم يثبت في رجب.',
            fr: 'Un mois sacré : un programme quotidien et hebdomadaire d’actes légiférés, semer pour le Ramadan, et ce qui n’est pas établi sur Rajab.'
        }
    },
    {
        id: 'shaban', path: '/shahr-shaban/', icon: 'water_drop', color: '#743966', group: 'months',
        name: { en: '08 · The month of Shaʿban', ar: '٠٨ · شهر شعبان', fr: '08 · Le mois de Chaʿban' },
        desc: {
            en: 'The month people neglect: fasting much of it, a daily and weekly programme, the night of mid-Shaʿban and clean hearts, supplications, and getting ready for Ramadan.',
            ar: 'شهر يغفل عنه الناس: الإكثار من الصيام، وبرنامج يومي وأسبوعي، وليلة النصف وتصفية القلوب، وأدعية، والاستعداد لرمضان.',
            fr: 'Le mois que les gens négligent : jeûner une grande partie, un programme quotidien et hebdomadaire, la nuit de la mi-Chaʿban et des cœurs purs, des invocations, et se préparer au Ramadan.'
        }
    },
    {
        id: 'hajj', path: '/al-hajj/', icon: 'terrain', color: '#7f692f', group: 'hajj',
        name: { en: 'Hajj', ar: 'الحج', fr: 'Le Hajj' },
        keywords: 'hajj pilgrimage steps rites manasik حج مناسك pèlerinage rites',
        desc: {
            en: 'The days of Hajj step by step, what Hajj is and teaches, what ihram forbids, and a checklist to prepare.',
            ar: 'أيام الحج خطوة خطوة، وما الحج ودروسه، ومحظورات الإحرام، وقائمة للتجهيز.',
            fr: 'Les jours du Hajj pas à pas, ce qu’il est et enseigne, les interdits de l’ihram et une liste pour se préparer.'
        }
    },
    {
        id: 'umrah', path: '/al-umra/', icon: 'autorenew', color: '#978930', group: 'hajj',
        name: { en: 'Umrah', ar: 'العمرة', fr: 'La ʿOmra' },
        desc: {
            en: 'The Umrah step by step, from ihram and the talbiya to tawaf, saʿi and cutting the hair, and what ihram forbids.',
            ar: 'العمرة خطوة خطوة: من الإحرام والتلبية إلى الطواف والسعي والحلق، ومحظورات الإحرام.',
            fr: 'La ʿOmra pas à pas, de l’ihram et la talbiya au tawaf, au saʿi et à la coupe des cheveux, et les interdits de l’ihram.'
        }
    },
    {
        id: 'hajjmara', path: '/hajj-al-mara/', icon: 'woman', color: '#8b7a35', group: 'hajj',
        name: { en: 'Hajj and Umrah for women', ar: 'حج المرأة وعمرتها', fr: 'Hajj et ʿOmra pour les femmes' },
        keywords: 'women hajj umrah mahram ihram period menses tawaf ifada farewell crowds حج المرأة محرم إحرام حيض طواف الإفاضة الوداع femmes hajj omra mahram règles tawaf',
        desc: {
            en: 'What is particular to women: the mahram, ihram and clothing, a period during the rites, tawaf al-ifada and the farewell, the crowds and the hair.',
            ar: 'ما يخص المرأة: المحرم، والإحرام واللباس، والحيض في أثناء المناسك، وطواف الإفاضة والوداع، والزحام والتقصير.',
            fr: 'Ce qui est propre aux femmes : le mahram, l’ihram et les vêtements, les règles pendant les rites, le tawaf al-ifada et l’adieu, la foule et les cheveux.'
        }
    },
    {
        id: 'eid', path: '/takbirat-al-id/', icon: 'celebration', color: '#a83856', group: 'eid',
        name: { en: 'Eid takbir', ar: 'تكبيرات العيد', fr: 'Takbir de l’Aïd' },
        desc: {
            en: 'The takbir of the two Eids, when to say it, with a counter.',
            ar: 'تكبيرات العيدين ووقتها، مع عدّاد.',
            fr: 'Le takbir des deux Aïds, quand le dire, avec un compteur.'
        }
    },
    {
        id: 'fitr', path: '/id-al-fitr/', icon: 'redeem', color: '#7d3159', group: 'eid',
        name: { en: 'Eid al-Fitr', ar: 'عيد الفطر', fr: 'L’Aïd al-Fitr' },
        desc: {
            en: 'The rituals in order: zakat al-fitr, takbir, ghusl, dates, the prayer, another way home, and the six days of Shawwal.',
            ar: 'السنن بالترتيب: زكاة الفطر، والتكبير، والغسل، والتمرات، والصلاة، ومخالفة الطريق، وست من شوال.',
            fr: 'Les rites dans l’ordre : zakat al-fitr, takbir, ghousl, dattes, la prière, un autre chemin, et les six jours de Chawwal.'
        }
    },
    {
        id: 'adha', path: '/id-al-adha/', icon: 'festival', color: '#a23f69', group: 'eid',
        name: { en: 'Eid al-Adha', ar: 'عيد الأضحى', fr: 'L’Aïd al-Adha' },
        desc: {
            en: 'The ten days of Dhu al-Hijja, ʿArafa, the day of sacrifice and the days of Tashriq, with a checklist.',
            ar: 'العشر من ذي الحجة، ويوم عرفة، ويوم النحر، وأيام التشريق، مع قائمة.',
            fr: 'Les dix jours de Dhou al-Hijja, ʿArafa, le jour du sacrifice et les jours de Tachriq, avec une liste.'
        }
    },
    {
        id: 'eidprayer', path: '/salat-al-idayn/', icon: 'diversity_2', color: '#8f3854', group: 'eid',
        name: { en: 'The two Eid prayers', ar: 'صلاة العيدين', fr: 'La prière des deux Aïds' },
        desc: {
            en: 'Eid al-Fitr and Eid al-Adha: the sunnah of the morning, the prayer step by step with its takbirat, and what differs between the two days.',
            ar: 'عيد الفطر وعيد الأضحى: سنن الصباح، والصلاة خطوة خطوة بتكبيراتها، والفرق بين العيدين.',
            fr: 'L’Aïd al-Fitr et l’Aïd al-Adha : la sunna du matin, la prière pas à pas avec ses takbirs, et ce qui diffère entre les deux jours.'
        }
    },
    {
        id: 'udhiya', path: '/al-udhiya/', icon: 'pets', color: '#822b4c', group: 'eid',
        name: { en: 'The Eid sacrifice', ar: 'الأضحية', fr: 'Le sacrifice de l’Aïd' },
        desc: {
            en: 'How to sacrifice: the ruling, the ten days, which animal and age, the defects, the time, slaughtering with excellence and sharing the meat.',
            ar: 'كيف تضحّي: الحكم، والعشر، وأي بهيمة وسنّها، والعيوب، والوقت، والذبح بإحسان، وتوزيع اللحم.',
            fr: 'Comment sacrifier : le statut, les dix jours, quel animal et quel âge, les défauts, le moment, égorger avec excellence et partager la viande.'
        }
    },
    {
        id: 'hidaya', path: '/maratib-al-hidaya/', icon: 'stairs', color: '#3a6a7a', group: 'faith',
        name: { en: 'The ten levels of guidance', ar: 'مراتب الهداية العشر', fr: 'Les dix degrés de la guidée' },
        keywords: 'guidance hidaya levels ten ibn al qayyim madarij salikin muhaddath inspiration ilham dream wahy taklim هداية مراتب الهداية العشر ابن القيم مدارج السالكين التحديث الإلهام الرؤيا الإفهام البيان guidée degrés inspiration rêve',
        desc: {
            en: 'After Ibn al-Qayyim: three levels for the prophets, then seven still given to believers, from understanding to the true dream, and how to climb them.',
            ar: 'على ما ذكره ابن القيم: ثلاث مراتب للأنبياء وسبع باقية للمؤمنين، من الإفهام إلى الرؤيا الصادقة، وكيف ترتقي فيها.',
            fr: 'D’après Ibn al-Qayyim : trois degrés pour les prophètes, puis sept encore donnés aux croyants, de la compréhension au rêve véridique, et comment les gravir.'
        }
    },
    {
        id: 'qalbiyya', path: '/al-arbaun-al-qalbiyya/', icon: 'favorite_border', color: '#7b4c6a', group: 'faith',
        name: { en: 'Forty hadiths of the heart', ar: 'الأربعون القلبية', fr: 'Quarante hadiths du cœur' },
        desc: {
            en: 'Forty hadiths about the heart: how it turns, what sickens and hardens it, its true richness, how to soften and heal it.',
            ar: 'أربعون حديثاً في القلب: تقلّبه، وما يمرضه ويقسّيه، وغناه الحقيقي، وكيف يرقّ ويُشفى.',
            fr: 'Quarante hadiths sur le cœur : ses retournements, ce qui le rend malade et dur, sa vraie richesse, comment l’attendrir et le guérir.'
        }
    },
    {
        id: 'qulubamal', path: '/amal-al-qulub/', icon: 'psychiatry', color: '#924f77', group: 'faith',
        name: { en: 'Works and ills of the heart', ar: 'أعمال القلوب ومفسداتها', fr: 'Œuvres et maux du cœur' },
        desc: {
            en: 'Sincerity, reliance, love, fear, hope, piety, contentment, gratitude, patience — and pride, desire, heedlessness, hypocrisy: their signs and cures.',
            ar: 'الإخلاص والتوكل والمحبة والخوف والرجاء والتقوى والرضا والشكر والصبر، والكبر والهوى والغفلة والنفاق: علاماتها وعلاجها.',
            fr: 'Sincérité, confiance, amour, crainte, espoir, piété, contentement, gratitude, patience — et orgueil, passion, insouciance, hypocrisie : signes et remèdes.'
        }
    },
    {
        id: 'qulub', path: '/tibb-al-qulub/', icon: 'health_and_safety', color: '#6c425a', group: 'faith',
        name: { en: 'Medicine of the hearts', ar: 'طب القلوب', fr: 'La médecine des cœurs' },
        desc: {
            en: 'The heart: its place, its kinds, its illnesses and their cures, its worship and its admonitions, in 201 articles (in Arabic).',
            ar: 'مكانة القلب وأنواعه وأمراضه ودواؤها، وعبادات القلب ومواعظه، في ٢٠١ مقالة.',
            fr: 'Le cœur : sa place, ses états, ses maladies et leurs remèdes, ses œuvres et ses exhortations, en 201 articles (en arabe).'
        }
    },
    {
        id: 'tazkiya', path: '/tazkiyat-an-nafs/', icon: 'nature', color: '#713d5e', group: 'faith',
        name: { en: 'Purifying the soul', ar: 'تزكية النفس', fr: 'Purifier l’âme' },
        desc: {
            en: 'The soul, self-accountability and the cure of its ailments, chapter by chapter, then 225 short rules (in Arabic).',
            ar: 'النفس ومحاسبتها وتربيتها ومعالجة آفاتها باباً باباً، ثم ٢٢٥ قاعدة وفائدة في التزكية.',
            fr: 'L’âme, l’examen de soi et la guérison de ses maux, chapitre par chapitre, puis 225 règles brèves (en arabe).'
        }
    },
    {
        id: 'sabr', path: '/as-sabr-war-rida/', icon: 'hourglass_top', color: '#485f7f', group: 'hardship',
        name: { en: 'Patience', ar: 'الصبر والرضا', fr: 'La patience' },
        desc: {
            en: 'Patience and contentment: verses, hadiths and sayings of the salaf, explained (in Arabic).',
            ar: 'آيات وأحاديث وأقوال السلف في الصبر والرضا، مع شرحها.',
            fr: 'La patience et le contentement : versets, hadiths et paroles des pieux prédécesseurs (en arabe).'
        }
    },
    {
        id: 'ibtila', path: '/al-ibtila/', icon: 'thunderstorm', color: '#44556a', group: 'hardship',
        name: { en: 'When hardship comes', ar: 'الابتلاء', fr: 'Quand l’épreuve arrive' },
        desc: {
            en: 'A hardship is a test from Allah, not a sign He has left you: not “why me?” but “inna lillah” and praise, the prophets who were tested, and the duʿas.',
            ar: 'المصيبة ابتلاء من الله لا علامة تخلٍّ: لا تقل «لماذا أنا؟» بل «إنا لله» واحمده، والأنبياء المبتلَون، والأدعية.',
            fr: 'L’épreuve est un test d’Allah, pas le signe qu’Il vous a laissé : pas « pourquoi moi ? » mais « inna lillah » et la louange, les prophètes éprouvés, et les invocations.'
        }
    },
    {
        id: 'rizq', path: '/qalaq-ar-rizq/', icon: 'account_balance_wallet', color: '#3e4f6f', group: 'hardship',
        name: { en: 'Worry about provision', ar: 'قلق الرزق', fr: 'L’inquiétude pour la subsistance' },
        desc: {
            en: 'Worried about money and tomorrow? Allah is the Provider: provision is written, take the means, and hold to what brings blessing.',
            ar: 'قلقٌ على المال والغد؟ الله هو الرزاق: الرزق مكتوب، فخذ بالأسباب والزم ما يجلب البركة.',
            fr: 'Inquiet pour l’argent et demain ? Allah est Celui qui pourvoit : la subsistance est écrite, prenez les moyens et tenez-vous à ce qui apporte la bénédiction.'
        }
    },
    {
        id: 'salaf', path: '/hayat-as-salaf/', icon: 'family_history', color: '#613d71', group: 'people',
        name: { en: 'The salaf in word and deed', ar: 'حياة السلف بين القول والعمل', fr: 'Les salaf, en paroles et en actes' },
        desc: {
            en: '2,345 sayings and deeds of the Companions and the early generations, in 172 topics: sincerity, fear, the Quran, the night… (in Arabic).',
            ar: '٢٣٤٥ قولاً وخبراً عن الصحابة والتابعين ومن بعدهم في ١٧٢ باباً: الإخلاص والخوف والقرآن وقيام الليل…',
            fr: '2 345 paroles et actes des Compagnons et des premières générations, en 172 thèmes : sincérité, crainte, le Coran, la nuit… (en arabe).'
        }
    },
    {
        id: 'nasiha', path: '/nasiha-wa-tadhkir/', icon: 'forum', color: '#814667', group: 'faith',
        name: { en: 'Advice', ar: 'نصيحة', fr: 'Conseil' },
        desc: {
            en: 'Sincere advice to read and pass on: holding fast to the Quran, the religion is nasiha and how to give it, Luqman to his son, al-Ghazali to his student.',
            ar: 'نصائح تُقرأ وتُبلَّغ: التعلّق بالقرآن، والدين النصيحة وآدابها، ووصايا لقمان لابنه، والغزالي لتلميذه.',
            fr: 'Des conseils à lire et transmettre : l’attachement au Coran, la religion c’est le conseil et comment le donner, Louqman à son fils, al-Ghazali à son élève.'
        }
    },
    {
        id: 'rijal', path: '/ar-rijal-fil-quran/', icon: 'male', color: '#4f4483', group: 'discover',
        name: { en: 'Men in the Quran', ar: 'الرجال في القرآن', fr: 'Des hommes dans le Coran' },
        desc: {
            en: '“Men whom no trade distracts” (24:37): the men the Quran praises, qiwama as a responsibility, what it means to be a man, and the 27 verses of the word.',
            ar: '﴿رِجَالٌ لَا تُلْهِيهِمْ تِجَارَةٌ﴾: الرجال الذين مدحهم القرآن، والقوامة مسؤولية، ومعنى الرجولة، والآيات السبع والعشرون للكلمة.',
            fr: '« Des hommes que nul commerce ne distrait » (24:37) : les hommes que loue le Coran, la qiwama comme responsabilité, ce qu’être un homme veut dire, et les 27 versets du mot.'
        }
    },
    {
        id: 'majmuat', path: '/adab-al-majmuat/', icon: 'chat', color: '#3a5a7a', group: 'character',
        name: { en: 'Group chat etiquette', ar: 'آداب المجموعات', fr: 'Les règles des groupes de discussion' },
        keywords: 'group chat whatsapp telegram groups forward screenshot gossip backbiting etiquette مجموعات واتساب قروب نشر غيبة آداب groupes whatsapp transférer médisance',
        desc: {
            en: 'Family, school and mosque groups: check before forwarding, backbiting in writing, privacy and screenshots, hours, and mixed groups.',
            ar: 'مجموعات العائلة والمدرسة والمسجد: التثبّت قبل النشر، والغيبة المكتوبة، والخصوصية، والأوقات، والمجموعات المختلطة.',
            fr: 'Groupes de famille, d’école et de mosquée : vérifier avant de transférer, la médisance écrite, la vie privée, les heures, et les groupes mixtes.'
        }
    },
    {
        id: 'tanammur', path: '/at-tanammur/', icon: 'mood_bad', color: '#8a4a4a', group: 'character',
        name: { en: 'Bullying', ar: 'التنمّر', fr: 'Le harcèlement' },
        keywords: 'bullying bully bullied cyberbullying mocking school children تنمر التنمر سخرية مدرسة harcèlement scolaire moquerie',
        desc: {
            en: 'Mockery and contempt are forbidden: if your child is bullied, if your child bullies, the one who watches, and online.',
            ar: 'السخرية والاحتقار محرّمان: إن تعرّض ولدك للتنمّر، وإن كان هو المتنمّر، والشاهد الصامت، والتنمّر الإلكتروني.',
            fr: 'La moquerie et le mépris sont interdits : si ton enfant est harcelé, s’il harcèle, celui qui regarde, et en ligne.'
        }
    },
    {
        id: 'amana', path: '/al-amana-wal-ahd/', icon: 'verified_user', color: '#3a6b5a', group: 'character',
        name: { en: 'Trust and keeping promises', ar: 'الأمانة والوفاء بالعهد', fr: 'La confiance et la parole tenue' },
        keywords: 'amana trust trustworthy promise keep word appointment secret betray hypocrite أمانة وعد عهد وفاء موعد سر خيانة منافق confiance promesse parole secret',
        desc: {
            en: 'What the amana covers, the signs of the hypocrite, promises and appointments, secrets, and trust at work.',
            ar: 'ما تشمله الأمانة، وآية المنافق، والوعد والموعد، والأسرار، والأمانة في العمل.',
            fr: 'Ce que couvre l’amana, les signes de l’hypocrite, promesses et rendez-vous, les secrets, et la confiance au travail.'
        }
    },
    {
        id: 'atas', path: '/al-atas-wat-tathaub/', icon: 'air', color: '#4f7a8a', group: 'character',
        name: { en: 'Sneezing and yawning', ar: 'العطاس والتثاؤب', fr: 'L’éternuement et le bâillement' },
        keywords: 'sneeze sneezing yawn yawning yarhamuk allah alhamdulillah عطاس عطس تشميت يرحمك الله تثاؤب éternuement bâillement',
        desc: {
            en: 'What to say when you sneeze and how to answer, when not to answer, sneezing again and again, and holding back a yawn.',
            ar: 'ما يقول العاطس وكيف يُرد عليه، ومتى لا يُشمَّت، وتكرار العطاس، وكظم التثاؤب.',
            fr: 'Que dire quand on éternue et comment répondre, quand ne pas répondre, éternuer à répétition, et retenir un bâillement.'
        }
    },
    {
        id: 'akhlaq', path: '/al-akhlaq-wal-adat-al-hasana/', icon: 'self_improvement', color: '#744339', group: 'character',
        name: { en: 'Good character & habits', ar: 'الأخلاق والعادات الحسنة', fr: 'Bon caractère et bonnes habitudes' },
        desc: {
            en: 'Islam as character and discipline brought by the Prophet ﷺ: a day in order, the tongue, people, cleanliness — and habits to build.',
            ar: 'الإسلام خُلقٌ وانضباط جاء به النبي ﷺ: يوم منظّم، واللسان، والناس، والنظافة، وعادات تبنيها.',
            fr: 'L’islam, caractère et discipline apportés par le Prophète ﷺ : une journée en ordre, la langue, les gens, la propreté — et des habitudes à construire.'
        }
    },
    {
        id: 'suhba', path: '/as-suhba/', icon: 'groups', color: '#8a6aa8', group: 'character',
        name: { en: 'Friendship', ar: 'الصحبة', fr: 'L’amitié' },
        keywords: 'friends friendship companions company brotherhood love for Allah أصدقاء صديق رفقة جليس الأخوة الحب في الله amis amitié compagnie fraternité',
        desc: {
            en: '“A man is upon the religion of his friend”: choosing friends, loving for Allah, a friend’s rights, and the friend who leads astray.',
            ar: '«المرء على دين خليله»: اختيار الأصحاب، والحب في الله، وحقوق الصاحب، وصاحب السوء.',
            fr: '« L’homme suit la religion de son ami » : choisir ses amis, aimer pour Allah, les droits de l’ami, et l’ami qui égare.'
        }
    },
    {
        id: 'islah', path: '/islah-dhat-al-bayn/', icon: 'handshake', color: '#7d63a0', group: 'character',
        name: { en: 'Making peace', ar: 'إصلاح ذات البين', fr: 'Faire la paix' },
        keywords: 'reconciliation quarrel dispute conflict boycott peace mediation صلح خصام هجر نزاع مصالحة réconciliation dispute conflit paix médiation',
        desc: {
            en: 'Better in rank than fasting and charity: the three-day limit, words that mend, how to go about it, and peace in families.',
            ar: 'أفضل من درجة الصيام والصدقة: لا هجر فوق ثلاث، وكلام يصلح، وكيف تصلح، والصلح في الأسر.',
            fr: 'Supérieur en rang au jeûne et à l’aumône : pas plus de trois jours, des mots qui réparent, comment s’y prendre, et la paix dans les familles.'
        }
    },
    {
        id: 'khawatir', path: '/tatyib-al-khawatir/', icon: 'sentiment_satisfied', color: '#96664a', group: 'character',
        name: { en: 'Mending hearts', ar: 'تطييب الخواطر', fr: 'Réconforter les cœurs' },
        desc: {
            en: 'Comforting the broken-hearted: how the Prophet ﷺ did it, the poor, the afflicted and workers far from home, and eight ways to mend hearts.',
            ar: 'جبر خواطر المنكسرين: كيف كان النبي ﷺ يواسي، والفقراء وأهل المصائب والعمال الغرباء، وثماني وسائل لتطييب النفوس.',
            fr: 'Réconforter les cœurs brisés : comment le Prophète ﷺ le faisait, les pauvres, les éprouvés et les travailleurs loin de chez eux, et huit façons d’y parvenir.'
        }
    },
    {
        id: 'lisan', path: '/hifz-al-lisan/', icon: 'voice_over_off', color: '#8b4b3c', group: 'character',
        name: { en: 'Guarding the tongue', ar: 'حفظ اللسان', fr: 'Garder sa langue' },
        desc: {
            en: 'Speak good or stay silent: backbiting, tale-carrying, lying, and how to repair it.',
            ar: 'قل خيرًا أو اصمت: الغيبة والنميمة والكذب، وكيف تصلح ما أفسد اللسان.',
            fr: 'Dire du bien ou se taire : médisance, colportage, mensonge, et comment réparer.'
        }
    },
    {
        id: 'basar', path: '/ghadd-al-basar/', icon: 'visibility_off', color: '#965a4a', group: 'character',
        name: { en: 'Lowering the gaze', ar: 'غض البصر', fr: 'Baisser le regard' },
        desc: {
            en: 'The command for men and women, the first glance and the second, why the eye matters, the gaze in the age of screens, and turning back after a slip.',
            ar: 'الأمر للرجال والنساء، والنظرة الأولى والثانية، ولماذا العين، والبصر في زمن الشاشات، والرجوع بعد الزلّة.',
            fr: 'L’ordre pour les hommes et les femmes, le premier regard et le second, pourquoi l’œil compte, le regard à l’ère des écrans, et revenir après un faux pas.'
        }
    },
    {
        id: 'kabair', path: '/al-kabair/', icon: 'warning', color: '#474966', group: 'sins',
        name: { en: 'The major sins', ar: 'الكبائر', fr: 'Les grands péchés' },
        desc: {
            en: 'What makes a sin major, the seven that destroy, the major sins with their proofs, and the way back.',
            ar: 'ما الكبيرة، والسبع الموبقات، والكبائر بأدلتها، وطريق العودة.',
            fr: 'Ce qui fait un grand péché, les sept destructeurs, les grands péchés avec leurs preuves, et le chemin du retour.'
        }
    },
    {
        id: 'muharramat', path: '/al-muharramat/', icon: 'block', color: '#5e5c84', group: 'sins',
        name: { en: 'The forbidden', ar: 'المحرّمات', fr: 'Les interdits' },
        desc: {
            en: 'What Allah has forbidden, each with its proof: food and drink, money, words, the gaze and the body, dealings.',
            ar: 'ما حرّم الله مع دليله: الطعام والشراب، والمال، واللسان، والنظر والجسد، والمعاملة.',
            fr: 'Ce qu’Allah a interdit, avec sa preuve : nourriture et boisson, argent, paroles, regard et corps, relations.'
        }
    },
    {
        id: 'zina', path: '/khatar-az-zina/', icon: 'do_not_step', color: '#565275', group: 'sins',
        name: { en: 'Do not come near zina', ar: 'ولا تقربوا الزنى', fr: 'N’approchez pas la fornication' },
        desc: {
            en: '“Do not come near”: the doors that lead to it (the gaze, screens, seclusion), guarding yourself, marriage, and repentance.',
            ar: '«وَلَا تَقْرَبُوا»: الأبواب الموصلة إليه (النظر والشاشات والخلوة)، والتحصّن، والزواج، والتوبة.',
            fr: '« N’approchez pas » : les portes qui y mènent (le regard, les écrans, l’isolement), se protéger, le mariage, et le repentir.'
        }
    },
    {
        id: 'khamr', path: '/al-khamr-wal-mukhaddirat/', icon: 'do_not_disturb_on', color: '#5f558b', group: 'sins',
        name: { en: 'Alcohol and drugs', ar: 'الخمر والمخدرات', fr: 'L’alcool et les drogues' },
        desc: {
            en: 'Every intoxicant is forbidden: how wine was forbidden, drugs and harm, and getting free with treatment and the help of Allah.',
            ar: 'كل مسكر حرام: كيف حُرّمت الخمر، والمخدرات والضرر، وطريق التحرّر بالعلاج وعون الله.',
            fr: 'Tout enivrant est interdit : comment le vin fut interdit, les drogues et le mal, et se libérer par les soins et l’aide d’Allah.'
        }
    },
    {
        id: 'zulm', path: '/az-zulm/', icon: 'pan_tool', color: '#45426c', group: 'sins',
        name: { en: 'Injustice', ar: 'الظلم', fr: 'L’injustice' },
        desc: {
            en: 'Darkness on the Day of Resurrection: its three kinds, injustice close to home, the prayer of the wronged, and giving rights back.',
            ar: 'ظلمات يوم القيامة: أنواعه الثلاثة، والظلم القريب منا، ودعوة المظلوم، وردّ الحقوق.',
            fr: 'Ténèbres au Jour de la Résurrection : ses trois formes, l’injustice tout près de nous, l’invocation de l’opprimé, et rendre les droits.'
        }
    },
    {
        id: 'sihr', path: '/as-sihr-wal-kahana/', icon: 'crisis_alert', color: '#4e4766', group: 'sins',
        name: { en: 'Sorcery and fortune-telling', ar: 'السحر والكهانة', fr: 'Sorcellerie et divination' },
        desc: {
            en: 'Sorcery, fortune-tellers, horoscopes, amulets and omens: their ruling, protection by the adhkar, and the lawful ruqya.',
            ar: 'السحر والكهّان والأبراج والتمائم والتطيّر: حكمها، والتحصّن بالأذكار، والرقية الشرعية.',
            fr: 'Sorcellerie, devins, horoscopes, amulettes et présages : leur règle, la protection par les invocations, et la roqya légale.'
        }
    },
    {
        id: 'saghair', path: '/as-saghair-wal-mukaffirat/', icon: 'scatter_plot', color: '#4c4c7b', group: 'sins',
        name: { en: 'Small sins and their expiation', ar: 'الصغائر والمكفّرات', fr: 'Les petits péchés et leur expiation' },
        desc: {
            en: 'How small sins add up and mark the heart, what makes them great, and what wipes them away: wudu, the prayers, Friday, Ramadan…',
            ar: 'كيف تجتمع الصغائر وتسوّد القلب، وما يعظّمها، وما يكفّرها: الوضوء والصلوات والجمعة ورمضان…',
            fr: 'Comment les petits péchés s’additionnent et marquent le cœur, ce qui les grossit, et ce qui les efface : ablutions, prières, vendredi, Ramadan…'
        }
    },
    {
        id: 'saliha', path: '/az-zawja-as-saliha/', icon: 'auto_awesome', color: '#8a5a6a', group: 'home',
        name: { en: 'The righteous wife', ar: 'الزوجة الصالحة', fr: 'L’épouse pieuse' },
        keywords: 'righteous wife good wife pious wife saliha best enjoyment world marriage happiness الزوجة الصالحة المرأة الصالحة خير متاع الدنيا السعادة فاظفر بذات الدين زوجة épouse pieuse femme vertueuse mariage bonheur',
        desc: {
            en: '“The best enjoyment of this world”: choosing her for her religion, what makes her righteous, Khadija, Fatima and Asiya, and the husband who helps her.',
            ar: '«خير متاع الدنيا»: اختيارها لدينها، وصفاتها في القرآن والسنة، وخديجة وفاطمة وآسية، والزوج الذي يعينها.',
            fr: '« La meilleure jouissance de ce monde » : la choisir pour sa religion, ce qui la rend pieuse, Khadija, Fatima et Asiya, et le mari qui l’aide.'
        }
    },
    {
        id: 'masruf', path: '/al-atfal-wal-mal/', icon: 'account_balance_wallet', color: '#6a7a3a', group: 'home',
        name: { en: 'Children and money', ar: 'الأطفال والمال', fr: 'Les enfants et l’argent' },
        keywords: 'pocket money allowance children kids money saving spending budget المصروف الأطفال المال الادخار الإنفاق argent de poche enfants épargne',
        desc: {
            en: 'Pocket money by age, spending, saving and giving, earning a little, and responsibility that grows with judgement.',
            ar: 'المصروف بحسب العمر، والإنفاق والادخار والصدقة، والكسب، ومسؤولية تكبر مع الرشد.',
            fr: 'L’argent de poche selon l’âge, dépenser, épargner et donner, gagner un peu, et une responsabilité qui grandit avec le jugement.'
        }
    },
    {
        id: 'labusalli', path: '/ibni-la-yusalli/', icon: 'sentiment_dissatisfied', color: '#4a6a8a', group: 'home',
        name: { en: 'My child doesn’t pray', ar: 'ابني لا يصلي', fr: 'Mon enfant ne prie pas' },
        keywords: 'child not praying son daughter stopped praying teenager prayer kids salah ابني لا يصلي ابنتي ترك الصلاة الأبناء الصلاة المراهق enfant ne prie pas adolescent prière',
        desc: {
            en: 'Command and be patient: why children stop praying, what helps at each age, what to avoid, and the duʿa.',
            ar: 'وأمر أهلك بالصلاة واصطبر: لماذا ينقطع الأبناء، وما يُعين في كل عمر، وما تتجنّبه، والدعاء.',
            fr: 'Ordonne et sois patient : pourquoi les enfants arrêtent de prier, ce qui aide à chaque âge, ce qu’il faut éviter, et l’invocation.'
        }
    },
    {
        id: 'inlaws', path: '/ahl-az-zawjayn/', icon: 'diversity_3', color: '#7a5a4a', group: 'home',
        name: { en: 'In-laws', ar: 'الأصهار وأهل الزوجين', fr: 'La belle-famille' },
        keywords: 'in laws inlaws mother in law father in law brother in law hamw family of husband wife أهل الزوج أهل الزوجة الحماة الحمو الأصهار الكنة belle-famille belle-mère beau-frère',
        desc: {
            en: 'Kindness to the spouse’s parents, his mother and his wife, a home of her own, “the in-law is death”, and solving conflicts.',
            ar: 'الإحسان إلى أهل الزوج والزوجة، وأمه وزوجته، والمسكن المستقل، و«الحمو الموت»، وحل الخلافات.',
            fr: 'La bonté envers les parents du conjoint, sa mère et sa femme, un logement à soi, « le beau-frère, c’est la mort », et résoudre les conflits.'
        }
    },
    {
        id: 'hijabguide', path: '/al-hijab/', icon: 'checkroom', color: '#7a4a6a', group: 'home',
        name: { en: 'Wearing the hijab', ar: 'الحجاب: ستر الرأس والبدن', fr: 'Porter le hijab' },
        keywords: 'hijab hijaab headscarf scarf khimar jilbab niqab cover head body awra modest dress women veil حجاب خمار جلباب نقاب ستر العورة لباس المرأة hijab voile foulard jilbab niqab pudeur',
        desc: {
            en: 'Covering the head and the body: the command in the Quran, the two views on the face and hands, the conditions of the dress, before whom, and how to start.',
            ar: 'ستر الرأس والبدن: الأمر به في القرآن، والقولان في الوجه والكفين، وشروط اللباس، وأمام من، وكيف تبدئين.',
            fr: 'Couvrir la tête et le corps : le commandement du Coran, les deux avis sur le visage et les mains, les conditions de la tenue, devant qui, et comment commencer.'
        }
    },
    {
        id: 'khushuna', path: '/at-tarbiya-ala-al-khushuna/', icon: 'hiking', color: '#6b5a3a', group: 'home',
        name: { en: 'No soft living: raising children tough', ar: 'اخشوشنوا: التربية على الخشونة', fr: 'Pas de vie molle : élever des enfants endurants' },
        keywords: 'ikhshawshinu ikhchawchinou toughen tough raising children soft living pampering spoil spoiled luxury tanaum eloquence fasaha strong اخشوشنوا تمعددوا التنعم الترف الخشونة الدلال تدليل الفصاحة تربية الأبناء enfants gâtés endurcir éloquence',
        desc: {
            en: 'Beware of soft living: the simple life of the Sunnah, ʿUmar’s “ikhshawshinu”, strong bodies and eloquent tongues, practical ideas, and not harshness.',
            ar: 'إياكم والتنعم: بساطة العيش في السنة، و«اخشوشنوا» عمر، وقوة البدن وفصاحة اللسان، وأفكار عملية، بلا قسوة.',
            fr: 'Gardez-vous de la vie molle : la vie simple de la Sunna, le « ikhchawchinou » de ʿOumar, des corps forts et des langues éloquentes, des idées pratiques, sans dureté.'
        }
    },
    {
        id: 'siqt', path: '/as-siqt/', icon: 'favorite_border', color: '#8a5a6b', group: 'home',
        name: { en: 'Miscarriage and stillbirth', ar: 'الإسقاط وفقد الجنين', fr: 'Fausse couche et enfant mort-né' },
        keywords: 'miscarriage stillbirth pregnancy loss baby death grief nifas bleeding إسقاط إجهاض سقط فقد الجنين نفاس fausse couche deuil',
        desc: {
            en: 'Comfort and rulings after losing a pregnancy: the bleeding, the funeral prayer and the name by stage, and the promises for grieving parents.',
            ar: 'مواساة وأحكام بعد فقد الحمل: الدم، والصلاة على السقط وتسميته بحسب المرحلة، وما وُعد به الوالدان المحتسبان.',
            fr: 'Réconfort et règles après la perte d’une grossesse : le saignement, la prière funéraire et le nom selon le stade, et les promesses pour les parents endeuillés.'
        }
    },
    {
        id: 'intizar', path: '/intizar-al-walad/', icon: 'spa', color: '#5a8a6b', group: 'home',
        name: { en: 'Waiting for a child', ar: 'انتظار الولد', fr: 'Attendre un enfant' },
        keywords: 'infertility trying to conceive ttc waiting child baby ivf dua for children barren zakariya عقم انتظار الولد الإنجاب أطفال الأنابيب دعاء الذرية infertilité enfant fiv',
        desc: {
            en: 'Infertility and waiting: the duʿas of Zakariya and Ibrahim, istighfar, treatment within the rules (IVF), and kind words for the couple.',
            ar: 'العقم والانتظار: دعاء زكريا وإبراهيم، والاستغفار، والتداوي بضوابطه (أطفال الأنابيب)، وكلمة طيبة للزوجين.',
            fr: 'L’infertilité et l’attente : les invocations de Zakariya et d’Ibrahim, l’istighfar, les traitements dans les règles (FIV), et des mots bienveillants pour le couple.'
        }
    },
    {
        id: 'women', path: '/al-mara-fil-islam/', icon: 'woman', color: '#4d7836', group: 'home',
        name: { en: 'Women in Islam', ar: 'المرأة في الإسلام', fr: 'La femme en islam' },
        desc: {
            en: 'Rights, dignity and responsibilities: learning, property, marriage, family, work — and culture versus Islam.',
            ar: 'الحقوق والكرامة والمسؤوليات: التعلّم والمال والزواج والأسرة والعمل، والفرق بين العادة والإسلام.',
            fr: 'Droits, dignité et responsabilités : savoir, biens, mariage, famille, travail — et la culture face à l’islam.'
        }
    },
    {
        id: 'hijab', path: '/al-asma-kama-hiya/', icon: 'sell', color: '#598344', group: 'home', linked: 'women',
        name: { en: 'Hijab: the names as they are', ar: 'الحجاب: الأسماء كما هي', fr: 'Le hijab : les noms tels qu’ils sont' },
        desc: {
            en: 'Mahjuba, munaqqaba, safira, mutabarrija: name each figure, then the four names back to their meaning in the Arabic language and the Quran.',
            ar: 'محجّبة ومنقّبة وسافرة ومتبرّجة: سمّي كل صورة باسمها، ثم الأسماء الأربعة إلى معانيها في لغة العرب والقرآن.',
            fr: 'Mahjouba, mounaqqaba, safira, moutabarrija : nommez chaque silhouette, puis les quatre noms rendus à leur sens dans la langue arabe et le Coran.'
        }
    },
    {
        id: 'nisa', path: '/an-nisa-fil-quran/', icon: 'female', color: '#59469b', group: 'discover',
        name: { en: 'Women in the Quran', ar: 'النساء في القرآن', fr: 'Les femmes dans le Coran' },
        desc: {
            en: 'Maryam, the wife of Pharaoh, the mother of Musa and others the Quran honours; equal before Allah, their rights, and the 53 verses of the word.',
            ar: 'مريم وامرأة فرعون وأم موسى وغيرهن ممن كرّمهن القرآن؛ سواء عند الله، وحقوقهن، والآيات الثلاث والخمسون للكلمة.',
            fr: 'Maryam, la femme de Pharaon, la mère de Moussa et d’autres que le Coran honore ; égales devant Allah, leurs droits, et les 53 versets du mot.'
        }
    },
    {
        id: 'khitba', path: '/al-khitba/', icon: 'diamond', color: '#6b7f3e', group: 'home',
        name: { en: 'The engagement', ar: 'الخطبة', fr: 'Les fiançailles' },
        keywords: 'engagement proposal khitba fiance seeing istikhara consent خطبة خاطب مخطوبة نظر استخارة رضا fiançailles demande fiancé',
        desc: {
            en: 'Before the marriage: choosing for religion and character, seeing each other, her consent, what is allowed while engaged, and breaking it off kindly.',
            ar: 'قبل الزواج: الاختيار للدين والخلق، والنظر، ورضا المرأة، وما يجوز في فترة الخطبة، والفسخ بالمعروف.',
            fr: 'Avant le mariage : choisir pour la religion et le caractère, se voir, son consentement, ce qui est permis pendant les fiançailles, et rompre avec douceur.'
        }
    },
    {
        id: 'nikah', path: '/az-zawaj/', icon: 'diversity_1', color: '#5c723b', group: 'home',
        name: { en: 'Marriage', ar: 'الزواج', fr: 'Le mariage' },
        desc: {
            en: 'Why marry, choosing a spouse, the proposal and the look, the contract with the views of the schools, the wedding and the walima, rights on both sides, and when things go wrong.',
            ar: 'لماذا الزواج، واختيار الزوج، والخطبة والنظر، والعقد مع أقوال المذاهب، والعرس والوليمة، والحقوق بين الزوجين، وإذا وقع الخلاف.',
            fr: 'Pourquoi se marier, choisir son conjoint, la demande et le regard, le contrat avec les avis des écoles, les noces et le walima, les droits de chacun, et quand cela va mal.'
        }
    },
    {
        id: 'walima', path: '/al-walima/', icon: 'celebration', color: '#7a9a50', group: 'home',
        name: { en: 'The wedding and walima', ar: 'الوليمة والعرس', fr: 'Les noces et la walima' },
        keywords: 'wedding walima feast marriage celebration duff invitation عرس زفاف وليمة دف دعوة noces mariage fête walima tambourin',
        desc: {
            en: 'A Sunnah wedding: announcing the marriage, the walima, accepting the invitation, the duff and joy, the duʿa for the couple, and keeping it simple.',
            ar: 'عرس على السنة: إعلان النكاح، والوليمة، وإجابة الدعوة، والدف والفرح، والدعاء للعروسين، والتيسير.',
            fr: 'Des noces selon la Sunna : annoncer le mariage, la walima, répondre à l’invitation, le tambourin et la joie, l’invocation pour les mariés, et la simplicité.'
        }
    },
    {
        id: 'jima', path: '/adab-al-jima/', icon: 'loyalty', color: '#74944c', group: 'home', locked: true,
        name: { en: 'Intimacy in marriage', ar: 'آداب الجماع', fr: 'L’intimité dans le mariage' },
        desc: {
            en: 'The etiquette of intimacy between husband and wife: intention and reward, the duʿa, tenderness, what is forbidden, privacy and ghusl.',
            ar: 'آداب المعاشرة بين الزوجين: النية والأجر، والدعاء، والملاطفة، وما يحرم، وحفظ السر، والغسل.',
            fr: 'Les règles de l’intimité entre époux : l’intention et la récompense, l’invocation, la tendresse, l’interdit, la discrétion et le ghousl.'
        }
    },
    {
        id: 'haml', path: '/al-haml/', icon: 'pregnant_woman', color: '#5e8a3c', group: 'home',
        name: { en: 'Pregnancy', ar: 'الحمل', fr: 'La grossesse' },
        keywords: 'pregnant expecting baby due date conception infertility miscarriage stillbirth childbirth labour birth حامل حامِل حبلى ولادة الطلق العقم تأخر الإنجاب الإجهاض السقط النفاس enceinte grossesse accouchement fausse couche infertilité naissance',
        desc: {
            en: 'Hoping for a child and expecting one: the duas of the prophets, what to say, prayer and fasting made easy, the birth, and comfort in a loss.',
            ar: 'في انتظار الولد وأثناء الحمل: أدعية الأنبياء، وماذا تقول، وتيسير الصلاة والصيام، والولادة، والعزاء في السقط.',
            fr: 'Espérer un enfant et l’attendre : les invocations des prophètes, que dire, la prière et le jeûne facilités, l’accouchement, et le réconfort dans la perte.'
        }
    },
    {
        id: 'newborn', path: '/al-mawlud/', icon: 'child_friendly', color: '#587836', group: 'home',
        name: { en: 'The newborn', ar: 'المولود', fr: 'Le nouveau-né' },
        desc: {
            en: 'A child is born: the Sunnah of the first days — tahnik, the name, the ʿaqiqa, circumcision — and raising children with justice.',
            ar: 'وُلد لك مولود: سنن الأيام الأولى، التحنيك والاسم والعقيقة والختان، وتربية الأولاد بالعدل.',
            fr: 'Un enfant est né : la Sunna des premiers jours — tahnik, le nom, la ʿaqiqa, la circoncision — et l’éducation dans la justice.'
        }
    },
    {
        id: 'radaa', path: '/ar-radaa/', icon: 'child_care', color: '#6a9042', group: 'home',
        name: { en: 'Nursing', ar: 'الرضاعة', fr: 'L’allaitement' },
        keywords: 'breastfeeding nursing milk weaning wet nurse milk brother mahram رضاعة الرضاع إرضاع الفطام المرضع أخ من الرضاعة allaitement sevrage lait frère de lait nourrice',
        desc: {
            en: 'Two full years: the rights of mother and child, milk kinship and who becomes mahram, prayer and fasting while nursing, and weaning.',
            ar: 'حولان كاملان: حقوق الأم والولد، والرضاع المحرّم ومن يصير محرمًا، والصلاة والصيام للمرضع، والفطام.',
            fr: 'Deux années pleines : les droits de la mère et de l’enfant, la parenté de lait et qui devient mahram, prière et jeûne pendant l’allaitement, et le sevrage.'
        }
    },
    {
        id: 'awlad', path: '/tarbiyat-al-abna/', icon: 'escalator_warning', color: '#638344', group: 'home',
        name: { en: 'Raising children', ar: 'تربية الأبناء', fr: 'Élever ses enfants' },
        desc: {
            en: 'Children as a trust: mercy, fairness between them, teaching age by age, and the duʿa for them.',
            ar: 'الأبناء أمانة: الرحمة، والعدل بينهم، والتعليم بحسب العمر، والدعاء لهم.',
            fr: 'Les enfants, un dépôt : miséricorde, équité entre eux, enseignement selon l’âge, et l’invocation pour eux.'
        }
    },
    {
        id: 'bulugh', path: '/al-bulugh/', icon: 'emoji_people', color: '#6f8f48', group: 'home',
        name: { en: 'Coming of age', ar: 'البلوغ', fr: 'La puberté' },
        keywords: 'puberty adolescence teenager wet dream first period responsibility بلوغ مراهقة احتلام سن التكليف puberté adolescence règles',
        desc: {
            en: 'When the pen begins: the signs for boys and girls, ghusl and purity, modesty at home, and how parents can talk about it.',
            ar: 'حين يجري القلم: علامات البلوغ للذكر والأنثى، والغسل والطهارة، والاستئذان في البيت، وكيف يتحدث الوالدان عنه.',
            fr: 'Quand la plume commence : les signes pour garçons et filles, le ghousl et la pureté, la pudeur à la maison, et comment les parents peuvent en parler.'
        }
    },
    {
        id: 'yatim', path: '/kafalat-al-yatim/', icon: 'volunteer_activism', color: '#5f8740', group: 'home',
        name: { en: 'Orphans and kafala', ar: 'كفالة اليتيم', fr: 'Les orphelins et la kafala' },
        keywords: 'orphan sponsor sponsorship adoption foster kafala يتيم أيتام كفالة تبني orphelin parrainage adoption kafala',
        desc: {
            en: 'The sponsor beside the Prophet ﷺ in Paradise: the orphan’s rights and wealth, kafala and not adoption, and ways to sponsor.',
            ar: 'كافل اليتيم مع النبي ﷺ في الجنة: حقوق اليتيم وماله، والكفالة لا التبني، وطرق الكفالة.',
            fr: 'Le parrain auprès du Prophète ﷺ au Paradis : les droits et les biens de l’orphelin, la kafala et non l’adoption, et comment parrainer.'
        }
    },
    {
        id: 'walidayn', path: '/birr-al-walidayn/', icon: 'favorite', color: '#6d9b46', group: 'home',
        name: { en: 'Kindness to parents', ar: 'بر الوالدين', fr: 'La bonté envers les parents' },
        desc: {
            en: 'Right after worshipping Allah: your mother three times, in their old age, and after their death.',
            ar: 'بعد عبادة الله مباشرة: أمك ثلاثًا، وعند الكبر، وبعد موتهما.',
            fr: 'Juste après l’adoration d’Allah : ta mère trois fois, dans leur vieillesse, et après leur mort.'
        }
    },
    {
        id: 'kibar', path: '/al-walidan-fil-kibar/', icon: 'elderly', color: '#679245', group: 'home',
        name: { en: 'Ageing parents', ar: 'الوالدان في الكبر', fr: 'Les parents âgés' },
        keywords: 'elderly parents old age dementia alzheimer caregiver care home كبار السن الخرف الزهايمر رعاية الوالدين personnes âgées démence aidant',
        desc: {
            en: 'Old age turns the roles around: gentle words, dementia and their worship when they forget, sharing the care, and your own limits.',
            ar: 'الكِبَر يقلب الأدوار: القول الكريم، والخرف وعبادتهم حين ينسون، وتقاسم الرعاية، وحدودك.',
            fr: 'La vieillesse inverse les rôles : des paroles douces, la démence et leur adoration quand ils oublient, partager le soin, et vos limites.'
        }
    },
    {
        id: 'silat', path: '/silat-ar-rahim/', icon: 'link', color: '#53723b', group: 'home',
        name: { en: 'Ties of kinship', ar: 'صلة الرحم', fr: 'Les liens de parenté' },
        desc: {
            en: 'Who your kin are, the reward and the warning, its forms, the relative who cuts you off, and a daily checklist.',
            ar: 'من هم الأرحام، والأجر والتحذير، وصور الصلة، ومن قطعك، وقائمة يومية.',
            fr: 'Qui sont tes proches, la récompense et l’avertissement, les formes du lien, le proche qui rompt, et une liste quotidienne.'
        }
    },
    {
        id: 'talaq', path: '/at-talaq/', icon: 'heart_broken', color: '#68944c', group: 'home',
        name: { en: 'Divorce', ar: 'الطلاق', fr: 'Le divorce' },
        desc: {
            en: 'Before it, the divorce of the Sunnah, the waiting period, khulʿ, and kindness and the children after.',
            ar: 'ما قبله، وطلاق السنة، والعدة، والخلع، والإحسان والأولاد بعده.',
            fr: 'Avant, le divorce selon la Sunna, la ʿidda, le khoulʿ, puis la bonté et les enfants.'
        }
    },
    {
        id: 'hadana', path: '/al-hadana/', icon: 'family_restroom', color: '#5f8a4a', group: 'home',
        name: { en: 'Custody and child support', ar: 'الحضانة والنفقة', fr: 'Garde et pension' },
        keywords: 'custody child support divorce children visiting alimony حضانة نفقة طلاق أولاد زيارة garde pension divorce enfants visite',
        desc: {
            en: 'After a divorce: the mother first, until what age in each school, the child’s choice, child support, visiting, and the children’s good above all.',
            ar: 'بعد الطلاق: الأم أولى، وإلى أي سنّ في كل مذهب، وتخيير الولد، والنفقة، والزيارة، ومصلحة الأولاد قبل كل شيء.',
            fr: 'Après un divorce : la mère d’abord, jusqu’à quel âge selon chaque école, le choix de l’enfant, la pension, les visites, et le bien des enfants avant tout.'
        }
    },
    {
        id: 'amalmara', path: '/amal-al-mara/', icon: 'work_outline', color: '#7a4a6a', group: 'life',
        name: { en: 'A woman working', ar: 'عمل المرأة', fr: 'Le travail de la femme' },
        keywords: 'woman working wife job career work women salary عمل المرأة الزوجة العاملة الوظيفة راتب travail femme épouse salaire',
        desc: {
            en: 'Allowed with conditions: the women of the Sunnah who worked, her hijab and dignity, her money is hers, and balancing home and work.',
            ar: 'جائز بضوابط: نساء السنة اللاتي عملن، والحجاب والكرامة، ومالها لها، والتوازن بين البيت والعمل.',
            fr: 'Permis avec des conditions : les femmes de la Sunna qui travaillaient, le hijab et la dignité, son argent lui appartient, et l’équilibre entre foyer et travail.'
        }
    },
    {
        id: 'halal', path: '/at-taam-al-halal/', icon: 'restaurant', color: '#4c723b', group: 'life',
        name: { en: 'Halal food', ar: 'الطعام الحلال', fr: 'Nourriture halal' },
        desc: {
            en: 'What is lawful and forbidden, slaughter, ingredients to check, and eating out in restaurants and cafés.',
            ar: 'الحلال والحرام، والذبح، والمكوّنات التي يُنتبه لها، والأكل في المطاعم والمقاهي.',
            fr: 'Le licite et l’interdit, l’abattage, les ingrédients à vérifier, et manger au restaurant ou au café.'
        }
    },
    {
        id: 'amal', path: '/al-amal-was-say/', icon: 'work_history', color: '#53893e', group: 'life',
        name: { en: 'Work and striving', ar: 'العمل والسعي', fr: 'Le travail et l’effort' },
        desc: {
            en: 'No idleness, no laziness: work in the Quran and Sunnah, the prophets who worked, the way out of laziness, and the duʿas for work and exams.',
            ar: 'لا راحة ولا خمول: العمل في القرآن والسنة، والأنبياء العاملون، والخروج من الكسل، وأدعية العمل والامتحان.',
            fr: 'Ni oisiveté ni paresse : le travail dans le Coran et la Sunna, les prophètes qui travaillaient, sortir de la paresse, et les invocations pour le travail et les examens.'
        }
    },
    {
        id: 'work', path: '/al-muslim-fil-amal/', icon: 'work', color: '#4f7f8a', group: 'life',
        name: { en: 'At work and school', ar: 'المسلم في العمل والدراسة', fr: 'Au travail et à l’école' },
        keywords: 'work job office school university exam employer colleague pray at work friday عمل وظيفة مدرسة جامعة امتحان زملاء travail bureau école examen collègues',
        desc: {
            en: 'Praying on time at work and school, Friday and Ramadan, honest work, the rights of worker and employer, and colleagues.',
            ar: 'الصلاة في وقتها في العمل والدراسة، والجمعة ورمضان، والعمل الحلال، وحقوق العامل وصاحب العمل، والزملاء.',
            fr: 'Prier à l’heure au travail et à l’école, le vendredi et le Ramadan, un travail honnête, les droits du salarié et de l’employeur, et les collègues.'
        }
    },
    {
        id: 'sidq', path: '/as-sidq-wal-ghish/', icon: 'fact_check', color: '#5f944c', group: 'life',
        name: { en: 'Honesty and cheating in dealings', ar: 'الصدق والغش في المعاملات', fr: 'Honnêteté et tromperie dans les transactions' },
        desc: {
            en: '“Whoever cheats is not of me”: hiding a defect, false oaths, bidding up prices, cheating today — and how to set it right.',
            ar: '«مَنْ غَشَّ فَلَيْسَ مِنِّي»: كتمان العيب، والحلف الكاذب، والنجش، وصور الغش اليوم، وكيف تصلح ما فات.',
            fr: '« Celui qui trompe n’est pas des miens » : défaut caché, faux serments, surenchère, tromperie aujourd’hui — et comment réparer.'
        }
    },
    {
        id: 'riba', path: '/khatar-ar-riba/', icon: 'money_off', color: '#457836', group: 'life',
        name: { en: 'The danger of riba', ar: 'خطر الربا', fr: 'Le danger de l’usure (riba)' },
        desc: {
            en: 'War from Allah and His Messenger: what riba is, its kinds, interest today, the halal alternatives, and how to get out of it.',
            ar: 'حربٌ من الله ورسوله: ما الربا وأنواعه، والفوائد اليوم، والبدائل الحلال، وكيف تتخلّص منه.',
            fr: 'Une guerre d’Allah et de Son Messager : ce qu’est le riba, ses formes, l’intérêt aujourd’hui, les alternatives licites et comment en sortir.'
        }
    },
    {
        id: 'buyu', path: '/al-buyu/', icon: 'storefront', color: '#4d7f3a', group: 'life',
        name: { en: 'Buying and selling', ar: 'البيوع', fr: 'Acheter et vendre' },
        keywords: 'trade business selling buying shop online shopping returns dropshipping cheating gharar بيع شراء تجارة غش غرر تسوق إرجاع commerce vente achat boutique retour tromperie',
        desc: {
            en: 'Honest trade: clear terms, the right to cancel, leniency, forbidden sales, writing debts down, and online shopping and returns.',
            ar: 'التجارة الصادقة: وضوح الشروط، والخيار، والسماحة، والبيوع المحرمة، وكتابة الديون، والتسوق عبر الإنترنت والإرجاع.',
            fr: 'Le commerce honnête : des termes clairs, le droit d’annuler, la souplesse, les ventes interdites, écrire les dettes, les achats en ligne et les retours.'
        }
    },
    {
        id: 'maliyya', path: '/masail-maliyya-muasira/', icon: 'account_balance', color: '#3f6e38', group: 'life',
        name: { en: 'Modern money questions', ar: 'مسائل مالية معاصرة', fr: 'Questions d’argent modernes' },
        keywords: 'insurance takaful mortgage shares stocks crypto bitcoin credit card instalments pension savings interest تأمين تكافل قرض عقاري أسهم عملات رقمية بطاقة ائتمان تقسيط assurance prêt immobilier actions crypto carte crédit',
        desc: {
            en: 'Insurance, mortgages, shares, crypto, cards and instalments: the principles and the main views of the fiqh councils. For learning, not personal advice.',
            ar: 'التأمين والقروض العقارية والأسهم والعملات الرقمية والبطاقات والتقسيط: المبادئ وأقوال المجامع الفقهية. للتعلّم لا للنصيحة الشخصية.',
            fr: 'Assurance, prêts immobiliers, actions, crypto, cartes et crédit : les principes et les avis des conseils de fiqh. Pour apprendre, non un conseil personnel.'
        }
    },
    {
        id: 'marid', path: '/al-marid/', icon: 'sick', color: '#55944c', group: 'life',
        name: { en: 'When you are ill', ar: 'المريض', fr: 'Quand on est malade' },
        desc: {
            en: 'Illness wipes away sins; how the sick person prays, and visiting the sick with the du’as of healing.',
            ar: 'المرض كفارة؛ وصلاة المريض، وعيادته وأدعية الشفاء.',
            fr: 'La maladie efface les péchés ; la prière du malade, et la visite au malade avec les invocations de guérison.'
        }
    },
    {
        id: 'ajz', path: '/al-ibada-maa-al-ajz/', icon: 'accessibility', color: '#4b7a86', group: 'life',
        name: { en: 'Worship when unable', ar: 'العبادة مع العجز', fr: 'L’adoration quand on ne peut pas' },
        keywords: 'disability disabled wheelchair blind deaf chronic illness pray sitting cast catheter إعاقة معاق كرسي متحرك أعمى أصم الصلاة جالسا جبيرة handicap fauteuil aveugle sourd prier assis',
        desc: {
            en: 'For a disability, a long illness or old age: prayer as you can, wudu with a cast or catheter, fasting and Hajj, and the reward kept for you.',
            ar: 'للإعاقة والمرض الطويل والكِبَر: الصلاة بحسب الاستطاعة، والوضوء مع الجبيرة والقسطرة، والصيام والحج، والأجر المحفوظ لك.',
            fr: 'Pour un handicap, une longue maladie ou la vieillesse : prier comme on peut, les ablutions avec un plâtre ou une sonde, le jeûne et le Hajj, et la récompense gardée.'
        }
    },
    {
        id: 'badan', path: '/al-jism-war-riyada/', icon: 'fitness_center', color: '#4f8a5a', group: 'life',
        name: { en: 'Body and sport', ar: 'الجسد والرياضة', fr: 'Le corps et le sport' },
        keywords: 'sport exercise fitness gym health food sleep strong believer awra women sport fasting رياضة صحة طعام نوم المؤمن القوي عورة sport santé nourriture sommeil',
        desc: {
            en: 'The strong believer: the body’s right, food and sleep in the Sunnah, sport and its manners, women and sport, and training while fasting.',
            ar: 'المؤمن القوي: حق الجسد، والطعام والنوم في السنة، والرياضة وآدابها، والمرأة والرياضة، والتمرين في الصيام.',
            fr: 'Le croyant fort : le droit du corps, la nourriture et le sommeil dans la Sunna, le sport et ses règles, les femmes et le sport, l’entraînement en jeûnant.'
        }
    },
    {
        id: 'iyada', path: '/iyadat-al-marid/', icon: 'local_florist', color: '#3c7836', group: 'life',
        name: { en: 'Visiting the sick', ar: 'عيادة المريض', fr: 'Visiter le malade' },
        desc: {
            en: '“I was ill and you did not visit Me”: why visit the sick, its reward, and how — the words and the duʿas.',
            ar: '«مرضت فلم تعدني»: لماذا نعود المريض، وأجر ذلك، وكيف — الكلمات والأدعية.',
            fr: '« J’étais malade et tu ne M’as pas visité » : pourquoi visiter le malade, sa récompense, et comment — les paroles et les invocations.'
        }
    },
    {
        id: 'lostfound', path: '/al-luqata/', icon: 'wallet', color: '#4a9b46', group: 'life',
        name: { en: 'Lost property', ar: 'اللقطة', fr: 'Objets trouvés' },
        desc: {
            en: 'Found money or a lost item? What to do, step by step, with the hadiths.',
            ar: 'وجدت مالاً أو شيئاً ضائعاً؟ ماذا تفعل خطوةً خطوة، مع الأحاديث.',
            fr: 'Vous avez trouvé de l’argent ou un objet ? Que faire, pas à pas, avec les hadiths.'
        }
    },
    {
        id: 'ziyara', path: '/ziyarat-al-qubur/', icon: 'grass', color: '#5b6b4a', group: 'hereafter',
        name: { en: 'Visiting graves', ar: 'زيارة القبور', fr: 'Visiter les tombes' },
        keywords: 'visiting graves cemetery grave dua for the dead baqi زيارة القبور المقبرة السلام على أهل القبور cimetière tombe visite',
        desc: {
            en: 'Why to visit, the greeting and duʿa to say, the manners, what is forbidden at graves, and women visiting.',
            ar: 'لماذا نزور، والسلام والدعاء، والآداب، وما يُنهى عنه عند القبور، وزيارة النساء.',
            fr: 'Pourquoi visiter, la salutation et l’invocation à dire, les bonnes manières, ce qui est interdit aux tombes, et la visite des femmes.'
        }
    },
    {
        id: 'death', path: '/dhikr-al-mawt/', icon: 'hourglass_bottom', color: '#4d4568', group: 'hereafter',
        name: { en: 'Remembering death', ar: 'ذكر الموت', fr: 'Se souvenir de la mort' },
        desc: {
            en: 'Remember death to live better: what follows you, what keeps earning after you, and a checklist to be ready.',
            ar: 'اذكر الموت لتحيا أحسن: ما يبقى معك، وما يجري لك بعدك، وقائمة لتكون مستعداً.',
            fr: 'Se souvenir de la mort pour mieux vivre : ce qui vous accompagne, ce qui continue après vous, et une liste pour être prêt.'
        }
    },
    {
        id: 'janaza', path: '/al-janaza/', icon: 'deceased', color: '#574a7d', group: 'hereafter',
        name: { en: 'The funeral', ar: 'الجنازة', fr: 'Les funérailles' },
        keywords: 'funeral janazah washing shroud burial prayer جنازة غسل كفن دفن funérailles',
        desc: {
            en: 'Washing, the prayer, burial and condolence as the Sunnah teaches — and Tunisian customs set beside it.',
            ar: 'الغسل والصلاة والدفن والتعزية كما علّمتنا السنة، والعادات المنتشرة في تونس في ضوئها.',
            fr: 'La toilette, la prière, l’enterrement et les condoléances selon la Sunna — et les coutumes tunisiennes à sa lumière.'
        }
    },
    {
        id: 'taziya', path: '/at-taziya/', icon: 'local_florist', color: '#6b6b8a', group: 'hereafter',
        name: { en: 'Condolences', ar: 'التعزية', fr: 'Les condoléances' },
        keywords: 'condolences bereavement grief mourning death funeral widow عزاء تعزية مصيبة حداد وفاة condoléances deuil décès veuve',
        desc: {
            en: 'What to say to the bereaved and what they say, food for the family, mourning, and what to avoid.',
            ar: 'ماذا تقول لأهل الميت وماذا يقولون، والطعام لأهله، والإحداد، وما يُجتنب.',
            fr: 'Que dire aux endeuillés et ce qu’ils disent, nourrir la famille, le deuil, et ce qu’il faut éviter.'
        }
    },
    {
        id: 'qiyama', path: '/yawm-al-qiyama/', icon: 'gavel', color: '#6a538d', group: 'hereafter',
        name: { en: 'The Day of Judgement', ar: 'يوم القيامة', fr: 'Le Jour du Jugement' },
        desc: {
            en: 'A day that will come, and a death that can come at any time: the questions, the scales, the shade — and a checklist to be ready.',
            ar: 'يوم آتٍ وموتٌ قد يأتي في أي لحظة: الأسئلة، والميزان، والظل، وقائمة لتكون مستعداً.',
            fr: 'Un jour qui viendra, et une mort qui peut venir à tout moment : les questions, la balance, l’ombre — et une liste pour être prêt.'
        }
    },
    {
        id: 'nuzul', path: '/nuzul-isa-wa-qatl-ad-dajjal/', icon: 'flight_land', color: '#5e5077', group: 'hereafter',
        name: { en: 'The descent of ʿIsa', ar: 'نزول عيسى عليه السلام', fr: 'La descente de ʿIssa' },
        desc: {
            en: 'A major sign of the Hour: ʿIsa comes down at the white minaret of Damascus, ends the Dajjal and rules by Islam — what the authentic hadiths say.',
            ar: 'من علامات الساعة الكبرى: ينزل عيسى عند المنارة البيضاء بدمشق، فيقتل الدجال ويحكم بالإسلام، كما في الأحاديث الصحيحة.',
            fr: 'Un signe majeur de l’Heure : ʿIssa descend au minaret blanc de Damas, met fin au Dajjal et gouverne par l’islam — ce que disent les hadiths authentiques.'
        }
    },
    {
        id: 'discover', path: '/taarraf-ala-al-islam/', icon: 'public', color: '#366f78', group: 'newcomers',
        name: { en: 'Discover Islam', ar: 'تعرّف على الإسلام', fr: 'Découvrir l’islam' },
        desc: {
            en: 'Eleven simple questions for a friend who is not Muslim: God, the prophets, the Quran, the hereafter.',
            ar: 'أحد عشر سؤالاً بسيطاً لمن يريد أن يعرف الإسلام: الله، والأنبياء، والقرآن، والآخرة.',
            fr: 'Onze questions simples pour un ami non musulman : Dieu, les prophètes, le Coran, l’au-delà.'
        }
    },
    {
        id: 'iman', path: '/arkan-al-iman-as-sitta/', icon: 'grid_view', color: '#31697d', group: 'newcomers',
        name: { en: 'The six pillars of faith', ar: 'أركان الإيمان الستة', fr: 'Les six piliers de la foi' },
        desc: {
            en: 'Allah, His angels, His books, His messengers, the Last Day and destiny; and the difference between the pillars of Islam and of faith.',
            ar: 'الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر؛ والفرق بين أركان الإسلام وأركان الإيمان.',
            fr: 'Allah, Ses anges, Ses livres, Ses messagers, le Jour dernier et le destin ; et la différence entre les piliers de l’islam et ceux de la foi.'
        }
    },
    {
        id: 'durus', path: '/ad-durus-al-muhimma/', icon: 'checklist', color: '#3e7289', group: 'newcomers',
        name: { en: 'Essential lessons', ar: 'الدروس المهمة', fr: 'Leçons essentielles' },
        desc: {
            en: 'To learn by heart: the pillars of Islam and of faith, the conditions, pillars and obligations of the prayer, the tashahhud and what voids it.',
            ar: 'ما لا بدّ من حفظه: أركان الإسلام والإيمان، وشروط الصلاة وأركانها وواجباتها، والتشهد، ومبطلات الصلاة.',
            fr: 'À apprendre par cœur : les piliers de l’islam et de la foi, les conditions, piliers et obligations de la prière, le tashahhud et ce qui l’annule.'
        }
    },
    {
        id: 'newmuslim', path: '/al-muslim-al-jadid/', icon: 'emoji_people', color: '#3f7ea2', group: 'newcomers',
        name: { en: 'New Muslims', ar: 'المسلم الجديد', fr: 'Nouveaux musulmans' },
        desc: {
            en: 'A starter path in ten steps: prayer, belief, daily life, questions.',
            ar: 'طريق في عشر خطوات: الصلاة والعقيدة والحياة اليومية والأسئلة.',
            fr: 'Un parcours en dix étapes : prière, croyance, vie quotidienne, questions.'
        }
    },
    {
        id: 'dhulhijja', path: '/ashr-dhil-hijja/', icon: 'date_range', color: '#a4a43d', group: 'hajj',
        name: { en: 'The ten days of Dhu al-Hijja', ar: 'عشر ذي الحجة', fr: 'Les dix jours de Dhou al-Hijja' },
        desc: {
            en: 'The best days of the year: what to do in them, the day of Arafah, the day of sacrifice and the days of Tashriq, with a list for each day.',
            ar: 'أفضل أيام السنة: ماذا تعمل فيها، ويوم عرفة، ويوم النحر وأيام التشريق، مع قائمة لكل يوم.',
            fr: 'Les meilleurs jours de l’année : que faire en eux, le jour de ʿArafa, le jour du sacrifice et les jours de Tachriq, avec une liste pour chaque jour.'
        }
    },
    {
        id: 'muharram', path: '/shahr-muharram/', icon: 'shield_moon', color: '#854282', group: 'months',
        name: { en: '01 · The month of Muharram', ar: '٠١ · شهر محرم', fr: '01 · Le mois de Mouharram' },
        desc: {
            en: 'The month of Allah: the best fasting after Ramadan, the day of Ashura, the new Hijri year, and what is not established.',
            ar: 'شهر الله المحرم: أفضل الصيام بعد رمضان، ويوم عاشوراء، والعام الهجري الجديد، وما لم يثبت.',
            fr: 'Le mois d’Allah : le meilleur jeûne après le Ramadan, le jour de ʿAchoura, la nouvelle année hégirienne, et ce qui n’est pas établi.'
        }
    },
    {
        id: 'jar', path: '/haqq-al-jar/', icon: 'holiday_village', color: '#5d893e', group: 'home',
        name: { en: 'The rights of the neighbour', ar: 'حقوق الجار', fr: 'Les droits du voisin' },
        desc: {
            en: 'Jibril kept urging about the neighbour: who he is, what you owe him, the harm to avoid, and small deeds to start this week.',
            ar: 'ما زال جبريل يوصي بالجار: من هو، وما حقه عليك، وما يؤذيه، وأعمال صغيرة تبدأ بها هذا الأسبوع.',
            fr: 'Jibril n’a cessé de recommander le voisin : qui il est, ce que tu lui dois, les torts à éviter, et de petits gestes pour commencer cette semaine.'
        }
    },
    {
        id: 'safaradab', path: '/adab-as-safar/', icon: 'luggage', color: '#49893e', group: 'life',
        name: { en: 'Travel: etiquette and duʿas', ar: 'آداب السفر وأدعيته', fr: 'Le voyage : bienséances et invocations' },
        desc: {
            en: 'From the farewell at the door to two rakʿas on your return: the duʿa of travel, the road, stopping, coming home, and a checklist.',
            ar: 'من الوداع عند الباب إلى ركعتين عند العودة: دعاء السفر، والطريق، والنزول، والرجوع، وقائمة للرحلة.',
            fr: 'De l’adieu à la porte aux deux rakʿas du retour : l’invocation du voyage, la route, les haltes, le retour, et une liste.'
        }
    },
    {
        id: 'anbiya', path: '/qisas-al-anbiya/', icon: 'auto_stories', color: '#826d2b', group: 'know',
        name: { en: 'Stories of the prophets', ar: 'قصص الأنبياء', fr: 'Histoires des prophètes' },
        desc: {
            en: 'The twenty-five prophets named in the Quran, in order: the heart of each story, its lesson, and where to read it.',
            ar: 'الأنبياء الخمسة والعشرون المذكورون في القرآن بالترتيب: خلاصة كل قصة، ودرسها، وموضعها في القرآن.',
            fr: 'Les vingt-cinq prophètes nommés dans le Coran, dans l’ordre : le cœur de chaque histoire, sa leçon, et où la lire.'
        }
    },
    {
        id: 'arbain', path: '/al-arbain-an-nawawiyya/', icon: 'school', color: '#878f38', group: 'sunnah',
        name: { en: 'Memorise the Forty', ar: 'حفظ الأربعين النووية', fr: 'Mémoriser les Quarante' },
        desc: {
            en: 'Al-Nawawi’s forty-two hadiths, one at a time: read each with its translation, test yourself word by word, and follow your progress.',
            ar: 'أحاديث الأربعين النووية حديثًا حديثًا: اقرأ كل حديث مع ترجمته، واختبر نفسك كلمة كلمة، وتابع تقدّمك.',
            fr: 'Les quarante-deux hadiths d’an-Nawawi, un à un : lis chacun avec sa traduction, teste-toi mot à mot, et suis tes progrès.'
        }
    },
    {
        id: 'tariq', path: '/adab-at-tariq/', icon: 'signpost', color: '#855342', group: 'character',
        name: { en: 'The road and the greeting', ar: 'آداب الطريق والسلام', fr: 'La route et le salut' },
        desc: {
            en: 'The rights of the road, removing harm, spreading salam, the reward of each word, and who greets first.',
            ar: 'حق الطريق، وإماطة الأذى، وإفشاء السلام، وأجر كل كلمة منه، ومن يبدأ بالسلام.',
            fr: 'Les droits de la route, écarter ce qui nuit, répandre le salut, la récompense de chaque mot, et qui salue en premier.'
        }
    },
    {
        id: 'majlis', path: '/adab-al-majlis/', icon: 'forum', color: '#794534', group: 'character',
        name: { en: 'Gatherings and speech', ar: 'آداب المجلس والحديث', fr: 'Assemblées et paroles' },
        desc: {
            en: 'Where to sit, whispering, the weight of a word, leaving arguments, and the duʿa that ends a gathering.',
            ar: 'أين تجلس، والتناجي، وخطر الكلمة، وترك المراء، ودعاء كفارة المجلس.',
            fr: 'Où s’asseoir, les apartés, le poids d’une parole, laisser la dispute, et l’invocation qui clôt une assemblée.'
        }
    },
    {
        id: 'libas', path: '/adab-al-libas/', icon: 'checkroom', color: '#744c39', group: 'character',
        name: { en: 'Clothing and adornment', ar: 'آداب اللباس والزينة', fr: 'Vêtements et parure' },
        desc: {
            en: 'Beauty without pride, what is forbidden, the sunnahs of dressing, and the duʿa for new clothes.',
            ar: 'الجمال بلا كبر، وما نُهي عنه، وسنن اللباس، ودعاء الثوب الجديد.',
            fr: 'La beauté sans orgueil, ce qui est interdit, les sunnas de l’habillement, et l’invocation du vêtement neuf.'
        }
    },
    {
        id: 'adorn', path: '/ahkam-az-zina/', icon: 'face_retouching_natural', color: '#7d5240', group: 'character',
        name: { en: 'Adornment rulings', ar: 'أحكام الزينة', fr: 'Règles de la parure' },
        keywords: 'tattoo beard eyebrows plucking hair dye nail polish perfume gold silk cosmetic surgery وشم لحية نمص صبغ طلاء أظافر عطر ذهب حرير تجميل tatouage barbe sourcils teinture vernis parfum',
        desc: {
            en: 'Common questions: tattoos, eyebrows, the beard, dyeing hair, nail polish and wudu, perfume, imitating the other sex, gold and silk, cosmetic surgery.',
            ar: 'أسئلة شائعة: الوشم، والنمص، واللحية، وصبغ الشعر، وطلاء الأظافر والوضوء، والعطر، والتشبه، والذهب والحرير، وجراحة التجميل.',
            fr: 'Questions fréquentes : tatouages, sourcils, barbe, teinture, vernis et ablutions, parfum, imiter l’autre sexe, or et soie, chirurgie esthétique.'
        }
    },
    {
        id: 'diyafa', path: '/adab-ad-diyafa/', icon: 'restaurant', color: '#9d5d43', group: 'character',
        name: { en: 'Hospitality and visiting', ar: 'آداب الضيافة والزيارة', fr: 'Hospitalité et visites' },
        desc: {
            en: 'Honouring the guest, asking permission, being a good guest, accepting invitations, and the duʿa for the host.',
            ar: 'إكرام الضيف، والاستئذان، وآداب الزائر، وإجابة الدعوة، والدعاء للمضيف.',
            fr: 'Honorer l’invité, demander la permission, être un bon invité, accepter les invitations, et l’invocation pour l’hôte.'
        }
    },
    {
        id: 'adabmasjid', path: '/adab-al-masjid/', icon: 'door_front', color: '#388f8c', group: 'prayer',
        name: { en: 'The etiquette of the mosque', ar: 'آداب المسجد', fr: 'Les bienséances de la mosquée' },
        desc: {
            en: 'Going to the house of Allah, the duʿas of entering and leaving, the greeting prayer, and what to avoid inside.',
            ar: 'الذهاب إلى بيت الله، ودعاء الدخول والخروج، وتحية المسجد، وما يُجتنب فيه.',
            fr: 'Aller à la maison d’Allah, les invocations d’entrée et de sortie, la prière de salutation, et ce qu’on évite à l’intérieur.'
        }
    },
    {
        id: 'hatif', path: '/adab-al-hatif/', icon: 'smartphone', color: '#8b563c', group: 'character',
        name: { en: 'The phone and the internet', ar: 'آداب الهاتف والإنترنت', fr: 'Le téléphone et internet' },
        desc: {
            en: 'Time, the gaze, checking before sharing, backbiting and spying in comments, privacy, and a weekly check.',
            ar: 'الوقت، والبصر، والتثبّت قبل النشر، والغيبة والتجسّس في التعليقات، والخصوصية، وقائمة أسبوعية.',
            fr: 'Le temps, le regard, vérifier avant de partager, médisance et espionnage en commentaires, vie privée, et un bilan de la semaine.'
        }
    },
    {
        id: 'screens', path: '/ash-shashat/', icon: 'devices', color: '#86593f', group: 'character',
        name: { en: 'Screens and social media', ar: 'الشاشات ووسائل التواصل', fr: 'Écrans et réseaux sociaux' },
        keywords: 'social media internet phone screen time online backbiting fake news privacy photos children phones digital detox وسائل التواصل إنترنت هاتف غيبة شائعات خصوصية صور réseaux sociaux internet écran rumeurs vie privée',
        desc: {
            en: 'The gaze and words online, checking before sharing, privacy and photos of others, time and barakah, a digital fast, and children and phones.',
            ar: 'غض البصر والكلمة على الشبكة، والتثبت قبل النشر، والخصوصية وصور الآخرين، والوقت والبركة، وصيام رقمي، والأطفال والهواتف.',
            fr: 'Le regard et les paroles en ligne, vérifier avant de partager, la vie privée et les photos d’autrui, le temps et la baraka, un jeûne numérique, les enfants et les téléphones.'
        }
    },
    {
        id: 'qabr', path: '/al-qabr-wal-barzakh/', icon: 'hourglass_empty', color: '#675a87', group: 'hereafter',
        name: { en: 'The grave and the Barzakh', ar: 'القبر والبرزخ', fr: 'La tombe et le Barzakh' },
        desc: {
            en: 'The first stage of the Hereafter: the three questions, its bliss and punishment, what protects from it, and what helps the dead.',
            ar: 'أول منازل الآخرة: الأسئلة الثلاثة، والنعيم والعذاب، وما ينجّي منه، وما ينفع الميت.',
            fr: 'La première étape de l’au-delà : les trois questions, sa félicité et son châtiment, ce qui en protège, et ce qui profite au défunt.'
        }
    },
    {
        id: 'ashrat', path: '/alamat-as-saa/', icon: 'schedule', color: '#4f406d', group: 'hereafter',
        name: { en: 'The signs of the Hour', ar: 'علامات الساعة', fr: 'Les signes de l’Heure' },
        desc: {
            en: 'Its nearness, the minor signs we already see, the ten major signs, and what to do with this knowledge.',
            ar: 'قربها، والعلامات الصغرى التي نراها، والعلامات الكبرى العشر، وماذا نفعل بهذا العلم.',
            fr: 'Sa proximité, les signes mineurs déjà visibles, les dix signes majeurs, et que faire de ce savoir.'
        }
    },
    {
        id: 'janna', path: '/al-janna-wan-nar/', icon: 'park', color: '#544568', group: 'hereafter',
        name: { en: 'Paradise and the Fire', ar: 'الجنة والنار', fr: 'Le Paradis et le Feu' },
        desc: {
            en: 'What the Quran and the Sunnah describe of each, the road to each, and eternity without death.',
            ar: 'ما وصفه القرآن والسنة من كل منهما، والطريق إلى كل منهما، والخلود بلا موت.',
            fr: 'Ce que le Coran et la Sunna décrivent de chacun, le chemin vers chacun, et l’éternité sans mort.'
        }
    },
    {
        id: 'malaika', path: '/al-malaika/', icon: 'flare', color: '#624a7d', group: 'hereafter',
        name: { en: 'The angels', ar: 'الملائكة', fr: 'Les anges' },
        desc: {
            en: 'A pillar of faith: what they are, the angels named in the texts, the angels around you every day, and what keeps them away.',
            ar: 'ركن من أركان الإيمان: من هم، والملائكة المذكورون، والملائكة حولك كل يوم، وما يُبعدهم.',
            fr: 'Un pilier de la foi : ce qu’ils sont, les anges nommés, les anges autour de toi chaque jour, et ce qui les éloigne.'
        }
    },
    {
        id: 'ikhlas', path: '/al-ikhlas-war-riya/', icon: 'target', color: '#6c4265', group: 'faith',
        name: { en: 'Sincerity and showing off', ar: 'الإخلاص والرياء', fr: 'Sincérité et ostentation' },
        desc: {
            en: 'Deeds are by intentions: what showing off does to a deed, its hidden doors, what is not showing off, and the cure.',
            ar: 'إنما الأعمال بالنيات: ماذا يفعل الرياء بالعمل، وأبوابه الخفية، وما ليس رياءً، والعلاج.',
            fr: 'Les actes valent par les intentions : ce que l’ostentation fait à une œuvre, ses portes cachées, ce qui n’en est pas, et le remède.'
        }
    },
    {
        id: 'tawakkul', path: '/at-tawakkul/', icon: 'anchor', color: '#814676', group: 'faith',
        name: { en: 'Trust in Allah', ar: 'التوكل', fr: 'La confiance en Allah' },
        desc: {
            en: 'Do what you can, leave the outcome to Allah: tie your camel, the fruits of trust, and its words for every day.',
            ar: 'خذ بالأسباب واترك النتيجة لله: اعقلها وتوكل، وثمرات التوكل، وكلماته كل يوم.',
            fr: 'Fais ce que tu peux, laisse l’issue à Allah : attache ta chamelle, les fruits de la confiance, et ses paroles de chaque jour.'
        }
    },
    {
        id: 'raja', path: '/al-khawf-war-raja/', icon: 'balance', color: '#8b5580', group: 'faith',
        name: { en: 'Fear and hope', ar: 'الخوف والرجاء', fr: 'La crainte et l’espoir' },
        desc: {
            en: 'The two wings of the believer: the mercy of Allah, the fear that leads to action, the balance, and good thoughts of Allah at the end.',
            ar: 'جناحا المؤمن: رحمة الله، والخوف الذي يدفع إلى العمل، والتوازن بينهما، وحسن الظن بالله عند الموت.',
            fr: 'Les deux ailes du croyant : la miséricorde d’Allah, la crainte qui pousse à agir, l’équilibre, et bien penser d’Allah à la fin.'
        }
    },
    {
        id: 'waswas', path: '/al-waswas/', icon: 'psychology', color: '#516090', group: 'hardship',
        name: { en: 'Waswas and doubts', ar: 'الوسواس', fr: 'Le waswas et les doutes' },
        desc: {
            en: 'Whispers about faith, doubts in wudu and the prayer, Khinzab, and the cure: seek refuge, stop, ignore, and seek help.',
            ar: 'وساوس العقيدة، والشك في الوضوء والصلاة، وخنزب، والعلاج: استعذ، وانتهِ، ولا تلتفت، واستعن.',
            fr: 'Les murmures sur la foi, les doutes dans les ablutions et la prière, Khinzab, et le remède : chercher refuge, s’arrêter, ignorer, demander de l’aide.'
        }
    },
    {
        id: 'hasad', path: '/al-hasad-wal-ayn/', icon: 'visibility', color: '#444b6a', group: 'hardship',
        name: { en: 'Envy and the evil eye', ar: 'الحسد والعين', fr: 'L’envie et le mauvais œil' },
        desc: {
            en: 'The eye is real: saying «بارك الله», forbidden envy and praised ghibta, protection and treatment, without exaggeration.',
            ar: 'العين حق: قول «بارك الله»، والحسد المذموم والغبطة، والتحصين والعلاج، بلا مبالغة.',
            fr: 'L’œil est réel : dire «بارك الله», l’envie interdite et la ghibta louable, protection et traitement, sans exagération.'
        }
    },
    {
        id: 'zawjayn', path: '/huquq-az-zawjayn/', icon: 'join_full', color: '#69893e', group: 'home',
        name: { en: 'The rights of the spouses', ar: 'حقوق الزوجين', fr: 'Les droits des époux' },
        desc: {
            en: 'Affection and mercy: the rights of both, the wife\'s rights, the husband\'s rights, and the Prophet ﷺ at home, with a weekly checklist.',
            ar: 'مودة ورحمة: الحقوق المشتركة، وحقوق الزوجة، وحقوق الزوج، والنبي ﷺ في بيته، مع قائمة أسبوعية.',
            fr: 'Affection et miséricorde : les droits des deux, de l’épouse, du mari, et le Prophète ﷺ chez lui, avec une liste hebdomadaire.'
        }
    },
    {
        id: 'hayd', path: '/al-hayd-wan-nifas/', icon: 'cycle', color: '#2b7182', group: 'purity',
        name: { en: 'Menstruation and nifas', ar: 'أحكام الحيض والنفاس', fr: 'Les règles et le nifas' },
        desc: {
            en: 'What is set aside and what is made up, what remains allowed, istihada, and purification afterwards.',
            ar: 'ما يُترك وما يُقضى، وما يبقى جائزًا، والاستحاضة، والطهر بعدها.',
            fr: 'Ce qu’on suspend et ce qu’on rattrape, ce qui reste permis, l’istihada, et la purification ensuite.'
        }
    },
    {
        id: 'haydlog', path: '/daftar-al-hayd/', icon: 'event_note', color: '#2f7a8a', group: 'purity',
        name: { en: 'Period log', ar: 'دفتر الحيض', fr: 'Carnet des règles' },
        keywords: 'period tracker menstruation cycle log istihada nifas fasts to make up حيض دورة سجل استحاضة نفاس قضاء règles cycle carnet istihada nifas rattrapage',
        desc: {
            en: 'A private log of your days, on your device only: the day of bleeding and its limits, your usual cycle, and the Ramadan fasts to make up.',
            ar: 'سجل خاص لأيامك على جهازك وحده: يوم الدم وحدوده، ودورتك المعتادة، وأيام رمضان التي تُقضى.',
            fr: 'Un carnet privé de vos jours, sur votre appareil seulement : le jour du sang et ses limites, votre cycle habituel, et les jeûnes du Ramadan à rattraper.'
        }
    },
    {
        id: 'wasiyya', path: '/al-wasiyya/', icon: 'edit_note', color: '#44723b', group: 'life',
        name: { en: 'The Islamic will', ar: 'الوصية الشرعية', fr: 'Le testament islamique' },
        desc: {
            en: 'Write it now: the third and no more, no will for an heir, what comes first after death, and a checklist of what to write.',
            ar: 'اكتبها الآن: الثلث والثلث كثير، ولا وصية لوارث، والترتيب بعد الموت، وقائمة بما تكتب.',
            fr: 'Écris-le maintenant : le tiers et pas plus, pas de legs à un héritier, l’ordre après le décès, et une liste de ce qu’il faut écrire.'
        }
    },
    {
        id: 'ghayrmuslim', path: '/muamalat-ghayr-al-muslimin/', icon: 'diversity_3', color: '#794f34', group: 'character',
        name: { en: 'Dealing with non-Muslims', ar: 'التعامل مع غير المسلمين', fr: 'Relations avec les non-musulmans' },
        desc: {
            en: 'Justice and kindness, family and neighbours, trade and covenants, greetings, and calling with wisdom.',
            ar: 'العدل والبر، والأهل والجيران، والمعاملة والعهود، والتحية، والدعوة بالحكمة.',
            fr: 'Justice et bonté, famille et voisins, commerce et engagements, salutations, et appeler avec sagesse.'
        }
    },
    {
        id: 'qard', path: '/ad-dayn/', icon: 'request_quote', color: '#518344', group: 'life',
        name: { en: 'Debt and loans', ar: 'الدَّين والقرض', fr: 'Dettes et prêts' },
        desc: {
            en: 'The gravity of debt, the intention to repay, writing it down, respite for the one in difficulty, and the duʿas against debt.',
            ar: 'خطر الدين، ونية السداد، وكتابته، وإنظار المعسر، وأدعية قضاء الدين.',
            fr: 'La gravité de la dette, l’intention de rembourser, l’écrire, le délai pour celui en difficulté, et les invocations contre la dette.'
        }
    },
    {
        id: 'ummahat', path: '/ummahat-al-muminin/', icon: 'diversity_2', color: '#754f92', group: 'people',
        name: { en: 'The Mothers of the Believers', ar: 'أمهات المؤمنين', fr: 'Les Mères des croyants' },
        desc: {
            en: 'The eleven wives of the Prophet ﷺ in the order he married them, from Khadija to Maymuna, each with what is known of her.',
            ar: 'زوجات النبي ﷺ الإحدى عشرة بترتيب زواجه بهنّ، من خديجة إلى ميمونة، مع ما عُرفت به كل واحدة.',
            fr: 'Les onze épouses du Prophète ﷺ dans l’ordre de leur mariage, de Khadija à Maymouna, avec ce qui est connu de chacune.'
        }
    },
    {
        id: 'ashara', path: '/al-ashara-al-mubashsharun/', icon: 'stars', color: '#664087', group: 'people',
        name: { en: 'The Ten promised Paradise', ar: 'العشرة المبشرون بالجنة', fr: 'Les Dix promis au Paradis' },
        desc: {
            en: 'The hadith that names them, then each of the ten: the four caliphs and the six others, with what he is known for.',
            ar: 'الحديث الذي ذكرهم، ثم كل واحد من العشرة: الخلفاء الأربعة والستة الباقون، مع ما عُرف به.',
            fr: 'Le hadith qui les nomme, puis chacun des dix : les quatre califes et les six autres, avec ce qui le distingue.'
        }
    },
    {
        id: 'suwar', path: '/asma-as-suwar/', icon: 'label', color: '#3d3b72', group: 'discover',
        name: { en: 'The names of the surahs', ar: 'أسماء السور ومعانيها', fr: 'Les noms des sourates' },
        desc: {
            en: 'Why each of the 114 surahs carries its name: the story, oath or word it comes from, with a link to the verse.',
            ar: 'لماذا سُمّيت كل سورة من السور المئة والأربع عشرة باسمها: القصة أو القسم أو الكلمة التي أُخذ منها، مع رابط الآية.',
            fr: 'Pourquoi chacune des 114 sourates porte son nom : le récit, le serment ou le mot d’où il vient, avec un lien vers le verset.'
        }
    },
    {
        id: 'siyamtrack', path: '/mutabaat-as-siyam/', icon: 'event_available', color: '#743974', group: 'fasting',
        name: { en: 'Fasting tracker', ar: 'متابعة الصيام', fr: 'Suivi du jeûne' },
        desc: {
            en: 'The days of Ramadan to make up, ticked off one by one, and a Hijri month calendar for the white days, Mondays and Thursdays, ʿArafa, ʿAshura and Shawwal.',
            ar: 'أيام رمضان التي عليك قضاؤها تعلّم عليها يومًا يومًا، وتقويم هجري للأيام البيض والاثنين والخميس وعرفة وعاشوراء وست شوال.',
            fr: 'Les jours de Ramadan à rattraper, cochés un à un, et un calendrier hégirien pour les jours blancs, lundis et jeudis, ʿArafa, ʿAchoura et Chawwal.'
        }
    },
    {
        id: 'shukr', path: '/ash-shukr/', icon: 'edit_note', color: '#713d65', group: 'faith',
        name: { en: 'Gratitude', ar: 'الشكر', fr: 'La gratitude' },
        desc: {
            en: 'A journal of three blessings a day, kept on your device, then what shukr is and the ways to be grateful.',
            ar: 'دفتر لثلاث نعم كل يوم يبقى على جهازك، ثم ما هو الشكر وطرقه.',
            fr: 'Un journal de trois bienfaits par jour, gardé sur ton appareil, puis ce qu’est le chukr et les façons d’être reconnaissant.'
        }
    },
    {
        id: 'wird', path: '/al-wird-al-yawmi/', icon: 'checklist', color: '#8e5e39', group: 'daily',
        name: { en: 'My daily wird', ar: 'وردي اليومي', fr: 'Mon wird quotidien' },
        desc: {
            en: 'Choose your daily deeds, or add your own, tick them each day, and watch the week fill up.',
            ar: 'اختر أعمالك اليومية أو أضف ما تشاء، وعلّم عليها كل يوم، وتابع أسبوعك.',
            fr: 'Choisis tes œuvres quotidiennes, ou ajoute les tiennes, coche-les chaque jour, et regarde la semaine se remplir.'
        }
    },
    {
        id: 'sirakids', path: '/as-sira-lil-atfal/', icon: 'child_care', color: '#c07a3a', group: 'family',
        name: { en: 'The Sira for children', ar: 'السيرة للأطفال', fr: 'La Sira pour les enfants' },
        desc: {
            en: 'The life of the Prophet ﷺ in simple steps, from Makka to Madina, and what he was like with children and at home.',
            ar: 'حياة النبي ﷺ بخطوات سهلة، من مكة إلى المدينة، وكيف كان مع الأطفال وفي بيته.',
            fr: 'La vie du Prophète ﷺ en étapes simples, de La Mecque à Médine, et comment il était avec les enfants et à la maison.'
        }
    },
    {
        id: 'huruf', path: '/al-huruf-al-arabiyya/', icon: 'abc', color: '#d0702a', group: 'family',
        name: { en: 'Arabic letters', ar: 'الحروف العربية', fr: 'Les lettres arabes' },
        desc: {
            en: 'The 28 letters with their names, their four shapes and a word with a picture, then a game: which letter is this?',
            ar: 'الحروف الثمانية والعشرون بأسمائها وأشكالها الأربعة وكلمة بصورة، ثم لعبة: ما هذا الحرف؟',
            fr: 'Les 28 lettres avec leur nom, leurs quatre formes et un mot illustré, puis un jeu : quelle est cette lettre ?'
        }
    },
    {
        id: 'tilawa', path: '/sujud-at-tilawa/', icon: 'south', color: '#39668e', group: 'read',
        name: { en: 'The prostrations of recitation', ar: 'سجدات التلاوة', fr: 'Les prosternations de récitation' },
        desc: {
            en: 'Their merit, the fifteen places in the mushaf, how to prostrate and what to say, and the rulings.',
            ar: 'فضلها، ومواضعها الخمسة عشر في المصحف، وكيفيتها وما يقال فيها، وأحكامها.',
            fr: 'Leur mérite, les quinze endroits du mushaf, comment se prosterner et quoi dire, et les règles.'
        }
    },
    {
        id: 'tajwid', path: '/at-tajwid/', icon: 'graphic_eq', color: '#2c5f81', group: 'read',
        name: { en: 'Tajwid for beginners', ar: 'التجويد للمبتدئين', fr: 'Le tajwid pour débutants' },
        desc: {
            en: 'Nun sakina and tanwin, mim sakina, ghunna, qalqala, the madd and stopping, each with its letters and an example.',
            ar: 'النون الساكنة والتنوين، والميم الساكنة، والغنّة، والقلقلة، والمدود، والوقف، مع الحروف والأمثلة.',
            fr: 'Noun sakin et tanwin, mim sakin, ghounna, qalqala, le madd et l’arrêt, avec les lettres et un exemple.'
        }
    },
    {
        id: 'amthal', path: '/amthal-al-quran/', icon: 'lightbulb', color: '#3f3678', group: 'discover',
        name: { en: 'The parables of the Quran', ar: 'أمثال القرآن', fr: 'Les paraboles du Coran' },
        desc: {
            en: 'Sixteen parables, on faith and disbelief, spending and this world, each with its verse and its lesson.',
            ar: 'ستة عشر مثلًا في الإيمان والكفر، والإنفاق، والدنيا، مع الآية والعبرة.',
            fr: 'Seize paraboles, sur la foi et la mécréance, la dépense et ce monde, avec le verset et la leçon.'
        }
    },
    {
        id: 'qisasq', path: '/qisas-al-quran/', icon: 'auto_stories', color: '#544c94', group: 'discover',
        name: { en: 'Stories of the Quran', ar: 'قصص القرآن', fr: 'Les récits du Coran' },
        desc: {
            en: 'The stories of al-Kahf, the arrogant and their end, believers who stood firm, and two stories the Prophet ﷺ told.',
            ar: 'قصص سورة الكهف، وعاقبة المتكبّرين، ومؤمنون ثبتوا، وقصتان رواهما النبي ﷺ.',
            fr: 'Les récits d’al-Kahf, les arrogants et leur fin, des croyants restés fermes, et deux récits du Prophète ﷺ.'
        }
    },
    {
        id: 'mutashabihat', path: '/al-mutashabihat/', icon: 'compare_arrows', color: '#317d47', group: 'habits',
        name: { en: 'Look-alike verses', ar: 'متشابهات الحفظ', fr: 'Les versets semblables' },
        desc: {
            en: 'Verse pairs that memorisers mix up, side by side, with a key to tell each apart.',
            ar: 'أزواج من الآيات يخلط بينها الحفّاظ، متجاورة، مع ضابط يميّز كل واحدة.',
            fr: 'Les paires de versets que les mémorisateurs confondent, côte à côte, avec un repère pour chacune.'
        }
    },
    {
        id: 'shamail', path: '/ash-shamail/', icon: 'face', color: '#8d633a', group: 'seerah',
        name: { en: 'The description of the Prophet ﷺ', ar: 'الشمائل المحمدية', fr: 'La description du Prophète ﷺ' },
        desc: {
            en: 'How he looked ﷺ, how he spoke, ate, slept and smiled, from authentic hadith.',
            ar: 'صفته ﷺ الخَلقية، وكيف كان يتكلّم ويأكل وينام ويبتسم، من الأحاديث الصحيحة.',
            fr: 'Son apparence ﷺ, sa façon de parler, manger, dormir et sourire, d’après les hadiths authentiques.'
        }
    },
    {
        id: 'mujizat', path: '/mujizat-an-nabi/', icon: 'auto_awesome', color: '#a6743a', group: 'seerah',
        name: { en: 'The miracles of the Prophet ﷺ', ar: 'معجزات النبي ﷺ', fr: 'Les miracles du Prophète ﷺ' },
        desc: {
            en: 'The Quran, the lasting miracle; the signs the Companions saw; and what he foretold.',
            ar: 'القرآن المعجزة الباقية، والآيات التي رآها الصحابة، وما أخبر به.',
            fr: 'Le Coran, miracle durable ; les signes vus par les Compagnons ; et ce qu’il annonça.'
        }
    },
    {
        id: 'sahabiyat', path: '/as-sahabiyat/', icon: 'woman', color: '#5d3776', group: 'people',
        name: { en: 'The women Companions', ar: 'الصحابيات', fr: 'Les femmes Compagnons' },
        desc: {
            en: 'Fatima, then women of faith and courage, of knowledge and service, from Sumayya to Rufayda.',
            ar: 'فاطمة، ثم نساء الإيمان والشجاعة والعلم والخدمة، من سمية إلى رفيدة.',
            fr: 'Fatima, puis des femmes de foi et de courage, de savoir et de service, de Soumayya à Roufayda.'
        }
    },
    {
        id: 'alam', path: '/alam-al-umma/', icon: 'history_edu', color: '#744087', group: 'people',
        name: { en: 'Great figures of the Ummah', ar: 'أعلام الأمة', fr: 'Grandes figures de la Oumma' },
        desc: {
            en: 'The Successors, the great scholars and the leaders after the Companions, with their dates and what they left.',
            ar: 'التابعون وكبار العلماء والقادة بعد الصحابة، مع تواريخهم وما تركوه.',
            fr: 'Les Successeurs, les grands savants et les chefs après les Compagnons, avec leurs dates et leur héritage.'
        }
    },
    {
        id: 'tawbah', path: '/at-tawba/', icon: 'replay', color: '#924f80', group: 'faith',
        name: { en: 'Repentance', ar: 'التوبة', fr: 'Le repentir' },
        desc: {
            en: 'Allah’s joy at it, its conditions, rights owed to people, until when the door is open, and starting again after a relapse.',
            ar: 'فرح الله بها، وشروطها، وردّ الحقوق، ومتى يُغلق بابها، والبدء من جديد بعد العودة إلى الذنب.',
            fr: 'La joie d’Allah, ses conditions, les droits des gens, jusqu’à quand la porte est ouverte, et recommencer après une rechute.'
        }
    },
    {
        id: 'rida', path: '/ar-rida/', icon: 'spa', color: '#7b4c6f', group: 'faith',
        name: { en: 'Contentment with the decree', ar: 'الرضا بالقضاء', fr: 'L’agrément du décret' },
        desc: {
            en: 'The taste of faith, the pen has dried, what contentment is not, and words that bring it.',
            ar: 'طعم الإيمان، وجفّت الصحف، وما ليس رضًا، وكلمات تجلبه.',
            fr: 'Le goût de la foi, le calame a séché, ce que l’agrément n’est pas, et des paroles qui l’apportent.'
        }
    },
    {
        id: 'haya', path: '/al-haya/', icon: 'visibility', color: '#6c425f', group: 'faith',
        name: { en: 'Modesty', ar: 'الحياء', fr: 'La pudeur' },
        desc: {
            en: 'A branch of faith; modesty before Allah, before people and online; and the shyness that keeps you from good.',
            ar: 'شعبة من الإيمان، والحياء من الله ومن الناس وعلى الشاشة، والحياء المذموم.',
            fr: 'Une branche de la foi ; la pudeur devant Allah, devant les gens et en ligne ; et la timidité qui empêche le bien.'
        }
    },
    {
        id: 'tawadu', path: '/at-tawadu/', icon: 'trending_up', color: '#81466f', group: 'faith',
        name: { en: 'Humility and pride', ar: 'التواضع والكبر', fr: 'L’humilité et l’orgueil' },
        desc: {
            en: 'What pride is and is not, humility raises, his humility ﷺ, and a checklist to examine yourself.',
            ar: 'ما الكبر وما ليس كبرًا، والتواضع يرفع، وتواضعه ﷺ، وقائمة تفحص بها نفسك.',
            fr: 'Ce qu’est l’orgueil et ce qu’il n’est pas, l’humilité élève, son humilité ﷺ, et une liste pour s’examiner.'
        }
    },
    {
        id: 'huzn', path: '/al-hamm-wal-huzn/', icon: 'cloud', color: '#586a89', group: 'hardship',
        name: { en: 'Anxiety and sadness', ar: 'الهمّ والحزن', fr: 'L’inquiétude et la tristesse' },
        desc: {
            en: 'Nothing is wasted, the duʿas of distress from the Sunnah, and what helps, including seeing a doctor.',
            ar: 'لا يضيع شيء، وأدعية الكرب من السنة، وما يعين، ومنه مراجعة الطبيب.',
            fr: 'Rien n’est perdu, les invocations de détresse de la Sunna, et ce qui aide, y compris voir un médecin.'
        }
    },
    {
        id: 'idman', path: '/at-takhallus-min-al-idman/', icon: 'self_improvement', color: '#5a5f86', group: 'hardship',
        name: { en: 'Breaking an addiction', ar: 'التخلص من الإدمان', fr: 'Se libérer d’une addiction' },
        keywords: 'addiction smoking vaping pornography porn gambling betting alcohol drugs quit relapse إدمان تدخين إباحية قمار مراهنة خمر مخدرات انتكاس addiction tabac pornographie jeux paris alcool drogue rechute',
        desc: {
            en: 'Smoking, vaping, pornography, gambling, alcohol and drugs: hope first, practical steps and a plan, falling without despair, and getting help.',
            ar: 'التدخين والإباحية والقمار والخمر والمخدرات: الرجاء أولًا، وخطوات عملية وخطة، والسقوط بلا يأس، وطلب المساعدة.',
            fr: 'Tabac, vapoteuse, pornographie, jeux, alcool et drogue : l’espoir d’abord, des étapes et un plan, rechuter sans désespérer, se faire aider.'
        }
    },
    {
        id: 'heavy', path: '/hina-yathqul-al-hamm/', icon: 'support', color: '#4a5d7a', group: 'hardship',
        name: { en: 'When it is too heavy', ar: 'حين يثقل الهم', fr: 'Quand c’est trop lourd' },
        keywords: 'depression anxiety suicide mental health therapy sadness despair crisis help اكتئاب قلق انتحار صحة نفسية علاج نفسي حزن يأس dépression anxiété suicide santé mentale thérapie',
        desc: {
            en: 'Depression and anxiety are not weak faith: urgent help first, the sorrow of the prophets, treatment with duʿa, small daily steps, and helping a friend.',
            ar: 'الاكتئاب والقلق ليسا ضعف إيمان: المساعدة العاجلة أولًا، وحزن الأنبياء، والعلاج مع الدعاء، وخطوات يومية صغيرة، وإعانة الصديق.',
            fr: 'La dépression et l’anxiété ne sont pas une foi faible : l’aide urgente d’abord, la tristesse des prophètes, le traitement avec l’invocation, de petits pas, aider un ami.'
        }
    },
    {
        id: 'zuhd', path: '/az-zuhd/', icon: 'eco', color: '#8b5579', group: 'faith',
        name: { en: 'Zuhd and contentment', ar: 'الزهد والقناعة', fr: 'La zuhd et le contentement' },
        desc: {
            en: 'What this world is worth, real wealth of the soul, zuhd is not poverty, and living lightly today.',
            ar: 'قيمة الدنيا، والغنى غنى النفس، والزهد ليس فقرًا، وزهد اليوم.',
            fr: 'Ce que vaut ce monde, la richesse de l’âme, la zuhd n’est pas la pauvreté, et vivre léger aujourd’hui.'
        }
    },
    {
        id: 'ayman', path: '/al-ayman-wan-nudhur/', icon: 'handshake', color: '#569b46', group: 'life',
        name: { en: 'Oaths, vows and expiations', ar: 'الأيمان والنذور والكفارات', fr: 'Serments, vœux et expiations' },
        desc: {
            en: 'Swearing only by Allah, the three kinds of oath, breaking one for the better, vows, and an expiation calculator.',
            ar: 'الحلف بالله وحده، وأنواع اليمين، والحنث إلى ما هو خير، والنذر، مع حاسبة للكفارة.',
            fr: 'Jurer seulement par Allah, les trois sortes de serment, rompre pour le mieux, les vœux, et un calculateur d’expiation.'
        }
    },
    {
        id: 'tayammum', path: '/at-tayammum/', icon: 'landscape', color: '#3f94a2', group: 'purity',
        name: { en: 'Tayammum and wiping over socks', ar: 'التيمم والمسح على الخفين', fr: 'Le tayammoum et l’essuyage des chaussettes' },
        desc: {
            en: 'When dry ablution is allowed and how, then wiping over khuffs and socks: conditions, duration, and splints.',
            ar: 'متى يُشرع التيمم وكيف، ثم المسح على الخفين والجوارب: الشروط والمدة والجبيرة.',
            fr: 'Quand l’ablution sèche est permise et comment, puis l’essuyage des khuffs et chaussettes : conditions, durée, attelles.'
        }
    },
    {
        id: 'rifq', path: '/ar-rifq-bil-hayawan/', icon: 'pets', color: '#855d42', group: 'character',
        name: { en: 'Kindness to animals', ar: 'الرفق بالحيوان', fr: 'La bonté envers les animaux' },
        desc: {
            en: 'Paradise and Hell for how an animal was treated, their rights, slaughtering well, pets and pests.',
            ar: 'جنّة ونار في معاملة الحيوان، وحقوقه، وإحسان الذبح، والحيوانات الأليفة والمؤذية.',
            fr: 'Paradis et Enfer selon le traitement d’un animal, leurs droits, bien abattre, animaux de compagnie et nuisibles.'
        }
    },
    {
        id: 'tibb', path: '/at-tibb-an-nabawi/', icon: 'healing', color: '#498344', group: 'life',
        name: { en: 'Prophetic medicine', ar: 'الطب النبوي', fr: 'La médecine prophétique' },
        desc: {
            en: 'Every illness has a cure; honey, black seed, ʿajwa, Zamzam, talbina and cupping; prevention; and why you still see a doctor.',
            ar: 'لكل داء دواء: العسل والحبة السوداء والعجوة وزمزم والتلبينة والحجامة، والوقاية، ولماذا تراجع الطبيب.',
            fr: 'Toute maladie a un remède ; miel, nigelle, ʿajwa, Zamzam, talbina et hijama ; la prévention ; et pourquoi voir un médecin.'
        }
    },
    {
        id: 'bia', path: '/al-islam-wal-bia/', icon: 'eco', color: '#9d6a43', group: 'character',
        name: { en: 'Islam and the environment', ar: 'الإسلام والبيئة', fr: 'L’islam et l’environnement' },
        desc: {
            en: 'The earth as a trust, water without waste, planting as charity, keeping places clean, and a daily checklist.',
            ar: 'الأرض أمانة، والماء بلا إسراف، والغرس صدقة، ونظافة الأماكن، وقائمة يومية.',
            fr: 'La terre comme dépôt, l’eau sans gaspillage, planter comme aumône, garder les lieux propres, et une liste quotidienne.'
        }
    },
    {
        id: 'jinn', path: '/alam-al-jinn/', icon: 'local_fire_department', color: '#705a87', group: 'hereafter',
        name: { en: 'The world of the jinn', ar: 'عالم الجن', fr: 'Le monde des djinns' },
        desc: {
            en: 'Who the jinn are, the qarin, what they can and cannot do, magic, daily protection, and how to spot a charlatan.',
            ar: 'من هم الجن، والقرين، وما يقدرون عليه وما لا يقدرون، والسحر، والتحصين اليومي، وعلامات المشعوذ.',
            fr: 'Qui sont les djinns, le qarin, ce qu’ils peuvent ou non, la magie, la protection quotidienne, et repérer un charlatan.'
        }
    },
    {
        id: 'idda', path: '/hasibat-al-idda/', icon: 'hourglass_top', color: '#4a5a7d', group: 'tools',
        name: { en: 'ʿIdda calculator: death, divorce, pregnancy', ar: 'حاسبة العدة: الوفاة والطلاق والحامل', fr: 'Calculateur de ʿidda : décès, divorce, grossesse' },
        desc: {
            en: 'When the waiting period ends after a death or a divorce — by cycles, by months, or for a pregnant woman at the expected birth — on the Hijri calendar, with the rulings of mourning and of the divorced woman.',
            ar: 'متى تنقضي العدة بعد الوفاة أو الطلاق — بالأقراء أو بالأشهر، وللحامل بالولادة المتوقعة — بالتقويم الهجري، مع أحكام الإحداد والمطلّقة.',
            fr: 'Quand finit le délai d’attente après un décès ou un divorce — par cycles, par mois, ou pour la femme enceinte à la naissance attendue — sur le calendrier hégirien, avec les règles du deuil et de la divorcée.'
        }
    },
    {
        id: 'hifzplan', path: '/mukhattat-al-hifz/', icon: 'school', color: '#388f4a', group: 'habits',
        name: { en: 'Memorisation planner', ar: 'مخطط الحفظ', fr: 'Plan de mémorisation' },
        desc: {
            en: 'Choose what to memorise and your pace: a finish date, each day\'s new portion and reviews, and your progress.',
            ar: 'اختر ما تحفظ ووتيرتك: موعد الختام، وجديد كل يوم ومراجعته، وتقدّمك.',
            fr: 'Choisis quoi mémoriser et ton rythme : une date de fin, la portion et les révisions du jour, et ta progression.'
        }
    },
    {
        id: 'wudukids', path: '/al-wudu-lil-atfal/', icon: 'water_drop', color: '#2f8f8a', group: 'family',
        name: { en: 'Wudu for kids', ar: 'الوضوء للأطفال', fr: 'Les ablutions pour les enfants' },
        desc: {
            en: 'Wudu one step at a time, with a big picture and a tap for each washing, the duʿa at the end, and tips for parents.',
            ar: 'الوضوء خطوة خطوة، بصورة كبيرة وضغطة لكل غسلة، والدعاء في آخره، ونصائح للأهل.',
            fr: 'Les ablutions étape par étape, avec une grande image et une touche par lavage, la doua à la fin, et des conseils aux parents.'
        }
    },
    {
        id: 'memory', path: '/lubat-adh-dhakira/', icon: 'extension', color: '#c07a3a', group: 'family',
        name: { en: 'Memory game', ar: 'لعبة الذاكرة', fr: 'Jeu de mémoire' },
        desc: {
            en: 'Match each picture with its Arabic word, or two pictures for the little ones, in three sizes, with your best score.',
            ar: 'طابق كل صورة مع كلمتها العربية، أو صورتين للصغار، بثلاثة أحجام، مع أفضل نتيجة.',
            fr: 'Associe chaque image à son mot arabe, ou deux images pour les petits, en trois tailles, avec ton record.'
        }
    },
    {
        id: 'arqam', path: '/al-arqam-wal-alwan/', icon: 'palette', color: '#d0702a', group: 'family',
        name: { en: 'Numbers and colours', ar: 'الأرقام والألوان', fr: 'Nombres et couleurs' },
        desc: {
            en: 'Numbers 0–10 and the colours in Arabic, to tap and hear, then a quiz.',
            ar: 'الأرقام من الصفر إلى العشرة والألوان بالعربية، تضغط وتسمع، ثم اختبار.',
            fr: 'Les nombres de 0 à 10 et les couleurs en arabe, à toucher et écouter, puis un quiz.'
        }
    },
    {
        id: 'starweek', path: '/jadwal-an-nujum/', icon: 'star', color: '#c9a227', group: 'family',
        name: { en: 'Weekly star chart', ar: 'جدول النجوم الأسبوعي', fr: 'Tableau d’étoiles de la semaine' },
        desc: {
            en: 'A star for each good deed each day, for one child or several, with a weekly goal and a reward.',
            ar: 'نجمة لكل عمل صالح كل يوم، لطفل أو أكثر، مع هدف أسبوعي ومكافأة.',
            fr: 'Une étoile par bonne action chaque jour, pour un ou plusieurs enfants, avec un objectif et une récompense.'
        }
    },
    {
        id: 'qisaskids', path: '/qisas-al-quran-lil-atfal/', icon: 'menu_book', color: '#6a4a9a', group: 'family',
        name: { en: 'Quran stories for kids', ar: 'قصص القرآن للأطفال', fr: 'Histoires du Coran pour enfants' },
        desc: {
            en: 'Eleven true stories from the Quran told simply, from Nuh’s ark to Luqman’s advice, each with what we learn.',
            ar: 'إحدى عشرة قصة من القرآن بأسلوب بسيط، من سفينة نوح إلى وصايا لقمان، مع ما نتعلّمه.',
            fr: 'Onze histoires vraies du Coran racontées simplement, de l’arche de Nouh aux conseils de Louqman, avec ce qu’on apprend.'
        }
    },
    {
        id: 'firstweek', path: '/usbui-al-awwal/', icon: 'event_upcoming', color: '#365d78', group: 'newcomers',
        name: { en: 'My first week in Islam', ar: 'أسبوعي الأول في الإسلام', fr: 'Ma première semaine en islam' },
        desc: {
            en: 'One small step a day for a new Muslim: the testimony and the bath, wudu, al-Fatiha, the five prayers, beliefs, daily life and family, each with a checklist.',
            ar: 'خطوة صغيرة كل يوم للمسلم الجديد: الشهادتان والغسل، والوضوء، والفاتحة، والصلوات الخمس، والعقيدة، والحياة اليومية، والأهل، مع قائمة لكل يوم.',
            fr: 'Un petit pas par jour pour un nouveau musulman : la chahada et le bain, les ablutions, al-Fatiha, les cinq prières, la foi, la vie quotidienne et la famille, avec une liste par jour.'
        }
    },
    {
        id: 'ammawords', path: '/maani-kalimat-amma/', icon: 'match_word', color: '#41419f', group: 'understand',
        name: { en: 'Juz ʿAmma word by word', ar: 'معاني كلمات جزء عمّ', fr: 'Juz ʿAmma mot à mot' },
        desc: {
            en: 'Each verse of surahs 78–114 with its words explained from Tafsir al-Jalalayn, the translation, and a mode to test yourself.',
            ar: 'كل آية من سور جزء عمّ مع معاني كلماتها من تفسير الجلالين، ووضع لاختبار نفسك.',
            fr: 'Chaque verset des sourates 78–114 avec ses mots expliqués par le Tafsir al-Jalalayn, la traduction, et un mode pour se tester.'
        }
    },
    {
        id: 'badsalat', path: '/adhkar-bad-as-salat/', icon: 'done_all', color: '#a2443f', group: 'remember',
        name: { en: 'Adhkar after the prayer', ar: 'أذكار بعد الصلاة', fr: 'Adhkar après la prière' },
        desc: {
            en: 'The words said after every obligatory prayer, in their order, each with a counter: istighfar, the 33·33·33 + 1, Ayat al-Kursi, the Quls.',
            ar: 'ما يقال دبر كل صلاة مكتوبة بترتيبه، مع عدّاد لكل ذكر: الاستغفار، والتسبيح ٣٣·٣٣·٣٣ وتمام المئة، وآية الكرسي، والمعوذات.',
            fr: 'Les paroles dites après chaque prière obligatoire, dans leur ordre, chacune avec un compteur : istighfar, les 33·33·33 + 1, Âyat al-Koursî, les Qouls.'
        }
    },
    {
        id: 'kalimat', path: '/al-kalimat-al-mia/', icon: 'style', color: '#446d83', group: 'arabic',
        name: { en: 'The 100 most frequent words of the Quran', ar: 'الكلمات المئة الأكثر ورودًا في القرآن', fr: 'Les 100 mots les plus fréquents du Coran' },
        desc: {
            en: 'A hundred words that make up almost half of the Quran’s words: flashcards, their meanings, how often each occurs and where it first appears.',
            ar: 'مئة كلمة تشكّل قرابة نصف كلمات القرآن: بطاقات ومعانيها وعدد ورود كل كلمة وأول موضع لها.',
            fr: 'Cent mots qui forment presque la moitié des mots du Coran : cartes, sens, fréquence et premier verset de chacun.'
        }
    },
    {
        id: 'akmil', path: '/akmil-al-aya/', icon: 'extension', color: '#3e8958', group: 'habits',
        name: { en: 'Complete the verse', ar: 'أكمل الآية', fr: 'Complétez le verset' },
        desc: {
            en: 'A verse is shown: pick the one that follows. Test what you have memorised of al-Fatiha, al-Mulk and Juz ʿAmma.',
            ar: 'تُعرض آية فاختر التي تليها: اختبر حفظك للفاتحة والملك وجزء عمّ.',
            fr: 'Un verset s’affiche : choisissez celui qui suit. Testez votre mémorisation d’al-Fatiha, al-Moulk et du Juz ʿAmma.'
        }
    },
    {
        id: 'rattib', path: '/rattib-al-ayat/', icon: 'reorder', color: '#3fa265', group: 'habits',
        name: { en: 'Put the verses in order', ar: 'رتّب الآيات', fr: 'Remettez les versets en ordre' },
        desc: {
            en: 'The verses of a short surah, shuffled: tap them in their order.',
            ar: 'آيات سورة قصيرة مخلوطة: اضغط عليها بترتيبها.',
            fr: 'Les versets d’une courte sourate, mélangés : touchez-les dans leur ordre.'
        }
    },
    {
        id: 'timeline', path: '/al-khatt-az-zamani/', icon: 'timeline', color: '#6d3e6f', group: 'months',
        name: { en: 'The year’s timeline', ar: 'الخط الزمني للسنة', fr: 'La frise de l’année' },
        desc: {
            en: 'Every event from today to a year ahead in one long list: fasting days, virtuous days, Ramadan, the Eids and the seasons, with Hijri and Gregorian dates.',
            ar: 'كل المناسبات من اليوم إلى سنة قادمة في قائمة واحدة: أيام الصيام والأيام الفاضلة ورمضان والعيدان والمواسم، بالتاريخين الهجري والميلادي.',
            fr: 'Tous les événements d’aujourd’hui à un an en une longue liste : jours de jeûne, jours de mérite, Ramadan, les Aïds et les saisons, en dates hégiriennes et grégoriennes.'
        }
    },
    {
        id: 'asmanabi', path: '/asma-an-nabi/', icon: 'badge', color: '#80542d', group: 'seerah',
        name: { en: 'The names of the Prophet ﷺ', ar: 'أسماء النبي ﷺ', fr: 'Les noms du Prophète ﷺ' },
        desc: {
            en: 'The names he gave himself — Muhammad, Ahmad, al-Mahi, al-Hashir, al-ʿAqib… — and how the Quran describes him, each with its proof.',
            ar: 'الأسماء التي سمّى بها نفسه — محمد وأحمد والماحي والحاشر والعاقب… — وأوصافه في القرآن، كلٌّ بدليله.',
            fr: 'Les noms qu’il s’est donnés — Muhammad, Ahmad, al-Mahi, al-Hachir, al-ʿAqib… — et comment le Coran le décrit, chacun avec sa preuve.'
        }
    },
    {
        id: 'rasail', path: '/rasail-an-nabi/', icon: 'mail', color: '#9f7d41', group: 'seerah',
        name: { en: 'The letters of the Prophet ﷺ to the kings', ar: 'رسائل النبي ﷺ إلى الملوك', fr: 'Les lettres du Prophète ﷺ aux rois' },
        desc: {
            en: 'The letter to Heraclius in full, and the envoys to Kisra, the Negus, al-Muqawqis and the other rulers, with how each answered.',
            ar: 'الكتاب إلى هرقل بنصّه، والرسل إلى كسرى والنجاشي والمقوقس وسائر الملوك، وبماذا أجاب كلٌّ منهم.',
            fr: 'La lettre à Héraclius en entier, et les émissaires vers Kisra, le Négus, al-Mouqawqis et les autres souverains, avec la réponse de chacun.'
        }
    },
    {
        id: 'ghazawat', path: '/ghazawat-an-nabi/', icon: 'shield', color: '#936d34', group: 'seerah',
        name: { en: 'The battles of the Prophet ﷺ', ar: 'غزوات النبي ﷺ', fr: 'Les batailles du Prophète ﷺ' },
        desc: {
            en: 'From Badr to Tabuk in order: what happened, the verses revealed, the lessons, and the rules of war he set.',
            ar: 'من بدر إلى تبوك بترتيبها: ما وقع، وما نزل فيها، والدروس، وآداب الحرب.',
            fr: 'De Badr à Tabouk dans l’ordre : ce qui s’y passa, les versets révélés, les leçons et les règles de la guerre.'
        }
    },
    {
        id: 'jariya', path: '/as-sadaqa-al-jariya/', icon: 'all_inclusive', color: '#99486b', group: 'zakat',
        name: { en: 'Sadaqa jariya: the charity that continues', ar: 'الصدقة الجارية', fr: 'La sadaqa jariya : l’aumône continue' },
        desc: {
            en: 'The deeds whose reward keeps flowing after death — a tree, water, a mosque, a waqf, knowledge — and ideas to start one.',
            ar: 'الأعمال التي يجري أجرها بعد الموت — شجرة، ماء، مسجد، وقف، علم — وأفكار تبدأ بها.',
            fr: 'Les actes dont la récompense continue après la mort — un arbre, l’eau, une mosquée, un waqf, le savoir — et des idées pour commencer.'
        }
    },
    {
        id: 'talab', path: '/adab-talab-al-ilm/', icon: 'local_library', color: '#4a637d', group: 'arabic',
        name: { en: 'Etiquette of seeking knowledge', ar: 'آداب طلب العلم', fr: 'L’éthique de la quête du savoir' },
        desc: {
            en: 'Its virtue, the intention, the manners of the student, the duʿas for knowledge and a student’s daily list.',
            ar: 'فضله، والنية، وآداب الطالب، وأدعية العلم، وقائمة يومية لطالب العلم.',
            fr: 'Son mérite, l’intention, les manières de l’étudiant, les invocations pour le savoir et une liste quotidienne.'
        }
    },
    {
        id: 'ruya', path: '/ar-ruya-fil-islam/', icon: 'bedtime', color: '#3d723b', group: 'life',
        name: { en: 'Dreams in Islam', ar: 'الرؤى والأحلام في الإسلام', fr: 'Les rêves en islam' },
        desc: {
            en: 'The three kinds of dreams, what to do after a good one and a bad one, dreams in the Quran, and what dreams are not.',
            ar: 'أنواع الرؤى الثلاثة، وما تفعل بعد الرؤيا الحسنة والحلم المكروه، والرؤى في القرآن، وما ليست الرؤى.',
            fr: 'Les trois sortes de rêves, que faire après un bon et un mauvais, les rêves dans le Coran, et ce que les rêves ne sont pas.'
        }
    },
    {
        id: 'nabat', path: '/an-nabat-fil-quran/', icon: 'park', color: '#493b72', group: 'discover',
        name: { en: 'Plants and food in the Quran', ar: 'النبات والطعام في القرآن', fr: 'Plantes et aliments dans le Coran' },
        desc: {
            en: 'The palm, the olive, the fig, the pomegranate, honey, milk and more: where the Quran names them, and what the Sunnah says.',
            ar: 'النخل والزيتون والتين والرمان والعسل واللبن وغيرها: مواضع ذكرها في القرآن، وما جاء في السنة.',
            fr: 'Le palmier, l’olivier, la figue, la grenade, le miel, le lait et d’autres : où le Coran les nomme, et ce que dit la Sunna.'
        }
    },
    {
        id: 'awakhir', path: '/al-ashr-al-awakhir/', icon: 'nights_stay', color: '#7f4285', group: 'fasting',
        name: { en: 'The last ten nights of Ramadan', ar: 'العشر الأواخر من رمضان', fr: 'Les dix dernières nuits de Ramadan' },
        desc: {
            en: 'A night-by-night planner for the last ten, how the Prophet ﷺ lived them, and Laylat al-Qadr.',
            ar: 'خطة ليلة بليلة للعشر الأواخر، وكيف كان النبي ﷺ يحييها، وليلة القدر.',
            fr: 'Un plan nuit par nuit pour les dix dernières, comment le Prophète ﷺ les vivait, et Laylat al-Qadr.'
        }
    },
    {
        id: 'alan', path: '/al-an/', icon: 'pace', color: '#7c4731', group: 'daily',
        name: { en: 'Now', ar: 'الآن', fr: 'Maintenant' },
        desc: {
            en: 'What fits this moment, and every other moment of the day, the week and the year: what is on now in colour, the rest greyed until its time.',
            ar: 'ما يناسب هذه اللحظة، وكل أوقات اليوم والأسبوع والسنة: ما حان وقته ملوّن، والباقي باهت حتى يحين.',
            fr: 'Ce qui convient à ce moment, et tous les autres moments de la journée, de la semaine et de l’année : en couleur ce qui est en cours, le reste grisé jusqu’à son heure.'
        }
    },
    {
        id: 'isra', path: '/al-isra-wal-miraj/', icon: 'travel_explore', color: '#7b5c32', group: 'seerah',
        name: { en: 'al-Israʾ and al-Miʿraj', ar: 'الإسراء والمعراج', fr: 'al-Israʾ et al-Miʿraj' },
        desc: {
            en: 'The Night Journey to Jerusalem and the ascent through the seven heavens, step by step from the authentic hadiths; the gift of the five prayers; what is known of its date.',
            ar: 'الإسراء إلى بيت المقدس والمعراج في السماوات السبع خطوة بخطوة من الأحاديث الصحيحة؛ وهدية الصلوات الخمس؛ وما يُعرف من تاريخه.',
            fr: 'Le Voyage nocturne vers Jérusalem et l’ascension à travers les sept cieux, pas à pas d’après les hadiths authentiques ; le cadeau des cinq prières ; ce que l’on sait de sa date.'
        }
    },
    {
        id: 'taam', path: '/adab-at-taam/', icon: 'flatware', color: '#5d7a33', group: 'life',
        name: { en: 'The etiquette of eating and drinking', ar: 'آداب الطعام والشراب', fr: 'Les règles du manger et du boire' },
        desc: {
            en: 'Eating little, bismillah and the right hand, wasting nothing, the duʿas before and after, drinking in three breaths, the guest and the host — from the authentic Sunnah.',
            ar: 'قلة الطعام، والتسمية واليمين، وعدم الإسراف، وأدعية الطعام قبله وبعده، والشرب على ثلاثة أنفاس، والضيف والمضيف — من السنة الصحيحة.',
            fr: 'Manger peu, la bismillah et la main droite, ne rien gaspiller, les invocations avant et après, boire en trois respirations, l’invité et l’hôte — d’après la Sunna authentique.'
        }
    },
    {
        id: 'tahajjud', path: '/salat-at-tahajjud/', icon: 'bedtime', color: '#2f6a5c', group: 'nawafil',
        name: { en: 'The Tahajjud prayer', ar: 'صلاة التهجد', fr: 'La prière du Tahajjoud' },
        desc: {
            en: 'The night prayer after sleep: what it is, its virtue, its time (the last third), how to pray it from waking to the Witr, the opening duʿas, how to help yourself wake, and making it up by day.',
            ar: 'صلاة الليل بعد النوم: ما هي، وفضلها، ووقتها (الثلث الأخير)، وكيفيتها من الاستيقاظ إلى الوتر، وأدعية الاستفتاح، وما يعين على القيام، وقضاؤها نهارًا.',
            fr: 'La prière de la nuit après le sommeil : ce qu’elle est, son mérite, son heure (le dernier tiers), comment la prier du réveil au Witr, les invocations d’ouverture, comment s’aider à se lever, et la rattraper le jour.'
        }
    },
    {
        id: 'saa', path: '/saat-al-ijaba/', icon: 'hourglass_top', color: '#3d79ae', group: 'friday',
        name: { en: 'The hour of answer on Friday', ar: 'ساعة الإجابة يوم الجمعة', fr: 'L’heure de l’exaucement le vendredi' },
        desc: {
            en: 'The hour of Friday in which duʿa is answered: when it is (from the khutba to the end of the prayer, or the last hour after ʿAsr), how to seize it, and the abundant salawat of the day.',
            ar: 'ساعة الجمعة التي يُستجاب فيها الدعاء: متى هي (من جلوس الإمام إلى انقضاء الصلاة، أو آخر ساعة بعد العصر)، وكيف تغتنمها، والإكثار من الصلاة على النبي ﷺ فيه.',
            fr: 'L’heure du vendredi où l’invocation est exaucée : quand elle est (du sermon à la fin de la prière, ou la dernière heure après le ʿAsr), comment la saisir, et les nombreuses salutations du jour.'
        }
    },
    {
        id: 'adhan', path: '/adhkar-al-adhan/', icon: 'campaign', color: '#2f7a6b', group: 'remember',
        name: { en: 'The adhkar of the adhan and the iqama', ar: 'أذكار الأذان والإقامة', fr: 'Les adhkar de l’adhan et de l’iqama' },
        desc: {
            en: 'What to say now, from your prayer times: repeat the adhan, the duʿa of al-wasila after it, duʿa until the iqama, then the rows and the opening duʿa — with a reminder at each adhan and before each iqama.',
            ar: 'ما تقوله الآن حسب مواقيت صلاتك: ترديد الأذان، ودعاء الوسيلة بعده، والدعاء إلى الإقامة، ثم تسوية الصفوف ودعاء الاستفتاح — مع تذكير عند كل أذان وقبل كل إقامة.',
            fr: 'Que dire maintenant, d’après vos horaires de prière : répéter l’adhan, l’invocation d’al-wasila après, invoquer jusqu’à l’iqama, puis les rangs et l’invocation d’ouverture — avec un rappel à chaque adhan et avant chaque iqama.'
        }
    },
    {
        id: 'quranwords', path: '/maani-kalimat-al-quran/', icon: 'translate', color: '#3d5a9e', group: 'understand',
        name: { en: 'The Quran word by word', ar: 'معاني كلمات القرآن', fr: 'Le Coran mot à mot' },
        desc: {
            en: 'All 30 ajzāʾ explained word by word from Tafsir al-Jalalayn: pick a juz and a surah, read each verse with the meaning of its words, or test yourself.',
            ar: 'الأجزاء الثلاثون مشروحة كلمة كلمة من تفسير الجلالين: اختر جزءًا وسورة، واقرأ كل آية مع معاني كلماتها، أو اختبر نفسك.',
            fr: 'Les 30 juz expliqués mot à mot d’après le Tafsir al-Jalalayn : choisis un juz et une sourate, lis chaque verset avec le sens de ses mots, ou teste-toi.'
        }
    },
    {
        id: 'nahw', path: '/nahw-al-quran/', icon: 'title', color: '#3d5f9e', group: 'understand',
        name: { en: 'Arabic grammar for the Quran', ar: 'النحو القرآني', fr: 'Grammaire arabe du Coran' },
        keywords: 'arabic grammar nahw irab cases verb noun particle idafa inna kana jussive نحو إعراب اسم فعل حرف إضافة إن كان grammaire arabe cas verbe nom particule',
        desc: {
            en: 'Short grammar lessons with Quranic examples: noun, verb and particle, the two sentences, the three cases, idafa, and the particles that change endings.',
            ar: 'دروس نحو قصيرة بأمثلة قرآنية: الاسم والفعل والحرف، والجملتان، والإعراب، والإضافة، والنواسخ والجوازم.',
            fr: 'De courtes leçons avec des exemples coraniques : nom, verbe et particule, les deux phrases, les trois cas, l’idafa, et les particules qui changent les terminaisons.'
        }
    },
    {
        id: 'myduas', path: '/daawati/', icon: 'front_hand', color: '#8f3855', group: 'dua',
        name: { en: 'My duʿa list', ar: 'دعواتي', fr: 'Mes invocations' },
        desc: {
            en: 'Your own needs and the people you pray for, kept private on your device — with a sign when a time of answer is on: after the adhan, the last third of the night, the rain, Friday’s last hour.',
            ar: 'حاجاتك ومن تدعو لهم، محفوظة على جهازك وحدك — مع تنبيه حين يحين وقت إجابة: بعد الأذان، والثلث الأخير، والمطر، وآخر ساعة من الجمعة.',
            fr: 'Tes besoins et ceux pour qui tu pries, gardés en privé sur ton appareil — avec un signe quand vient un moment d’exaucement : après l’adhan, le dernier tiers de la nuit, la pluie, la dernière heure du vendredi.'
        }
    },
    {
        id: 'ramadanready', path: '/al-istidad-li-ramadan/', icon: 'checklist', color: '#7a3c8b', group: 'fasting',
        name: { en: 'Getting ready for Ramadan', ar: 'الاستعداد لرمضان', fr: 'Se préparer au Ramadan' },
        desc: {
            en: 'From today to Ramadan: the fasts you still owe and the pace to make them up, your Quran goal and this week’s pages, and the habits to start now.',
            ar: 'من اليوم إلى رمضان: ما بقي عليك من قضاء ووتيرته، وهدفك من القرآن وصفحات هذا الأسبوع، والعادات التي تبدأ بها الآن.',
            fr: 'D’aujourd’hui au Ramadan : les jeûnes que tu dois encore et le rythme pour les rattraper, ton objectif de Coran et les pages de la semaine, et les habitudes à prendre dès maintenant.'
        }
    },
    {
        id: 'harvest', path: '/hasad-al-usbu/', icon: 'insights', color: '#367852', group: 'habits',
        name: { en: 'The week’s harvest', ar: 'حصاد الأسبوع', fr: 'La récolte de la semaine' },
        desc: {
            en: 'Your week in review from the trackers: prayers, Sunnah rakʿas, Quran, witr, adhkar and fasts against last week, the prayer to look after, and one goal for next week.',
            ar: 'أسبوعك من المتابعات: الصلوات وركعات السنن والقرآن والوتر والأذكار والصيام مقارنة بالأسبوع الماضي، والصلاة التي تحتاج عنايتك، وهدف للأسبوع القادم.',
            fr: 'Ta semaine d’après les suivis : prières, rakʿas sunna, Coran, witr, adhkar et jeûnes comparés à la semaine passée, la prière à soigner, et un objectif pour la suivante.'
        }
    },
    {
        id: 'rounds', path: '/adad-al-ashwat/', icon: 'cached', color: '#8a6d3b', group: 'hajj',
        name: { en: 'Tawaf and saʿi counter', ar: 'عدّاد الأشواط', fr: 'Compteur de tawaf et de saʿy' },
        desc: {
            en: 'One big button counts the seven rounds of tawaf or saʿi and says where each starts and ends, with the Sunnah of each — and keeps the count if the page closes.',
            ar: 'زر كبير يعدّ أشواط الطواف أو السعي السبعة، ويبيّن بداية كل شوط ونهايته وسننه، ويحفظ العدد إن أُغلقت الصفحة.',
            fr: 'Un grand bouton compte les sept tours de tawaf ou de saʿy, dit où chacun commence et finit, avec la Sunna de chacun — et garde le compte si la page se ferme.'
        }
    },
    {
        id: 'path', path: '/tariq-al-mutaallim/', icon: 'route', color: '#3f7ea2', group: 'newcomers',
        name: { en: 'The learner’s path', ar: 'طريق المتعلّم', fr: 'Le chemin de l’apprenant' },
        desc: {
            en: 'Thirty lessons in order, from belief, purity and prayer to the Prophet ﷺ, character and the Hereafter — one a day, with your next lesson always at the top.',
            ar: 'ثلاثون درسًا مرتّبة، من العقيدة والطهارة والصلاة إلى النبي ﷺ والأخلاق والآخرة — درس كل يوم، ودرسك التالي دائمًا في الأعلى.',
            fr: 'Trente leçons dans l’ordre, de la croyance, la purification et la prière au Prophète ﷺ, au caractère et à l’au-delà — une par jour, la suivante toujours en haut.'
        }
    },
    {
        id: 'hawl', path: '/hawl-az-zakat/', icon: 'event_repeat', color: '#2f7d5b', group: 'zakat',
        name: { en: 'My zakat year', ar: 'حول الزكاة', fr: 'Mon année de zakat' },
        desc: {
            en: 'Give the day your wealth reached the nisab: the Hijri day your zakat falls due each year, the days left, a reminder on the day in «Now», and the years paid.',
            ar: 'أعطِ اليوم الذي بلغ فيه مالك النصاب: اليوم الهجري الذي تجب فيه زكاتك كل عام، والأيام الباقية، وتنبيه يومها في «الآن»، والأحوال المؤدّاة.',
            fr: 'Donne le jour où tes biens ont atteint le nisab : le jour hégirien où ta zakat est due chaque année, les jours restants, un rappel le jour venu dans « Maintenant », et les années versées.'
        }
    },
    {
        id: 'sadaqalog', path: '/sijill-as-sadaqat/', icon: 'receipt_long', color: '#3a7f6a', group: 'zakat',
        name: { en: 'My sadaqa log', ar: 'سجلّ صدقاتي', fr: 'Mon journal d’aumônes' },
        desc: {
            en: 'A private log of what you give, this month’s total, the weeks in a row, and a regular sadaqa day with a reminder: a little, but always.',
            ar: 'سجلّ خاص لما تتصدّق به، ومجموع الشهر، والأسابيع المتتابعة، ويوم ثابت للصدقة مع تذكير: قليل دائم.',
            fr: 'Un journal privé de ce que tu donnes, le total du mois, les semaines d’affilée, et un jour d’aumône régulier avec un rappel : peu, mais toujours.'
        }
    },
    {
        id: 'silalog', path: '/sijill-as-sila/', icon: 'call', color: '#a0522d', group: 'home',
        name: { en: 'Keeping in touch', ar: 'سجلّ صلة الرحم', fr: 'Garder le lien' },
        desc: {
            en: 'Your relatives with how often you want to reach them and the last visit or call: the site tells you whose turn it is.',
            ar: 'أقاربك، وكل كم تريد أن تتواصل معهم، وآخر زيارة أو اتصال: يخبرك الموقع بمن حان دوره.',
            fr: 'Tes proches, la fréquence voulue et la dernière visite ou le dernier appel : le site te dit à qui c’est le tour.'
        }
    },
    {
        id: 'babynames', path: '/asma-al-mawalid/', icon: 'badge', color: '#b0527a', group: 'home',
        name: { en: 'Baby names', ar: 'أسماء المواليد', fr: 'Prénoms pour bébé' },
        desc: {
            en: '150 names for boys and girls with their meanings — prophets, Companions, ʿAbd names and good meanings — a shortlist to choose together, and the names to avoid.',
            ar: '١٥٠ اسمًا للأولاد والبنات بمعانيها: الأنبياء والصحابة وأسماء العبودية والمعاني الحسنة، وقائمة مختصرة تختاران منها معًا، والأسماء التي تُتجنّب.',
            fr: '150 prénoms de garçons et de filles avec leur sens — prophètes, Compagnons, noms en ʿAbd et beaux sens — une présélection à faire ensemble, et les noms à éviter.'
        }
    },
    {
        id: 'feelings', path: '/hasab-shuurik/', icon: 'mood', color: '#5b6fa8', group: 'hardship',
        name: { en: 'How do you feel?', ar: 'حسب شعورك', fr: 'Comment te sens-tu ?' },
        desc: {
            en: 'Anxious, sad, angry, afraid, guilty, grateful, lonely or low: a verse, a word of the Prophet ﷺ, and something to do now.',
            ar: 'قلق أو حزين أو غاضب أو خائف أو مذنب أو شاكر أو وحيد أو فاتر: آية، وكلمة من النبي ﷺ، وشيء تفعله الآن.',
            fr: 'Anxieux, triste, en colère, effrayé, coupable, reconnaissant, seul ou sans élan : un verset, une parole du Prophète ﷺ, et quelque chose à faire maintenant.'
        }
    },
    {
        id: 'searchall', path: '/al-bahth-ash-shamil/', icon: 'travel_explore', color: '#3a6ea5', group: 'search',
        name: { en: 'Search everything', ar: 'البحث الشامل', fr: 'Tout chercher' },
        desc: {
            en: 'One box for the whole site: the Quran, Hisn al-Muslim, the names of Allah, the Forty Hadith and all the pages — with or without harakat.',
            ar: 'خانة واحدة للموقع كله: القرآن وحصن المسلم وأسماء الله الحسنى والأربعينيات وكل الصفحات، بالتشكيل أو دونه.',
            fr: 'Une seule case pour tout le site : le Coran, Hisn al-Mouslim, les noms d’Allah, les Quarante hadiths et toutes les pages — avec ou sans voyelles.'
        }
    },
    {
        id: 'timetable', path: '/jadwal-al-mawaqit/', icon: 'table', color: '#2b6f8f', group: 'tools',
        name: { en: 'Monthly prayer timetable', ar: 'جدول المواقيت الشهري', fr: 'Calendrier mensuel des prières' },
        keywords: 'monthly timetable prayer times calendar print جدول شهري مواقيت طباعة calendrier mensuel horaires',
        desc: {
            en: 'A whole month of prayer times for your city, by Gregorian or Hijri month, the Ramadan timetable with the imsak, ready to print or save as PDF.',
            ar: 'مواقيت شهر كامل لمدينتك، بالشهر الميلادي أو الهجري، وإمساكية رمضان، جاهزة للطباعة أو الحفظ PDF.',
            fr: 'Un mois entier d’heures de prière pour ta ville, par mois grégorien ou hégirien, le calendrier du Ramadan avec l’imsak, prêt à imprimer ou en PDF.'
        }
    },
    {
        id: 'groupkhatma', path: '/al-khatma-al-jamaiyya/', icon: 'groups', color: '#2e7d6b', group: 'habits',
        name: { en: 'Group khatma', ar: 'الختمة الجماعية', fr: 'Khatma en groupe' },
        desc: {
            en: 'Type the names: the 30 ajzāʾ are shared out, the message for your group is written, and you tick each part as it is read.',
            ar: 'اكتب الأسماء: توزَّع الأجزاء الثلاثون، وتُكتب رسالة مجموعتك، وتعلّم كل جزء حين يُقرأ.',
            fr: 'Tape les noms : les 30 juz sont répartis, le message pour ton groupe est écrit, et tu coches chaque part lue.'
        }
    },
    {
        id: 'record', path: '/sajjil-tilawatak/', icon: 'mic', color: '#8a4f2a', group: 'read',
        name: { en: 'Record your recitation', ar: 'سجّل تلاوتك', fr: 'Enregistre ta récitation' },
        desc: {
            en: 'Record yourself reciting a verse, then hear the reciter and yourself one after the other, to check your tajwid or your memorisation. Nothing leaves your phone.',
            ar: 'سجّل تلاوتك لآية، ثم اسمع القارئ وتلاوتك متتاليين، لتراجع تجويدك أو حفظك. لا يخرج شيء من هاتفك.',
            fr: 'Enregistre-toi en récitant un verset, puis écoute le récitateur et toi à la suite, pour vérifier ton tajwid ou ta mémorisation. Rien ne quitte ton téléphone.'
        }
    },
    {
        id: 'tadabbur', path: '/daftar-at-tadabbur/', icon: 'edit_note', color: '#3d6b8e', group: 'understand',
        name: { en: 'My reflections', ar: 'دفتر التدبّر', fr: 'Mes méditations' },
        desc: {
            en: 'Write beside any verse in the Quran reader what it says to you; find all your reflections here by surah, search them and copy them.',
            ar: 'اكتب بجانب أي آية في قارئ القرآن ما تقوله لك، وتجد هنا كل تدبّراتك مرتبة بالسور، تبحث فيها وتنسخها.',
            fr: 'Écris à côté de n’importe quel verset du lecteur ce qu’il te dit ; retrouve ici toutes tes méditations par sourate, cherche-les et copie-les.'
        }
    },
    {
        id: 'hajjcheck', path: '/qaimat-al-hajj/', icon: 'checklist', color: '#8a6d3b', group: 'hajj',
        name: { en: 'Hajj and Umrah checklist', ar: 'قائمة الحاج والمعتمر', fr: 'Liste du Hajj et de la ʿOmra' },
        desc: {
            en: 'From the papers and the bag to the farewell tawaf: the miqat, the ʿUmra and the days of Hajj (8 to 13 Dhu al-Hijja), ticked off as you go.',
            ar: 'من الأوراق والحقيبة إلى طواف الوداع: الميقات والعمرة وأيام الحج (٨ إلى ١٣ ذي الحجة)، تعلّمها خطوة خطوة.',
            fr: 'Des papiers et du sac au tawaf d’adieu : le miqat, la ʿOumra et les jours du Hajj (8 au 13 Dhou al-Hijja), cochés au fur et à mesure.'
        }
    },
    {
        id: 'dayplan', path: '/yawmi-bayna-as-salawat/', icon: 'view_timeline', color: '#4a7a3d', group: 'daily',
        name: { en: 'My day between the prayers', ar: 'يومي بين الصلوات', fr: 'Ma journée entre les prières' },
        desc: {
            en: 'Your day cut by today’s prayer times: a few tasks in each part, the part you are in now with the time left, and what was not done comes back tomorrow.',
            ar: 'يومك مقسّم بمواقيت صلاة اليوم: مهام قليلة في كل قسم، والقسم الذي أنت فيه الآن مع الوقت الباقي، وما لم يُنجز يعود غدًا.',
            fr: 'Ta journée découpée par les heures de prière du jour : quelques tâches par partie, celle où tu es avec le temps restant, et ce qui n’est pas fait revient demain.'
        }
    },
    {
        id: 'salatkids', path: '/salat-al-atfal/', icon: 'accessibility', color: '#b5527a', group: 'family',
        name: { en: 'Prayer for kids', ar: 'الصلاة للأطفال', fr: 'La prière pour les enfants' },
        desc: {
            en: 'When should a child start praying, and how? Age by age from the Sunnah (before seven, at seven, at ten, at puberty), making the prayer loved, the child’s steps and a star chart for the day.',
            ar: 'متى يبدأ الطفل الصلاة وكيف؟ مرحلة بعد مرحلة من السنة (قبل السابعة، وفي السابعة، وفي العاشرة، وعند البلوغ)، وتحبيبه في الصلاة، وخطواته، ولوحة نجوم يومية.',
            fr: 'Quand l’enfant commence-t-il à prier, et comment ? Âge par âge d’après la Sunna (avant sept ans, à sept, à dix, à la puberté), faire aimer la prière, ses étapes et un tableau d’étoiles du jour.'
        }
    },
    {
        id: 'kids', path: '/sual-wa-jawab-lis-sighar/', icon: 'question_answer', color: '#a83e58', group: 'family',
        name: { en: 'Questions for little Muslims', ar: 'سؤال وجواب للصغار', fr: 'Questions pour petits musulmans' },
        desc: {
            en: 'What Muslim children must know: questions and answers on creed, fiqh, the Prophet’s life and manners.',
            ar: 'ما لا يسع أطفال المسلمين جهله: أسئلة وأجوبة في العقيدة والفقه والسيرة والآداب.',
            fr: "Ce que l'enfant musulman doit savoir : questions-réponses sur la croyance, le fiqh, la Sîra et les bonnes manières."
        }
    },
    {
        id: 'wildaniyya', path: '/al-arbaun-al-wildaniyya/', icon: 'filter_4', color: '#b8475e', group: 'family',
        name: { en: 'The forty for children', ar: 'الأربعون الولدانية', fr: 'Les quarante pour enfants' },
        desc: {
            en: 'Forty short, authentic hadiths for children of three to six, one per card, with a short explanation for the family.',
            ar: 'أربعون حديثًا صحيحًا قصيرًا للأطفال من ثلاث إلى ست سنوات، في كل بطاقة حديث وشرح قصير للأهل.',
            fr: 'Quarante hadiths courts et authentiques pour les enfants de trois à six ans, un par carte, avec une courte explication pour la famille.'
        }
    },
    {
        id: 'kidscards', path: '/taallum-bil-bitaqat/', icon: 'layers', color: '#9e3a4e', group: 'family',
        name: { en: 'Learn with cards', ar: 'تعلّم بالبطاقات', fr: 'Apprendre avec des cartes' },
        desc: {
            en: 'Six decks of flashcards, step by step: the pillars, the short surahs, the daily duas, more duas, good manners and forty short hadiths.',
            ar: 'ست مجموعات من البطاقات خطوةً خطوة: الأركان، وقصار السور، وأدعية اليوم، وأدعية أخرى، والآداب، والأربعون الولدانية.',
            fr: 'Six jeux de cartes, étape par étape : les piliers, les courtes sourates, les douas du jour, d’autres douas, les bonnes manières et quarante courts hadiths.'
        }
    },
    {
        id: 'duakids', path: '/adiya-lil-atfal/', icon: 'style', color: '#993945', group: 'family', merged: 'kidscards', tab: true,
        name: { en: 'Duʿas for kids', ar: 'أدعية للأطفال', fr: 'Douas pour enfants' },
        desc: {
            en: 'Flashcards of the daily duas, to learn with the family.',
            ar: 'بطاقات الأدعية اليومية لتعلّمها مع الأهل.',
            fr: 'Des cartes des douas du quotidien, à apprendre en famille.'
        }
    },
    {
        id: 'kidsduas', path: '/adiya-ukhra-lil-atfal/', icon: 'rainy', color: '#a3344f', group: 'family', merged: 'kidscards', tab: true,
        name: { en: 'More duʿas for kids', ar: 'أدعية أخرى للأطفال', fr: 'Encore des douas pour enfants' },
        desc: {
            en: 'More dua flashcards: rain and wind, new clothes, the sick, after wudu, the new moon, the adhan, salam and thanks.',
            ar: 'بطاقات أدعية أخرى: المطر والريح، ولبس الثوب، وزيارة المريض، وبعد الوضوء، ورؤية الهلال، والأذان، والسلام والشكر.',
            fr: 'D’autres cartes de douas : pluie et vent, vêtements, malades, après les ablutions, croissant de lune, adhan, salam et remerciements.'
        }
    },
    {
        id: 'kidsurahs', path: '/qisar-as-suwar-lil-atfal/', icon: 'stars', color: '#8c3346', group: 'family', merged: 'kidscards', tab: true,
        name: { en: 'Short surahs for kids', ar: 'قصار السور للأطفال', fr: 'Petites sourates pour enfants' },
        desc: {
            en: 'Al-Fātiḥa, the short surahs and Āyat al-Kursī as flashcards, recited verse by verse, to learn by heart.',
            ar: 'الفاتحة وقصار السور وآية الكرسي في بطاقات، مع التلاوة آيةً آية، للحفظ.',
            fr: 'Al-Fâtiha, les petites sourates et Âyat al-Koursî en cartes, récitées verset par verset, pour les apprendre par cœur.'
        }
    },
    {
        id: 'kidsadab', path: '/adab-al-atfal/', icon: 'handshake', color: '#b04a5f', group: 'family', merged: 'kidscards', tab: true,
        name: { en: 'Manners for kids', ar: 'آداب الأطفال', fr: 'Bonnes manières pour enfants' },
        desc: {
            en: 'Good manners, one per card: eating, salam, smiling, parents, truth, anger, animals… with the hadith and what to do.',
            ar: 'الآداب الجميلة، أدب في كل بطاقة: الطعام والسلام والابتسامة والوالدان والصدق والغضب والحيوان… مع الحديث وما تفعله.',
            fr: 'Les bonnes manières, une par carte : repas, salam, sourire, parents, vérité, colère, animaux… avec le hadith et ce qu’il faut faire.'
        }
    },
    {
        id: 'kidspillars', path: '/arkan-al-islam-wal-iman/', icon: 'account_balance', color: '#7d2f40', group: 'family', merged: 'kidscards', tab: true,
        name: { en: 'Pillars of Islam & faith', ar: 'أركان الإسلام والإيمان', fr: 'Piliers de l’islam et de la foi' },
        desc: {
            en: 'The five pillars of Islam and the six articles of faith, one card each, explained simply for children.',
            ar: 'أركان الإسلام الخمسة وأركان الإيمان الستة، كل ركن في بطاقة بشرح بسيط للأطفال.',
            fr: 'Les cinq piliers de l’islam et les six piliers de la foi, une carte chacun, expliqués simplement aux enfants.'
        }
    },
    {
        id: 'quiz', path: '/ikhtabir-maalumatak/', icon: 'quiz', color: '#4c6b94', group: 'arabic',
        name: { en: 'Test your knowledge', ar: 'اختبر معلوماتك', fr: 'Testez vos connaissances' },
        desc: {
            en: 'A quiz game: the Quran, Ramadan, the Three Principles, the Seerah, the prophets and hadith.',
            ar: 'أسئلة في القرآن ورمضان والأصول الثلاثة والسيرة والأنبياء والحديث، مع المصدر لكل جواب.',
            fr: 'Un jeu de quiz : le Coran, le Ramadan, les trois fondements, la Sîra, les prophètes et le hadith.'
        }
    }
];

export const appById = id => APPS.find(a => a.id === id);

/**
 * A link saved on the device, with the app's current address in front: links saved before an app was renamed
 * (/salat/?p=fajr) open at its new address (/taallum-as-salat/?p=fajr) without the redirect.
 */
export function freshUrl(id, url) {
    const a = appById(id) || appById((url || '').split('/')[1]);
    return a && url ? url.replace(/^\/[^/?#]*\/?/, a.path) : url;
}

/** Is this app shown in this group? Every app is in exactly one. */
export const inGroup = (a, id) => a.group === id;

/** The apps with a card in a group (not merged ones), in the group's `order` when it has one. */
export function groupApps(id) {
    const order = GROUPS.find(g => g.id === id)?.order || [];
    const rank = a => { const i = order.indexOf(a.id); return i < 0 ? order.length : i; };
    return APPS.filter(a => inGroup(a, id) && !a.merged).map((a, i) => [a, i]).sort((x, y) => rank(x[0]) - rank(y[0]) || x[1] - y[1]).map(x => x[0]);
}

// The codes that show the locked apps, written in any of the three languages. Not a password, only a
// gate that keeps adult guides away from children and the curious: the code is in this file.
const UNLOCK = { nikah: ['jima'], 'نكاح': ['jima'], zawaj: ['jima'], 'زواج': ['jima'], mariage: ['jima'], marriage: ['jima'] };

// How long a code keeps its apps open; then the code is asked again.
export const UNLOCK_MINUTES = 30;

/** { id: time the app locks again } (an older list of ids counts as locked). */
const unlockTimes = () => {
    const v = store.get('unlocked', {});
    return v && !Array.isArray(v) && typeof v === 'object' ? v : {};
};

/** The locked apps open right now. */
export const unlockedApps = () => Object.entries(unlockTimes()).filter(([, until]) => until > Date.now()).map(([id]) => id);

/** When an open locked app locks again (ms), or 0. */
export const unlockedUntil = id => unlockTimes()[id] || 0;

// Kids mode (8–12): the switch in the app bar shows only these apps (and the decks merged into them), with
// light content; every other app stays out of sight until it is switched back. A link with ?mode=kids (or
// ?mode=adult) sets it on the device. Not a lock: it keeps a child's screen simple, a grown-up switches back.
export const KIDS_APPS = new Set([
    'today', 'suggest', 'sleep', 'wakeup', 'prayer', 'qibla', 'calendar', 'tasbih', 'anger',
    'quran', 'juzamma', 'recitations', 'hifz', 'arabic', 'phrases',
    'names', 'sira', 'nasab', 'shahada', 'arkan', 'iman', 'sahabasuwar', 'wasaya',
    'sabah', 'masa', 'duas', 'wudu', 'fitra', 'salat', 'masjid', 'duha', 'jumua', 'kahf',
    'ramadan', 'qadr', 'fitr', 'adha', 'eid', 'akhlaq', 'walidayn', 'silat', 'sadaqa',
    'kids', 'kidscards', 'wildaniyya', 'quiz', 'salatkids', 'jar', 'anbiya', 'tariq', 'diyafa', 'adabmasjid', 'malaika', 'sirakids', 'huruf', 'wudukids', 'memory', 'arqam', 'starweek', 'qisaskids', 'akmil', 'rattib'
]);
/** Sections kids mode never shows, even when one of their apps is a kids app listed there too. */
export const KIDS_HIDDEN_GROUPS = new Set(['sins']);

// Essentials mode (simple, for grown-ups): only the apps of every day — the prayer, the Quran, the adhkar and the
// tools — so the home page and the lists stay short. Like kids mode it hides, it does not lock: a link still opens
// any app, and the settings switch back to every app.
export const ESSENTIAL_APPS = new Set([
    'today', 'suggest', 'reminders', 'sleep', 'prayer', 'qibla', 'calendar', 'tasbih', 'salli',
    'quran', 'mushaf', 'recitations', 'radio', 'tafsir', 'khatma', 'tracker',
    'sabah', 'masa', 'hisn', 'collections', 'istighfar', 'names', 'hadith',
    'wudu', 'salat', 'rawatib', 'witr', 'kahf', 'badsalat', 'alan'
]);

const MODES = ['adult', 'simple', 'kids'];
const modeFromUrl = new URLSearchParams(globalThis.location?.search || '').get('mode');
if (MODES.includes(modeFromUrl)) store.set('mode', modeFromUrl);

/** The mode on this device: 'adult' (every app), 'simple' (the essentials) or 'kids'. */
export const currentMode = () => (MODES.includes(store.get('mode')) ? store.get('mode') : 'adult');

/** Is kids mode on, on this device? */
export const kidsMode = () => currentMode() === 'kids';

/** Is essentials mode on, on this device? */
export const simpleMode = () => currentMode() === 'simple';

/** Marks the page with the mode (<html data-mode="kids">), so lib/theme.css gives each mode its own look. */
const markMode = () => globalThis.document?.documentElement.setAttribute('data-mode', currentMode());
markMode();

/** Sets the mode (the page is reloaded by the caller, so every list follows). */
export const setMode = m => { store.set('mode', MODES.includes(m) ? m : 'adult'); markMode(); };

/** Turns kids mode on or off. */
export const setKidsMode = on => setMode(on ? 'kids' : 'adult');

/** Is this app part of kids mode? Its own id, or the app it is merged into. */
export const forKids = a => !!a && (KIDS_APPS.has(a.id) || KIDS_APPS.has(a.merged));

/** Is this app one of the essentials? Its own id, or the app it is merged into. */
export const isEssential = a => !!a && (ESSENTIAL_APPS.has(a.id) || ESSENTIAL_APPS.has(a.merged));

/** Is this app open to its code? Every app is, unless locked and not unlocked on this device. */
export const isUnlocked = a => !!a && (!a.locked || unlockedApps().includes(a.id));

/** Is this app shown? Unlocked, and in kids or essentials mode part of that mode's apps. */
export const isShown = a => isUnlocked(a) && (kidsMode() ? forKids(a) : simpleMode() ? isEssential(a) : true);

/** Is this app remembered (position, activity, recent apps)? Locked apps never are. */
export const isRemembered = a => !!a && !a.locked && isShown(a);

/** Unlocks the apps of a code for UNLOCK_MINUTES; returns the apps it opened (none if the code is wrong). */
export function unlockWith(code) {
    const ids = UNLOCK[String(code).trim().toLowerCase()] || [];
    if (ids.length) {
        const until = Date.now() + UNLOCK_MINUTES * 60000;
        const open = Object.fromEntries(unlockedApps().map(id => [id, unlockedUntil(id)]));
        ids.forEach(id => (open[id] = until));
        store.set('unlocked', open);
    }
    return ids.map(appById);
}

/** Hides a locked app again. */
export const lockApp = id => store.set('unlocked', Object.fromEntries(unlockedApps().filter(x => x !== id).map(x => [x, unlockedUntil(x)])));
