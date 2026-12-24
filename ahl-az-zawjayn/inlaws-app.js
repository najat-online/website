import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// In-laws: kindness to the spouse's parents, the mother and the wife, the home of one's own, the brother-in-law
// (“al-hamw is death”), and solving conflicts. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Marriage joins two families. Your spouse’s parents are not your parents by law, but honouring them honours your spouse, and many homes are calm or troubled because of them.',
        'الزواج يصل بين عائلتين. ووالدا الزوج أو الزوجة ليسا والديك شرعًا، لكن إكرامهما إكرام لزوجك، وكم من بيت هدأ أو اضطرب بسببهم.',
        'Le mariage unit deux familles. Les parents de ton conjoint ne sont pas tes parents selon la loi, mais les honorer, c’est honorer ton conjoint, et bien des foyers sont paisibles ou troublés à cause d’eux.'),
    sections: [
        {
            id: 'kindness', icon: 'diversity_3', title: t('Kindness on both sides', 'الإحسان من الطرفين', 'La bonté des deux côtés'),
            blocks: [
                { verse: [25, 54, 54] },
                { p: t('Allah made in-law ties (ṣihr) a blessing alongside lineage. Treat your spouse’s parents as you would want your own treated, and your son- or daughter-in-law as you would want your child treated.', 'جعل الله الصهر نعمة مع النسب. فعامل والدي زوجك كما تحب أن يُعامَل والداك، وعامل زوجة ابنك أو زوج ابنتك كما تحب أن يُعامَل ولدك.', 'Allah a fait des liens par alliance (sihr) un bienfait aux côtés de la filiation. Traite les parents de ton conjoint comme tu voudrais qu’on traite les tiens, et ta belle-fille ou ton gendre comme tu voudrais qu’on traite ton enfant.') },
                { list: [
                    t('Visit, call, give gifts, and speak well of them to your spouse.', 'زُرهم واتصل بهم وأهدِ إليهم، واذكرهم بخير عند زوجك.', 'Rends visite, appelle, offre des cadeaux, et parle bien d’eux à ton conjoint.'),
                    t('Never insult your spouse’s family, even in a quarrel.', 'لا تسبّ أهل زوجك أبدًا ولو في الخلاف.', 'N’insulte jamais la famille de ton conjoint, même pendant une dispute.'),
                    t('Help your spouse to be good to his or her parents: it is their duty, and you share the reward.', 'أعِن زوجك على برّ والديه، فهو واجب عليه، ولك أجر الإعانة.', 'Aide ton conjoint à être bon envers ses parents : c’est son devoir, et tu partages la récompense.')
                ] }
            ]
        },
        {
            id: 'mother', icon: 'elderly', title: t('His mother and his wife', 'أمه وزوجته', 'Sa mère et sa femme'),
            blocks: [
                H('A man asked: “Who most deserves my good company?” He said: “Your mother.” — “Then who?” — “Your mother.” — “Then who?” — “Your mother.” — “Then who?” — “Your father.”', 'قال رجل: من أحق الناس بحسن صحابتي؟ قال: «أُمُّكَ». قال: ثم من؟ قال: «أُمُّكَ». قال: ثم من؟ قال: «أُمُّكَ». قال: ثم من؟ قال: «أَبُوكَ».', 'Un homme demanda : « Qui mérite le plus ma bonne compagnie ? » Il dit : « Ta mère. » — « Puis qui ? » — « Ta mère. » — « Puis qui ? » — « Ta mère. » — « Puis qui ? » — « Ton père. »', t('Bukhari 5971 (Abu Hurayra)', 'البخاري ٥٩٧١ (أبو هريرة)', 'Boukhari 5971 (Abou Hourayra)')),
                { list: [
                    t('The husband: his mother has the right of kindness, his wife the right of fairness. Do not wrong one to please the other, and do not carry words between them.', 'للزوج: لأمه حق البر، ولزوجته حق العدل. فلا تظلم إحداهما لترضي الأخرى، ولا تنقل الكلام بينهما.', 'Le mari : sa mère a droit à la bonté, sa femme à l’équité. Ne lèse pas l’une pour plaire à l’autre, et ne rapporte pas les paroles entre elles.'),
                    t('The wife: serving his parents is not an obligation on her for most scholars, but it is a great kindness that wins his heart and their duʿa.', 'للزوجة: خدمة والديه ليست واجبة عليها عند أكثر العلماء، لكنها إحسان عظيم يكسب قلبه ودعاءهما.', 'L’épouse : servir ses parents n’est pas une obligation pour elle selon la plupart des savants, mais c’est une grande bonté qui gagne son cœur et leurs invocations.'),
                    t('The mother-in-law: she was a daughter-in-law once. Advise gently, do not command in another woman’s home.', 'للحماة: كانت كنّة يومًا. فانصحي برفق، ولا تأمري في بيت امرأة أخرى.', 'La belle-mère : elle a été belle-fille un jour. Conseille avec douceur, ne commande pas dans le foyer d’une autre femme.')
                ] }
            ]
        },
        {
            id: 'home', icon: 'house', title: t('A home of her own', 'المسكن المستقل', 'Un logement à soi'),
            blocks: [
                { p: t('The wife has the right to housing where she has her privacy, even a room with its own door, according to the husband’s means (see 65:6). Living with his family is fine when she agrees and her privacy is kept.', 'للزوجة حق في مسكن تأمن فيه على خصوصيتها ولو غرفة بمرافقها بحسب سعة الزوج (انظر الطلاق ٦). والسكن مع أهله جائز إن رضيت وحُفظت خصوصيتها.', 'L’épouse a droit à un logement où elle garde son intimité, même une pièce avec sa propre porte, selon les moyens du mari (voir 65:6). Vivre avec sa famille à lui est possible si elle l’accepte et que son intimité est préservée.') }
            ]
        },
        {
            id: 'hamw', icon: 'do_not_disturb_on', title: t('“The in-law is death”', '«الحمو الموت»', '« Le beau-frère, c’est la mort »'),
            blocks: [
                H('“Beware of entering upon women.” A man asked: “What about al-hamw (the husband’s male relatives)?” He said: “Al-hamw is death.”', '«إِيَّاكُمْ وَالدُّخُولَ عَلَى النِّسَاءِ». فقال رجل: أفرأيت الحمو؟ قال: «الْحَمْوُ الْمَوْتُ».', '« Gardez-vous d’entrer chez les femmes. » Un homme demanda : « Et le hamw (les proches masculins du mari) ? » Il dit : « Le hamw, c’est la mort. »', t('Bukhari 5232 (ʿUqba ibn ʿAmir)', 'البخاري ٥٢٣٢ (عقبة بن عامر)', 'Boukhari 5232 (ʿOuqba ibn ʿAmir)')),
                { p: t('Brothers-in-law and cousins are not mahrams: no being alone together, and the hijab before them — with respect and good relations, not coldness.', 'إخوة الزوج وأبناء العم ليسوا محارم: فلا خلوة، والحجاب أمامهم، مع الاحترام وحسن العلاقة لا الجفاء.', 'Les beaux-frères et les cousins ne sont pas des mahrams : pas de tête-à-tête, et le hijab devant eux — avec respect et bonnes relations, non froideur.') },
                { links: [{ href: '/al-hijab/', icon: 'checkroom', label: t('Wearing the hijab', 'الحجاب', 'Porter le hijab') }] }
            ]
        },
        {
            id: 'conflict', icon: 'handshake', title: t('When there is conflict', 'عند الخلاف', 'En cas de conflit'),
            blocks: [
                { list: [
                    t('Keep problems between the two of you; do not bring each family into every argument.', 'اجعلا المشاكل بينكما، ولا تُدخلا العائلتين في كل خلاف.', 'Gardez les problèmes entre vous deux ; n’impliquez pas chaque famille dans chaque dispute.'),
                    t('If it grows, one wise arbiter from each family (4:35).', 'فإن كبر فحكم من أهله وحكم من أهلها (النساء ٣٥).', 'Si cela grandit, un arbitre sage de chaque famille (4:35).'),
                    t('Patience with an elderly parent’s temper is part of birr, but harm is not to be accepted.', 'الصبر على طبع الوالد الكبير من البر، لكن الضرر لا يُقبل.', 'La patience face au caractère d’un parent âgé fait partie de la bonté, mais le tort n’est pas à accepter.')
                ] },
                { links: [
                    { href: '/huquq-az-zawjayn/', icon: 'join_full', label: t('Rights of the spouses', 'حقوق الزوجين', 'Les droits des époux') },
                    { href: '/birr-al-walidayn/', icon: 'favorite', label: t('Kindness to parents', 'بر الوالدين', 'La bonté envers les parents') },
                    { href: '/silat-ar-rahim/', icon: 'link', label: t('Family ties', 'صلة الرحم', 'Les liens de parenté') }
                ] }
            ]
        }
    ]
};

makeGuideApp('inlaws', DOC, { ar: 'الأصهار وأهل الزوجين', en: 'In-laws', fr: 'La belle-famille' }, { saveProgress });
