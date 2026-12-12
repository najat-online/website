import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './arqam-alwan.js';

// Numbers and colours in Arabic for children (<arqam-alwan>), then a word for parents.
const DOC = {
    lead: t('Count from zero to ten and learn the colours in Arabic. Tap a card to hear it, then try the quiz!',
        'عُدّ من الصفر إلى العشرة وتعلّم الألوان بالعربية. اضغط على البطاقة لتسمعها، ثم جرّب الاختبار!',
        'Compte de zéro à dix et apprends les couleurs en arabe. Touche une carte pour l’entendre, puis essaie le quiz !'),
    sections: [
        {
            id: 'learn', icon: 'palette', title: t('Learn and play', 'تعلّم والعب', 'Apprendre et jouer'),
            blocks: [{ html: html`<arqam-alwan></arqam-alwan>` }]
        },
        {
            id: 'parents', icon: 'family_restroom', title: t('For parents', 'للأهل', 'Pour les parents'),
            blocks: [
                { list: [
                    t('Arabic digits (٠١٢٣…) are the ones the mushaf uses for verse numbers: point them out together.', 'الأرقام (٠١٢٣…) هي التي يكتب بها المصحف أرقام الآيات: أشيروا إليها معًا.', 'Les chiffres arabes (٠١٢٣…) sont ceux du mushaf pour les numéros de versets : montrez-les ensemble.'),
                    t('Count things around the house in Arabic: steps, dates, spoons.', 'عُدّوا الأشياء في البيت بالعربية: الدرج، التمرات، الملاعق.', 'Comptez en arabe les choses de la maison : marches, dattes, cuillères.'),
                    t('If your device has no Arabic voice, say the words yourself: your voice is the best teacher.', 'إن لم يكن في جهازك صوت عربي فانطق الكلمات بنفسك: صوتك أفضل معلّم.', 'Si ton appareil n’a pas de voix arabe, dis les mots toi-même : ta voix est le meilleur professeur.')
                ] },
                { links: [
                    { href: '/al-huruf-al-arabiyya/', icon: 'abc', label: t('Arabic letters', 'الحروف العربية', 'Les lettres arabes') },
                    { href: '/lubat-adh-dhakira/', icon: 'extension', label: t('Memory game', 'لعبة الذاكرة', 'Jeu de mémoire') }
                ] }
            ]
        }
    ]
};

makeGuideApp('arqam', DOC, { ar: 'الأرقام والألوان', en: 'Numbers and colours', fr: 'Nombres et couleurs' }, { saveProgress });
