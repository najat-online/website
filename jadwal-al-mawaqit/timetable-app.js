import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './prayer-month.js';

// The monthly timetable (جدول المواقيت الشهري): a month of prayer times for your city (<prayer-month>), by Gregorian or
// Hijri month, the Ramadan timetable (imsakiyya) with the imsak, and a printable copy.
const DOC = {
    lead: t('A whole month of prayer times for your city, to print for the mosque, the fridge or the office, and the Ramadan timetable.',
        'مواقيت شهر كامل لمدينتك، تطبعها للمسجد أو للبيت أو للعمل، وإمساكية رمضان.',
        'Un mois entier d’heures de prière pour ta ville, à imprimer pour la mosquée, le frigo ou le bureau, et le calendrier du Ramadan.'),
    sections: [
        {
            id: 'month', icon: 'calendar_month', title: t('The month', 'الشهر', 'Le mois'),
            blocks: [{ html: html`<prayer-month></prayer-month>` }]
        },
        {
            id: 'about', icon: 'info', title: t('About these times', 'عن هذه المواقيت', 'À propos de ces heures'),
            blocks: [
                { list: [
                    t('They are calculated for the city and the method chosen in the prayer times page; change them there.', 'تُحسب للمدينة وطريقة الحساب المختارتين في صفحة مواقيت الصلاة؛ غيّرهما هناك.', 'Elles sont calculées pour la ville et la méthode choisies dans la page des heures de prière ; change-les là-bas.'),
                    t('Your local mosque’s timetable comes first: follow it when it differs by a few minutes.', 'جدول مسجدك المحلي مقدّم: اتبعه إذا اختلف ببضع دقائق.', 'Le calendrier de ta mosquée passe en premier : suis-le s’il diffère de quelques minutes.'),
                    t('In the Hijri month view, the first day of each month follows the announced sighting when known, else the Umm al-Qura calculation.', 'في عرض الشهر الهجري، يتبع أول كل شهر الرؤية المعلنة إن عُرفت، وإلا فحساب أم القرى.', 'En vue hégirienne, le premier jour de chaque mois suit l’observation annoncée quand elle est connue, sinon le calcul d’Umm al-Qura.')
                ] },
                { links: [
                    { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Heures de prière') },
                    { href: '/as-suhur-wal-iftar/', icon: 'restaurant', label: t('Suhur and iftar', 'السحور والإفطار', 'Souhour et iftar') },
                    { href: '/at-taqwim-al-hijri/', icon: 'calendar_month', label: t('The Hijri calendar', 'التقويم الهجري', 'Le calendrier hégirien') }
                ] }
            ]
        }
    ]
};

makeGuideApp('timetable', DOC, { ar: 'جدول المواقيت الشهري', en: 'Monthly prayer timetable', fr: 'Calendrier mensuel des prières' }, { saveProgress });
