import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// A woman working: the principle, examples from the women of the Sunnah, the conditions, her money, and
// balancing home and work. Hadith numbers checked in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Islam does not forbid a woman to work, and the women around the Prophet ﷺ traded, farmed, nursed and taught. It asks that the work be lawful, that her dignity and religion be kept, and that her home not be lost.',
        'لم يمنع الإسلام المرأة من العمل، وقد تاجرت نساء حول النبي ﷺ وزرعن ومرّضن وعلّمن. والمطلوب أن يكون العمل مباحًا، وأن تُصان كرامتها ودينها، وألا يضيع بيتها.',
        'L’islam n’interdit pas à la femme de travailler, et les femmes autour du Prophète ﷺ commerçaient, cultivaient, soignaient et enseignaient. Il demande que le travail soit licite, que sa dignité et sa religion soient préservées, et que son foyer ne soit pas perdu.'),
    sections: [
        {
            id: 'principle', icon: 'balance', title: t('The principle', 'الأصل', 'Le principe'),
            blocks: [
                { verse: [4, 32, 32] },
                { p: t('Providing for the family is the husband’s duty, not hers (4:34). So her work is a choice, not a burden placed on her, and what she earns is her own.', 'النفقة على الأسرة واجب الزوج لا الزوجة (النساء ٣٤). فعملها اختيار لا عبء يُلقى عليها، وما تكسبه ملكها.', 'Entretenir la famille est le devoir du mari, pas le sien (4:34). Son travail est donc un choix, non un fardeau qu’on lui impose, et ce qu’elle gagne lui appartient.') }
            ]
        },
        {
            id: 'examples', icon: 'history_edu', title: t('Women of the Sunnah', 'نساء من السنة', 'Des femmes de la Sunna'),
            blocks: [
                { list: [
                    t('Khadija, a successful merchant, employed the Prophet ﷺ before marrying him.', 'خديجة تاجرة ناجحة، استأجرت النبي ﷺ قبل زواجه منها.', 'Khadija, commerçante prospère, employa le Prophète ﷺ avant de l’épouser.'),
                    t('Asmaʾ bint Abi Bakr carried date-stones on her head from az-Zubayr’s land, far from the house (Bukhari 5224).', 'أسماء بنت أبي بكر كانت تنقل النوى على رأسها من أرض الزبير البعيدة (البخاري ٥٢٢٤).', 'Asmaʾ bint Abi Bakr portait des noyaux de dattes sur sa tête depuis la terre lointaine d’az-Zoubayr (Boukhari 5224).'),
                    t('Zaynab, the wife of Ibn Masʿud, spent from her own work on her husband and orphans; the Prophet ﷺ said she had two rewards (Bukhari 1466).', 'زينب امرأة ابن مسعود كانت تنفق من عملها على زوجها وأيتام في حجرها، فقال ﷺ: لها أجران (البخاري ١٤٦٦).', 'Zaynab, la femme d’Ibn Masʿoud, dépensait de son travail pour son mari et des orphelins ; le Prophète ﷺ dit qu’elle avait deux récompenses (Boukhari 1466).'),
                    t('Rufayda al-Aslamiyya tended the wounded in a tent by the mosque.', 'رفيدة الأسلمية كانت تداوي الجرحى في خيمة عند المسجد.', 'Roufayda al-Aslamiyya soignait les blessés dans une tente près de la mosquée.')
                ] },
                H('Jabir’s aunt, divorced and in her ʿidda, was told off for going out to cut her palms. The Prophet ﷺ said: “Yes, go and cut your palms, for perhaps you will give charity or do good.”', 'طُلّقت خالة جابر فأرادت أن تجدّ نخلها، فزجرها رجل، فقال النبي ﷺ: «بَلَى فَجُدِّي نَخْلَكِ، فَإِنَّكِ عَسَى أَنْ تَصَدَّقِي أَوْ تَفْعَلِي مَعْرُوفًا».', 'La tante de Jabir, divorcée et en ʿidda, fut réprimandée pour être sortie couper ses palmiers. Le Prophète ﷺ dit : « Si, va couper tes palmiers, peut-être donneras-tu une aumône ou feras-tu une bonne action. »', t('Muslim 1483', 'مسلم ١٤٨٣', 'Mouslim 1483'))
            ]
        },
        {
            id: 'conditions', icon: 'checklist', title: t('The conditions', 'الضوابط', 'Les conditions'),
            blocks: [
                { list: [
                    t('The work itself is halal.', 'أن يكون العمل نفسه حلالًا.', 'Que le travail lui-même soit licite.'),
                    t('Her hijab and modesty are kept, with no being alone with a non-mahram man.', 'أن تحافظ على حجابها وحيائها، ولا خلوة بأجنبي.', 'Que son hijab et sa pudeur soient préservés, sans tête-à-tête avec un homme non-mahram.'),
                    t('It does not cost her the obligatory prayers.', 'ألا يضيّع عليها الفرائض.', 'Qu’il ne lui fasse pas perdre les prières obligatoires.'),
                    t('With the husband’s agreement where it touches his rights, and a fair understanding about it — ideally agreed before marriage.', 'برضا الزوج فيما يمسّ حقه، وتفاهم عادل حوله، والأحسن أن يُتّفق عليه قبل الزواج.', 'Avec l’accord du mari là où cela touche ses droits, et une entente juste — idéalement convenue avant le mariage.'),
                    t('Safe travel and commuting.', 'أمن الطريق والسفر.', 'Des trajets et déplacements sûrs.')
                ] }
            ]
        },
        {
            id: 'money', icon: 'account_balance_wallet', title: t('Her money', 'مالها', 'Son argent'),
            blocks: [
                { list: [
                    t('Her salary is hers; she is not obliged to spend it on the household, though giving is great charity (“two rewards”).', 'راتبها ملكها، ولا يلزمها الإنفاق منه على البيت، وإن أعطت فصدقة عظيمة «لها أجران».', 'Son salaire lui appartient ; elle n’est pas obligée de le dépenser pour le foyer, mais donner est une grande aumône (« deux récompenses »).'),
                    t('If her work reduces his rights (time, housework), a fair agreement on sharing costs is reasonable.', 'وإن أنقص عملها من حقه (الوقت وشؤون البيت) فالاتفاق العادل على المشاركة في النفقة معقول.', 'Si son travail réduit ses droits (temps, tâches), un accord équitable sur le partage des frais est raisonnable.'),
                    t('Zakat is due on her savings when they reach the nisab.', 'وتجب الزكاة في مدخراتها إذا بلغت النصاب.', 'La zakat est due sur son épargne quand elle atteint le nisab.')
                ] }
            ]
        },
        {
            id: 'balance', icon: 'house', title: t('Home and work', 'البيت والعمل', 'Le foyer et le travail'),
            blocks: [
                { list: [
                    t('The children’s early years need her most; many choose part-time or home work then.', 'سنوات الأطفال الأولى أحوج ما تكون إليها، وكثيرات يخترن عملًا جزئيًّا أو من البيت حينها.', 'Les premières années des enfants ont le plus besoin d’elle ; beaucoup choisissent alors le temps partiel ou le travail à domicile.'),
                    t('The husband helps at home, as the Prophet ﷺ did (Bukhari 676).', 'ويعين الزوج في البيت كما كان النبي ﷺ يفعل (البخاري ٦٧٦).', 'Le mari aide à la maison, comme le faisait le Prophète ﷺ (Boukhari 676).'),
                    t('Fields where women are needed — medicine for women, teaching girls — carry a special reward.', 'والمجالات التي تحتاج إلى النساء — كطب النساء وتعليم البنات — فيها أجر خاص.', 'Les domaines où l’on a besoin de femmes — la médecine des femmes, l’enseignement des filles — portent une récompense particulière.')
                ] },
                { links: [
                    { href: '/huquq-az-zawjayn/', icon: 'join_full', label: t('Rights of the spouses', 'حقوق الزوجين', 'Les droits des époux') },
                    { href: '/al-hijab/', icon: 'checkroom', label: t('Wearing the hijab', 'الحجاب', 'Porter le hijab') },
                    { href: '/al-muslim-fil-amal/', icon: 'work', label: t('The Muslim at work', 'المسلم في العمل', 'Le musulman au travail') }
                ] }
            ]
        }
    ]
};

makeGuideApp('amalmara', DOC, { ar: 'عمل المرأة', en: 'A woman working', fr: 'Le travail de la femme' }, { saveProgress });
