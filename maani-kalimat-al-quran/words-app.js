import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './quran-words.js';

// The whole Quran word by word (<quran-words>), a juz at a time, explained with Tafsir al-Jalalayn, then how to use it.
const DOC = {
    lead: t('The whole Quran, understood word by word. Pick a juz, then a surah: each verse is followed by its words and their meaning from Tafsir al-Jalalayn.',
        'القرآن كله، تفهمه كلمة كلمة. اختر جزءًا ثم سورة: تجد بعد كل آية كلماتها ومعانيها من تفسير الجلالين.',
        'Le Coran entier, compris mot à mot. Choisis un juz, puis une sourate : chaque verset est suivi de ses mots et de leur sens d’après le Tafsir al-Jalalayn.'),
    sections: [
        {
            id: 'words', icon: 'translate', title: t('Word by word', 'كلمة كلمة', 'Mot à mot'),
            blocks: [{ html: html`<quran-words></quran-words>` }]
        },
        {
            id: 'how', icon: 'lightbulb', title: t('How to use it', 'كيف تستفيد منه', 'Comment l’utiliser'),
            blocks: [
                { verse: [38, 29] },
                { list: [
                    t('Read the meanings of your daily portion before you read it: you will recite with understanding.', 'اقرأ معاني وردك اليومي قبل أن تقرأه، فتتلوه وأنت تفهم.', 'Lis le sens de ta portion du jour avant de la réciter : tu réciteras en comprenant.'),
                    t('Before you pray, read the meanings of what you will recite in it.', 'قبل الصلاة اقرأ معاني ما ستقرؤه فيها.', 'Avant de prier, lis le sens de ce que tu vas y réciter.'),
                    t('Use “Test myself” to check the words you know, a surah at a time.', 'استعمل «اختبر نفسي» لتتحقّق مما تعرف من الكلمات، سورة بعد سورة.', 'Utilise « Me tester » pour vérifier les mots que tu connais, une sourate à la fois.'),
                    t('al-Jalalayn is a short classical tafsir: for more, open the full tafsir of the verse.', 'الجلالين تفسير مختصر، وللتوسّع افتح التفسير الكامل للآية.', 'al-Jalalayn est un tafsir classique concis : pour aller plus loin, ouvre le tafsir complet du verset.')
                ] },
                { links: [
                    { href: '/maani-kalimat-amma/', icon: 'translate', label: t('Juz ʿAmma word by word', 'معاني كلمات جزء عمّ', 'Juz ʿAmma mot à mot') },
                    { href: '/at-tafsir/', icon: 'menu_book', label: t('Tafsir', 'التفسير', 'Tafsir') },
                    { href: '/al-kalimat-al-mia/', icon: 'style', label: t('The 100 most frequent words', 'الكلمات المئة الأكثر تكرارًا', 'Les 100 mots les plus fréquents') }
                ] }
            ]
        }
    ]
};

makeGuideApp('quranwords', DOC, { ar: 'معاني كلمات القرآن', en: 'The Quran word by word', fr: 'Le Coran mot à mot' }, { saveProgress });
