import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Coming of age: the signs of puberty for boys and girls, what becomes obligatory, ghusl, modesty and asking
// permission, and how parents can talk about it. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Puberty is the day the pen begins to write: a child becomes responsible before Allah. It is a dignity, not a shame, and it is best met with knowledge given early and kindly.',
        'البلوغ يوم يبدأ القلم بالكتابة: يصير الصغير مكلّفًا أمام الله. وهو كرامة لا عيب، وخير ما يُستقبل به علم يُعطى مبكرًا وبرفق.',
        'La puberté est le jour où la plume commence à écrire : l’enfant devient responsable devant Allah. C’est une dignité, non une honte, et le mieux est de l’accueillir avec un savoir donné tôt et avec douceur.'),
    sections: [
        {
            id: 'pen', icon: 'edit', title: t('When the pen begins', 'حين يجري القلم', 'Quand la plume commence'),
            blocks: [
                H('“The pen is lifted from three: the sleeper until he wakes, the child until he reaches puberty, and the insane until he recovers.”', '«رُفِعَ الْقَلَمُ عَنْ ثَلَاثَةٍ: عَنِ النَّائِمِ حَتَّى يَسْتَيْقِظَ، وَعَنِ الصَّبِيِّ حَتَّى يَحْتَلِمَ، وَعَنِ الْمَجْنُونِ حَتَّى يَعْقِلَ».', '« La plume est levée pour trois : le dormeur jusqu’à son réveil, l’enfant jusqu’à sa puberté, et le fou jusqu’à ce qu’il recouvre la raison. »',
                    t('Abu Dawud 4403 (ʿAli)', 'أبو داود ٤٤٠٣ (علي)', 'Abou Daoud 4403 (ʿAli)')),
                { p: t('Before puberty a child’s good deeds are written for him and his mistakes are not held against him. From puberty, prayer, fasting, hijab and every duty are his own.',
                    'قبل البلوغ تُكتب للصبي حسناته ولا يؤاخذ بأخطائه، ومن البلوغ تصير الصلاة والصيام والحجاب وسائر الفرائض واجبة عليه.',
                    'Avant la puberté, les bonnes œuvres de l’enfant lui sont inscrites et ses erreurs ne lui sont pas reprochées. Dès la puberté, la prière, le jeûne, le hijab et chaque devoir lui reviennent.') },
                H('Ibn ʿUmar said: he presented me on the day of Uhud when I was fourteen, and did not accept me; then he presented me on the day of the Trench when I was fifteen, and accepted me.', 'قال ابن عمر: عرضني يوم أحد وأنا ابن أربع عشرة سنة فلم يُجزني، ثم عرضني يوم الخندق وأنا ابن خمس عشرة فأجازني.', 'Ibn ʿOmar dit : il me passa en revue le jour d’Ouhoud alors que j’avais quatorze ans, et ne m’accepta pas ; puis le jour de la Tranchée, j’en avais quinze, et il m’accepta.',
                    t('Bukhari 2664', 'البخاري ٢٦٦٤', 'Boukhari 2664'))
            ]
        },
        {
            id: 'signs', icon: 'checklist', kids: false, title: t('The signs', 'العلامات', 'Les signes'),
            blocks: [
                { steps: [
                    { title: t('A wet dream or emission', 'الاحتلام أو الإنزال', 'Un rêve humide ou une émission'), text: t('For boys and girls alike, awake or asleep.', 'للذكر والأنثى، في اليقظة أو النوم.', 'Pour les garçons comme les filles, éveillé ou endormi.') },
                    { title: t('Coarse hair', 'إنبات الشعر الخشن', 'Les poils pubiens'), text: t('The coarse hair around the private parts.', 'الشعر الخشن حول العورة.', 'Les poils épais autour des parties intimes.') },
                    { title: t('The first period', 'الحيض', 'Les premières règles'), text: t('For girls: the first menstruation, whenever it comes.', 'للأنثى: أول حيضة متى جاءت.', 'Pour les filles : les premières règles, quand qu’elles viennent.') },
                    { title: t('Fifteen years', 'خمس عشرة سنة', 'Quinze ans'), text: t('If none of these has appeared, most scholars count fifteen lunar years (Bukhari 2664); Abu Hanifa later.', 'إن لم يظهر شيء من ذلك فأكثر العلماء على خمس عشرة سنة قمرية (البخاري ٢٦٦٤)، وعند أبي حنيفة أكثر.', 'Si rien de cela n’est apparu, la plupart des savants comptent quinze années lunaires (Boukhari 2664) ; Abou Hanifa plus tard.') }
                ] }
            ]
        },
        {
            id: 'ghusl', icon: 'shower', kids: false, title: t('Ghusl and purity', 'الغسل والطهارة', 'Le ghousl et la pureté'),
            blocks: [
                H('Umm Sulaym came and said: “O Messenger of Allah, Allah is not shy of the truth: must a woman do ghusl if she has a wet dream?” He said: “Yes, if she sees the fluid.”', 'جاءت أم سليم فقالت: يا رسول الله، إن الله لا يستحيي من الحق، فهل على المرأة من غسل إذا احتلمت؟ قال: «نَعَمْ، إِذَا رَأَتِ الْمَاءَ».', 'Oumm Soulaym vint et dit : « Ô Messager d’Allah, Allah n’a pas honte de la vérité : la femme doit-elle faire le ghousl si elle a un rêve humide ? » Il dit : « Oui, si elle voit le liquide. »',
                    t('Bukhari 130', 'البخاري ١٣٠', 'Boukhari 130')),
                { list: [
                    t('Ghusl is due after an emission and at the end of each period; teach it before it is needed.', 'يجب الغسل بعد الإنزال وعند انقطاع كل حيضة، فعلّمه قبل أن يُحتاج إليه.', 'Le ghousl est dû après une émission et à la fin de chaque période ; enseignez-le avant qu’il ne soit nécessaire.'),
                    t('The sunan of the fitra: trimming the nails and moustache, removing underarm and pubic hair, at least every forty days.', 'وسنن الفطرة: تقليم الأظفار وقصّ الشارب ونتف الإبط وحلق العانة، ولا تُترك أكثر من أربعين يومًا.', 'La fitra : couper les ongles et la moustache, ôter les poils des aisselles et du pubis, au moins tous les quarante jours.'),
                    t('A girl needs to know the rulings of her period: the prayers she leaves and does not make up, the fasts she makes up.', 'وتحتاج الفتاة إلى معرفة أحكام الحيض: الصلوات التي تتركها ولا تقضيها، والصيام الذي تقضيه.', 'Une fille doit connaître les règles de ses menstrues : les prières qu’elle laisse sans les rattraper, les jeûnes qu’elle rattrape.')
                ] },
                { links: [
                    { href: '/at-tahara/', icon: 'clean_hands', label: t('Purity', 'الطهارة', 'La purification') },
                    { href: '/al-hayd-wan-nifas/', icon: 'water_drop', label: t('Menses and nifas', 'الحيض والنفاس', 'Règles et nifas') },
                    { href: '/sunan-al-fitra/', icon: 'content_cut', label: t('The fitra', 'سنن الفطرة', 'La fitra') }] }
            ]
        },
        {
            id: 'modesty', icon: 'checkroom', title: t('Modesty at home', 'الحياء في البيت', 'La pudeur à la maison'),
            blocks: [
                { verse: [24, 58, 59] },
                { list: [
                    t('Children knock before entering their parents’ room at the three times of rest; after puberty, at every time.', 'يستأذن الصغار على الوالدين في أوقات العورات الثلاث، وبعد البلوغ في كل وقت.', 'Les enfants frappent avant d’entrer chez leurs parents aux trois moments de repos ; après la puberté, à tout moment.'),
                    t('Separate beds from about ten years old (Abu Dawud 495).', 'والتفريق بينهم في المضاجع من نحو العاشرة (أبو داود ٤٩٥).', 'Des lits séparés dès environ dix ans (Abou Daoud 495).'),
                    t('For a girl, the hijab becomes obligatory; help her love it before it is required.', 'ويجب الحجاب على الفتاة، فأعِنها على حبّه قبل أن يجب.', 'Pour une fille, le hijab devient obligatoire ; aidez-la à l’aimer avant qu’il ne le soit.'),
                    t('Lowering the gaze and guarding the phone and the screen are now acts of worship.', 'وغضّ البصر وحفظ الهاتف والشاشة صار عبادة.', 'Baisser le regard et garder le téléphone et l’écran sont désormais des actes d’adoration.')
                ] },
                { links: [{ href: '/ghadd-al-basar/', icon: 'visibility_off', label: t('Lowering the gaze', 'غض البصر', 'Baisser le regard') }] }
            ]
        },
        {
            id: 'talk', icon: 'forum', kids: false, title: t('Talking about it', 'الحديث عنه', 'En parler'),
            blocks: [
                { p: t('The Companions’ wives asked the Prophet ﷺ openly, and ʿAʾisha praised the women of the Ansar: shyness did not keep them from learning their religion. A child who learns from a parent will not need to learn from a screen.',
                    'كانت نساء الصحابة يسألن النبي ﷺ صراحة، وأثنت عائشة على نساء الأنصار أن الحياء لم يمنعهن من التفقه في الدين. والولد الذي يتعلّم من والديه لا يحتاج أن يتعلّم من شاشة.',
                    'Les femmes des Compagnons questionnaient le Prophète ﷺ ouvertement, et ʿAïcha loua les femmes des Ansar : la pudeur ne les empêchait pas d’apprendre leur religion. L’enfant qui apprend de ses parents n’aura pas besoin d’apprendre d’un écran.') },
                { list: [
                    t('Start a year or two before: around nine for girls, ten for boys. The father for a boy, the mother for a girl, where possible.', 'ابدأ قبلها بسنة أو سنتين: نحو التاسعة للبنات والعاشرة للبنين، والأب للولد والأم للبنت ما أمكن.', 'Commencez un ou deux ans avant : vers neuf ans pour les filles, dix pour les garçons. Le père pour un garçon, la mère pour une fille, si possible.'),
                    t('Use the words of fiqh, calmly: it is the language of worship, not of shame.', 'استعمل ألفاظ الفقه بهدوء، فهي لغة العبادة لا لغة العيب.', 'Utilisez les mots du fiqh, calmement : c’est la langue de l’adoration, non de la honte.'),
                    t('Explain the body’s changes as Allah’s design, and the feelings that come with them as natural, with halal ways ahead: patience, fasting, and marriage in time.', 'اشرح تغيّرات الجسد على أنها خلق الله، وما يصحبها من مشاعر على أنها فطرة، ولها طرق حلال: الصبر والصوم والزواج في وقته.', 'Expliquez les changements du corps comme l’œuvre d’Allah, et les sentiments qui les accompagnent comme naturels, avec des voies halal : la patience, le jeûne, et le mariage en son temps.'),
                    t('Celebrate it: a gift, a first full fast, a prayer mat of their own. Now their deeds count.', 'احتفِ به: هدية، وأول صيام كامل، وسجادة خاصة. الآن صارت أعماله تُكتب.', 'Célébrez-le : un cadeau, un premier jeûne complet, un tapis de prière à soi. Désormais leurs actes comptent.')
                ] },
                { links: [{ href: '/al-hijab/', icon: 'checkroom', label: t('Wearing the hijab', 'الحجاب: ستر الرأس والبدن', 'Porter le hijab') }, { href: '/al-umr-bil-hijri/', icon: 'event_note', label: t('Hijri age', 'العمر بالهجري', 'Âge hégirien') }, 
                    { href: '/tarbiyat-al-abna/', icon: 'family_restroom', label: t('Raising children', 'تربية الأبناء', 'Élever ses enfants') },
                    { href: '/taallum-as-salat/', icon: 'self_improvement', label: t('Learn the prayer', 'تعلّم الصلاة', 'Apprendre la prière') }] }
            ]
        }
    ]
};

makeGuideApp('bulugh', DOC, { ar: 'البلوغ', en: 'Coming of age', fr: 'La puberté' }, { saveProgress });
