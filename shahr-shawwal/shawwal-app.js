import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Shawwal (10): Eid, the six days, the first of the months of Hajj, marriage in Shawwal, and its
// events. Hadith numbers checked in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Shawwal opens with Eid al-Fitr and the six days of fasting, and it is the first of the months of Hajj. The test of Ramadan is what remains of it in Shawwal.',
        'يبدأ شوال بعيد الفطر وصيام الست، وهو أول أشهر الحج. ومحكّ رمضان ما يبقى منه في شوال.',
        'Chawwal s’ouvre sur l’Aïd al-Fitr et les six jours de jeûne, et c’est le premier des mois du Hajj. L’épreuve du Ramadan, c’est ce qu’il en reste en Chawwal.'),
    sections: [
        {
            id: 'six', icon: 'looks_6', title: t('The six days', 'صيام الست', 'Les six jours'),
            blocks: [
                H('“Whoever fasts Ramadan and follows it with six days of Shawwal, it is as if he fasted all time.”', '«مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ كَانَ كَصِيَامِ الدَّهْرِ».', '« Quiconque jeûne le Ramadan puis le fait suivre de six jours de Chawwal, c’est comme s’il avait jeûné tout le temps. »', t('Muslim 1164 (Abu Ayyub)', 'مسلم ١١٦٤ (أبو أيوب)', 'Mouslim 1164 (Abou Ayyoub)')),
                { list: [
                    t('Any six days after the day of Eid, together or apart, until the end of the month.', 'أي ستة أيام بعد يوم العيد، متتابعة أو متفرقة، حتى آخر الشهر.', 'N’importe quels six jours après le jour de l’Aïd, d’affilée ou séparés, jusqu’à la fin du mois.'),
                    t('Whoever owes days from Ramadan does better to make them up first, so that “Ramadan” is complete before the six.', 'ومن عليه قضاء من رمضان فالأولى أن يقضيه أولًا، ليكمل رمضان قبل الست.', 'Celui qui doit des jours de Ramadan fait mieux de les rattraper d’abord, pour que le « Ramadan » soit complet avant les six.')
                ] },
                { links: [{ href: '/id-al-fitr/', icon: 'celebration', label: t('Eid al-Fitr', 'عيد الفطر', 'L’Aïd al-Fitr') }, { href: '/siyam-at-tatawwu/', icon: 'no_meals', label: t('Voluntary fasting', 'صيام التطوع', 'Le jeûne surérogatoire') }] }
            ]
        },
        {
            id: 'marriage', icon: 'favorite', title: t('Marrying in Shawwal', 'الزواج في شوال', 'Se marier en Chawwal'),
            blocks: [
                H('ʿAʾisha said: “The Messenger of Allah ﷺ married me in Shawwal and took me to his house in Shawwal; which of his wives was more favoured with him than I?” She liked the women of her family to marry in Shawwal.', 'قالت عائشة: «تَزَوَّجَنِي رَسُولُ اللَّهِ ﷺ فِي شَوَّالٍ، وَبَنَى بِي فِي شَوَّالٍ، فَأَيُّ نِسَاءِ رَسُولِ اللَّهِ ﷺ كَانَ أَحْظَى عِنْدَهُ مِنِّي؟»، وكانت تستحب أن تُدخل نساءها في شوال.', 'ʿAʾicha dit : « Le Messager d’Allah ﷺ m’a épousée en Chawwal et m’a fait entrer chez lui en Chawwal ; laquelle de ses épouses fut plus favorisée auprès de lui que moi ? » Elle aimait que les femmes de sa famille se marient en Chawwal.', t('Muslim 1423', 'مسلم ١٤٢٣', 'Mouslim 1423')),
                { p: t('The Arabs used to think a marriage in Shawwal would fail; she answered that superstition with her own marriage.', 'كان العرب يتشاءمون بالزواج في شوال، فردّت ذلك بزواجها.', 'Les Arabes pensaient qu’un mariage en Chawwal échouerait ; elle répondit à cette superstition par son propre mariage.') }
            ]
        },
        {
            id: 'hajj', icon: 'terrain', title: t('The first month of Hajj', 'أول أشهر الحج', 'Le premier mois du Hajj'),
            blocks: [
                { verse: [2, 197, 197] },
                { p: t('The months of Hajj are Shawwal, Dhu al-Qaʿda and the first ten days of Dhu al-Hijja: from Shawwal one may enter iḥrām for Hajj, or for ʿUmra followed by Hajj (tamattuʿ).', 'أشهر الحج شوال وذو القعدة وعشر من ذي الحجة: فمن شوال يجوز الإحرام بالحج، أو بالعمرة متمتعًا بها إلى الحج.', 'Les mois du Hajj sont Chawwal, Dhou al-Qaʿda et les dix premiers jours de Dhou al-Hijja : dès Chawwal on peut entrer en ihram pour le Hajj, ou pour une ʿOumra suivie du Hajj (tamattouʿ).') }
            ]
        },
        {
            id: 'events', icon: 'history', title: t('Events in Shawwal', 'أحداث في شوال', 'Événements en Chawwal'),
            blocks: [
                { steps: [
                    { title: t('3 AH: Uhud', '٣هـ: غزوة أحد', '3 H : Ouhoud'), text: t('The archers left their post; seventy Companions were martyred, among them Hamza. A lesson in obeying the Messenger ﷺ (3:152).', 'ترك الرماة مواقعهم، فاستُشهد سبعون من الصحابة منهم حمزة. درس في طاعة الرسول ﷺ (آل عمران ١٥٢).', 'Les archers quittèrent leur poste ; soixante-dix Compagnons tombèrent en martyrs, dont Hamza. Une leçon d’obéissance au Messager ﷺ (3:152).') },
                    { title: t('5 AH: the Trench', '٥هـ: غزوة الخندق', '5 H : la Tranchée'), text: t('The allied tribes besieged Medina; the Muslims dug a trench, and Allah scattered the armies with wind (33:9). Some historians place it in Dhu al-Qaʿda.', 'حاصرت الأحزاب المدينة، فحفر المسلمون الخندق، وفرّق الله الجيوش بالريح (الأحزاب ٩). وجعلها بعض المؤرخين في ذي القعدة.', 'Les tribus coalisées assiégèrent Médine ; les musulmans creusèrent une tranchée, et Allah dispersa les armées par le vent (33:9). Certains historiens la placent en Dhou al-Qaʿda.') }
                ] }
            ]
        },
        everyMonth(10)
    ]
};

makeGuideApp('shawwal', DOC, { ar: '١٠ · شهر شوال', en: '10 · The month of Shawwal', fr: '10 · Le mois de Chawwal' }, { saveProgress });
