import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './sadaqa-log.js';

// My sadaqa log (سجلّ صدقاتي): the private log (<sadaqa-log>), then regularity, giving in secret, and that small gifts
// count. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Write down what you give (money, food, an hour of help, a smile) and choose a regular day: a small sadaqa kept up is better than a large one now and then.',
        'سجّل ما تتصدّق به (مالًا أو طعامًا أو ساعة عون أو تبسّمًا) واختر يومًا ثابتًا: صدقة قليلة دائمة خير من كثيرة منقطعة.',
        'Note ce que tu donnes (argent, nourriture, une heure d’aide, un sourire) et choisis un jour régulier : une petite aumône constante vaut mieux qu’une grande de temps en temps.'),
    sections: [
        {
            id: 'log', icon: 'receipt_long', title: t('My log', 'سجلّي', 'Mon journal'),
            blocks: [{ html: html`<sadaqa-log></sadaqa-log>` }]
        },
        {
            id: 'regular', icon: 'event_repeat', title: t('A little, but always', 'قليل دائم', 'Peu, mais toujours'),
            blocks: [
                H('“The most beloved of deeds to Allah are the most regular, even if they are few.”',
                    '«أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ».',
                    '« Les actes les plus aimés d’Allah sont les plus réguliers, même s’ils sont peu nombreux. »',
                    t('Bukhari 6464, Muslim 783', 'البخاري ٦٤٦٤، مسلم ٧٨٣', 'Boukhari 6464, Mouslim 783')),
                H('“Protect yourselves from the Fire, even with half a date.”',
                    '«اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ».',
                    '« Protégez-vous du Feu, ne serait-ce qu’avec une moitié de datte. »',
                    t('Bukhari 1417', 'البخاري ١٤١٧', 'Boukhari 1417')),
                H('“Every day the servants wake, two angels come down. One says: O Allah, give the one who spends a replacement. The other says: O Allah, give the one who withholds ruin.”',
                    '«مَا مِنْ يَوْمٍ يُصْبِحُ الْعِبَادُ فِيهِ إِلَّا مَلَكَانِ يَنْزِلَانِ، فَيَقُولُ أَحَدُهُمَا: اللَّهُمَّ أَعْطِ مُنْفِقًا خَلَفًا، وَيَقُولُ الْآخَرُ: اللَّهُمَّ أَعْطِ مُمْسِكًا تَلَفًا».',
                    '« Pas un jour où les serviteurs se lèvent sans que deux anges ne descendent. L’un dit : Ô Allah, donne à celui qui dépense une compensation. L’autre dit : Ô Allah, donne à celui qui retient la perte. »',
                    t('Bukhari 1442, Muslim 1010', 'البخاري ١٤٤٢، مسلم ١٠١٠', 'Boukhari 1442, Mouslim 1010')),
                { tip: t('On the day you choose, «Now» reminds you until you have given something that week.', 'في اليوم الذي تختاره، يذكّرك «الآن» حتى تتصدّق بشيء في ذلك الأسبوع.', 'Le jour que tu choisis, « Maintenant » te le rappelle jusqu’à ce que tu aies donné quelque chose dans la semaine.'), icon: 'notifications' }
            ]
        },
        {
            id: 'secret', icon: 'visibility_off', title: t('In secret', 'في السرّ', 'En secret'),
            blocks: [
                H('Among the seven whom Allah shades on the Day when there is no shade but His: “a man who gives in charity and hides it, so that his left hand does not know what his right hand gives.”',
                    'من السبعة الذين يظلّهم الله في ظلّه يوم لا ظلّ إلا ظلّه: «وَرَجُلٌ تَصَدَّقَ بِصَدَقَةٍ فَأَخْفَاهَا حَتَّى لَا تَعْلَمَ شِمَالُهُ مَا تُنْفِقُ يَمِينُهُ».',
                    'Parmi les sept qu’Allah ombrage le Jour où il n’y a d’ombre que la Sienne : « un homme qui donne une aumône et la cache, au point que sa main gauche ignore ce que donne sa droite. »',
                    t('Bukhari 1423', 'البخاري ١٤٢٣', 'Boukhari 1423')),
                { p: t('That is why the log stays on your device only. It is for you: to see whether you keep it up, never to remind anyone of what you gave («لَا تُبْطِلُوا صَدَقَاتِكُمْ بِالْمَنِّ وَالْأَذَىٰ», 2:264).',
                    'ولهذا يبقى السجلّ على جهازك وحده. هو لك: لترى مداومتك، لا لتمنّ على أحد بما أعطيت («لَا تُبْطِلُوا صَدَقَاتِكُمْ بِالْمَنِّ وَالْأَذَىٰ»، البقرة: ٢٦٤).',
                    'C’est pourquoi le journal reste sur ton appareil seulement. Il est pour toi : voir si tu persévères, jamais rappeler à quelqu’un ce que tu lui as donné («لَا تُبْطِلُوا صَدَقَاتِكُمْ بِالْمَنِّ وَالْأَذَىٰ», 2:264).') }
            ]
        },
        {
            id: 'never', icon: 'trending_up', title: t('It never decreases', 'ما نقصت صدقة من مال', 'Elle ne diminue jamais'),
            blocks: [
                H('“Charity does not decrease wealth.”', '«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ».', '« L’aumône ne diminue pas les biens. »', t('Muslim 2588', 'مسلم ٢٥٨٨', 'Mouslim 2588')),
                H('“When a person dies, his deeds end except for three: an ongoing charity, knowledge that benefits, or a righteous child who prays for him.”',
                    '«إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ».',
                    '« Quand l’homme meurt, ses œuvres s’arrêtent sauf trois : une aumône continue, une science utile, ou un enfant vertueux qui prie pour lui. »',
                    t('Muslim 1631', 'مسلم ١٦٣١', 'Mouslim 1631')),
                { links: [
                    { href: '/as-sadaqa/', icon: 'volunteer_activism', label: t('Sadaqa', 'الصدقة', 'L’aumône') },
                    { href: '/as-sadaqa-al-jariya/', icon: 'water_drop', label: t('Ongoing charity', 'الصدقة الجارية', 'L’aumône continue') },
                    { href: '/hawl-az-zakat/', icon: 'event_repeat', label: t('My zakat year', 'حول الزكاة', 'Mon année de zakat') },
                    { href: '/hasad-al-usbu/', icon: 'insights', label: t('The week’s harvest', 'حصاد الأسبوع', 'La récolte de la semaine') }
                ] }
            ]
        }
    ]
};

makeGuideApp('sadaqalog', DOC, { ar: 'سجلّ صدقاتي', en: 'My sadaqa log', fr: 'Mon journal d’aumônes' }, { saveProgress });
