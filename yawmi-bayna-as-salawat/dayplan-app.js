import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './day-plan.js';

// My day between the prayers (يومي بين الصلوات): the day cut by the prayer times, with a few tasks in each block
// (<day-plan>), then why the prayers make a good frame for the day. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The five prayers already cut your day in parts. Put two or three tasks in each, and see which part you are in now.',
        'الصلوات الخمس تقسّم يومك أصلًا. ضع مهمتين أو ثلاثًا في كل قسم، واعرف في أي قسم أنت الآن.',
        'Les cinq prières découpent déjà ta journée. Mets deux ou trois tâches dans chaque partie, et vois dans laquelle tu es maintenant.'),
    sections: [
        {
            id: 'plan', icon: 'view_timeline', title: t('Today', 'اليوم', 'Aujourd’hui'),
            blocks: [{ html: html`<day-plan></day-plan>` }]
        },
        {
            id: 'why', icon: 'lightbulb', title: t('A day built on the prayer', 'يوم مبني على الصلاة', 'Une journée bâtie sur la prière'),
            blocks: [
                { verse: [4, 103] },
                H('“Two blessings many people lose: health and free time.”', '«نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ».', '« Deux bienfaits dont beaucoup de gens sont lésés : la santé et le temps libre. »', t('Bukhari 6412', 'البخاري ٦٤١٢', 'Boukhari 6412')),
                { list: [
                    t('Plan around the prayers, not the prayers around the plan: each block ends at a prayer you do not miss.', 'خطّط حول الصلوات، لا الصلوات حول خطتك: كل قسم ينتهي بصلاة لا تفوتك.', 'Planifie autour des prières, pas les prières autour du plan : chaque partie finit sur une prière que tu ne manques pas.'),
                    t('Few tasks, clearly written: two or three per block is plenty.', 'مهام قليلة واضحة: اثنتان أو ثلاث في كل قسم تكفي.', 'Peu de tâches, clairement écrites : deux ou trois par partie suffisent.'),
                    t('What you did not finish comes back tomorrow: no guilt, just the next step.', 'ما لم تُتمّه يعود غدًا: بلا لوم، بل الخطوة التالية.', 'Ce que tu n’as pas fini revient demain : sans culpabilité, juste l’étape suivante.')
                ] },
                { links: [
                    { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Heures de prière') },
                    { href: '/mutabaat-al-ibadat/', icon: 'task_alt', label: t('Worship tracker', 'متابعة العبادات', 'Suivi des adorations') },
                    { href: '/al-an/', icon: 'radio_button_checked', label: t('Now', 'الآن', 'Maintenant') }
                ] }
            ]
        }
    ]
};

makeGuideApp('dayplan', DOC, { ar: 'يومي بين الصلوات', en: 'My day between the prayers', fr: 'Ma journée entre les prières' }, { saveProgress });
