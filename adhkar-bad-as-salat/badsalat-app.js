import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './after-prayer.js';

// The adhkar after the obligatory prayer, counted one by one (<after-prayer>), then how to keep them.
const DOC = {
    lead: t('The words the Prophet ﷺ said after every obligatory prayer, in their order. Tap each one as you say it: the counter closes it and opens the next.',
        'ما كان النبي ﷺ يقوله دبر كل صلاة مكتوبة، بترتيبه. اضغط على كل ذكر وأنت تقوله: يُعدّ ثم ينتقل إلى ما بعده.',
        'Les paroles que le Prophète ﷺ disait après chaque prière obligatoire, dans leur ordre. Touchez chacune en la disant : le compteur la clôt et ouvre la suivante.'),
    sections: [
        { id: 'count', icon: 'adjust', title: t('After the prayer', 'بعد الصلاة', 'Après la prière'), blocks: [{ html: html`<after-prayer></after-prayer>` }] },
        {
            id: 'how', icon: 'lightbulb', title: t('Good to know', 'فوائد', 'Bon à savoir'),
            blocks: [
                { list: [
                    t('Say them in your place, before getting up: the angels pray for you while you stay where you prayed (Bukhari 445).', 'قلها في مصلّاك قبل أن تقوم: الملائكة تصلي عليك ما دمت في مصلّاك (البخاري ٤٤٥).', 'Dites-les à votre place avant de vous lever : les anges prient pour vous tant que vous restez où vous avez prié (Boukhari 445).'),
                    t('Count the tasbih on the fingers of your right hand, as he did (Abu Dawud 1502).', 'اعقد التسبيح بأنامل يمينك كما كان يفعل (أبو داود ١٥٠٢).', 'Comptez le tasbih sur les doigts de la main droite, comme il le faisait (Abou Daoud 1502).'),
                    t('If you are in a hurry, the shortest is the istighfar and «Allahumma anta as-salam».', 'إن كنت على عجل فأقلّه الاستغفار و«اللهم أنت السلام».', 'Si vous êtes pressé, le plus court est l’istighfar et « Allahumma anta as-salam ».')
                ] },
                { links: [
                    { href: '/al-misbaha/', icon: 'adjust', label: t('Tasbih', 'المسبحة', 'Tasbih') },
                    { href: '/hisn-al-muslim/', icon: 'shield_moon', label: t('Hisn al-Muslim', 'حصن المسلم', 'Hisn al-Muslim') },
                    { href: '/as-sunan-ar-rawatib/', icon: 'event_repeat', label: t('The Sunnah prayers', 'السنن الرواتب', 'Les prières surérogatoires') }
                ] }
            ]
        }
    ]
};

makeGuideApp('badsalat', DOC, { ar: 'أذكار بعد الصلاة', en: 'Adhkar after the prayer', fr: 'Adhkar après la prière' }, { saveProgress });
