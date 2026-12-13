import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './hajj-checklist.js';

// The Hajj and ʿUmra checklist (قائمة الحاج والمعتمر): the list to tick (<hajj-checklist>), then the reward and a
// word on the kinds of Hajj. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('From the papers and the bag to the farewell tawaf: tick each step as you go, for ʿUmra or for Hajj.',
        'من الأوراق والحقيبة إلى طواف الوداع: علّم كل خطوة حين تنجزها، للعمرة أو للحج.',
        'Des papiers et du sac jusqu’au tawaf d’adieu : coche chaque étape au fur et à mesure, pour la ʿOumra ou le Hajj.'),
    sections: [
        {
            id: 'list', icon: 'checklist', title: t('My list', 'قائمتي', 'Ma liste'),
            blocks: [{ html: html`<hajj-checklist></hajj-checklist>` }]
        },
        {
            id: 'reward', icon: 'star', title: t('Its reward', 'فضله', 'Sa récompense'),
            blocks: [
                H('“An ʿUmra to the next ʿUmra expiates what is between them, and an accepted Hajj has no reward but Paradise.”',
                    '«الْعُمْرَةُ إِلَى الْعُمْرَةِ كَفَّارَةٌ لِمَا بَيْنَهُمَا، وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلَّا الْجَنَّةُ».',
                    '« Une ʿOumra à la suivante expie ce qui est entre elles, et le Hajj accepté n’a d’autre récompense que le Paradis. »',
                    t('Bukhari 1773, Muslim 1349', 'البخاري ١٧٧٣، مسلم ١٣٤٩', 'Boukhari 1773, Mouslim 1349')),
                H('“Hajj is ʿArafa.”', '«الْحَجُّ عَرَفَةُ».', '« Le Hajj, c’est ʿArafa. »', t('al-Tirmidhi 889, Abu Dawud 1949', 'الترمذي ٨٨٩، أبو داود ١٩٤٩', 'at-Tirmidhi 889, Abou Dawoud 1949'))
            ]
        },
        {
            id: 'kinds', icon: 'info', title: t('Tamattuʿ, qiran, ifrad', 'التمتع والقران والإفراد', 'Tamattouʿ, qiran, ifrad'),
            blocks: [
                { p: t('The list follows tamattuʿ, the most common today: an ʿUmra in the months of Hajj, out of ihram, then ihram again for Hajj on the 8th, with a hady. In qiran (ʿUmra and Hajj in one ihram, with a hady) and ifrad (Hajj alone), you stay in ihram from the miqat to the day of sacrifice. Follow your group’s scholar for the details of your case.',
                    'تتبع القائمة التمتع، وهو الأكثر اليوم: عمرة في أشهر الحج ثم التحلّل، ثم الإحرام بالحج يوم ٨ مع الهدي. وفي القران (العمرة والحج بإحرام واحد مع الهدي) والإفراد (الحج وحده) تبقى محرمًا من الميقات إلى يوم النحر. واتبع عالم حملتك في تفاصيل حالك.',
                    'La liste suit le tamattouʿ, le plus courant aujourd’hui : une ʿOumra dans les mois du Hajj, la sortie d’ihram, puis l’ihram du Hajj le 8, avec un hady. En qiran (ʿOumra et Hajj en un seul ihram, avec hady) et en ifrad (le Hajj seul), on reste en ihram du miqat au jour du sacrifice. Suis le savant de ton groupe pour les détails de ton cas.') },
                { links: [
                    { href: '/al-hajj/', icon: 'mosque', label: t('Hajj', 'الحج', 'Le Hajj') },
                    { href: '/al-umra/', icon: 'mosque', label: t('ʿUmra', 'العمرة', 'La ʿOumra') },
                    { href: '/adad-al-ashwat/', icon: 'cached', label: t('Tawaf and saʿi counter', 'عدّاد الأشواط', 'Compteur de tawaf et de saʿy') },
                    { href: '/ashr-dhil-hijja/', icon: 'event', label: t('The ten days of Dhu al-Hijja', 'عشر ذي الحجة', 'Les dix jours de Dhou al-Hijja') }
                ] }
            ]
        }
    ]
};

makeGuideApp('hajjcheck', DOC, { ar: 'قائمة الحاج والمعتمر', en: 'Hajj and ʿUmra checklist', fr: 'Liste du Hajj et de la ʿOumra' }, { saveProgress });
