import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Worship when unable: for a disability, a long illness or old age. The principle (2:286, 64:16), prayer as one
// can, purity with a cast, a catheter or a wheelchair, fasting, Hajj, the reward kept for what one can no longer
// do, and the mosque. Hadith numbers checked in /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“Allah does not burden a soul beyond its capacity” (2:286). Worship is asked of each person as they are: a body that cannot stand or wash is not shut out from Allah, and its reward is not lessened.',
        '﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾ (البقرة ٢٨٦). العبادة مطلوبة من كل أحد على حاله: والجسد الذي لا يقوى على القيام أو الغسل ليس محجوبًا عن الله، ولا ينقص أجره.',
        '« Allah n’impose à aucune âme une charge supérieure à sa capacité » (2:286). L’adoration est demandée à chacun tel qu’il est : un corps qui ne peut se tenir debout ni se laver n’est pas tenu loin d’Allah, et sa récompense n’est pas diminuée.'),
    sections: [
        {
            id: 'principle', icon: 'balance', title: t('The principle', 'القاعدة', 'Le principe'),
            blocks: [
                { verse: [64, 16] },
                H('“When I command you to do something, do of it what you can.”', '«إِذَا أَمَرْتُكُمْ بِشَيْءٍ فَأْتُوا مِنْهُ مَا اسْتَطَعْتُمْ».', '« Quand je vous ordonne une chose, faites-en ce que vous pouvez. »',
                    t('Bukhari 7288 (Abu Hurayra)', 'البخاري ٧٢٨٨ (أبو هريرة)', 'Boukhari 7288 (Abou Hourayra)')),
                { verse: [48, 17] },
                H('“When a servant falls ill or travels, there is written for him the like of what he used to do when at home and healthy.”', '«إِذَا مَرِضَ الْعَبْدُ أَوْ سَافَرَ، كُتِبَ لَهُ مِثْلُ مَا كَانَ يَعْمَلُ مُقِيمًا صَحِيحًا».', '« Quand le serviteur tombe malade ou voyage, il lui est inscrit l’équivalent de ce qu’il faisait chez lui et en bonne santé. »',
                    t('Bukhari 2996 (Abu Musa)', 'البخاري ٢٩٩٦ (أبو موسى)', 'Boukhari 2996 (Abou Moussa)'))
            ]
        },
        {
            id: 'prayer', icon: 'self_improvement', title: t('Prayer as you can', 'الصلاة بحسب الاستطاعة', 'La prière comme on peut'),
            blocks: [
                H('“Pray standing; if you cannot, then sitting; if you cannot, then on your side.”', '«صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا، فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ».', '« Prie debout ; si tu ne peux pas, assis ; si tu ne peux pas, sur le côté. »',
                    t('Bukhari 1117 (ʿImran ibn Husayn)', 'البخاري ١١١٧ (عمران بن حصين)', 'Boukhari 1117 (ʿImran ibn Housayn)')),
                { steps: [
                    { title: t('Standing, leaning if needed', 'قائمًا ولو مستندًا', 'Debout, appuyé s’il le faut'), text: t('On a stick, a wall or a person; stand for what you can and sit for the rest.', 'على عصا أو جدار أو إنسان، وقم بما تستطيع واجلس فيما بقي.', 'Sur une canne, un mur ou une personne ; tenez-vous debout ce que vous pouvez et asseyez-vous pour le reste.') },
                    { title: t('Sitting, on the floor or a chair', 'جالسًا على الأرض أو كرسي', 'Assis, au sol ou sur une chaise'), text: t('Bow by leaning forward, and lean further for the prostration.', 'يومئ بالركوع، ويجعل السجود أخفض منه.', 'Inclinez-vous en penchant le buste, et davantage pour la prosternation.') },
                    { title: t('Lying on the side or back', 'على جنب أو مستلقيًا', 'Couché sur le côté ou le dos'), text: t('Facing the qibla if possible, nodding with the head.', 'مستقبلًا القبلة إن أمكن، ويومئ برأسه.', 'Face à la qibla si possible, en faisant des signes de la tête.') },
                    { title: t('With the eyes and the heart', 'بالعين والقلب', 'Des yeux et du cœur'), text: t('If even the head cannot move, many scholars say: with the eyes, or in the heart, as long as the mind is present.', 'فإن عجز عن الإيماء بالرأس فكثير من العلماء على أنه يومئ بعينه أو بقلبه، ما دام عقله حاضرًا.', 'Si même la tête ne peut bouger, beaucoup de savants disent : des yeux, ou dans le cœur, tant que l’esprit est présent.') }
                ] },
                { list: [
                    t('If the qibla cannot be faced, pray facing where you can.', 'إن عجز عن استقبال القبلة صلّى إلى حيث قدر.', 'Si la qibla ne peut être faite, priez dans la direction possible.'),
                    t('Combining Dhuhr with ʿAsr and Maghrib with ʿIsha is allowed for real hardship; the prayer is never dropped while the mind is present.', 'ويجوز الجمع بين الظهر والعصر والمغرب والعشاء للمشقة الحقيقية، ولا تسقط الصلاة ما دام العقل حاضرًا.', 'Combiner Dhouhr et ʿAsr, Maghrib et ʿIcha est permis en cas de vraie difficulté ; la prière ne tombe jamais tant que l’esprit est présent.'),
                    t('Whoever loses the mind, permanently or for a time, is not asked to pray during it (Abu Dawud 4403).', 'ومن ذهب عقله دائمًا أو مدة لم يُطالب بالصلاة فيها (أبو داود ٤٤٠٣).', 'Qui perd la raison, pour toujours ou un temps, n’est pas tenu de prier pendant ce temps (Abou Daoud 4403).')
                ] }
            ]
        },
        {
            id: 'purity', icon: 'water_drop', title: t('Wudu and purity', 'الوضوء والطهارة', 'Ablutions et pureté'),
            blocks: [
                { list: [
                    t('A cast or bandage: wash what can be washed and wipe over the dressing (or do tayammum for that part, as some schools hold).', 'الجبيرة أو الضماد: يغسل ما يمكن غسله ويمسح على الجبيرة (أو يتيمم عن ذلك العضو عند بعض المذاهب).', 'Un plâtre ou un pansement : lavez ce qui peut l’être et passez la main mouillée sur le pansement (ou faites le tayammoum pour cette partie, selon certaines écoles).'),
                    t('If water harms you or cannot be reached, tayammum replaces wudu and ghusl (5:6).', 'إن ضرّه الماء أو عجز عنه تيمّم بدل الوضوء والغسل (المائدة ٦).', 'Si l’eau vous nuit ou est inaccessible, le tayammoum remplace les ablutions et le ghousl (5:6).'),
                    t('Constant flow (urine, a stoma, a catheter): wudu for each prayer once its time has come, then pray even if it flows.', 'سلس البول أو الكيس أو القسطرة: يتوضأ لكل صلاة بعد دخول وقتها، ثم يصلي ولو نزل شيء.', 'Écoulement continu (urine, stomie, sonde) : ablutions pour chaque prière une fois son heure venue, puis priez même s’il coule.'),
                    t('Someone may help you with wudu, tayammum or getting into position; it is no shame.', 'ولا حرج أن يعينك غيرك على الوضوء أو التيمم أو الجلوس للصلاة.', 'Quelqu’un peut vous aider pour les ablutions, le tayammoum ou la position ; ce n’est pas une honte.')
                ] },
                { links: [
                    { href: '/at-tayammum/', icon: 'landscape', label: t('Tayammum', 'التيمم', 'Le tayammoum') },
                    { href: '/al-wudu/', icon: 'water_drop', label: t('Wudu', 'الوضوء', 'Les ablutions') }] }
            ]
        },
        {
            id: 'fasting', icon: 'nights_stay', title: t('Fasting, Hajj and zakat', 'الصيام والحج والزكاة', 'Jeûne, Hajj et zakat'),
            blocks: [
                { verse: [2, 184] },
                { list: [
                    t('An illness that may heal: break the fast and make it up later. A lasting one: feed a poor person for each day, with no make-up.', 'المرض المرجوّ برؤه: يفطر ويقضي. والمزمن: يطعم عن كل يوم مسكينًا ولا قضاء.', 'Une maladie qui peut guérir : rompez le jeûne et rattrapez plus tard. Une maladie durable : nourrissez un pauvre par jour, sans rattrapage.'),
                    t('Hajj: whoever has the means but not the body may send someone to perform it for him; a woman asked this for her father and was told yes (Bukhari 1513).', 'الحج: من له مال ولا يقدر ببدنه يُنيب من يحج عنه، وقد سألت امرأة عن أبيها فأذن لها (البخاري ١٥١٣).', 'Le Hajj : qui en a les moyens mais pas le corps peut envoyer quelqu’un le faire pour lui ; une femme le demanda pour son père et reçut un oui (Boukhari 1513).'),
                    t('Zakat is due on wealth whatever the owner’s health; a guardian pays it for one who cannot manage his affairs.', 'والزكاة تجب في المال أيًّا كانت صحة صاحبه، ويخرجها الوليّ عمّن لا يحسن التصرف.', 'La zakat est due sur les biens quelle que soit la santé du propriétaire ; un tuteur la verse pour qui ne peut gérer ses affaires.')
                ] },
                { links: [{ href: '/hasibat-al-fidya/', icon: 'calculate', label: t('Fidya calculator', 'حاسبة الفدية', 'Calculateur de fidya') }] }
            ]
        },
        {
            id: 'reward', icon: 'favorite', title: t('What is kept for you', 'ما يُحفظ لك', 'Ce qui vous est gardé'),
            blocks: [
                H('Allah said: “When I test My servant through his two dear ones (his eyes) and he is patient, I replace them for him with Paradise.”', '«إِنَّ اللَّهَ قَالَ: إِذَا ابْتَلَيْتُ عَبْدِي بِحَبِيبَتَيْهِ فَصَبَرَ، عَوَّضْتُهُ مِنْهُمَا الْجَنَّةَ» يريد عينيه.', 'Allah a dit : « Quand J’éprouve Mon serviteur par ses deux êtres chers (ses yeux) et qu’il est patient, Je les lui remplace par le Paradis. »',
                    t('Bukhari 5653 (Anas)', 'البخاري ٥٦٥٣ (أنس)', 'Boukhari 5653 (Anas)')),
                { p: t('ʿAbd Allah ibn Umm Maktum was blind, and the Prophet ﷺ left him in charge of Madina more than once and made him a caller to prayer. Disability does not lower a believer’s place.',
                    'كان عبد الله ابن أم مكتوم أعمى، فاستخلفه النبي ﷺ على المدينة غير مرة وجعله مؤذنًا. والإعاقة لا تنقص منزلة المؤمن.',
                    'ʿAbd Allah ibn Oumm Maktoum était aveugle, et le Prophète ﷺ lui confia Médine plus d’une fois et en fit un muezzin. Le handicap n’abaisse pas le rang du croyant.') },
                { verse: [80, 1, 4] },
                { h: t('For the mosque and the community', 'للمسجد والمجتمع', 'Pour la mosquée et la communauté') },
                { list: [
                    t('Ramps, a place for wheelchairs in the rows, chairs at the back and the side, accessible wudu.', 'منحدرات، ومكان للكراسي المتحركة في الصفوف، وكراسٍ في الخلف والجانب، ووضوء ميسّر.', 'Des rampes, une place pour les fauteuils dans les rangs, des chaises au fond et sur le côté, des ablutions accessibles.'),
                    t('A sign-language interpreter for the khutba, large-print or audio Quran.', 'مترجم لغة إشارة للخطبة، ومصاحف بخط كبير أو مسموعة.', 'Un interprète en langue des signes pour le prêche, des Corans en gros caractères ou audio.'),
                    t('Visit those who cannot come, and bring the gathering to them.', 'زوروا من لا يستطيع الحضور، واحملوا المجلس إليه.', 'Rendez visite à ceux qui ne peuvent venir, et apportez-leur l’assemblée.')
                ] },
                { links: [
                    { href: '/al-marid/', icon: 'healing', label: t('The sick', 'المريض', 'Le malade') },
                    { href: '/as-salat-alal-markub/', icon: 'airline_seat_recline_normal', label: t('Prayer seated or travelling', 'الصلاة على المركوب', 'La prière en voyage') }] }
            ]
        }
    ]
};

makeGuideApp('ajz', DOC, { ar: 'العبادة مع العجز', en: 'Worship when unable', fr: 'L’adoration quand on ne peut pas' }, { saveProgress });
