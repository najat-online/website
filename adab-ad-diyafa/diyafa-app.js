import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The etiquette of hospitality and visiting: the host, the guest, asking permission, accepting invitations, and
// the duʿa for the host. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Ibrahim hurried to bring a roasted calf to guests he did not know. Hospitality is faith, and visiting for the sake of Allah brings an angel to meet you on the way.',
        'أسرع إبراهيم بعجل حنيذ لضيوف لا يعرفهم. والكرم من الإيمان، ومن زار أخاه في الله أرصد الله له ملكًا على طريقه.',
        'Ibrahim se hâta d’apporter un veau rôti à des hôtes qu’il ne connaissait pas. L’hospitalité est de la foi, et qui rend visite pour Allah trouve un ange sur sa route.'),
    sections: [
        {
            id: 'host', icon: 'restaurant', title: t('The host', 'المضيف', 'L’hôte'),
            blocks: [
                { verse: [51, 24, 27] },
                H('“Whoever believes in Allah and the Last Day, let him honour his guest: his due is a day and a night, and hospitality is three days; beyond that it is charity.”',
                    '«مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ جَائِزَتَهُ: يَوْمٌ وَلَيْلَةٌ، وَالضِّيَافَةُ ثَلَاثَةُ أَيَّامٍ، فَمَا بَعْدَ ذَلِكَ فَهُوَ صَدَقَةٌ».',
                    '« Que celui qui croit en Allah et au Jour dernier honore son hôte : son dû est un jour et une nuit, et l’hospitalité trois jours ; au-delà, c’est une aumône. »',
                    t('Bukhari 6135', 'البخاري ٦١٣٥', 'Boukhari 6135')),
                { list: [
                    t('Welcome him warmly and bring what is ready; do not burden yourself.', 'رحّب به بوجه طلق، وقدّم ما تيسّر بلا تكلّف.', 'Accueille-le chaleureusement et sers ce qui est prêt, sans te surcharger.'),
                    t('Serve him yourself, and see him to the door when he leaves.', 'اخدمه بنفسك، وشيّعه إلى الباب عند خروجه.', 'Sers-le toi-même, et raccompagne-le à la porte quand il part.'),
                    t('Do not mention the cost or the trouble.', 'لا تذكر الكلفة ولا التعب.', 'Ne parle ni du coût ni de la peine.')
                ] }
            ]
        },
        {
            id: 'permission', icon: 'door_front', title: t('Asking permission', 'الاستئذان', 'Demander la permission'),
            blocks: [
                { verse: [24, 27, 28] },
                H('“Asking permission is three times: if you are given permission, enter; otherwise go back.”',
                    '«الِاسْتِئْذَانُ ثَلَاثٌ، فَإِنْ أُذِنَ لَكَ وَإِلَّا فَارْجِعْ».',
                    '« La demande de permission, c’est trois fois : si on te l’accorde, entre ; sinon, repars. »',
                    t('Muslim 2153; see Bukhari 6245', 'مسلم ٢١٥٣، وانظر البخاري ٦٢٤٥', 'Mouslim 2153 ; voir Boukhari 6245')),
                { list: [
                    t('Stand to the side of the door, not facing it (Abu Dawud 5186).', 'قف عن يمين الباب أو يساره، لا قبالته (أبو داود ٥١٨٦).', 'Tiens-toi sur le côté de la porte, pas en face (Abou Daoud 5186).'),
                    t('Say who you are by name: he ﷺ disliked the answer “It’s me” (Bukhari 6250).', 'سمِّ نفسك باسمك: فقد كره ﷺ قول «أنا» (البخاري ٦٢٥٠).', 'Dis qui tu es par ton nom : il ﷺ n’aimait pas la réponse « C’est moi » (Boukhari 6250).'),
                    t('“Asking permission was made because of the eyes” (Bukhari 6241): do not look inside.', '«إِنَّمَا جُعِلَ الِاسْتِئْذَانُ مِنْ أَجْلِ الْبَصَرِ» (البخاري ٦٢٤١): فلا تنظر إلى الداخل.', '« La permission a été instituée à cause du regard » (Boukhari 6241) : ne regarde pas à l’intérieur.'),
                    t('Call before visiting, today’s knock on the door, and choose a good time.', 'اتصل قبل الزيارة، فهو طرق الباب اليوم، واختر وقتًا مناسبًا.', 'Appelle avant de venir, c’est le coup à la porte d’aujourd’hui, et choisis un bon moment.')
                ] }
            ]
        },
        {
            id: 'guest', icon: 'person', title: t('The guest', 'الضيف', 'L’invité'),
            blocks: [
                H('A man visited a brother in another town, and Allah sent an angel to wait on his road. “Where are you going?” “To a brother of mine in this town.” “Has he done you a favour you are repaying?” “No, I love him for the sake of Allah.” He said: “I am a messenger of Allah to you: Allah loves you as you love him for His sake.”',
                    'زار رجل أخًا له في قرية أخرى، فأرصد الله له على مدرجته ملكًا، فقال: أين تريد؟ قال: أريد أخًا لي في هذه القرية. قال: هل لك عليه من نعمة تربّها؟ قال: لا، غير أني أحببته في الله. قال: «فَإِنِّي رَسُولُ اللَّهِ إِلَيْكَ بِأَنَّ اللَّهَ قَدْ أَحَبَّكَ كَمَا أَحْبَبْتَهُ فِيهِ».',
                    'Un homme rendit visite à un frère dans un autre village, et Allah posta un ange sur sa route. « Où vas-tu ? » « Chez un frère dans ce village. » « Lui dois-tu un bienfait que tu rends ? » « Non, je l’aime pour Allah. » Il dit : « Je suis un envoyé d’Allah vers toi : Allah t’aime comme tu l’aimes pour Lui. »',
                    t('Muslim 2567', 'مسلم ٢٥٦٧', 'Mouslim 2567')),
                { p: t('“When one of you is invited to a wedding feast, let him go” (Bukhari 5173), and accept your brother’s invitation (Muslim 1429).', '«إِذَا دُعِيَ أَحَدُكُمْ إِلَى الْوَلِيمَةِ فَلْيَأْتِهَا» (البخاري ٥١٧٣)، وأجب دعوة أخيك (مسلم ١٤٢٩).', '« Quand l’un de vous est invité à un repas de noces, qu’il y aille » (Boukhari 5173), et accepte l’invitation de ton frère (Mouslim 1429).') },
                { list: [
                    t('Sit where you are seated, lower your gaze, and do not roam the house.', 'اجلس حيث أُجلست، وغضّ بصرك، ولا تتجوّل في البيت.', 'Assieds-toi là où l’on t’installe, baisse le regard, et ne parcours pas la maison.'),
                    t('Do not stay so long that you become a burden.', 'لا تطل المكث حتى تشقّ عليهم.', 'Ne reste pas au point de devenir un fardeau.'),
                    t('Bring a gift, even a small one.', 'احمل هدية ولو صغيرة.', 'Apporte un cadeau, même petit.')
                ] }
            ]
        },
        {
            id: 'dua', icon: 'volunteer_activism', title: t('A duʿa for the host', 'الدعاء للمضيف', 'Une invocation pour l’hôte'),
            blocks: [
                H('He ﷺ ate at the home of ʿAbdullah ibn Busr, and when he left he said: “O Allah, bless them in what You have provided them, forgive them and have mercy on them.”',
                    'أكل ﷺ عند عبد الله بن بُسر، فلما خرج قال: «اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ، وَارْحَمْهُمْ».',
                    'Il ﷺ mangea chez ʿAbdallah ibn Bousr, et en partant il dit : « Ô Allah, bénis-les dans ce que Tu leur as accordé, pardonne-leur et fais-leur miséricorde. »',
                    t('Muslim 2042', 'مسلم ٢٠٤٢', 'Mouslim 2042'))
            ]
        }
    ]
};

makeGuideApp('diyafa', DOC, { ar: 'آداب الضيافة والزيارة', en: 'Hospitality and visiting', fr: 'Hospitalité et visites' }, { saveProgress });
