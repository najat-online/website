import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// My child does not pray: the duty and its patience, why children stop, what helps (little ones, at puberty,
// teenagers), what to avoid, and the duʿa. Hadith numbers checked in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Many parents live this: a child who does not pray, or who stopped. The command is to keep at it with patience — not shouting, not giving up.',
        'كثير من الآباء يعيشون هذا: ولد لا يصلي أو انقطع عن الصلاة. والأمر أن تثبت على ذلك بصبر، لا بالصراخ ولا باليأس.',
        'Beaucoup de parents le vivent : un enfant qui ne prie pas, ou qui a arrêté. Le commandement est de persévérer avec patience — ni cris, ni abandon.'),
    sections: [
        {
            id: 'duty', icon: 'mosque', title: t('Command and be patient', 'وأمر أهلك واصطبر', 'Ordonne et sois patient'),
            blocks: [
                { verse: [20, 132, 132] },
                { p: t('“Iṣṭabir”, be very patient: Allah knew it would be long. Ismaʿil “used to command his family to pray” (19:55), and Ibrahim asked: “My Lord, make me and my descendants keep up the prayer” (14:40).', '﴿وَاصْطَبِرْ﴾: صبرًا كثيرًا، فقد علم الله أنه طويل. وكان إسماعيل ﴿يَأْمُرُ أَهْلَهُ بِالصَّلَاةِ﴾ (مريم ٥٥)، ودعا إبراهيم: ﴿رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي﴾ (إبراهيم ٤٠).', '« Istabir », sois très patient : Allah savait que ce serait long. Ismaʿil « ordonnait la prière à sa famille » (19:55), et Ibrahim demandait : « Seigneur, fais que j’accomplisse la prière, moi et ma descendance » (14:40).') },
                H('“Between a man and shirk and disbelief is abandoning the prayer.”', '«إِنَّ بَيْنَ الرَّجُلِ وَبَيْنَ الشِّرْكِ وَالْكُفْرِ تَرْكَ الصَّلَاةِ».', '« Entre l’homme et l’associationnisme et la mécréance, il y a l’abandon de la prière. »', t('Muslim 82 (Jabir)', 'مسلم ٨٢ (جابر)', 'Mouslim 82 (Jabir)'))
            ]
        },
        {
            id: 'why', icon: 'psychology', title: t('Why children stop', 'لماذا ينقطعون', 'Pourquoi ils arrêtent'),
            blocks: [
                { list: [
                    t('They never made it their own: they prayed for you, not for Allah.', 'لم تصر الصلاة صلاتهم: كانوا يصلّون لك لا لله.', 'Ils ne l’ont jamais faite leur : ils priaient pour toi, pas pour Allah.'),
                    t('Prayer was tied to shouting and punishment.', 'ارتبطت الصلاة بالصراخ والعقاب.', 'La prière était liée aux cris et aux punitions.'),
                    t('Screens and late nights, then Fajr is impossible and the rest follows.', 'الشاشات والسهر، فيستحيل الفجر ثم يتبعه الباقي.', 'Les écrans et les nuits tardives : le Fajr devient impossible, et le reste suit.'),
                    t('Friends, doubts, or a sin they feel ashamed of.', 'الأصحاب، أو الشبهات، أو ذنب يستحيون منه.', 'Les amis, des doutes, ou un péché dont ils ont honte.'),
                    t('They do not see it at home.', 'لا يرونها في البيت.', 'Ils ne la voient pas à la maison.')
                ] }
            ]
        },
        {
            id: 'help', icon: 'tips_and_updates', title: t('What helps', 'ما يُعين', 'Ce qui aide'),
            blocks: [
                { steps: [
                    { title: t('Little ones (to 7)', 'الصغار (حتى ٧)', 'Les petits (jusqu’à 7 ans)'), text: t('Let them pray beside you as play, praise every attempt, a prayer mat of their own.', 'دعهم يصلّون بجانبك لعبًا، وامدح كل محاولة، وسجادة خاصة بهم.', 'Laisse-les prier à côté de toi en jouant, félicite chaque essai, un tapis de prière à eux.') },
                    { title: t('From 7 to 10', 'من ٧ إلى ١٠', 'De 7 à 10 ans'), text: t('“Command your children to pray at seven” (Abu Dawud 495): a gentle daily reminder, a chart, a reward, praying in congregation at home.', '«مُرُوا أَوْلَادَكُمْ بِالصَّلَاةِ وَهُمْ أَبْنَاءُ سَبْعِ سِنِينَ» (أبو داود ٤٩٥): تذكير لطيف كل يوم، وجدول، ومكافأة، وجماعة في البيت.', '« Ordonnez à vos enfants de prier à sept ans » (Abou Daoud 495) : un rappel doux chaque jour, un tableau, une récompense, la prière en commun à la maison.') },
                    { title: t('From 10 to puberty', 'من ١٠ إلى البلوغ', 'De 10 ans à la puberté'), text: t('Firmness, consequences that are fair and known in advance — never humiliation.', 'الحزم، وعواقب عادلة معلومة مسبقًا، ولا إهانة أبدًا.', 'Fermeté, conséquences justes et connues à l’avance — jamais d’humiliation.') },
                    { title: t('Teenagers', 'المراهقون', 'Les adolescents'), text: t('Talk more than you command: why we pray, what it gives, the doubts. One private conversation is worth a hundred reminders in front of others.', 'حاور أكثر مما تأمر: لماذا نصلي، وماذا تعطينا، وما الشبهات. وحوار خاص واحد خير من مائة تذكير أمام الناس.', 'Parle plus que tu ne commandes : pourquoi on prie, ce qu’elle apporte, les doutes. Une conversation en privé vaut cent rappels devant les autres.') }
                ] },
                { list: [
                    t('Take them to the mosque with you, especially Fajr and Jumuʿa, and let them see you pray.', 'خذهم معك إلى المسجد ولا سيما الفجر والجمعة، ودعهم يرونك تصلي.', 'Emmène-les à la mosquée, surtout au Fajr et au Joumouʿa, et laisse-les te voir prier.'),
                    t('Fix the night: phones out of the bedroom, sleep early, an alarm for Fajr.', 'أصلح الليل: الهواتف خارج الغرفة، والنوم مبكرًا، ومنبّه للفجر.', 'Répare la nuit : téléphones hors de la chambre, coucher tôt, un réveil pour le Fajr.'),
                    t('A good friend or teacher who prays can do what your words cannot.', 'وصديق صالح أو معلّم يصلي قد يفعل ما لا تفعله كلماتك.', 'Un bon ami ou un professeur qui prie peut faire ce que tes paroles ne peuvent pas.')
                ] }
            ]
        },
        {
            id: 'avoid', icon: 'block', title: t('What to avoid', 'ما تتجنّبه', 'Ce qu’il faut éviter'),
            blocks: [
                { list: [
                    t('Calling him a kafir or saying “Allah hates you”.', 'تكفيره أو قول «الله يكرهك».', 'Le traiter de kafir ou dire « Allah te déteste ».'),
                    t('Mocking him before his siblings or relatives.', 'السخرية منه أمام إخوته أو أقاربه.', 'Se moquer de lui devant ses frères et sœurs ou la famille.'),
                    t('Cutting him off: keep the door open, keep loving him, keep reminding.', 'قطيعته: أبقِ الباب مفتوحًا، واستمر في محبته وتذكيره.', 'Couper les liens : garde la porte ouverte, continue à l’aimer, continue à rappeler.'),
                    t('Giving up: Nuh called his people for 950 years.', 'اليأس: فقد دعا نوح قومه ٩٥٠ سنة.', 'Abandonner : Nouh appela son peuple pendant 950 ans.')
                ] }
            ]
        },
        {
            id: 'dua', icon: 'front_hand', title: t('The duʿa', 'الدعاء', 'L’invocation'),
            blocks: [
                { verse: [14, 40, 40] },
                { p: t('Pray for them by name, in sujud and in the last third of the night. The heart of your child is between the fingers of the Most Merciful; your duty is the effort, guidance is His.', 'ادعُ لهم بأسمائهم في السجود وفي الثلث الأخير من الليل. فقلب ولدك بين أصابع الرحمن، وعليك السعي والهداية منه.', 'Prie pour eux par leur nom, en prosternation et au dernier tiers de la nuit. Le cœur de ton enfant est entre les doigts du Tout Miséricordieux ; à toi l’effort, à Lui la guidée.') },
                { links: [
                    { href: '/tarbiyat-al-abna/', icon: 'escalator_warning', label: t('Raising children', 'تربية الأبناء', 'Élever ses enfants') },
                    { href: '/al-bulugh/', icon: 'emoji_people', label: t('Coming of age', 'البلوغ', 'La puberté') },
                    { href: '/adab-ad-dua/', icon: 'front_hand', label: t('Etiquette of duʿa', 'آداب الدعاء', 'Les règles de l’invocation') }
                ] }
            ]
        }
    ]
};

makeGuideApp('labusalli', DOC, { ar: 'ابني لا يصلي', en: 'My child doesn’t pray', fr: 'Mon enfant ne prie pas' }, { saveProgress });
