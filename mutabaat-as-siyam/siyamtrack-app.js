import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './siyam-tracker.js';

// Track fasting: the days of Ramadan to make up, and the voluntary fasts of each Hijri month (the white days,
// Mondays and Thursdays, ʿArafa, ʿAshura, six of Shawwal), in <siyam-tracker>. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Write down the days you owe from Ramadan and tick them off as you make them up, then keep the voluntary fasts of the Sunnah month after month. Everything stays on your device.',
        'سجّل ما عليك من أيام رمضان، وعلّم عليها كلما قضيت يومًا، ثم حافظ على صيام التطوع من السنة شهرًا بعد شهر. كل شيء يبقى على جهازك.',
        'Note les jours de Ramadan que tu dois et coche-les à mesure que tu les rattrapes, puis garde les jeûnes surérogatoires de la Sunna mois après mois. Tout reste sur ton appareil.'),
    sections: [
        {
            id: 'track', icon: 'event_available', title: t('My fasts', 'صيامي', 'Mes jeûnes'),
            blocks: [{ html: html`<siyam-tracker></siyam-tracker>` }]
        },
        {
            id: 'qada', icon: 'restore', title: t('Making up Ramadan', 'قضاء رمضان', 'Rattraper le Ramadan'),
            blocks: [
                { verse: [2, 184, 184] },
                { p: t('ʿAʾisha said: “I would owe fasts from Ramadan and could not make them up except in Shaʿban” (Bukhari 1950). Make them up before the next Ramadan; the days need not be in a row.', 'قالت عائشة: «كَانَ يَكُونُ عَلَيَّ الصَّوْمُ مِنْ رَمَضَانَ فَمَا أَسْتَطِيعُ أَنْ أَقْضِيَ إِلَّا فِي شَعْبَانَ» (البخاري ١٩٥٠). فاقضِ قبل رمضان القادم، ولا يلزم التتابع.', 'ʿAïcha dit : « Je devais des jours de Ramadan et ne pouvais les rattraper qu’en Chaʿban » (Boukhari 1950). Rattrape-les avant le Ramadan suivant ; les jours n’ont pas à se suivre.') },
                { links: [{ href: '/hasibat-al-fidya/', icon: 'calculate', label: t('Fidya calculator', 'حاسبة الفدية', 'Calculateur de fidya') }] }
            ]
        },
        {
            id: 'sunnah', icon: 'wb_sunny', title: t('The voluntary fasts', 'صيام التطوع', 'Les jeûnes surérogatoires'),
            blocks: [
                H('“Fasting three days of every month is fasting the whole of time.”',
                    '«صَوْمُ ثَلَاثَةِ أَيَّامٍ مِنْ كُلِّ شَهْرٍ صَوْمُ الدَّهْرِ كُلِّهِ».',
                    '« Jeûner trois jours chaque mois, c’est jeûner tout le temps. »',
                    t('Bukhari 1979', 'البخاري ١٩٧٩', 'Boukhari 1979')),
                { list: [
                    t('The white days, the 13th, 14th and 15th of the Hijri month (al-Tirmidhi 761, graded hasan).', 'الأيام البيض: الثالث عشر والرابع عشر والخامس عشر من الشهر الهجري (الترمذي ٧٦١، وحسّنه).', 'Les jours blancs, les 13, 14 et 15 du mois hégirien (at-Tirmidhi 761, jugé hasan).'),
                    t('Mondays and Thursdays: “deeds are presented on them, and I love that my deeds are presented while I am fasting” (al-Tirmidhi 747); and Monday “is the day I was born” (Muslim 1162).', 'الاثنين والخميس: «تُعْرَضُ الْأَعْمَالُ يَوْمَ الِاثْنَيْنِ وَالْخَمِيسِ، فَأُحِبُّ أَنْ يُعْرَضَ عَمَلِي وَأَنَا صَائِمٌ» (الترمذي ٧٤٧)، والاثنين «ذَاكَ يَوْمٌ وُلِدْتُ فِيهِ» (مسلم ١١٦٢).', 'Les lundis et jeudis : « les œuvres sont présentées ces jours-là, et j’aime que mes œuvres soient présentées alors que je jeûne » (at-Tirmidhi 747) ; et le lundi « est le jour où je suis né » (Mouslim 1162).'),
                    t('Six days of Shawwal: with Ramadan, “like fasting all of time” (Muslim 1164).', 'ست من شوال: مع رمضان «كَانَ كَصِيَامِ الدَّهْرِ» (مسلم ١١٦٤).', 'Six jours de Chawwal : avec le Ramadan, « comme jeûner toute l’année » (Mouslim 1164).'),
                    t('ʿArafa (9 Dhu al-Hijja) expiates two years, ʿAshura (10 Muharram) one year (Muslim 1162), with the 9th as well (Muslim 1134).', 'عرفة (٩ ذي الحجة) يكفّر سنتين، وعاشوراء (١٠ محرم) سنة (مسلم ١١٦٢)، ويُصام معه التاسع (مسلم ١١٣٤).', 'ʿArafa (9 Dhou al-Hijja) expie deux années, ʿAchoura (10 Mouharram) une année (Mouslim 1162), avec le 9 aussi (Mouslim 1134).')
                ] },
                { tip: t('Fasting on a Friday or a Saturday alone, the two Eids and the days of Tashriq have their own rulings; the Eids and Tashriq are not fasted.', 'وإفراد الجمعة أو السبت بالصيام له حكمه، ولا تُصام العيدان ولا أيام التشريق.', 'Jeûner un vendredi ou un samedi seul a ses règles ; on ne jeûne ni les deux Aïds ni les jours de Tachriq.') },
                { links: [
                    { href: '/shahr-muharram/', icon: 'event', label: t('The month of Muharram', 'شهر محرم', 'Le mois de Mouharram') },
                    { href: '/ashr-dhil-hijja/', icon: 'landscape', label: t('The ten of Dhu al-Hijja', 'عشر ذي الحجة', 'Les dix de Dhou al-Hijja') }
                ] }
            ]
        }
    ]
};

makeGuideApp('siyamtrack', DOC, { ar: 'متابعة الصيام', en: 'Fasting tracker', fr: 'Suivi du jeûne' }, { saveProgress });
