import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Finding money or lost property (al-luqata): the ruling from the hadith of Zayd ibn Khalid and of
// Ubayy ibn Kaʿb, lost animals, and lost property in Mecca. References checked in /api/hadith.
const DOC = {
    lead: t('Found a wallet, a phone or money in the street? What Islam asks of the finder, step by step.',
        'وجدت محفظة أو هاتفاً أو مالاً في الطريق؟ ما يطلبه الإسلام ممن يجد اللقطة، خطوةً خطوة.',
        'Vous avez trouvé un portefeuille, un téléphone ou de l’argent dans la rue ? Ce que l’islam demande à celui qui trouve, pas à pas.'),
    sections: [
        {
            id: 'ruling', icon: 'gavel', title: t('The basic ruling', 'الحكم في أصله', 'La règle de base'),
            blocks: [
                { p: t('Lost property is called luqata. If you pick up something of value, it becomes a trust (amana) in your hands: you must look after it and make a real effort to find its owner. Finding it does not make it yours.',
                    'المال الضائع يسمّى «اللُّقَطة». فإن التقطت شيئاً له قيمة صار أمانةً في يدك: تحفظه وتجتهد في البحث عن صاحبه. ووجدانه لا يجعله ملكاً لك.',
                    'Un bien perdu s’appelle luqata. Si vous ramassez un objet de valeur, il devient un dépôt (amana) entre vos mains : vous devez le garder et chercher sincèrement son propriétaire. Le trouver ne le rend pas vôtre.') },
                { hadith: { text: t('A man asked the Prophet ﷺ about lost property. He said: “Know its container and its tie, then announce it for a year. If its owner comes, give it to him.”',
                    'سأل رجلٌ النبيَّ ﷺ عن اللقطة فقال: «اعْرِفْ وِكَاءَهَا وَعِفَاصَهَا، ثُمَّ عَرِّفْهَا سَنَةً، فَإِنْ جَاءَ صَاحِبُهَا فَأَدِّهَا إِلَيْهِ».',
                    'Un homme interrogea le Prophète ﷺ sur l’objet trouvé. Il dit : « Retiens son contenant et son lien, puis annonce-le pendant un an. Si son propriétaire vient, rends-le-lui. »'),
                    ref: t('Bukhari 2372; Muslim 1722', 'البخاري ٢٣٧٢؛ مسلم ١٧٢٢', 'Boukhari 2372 ; Mouslim 1722') } }
            ]
        },
        {
            id: 'steps', icon: 'checklist', title: t('What to do', 'ماذا تفعل', 'Que faire'),
            blocks: [
                { steps: [
                    { title: t('Note the details', 'سجّل أوصافها', 'Notez les détails'), text: t('The amount, the wallet or bag, where and when you found it, and any mark that identifies it.', 'المبلغ، والمحفظة أو الكيس، ومكان العثور عليها ووقته، وكل علامة تميّزها.', 'Le montant, le portefeuille ou le sac, le lieu et l’heure, et tout signe distinctif.') },
                    { title: t('Keep it safe', 'احفظها', 'Gardez-le en sécurité'), text: t('As something belonging to someone else: do not spend it or use it.', 'كما تحفظ مال غيرك: لا تنفقها ولا تستعملها.', 'Comme le bien d’autrui : ne le dépensez pas, ne l’utilisez pas.') },
                    { title: t('Look for the owner', 'ابحث عن صاحبها', 'Cherchez le propriétaire'), text: t('Announce it where people will hear: the place where it was found, the lost-and-found office, the mosque door, local groups.', 'عرّفها حيث يسمع الناس: في مكان العثور عليها، ومكتب المفقودات، وعند أبواب المساجد، ومجموعات الحي.', 'Annoncez-le là où les gens l’entendront : sur place, au bureau des objets trouvés, à la porte de la mosquée, dans les groupes du quartier.') },
                    { title: t('Check whoever claims it', 'تحقق ممن يدّعيها', 'Vérifiez qui la réclame'), text: t('Ask them to describe what you did not make public: the amount, the colour, what is inside.', 'اسأله عن أوصاف لم تُعلنها: المبلغ واللون وما في داخلها.', 'Demandez-lui de décrire ce que vous n’avez pas rendu public : le montant, la couleur, le contenu.') }] },
                { tip: t('Do not publish every detail. Keep enough private so that the real owner can prove the item is theirs.', 'لا تُعلن كل الأوصاف، واحتفظ ببعضها ليُثبت بها صاحبها الحقيقي أنها له.', 'Ne publiez pas tous les détails : gardez-en assez pour que le vrai propriétaire puisse prouver que l’objet est à lui.') }
            ]
        },
        {
            id: 'year', icon: 'event_repeat', title: t('Announcing it for a year — and after', 'التعريف سنة، وما بعدها', 'L’annoncer un an — et après'),
            blocks: [
                { p: t('For property of value, the hadith sets a year of announcement. Today this means the usual ways of reaching an owner: the lost-and-found service of the place, the police where that is the custom, the management of the building, local channels.',
                    'للمال ذي القيمة جعل الحديث مدة التعريف سنة. ويكون اليوم بالطرق المعتادة للوصول إلى صاحبه: مكتب المفقودات في المكان، والشرطة حيث جرت العادة بذلك، وإدارة المبنى، ووسائل الحي.',
                    'Pour un bien de valeur, le hadith fixe une année d’annonce. Aujourd’hui, cela passe par les moyens habituels de joindre un propriétaire : objets trouvés, police là où c’est l’usage, gestion du lieu, réseaux locaux.') },
                { hadith: { text: t('Ubayy ibn Kaʿb found a purse of a hundred dinars. The Prophet ﷺ told him: “Announce it for a year.” … then: “Keep note of its container, its tie and its number; if its owner comes, give it back, otherwise make use of it.”',
                    'وجد أُبيّ بن كعب صُرّةً فيها مئة دينار، فقال له النبي ﷺ: «عرّفها حولاً»… ثم قال: «احفظ وعاءها وعددها ووكاءها، فإن جاء صاحبها وإلا فاستمتع بها».',
                    'Ubayy ibn Kaʿb trouva une bourse de cent dinars. Le Prophète ﷺ lui dit : « Annonce-la pendant un an. » … puis : « Retiens son contenant, son nombre et son lien ; si son propriétaire vient, rends-la, sinon profites-en. »'),
                    ref: t('Bukhari 2426', 'البخاري ٢٤٢٦', 'Boukhari 2426') } },
                { p: t('After a year of announcing with no owner, you may use it. But the duty does not disappear: if the owner comes later and describes it correctly, you return it or its value.',
                    'فإن مضت سنة ولم يأتِ صاحبها جاز لك أن تنتفع بها. لكن الحق لا يسقط: إن جاء صاحبها بعد ذلك ووصفها رددتها إليه أو رددت قيمتها.',
                    'Après un an d’annonce sans propriétaire, vous pouvez en faire usage. Mais l’obligation ne disparaît pas : si le propriétaire vient plus tard et la décrit, vous la rendez, ou sa valeur.') },
                { tip: t('Small things that people do not look for (a coin, a pen) may be used after a short search; scholars differ on the details. Where the law of your country sets a procedure for found property, following it fulfils the duty of announcing.',
                    'الشيء اليسير الذي لا تتبعه همّة الناس (قطعة نقود صغيرة، قلم) يُنتفع به بعد تعريف قصير، وللعلماء في تفصيله أقوال. وحيث وضع قانون البلد إجراءً للمفقودات، فاتباعه يحقق التعريف المطلوب.',
                    'Les petites choses que l’on ne recherche pas (une pièce, un stylo) peuvent être utilisées après une courte recherche ; les savants divergent sur les détails. Là où la loi de votre pays fixe une procédure pour les objets trouvés, la suivre remplit le devoir d’annonce.') }
            ]
        },
        {
            id: 'pickup', icon: 'pan_tool', title: t('Should you pick it up?', 'هل تلتقطها؟', 'Faut-il le ramasser ?'),
            blocks: [
                { p: t('Pick it up to protect it and return it — for instance when leaving it would mean it is lost or stolen. Do not take something because you hope to keep it: once you take it, it is a trust you will answer for.',
                    'التقطها لتحفظها وتردّها، كأن تخشى عليها الضياع أو السرقة إن تركتها. ولا تأخذها طمعاً في تملّكها، فإنك إذا أخذتها صارت أمانة تُسأل عنها.',
                    'Ramassez-le pour le protéger et le rendre — par exemple si le laisser revient à le perdre ou à le faire voler. Ne le prenez pas dans l’espoir de le garder : une fois pris, c’est un dépôt dont vous répondrez.') }
            ]
        },
        {
            id: 'animals', icon: 'pets', title: t('Lost animals', 'الضالّة من الحيوان', 'Les animaux égarés'),
            blocks: [
                { list: [
                    t('A lost sheep: the Prophet ﷺ allowed taking it — “it is for you, for your brother or for the wolf.”', 'الشاة الضالة: أذن النبي ﷺ في أخذها: «هي لك أو لأخيك أو للذئب».', 'Un mouton égaré : le Prophète ﷺ permit de le prendre — « il est pour toi, pour ton frère ou pour le loup ».'),
                    t('A lost camel: leave it — “it has its water and its feet; it drinks and eats from the trees until its owner finds it.”', 'البعير الضال: يُترك: «معها سقاؤها وحذاؤها، ترد الماء وتأكل الشجر حتى يلقاها ربها».', 'Un chameau égaré : laissez-le — « il a son eau et ses pieds ; il boit et mange des arbres jusqu’à ce que son maître le retrouve ».')] },
                { hadith: { text: t('The hadith of Zayd ibn Khalid on the lost sheep and camel.', 'حديث زيد بن خالد في ضالة الغنم والإبل.', 'Le hadith de Zayd ibn Khalid sur le mouton et le chameau égarés.'), ref: t('Bukhari 91; Muslim 1722', 'البخاري ٩١؛ مسلم ١٧٢٢', 'Boukhari 91 ; Mouslim 1722') } },
                { p: t('The lesson: what can look after itself is left for its owner; what would be lost is taken to be kept and returned.', 'والمعنى: ما يستطيع أن يحفظ نفسه يُترك لصاحبه، وما يُخشى ضياعه يؤخذ ليُحفظ ويُردّ.', 'La leçon : ce qui peut se garder seul est laissé à son maître ; ce qui serait perdu est pris pour être gardé et rendu.') }
            ]
        },
        {
            id: 'mecca', icon: 'mosque', title: t('Lost property in Mecca', 'لقطة الحرم', 'Les objets trouvés à La Mecque'),
            blocks: [
                { p: t('The sacred precinct of Mecca has its own ruling: what is lost there may only be picked up by someone who will announce it — never to keep.', 'لِلُقَطة الحرم حكم خاص: لا يلتقطها إلا من يُعرّفها، ولا تُتملّك أبداً.', 'L’enceinte sacrée de La Mecque a sa règle propre : ce qui y est perdu ne peut être ramassé que par celui qui l’annoncera — jamais pour le garder.') },
                { hadith: { text: t('“…and what is dropped there is not picked up except by one who will announce it.”', '«…وَلاَ تُلْتَقَطُ لُقَطَتُهَا إِلاَّ لِمُعَرِّفٍ»', '« …et ce qui y tombe n’est ramassé que par celui qui l’annoncera. »'), ref: t('Bukhari 1587', 'البخاري ١٥٨٧', 'Boukhari 1587') } }
            ]
        },
        {
            id: 'example', icon: 'account_balance_wallet', title: t('An example: a wallet with cash', 'مثال: محفظة فيها نقود', 'Un exemple : un portefeuille avec de l’argent'),
            blocks: [
                { steps: [
                    { title: t('Write down where and when you found it.', 'اكتب أين ومتى وجدتها.', 'Notez où et quand vous l’avez trouvé.') },
                    { title: t('Note its look, the amount and any card or paper inside — an ID card often gives the owner at once.', 'سجّل شكلها والمبلغ وما فيها من بطاقات أو أوراق، فبطاقة الهوية كثيراً ما تدل على صاحبها مباشرة.', 'Notez son aspect, le montant et les cartes ou papiers — une carte d’identité donne souvent le propriétaire tout de suite.') },
                    { title: t('Hand it to a trustworthy lost-and-found service, or contact the owner yourself.', 'سلّمها لجهة أمينة للمفقودات، أو تواصل مع صاحبها بنفسك.', 'Confiez-le à un service d’objets trouvés fiable, ou contactez vous-même le propriétaire.') },
                    { title: t('If someone claims it, ask for the details you kept private.', 'إن ادّعاها أحد فاسأله عن الأوصاف التي لم تُعلنها.', 'Si quelqu’un le réclame, demandez les détails que vous avez gardés pour vous.') },
                    { title: t('If you keep it yourself, treat it as a trust and follow the ruling above.', 'إن بقيت عندك فعاملها معاملة الأمانة واتبع الحكم السابق.', 'Si vous le gardez, traitez-le comme un dépôt et suivez la règle ci-dessus.') }] },
                { tip: t('Finding money does not make it yours. The aim is to protect your brother’s property and to return it sincerely.', 'وجدان المال لا يجعله لك؛ الغاية أن تحفظ مال أخيك وتجتهد في ردّه.', 'Trouver de l’argent ne le rend pas vôtre. Le but est de protéger le bien de votre frère et de le rendre sincèrement.'), icon: 'favorite' }
            ]
        }
    ]
};

makeGuideApp('lostfound', DOC, { ar: 'اللقطة', en: 'Lost property', fr: 'Objets trouvés' }, { saveProgress });
