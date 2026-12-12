import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The prayer and children: age by age (before seven, at seven, at ten, at puberty), the parent's reward, how to make
// the prayer loved, the child's own steps, a star list for the day, and questions. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

// The child's stars start again each day: the list's id carries the date.
const d = new Date();
const TODAY = `salatkids.day.${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

const DOC = {
    lead: t('When should a child start praying, and how? Age by age, from the Sunnah, so the prayer is loved before it is due.',
        'متى يبدأ الطفل الصلاة؟ وكيف؟ مرحلة بعد مرحلة من السنة، حتى يحب الصلاة قبل أن تجب عليه.',
        'Quand l’enfant commence-t-il à prier, et comment ? Âge par âge, d’après la Sunna, pour qu’il aime la prière avant qu’elle ne lui soit obligatoire.'),
    sections: [
        {
            id: 'age', icon: 'child_care', title: t('Age by age', 'مرحلة بعد مرحلة', 'Âge par âge'),
            blocks: [
                H('“Command your children to pray when they are seven, discipline them for it when they are ten, and separate them in their beds.”',
                    '«مُرُوا أَوْلَادَكُمْ بِالصَّلَاةِ وَهُمْ أَبْنَاءُ سَبْعِ سِنِينَ، وَاضْرِبُوهُمْ عَلَيْهَا وَهُمْ أَبْنَاءُ عَشْرٍ، وَفَرِّقُوا بَيْنَهُمْ فِي الْمَضَاجِعِ».',
                    '« Ordonnez à vos enfants la prière à sept ans, corrigez-les pour elle à dix ans, et séparez-les dans leurs lits. »',
                    t('Abu Dawud 495, graded hasan by al-Albani', 'أبو داود ٤٩٥، وحسّنه الألباني', 'Abou Daoud 495, jugé hasan par al-Albani')),
                { steps: [
                    { title: t('Before seven: the example', 'قبل السابعة: القدوة', 'Avant sept ans : l’exemple'),
                        text: t('The child sees you pray and copies you: let them stand beside you, even if they play. The Prophet ﷺ prayed carrying his granddaughter Umama (Bukhari 516), and lengthened a prostration because his grandson had climbed on his back (al-Nasaʾi 1141). Teach Surah al-Fatiha and the short surahs, with no pressure.',
                            'يرى الطفل أباه وأمه يصليان فيقلّدهما: دعه يقف بجانبك ولو لعب. صلى النبي ﷺ وهو حامل حفيدته أمامة (البخاري ٥١٦)، وأطال سجدة لأن حفيده ارتحله (النسائي ١١٤١). علّمه سورة الفاتحة والسور القصار، بلا ضغط.',
                            'L’enfant te voit prier et t’imite : laisse-le se tenir à côté de toi, même s’il joue. Le Prophète ﷺ a prié en portant sa petite-fille Oumama (Boukhari 516), et a prolongé une prosternation parce que son petit-fils était monté sur son dos (an-Nasaʾi 1141). Apprends-lui la sourate al-Fatiha et les courtes sourates, sans pression.') },
                    { title: t('At seven: the command begins', 'في السابعة: يبدأ الأمر', 'À sept ans : l’ordre commence'),
                        text: t('Tell them to pray, gently and every day. Teach wudu and the prayer step by step, the five times, and praise each prayer. It is training: it is not yet an obligation on them.',
                            'مُره بالصلاة برفق كل يوم، وعلّمه الوضوء والصلاة خطوة خطوة، والأوقات الخمسة، وامدح كل صلاة. هو تدريب، ولم تجب عليه بعد.',
                            'Dis-lui de prier, avec douceur et chaque jour. Apprends-lui les ablutions et la prière pas à pas, les cinq heures, et félicite chaque prière. C’est un entraînement : elle ne lui est pas encore obligatoire.') },
                    { title: t('At ten: firmness', 'في العاشرة: الحزم', 'À dix ans : la fermeté'),
                        text: t('Now be firm about it. The scholars explain the “discipline” of the hadith as a last resort that hurts nothing, never on the face and never in anger; most children need encouragement, not that. The Prophet ﷺ never struck anyone with his hand, neither a woman nor a servant (Muslim 2328). Separate their beds.',
                            'الآن يكون الحزم. والضرب في الحديث فسّره العلماء بأنه آخر الوسائل، غير مبرّح، ولا على الوجه، ولا في غضب، وأكثر الأطفال يكفيهم التشجيع. وما ضرب النبي ﷺ بيده أحدًا قط، لا امرأة ولا خادمًا (مسلم ٢٣٢٨). وفرّق بينهم في المضاجع.',
                            'Sois maintenant ferme. Les savants expliquent la « correction » du hadith comme un dernier recours qui ne blesse pas, jamais au visage ni sous la colère ; la plupart des enfants ont besoin d’encouragement, pas de cela. Le Prophète ﷺ n’a jamais frappé personne de sa main, ni femme ni serviteur (Mouslim 2328). Sépare leurs lits.') },
                    { title: t('At puberty: an obligation', 'عند البلوغ: فريضة', 'À la puberté : une obligation'),
                        text: t('“The pen is lifted from three: … from the child until he reaches puberty” (Abu Dawud 4403). From puberty, by its signs or at fifteen (the majority; the Malikis say eighteen), the prayer is due and counted. A girl who has reached puberty covers her hair in the prayer (Abu Dawud 641).',
                            '«رُفِعَ الْقَلَمُ عَنْ ثَلَاثَةٍ… وَعَنِ الصَّبِيِّ حَتَّى يَحْتَلِمَ» (أبو داود ٤٤٠٣). فمن البلوغ، بعلاماته أو بخمس عشرة سنة (عند الجمهور، وعند المالكية ثماني عشرة)، تجب الصلاة ويُحاسَب عليها. وتغطّي البنت البالغة شعرها في الصلاة (أبو داود ٦٤١).',
                            '« La plume est levée pour trois : … pour l’enfant jusqu’à sa puberté » (Abou Daoud 4403). Dès la puberté, par ses signes ou à quinze ans (la majorité ; les malikites disent dix-huit), la prière est due et comptée. La fille pubère se couvre les cheveux dans la prière (Abou Daoud 641).') }
                ] }
            ]
        },
        {
            id: 'reward', icon: 'volunteer_activism', title: t('Your reward too', 'ولك أجر', 'Ta récompense aussi'),
            blocks: [
                H('A woman lifted a small child up to the Prophet ﷺ and asked: “Does this one have a Hajj?” He said: “Yes, and you have a reward.”',
                    'رفعت امرأة صبيًّا إلى النبي ﷺ فقالت: ألهذا حج؟ قال: «نَعَمْ، وَلَكِ أَجْرٌ».',
                    'Une femme souleva un petit enfant vers le Prophète ﷺ et demanda : « Celui-ci a-t-il un Hajj ? » Il répondit : « Oui, et tu as une récompense. »',
                    t('Muslim 1336 (Ibn ʿAbbas)', 'مسلم ١٣٣٦ (ابن عباس)', 'Mouslim 1336 (Ibn ʿAbbas)')),
                { p: t('The child’s worship is written for them, and the one who taught it shares the reward: every prayer you teach is with you.',
                    'عبادة الطفل تُكتب له، ولمن علّمه مثل أجره: كل صلاة علّمتها معك.',
                    'L’adoration de l’enfant lui est inscrite, et celui qui la lui a apprise partage la récompense : chaque prière que tu enseignes est avec toi.') },
                { verse: [20, 132] },
                { verse: [66, 6] }
            ]
        },
        {
            id: 'love', icon: 'favorite', title: t('Make it loved', 'حبّبه في الصلاة', 'La faire aimer'),
            blocks: [
                { list: [
                    t('Pray together at home, and let them stand at your right: Ibn ʿAbbas, a boy, stood at the Prophet’s ﷺ left and he moved him to his right (Bukhari 117).', 'صلّوا جماعة في البيت، وأوقفه عن يمينك: وقف ابن عباس وهو غلام عن يسار النبي ﷺ فجعله عن يمينه (البخاري ١١٧).', 'Priez ensemble à la maison, et place-le à ta droite : Ibn ʿAbbas, encore garçon, se tint à gauche du Prophète ﷺ qui le mit à sa droite (Boukhari 117).'),
                    t('Their own prayer mat, and a corner for the prayer.', 'سجادة خاصة به، وركن للصلاة في البيت.', 'Son propre tapis de prière, et un coin pour la prière.'),
                    t('Praise each prayer more than you correct its mistakes; a star chart for the day helps.', 'امدح كل صلاة أكثر مما تصحّح أخطاءها، ولوحة النجوم اليومية تعين.', 'Félicite chaque prière plus que tu n’en corriges les fautes ; un tableau d’étoiles pour la journée aide.'),
                    t('Take boys to the mosque, and be patient with children there: the Prophet ﷺ shortened his prayer when he heard a baby cry, out of mercy for its mother (Bukhari 707).', 'خذ الأولاد إلى المسجد، واصبر على الصغار فيه: كان النبي ﷺ يخفّف صلاته إذا سمع بكاء الصبي رحمةً بأمه (البخاري ٧٠٧).', 'Emmène les garçons à la mosquée, et sois patient avec les enfants : le Prophète ﷺ écourtait sa prière en entendant un bébé pleurer, par miséricorde pour sa mère (Boukhari 707).'),
                    t('Tie the prayer to the times they already know: before breakfast, after school, before dinner, before sleep.', 'اربط الصلاة بأوقات يعرفها: قبل الفطور، وبعد المدرسة، وقبل العشاء، وقبل النوم.', 'Relie la prière aux moments qu’il connaît : avant le petit-déjeuner, après l’école, avant le dîner, avant de dormir.'),
                    t('Never make the prayer a punishment, or a reason for shouting.', 'لا تجعل الصلاة عقوبة، ولا سببًا للصراخ.', 'Ne fais jamais de la prière une punition, ni un motif de cris.')
                ] }
            ]
        },
        {
            id: 'steps', icon: 'accessibility', title: t('My prayer, step by step', 'صلاتي خطوة خطوة', 'Ma prière, pas à pas'),
            blocks: [
                { p: t('For the child, to read together:', 'للطفل، تقرآنها معًا:', 'Pour l’enfant, à lire ensemble :') },
                { steps: [
                    { title: t('I make wudu', 'أتوضأ', 'Je fais mes ablutions'), text: t('Hands, mouth, nose, face, arms, head, ears, feet.', 'اليدان، والفم، والأنف، والوجه، والذراعان، والرأس، والأذنان، والقدمان.', 'Les mains, la bouche, le nez, le visage, les bras, la tête, les oreilles, les pieds.') },
                    { title: t('I face the qibla', 'أستقبل القبلة', 'Je me tourne vers la qibla'), text: t('Towards the Kaʿba, and I intend in my heart which prayer I pray.', 'نحو الكعبة، وأنوي بقلبي أي صلاة أصلي.', 'Vers la Kaʿba, et je forme dans mon cœur l’intention de la prière que je prie.') },
                    { title: t('Allahu akbar', 'الله أكبر', 'Allahou akbar'), text: t('I raise my hands and begin, then I read al-Fatiha and a short surah.', 'أرفع يديّ وأبدأ، ثم أقرأ الفاتحة وسورة قصيرة.', 'Je lève les mains et je commence, puis je lis al-Fatiha et une courte sourate.') },
                    { title: t('I bow, then I stand', 'أركع ثم أقوم', 'Je m’incline, puis je me relève'), text: t('“Subhana rabbiya l-ʿazim”, then “Samiʿa llahu liman hamidah”.', '«سبحان ربي العظيم»، ثم «سمع الله لمن حمده».', '« Soubhana rabbiya l-ʿazim », puis « Samiʿa llahou liman hamidah ».') },
                    { title: t('I prostrate twice', 'أسجد سجدتين', 'Je me prosterne deux fois'), text: t('“Subhana rabbiya l-aʿla”, and I sit a little between them.', '«سبحان ربي الأعلى»، وأجلس قليلًا بينهما.', '« Soubhana rabbiya l-aʿla », et je m’assois un peu entre les deux.') },
                    { title: t('I sit and say salam', 'أجلس وأسلّم', 'Je m’assois et je salue'), text: t('The tashahhud, then “As-salamu ʿalaykum wa rahmatu llah” to the right and to the left.', 'التشهد، ثم «السلام عليكم ورحمة الله» عن اليمين وعن الشمال.', 'Le tachahhoud, puis « As-salamou ʿalaykoum wa rahmatou llah » à droite et à gauche.') }
                ] },
                { links: [
                    { href: '/al-wudu/', icon: 'water_drop', label: t('Wudu', 'الوضوء', 'Les ablutions') },
                    { href: '/taallum-as-salat/', icon: 'accessibility_new', label: t('Learn the prayer', 'تعلّم الصلاة', 'Apprendre la prière') },
                    { href: '/taallum-bil-bitaqat/', icon: 'layers', label: t('Learning cards', 'التعلم بالبطاقات', 'Cartes d’apprentissage') }
                ] }
            ]
        },
        {
            id: 'today', icon: 'stars', title: t('My stars today', 'نجومي اليوم', 'Mes étoiles aujourd’hui'),
            blocks: [
                { check: { id: TODAY, items: [
                    { text: t('⭐ Fajr', '⭐ الفجر', '⭐ Fajr') },
                    { text: t('⭐ Dhuhr', '⭐ الظهر', '⭐ Dhouhr') },
                    { text: t('⭐ ʿAsr', '⭐ العصر', '⭐ ʿAsr') },
                    { text: t('⭐ Maghrib', '⭐ المغرب', '⭐ Maghrib') },
                    { text: t('⭐ ʿIsha', '⭐ العشاء', '⭐ ʿIcha') }
                ] } },
                { tip: t('Five stars? Say “ma sha’ Allah” together, and thank Allah.', 'خمس نجوم؟ قولا معًا «ما شاء الله»، واحمدا الله.', 'Cinq étoiles ? Dites ensemble « ma cha’ Allah », et remerciez Allah.'), icon: 'stars' },
                { links: [{ href: '/mawaqit-as-salat/', icon: 'mosque', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') }] }
            ]
        },
        {
            id: 'qa', icon: 'help', title: t('Questions', 'أسئلة', 'Questions'),
            blocks: [
                { qa: [
                    { q: t('Should I wake a seven-year-old for Fajr?', 'هل أوقظ ابن السبع لصلاة الفجر؟', 'Dois-je réveiller un enfant de sept ans pour le Fajr ?'),
                        a: t('Little by little: a weekend first, then more days, with an early bedtime. It is training before ten and an obligation only from puberty, so gentleness comes first.', 'بالتدريج: يوم العطلة أولًا ثم أيامًا أكثر، مع نوم مبكر. هو تدريب قبل العاشرة، ولا يجب إلا من البلوغ، فالرفق أولًا.', 'Petit à petit : d’abord le week-end, puis plus de jours, avec un coucher tôt. C’est un entraînement avant dix ans, une obligation seulement dès la puberté : la douceur d’abord.') },
                    { q: t('Does a child need wudu?', 'هل يلزم الطفلَ الوضوء؟', 'L’enfant doit-il faire ses ablutions ?'),
                        a: t('Yes: no prayer is valid without purity, so teach wudu with the prayer from the start.', 'نعم: لا تصح صلاة بلا طهارة، فعلّمه الوضوء مع الصلاة من البداية.', 'Oui : aucune prière n’est valide sans pureté, apprends-lui donc les ablutions avec la prière dès le début.') },
                    { q: t('Can a child stand in the row?', 'هل يقف الطفل في الصف؟', 'L’enfant peut-il se tenir dans le rang ?'),
                        a: t('Yes, one who understands the prayer stands in the row: Anas and an orphan boy prayed in a row behind the Prophet ﷺ (Bukhari 380).', 'نعم، من يعقل الصلاة يقف في الصف: صفّ أنس واليتيم خلف النبي ﷺ (البخاري ٣٨٠).', 'Oui, celui qui comprend la prière se tient dans le rang : Anas et un orphelin ont prié en rang derrière le Prophète ﷺ (Boukhari 380).') },
                    { q: t('My child plays during the prayer. What do I do?', 'طفلي يلعب في الصلاة، ماذا أفعل؟', 'Mon enfant joue pendant la prière. Que faire ?'),
                        a: t('Stay calm, finish your prayer, then explain kindly. Shorter prayers and praise for the calm ones work better than scolding.', 'اهدأ وأتمّ صلاتك، ثم بيّن له برفق. والصلاة القصيرة ومدح الهادئة منها أنفع من التوبيخ.', 'Reste calme, termine ta prière, puis explique avec douceur. Des prières courtes et des félicitations pour les calmes marchent mieux que les reproches.') }
                ] }
            ]
        }
    ]
};

makeGuideApp('salatkids', DOC, { ar: 'الصلاة للأطفال', en: 'Prayer for kids', fr: 'La prière pour les enfants' }, { saveProgress });
