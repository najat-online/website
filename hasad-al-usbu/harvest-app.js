import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './week-harvest.js';

// The week's harvest (<week-harvest>): the week in review from the trackers on this device, then why look back,
// and how to set a goal. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Every Friday, look back over your week: what you kept, what slipped, and one step for the week ahead. Built from what you tick in the trackers, on this device.',
        'كل جمعة، انظر في أسبوعك: ما حافظت عليه، وما فاتك، وخطوة واحدة للأسبوع القادم. يُبنى مما تسجّله في المتابعات، على جهازك.',
        'Chaque vendredi, repasse ta semaine : ce que tu as tenu, ce qui a glissé, et un pas pour la semaine à venir. Construit à partir de ce que tu coches dans les suivis, sur cet appareil.'),
    sections: [
        {
            id: 'week', icon: 'insights', title: t('My week', 'أسبوعي', 'Ma semaine'),
            blocks: [{ html: html`<week-harvest></week-harvest>` }]
        },
        {
            id: 'why', icon: 'psychology', title: t('Why look back', 'لماذا المحاسبة', 'Pourquoi faire le bilan'),
            blocks: [
                { verse: [59, 18] },
                H('“The deeds most loved by Allah are those done regularly, even if small.”',
                    '«أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ».',
                    '« Les œuvres les plus aimées d’Allah sont les plus régulières, même si elles sont peu nombreuses. »',
                    t('Bukhari 6464, Muslim 783', 'البخاري ٦٤٦٤، مسلم ٧٨٣', 'Boukhari 6464, Mouslim 783')),
                { p: t('The figures are not a score: they show you where to put your effort. Thank Allah for what you kept, and ask His help with what slipped.', 'ليست الأرقام نتيجة تُفاخر بها، بل تدلّك أين تبذل جهدك. فاحمد الله على ما حافظت عليه، واستعنه على ما فاتك.', 'Les chiffres ne sont pas une note : ils te montrent où porter ton effort. Remercie Allah pour ce que tu as tenu, et demande-Lui de l’aide pour ce qui a glissé.') }
            ]
        },
        {
            id: 'goal', icon: 'flag', title: t('One goal, not ten', 'هدف واحد لا عشرة', 'Un objectif, pas dix'),
            blocks: [
                { list: [
                    t('Small and clear: “Fajr at the mosque twice”, not “pray better”.', 'صغير وواضح: «الفجر في المسجد مرتين»، لا «أصلي أفضل».', 'Petit et clair : « le Fajr à la mosquée deux fois », pas « mieux prier ».'),
                    t('Start with the prayer that slipped most: the page shows it.', 'ابدأ بالصلاة التي فاتتك أكثر، تظهرها لك الصفحة.', 'Commence par la prière qui a le plus glissé : la page te la montre.'),
                    t('Kept it? Keep it, and add one more next week.', 'حققته؟ داوم عليه، وأضف واحدًا في الأسبوع التالي.', 'Tenu ? Garde-le, et ajoutes-en un la semaine suivante.')
                ] },
                { links: [
                    { href: '/mutabaat-al-ibadat/', icon: 'task_alt', label: t('Worship tracker', 'متابعة العبادات', 'Suivi des adorations') },
                    { href: '/mutabaat-as-siyam/', icon: 'calendar_month', label: t('Fasting tracker', 'متابعة الصيام', 'Suivi du jeûne') },
                    { href: '/ash-shukr/', icon: 'favorite', label: t('Gratitude journal', 'الشكر', 'La gratitude') }
                ] }
            ]
        }
    ]
};

makeGuideApp('harvest', DOC, { ar: 'حصاد الأسبوع', en: 'The week’s harvest', fr: 'La récolte de la semaine' }, { saveProgress });
