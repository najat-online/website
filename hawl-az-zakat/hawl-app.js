import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './zakat-hawl.js';

// The zakat year (حول الزكاة): the user's own year (<zakat-hawl>, on this device), then what the hawl is, what it
// applies to and what it does not, and the case of new income. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Zakat on money, gold, silver and trade goods is due once a full Hijri year has passed with the wealth at the nisab. Give the day it began, and the site keeps the count.',
        'تجب زكاة النقود والذهب والفضة وعروض التجارة إذا حال عليها حول هجري كامل وهي بالغة النصاب. أعطِ اليوم الذي بدأ فيه، ويحفظ الموقع العدّ.',
        'La zakat sur l’argent, l’or, l’argent métal et les marchandises est due quand une année hégirienne complète s’est écoulée avec les biens au nisab. Donne le jour où elle a commencé, et le site tient le compte.'),
    sections: [
        {
            id: 'year', icon: 'event_repeat', title: t('My zakat year', 'حول زكاتي', 'Mon année de zakat'),
            blocks: [{ html: html`<zakat-hawl></zakat-hawl>` }]
        },
        {
            id: 'what', icon: 'menu_book', title: t('What the hawl is', 'ما الحول؟', 'Qu’est-ce que le hawl ?'),
            blocks: [
                H('“There is no zakat on wealth until a year has passed over it.”',
                    '«لَا زَكَاةَ فِي مَالٍ حَتَّى يَحُولَ عَلَيْهِ الْحَوْلُ».',
                    '« Pas de zakat sur un bien avant qu’une année ne se soit écoulée sur lui. »',
                    t('Ibn Majah 1792; also Abu Dawud 1573 and al-Tirmidhi 631', 'ابن ماجه ١٧٩٢، وأبو داود ١٥٧٣، والترمذي ٦٣١', 'Ibn Majah 1792 ; aussi Abou Dawoud 1573 et at-Tirmidhi 631')),
                { list: [
                    t('The year is counted in Hijri months, from the day the wealth first reached the nisab.', 'يُحسب الحول بالأشهر الهجرية، من اليوم الذي بلغ فيه المال النصاب أول مرة.', 'L’année se compte en mois hégiriens, à partir du jour où les biens ont atteint le nisab pour la première fois.'),
                    t('On the due day you count what you own then, not what you owned at the start: what was spent during the year is not counted.', 'يوم الوجوب تحسب ما تملكه حينها، لا ما ملكته في أول الحول: ما أنفقته أثناء الحول لا يُحسب.', 'Le jour dû, tu comptes ce que tu possèdes alors, pas ce que tu avais au début : ce qui a été dépensé pendant l’année ne compte pas.'),
                    t('If the wealth fell below the nisab during the year, most scholars say the year is cut and starts again when it reaches the nisab again; the Hanafis look only at the start and the end of the year.', 'إن نقص المال عن النصاب أثناء الحول انقطع الحول عند أكثر العلماء، ويبدأ من جديد إذا بلغ النصاب مرة أخرى؛ والحنفية ينظرون إلى أول الحول وآخره فقط.', 'Si les biens sont passés sous le nisab pendant l’année, la plupart des savants disent que l’année est rompue et recommence quand ils atteignent de nouveau le nisab ; les hanafites ne regardent que le début et la fin de l’année.'),
                    t('Paying before the due day is allowed when there is a reason, by the majority; paying late without a reason is a sin.', 'يجوز تعجيل الزكاة قبل وقتها لحاجة عند الجمهور، ولا يجوز تأخيرها بلا عذر.', 'Payer avant le jour dû est permis pour une raison, selon la majorité ; retarder sans excuse est un péché.')
                ] }
            ]
        },
        {
            id: 'which', icon: 'category', title: t('With a year, and without', 'ما يُشترط له الحول وما لا يُشترط', 'Avec ou sans année'),
            blocks: [
                { cards: [
                    { icon: 'payments', title: t('Money, gold and silver', 'النقود والذهب والفضة', 'L’argent, l’or et l’argent métal'), text: t('A full year at the nisab, then 2.5%.', 'حول كامل وهي بالغة النصاب، ثم ربع العشر (٢٫٥٪).', 'Une année complète au nisab, puis 2,5 %.') },
                    { icon: 'storefront', title: t('Trade goods', 'عروض التجارة', 'Les marchandises'), text: t('Valued on the due day at their selling price; the profit follows the year of the capital.', 'تُقوَّم يوم الوجوب بسعر بيعها، والربح تابع لحول رأس المال.', 'Estimées le jour dû à leur prix de vente ; le bénéfice suit l’année du capital.') },
                    { icon: 'grass', title: t('Crops and fruit', 'الزروع والثمار', 'Les récoltes et les fruits'), text: t('No year: on the day of harvest, «وَآتُوا حَقَّهُ يَوْمَ حَصَادِهِ» (6:141).', 'لا حول لها: يوم الحصاد، «وَآتُوا حَقَّهُ يَوْمَ حَصَادِهِ» (الأنعام: ١٤١).', 'Pas d’année : le jour de la récolte, «وَآتُوا حَقَّهُ يَوْمَ حَصَادِهِ» (6:141).') },
                    { icon: 'rice_bowl', title: t('Zakat al-Fitr', 'زكاة الفطر', 'La zakat al-Fitr'), text: t('Not tied to wealth or a year: due on every Muslim at the end of Ramadan.', 'لا تتعلق بالمال ولا بالحول: تجب على كل مسلم آخر رمضان.', 'Ni liée aux biens ni à une année : due par chaque musulman à la fin du Ramadan.'), go: [{ href: '/zakat-al-fitr/', label: t('Zakat al-Fitr', 'زكاة الفطر', 'La zakat al-Fitr') }] }
                ] }
            ]
        },
        {
            id: 'income', icon: 'work', title: t('A salary and new income', 'الراتب والمال المستفاد', 'Le salaire et les nouveaux revenus'),
            blocks: [
                { p: t('Money that comes in during the year (a salary, a gift) strictly has its own year from the day it was received. Keeping a year for each sum is hard, so many scholars advise one day for everything: on your zakat day, pay on all you own, including what came in during the year. Paying some of it early harms no one, and it is easier to keep.',
                    'المال الذي يأتي أثناء الحول (راتب، أو هبة) له في الأصل حول مستقل من يوم قبضه. ولأن تتبّع حول لكل مبلغ يشقّ، نصح كثير من أهل العلم بيوم واحد للجميع: في يوم زكاتك تُخرج عن كل ما تملكه، ومنه ما جاء أثناء الحول. وتعجيل بعضه لا يضر، وهو أيسر في الضبط.',
                    'L’argent reçu pendant l’année (un salaire, un don) a en principe sa propre année à partir du jour où il est reçu. Suivre une année par somme étant difficile, beaucoup de savants conseillent un seul jour pour tout : ce jour-là, paie sur tout ce que tu possèdes, y compris ce qui est arrivé pendant l’année. En avancer une partie ne nuit pas, et c’est plus simple à tenir.') },
                { tip: t('Unsure about your own case (debts, shares, a pension)? Ask a scholar you trust.', 'في حالتك الخاصة (ديون، أسهم، تقاعد) اسأل عالمًا تثق به.', 'Un doute sur ton cas (dettes, actions, retraite) ? Demande à un savant de confiance.'), icon: 'help' },
                { links: [
                    { href: '/az-zakat/', icon: 'calculate', label: t('The zakat calculator', 'حاسبة الزكاة', 'Le calculateur de zakat') },
                    { href: '/as-sadaqa/', icon: 'volunteer_activism', label: t('Sadaqa', 'الصدقة', 'L’aumône') },
                    { href: '/sijill-as-sadaqat/', icon: 'receipt_long', label: t('My sadaqa log', 'سجلّ صدقاتي', 'Mon journal d’aumônes') }
                ] }
            ]
        }
    ]
};

makeGuideApp('hawl', DOC, { ar: 'حول الزكاة', en: 'My zakat year', fr: 'Mon année de zakat' }, { saveProgress });
