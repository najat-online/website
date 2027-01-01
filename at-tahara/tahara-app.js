import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Purity (tahara): water, impurities and how to remove them, the toilet and istinja, ghusl, tayammum,
// wiping over socks, and the menses. The Maliki view (followed in Tunisia) is given where schools differ.
const DOC = {
    lead: t('“Purity is half of faith.” Clean water, clean body, clean clothes and place: the key to the prayer, step by step.',
        '«الطُّهُورُ شَطْرُ الْإِيمَانِ». ماء طهور، وبدن وثوب ومكان طاهر: مفتاح الصلاة خطوة بخطوة.',
        '« La pureté est la moitié de la foi. » Une eau pure, un corps, des habits et un lieu propres : la clé de la prière, pas à pas.'),
    sections: [
        {
            id: 'why', icon: 'clean_hands', title: t('Half of faith', 'شطر الإيمان', 'La moitié de la foi'),
            blocks: [
                { hadith: { text: t('“Purity is half of faith.”', '«الطُّهُورُ شَطْرُ الْإِيمَانِ».', '« La pureté est la moitié de la foi. »'), ref: t('Muslim 223 (Abu Malik al-Ashʿari)', 'مسلم ٢٢٣ (أبو مالك الأشعري)', 'Mouslim 223 (Abou Malik al-Achʿari)') } },
                { verse: [2, 222] },
                { cards: [
                    { icon: 'water_drop', title: t('Minor impurity', 'الحدث الأصغر', 'Impureté mineure'), text: t('After the toilet, wind or sleep: removed by wudu.', 'بعد قضاء الحاجة أو الريح أو النوم: يرفعه الوضوء.', 'Après les besoins, un gaz ou le sommeil : levée par les ablutions.') },
                    { icon: 'shower', title: t('Major impurity', 'الحدث الأكبر', 'Impureté majeure'), text: t('After intercourse, emission, menses or childbirth: removed by ghusl.', 'بعد الجماع أو الإنزال أو الحيض أو النفاس: يرفعه الغسل.', 'Après un rapport, une éjaculation, les règles ou l’accouchement : levée par le ghousl.') },
                    { icon: 'cleaning_services', title: t('Filth (najasa)', 'النجاسة', 'La souillure'), text: t('On the body, clothes or place: washed away.', 'على البدن أو الثوب أو المكان: تُزال بالغسل.', 'Sur le corps, les habits ou le lieu : on la lave.') }] }
            ]
        },
        {
            id: 'water', icon: 'water', title: t('Water', 'المياه', 'L’eau'),
            blocks: [
                { list: [
                    t('Pure and purifying: rain, sea, river, well and tap water, as long as its colour, taste or smell has not been changed by something mixed in.', 'الماء الطهور: ماء المطر والبحر والنهر والبئر والصنبور، ما لم يتغير لونه أو طعمه أو ريحه بما خالطه.', 'Pure et purifiante : eau de pluie, de mer, de rivière, de puits et du robinet, tant que sa couleur, son goût ou son odeur n’ont pas changé par un mélange.'),
                    t('Changed by something pure (tea, soap, perfume): pure, but you cannot make wudu with it.', 'إن غيّره طاهر (شاي، صابون، عطر) فهو طاهر لا يُتوضأ به.', 'Changée par une chose pure (thé, savon, parfum) : pure, mais pas pour les ablutions.'),
                    t('Changed by filth: impure.', 'إن غيّرته نجاسة فهو نجس.', 'Changée par une souillure : impure.')] },
                { hadith: { text: t('About the sea: “Its water is purifying and its dead animals are lawful.”', 'في البحر: «هُوَ الطَّهُورُ مَاؤُهُ، الْحِلُّ مَيْتَتُهُ».', 'Sur la mer : « Son eau est purifiante et ses animaux morts sont licites. »'), ref: t('Abu Dawud 83, al-Tirmidhi 69, Muwatta (Abu Hurayra)', 'أبو داود ٨٣، الترمذي ٦٩، الموطأ (أبو هريرة)', 'Abou Daoud 83, at-Tirmidhi 69, Mouwatta (Abou Hourayra)') } }
            ]
        },
        {
            id: 'najasa', icon: 'cleaning_services', title: t('Impurities and how to clean them', 'النجاسات وتطهيرها', 'Les souillures et leur nettoyage'),
            blocks: [
                { list: [
                    t('Impure: urine and stool of people, blood that flows, pus, wadi and madhi, carrion, pork, dog saliva, and wine for most scholars.', 'النجاسات: بول الآدمي وغائطه، والدم المسفوح، والقيح، والودي والمذي، والميتة، والخنزير، ولعاب الكلب، والخمر عند الجمهور.', 'Impurs : urine et selles humaines, sang qui coule, pus, wadi et madhi, charogne, porc, salive du chien, et le vin selon la majorité.'),
                    t('Pure: human sweat, tears and saliva, maniy (semen) for al-Shafiʿi and Ahmad, a cat, and the urine of animals whose meat is eaten (Malik, Ahmad).', 'طاهر: عرق الآدمي ودمعه وريقه، والمني عند الشافعي وأحمد، والهرة، وبول ما يؤكل لحمه عند مالك وأحمد.', 'Purs : sueur, larmes et salive humaines, le maniy selon al-Chafiʿi et Ahmad, le chat, et l’urine des animaux dont la viande se mange (Malik, Ahmad).')] },
                { steps: [
                    { title: t('Wash', 'اغسل', 'Lavez'), text: t('Wash with water until the filth and its traces are gone; a colour that will not come out is forgiven.', 'اغسل بالماء حتى تزول عين النجاسة وأثرها، ويُعفى عن لون عسُر زواله.', 'Lavez à l’eau jusqu’à disparition de la souillure et de ses traces ; une couleur tenace est pardonnée.') },
                    { title: t('A boy’s urine', 'بول الغلام', 'L’urine du garçon'), text: t('Of a baby boy fed only on milk: sprinkling water is enough (Bukhari 223).', 'بول الصبي الذي لم يأكل الطعام يكفي فيه الرش (البخاري ٢٢٣).', 'D’un bébé garçon nourri seulement de lait : asperger suffit (Boukhari 223).') },
                    { title: t('A dog', 'الكلب', 'Le chien'), text: t('A vessel a dog has licked is washed seven times, the first with earth (Muslim 279).', 'الإناء إذا ولغ فيه الكلب يُغسل سبعاً أولاهن بالتراب (مسلم ٢٧٩).', 'Un récipient léché par un chien se lave sept fois, la première avec de la terre (Mouslim 279).') },
                    { title: t('In doubt', 'عند الشك', 'En cas de doute'), text: t('Things are pure until you are sure they are not.', 'الأصل في الأشياء الطهارة حتى تتيقن النجاسة.', 'Tout est pur jusqu’à certitude du contraire.') }] }
            ]
        },
        {
            id: 'toilet', icon: 'wc', title: t('The toilet and istinja', 'آداب الخلاء والاستنجاء', 'Les toilettes et l’istinjaʾ'),
            blocks: [
                { hadith: { text: t('On entering he ﷺ said: “O Allah, I seek refuge in You from the male and female devils.”', 'كان ﷺ إذا دخل الخلاء قال: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ».', 'En entrant il ﷺ disait : « Ô Allah, je cherche refuge auprès de Toi contre les démons mâles et femelles. »'), ref: t('Bukhari 142, Muslim 375 (Anas)', 'البخاري ١٤٢، مسلم ٣٧٥ (أنس)', 'Boukhari 142, Mouslim 375 (Anas)') } },
                { list: [
                    t('Enter with the left foot, leave with the right saying «غُفْرَانَكَ» (Abu Dawud 30).', 'ادخل بالرجل اليسرى، واخرج باليمنى قائلاً: «غُفْرَانَكَ» (أبو داود ٣٠).', 'Entrez du pied gauche, sortez du droit en disant «غُفْرَانَكَ» (Abou Daoud 30).'),
                    t('Do not face or turn your back to the qibla in the open.', 'لا تستقبل القبلة ولا تستدبرها في الفضاء.', 'Ne faites pas face à la qibla ni ne lui tournez le dos en plein air.'),
                    t('Clean with water, or with stones or tissue an odd number of times, at least three; water after them is best. Use the left hand.', 'استنجِ بالماء، أو استجمر بالحجارة أو المناديل وتراً لا أقل من ثلاث، والجمع بينهما أفضل، وباليد اليسرى.', 'Nettoyez à l’eau, ou avec pierres ou papier un nombre impair de fois, au moins trois ; l’eau ensuite est le mieux. De la main gauche.'),
                    t('Guard against splashes of urine: it is a cause of punishment in the grave (Bukhari 218).', 'تنزّه من البول فإنه من أسباب عذاب القبر (البخاري ٢١٨).', 'Évitez les éclaboussures d’urine : c’est une cause de châtiment dans la tombe (Boukhari 218).')] },
                { h: t('Sitting or standing?', 'البول قاعدًا أم قائمًا؟', 'Assis ou debout ?') },
                { hadith: { text: t('He ﷺ passed by two graves and said: “They are being punished, and not for something great: one of them did not shield himself from urine, and the other went about spreading gossip.”', 'مرّ النبي ﷺ بقبرين فقال: «إِنَّهُمَا لَيُعَذَّبَانِ، وَمَا يُعَذَّبَانِ فِي كَبِيرٍ: أَمَّا أَحَدُهُمَا فَكَانَ لَا يَسْتَتِرُ مِنَ الْبَوْلِ، وَأَمَّا الْآخَرُ فَكَانَ يَمْشِي بِالنَّمِيمَةِ».', 'Il ﷺ passa près de deux tombes et dit : « Ils sont châtiés, et non pour une grande chose : l’un ne se préservait pas de l’urine, et l’autre colportait des médisances. »'), ref: t('Bukhari 218', 'البخاري ٢١٨', 'Boukhari 218') } },
                { list: [
                    t('Sitting is the better way, and what the Prophet ﷺ usually did, as ʿAʾisha said (al-Nasaʾi 29): it covers more and splashes less.', 'القعود أفضل، وهو غالب فعل النبي ﷺ كما أخبرت عائشة (النسائي ٢٩): فهو أستر وأقل رذاذًا.', 'S’asseoir est préférable, et c’est ce que le Prophète ﷺ faisait d’habitude, comme l’a dit ʿAïcha (an-Nasaʾi 29) : on est mieux couvert et il y a moins d’éclaboussures.'),
                    t('Standing is not forbidden: Hudhayfa saw the Prophet ﷺ do it once (Bukhari 224). The condition is to be safe from splashes and from being seen.', 'والبول قائمًا ليس محرّمًا: فقد رأى حذيفةُ النبيَّ ﷺ فعله مرة (البخاري ٢٢٤)، بشرط أن تأمن الرذاذ وأن تأمن نظر الناس.', 'Debout n’est pas interdit : Houdhayfa a vu le Prophète ﷺ le faire une fois (Boukhari 224). La condition est d’être à l’abri des éclaboussures et des regards.'),
                    t('On today’s hard toilets, standing sprays fine drops on the clothes and the floor, often unseen: sit, take your time to finish, and wash what was touched before you pray.', 'وفي المراحيض الصلبة اليوم يتطاير رذاذ دقيق على الثوب والأرض، وكثيرًا ما لا يُرى: فاقعد، وتمهّل حتى ينقطع البول، واغسل ما أصابك قبل الصلاة.', 'Sur les cuvettes dures d’aujourd’hui, debout, de fines gouttes atteignent les vêtements et le sol, souvent sans qu’on les voie : asseyez-vous, prenez le temps de finir, et lavez ce qui a été touché avant de prier.'),
                    t('Do not fall into misgivings: wash what you are sure of, and leave mere doubt.', 'ولا تفتح باب الوسواس: اغسل ما تيقّنته، ودع مجرد الشك.', 'Sans tomber dans les scrupules : lavez ce dont vous êtes sûr, et laissez le simple doute.')] },
                { h: t('What he ﷺ forbade there', 'ما نهى عنه ﷺ في الخلاء', 'Ce qu’il ﷺ a interdit') },
                { list: [
                    t('Touching the private parts or wiping with the right hand (Bukhari 153).', 'مسّ الفرج أو الاستنجاء باليمين (البخاري ١٥٣).', 'Toucher ses parties intimes ou s’essuyer de la main droite (Boukhari 153).'),
                    t('Urinating in still water that does not flow, then bathing in it (Bukhari 239).', 'البول في الماء الدائم الذي لا يجري ثم الاغتسال منه (البخاري ٢٣٩).', 'Uriner dans une eau stagnante qui ne coule pas, puis s’y laver (Boukhari 239).'),
                    t('Relieving oneself on people’s path or in their shade: «اتَّقُوا اللَّعَّانَيْنِ», “beware of the two things that bring curses” (Muslim 269).', 'قضاء الحاجة في طريق الناس أو في ظلّهم: «اتَّقُوا اللَّعَّانَيْنِ» (مسلم ٢٦٩).', 'Se soulager sur le chemin des gens ou à leur ombre : «اتَّقُوا اللَّعَّانَيْنِ», « gardez-vous des deux choses qui attirent la malédiction » (Mouslim 269).'),
                    t('Talking and returning a greeting while relieving oneself: he ﷺ did not answer a man’s salam until he had finished and made wudu, saying “I disliked to mention Allah except in purity” (Abu Dawud 16, 17).', 'الكلام وردّ السلام أثناء قضاء الحاجة: لم يردّ ﷺ السلام على رجل حتى فرغ وتوضأ، وقال: «إِنِّي كَرِهْتُ أَنْ أَذْكُرَ اللَّهَ عَزَّ وَجَلَّ إِلَّا عَلَى طُهْرٍ» (أبو داود ١٦، ١٧).', 'Parler et rendre le salam en se soulageant : il ﷺ ne répondit au salam d’un homme qu’après avoir fini et fait ses ablutions, disant « J’ai détesté mentionner Allah sinon en état de pureté » (Abou Daoud 16, 17).')] }
            ]
        },
        {
            id: 'ghusl', icon: 'shower', title: t('Ghusl, the full bath', 'الغسل', 'Le ghousl, le grand lavage'),
            blocks: [
                { list: [
                    t('Required after intercourse, emission of maniy, the end of menses and of postpartum bleeding, and for a new Muslim (many scholars).', 'يجب بالجماع، وخروج المني، وانقطاع الحيض والنفاس، وبالإسلام عند كثير من العلماء.', 'Obligatoire après un rapport, une émission de maniy, la fin des règles et des lochies, et pour un nouveau musulman (beaucoup de savants).'),
                    t('Sunnah for Friday, the two Eids and ihram.', 'ويُسنّ للجمعة والعيدين والإحرام.', 'Sunna pour le vendredi, les deux Aïds et l’ihram.')] },
                { steps: [
                    { title: t('Intention', 'النية', 'Intention'), text: t('Intend to lift the major impurity and say Bismillah.', 'انوِ رفع الحدث الأكبر وسمِّ الله.', 'Ayez l’intention de lever l’impureté majeure et dites Bismillah.') },
                    { title: t('Wash the private parts', 'اغسل الفرج', 'Lavez les parties intimes'), text: t('Wash the hands, then the private parts and any filth.', 'اغسل يديك ثم فرجك وما أصابك من أذى.', 'Lavez les mains, puis les parties intimes et toute souillure.') },
                    { title: t('Wudu', 'الوضوء', 'Les ablutions'), text: t('Make wudu as for prayer.', 'توضأ وضوءك للصلاة.', 'Faites les ablutions comme pour la prière.') },
                    { title: t('The head', 'الرأس', 'La tête'), text: t('Pour water over the head three times, working it to the roots of the hair.', 'أفض الماء على رأسك ثلاثاً مخلّلاً أصول الشعر.', 'Versez l’eau sur la tête trois fois en atteignant la racine des cheveux.') },
                    { title: t('The whole body', 'سائر الجسد', 'Tout le corps'), text: t('Wash the whole body, right side then left, making sure water reaches everywhere (the Maliki school requires rubbing).', 'اغسل سائر جسدك، الأيمن ثم الأيسر، مع تعميم الماء (ويشترط المالكية الدَّلك).', 'Lavez tout le corps, côté droit puis gauche, en faisant parvenir l’eau partout (les malikites exigent la friction).') }] },
                { hadith: { text: t('Maymuna described the ghusl of the Prophet ﷺ in these steps.', 'وصفت ميمونة غسل النبي ﷺ على هذا النحو.', 'Maymouna décrivit ainsi le ghousl du Prophète ﷺ.'), ref: t('Bukhari 249, 274', 'البخاري ٢٤٩، ٢٧٤', 'Boukhari 249, 274') } }
            ]
        },
        {
            id: 'tayammum', icon: 'landscape', title: t('Tayammum, when there is no water', 'التيمم', 'Le tayammum, sans eau'),
            blocks: [
                { verse: [4, 43] },
                { p: t('When there is no water, or using it would harm you (illness, severe cold with no way to heat it), strike clean earth once with the palms, wipe the face, then the hands (Bukhari 338, ʿAmmar). It stands for wudu and for ghusl, until water is found.', 'إن عدمت الماء أو خفت الضرر باستعماله (مرض أو برد شديد بلا تسخين) فاضرب الصعيد الطيب ضربة بكفيك، وامسح وجهك ثم كفيك (البخاري ٣٣٨، عمار). ويقوم مقام الوضوء والغسل حتى تجد الماء.', 'Sans eau, ou si l’utiliser vous nuirait (maladie, grand froid sans moyen de chauffer), frappez une terre propre une fois des paumes, essuyez le visage puis les mains (Boukhari 338, ʿAmmar). Il remplace les ablutions et le ghousl, jusqu’à trouver de l’eau.') },
                { tip: t('In the Maliki school one tayammum is made for each obligatory prayer, and the arms are wiped to the elbows as a Sunnah.', 'وعند المالكية يُتيمم لكل فريضة، ويُسنّ المسح إلى المرفقين.', 'Chez les malikites, on fait un tayammum par prière obligatoire, et l’on essuie jusqu’aux coudes comme Sunna.') }
            ]
        },
        {
            id: 'khuff', icon: 'hiking', title: t('Wiping over socks', 'المسح على الخفين', 'Le passage sur les chaussettes'),
            blocks: [
                { p: t('If you put on leather socks (khuff) after a full wudu, you may wipe over their tops instead of washing the feet: a day and a night at home, three days travelling (Muslim 276). The Maliki school sets no time limit. Many scholars today allow it on thick socks.', 'من لبس الخفين على طهارة كاملة مسح على ظاهرهما بدل غسل الرجلين: يوماً وليلة للمقيم، وثلاثة أيام للمسافر (مسلم ٢٧٦). ولا توقيت عند المالكية. ويجيزه كثير من المعاصرين على الجوارب الصفيقة.', 'Si vous mettez des chaussons de cuir (khouff) après des ablutions complètes, vous pouvez passer la main dessus au lieu de laver les pieds : un jour et une nuit chez vous, trois jours en voyage (Mouslim 276). Les malikites ne fixent pas de durée. Beaucoup de savants contemporains l’admettent sur des chaussettes épaisses.') }
            ]
        },
        {
            id: 'women', icon: 'female', title: t('Menses and postpartum', 'الحيض والنفاس', 'Règles et lochies'),
            blocks: [
                { list: [
                    t('No prayer or fasting; fasts are made up, prayers are not (Muslim 335).', 'لا صلاة ولا صوم، ويُقضى الصوم دون الصلاة (مسلم ٣٣٥).', 'Ni prière ni jeûne ; le jeûne se rattrape, pas la prière (Mouslim 335).'),
                    t('No intercourse until it ends and she bathes (2:222).', 'لا جماع حتى تطهر وتغتسل (البقرة ٢٢٢).', 'Pas de rapport jusqu’à la fin et au bain (2:222).'),
                    t('She may make dhikr and supplicate; the schools differ on reciting the Quran from memory.', 'تذكر الله وتدعو، واختلفوا في قراءتها القرآن من حفظها.', 'Elle peut faire le dhikr et invoquer ; les écoles divergent sur la récitation du Coran de mémoire.'),
                    t('When the bleeding stops — the white discharge or dryness — she makes ghusl and prays.', 'إذا انقطع الدم ورأت القصة البيضاء أو الجفوف اغتسلت وصلّت.', 'Quand le sang s’arrête — pertes blanches ou sécheresse — elle fait le ghousl et prie.')] },
                { links: [{ href: '/al-wudu/', icon: 'water_drop', label: t('Wudu', 'الوضوء', 'Les ablutions') }, { href: '/al-mara-fil-islam/', icon: 'woman', label: t('Women in Islam', 'المرأة في الإسلام', 'La femme en islam') }, { href: '/taallum-as-salat/', icon: 'accessibility_new', label: t('How to pray', 'كيفية الصلاة', 'Comment prier') }] }
            ]
        }
    ]
};

makeGuideApp('tahara', DOC, { ar: 'الطهارة', en: 'Purity (Tahara)', fr: 'La purification' }, { saveProgress });
