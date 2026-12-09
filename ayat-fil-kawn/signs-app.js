import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Signs in the Quran: verses that invite reflection on creation, read with balance — the Quran is a
// book of guidance, not a science textbook, and faith does not hang on a passing theory. The greatest
// sign is the Quran itself: its challenge and its preservation.
const DOC = {
    lead: t('Verses that invite you to look at the heavens, the earth, the seas and yourself — and to recognise the One who made them.',
        'آيات تدعوك إلى النظر في السماوات والأرض والبحار وفي نفسك، لتعرف من خلقها.',
        'Des versets qui invitent à regarder les cieux, la terre, les mers et soi-même — et à reconnaître Celui qui les a créés.'),
    sections: [
        {
            id: 'guidance', icon: 'auto_awesome', title: t('A book of guidance and signs', 'كتاب هداية وآيات', 'Un livre de guidée et de signes'),
            blocks: [
                { p: t('The Quran was revealed to guide people: to worship Allah, live rightly and prepare for the Hereafter. Alongside this, it keeps turning our eyes to creation — the sky, the earth, the embryo, the seas, the clouds — as signs for those who think.',
                    'نزل القرآن هدايةً للناس: ليعبدوا الله ويستقيموا ويستعدّوا للآخرة. ومع ذلك يلفت أبصارنا مراراً إلى الخلق: السماء والأرض والجنين والبحار والسحاب، آياتٍ لقوم يتفكرون.',
                    'Le Coran a été révélé pour guider les hommes : adorer Allah, vivre droitement et préparer l’au-delà. Il ne cesse aussi de tourner nos regards vers la création — le ciel, la terre, l’embryon, les mers, les nuages — comme des signes pour ceux qui réfléchissent.') },
                { verse: [3, 190] }
            ]
        },
        {
            id: 'balance', icon: 'balance', title: t('A balanced way to read them', 'كيف نقرؤها باعتدال', 'Une lecture équilibrée'),
            blocks: [
                { p: t('The Quran is not a science textbook. When it speaks of nature, its aim is to awaken reflection, humility and recognition of Allah. Modern knowledge can help us appreciate some verses more deeply — but theories change, so faith should not hang on forcing a verse into a particular theory.',
                    'القرآن ليس كتاب علوم. وإذا تحدّث عن الكون فغايته أن يوقظ التفكّر والتواضع ومعرفة الله. وقد تعين المعارف الحديثة على تذوّق بعض الآيات، لكن النظريات تتغيّر، فلا يُعلَّق الإيمان على ليّ الآية لتوافق نظرية بعينها.',
                    'Le Coran n’est pas un manuel de sciences. Quand il parle de la nature, il veut éveiller la réflexion, l’humilité et la reconnaissance d’Allah. Le savoir moderne peut aider à mieux goûter certains versets — mais les théories changent : la foi ne doit pas dépendre d’un verset plié à une théorie.') },
                { tip: t('The greatest sign is the Quran itself: a challenge no one has met (2:23), preserved letter by letter for fourteen centuries (15:9).', 'وأعظم الآيات القرآن نفسه: تحدٍّ لم يأتِ أحدٌ بمثله (البقرة ٢٣)، محفوظٌ بحروفه منذ أربعة عشر قرناً (الحجر ٩).', 'Le plus grand signe est le Coran lui-même : un défi que nul n’a relevé (2:23), préservé lettre par lettre depuis quatorze siècles (15:9).'), icon: 'menu_book' },
                { verse: [2, 23] }, { verse: [15, 9] }
            ]
        },
        {
            id: 'universe', icon: 'public', title: t('The heavens and the earth', 'السماوات والأرض', 'Les cieux et la terre'),
            blocks: [
                { p: t('The heavens and the earth were once joined, then separated; and every living thing was made from water. Many readers compare this with models of the beginning of the universe — the central point stays that the universe is created and ordered by Allah.',
                    'كانت السماوات والأرض رتقاً ففتقهما الله، وجعل من الماء كل شيء حي. ويقارن كثيرون ذلك بنماذج نشأة الكون، والمقصود الأول أن الكون مخلوق مُدبَّر بأمر الله.',
                    'Les cieux et la terre étaient soudés, puis séparés ; et toute chose vivante a été faite d’eau. Beaucoup rapprochent cela des modèles de l’origine de l’univers — l’essentiel reste que l’univers est créé et ordonné par Allah.') },
                { verse: [21, 30] }, { verse: [51, 47] }, { verse: [21, 32] }
            ]
        },
        {
            id: 'earth', icon: 'landscape', title: t('Mountains, clouds and iron', 'الجبال والسحاب والحديد', 'Montagnes, nuages et fer'),
            blocks: [
                { p: t('Mountains as pegs that steady the earth, clouds driven and piled up until rain and hail fall from them, and iron “sent down” with great strength and benefit — each verse ends by pointing back to the One who made it so.',
                    'الجبال أوتادٌ تثبّت الأرض، والسحاب يُزجى ويُركم حتى ينزل منه المطر والبرد، والحديد «أُنزل» فيه بأس شديد ومنافع؛ وكل آية تعيدك إلى من صنع ذلك.',
                    'Les montagnes comme des piquets qui stabilisent la terre, les nuages poussés et amoncelés jusqu’à ce qu’en tombent la pluie et la grêle, le fer « descendu » avec une grande force et des bienfaits — chaque verset ramène à Celui qui l’a voulu ainsi.') },
                { verse: [78, 6, 7] }, { verse: [24, 43] }, { verse: [57, 25] }
            ]
        },
        {
            id: 'seas', icon: 'water', title: t('Seas and rivers', 'البحار والأنهار', 'Mers et fleuves'),
            blocks: [
                { p: t('Sweet and salt water meet with a barrier between them; the deep sea has darkness upon darkness, wave above wave. The second image ends with guidance: whoever Allah gives no light has no light.',
                    'يلتقي العذب والملح وبينهما برزخ، وفي البحر اللجّيّ ظلماتٌ بعضها فوق بعض وموجٌ من فوقه موج، وتُختم الصورة بالهداية: ﴿وَمَنْ لَمْ يَجْعَلِ اللَّهُ لَهُ نُورًا فَمَا لَهُ مِنْ نُورٍ﴾.',
                    'L’eau douce et l’eau salée se rencontrent avec une barrière entre elles ; la mer profonde a des ténèbres les unes sur les autres, vague sur vague. La seconde image s’achève sur la guidée : celui à qui Allah ne donne pas de lumière n’a pas de lumière.') },
                { verse: [25, 53] }, { verse: [24, 40] }
            ]
        },
        {
            id: 'human', icon: 'child_care', title: t('The creation of the human being', 'خلق الإنسان', 'La création de l’être humain'),
            blocks: [
                { p: t('The Quran asks us to consider our own beginning: hidden stages in the womb that we could neither see nor control. The aim is not anatomy but humility and gratitude to the One who creates.',
                    'يدعونا القرآن إلى النظر في بدايتنا: أطوارٌ خفية في الرحم لم نكن نراها ولا نملكها. والغاية ليست التشريح، بل التواضع والشكر لمن خلق.',
                    'Le Coran nous invite à considérer notre propre commencement : des étapes cachées dans le ventre, que nous ne pouvions ni voir ni maîtriser. Le but n’est pas l’anatomie, mais l’humilité et la gratitude envers Celui qui crée.') },
                { verse: [23, 12, 14] }, { verse: [96, 15, 16] }
            ]
        },
        {
            id: 'romans', icon: 'history_edu', title: t('A prophecy: the victory of the Romans', 'نبوءة: غلبة الروم', 'Une prophétie : la victoire des Romains'),
            blocks: [
                { p: t('When the Byzantines had just been defeated by the Persians, the Quran announced that they would win again within a few years — and they did, as historians record. It is one of the clearest signs in history.',
                    'حين هُزم الروم أمام الفرس، أخبر القرآن أنهم سيَغلبون في بضع سنين، وكان ذلك كما يذكر المؤرخون. وهي من أوضح الآيات في التاريخ.',
                    'Alors que les Byzantins venaient d’être vaincus par les Perses, le Coran annonça qu’ils vaincraient de nouveau en quelques années — ce qui arriva, comme le rapportent les historiens. C’est l’un des signes les plus clairs de l’histoire.') },
                { verse: [30, 2, 4] }
            ]
        },
        {
            id: 'unseen', icon: 'layers', title: t('With humility: the seven earths', 'بتواضع: الأرضون السبع', 'Avec humilité : les sept terres'),
            blocks: [
                { p: t('Some verses speak of what is beyond our full knowledge, like the seven earths. Scholars gave several explanations; we believe what is said and do not claim more than we know.',
                    'وفي القرآن ما هو فوق إحاطة علمنا، كالأرضين السبع. وللعلماء فيها أقوال، ونحن نؤمن بما قيل ولا ندّعي فوق ما نعلم.',
                    'Certains versets parlent de ce qui dépasse notre savoir, comme les sept terres. Les savants ont donné plusieurs explications ; nous croyons ce qui est dit sans prétendre savoir plus.') },
                { verse: [65, 12] }
            ]
        },
        {
            id: 'fruit', icon: 'spa', title: t('What should these signs produce?', 'ماذا تثمر هذه الآيات؟', 'Que doivent produire ces signes ?'),
            blocks: [
                { cards: [
                    { icon: 'self_improvement', title: t('Humility', 'التواضع', 'L’humilité'), text: t('Our knowledge is small; Allah’s is complete.', 'علمنا قليل، وعلم الله محيط.', 'Notre savoir est petit ; celui d’Allah est complet.') },
                    { icon: 'favorite', title: t('Gratitude', 'الشكر', 'La gratitude'), text: t('Creation is full of blessings we depend on every day.', 'الخلق مليء بنِعَمٍ نعيش بها كل يوم.', 'La création est pleine de bienfaits dont nous dépendons chaque jour.') },
                    { icon: 'lightbulb', title: t('Faith', 'الإيمان', 'La foi'), text: t('Order and wisdom in creation point back to Allah.', 'النظام والحكمة في الخلق يدلّان على الله.', 'L’ordre et la sagesse de la création ramènent à Allah.') },
                    { icon: 'mosque', title: t('Worship', 'العبادة', 'L’adoration'), text: t('Recognising His signs should strengthen obedience and remembrance.', 'معرفة آياته تزيد الطاعة والذكر.', 'Reconnaître Ses signes doit renforcer l’obéissance et le rappel.') }] },
                { verse: [41, 53] }
            ]
        }
    ]
};

makeGuideApp('signs', DOC, { ar: 'آيات في الكون', en: 'Signs in the Quran', fr: 'Signes dans le Coran' }, { saveProgress });
