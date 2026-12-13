import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './timeline-list.js';

// The coming year at a glance (<timeline-list>): every event from today to 365 days ahead, Hijri and Gregorian.
const DOC = {
    lead: t('Everything the coming year holds, from today: the fasting days, the virtuous days, Ramadan, the two Eids and the seasons — each with its Hijri date and the Gregorian day it falls on.',
        'كل ما تحمله السنة القادمة من اليوم: أيام الصيام، والأيام الفاضلة، ورمضان، والعيدان، والمواسم — لكلٍّ تاريخه الهجري وما يوافقه من التاريخ الميلادي.',
        'Tout ce que l’année à venir contient, à partir d’aujourd’hui : les jours de jeûne, les jours de mérite, le Ramadan, les deux Aïds et les saisons — chacun avec sa date hégirienne et le jour grégorien correspondant.'),
    sections: [
        { id: 'year', icon: 'timeline', title: t('The next 365 days', 'الأيام الـ٣٦٥ القادمة', 'Les 365 prochains jours'), blocks: [{ html: html`<timeline-list></timeline-list>` }] },
        { id: 'more', icon: 'link', title: t('Plan for them', 'استعدّ لها', 'Préparez-les'), blocks: [
            { links: [
                { href: '/at-tadhkirat/', icon: 'notifications_active', label: t('Reminders', 'التذكيرات', 'Rappels') },
                { href: '/at-taqwim-al-hijri/', icon: 'calendar_month', label: t('Hijri calendar', 'التقويم الهجري', 'Calendrier hégirien') },
                { href: '/muqtarahat/', icon: 'event_note', label: t('Suggestions', 'مقترحات', 'Suggestions') },
                { href: '/siyam-at-tatawwu/', icon: 'nightlight', label: t('Voluntary fasting', 'صيام التطوع', 'Jeûne surérogatoire') }
            ] }
        ] }
    ]
};

makeGuideApp('timeline', DOC, { ar: 'الخط الزمني للسنة', en: 'The year’s timeline', fr: 'La frise de l’année' }, { saveProgress });
