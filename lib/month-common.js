import { t } from './guide.js';

/**
 * What the pages of the Hijri months share (one app per month, group «months»): the deeds of every month — the
 * duʿa at the new moon, the three white days, Mondays and Thursdays — as a closing guide section, and the links to
 * the month before and after. Hadith numbers checked in /api/hadith.
 */
export const MONTHS = [
    ['/shahr-muharram/', t('Muharram', 'محرّم', 'Mouharram')],
    ['/shahr-safar/', t('Safar', 'صفر', 'Safar')],
    ['/shahr-rabi-al-awwal/', t('Rabiʿ al-Awwal', 'ربيع الأول', 'Rabiʿ al-Awwal')],
    ['/shahr-rabi-al-akhir/', t('Rabiʿ al-Akhir', 'ربيع الآخر', 'Rabiʿ al-Akhir')],
    ['/shahr-jumada-al-ula/', t('Jumada al-Ula', 'جمادى الأولى', 'Joumada al-Oula')],
    ['/shahr-jumada-al-akhira/', t('Jumada al-Akhira', 'جمادى الآخرة', 'Joumada al-Akhira')],
    ['/shahr-rajab/', t('Rajab', 'رجب', 'Rajab')],
    ['/shahr-shaban/', t('Shaʿban', 'شعبان', 'Chaʿban')],
    ['/shahr-ramadan/', t('Ramadan', 'رمضان', 'Ramadan')],
    ['/shahr-shawwal/', t('Shawwal', 'شوال', 'Chawwal')],
    ['/shahr-dhi-al-qada/', t('Dhu al-Qaʿda', 'ذو القعدة', 'Dhou al-Qaʿda')],
    ['/shahr-dhi-al-hijja/', t('Dhu al-Hijja', 'ذو الحجة', 'Dhou al-Hijja')]
];

/** The closing section of month n (1–12): the deeds of every month, then the months before and after. */
export function everyMonth(n) {
    const prev = MONTHS[(n + 10) % 12], next = MONTHS[n % 12];
    return {
        id: 'every', icon: 'calendar_month', title: t('As in every month', 'كما في كل شهر', 'Comme chaque mois'),
        blocks: [
            { hadith: { text: t('On seeing the new moon he ﷺ said: «اللَّهُمَّ أَهْلِلْهُ عَلَيْنَا بِالْيُمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، رَبِّي وَرَبُّكَ اللَّهُ» — O Allah, bring it over us with blessing and faith, safety and Islam; my Lord and your Lord is Allah.',
                'كان ﷺ إذا رأى الهلال قال: «اللَّهُمَّ أَهْلِلْهُ عَلَيْنَا بِالْيُمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، رَبِّي وَرَبُّكَ اللَّهُ».',
                'En voyant le croissant, il ﷺ disait : «اللَّهُمَّ أَهْلِلْهُ عَلَيْنَا بِالْيُمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، رَبِّي وَرَبُّكَ اللَّهُ» — Ô Allah, fais-le venir sur nous avec bénédiction et foi, sécurité et islam ; mon Seigneur et ton Seigneur est Allah.'),
                ref: t('Tirmidhi 3451 (Talha ibn ʿUbaydullah)', 'الترمذي ٣٤٥١ (طلحة بن عبيد الله)', 'Tirmidhi 3451 (Talha ibn ʿOubaydallah)') } },
            { cards: [
                { icon: 'brightness_5', title: t('The three white days', 'الأيام البيض', 'Les trois jours blancs'), text: t('The 13th, 14th and 15th: “fasting three days of every month is fasting all time” (an-Nasaʾi 2420; Bukhari 1979).', 'الثالث عشر والرابع عشر والخامس عشر: «صِيَامُ ثَلَاثَةِ أَيَّامٍ مِنْ كُلِّ شَهْرٍ صِيَامُ الدَّهْرِ» (النسائي ٢٤٢٠، البخاري ١٩٧٩).', 'Les 13, 14 et 15 : « jeûner trois jours de chaque mois, c’est jeûner tout le temps » (an-Nasaʾi 2420 ; Boukhari 1979).') },
                { icon: 'event_repeat', title: t('Mondays and Thursdays', 'الاثنين والخميس', 'Lundis et jeudis'), text: t('“Deeds are presented on Monday and Thursday, and I love that my deeds are presented while I am fasting” (Tirmidhi 747).', '«تُعْرَضُ الْأَعْمَالُ يَوْمَ الِاثْنَيْنِ وَالْخَمِيسِ، فَأُحِبُّ أَنْ يُعْرَضَ عَمَلِي وَأَنَا صَائِمٌ» (الترمذي ٧٤٧).', '« Les actes sont présentés le lundi et le jeudi, et j’aime que mes actes soient présentés pendant que je jeûne » (Tirmidhi 747).') }
            ] },
            { links: [
                { href: prev[0], icon: 'arrow_back', label: t(`Before: ${prev[1].en}`, `قبله: ${prev[1].ar}`, `Avant : ${prev[1].fr}`) },
                { href: next[0], icon: 'arrow_forward', label: t(`After: ${next[1].en}`, `بعده: ${next[1].ar}`, `Après : ${next[1].fr}`) },
                { href: '/at-taqwim-al-hijri/', icon: 'calendar_month', label: t('Hijri calendar', 'التقويم الهجري', 'Calendrier hégirien') },
                { href: '/siyam-at-tatawwu/', icon: 'no_meals', label: t('Voluntary fasting', 'صيام التطوع', 'Le jeûne surérogatoire') }
            ] }
        ]
    };
}
