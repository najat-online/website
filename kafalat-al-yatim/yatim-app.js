import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Orphans and kafala: who the orphan is, the reward of the sponsor, the orphan's rights and wealth, kafala and
// adoption (33:4–5), and ways to sponsor. Hadith numbers checked in /api/hadith; Muslim is cited by its usual
// (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The Prophet ﷺ was himself an orphan, and Allah reminded him of it (93:6). Caring for an orphan is one of the surest roads to his company in Paradise.',
        'كان النبي ﷺ يتيمًا، وذكّره الله بذلك (الضحى ٦). وكفالة اليتيم من أقرب الطرق إلى صحبته في الجنة.',
        'Le Prophète ﷺ était lui-même orphelin, et Allah le lui rappela (93:6). Prendre en charge un orphelin est l’un des chemins les plus sûrs vers sa compagnie au Paradis.'),
    sections: [
        {
            id: 'reward', icon: 'favorite', title: t('The reward', 'الأجر', 'La récompense'),
            blocks: [
                H('“I and the one who looks after an orphan will be in Paradise like this,” and he pointed with his index and middle fingers, slightly apart.', '«أَنَا وَكَافِلُ الْيَتِيمِ فِي الْجَنَّةِ هَكَذَا» وأشار بالسبابة والوسطى، وفرّج بينهما شيئًا.', '« Moi et celui qui prend en charge un orphelin serons au Paradis comme ceci », et il montra l’index et le majeur, un peu écartés.',
                    t('Bukhari 5304 (Sahl ibn Saʿd)', 'البخاري ٥٣٠٤ (سهل بن سعد)', 'Boukhari 5304 (Sahl ibn Saʿd)')),
                H('“The one who looks after an orphan, whether a relative or not, he and I will be like these two in Paradise.”', '«كَافِلُ الْيَتِيمِ لَهُ أَوْ لِغَيْرِهِ أَنَا وَهُوَ كَهَاتَيْنِ فِي الْجَنَّةِ».', '« Celui qui prend en charge un orphelin, de sa famille ou non, lui et moi serons comme ces deux-là au Paradis. »',
                    t('Muslim 2983 (Abu Hurayra)', 'مسلم ٢٩٨٣ (أبو هريرة)', 'Mouslim 2983 (Abou Hourayra)')),
                { verse: [76, 8, 9] },
                { verse: [93, 6, 9] }
            ]
        },
        {
            id: 'who', icon: 'person', title: t('Who is an orphan', 'من اليتيم', 'Qui est orphelin'),
            blocks: [
                { list: [
                    t('In the Shariʿa, a child whose father has died, until puberty. A child who has lost the mother is also in need of care and kindness, and many charities include them.', 'في الشرع: من مات أبوه وهو دون البلوغ. ومن فقد أمه محتاج أيضًا إلى الرعاية والرحمة، وكثير من الجمعيات تكفله.', 'En droit musulman : l’enfant dont le père est mort, jusqu’à la puberté. L’enfant qui a perdu sa mère a aussi besoin de soin et de douceur, et beaucoup d’associations l’incluent.'),
                    t('A child of unknown parents (laqit) or without family is cared for in the same spirit, and more so.', 'واللقيط ومن لا أهل له يُكفل بالروح نفسها، بل أشدّ.', 'L’enfant de parents inconnus (laqit) ou sans famille est pris en charge dans le même esprit, et plus encore.')
                ] },
                { links: [{ href: '/al-luqata/', icon: 'search', label: t('Lost property and the foundling', 'اللقطة واللقيط', 'Objets trouvés et enfant trouvé') }] }
            ]
        },
        {
            id: 'rights', icon: 'balance', title: t('The orphan’s rights', 'حقوق اليتيم', 'Les droits de l’orphelin'),
            blocks: [
                { verse: [107, 1, 2] },
                { verse: [4, 10] },
                H('“Avoid the seven destroying sins…” and among them: “consuming the wealth of an orphan.”', '«اجْتَنِبُوا السَّبْعَ الْمُوبِقَاتِ…» وذكر منها: «وَأَكْلُ مَالِ الْيَتِيمِ».', '« Évitez les sept péchés destructeurs… » et parmi eux : « dévorer les biens de l’orphelin. »',
                    t('Bukhari 2766 (Abu Hurayra)', 'البخاري ٢٧٦٦ (أبو هريرة)', 'Boukhari 2766 (Abou Hourayra)')),
                { list: [
                    t('His wealth is kept and grown for him, and handed over when he is mature and sensible (4:6).', 'يُحفظ ماله ويُنمّى له، ويُدفع إليه إذا بلغ ورُشد (النساء ٦).', 'Ses biens sont gardés et fructifiés pour lui, et lui sont remis quand il est mûr et raisonnable (4:6).'),
                    t('A poor guardian may take what is reasonable for his work; a rich one should refrain (4:6).', 'وللوليّ الفقير أن يأكل بالمعروف مقابل قيامه عليه، والغني يستعفف (النساء ٦).', 'Le tuteur pauvre peut prendre ce qui est raisonnable pour sa peine ; le riche doit s’abstenir (4:6).'),
                    t('Mixing his food and affairs with the family’s is allowed if it is for his good (2:220).', 'وتجوز مخالطته في الطعام والشؤون إن كانت لمصلحته (البقرة ٢٢٠).', 'Mêler sa nourriture et ses affaires à celles de la famille est permis si c’est pour son bien (2:220).'),
                    t('Never harshness: “As for the orphan, do not oppress him” (93:9). Gentleness, a hand on the head, a place at the table.', 'ولا قسوة: ﴿فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ﴾ (الضحى ٩). بل رفق، ومسح على الرأس، ومكان على المائدة.', 'Jamais de dureté : « Quant à l’orphelin, ne l’opprime pas » (93:9). Douceur, une main sur la tête, une place à table.')
                ] }
            ]
        },
        {
            id: 'kafala', icon: 'family_restroom', title: t('Kafala, not adoption', 'الكفالة لا التبنّي', 'La kafala, non l’adoption'),
            blocks: [
                { verse: [33, 4, 5] },
                { p: t('Islam abolished adoption that gives a child a new name and lineage, but kept everything good in it. The child raised by a family keeps his own name and lineage, inherits from his own relatives, and may receive up to a third of the estate by will from those who raised him.',
                    'أبطل الإسلام التبنّي الذي يعطي الولد اسمًا ونسبًا جديدين، وأبقى كل ما فيه من خير. فالمكفول يبقى على اسمه ونسبه، ويرث من أقاربه، ويجوز أن يُوصى له بما دون الثلث ممن ربّاه.',
                    'L’islam a aboli l’adoption qui donne à l’enfant un nouveau nom et une nouvelle filiation, mais en a gardé tout le bien. L’enfant élevé par une famille garde son nom et sa filiation, hérite de ses propres parents, et peut recevoir jusqu’au tiers par testament de ceux qui l’ont élevé.') },
                { list: [
                    t('If he was nursed by the wife (or her sister or daughter) five times within his first two years, he becomes her milk child and is mahram in the home.', 'إن أرضعته الزوجة (أو أختها أو ابنتها) خمس رضعات في حوليه الأولين صار ابنها من الرضاعة ومحرمًا في البيت.', 'S’il a été allaité cinq fois par l’épouse (ou sa sœur ou sa fille) dans ses deux premières années, il devient son enfant de lait et mahram dans la maison.'),
                    t('Otherwise, at puberty the rules of modesty with non-mahram apply; plan for it gently from early on.', 'وإلا فعند البلوغ تجري أحكام الحجاب مع غير المحارم، فيُستعد لذلك برفق من الصغر.', 'Sinon, à la puberté, les règles de pudeur envers les non-mahram s’appliquent ; préparez-le doucement dès tôt.'),
                    t('Tell the child the truth about his origins, kindly and at the right age.', 'وأخبر الولد بحقيقة أصله برفق وفي السن المناسبة.', 'Dites à l’enfant la vérité sur ses origines, avec douceur et au bon âge.')
                ] },
                { links: [{ href: '/ar-radaa/', icon: 'child_care', label: t('Nursing and milk kinship', 'الرضاعة', 'L’allaitement') }] }
            ]
        },
        {
            id: 'ways', icon: 'volunteer_activism', title: t('Ways to sponsor', 'طرق الكفالة', 'Comment parrainer'),
            blocks: [
                { steps: [
                    { title: t('In your home', 'في بيتك', 'Chez vous'), text: t('Raising an orphan as one of your children: the fullest kafala.', 'أن تربّيه كأحد أولادك: أتمّ الكفالة.', 'L’élever comme l’un de vos enfants : la kafala la plus complète.') },
                    { title: t('In your family', 'في أسرتك', 'Dans votre famille'), text: t('A nephew, a niece or a grandchild who lost a father: the relatives come first, and the reward is double, for the kinship and the charity.', 'ابن أخ أو ابن أخت أو حفيد فقد أباه: الأقارب أولى، والأجر مضاعف للصلة والصدقة.', 'Un neveu, une nièce ou un petit-enfant qui a perdu son père : la famille d’abord, et la récompense est double, pour le lien et l’aumône.') },
                    { title: t('A monthly sponsorship', 'كفالة شهرية', 'Un parrainage mensuel'), text: t('Through a trustworthy charity: ask for reports, keep it regular, and choose one that preserves the child’s name and faith.', 'عبر جمعية موثوقة: اطلب التقارير، وداوم عليها، واختر من تحفظ اسم الطفل ودينه.', 'Par une association fiable : demandez des nouvelles, restez régulier, et choisissez-en une qui préserve le nom et la foi de l’enfant.') },
                    { title: t('Time and care', 'الوقت والرعاية', 'Du temps et du soin'), text: t('Teaching, a visit, taking him to the mosque, a gift at the ʿId: care is not only money.', 'تعليمه، وزيارته، وأخذه إلى المسجد، وهدية في العيد: الكفالة ليست مالًا فقط.', 'L’enseigner, une visite, l’emmener à la mosquée, un cadeau à l’Aïd : la prise en charge n’est pas que de l’argent.') }
                ] },
                { tip: t('Zakat may go to a poor orphan; a rich orphan is not given zakat for being an orphan.', 'تجوز الزكاة لليتيم الفقير، ولا تُعطى لليتيم الغني لأجل يتمه.', 'La zakat peut aller à un orphelin pauvre ; un orphelin riche n’en reçoit pas du fait d’être orphelin.') },
                { links: [
                    { href: '/az-zakat/', icon: 'payments', label: t('Zakat', 'الزكاة', 'La zakat') },
                    { href: '/as-sadaqa/', icon: 'volunteer_activism', label: t('Charity', 'الصدقة', 'L’aumône') },
                    { href: '/tarbiyat-al-abna/', icon: 'family_restroom', label: t('Raising children', 'تربية الأبناء', 'Élever ses enfants') }] }
            ]
        }
    ]
};

makeGuideApp('yatim', DOC, { ar: 'كفالة اليتيم', en: 'Orphans and kafala', fr: 'Les orphelins et la kafala' }, { saveProgress });
