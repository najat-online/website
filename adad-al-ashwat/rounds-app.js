import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './rounds-counter.js';

// The counter of the rounds of tawaf and saʿi (<rounds-counter>), then how each is done from the Prophet's ﷺ hajj
// (Jabir's long hadith, Muslim 1218). Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('One big button counts your seven rounds of tawaf or of saʿi, so your heart stays on the remembrance. It keeps the count if the page closes.',
        'زر كبير يعدّ أشواطك السبعة في الطواف أو السعي، ليبقى قلبك مع الذكر. ويحفظ العدد إن أُغلقت الصفحة.',
        'Un grand bouton compte tes sept tours de tawaf ou de saʿy, pour que ton cœur reste au rappel. Il garde le compte si la page se ferme.'),
    sections: [
        {
            id: 'count', icon: 'cached', title: t('The counter', 'العدّاد', 'Le compteur'),
            blocks: [{ html: html`<rounds-counter></rounds-counter>` }]
        },
        {
            id: 'tawaf', icon: 'cached', title: t('The tawaf', 'الطواف', 'Le tawaf'),
            blocks: [
                { steps: [
                    { title: t('In wudu', 'على طهارة', 'En état de pureté'), text: t('Begin at the corner of the Black Stone, with the Kaʿba on your left.', 'ابدأ من ركن الحجر الأسود، والكعبة عن يسارك.', 'Commence au coin de la Pierre noire, la Kaʿba à ta gauche.') },
                    { title: t('Seven rounds', 'سبعة أشواط', 'Sept tours'), text: t('Each from the Black Stone back to it. In the arrival tawaf men walk briskly in the first three and walk in the rest (Muslim 1263).', 'كل شوط من الحجر إلى الحجر. وفي طواف القدوم يرمُل الرجل في الثلاثة الأولى ويمشي في الباقي (مسلم ١٢٦٣).', 'Chacun de la Pierre noire jusqu’à elle. Au tawaf d’arrivée, les hommes pressent le pas aux trois premiers et marchent aux autres (Mouslim 1263).') },
                    { title: t('Remember Allah', 'اذكر الله', 'Rappelle-toi d’Allah'), text: t('Say what you like of dhikr, duʿa and Quran: there is no set duʿa for each round.', 'قل ما شئت من الذكر والدعاء والقرآن، فليس لكل شوط دعاء مخصوص.', 'Dis ce que tu veux de dhikr, d’invocations et de Coran : il n’y a pas d’invocation fixée pour chaque tour.') },
                    { title: t('Two rakʿas', 'ركعتان', 'Deux rakʿas'), text: t('Then pray two rakʿas behind the Station of Ibrahim if you can, reciting al-Kafirun and al-Ikhlas (Muslim 1218).', 'ثم صلِّ ركعتين خلف مقام إبراهيم إن تيسّر، تقرأ فيهما الكافرون والإخلاص (مسلم ١٢١٨).', 'Puis prie deux rakʿas derrière la Station d’Ibrahim si tu peux, en récitant al-Kafiroun et al-Ikhlas (Mouslim 1218).') }
                ] },
                H('Between the two corners (the Yemeni corner and the Black Stone) he ﷺ would say: «رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ».',
                    'كان ﷺ يقول بين الركنين: «رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ».',
                    'Entre les deux coins (le coin yéménite et la Pierre noire) il ﷺ disait : «رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ».',
                    t('Abu Dawud 1892', 'أبو داود ١٨٩٢', 'Abou Dawoud 1892'))
            ]
        },
        {
            id: 'sai', icon: 'swap_horiz', title: t('The saʿi', 'السعي', 'Le saʿy'),
            blocks: [
                { verse: [2, 158] },
                { steps: [
                    { title: t('Begin at as-Safa', 'ابدأ بالصفا', 'Commence par as-Safa'), text: t('He ﷺ said «أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ», climbed it until he saw the House, faced the qibla, declared Allah’s oneness and greatness, and made duʿa (Muslim 1218).', 'قال ﷺ: «أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ»، فرقي الصفا حتى رأى البيت، فاستقبل القبلة فوحّد الله وكبّره ودعا (مسلم ١٢١٨).', 'Il ﷺ dit «أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ», monta jusqu’à voir la Maison, se tourna vers la qibla, proclama l’unicité et la grandeur d’Allah et invoqua (Mouslim 1218).') },
                    { title: t('Seven rounds', 'سبعة أشواط', 'Sept tours'), text: t('From as-Safa to al-Marwa is one, back is two: you end at al-Marwa. Men hurry between the two green markers (Bukhari 1644).', 'من الصفا إلى المروة شوط، والرجوع شوط ثانٍ، فتنتهي عند المروة. ويسعى الرجل بين العلمين الأخضرين (البخاري ١٦٤٤).', 'D’as-Safa à al-Marwa est un tour, le retour un deuxième : tu finis à al-Marwa. Les hommes pressent le pas entre les deux repères verts (Boukhari 1644).') },
                    { title: t('Then', 'ثم', 'Ensuite'), text: t('In ʿumra, shave or shorten the hair: you are out of ihram.', 'في العمرة احلق أو قصّر، وقد حللت.', 'En ʿomra, rase ou raccourcis les cheveux : tu sors de l’ihram.') }
                ] },
                { links: [
                    { href: '/al-umra/', icon: 'landscape', label: t('ʿUmra step by step', 'العمرة', 'La ʿomra') },
                    { href: '/al-hajj/', icon: 'landscape', label: t('Hajj', 'الحج', 'Le hajj') }
                ] }
            ]
        }
    ]
};

makeGuideApp('rounds', DOC, { ar: 'عدّاد الأشواط', en: 'Tawaf and saʿi counter', fr: 'Compteur de tawaf et de saʿy' }, { saveProgress });
