import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Ramadan (9) as a month of the year: the Quran sent down, its virtues, its great events (Badr, the
// conquest of Mecca), with links to the fasting guide and tools. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Ramadan is the ninth month, the only one named in the Quran: the month of the Quran, of fasting, of the Night of Decree, and of the great victories of the early Muslims.',
        'رمضان هو الشهر التاسع، والشهر الوحيد المذكور باسمه في القرآن: شهر القرآن والصيام وليلة القدر، وشهر انتصارات المسلمين الأولى.',
        'Le Ramadan est le neuvième mois, le seul nommé dans le Coran : le mois du Coran, du jeûne, de la Nuit du Destin, et des grandes victoires des premiers musulmans.'),
    sections: [
        {
            id: 'quran', icon: 'menu_book', title: t('The month of the Quran', 'شهر القرآن', 'Le mois du Coran'),
            blocks: [
                { verse: [2, 185, 185] },
                H('“Whoever fasts Ramadan with faith and seeking the reward, his past sins are forgiven.”', '«مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ».', '« Quiconque jeûne le Ramadan avec foi et en espérant la récompense, ses péchés passés lui sont pardonnés. »', t('Bukhari 38 (Abu Hurayra)', 'البخاري ٣٨ (أبو هريرة)', 'Boukhari 38 (Abou Hourayra)')),
                H('“Whoever stands the Night of Decree with faith and seeking the reward, his past sins are forgiven.”', '«مَنْ قَامَ لَيْلَةَ الْقَدْرِ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ».', '« Quiconque veille la Nuit du Destin avec foi et en espérant la récompense, ses péchés passés lui sont pardonnés. »', t('Bukhari 1901 (Abu Hurayra)', 'البخاري ١٩٠١ (أبو هريرة)', 'Boukhari 1901 (Abou Hourayra)'))
            ]
        },
        {
            id: 'events', icon: 'history', title: t('Events in Ramadan', 'أحداث في رمضان', 'Événements en Ramadan'),
            blocks: [
                { steps: [
                    { title: t('The first revelation', 'بدء الوحي', 'La première révélation'), text: t('The Quran began to come down on the Prophet ﷺ in the cave of Hira, in Ramadan (2:185, 97:1).', 'بدأ نزول القرآن على النبي ﷺ في غار حراء في رمضان (البقرة ١٨٥، القدر ١).', 'Le Coran commença à descendre sur le Prophète ﷺ dans la grotte de Hira, en Ramadan (2:185, 97:1).') },
                    { title: t('2 AH: Badr', '٢هـ: غزوة بدر', '2 H : Badr'), text: t('On 17 Ramadan, some three hundred and ten Muslims (Bukhari 3958) defeated the army of Quraysh: “the Day of the Criterion” (8:41).', 'في السابع عشر من رمضان هزم بضعة عشر وثلاثمائة من المسلمين (البخاري ٣٩٥٨) جيش قريش: «يوم الفرقان» (الأنفال ٤١).', 'Le 17 Ramadan, quelque trois cent dix musulmans (Boukhari 3958) vainquirent l’armée de Qouraych : « le Jour du Discernement » (8:41).') },
                    { title: t('8 AH: the conquest of Mecca', '٨هـ: فتح مكة', '8 H : la conquête de La Mecque'), text: t('The Prophet ﷺ set out in Ramadan (Bukhari 4275), entered Mecca almost without fighting, pardoned its people and cleared the Kaʿba of idols.', 'خرج النبي ﷺ في رمضان (البخاري ٤٢٧٥)، فدخل مكة دون قتال يُذكر، وعفا عن أهلها، وطهّر الكعبة من الأصنام.', 'Le Prophète ﷺ partit en Ramadan (Boukhari 4275), entra à La Mecque presque sans combat, pardonna à ses habitants et purifia la Kaʿba des idoles.') }
                ] }
            ]
        },
        {
            id: 'tools', icon: 'apps', title: t('For the month', 'لهذا الشهر', 'Pour le mois'),
            blocks: [
                { links: [
                    { href: '/ramadan-was-siyam/', icon: 'nights_stay', label: t('Ramadan and fasting', 'رمضان والصيام', 'Le Ramadan et le jeûne') },
                    { href: '/mukhattat-al-khatma/', icon: 'event_available', label: t('Khatma planner', 'الختمة', 'La khatma') },
                    { href: '/zakat-al-fitr/', icon: 'volunteer_activism', label: t('Zakat al-Fitr', 'زكاة الفطر', 'Zakat al-Fitr') },
                    { href: '/id-al-fitr/', icon: 'celebration', label: t('Eid al-Fitr', 'عيد الفطر', 'L’Aïd al-Fitr') }
                ] }
            ]
        },
        everyMonth(9)
    ]
};

makeGuideApp('shahrramadan', DOC, { ar: '٠٩ · شهر رمضان', en: '09 · The month of Ramadan', fr: '09 · Le mois de Ramadan' }, { saveProgress });
