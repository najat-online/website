import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './learn-path.js';

// The learner's path (<learn-path>): thirty lessons in order across the site, then how to walk it.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Thirty lessons in order, from belief to the Hereafter, for a new Muslim or anyone starting out. One lesson a day; your next one is always at the top.',
        'ثلاثون درسًا مرتّبة، من العقيدة إلى الآخرة، للمسلم الجديد ولكل من يبدأ. درس واحد في اليوم، ودرسك التالي دائمًا في الأعلى.',
        'Trente leçons dans l’ordre, de la croyance à l’au-delà, pour un nouveau musulman ou toute personne qui débute. Une leçon par jour ; la suivante est toujours en haut.'),
    sections: [
        {
            id: 'path', icon: 'route', title: t('The path', 'الطريق', 'Le chemin'),
            blocks: [{ html: html`<learn-path></learn-path>` }]
        },
        {
            id: 'how', icon: 'lightbulb', title: t('How to walk it', 'كيف تسير فيه', 'Comment le parcourir'),
            blocks: [
                H('“Whoever takes a path seeking knowledge, Allah makes easy for him a path to Paradise.”',
                    '«مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ».',
                    '« Quiconque emprunte un chemin à la recherche d’une science, Allah lui facilite par là un chemin vers le Paradis. »',
                    t('Muslim 2699', 'مسلم ٢٦٩٩', 'Mouslim 2699')),
                { list: [
                    t('In order: each lesson rests on the ones before it. Belief first, then purity, then the prayer.', 'بالترتيب: كل درس يقوم على ما قبله. العقيدة أولًا، ثم الطهارة، ثم الصلاة.', 'Dans l’ordre : chaque leçon repose sur les précédentes. La croyance d’abord, puis la purification, puis la prière.'),
                    t('Act on each lesson before the next: learning is for doing.', 'اعمل بكل درس قبل الذي يليه، فالعلم للعمل.', 'Mets chaque leçon en pratique avant la suivante : on apprend pour agir.'),
                    t('Take your time: a lesson may take several days, and that is fine.', 'لا تستعجل: قد يأخذ الدرس أيامًا، ولا بأس.', 'Prends ton temps : une leçon peut prendre plusieurs jours, et c’est bien.'),
                    t('Ask a trusted teacher at your mosque about what is not clear.', 'اسأل معلّمًا موثوقًا في مسجدك عما لم يتضح لك.', 'Demande à un enseignant de confiance de ta mosquée ce qui n’est pas clair.')
                ] },
                { links: [
                    { href: '/al-muslim-al-jadid/', icon: 'emoji_people', label: t('The new Muslim', 'المسلم الجديد', 'Le nouveau musulman') },
                    { href: '/ad-durus-al-muhimma/', icon: 'school', label: t('The important lessons', 'الدروس المهمة', 'Les leçons importantes') },
                    { href: '/adab-talab-al-ilm/', icon: 'auto_stories', label: t('The etiquette of seeking knowledge', 'آداب طلب العلم', 'Les règles de la quête du savoir') }
                ] }
            ]
        }
    ]
};

makeGuideApp('path', DOC, { ar: 'طريق المتعلّم', en: 'The learner’s path', fr: 'Le chemin de l’apprenant' }, { saveProgress });
