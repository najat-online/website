import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The pillars of the prayer (أركان الصلاة): its conditions, its pillars, its obligations and its Sunnahs, as the
// Hanbali school counts them (the most common teaching list), with what the other schools differ on, and what
// happens when each is left: a pillar must be done again, an obligation forgotten is mended by the prostration of
// forgetfulness, a Sunnah left takes nothing away. Proofs: Bukhari 757 (the man who prayed badly), 756, 812, 831.
const DOC = {
    lead: t('What the prayer stands on: without its conditions it does not begin, without its pillars it is not complete.',
        'ما تقوم عليه الصلاة: بلا شروطها لا تنعقد، وبلا أركانها لا تتم.',
        'Ce sur quoi repose la prière : sans ses conditions elle ne commence pas, sans ses piliers elle n’est pas complète.'),
    sections: [
        {
            id: 'levels', icon: 'layers', title: t('Four levels', 'أربع مراتب', 'Quatre niveaux'),
            blocks: [
                { cards: [
                    { icon: 'rule', title: t('Conditions (shurut)', 'الشروط', 'Les conditions'), text: t('Before the prayer and throughout it. Missing one: the prayer is not valid.', 'قبل الصلاة وتستمر فيها. إن فُقد شرط لم تصح الصلاة.', 'Avant la prière et pendant toute sa durée. S’il en manque une : la prière n’est pas valide.') },
                    { icon: 'foundation', title: t('Pillars (arkan)', 'الأركان', 'Les piliers'), text: t('Inside the prayer. Left, even forgetting: it must be done again — the rakʿa or the prayer — then the prostration of forgetfulness.', 'داخل الصلاة. إن تُرك ولو سهواً وجب الإتيان به — بالركعة أو الصلاة — مع سجود السهو.', 'Dans la prière. Omis, même par oubli : il faut le refaire — la rakʿa ou la prière — puis la prosternation de l’oubli.') },
                    { icon: 'priority_high', title: t('Obligations (wajibat)', 'الواجبات', 'Les obligations'), text: t('Left on purpose: the prayer is void. Forgotten: the prostration of forgetfulness mends it.', 'إن تُرك عمداً بطلت الصلاة، وإن تُرك سهواً جبره سجود السهو.', 'Omise volontairement : la prière est nulle. Oubliée : la prosternation de l’oubli la répare.'),
                        go: [{ href: '/sujud-as-sahw/', label: t('Prostration of forgetfulness', 'سجود السهو', 'Prosternation de l’oubli') }] },
                    { icon: 'add_circle', title: t('Sunnahs', 'السنن', 'Les sunnas'), text: t('They complete its beauty and reward. Left: the prayer is valid.', 'تكمّل الصلاة جمالاً وأجراً، ولا تبطل بتركها.', 'Elles en complètent la beauté et la récompense. Omises : la prière reste valide.') }
                ] }
            ]
        },
        {
            id: 'conditions', icon: 'rule', title: t('The nine conditions', 'شروط الصلاة التسعة', 'Les neuf conditions'),
            blocks: [
                { steps: [
                    { title: t('Islam', 'الإسلام', 'L’islam'), text: '' },
                    { title: t('Sanity', 'العقل', 'La raison'), text: '' },
                    { title: t('Discernment (tamyiz)', 'التمييز', 'Le discernement'), text: t('Around seven years old.', 'نحو سبع سنين.', 'Vers sept ans.') },
                    { title: t('Purity from hadath', 'رفع الحدث', 'La pureté rituelle'), text: t('Wudu, or ghusl when needed: “Allah does not accept a prayer without purification” (Muslim 224).', 'بالوضوء أو الغسل: «لا تُقبل صلاة بغير طهور» (مسلم ٢٢٤).', 'Les ablutions, ou le ghousl si nécessaire : « Allah n’accepte pas de prière sans purification » (Mouslim 224).') },
                    { title: t('Removing impurity', 'إزالة النجاسة', 'Ôter l’impureté'), text: t('From the body, the clothes and the place.', 'من البدن والثوب والبقعة.', 'Du corps, des vêtements et du lieu.') },
                    { title: t('Covering the ʿawra', 'ستر العورة', 'Couvrir la ʿawra'), text: t('“Take your adornment at every mosque” (7:31).', '﴿خُذُوا زِينَتَكُمْ عِنْدَ كُلِّ مَسْجِدٍ﴾ (الأعراف: ٣١).', '« Prenez votre parure en tout lieu de prière » (7:31).') },
                    { title: t('Its time has come', 'دخول الوقت', 'L’heure est arrivée'), text: t('“The prayer is prescribed for the believers at fixed times” (4:103).', '﴿إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا﴾ (النساء: ١٠٣).', '« La prière est prescrite aux croyants à des heures déterminées » (4:103).') },
                    { title: t('Facing the qibla', 'استقبال القبلة', 'Faire face à la qibla'), text: t('“So turn your face toward al-Masjid al-Haram” (2:144).', '﴿فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ﴾ (البقرة: ١٤٤).', '« Tourne donc ton visage vers la Mosquée sacrée » (2:144).') },
                    { title: t('Intention', 'النية', 'L’intention'), text: t('In the heart: “Deeds are only by intentions” (Bukhari 1).', 'محلها القلب: «إنما الأعمال بالنيات» (البخاري ١).', 'Dans le cœur : « Les actes ne valent que par les intentions » (Boukhari 1).') }
                ] }
            ]
        },
        {
            id: 'pillars', icon: 'foundation', title: t('The fourteen pillars', 'أركان الصلاة الأربعة عشر', 'Les quatorze piliers'),
            blocks: [
                { p: t('Most of them are in the hadith of the man who prayed badly (Bukhari 757):', 'وأكثرها في حديث المسيء صلاته (البخاري ٧٥٧):', 'La plupart se trouvent dans le hadith de l’homme qui priait mal (Boukhari 757) :') },
                { steps: [
                    { title: t('Standing, in an obligatory prayer, for whoever can', 'القيام في الفرض مع القدرة', 'Se tenir debout, dans l’obligatoire, pour qui le peut'), text: t('“Pray standing; if you cannot, then sitting” (Bukhari 1117).', '«صلِّ قائماً، فإن لم تستطع فقاعداً» (البخاري ١١١٧).', '« Prie debout ; si tu ne peux pas, assis » (Boukhari 1117).') },
                    { title: t('The opening takbir', 'تكبيرة الإحرام', 'Le takbir d’ouverture'), text: t('«Allahu akbar»: “its opening is the takbir and its closing the taslim” (Abu Dawud 61, al-Tirmidhi 3).', '«الله أكبر»: «تحريمها التكبير وتحليلها التسليم» (أبو داود ٦١، الترمذي ٣).', '« Allahou akbar » : « son entrée est le takbir et sa sortie le taslim » (Abou Daoud 61, at-Tirmidhi 3).') },
                    { title: t('Al-Fatiha in every rakʿa', 'قراءة الفاتحة في كل ركعة', 'Al-Fatiha à chaque rakʿa'), text: t('“There is no prayer for one who does not recite the Opening of the Book” (Bukhari 756).', '«لا صلاة لمن لم يقرأ بفاتحة الكتاب» (البخاري ٧٥٦).', '« Pas de prière pour qui ne récite pas l’Ouverture du Livre » (Boukhari 756).') },
                    { title: t('Rukuʿ', 'الركوع', 'Le roukouʿ'), text: '' },
                    { title: t('Rising from rukuʿ', 'الرفع من الركوع', 'Se redresser du roukouʿ'), text: '' },
                    { title: t('Standing straight after it', 'الاعتدال قائماً', 'Se tenir droit après'), text: '' },
                    { title: t('Sujud on the seven bones', 'السجود على الأعضاء السبعة', 'La prosternation sur les sept os'), text: t('(Bukhari 812).', '(البخاري ٨١٢).', '(Boukhari 812).') },
                    { title: t('Rising from sujud', 'الرفع من السجود', 'Se relever de la prosternation'), text: '' },
                    { title: t('Sitting between the two prostrations', 'الجلوس بين السجدتين', 'S’asseoir entre les deux prosternations'), text: '' },
                    { title: t('The last tashahhud', 'التشهد الأخير', 'Le dernier tachahhoud'), text: t('(Bukhari 831).', '(البخاري ٨٣١).', '(Boukhari 831).') },
                    { title: t('Sitting for it', 'الجلوس له', 'S’asseoir pour lui'), text: '' },
                    { title: t('The blessing on the Prophet ﷺ in it', 'الصلاة على النبي ﷺ فيه', 'La prière sur le Prophète ﷺ dedans'), text: '' },
                    { title: t('Stillness in every pillar', 'الطمأنينة في كل ركن', 'Le calme dans chaque pilier'), text: t('“…until you are still bowing… still prostrating” (Bukhari 757).', '«حتى تطمئن راكعاً… حتى تطمئن ساجداً» (البخاري ٧٥٧).', '« …jusqu’à être calme incliné… calme prosterné » (Boukhari 757).') },
                    { title: t('Doing them in order, and the salam', 'الترتيب بينها، والتسليم', 'Les faire dans l’ordre, et le salam'), text: t('«As-salamu ʿalaykum wa rahmatullah».', '«السلام عليكم ورحمة الله».', '« As-salamou ʿalaykoum wa rahmatoullah ».') }
                ] },
                { links: [{ href: '/at-tumanina-fis-salat/', icon: 'timer', label: t('Stillness in the prayer', 'الطمأنينة في الصلاة', 'Le calme dans la prière') }, { href: '/taallum-as-salat/', icon: 'accessibility_new', label: t('Learn the prayer', 'تعلّم الصلاة', 'Apprendre la prière') }] }
            ]
        },
        {
            id: 'wajibat', icon: 'priority_high', title: t('The eight obligations', 'واجبات الصلاة الثمانية', 'Les huit obligations'),
            blocks: [
                { list: [
                    t('Every takbir other than the opening one (takbirat al-intiqal).', 'التكبيرات غير تكبيرة الإحرام (تكبيرات الانتقال).', 'Tous les takbirs autres que celui d’ouverture (takbirs de transition).'),
                    t('«Samiʿa Allahu liman hamidah», for the imam and the one praying alone.', '«سمع الله لمن حمده» للإمام والمنفرد.', '« Samiʿa Allahou liman hamidah », pour l’imam et celui qui prie seul.'),
                    t('«Rabbana wa laka al-hamd».', '«ربنا ولك الحمد».', '« Rabbana wa laka al-hamd ».'),
                    t('«Subhana Rabbiya al-ʿAzim» once in rukuʿ.', '«سبحان ربي العظيم» مرة في الركوع.', '« Soubhana Rabbiya al-ʿAzim » une fois au roukouʿ.'),
                    t('«Subhana Rabbiya al-Aʿla» once in sujud.', '«سبحان ربي الأعلى» مرة في السجود.', '« Soubhana Rabbiya al-Aʿla » une fois dans la prosternation.'),
                    t('«Rabbi ighfir li» between the two prostrations.', '«رب اغفر لي» بين السجدتين.', '« Rabbi ighfir li » entre les deux prosternations.'),
                    t('The first tashahhud.', 'التشهد الأول.', 'Le premier tachahhoud.'),
                    t('Sitting for it.', 'الجلوس له.', 'S’asseoir pour lui.')
                ] }
            ]
        },
        {
            id: 'sunan', icon: 'add_circle', title: t('Some of its Sunnahs', 'من سنن الصلاة', 'Quelques-unes de ses sunnas'),
            blocks: [
                { list: [
                    t('Raising the hands at the opening takbir, before and after rukuʿ, and on rising from the first tashahhud (Bukhari 735, 739).', 'رفع اليدين عند الإحرام والركوع والرفع منه والقيام من التشهد الأول (البخاري ٧٣٥، ٧٣٩).', 'Lever les mains au takbir d’ouverture, avant et après le roukouʿ, et en se relevant du premier tachahhoud (Boukhari 735, 739).'),
                    t('The right hand over the left on the chest; the eyes on the place of prostration.', 'وضع اليمنى على اليسرى على الصدر، والنظر إلى موضع السجود.', 'La main droite sur la gauche sur la poitrine ; le regard vers le lieu de prosternation.'),
                    t('The opening duʿa, seeking refuge, the basmala, «Amin», and a surah after al-Fatiha in the first two rakʿas.', 'دعاء الاستفتاح، والاستعاذة، والبسملة، والتأمين، وسورة بعد الفاتحة في الأوليين.', 'L’invocation d’ouverture, la demande de refuge, la basmala, « Amin », et une sourate après al-Fatiha dans les deux premières.'),
                    t('Repeating the tasbih of rukuʿ and sujud three times or more; duʿa in sujud and before the salam.', 'تكرار تسبيح الركوع والسجود ثلاثاً فأكثر، والدعاء في السجود وقبل السلام.', 'Répéter le tasbih du roukouʿ et de la prosternation trois fois ou plus ; l’invocation dans la prosternation et avant le salam.')
                ] },
                { tip: t('This is the list of the Hanbali school, the one most taught. The schools count some points differently: the Hanafis hold al-Fatiha an obligation rather than a pillar and the blessing on the Prophet ﷺ a Sunnah; the Malikis and Hanafis hold the takbirs of transition Sunnahs. Follow the school you learned from.',
                    'هذه قائمة الحنابلة، وهي الأكثر تدريساً. وتختلف المذاهب في عدّ بعضها: فالحنفية يجعلون الفاتحة واجباً لا ركناً، والصلاة على النبي ﷺ سنة، والمالكية والحنفية يجعلون تكبيرات الانتقال سنناً. فاتّبع المذهب الذي تعلّمت عليه.',
                    'Voici la liste de l’école hanbalite, la plus enseignée. Les écoles comptent certains points autrement : les hanafites tiennent al-Fatiha pour une obligation plutôt qu’un pilier et la prière sur le Prophète ﷺ pour une sunna ; les malikites et hanafites tiennent les takbirs de transition pour des sunnas. Suis l’école auprès de laquelle tu as appris.') },
                { links: [{ href: '/ad-durus-al-muhimma/#mubtilat', icon: 'block', label: t('What voids the prayer', 'مبطلات الصلاة', 'Ce qui annule la prière') }] }
            ]
        }
    ]
};

makeGuideApp('arkansalat', DOC, { ar: 'أركان الصلاة', en: 'The pillars of the prayer', fr: 'Les piliers de la prière' }, { saveProgress });
