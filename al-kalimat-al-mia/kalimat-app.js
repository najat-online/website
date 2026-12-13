import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './top-words.js';

// The 100 most frequent words of the Quran (<top-words>): flashcards and the full list.
const DOC = {
    lead: t('A hundred words that make up almost half of the Quran’s words. Learn them a few a day, and you will recognise them in every page you read.',
        'مئة كلمة تشكّل قرابة نصف كلمات القرآن. تعلّم منها كل يوم قليلًا، فتعرفها في كل صفحة تقرؤها.',
        'Cent mots qui forment presque la moitié des mots du Coran. Apprenez-en quelques-uns par jour, et vous les reconnaîtrez à chaque page.'),
    sections: [
        { id: 'words', icon: 'style', title: t('The hundred words', 'الكلمات المئة', 'Les cent mots'), blocks: [{ html: html`<top-words></top-words>` }] },
        {
            id: 'how', icon: 'lightbulb', title: t('How to learn them', 'كيف تتعلّمها', 'Comment les apprendre'),
            blocks: [
                { list: [
                    t('Five new words a day: in three weeks you have them all.', 'خمس كلمات جديدة كل يوم: تتمّها في ثلاثة أسابيع.', 'Cinq mots nouveaux par jour : en trois semaines, vous les avez tous.'),
                    t('Each word is given in its dictionary form; in the Quran it takes other shapes (قال، يقول، قالوا، قل).', 'كل كلمة مذكورة بأصلها، وفي القرآن تأتي بصيغ أخرى (قال، يقول، قالوا، قل).', 'Chaque mot est donné sous sa forme de dictionnaire ; dans le Coran il prend d’autres formes (قال، يقول، قالوا، قل).'),
                    t('Then read the Juz ʿAmma word by word to see them in their verses.', 'ثم اقرأ معاني كلمات جزء عمّ لتراها في آياتها.', 'Puis lisez le Juz ʿAmma mot à mot pour les voir dans leurs versets.')
                ] },
                { links: [
                    { href: '/maani-kalimat-amma/', icon: 'translate', label: t('Juz ʿAmma word by word', 'معاني كلمات جزء عمّ', 'Juz ʿAmma mot à mot') },
                    { href: '/al-mujam-al-mufahras/', icon: 'sort_by_alpha', label: t('Index of the Quran’s words', 'المعجم المفهرس لألفاظ القرآن', 'Index des mots du Coran') }
                ] }
            ]
        }
    ]
};

makeGuideApp('kalimat', DOC, { ar: 'الكلمات المئة الأكثر ورودًا في القرآن', en: 'The 100 most frequent words of the Quran', fr: 'Les 100 mots les plus fréquents du Coran' }, { saveProgress });
