import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './memory-game.js';

// The memory game (<memory-game>): pictures and their Arabic words, then a word for parents.
const DOC = {
    lead: t('Turn two cards: if they match, they stay! Find each picture and its Arabic word, and learn new words as you play.',
        'اقلب بطاقتين: إذا تطابقتا بقيتا مكشوفتين! ابحث عن كل صورة وكلمتها العربية، وتعلّم كلمات جديدة وأنت تلعب.',
        'Retourne deux cartes : si elles vont ensemble, elles restent ! Trouve chaque image et son mot arabe, et apprends de nouveaux mots en jouant.'),
    sections: [
        {
            id: 'play', icon: 'extension', title: t('Play', 'العب', 'Jouer'),
            blocks: [{ html: html`<memory-game></memory-game>` }]
        },
        {
            id: 'parents', icon: 'family_restroom', title: t('For parents', 'للأهل', 'Pour les parents'),
            blocks: [
                { list: [
                    t('Say each Arabic word out loud when it is found, and ask your child to repeat it.', 'انطق كل كلمة عربية عند العثور عليها، واطلب من طفلك أن يكررها.', 'Dis chaque mot arabe à voix haute quand il est trouvé, et fais-le répéter.'),
                    t('Start with “Two pictures” for the little ones, then move to words.', 'ابدأ بـ«صورتان» للصغار، ثم انتقل إلى الكلمات.', 'Commence par « Deux images » pour les petits, puis passe aux mots.'),
                    t('A few minutes a day is enough: stop while it is still fun.', 'دقائق قليلة في اليوم تكفي: توقّف وهو ما زال ممتعًا.', 'Quelques minutes par jour suffisent : arrête tant que c’est encore amusant.')
                ] },
                { links: [
                    { href: '/al-arqam-wal-alwan/', icon: 'palette', label: t('Numbers and colours', 'الأرقام والألوان', 'Nombres et couleurs') },
                    { href: '/al-huruf-al-arabiyya/', icon: 'abc', label: t('Arabic letters', 'الحروف العربية', 'Les lettres arabes') }
                ] }
            ]
        }
    ]
};

makeGuideApp('memory', DOC, { ar: 'لعبة الذاكرة', en: 'Memory game', fr: 'Jeu de mémoire' }, { saveProgress });
