import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './ramadan-ready.js';

// Getting ready for Ramadan (<ramadan-ready>: days left, make-up fasts, Quran pace, habits), then Shaʿban,
// the days just before Ramadan, and a plan by weeks. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Ramadan is won before it begins. Make up the fasts you owe, build up your reading and your night prayer now, and arrive ready.',
        'يُكسب رمضان قبل أن يبدأ. اقضِ ما عليك من صيام، وابنِ وردك وقيامك من الآن، وادخله مستعدًا.',
        'Le Ramadan se gagne avant qu’il commence. Rattrape les jeûnes que tu dois, augmente dès maintenant ta lecture et ta prière de nuit, et arrive prêt.'),
    sections: [
        {
            id: 'plan', icon: 'checklist', title: t('My plan', 'خطتي', 'Mon plan'),
            blocks: [{ html: html`<ramadan-ready></ramadan-ready>` }]
        },
        {
            id: 'qada', icon: 'event_available', title: t('Make up before the next Ramadan', 'القضاء قبل رمضان القادم', 'Rattraper avant le prochain Ramadan'),
            blocks: [
                H('“I would owe fasts from Ramadan and could not make them up except in Shaʿban.”',
                    '«كَانَ يَكُونُ عَلَيَّ الصَّوْمُ مِنْ رَمَضَانَ، فَمَا أَسْتَطِيعُ أَنْ أَقْضِيَ إِلَّا فِي شَعْبَانَ».',
                    '« Je devais des jours de jeûne de Ramadan, et je ne pouvais les rattraper qu’en Chaʿban. »',
                    t('ʿAʾisha, Bukhari 1950, Muslim 1146', 'عائشة، البخاري ١٩٥٠، مسلم ١١٤٦', 'ʿAïcha, Boukhari 1950, Mouslim 1146')),
                { p: t('So the make-up may wait, but not past the next Ramadan without an excuse. Enter what you owe in the fasting tracker and tick each day: the plan above tells you the pace.',
                    'فيجوز تأخير القضاء، لكن لا يؤخَّر إلى ما بعد رمضان القادم بلا عذر. أدخل ما عليك في متابعة الصيام وعلّم كل يوم، وتخبرك الخطة أعلاه بالوتيرة.',
                    'Le rattrapage peut donc attendre, mais pas au-delà du prochain Ramadan sans excuse. Indique ce que tu dois dans le suivi du jeûne et coche chaque jour : le plan ci-dessus te donne le rythme.') },
                { links: [{ href: '/mutabaat-as-siyam/', icon: 'calendar_month', label: t('Fasting tracker', 'متابعة الصيام', 'Suivi du jeûne') }, { href: '/hasibat-al-fidya/', icon: 'calculate', label: t('Fidya calculator', 'حاسبة الفدية', 'Calcul de la fidya') }] }
            ]
        },
        {
            id: 'shaban', icon: 'nightlight', title: t('Shaʿban, the warm-up', 'شعبان، التهيئة', 'Chaʿban, l’échauffement'),
            blocks: [
                H('“I never saw the Messenger of Allah ﷺ complete a month of fasting except Ramadan, and I never saw him fast more in any month than in Shaʿban.”',
                    '«مَا رَأَيْتُ رَسُولَ اللَّهِ ﷺ اسْتَكْمَلَ صِيَامَ شَهْرٍ إِلَّا رَمَضَانَ، وَمَا رَأَيْتُهُ أَكْثَرَ صِيَامًا مِنْهُ فِي شَعْبَانَ».',
                    '« Je n’ai jamais vu le Messager d’Allah ﷺ jeûner un mois entier sauf le Ramadan, et je ne l’ai jamais vu jeûner davantage qu’en Chaʿban. »',
                    t('ʿAʾisha, Bukhari 1969, Muslim 1156', 'عائشة، البخاري ١٩٦٩، مسلم ١١٥٦', 'ʿAïcha, Boukhari 1969, Mouslim 1156')),
                H('“Do not fast a day or two before Ramadan, unless it is a man who has a fast he usually keeps: let him fast it.”',
                    '«لَا يَتَقَدَّمَنَّ أَحَدُكُمْ رَمَضَانَ بِصَوْمِ يَوْمٍ أَوْ يَوْمَيْنِ، إِلَّا أَنْ يَكُونَ رَجُلٌ كَانَ يَصُومُ صَوْمَهُ فَلْيَصُمْ ذَلِكَ الْيَوْمَ».',
                    '« Qu’aucun de vous ne devance le Ramadan par un jeûne d’un ou deux jours, sauf l’homme qui avait l’habitude de jeûner : qu’il jeûne ce jour-là. »',
                    t('Bukhari 1914, Muslim 1082', 'البخاري ١٩١٤، مسلم ١٠٨٢', 'Boukhari 1914, Mouslim 1082')),
                { tip: t('A make-up fast or a habit (Mondays and Thursdays) may be kept on those days.', 'ويجوز فيهما صيام القضاء أو العادة كالاثنين والخميس.', 'Un jeûne de rattrapage ou habituel (lundi et jeudi) peut être gardé ces jours-là.') },
                { links: [{ href: '/shahr-shaban/', icon: 'nightlight', label: t('The month of Shaʿban', 'شهر شعبان', 'Le mois de Chaʿban') }] }
            ]
        },
        {
            id: 'weeks', icon: 'stairs', title: t('Step by step', 'خطوة خطوة', 'Pas à pas'),
            blocks: [
                { steps: [
                    { title: t('Now', 'الآن', 'Maintenant'), text: t('Count what you owe and start making it up; choose your Quran goal; write your duʿa list.', 'احسب ما عليك وابدأ القضاء، واختر هدفك من القرآن، واكتب قائمة دعواتك.', 'Compte ce que tu dois et commence à rattraper ; choisis ton objectif de Coran ; écris ta liste d’invocations.') },
                    { title: t('Eight weeks before', 'قبله بثمانية أسابيع', 'Huit semaines avant'), text: t('A quarter of the Ramadan pages each day; two rakʿas before sleep; Mondays and Thursdays.', 'ربع ورد رمضان يوميًا، وركعتان قبل النوم، وصيام الاثنين والخميس.', 'Un quart des pages du Ramadan chaque jour ; deux rakʿas avant de dormir ; lundi et jeudi.') },
                    { title: t('Shaʿban', 'في شعبان', 'En Chaʿban'), text: t('Fast more; learn the rulings of fasting; make peace with those you are at odds with.', 'أكثر من الصيام، وتعلّم أحكامه، وصالح من بينك وبينه خصومة.', 'Jeûne davantage ; apprends les règles du jeûne ; réconcilie-toi avec ceux avec qui tu es brouillé.') },
                    { title: t('The last week', 'الأسبوع الأخير', 'La dernière semaine'), text: t('Reach the Ramadan pace; settle your sleep for the suhur and the night prayer; cut what wastes time.', 'ابلغ ورد رمضان، ورتّب نومك للسحور والقيام، واقطع ما يضيّع الوقت.', 'Atteins le rythme du Ramadan ; règle ton sommeil pour le souhour et la prière de nuit ; coupe ce qui fait perdre du temps.') }
                ] },
                { links: [
                    { href: '/al-add-at-tanazuli-li-ramadan/', icon: 'nightlight', label: t('Countdown to Ramadan', 'العد التنازلي لرمضان', 'Compte à rebours du Ramadan') },
                    { href: '/ramadan-was-siyam/', icon: 'school', label: t('Ramadan and fasting', 'رمضان والصيام', 'Le Ramadan et le jeûne') },
                    { href: '/mukhattat-al-khatma/', icon: 'menu_book', label: t('Khatma planner', 'مخطط الختمة', 'Plan de lecture') },
                    { href: '/daawati/', icon: 'front_hand', label: t('My duʿa list', 'دعواتي', 'Mes invocations') }
                ] }
            ]
        }
    ]
};

makeGuideApp('ramadanready', DOC, { ar: 'الاستعداد لرمضان', en: 'Getting ready for Ramadan', fr: 'Se préparer au Ramadan' }, { saveProgress });
