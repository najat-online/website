import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './amma-words.js';

// Juz ʿAmma word by word (<amma-words>), explained with Tafsir al-Jalalayn, then how to use it.
const DOC = {
    lead: t('The surahs you recite most, understood word by word. Pick a surah: each verse is followed by its words and their meaning from Tafsir al-Jalalayn.',
        'السور التي تقرؤها أكثر من غيرها، تفهمها كلمة كلمة. اختر سورة: تجد بعد كل آية كلماتها ومعانيها من تفسير الجلالين.',
        'Les sourates que tu récites le plus, comprises mot à mot. Choisis une sourate : chaque verset est suivi de ses mots et de leur sens d’après le Tafsir al-Jalalayn.'),
    sections: [
        {
            id: 'words', icon: 'translate', title: t('Word by word', 'كلمة كلمة', 'Mot à mot'),
            blocks: [{ html: html`<amma-words></amma-words>` }]
        },
        {
            id: 'how', icon: 'lightbulb', title: t('How to use it', 'كيف تستفيد منه', 'Comment l’utiliser'),
            blocks: [
                { list: [
                    t('Before you pray, read the meanings of the surah you will recite: your heart follows your tongue.', 'قبل الصلاة اقرأ معاني السورة التي ستقرؤها، فيتبع قلبك لسانك.', 'Avant de prier, lis le sens de la sourate que tu vas réciter : ton cœur suit ta langue.'),
                    t('Use “Test myself” to check the words you know, a surah at a time.', 'استعمل «اختبر نفسي» لتتحقّق مما تعرف من الكلمات، سورة بعد سورة.', 'Utilise « Me tester » pour vérifier les mots que tu connais, une sourate à la fois.'),
                    t('al-Jalalayn is a short classical tafsir: for more, open the full tafsir of the verse.', 'الجلالين تفسير مختصر، وللتوسّع افتح التفسير الكامل للآية.', 'al-Jalalayn est un tafsir classique concis : pour aller plus loin, ouvre le tafsir complet du verset.')
                ] },
                { links: [
                    { href: '/al-ajza-ath-thalatha/', icon: 'auto_stories', label: t('The last three juz', 'الأجزاء الثلاثة الأخيرة', 'Les trois derniers juz') },
                    { href: '/mukhattat-al-hifz/', icon: 'school', label: t('Memorisation planner', 'مخطط الحفظ', 'Plan de mémorisation') }
                ] }
            ]
        }
    ]
};

makeGuideApp('ammawords', DOC, { ar: 'معاني كلمات جزء عمّ', en: 'Juz ʿAmma word by word', fr: 'Juz ʿAmma mot à mot' }, { saveProgress });
