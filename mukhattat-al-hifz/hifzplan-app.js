import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './hifz-planner.js';
import './hifz-review.js';

// The memorisation planner (<hifz-planner>), then how to memorise and keep it: the merit, a method, the review,
// and what helps. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“And We have made the Quran easy to remember: is there anyone who will remember?” (54:17). A small portion every day, and a review that never stops, carries you to the end.',
        '«وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ» (القمر: ١٧). مقدار قليل كل يوم، ومراجعة لا تنقطع، توصلك إلى الختام.',
        '« Nous avons rendu le Coran facile à retenir : y a-t-il quelqu’un pour s’en souvenir ? » (54:17). Une petite portion chaque jour, et une révision qui ne s’arrête jamais, te mènent au bout.'),
    sections: [
        {
            id: 'plan', icon: 'event_available', title: t('My plan', 'خطتي', 'Mon plan'),
            blocks: [{ html: html`<hifz-planner></hifz-planner>` }]
        },
        {
            id: 'review', icon: 'event_repeat', title: t('My review schedule', 'جدول مراجعتي', 'Mon calendrier de révision'),
            blocks: [
                { p: t('What you memorised comes back for review on spaced days: a surah you recite well returns later and later, a shaky one comes back tomorrow. “Keep refreshing the Quran: it escapes faster than camels from their hobbles” (Bukhari 5033, Muslim 791).',
                    'تعود إليك السور التي حفظتها للمراجعة على أيام متباعدة: المتقنة تتأخر شيئًا فشيئًا، والمتعثّرة تعود غدًا. «تَعَاهَدُوا الْقُرْآنَ، فَوَالَّذِي نَفْسِي بِيَدِهِ لَهُوَ أَشَدُّ تَفَصِّيًا مِنَ الْإِبِلِ فِي عُقُلِهَا» (البخاري ٥٠٣٣، مسلم ٧٩١).',
                    'Ce que tu as mémorisé revient à réviser à des jours espacés : une sourate bien récitée revient de plus en plus tard, une sourate hésitante revient demain. « Entretenez le Coran : il s’échappe plus vite que les chameaux de leurs entraves » (Boukhari 5033, Mouslim 791).') },
                { html: html`<hifz-review></hifz-review>` }
            ]
        },
        {
            id: 'merit', icon: 'star', title: t('Its merit', 'فضله', 'Son mérite'),
            blocks: [
                H('“It will be said to the companion of the Quran: Recite and rise, and recite slowly as you used to in the world, for your rank is at the last verse you recite.”',
                    '«يُقَالُ لِصَاحِبِ الْقُرْآنِ: اقْرَأْ وَارْتَقِ، وَرَتِّلْ كَمَا كُنْتَ تُرَتِّلُ فِي الدُّنْيَا، فَإِنَّ مَنْزِلَتَكَ عِنْدَ آخِرِ آيَةٍ تَقْرَؤُهَا».',
                    '« On dira au compagnon du Coran : Récite et élève-toi, et psalmodie comme tu le faisais en ce monde, car ton rang est au dernier verset que tu réciteras. »',
                    t('al-Tirmidhi 2914, graded sahih', 'الترمذي ٢٩١٤، وصححه', 'at-Tirmidhi 2914, jugé authentique')),
                { p: t('“The best of you are those who learn the Quran and teach it” (Bukhari 5027). And the one who struggles has two rewards (Muslim 798).', '«خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ» (البخاري ٥٠٢٧). والذي يتتعتع فيه وهو عليه شاق له أجران (مسلم ٧٩٨).', '« Les meilleurs d’entre vous sont ceux qui apprennent le Coran et l’enseignent » (Boukhari 5027). Et celui qui peine a deux récompenses (Mouslim 798).') }
            ]
        },
        {
            id: 'method', icon: 'psychology', title: t('A method', 'طريقة', 'Une méthode'),
            blocks: [
                { steps: [
                    { title: t('Listen', 'استمع', 'Écoute'), text: t('Hear the portion from a good reciter several times, following the text.', 'استمع للمقطع من قارئ متقن مرات، وأنت تتابع المصحف.', 'Écoute la portion par un bon récitant plusieurs fois, en suivant le texte.') },
                    { title: t('Read it right', 'صحّح القراءة', 'Lis-la correctement'), text: t('Read it from the mushaf to a teacher or with care, so you do not memorise a mistake.', 'اقرأه من المصحف على معلّم أو بتأنٍّ، لئلا تحفظ خطأً.', 'Lis-la dans le mushaf devant un enseignant ou avec soin, pour ne pas mémoriser une erreur.') },
                    { title: t('Verse by verse', 'آية آية', 'Verset par verset'), text: t('Repeat each verse until you can say it without looking, then join it to the one before.', 'كرّر كل آية حتى تقولها غيبًا، ثم اربطها بما قبلها.', 'Répète chaque verset jusqu’à le dire sans regarder, puis relie-le au précédent.') },
                    { title: t('Use the same mushaf', 'مصحف واحد', 'Le même mushaf'), text: t('The picture of the page stays in your memory.', 'تبقى صورة الصفحة في ذاكرتك.', 'L’image de la page reste en mémoire.') },
                    { title: t('Recite it in prayer', 'صلِّ به', 'Récite-la en prière'), text: t('The new portion in the night or the Sunnah prayers fixes it.', 'قراءة الجديد في قيام الليل والسنن تثبّته.', 'La nouvelle portion dans la prière de nuit ou les Sunnas la fixe.') }
                ] }
            ]
        },
        {
            id: 'review', icon: 'replay', title: t('Review, always', 'المراجعة دائمًا', 'Réviser, toujours'),
            blocks: [
                H('“Keep refreshing the Quran, for by the One in whose hand is my soul, it escapes faster than camels from their hobbles.”',
                    '«تَعَاهَدُوا الْقُرْآنَ، فَوَالَّذِي نَفْسِي بِيَدِهِ لَهُوَ أَشَدُّ تَفَصِّيًا مِنَ الْإِبِلِ فِي عُقُلِهَا».',
                    '« Révisez le Coran, car par Celui qui tient mon âme dans Sa main, il s’échappe plus vite que les chameaux de leurs entraves. »',
                    t('Bukhari 5033', 'البخاري ٥٠٣٣', 'Boukhari 5033')),
                { list: [
                    t('Never memorise new before reviewing the recent.', 'لا تحفظ جديدًا قبل أن تراجع القريب.', 'Ne mémorise jamais du nouveau avant d’avoir révisé le récent.'),
                    t('Review more than you memorise: a smaller portion well kept beats a large one lost.', 'المراجعة أكثر من الحفظ: قليل محفوظ خير من كثير منسيّ.', 'Révise plus que tu ne mémorises : peu bien gardé vaut mieux que beaucoup perdu.'),
                    t('Recite to someone each week, and note the places where you hesitate.', 'سمّع لغيرك كل أسبوع، وسجّل مواضع التردد.', 'Récite à quelqu’un chaque semaine, et note les endroits où tu hésites.')
                ] },
                { links: [
                    { href: '/al-mushaf-al-muhaffiz/', icon: 'psychology', label: t('Memorise', 'المصحف المحفّظ', 'Mémoriser') },
                    { href: '/al-mutashabihat/', icon: 'compare_arrows', label: t('Look-alike verses', 'متشابهات الحفظ', 'Les versets semblables') },
                    { href: '/mukhattat-al-khatma/', icon: 'event_available', label: t('Khatma planner', 'مخطط الختمة', 'Planificateur de khatma') }
                ] }
            ]
        }
    ]
};

makeGuideApp('hifzplan', DOC, { ar: 'مخطط الحفظ', en: 'Memorisation planner', fr: 'Plan de mémorisation' }, { saveProgress });
