import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './my-notes.js';

// My reflections (دفتر التدبّر): the notes written beside verses in the Quran reader (<my-notes>), then why to reflect
// and a few questions to ask of a verse.
const DOC = {
    lead: t('Write beside a verse what it says to you, and find all your reflections here, by surah.',
        'اكتب بجانب الآية ما تقوله لك، وتجد هنا كل تدبّراتك مرتّبة بالسور.',
        'Écris à côté d’un verset ce qu’il te dit, et retrouve ici toutes tes méditations, par sourate.'),
    sections: [
        {
            id: 'notes', icon: 'edit_note', title: t('My reflections', 'تدبّراتي', 'Mes méditations'),
            blocks: [{ html: html`<my-notes></my-notes>` }]
        },
        {
            id: 'why', icon: 'lightbulb', title: t('Why reflect', 'لماذا التدبّر؟', 'Pourquoi méditer'),
            blocks: [
                { verse: [38, 29] },
                { verse: [47, 24] },
                { p: t('Reflection is the aim of the reading: to understand, to be moved, and to act. A few lines written down keep what a verse gave you, and show you, months later, how it changed you.',
                    'التدبّر غاية القراءة: أن تفهم، وأن يتأثر قلبك، وأن تعمل. وسطور قليلة تكتبها تحفظ ما أعطتك الآية، وتريك بعد أشهر كيف غيّرتك.',
                    'La méditation est le but de la lecture : comprendre, être touché, et agir. Quelques lignes écrites gardent ce qu’un verset t’a donné, et te montrent, des mois plus tard, comment il t’a changé.') }
            ]
        },
        {
            id: 'ask', icon: 'help', title: t('Questions to ask a verse', 'أسئلة تسألها للآية', 'Questions à poser à un verset'),
            blocks: [
                { list: [
                    t('What does it tell me about Allah: His names, His mercy, His power?', 'ماذا تخبرني عن الله: أسمائه ورحمته وقدرته؟', 'Que me dit-il d’Allah : Ses noms, Sa miséricorde, Sa puissance ?'),
                    t('Is there a command to follow or a thing to leave?', 'هل فيها أمر أفعله أو نهي أتركه؟', 'Y a-t-il un ordre à suivre ou une chose à laisser ?'),
                    t('Is there a promise to hope for or a warning to fear?', 'هل فيها وعد أرجوه أو وعيد أخافه؟', 'Y a-t-il une promesse à espérer ou un avertissement à craindre ?'),
                    t('Who is it about, and where am I among them?', 'عمّن تتحدث؟ وأين أنا منهم؟', 'De qui parle-t-il, et où suis-je parmi eux ?'),
                    t('What one thing will I do today because of it?', 'ما الشيء الواحد الذي سأفعله اليوم بسببها؟', 'Quelle chose ferai-je aujourd’hui grâce à lui ?')
                ] },
                { tip: t('Your reflections stay on this device and are part of the profile’s backup file.', 'تدبّراتك على هذا الجهاز، وهي ضمن ملف النسخة الاحتياطية في ملفّك.', 'Tes méditations restent sur cet appareil et font partie du fichier de sauvegarde du profil.'), icon: 'lock' },
                { links: [
                    { href: '/al-quran-al-karim/', icon: 'menu_book', label: t('The Quran', 'القرآن الكريم', 'Le Coran') },
                    { href: '/at-tafsir/', icon: 'auto_stories', label: t('Tafsir', 'التفسير', 'Le tafsir') },
                    { href: '/maani-kalimat-al-quran/', icon: 'translate', label: t('Word meanings', 'معاني الكلمات', 'Sens des mots') }
                ] }
            ]
        }
    ]
};

makeGuideApp('tadabbur', DOC, { ar: 'دفتر التدبّر', en: 'My reflections', fr: 'Mes méditations' }, { saveProgress });
