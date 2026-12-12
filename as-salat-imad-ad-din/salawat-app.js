import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The five prayers: their place, their times, their rakʿas, praying them in congregation, and leaving them.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const P = (en, ar, fr, ten, tar, tfr) => ({ title: t(en, ar, fr), text: t(ten, tar, tfr) });
const V = (...r) => ({ verse: r });

const DOC = {
    lead: t('Five prayers a day, given to the Prophet ﷺ on the night of the Miʿraj: five in the doing and fifty in the reward. They are the first thing the servant is asked about.',
        'خمس صلوات في اليوم، فُرضت ليلة المعراج: خمس في العمل وخمسون في الأجر. وهي أول ما يُسأل عنه العبد.',
        'Cinq prières par jour, données au Prophète ﷺ la nuit du Miʿraj : cinq à accomplir et cinquante en récompense. C’est la première chose dont le serviteur sera interrogé.'),
    sections: [
        {
            id: 'place', icon: 'star', title: t('Their place', 'منزلتها', 'Leur place'),
            blocks: [
                { verse: [4, 103, 103] },
                { tip: t('«The prayer is the pillar of the religion» is widely said, but as a hadith its chain is weak. The authentic wording is: “The head of the matter is Islam, and its pillar is the prayer” (al-Tirmidhi 2616).',
                    '«الصلاة عماد الدين» تُقال كثيراً، وإسنادها حديثاً ضعيف؛ والصحيح: «رأس الأمر الإسلام، وعموده الصلاة» (الترمذي ٢٦١٦).',
                    '« La prière est le pilier de la religion » se dit souvent, mais comme hadith sa chaîne est faible. La formulation authentique est : « La tête de l’affaire est l’islam, et son pilier est la prière » (at-Tirmidhi 2616).') },
                H('“Do you think, if there were a river at the door of one of you in which he bathed five times a day, any dirt would remain on him?” They said no. He said: “That is the likeness of the five prayers: through them Allah wipes away sins.”',
                    '«أَرَأَيْتُمْ لَوْ أَنَّ نَهَرًا بِبَابِ أَحَدِكُمْ يَغْتَسِلُ فِيهِ كُلَّ يَوْمٍ خَمْسًا، مَا تَقُولُ ذَلِكَ يُبْقِي مِنْ دَرَنِهِ؟» قالوا: لا، قال: «فَذَلِكَ مِثْلُ الصَّلَوَاتِ الْخَمْسِ، يَمْحُو اللَّهُ بِهِ الْخَطَايَا».',
                    '« Si une rivière coulait à la porte de l’un de vous et qu’il s’y lavait cinq fois par jour, lui resterait-il de la saleté ? » Ils dirent non. Il dit : « Ainsi sont les cinq prières : par elles Allah efface les péchés. »',
                    t('Bukhari 528 (Abu Hurayra)', 'البخاري ٥٢٨ (أبو هريرة)', 'Boukhari 528 (Abou Hourayra)')),
                { p: t('“The five prayers, and Friday to Friday, expiate what is between them, as long as the major sins are avoided” (Muslim 233).', '«الصَّلَوَاتُ الْخَمْسُ، وَالْجُمْعَةُ إِلَى الْجُمْعَةِ، كَفَّارَةٌ لِمَا بَيْنَهُنَّ مَا لَمْ تُغْشَ الْكَبَائِرُ» (مسلم ٢٣٣).', '« Les cinq prières, et d’un vendredi à l’autre, effacent ce qui est entre elles, tant que les grands péchés sont évités » (Mouslim 233).') }
            ]
        },
        {
            id: 'times', icon: 'schedule', title: t('Their times and rakʿas', 'أوقاتها وركعاتها', 'Leurs heures et rakʿas'),
            blocks: [
                { steps: [
                    P('Fajr — 2 rakʿas, aloud', 'الفجر — ركعتان جهرًا', 'Fajr — 2 rakʿas, à voix haute', 'From true dawn until sunrise.', 'من طلوع الفجر الصادق إلى طلوع الشمس.', 'De l’aube véritable au lever du soleil.'),
                    P('Dhuhr — 4 rakʿas, silent', 'الظهر — أربع سرًّا', 'Dhohr — 4 rakʿas, à voix basse', 'From just after noon, when the sun passes its height, until a thing’s shadow equals its length (plus its noon shadow).', 'من زوال الشمس إلى أن يصير ظل الشيء مثله (بعد ظل الزوال).', 'Dès que le soleil passe le zénith, jusqu’à ce que l’ombre d’un objet égale sa longueur (plus son ombre de midi).'),
                    P('ʿAsr — 4 rakʿas, silent', 'العصر — أربع سرًّا', 'ʿAsr — 4 rakʿas, à voix basse', 'From then until sunset; delaying it until the sun yellows is disliked. (For the Hanafis, ʿAsr begins at twice the shadow.)', 'من ذلك إلى غروب الشمس، ويُكره تأخيرها إلى اصفرارها. (وعند الحنفية يبدأ العصر بمصير الظل مثليه.)', 'Jusqu’au coucher du soleil ; la retarder jusqu’au jaunissement est réprouvé. (Pour les hanafites, ʿAsr commence à deux fois l’ombre.)'),
                    P('Maghrib — 3 rakʿas, the first two aloud', 'المغرب — ثلاث، الأوليان جهرًا', 'Maghrib — 3 rakʿas, les deux premières à voix haute', 'From sunset until the red twilight disappears; pray it early.', 'من الغروب إلى مغيب الشفق الأحمر، ويُستحب تعجيلها.', 'Du coucher du soleil à la disparition du crépuscule rouge ; priez-la tôt.'),
                    P('ʿIsha — 4 rakʿas, the first two aloud', 'العشاء — أربع، الأوليان جهرًا', 'ʿIcha — 4 rakʿas, les deux premières à voix haute', 'From the end of the twilight until the middle of the night (preferred), or until dawn when there is need.', 'من مغيب الشفق إلى نصف الليل اختيارًا، وإلى الفجر ضرورة.', 'De la fin du crépuscule jusqu’au milieu de la nuit (de préférence), ou jusqu’à l’aube en cas de besoin.')
                ] },
                { links: [
                    { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times for your city', 'مواقيت مدينتك', 'Les horaires de votre ville') },
                    { href: '/taallum-as-salat/', icon: 'accessibility_new', label: t('How to pray', 'صفة الصلاة', 'Comment prier') }
                ] }
            ]
        },
        {
            id: 'jamaa', icon: 'groups', title: t('In congregation, and on time', 'في جماعة وعلى وقتها', 'En assemblée, et à l’heure'),
            blocks: [
                H('“The prayer in congregation is better than the prayer alone by twenty-seven degrees.”',
                    '«صَلَاةُ الْجَمَاعَةِ تَفْضُلُ صَلَاةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً».',
                    '« La prière en assemblée dépasse la prière seul de vingt-sept degrés. »',
                    t('Bukhari 645 (Ibn ʿUmar)', 'البخاري ٦٤٥ (ابن عمر)', 'Boukhari 645 (Ibn ʿOumar)')),
                { list: [
                    t('The deed Allah loves most is the prayer on its time (Bukhari 527).', 'أحب الأعمال إلى الله الصلاة على وقتها (البخاري ٥٢٧).', 'L’œuvre qu’Allah aime le plus est la prière à son heure (Boukhari 527).'),
                    t('A prayer missed by sleep or forgetting is prayed as soon as remembered.', 'من نام عن صلاة أو نسيها صلّاها إذا ذكرها.', 'Une prière manquée par sommeil ou oubli se prie dès qu’on s’en souvient.'),
                    t('A traveller shortens the four-rakʿa prayers to two, and may join them.', 'المسافر يقصر الرباعية ركعتين، وله الجمع.', 'Le voyageur raccourcit les prières de quatre rakʿas à deux, et peut les joindre.')
                ] },
                { links: [
                    { href: '/al-mashy-ilal-masjid/', icon: 'directions_walk', label: t('To the mosque', 'إلى المسجد', 'Vers la mosquée') },
                    { href: '/salat-al-musafir/', icon: 'luggage', label: t('The prayer of the traveller', 'صلاة المسافر', 'La prière du voyageur') }
                ] }
            ]
        },
        {
            id: 'leave', icon: 'warning', title: t('Leaving the prayer', 'ترك الصلاة', 'Délaisser la prière'),
            blocks: [
                H('“Between a man and associating partners and disbelief is leaving the prayer.”',
                    '«إِنَّ بَيْنَ الرَّجُلِ وَبَيْنَ الشِّرْكِ وَالْكُفْرِ تَرْكَ الصَّلَاةِ».',
                    '« Entre l’homme et l’association et la mécréance, il y a le délaissement de la prière. »',
                    t('Muslim 82 (Jabir)', 'مسلم ٨٢ (جابر)', 'Mouslim 82 (Jabir)')),
                { p: t('Whoever has left prayers comes back today, without waiting to be perfect: the door of repentance is open, and the scholars differ on making up years of missed prayers.', 'من ترك الصلاة فليرجع اليوم ولا ينتظر أن يكمل: باب التوبة مفتوح، واختلف العلماء في قضاء سنوات الصلاة الفائتة.', 'Celui qui a délaissé la prière revient aujourd’hui, sans attendre d’être parfait : la porte du repentir est ouverte, et les savants divergent sur le rattrapage d’années de prières.') },
                { check: { id: 'salawat.today', items: [
                    { text: t('Fajr', 'الفجر', 'Fajr'), tag: 'rite' }, { text: t('Dhuhr', 'الظهر', 'Dhohr'), tag: 'rite' },
                    { text: t('ʿAsr', 'العصر', 'ʿAsr'), tag: 'rite' }, { text: t('Maghrib', 'المغرب', 'Maghrib'), tag: 'rite' },
                    { text: t('ʿIsha', 'العشاء', 'ʿIcha'), tag: 'rite' }
                ] } },
                { links: [
                    { href: '/hasibat-qada-as-salawat/', icon: 'restore', label: t('Missed prayers', 'قضاء الفوائت', 'Prières manquées') },
                    { href: '/as-sunan-ar-rawatib/', icon: 'repeat_on', label: t('The Sunnah prayers', 'السنن الرواتب', 'Les prières surérogatoires') }
                ] }
            ]
        },
        {
            id: 'why', icon: 'help', title: t('Why don’t you pray?', 'لماذا لا تصلي؟', 'Pourquoi ne pries-tu pas ?'),
            blocks: [
                { p: t('Whoever leaves the prayer is one of two: either he does not accept that it is obligatory at all — and that is disbelief — or he believes in it but is lazy about it.',
                    'من ترك الصلاة فهو أحد اثنين: إما أنه لا يعترف بالصلاة أصلًا، وهذا كفر، وإما أنه مؤمن بها لكنه متكاسل عنها.',
                    'Celui qui délaisse la prière est l’un de deux : soit il ne reconnaît pas du tout qu’elle est obligatoire — et c’est de la mécréance — soit il y croit mais il est paresseux.') },
                { p: t('The lazy one should know: five prayers left are five great sins every day, and the scholars counted leaving the prayer as greater than adultery, theft and drinking wine. Allah speaks of it in three places:',
                    'والمتكاسل ليعلم: خمس صلوات متروكة خمس كبائر كل يوم، وقد عدّ العلماء ترك الصلاة أعظم من الزنا والسرقة وشرب الخمر. وفيه يقول الله تعالى في ثلاث آيات:',
                    'Que le paresseux sache : cinq prières délaissées, ce sont cinq grands péchés chaque jour, et les savants ont compté le délaissement de la prière plus grave que l’adultère, le vol et le vin. Allah en parle en trois endroits :') },
                V(19, 59),
                { p: t('Ibn Masʿud said: «غيّ» is a valley in Hell (al-Tabari).', 'قال ابن مسعود رضي الله عنه: «غيّ» وادٍ في جهنم (الطبري).', 'Ibn Masʿoud a dit : « ghayy » est une vallée de l’Enfer (at-Tabari).') },
                V(74, 39, 43),
                V(107, 4, 5),
                { p: t('Do not be deceived if your provision flows while you neglect the prayer: that is no sign that Allah is pleased with you. He gives respite, then seizes.',
                    'ولا تغترّ إن كان رزقك يجري وأنت تضيّع الصلاة: فليس هذا علامة رضا، إنما يُمهل الله ثم يأخذ.',
                    'Ne te laisse pas tromper si ta subsistance coule alors que tu délaisses la prière : ce n’est pas un signe qu’Allah est satisfait de toi. Il accorde un répit, puis Il saisit.') },
                H('“Allah gives respite to the wrongdoer, and when He seizes him, He does not let him go.” Then he recited: “Such is the seizing of your Lord when He seizes the towns while they do wrong” (11:102).',
                    '«إِنَّ اللَّهَ لَيُمْلِي لِلظَّالِمِ حَتَّى إِذَا أَخَذَهُ لَمْ يُفْلِتْهُ»، ثم قرأ: ﴿وَكَذَٰلِكَ أَخْذُ رَبِّكَ إِذَا أَخَذَ الْقُرَىٰ وَهِيَ ظَالِمَةٌ﴾ (هود ١٠٢).',
                    '« Allah accorde un répit à l’injuste, et quand Il le saisit, Il ne le lâche pas. » Puis il récita : « Telle est la saisie de ton Seigneur quand Il saisit les cités injustes » (11:102).',
                    t('Bukhari 4686, Muslim 2583 (Abu Musa)', 'البخاري ٤٦٨٦، مسلم ٢٥٨٣ (أبو موسى)', 'Boukhari 4686, Mouslim 2583 (Abou Moussa)')),
                { p: t('ʿUqba ibn ʿAmir reported: “When you see Allah giving a servant what he loves of this world while he persists in his sins, it is only a drawing-on (istidraj).” Then he recited (6:44). Ahmad 17311; graded sahih by al-Albani (Mishkat 5201), weak by al-Haythami.',
                    'وعن عقبة بن عامر رضي الله عنه: «إِذَا رَأَيْتَ اللَّهَ يُعْطِي الْعَبْدَ مِنَ الدُّنْيَا عَلَى مَعَاصِيهِ مَا يُحِبُّ، فَإِنَّمَا هُوَ اسْتِدْرَاجٌ»، ثم تلا آية الأنعام. أحمد ١٧٣١١، وصححه الألباني (المشكاة ٥٢٠١)، وضعّفه الهيثمي.',
                    'ʿOuqba ibn ʿAmir rapporte : « Quand tu vois Allah donner à un serviteur ce qu’il aime de ce monde alors qu’il persiste dans ses péchés, ce n’est qu’un leurre progressif (istidraj). » Puis il récita (6:44). Ahmad 17311 ; jugé authentique par al-Albani (Mishkat 5201), faible par al-Haythami.') },
                V(6, 44),
                { p: t('The gift is a proof against you: come back to your Lord now, before it is too late.', 'والعطاء حجة عليك: فارجع إلى ربك الآن قبل فوات الأوان.', 'Le don est une preuve contre toi : reviens à ton Seigneur maintenant, avant qu’il ne soit trop tard.') },
                { tip: t('From a short video by Daqiqa li-Dinik (دقيقة لدينك).', 'من مقطع قصير لـ«دقيقة لدينك».', 'D’après une courte vidéo de Daqiqa li-Dinik (دقيقة لدينك).'), icon: 'play_arrow' },
                { p: t('The prayer is your charger: five times a day you stand before your Lord. Allah is the Rich, He has no need of you — it is you who need it: it gives your soul its strength.',
                    'الصلاة هي الشاحن بتاعك: خمس مرات في اليوم تقابل ربك سبحانه وتعالى. وربنا هو الغني، مش عايز منك، إنت اللي محتاجها: بتديك طاقة وروحانية.',
                    'La prière est ton chargeur : cinq fois par jour tu te tiens devant ton Seigneur. Allah est le Riche, Il n’a pas besoin de toi — c’est toi qui en as besoin : elle donne à ton âme sa force.') },
                { tip: t('From a short video by Ahmed Ramadan (أثر).', 'من مقطع قصير لأحمد رمضان (أثر).', 'D’après une courte vidéo d’Ahmed Ramadan (أثر).'), icon: 'play_arrow' }
            ]
        }
    ]
};

makeGuideApp('salawat', DOC, { ar: 'الصلاة عماد الدين', en: 'The prayer, pillar of the religion', fr: 'La prière, pilier de la religion' }, { saveProgress });
