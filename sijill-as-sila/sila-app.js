import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './sila-log.js';

// Keeping in touch (سجلّ صلة الرحم): the private list of relatives with whose turn it is (<sila-log>), then the
// reward of keeping ties, that it means going to those who cut you off, and easy ways to do it. Hadith numbers
// checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('A call takes two minutes, yet weeks pass without one. Put your relatives here with how often you want to reach them, and the site tells you whose turn it is.',
        'المكالمة تأخذ دقيقتين، وتمرّ الأسابيع دونها. ضع أقاربك هنا مع كل كم تريد أن تتواصل معهم، ويخبرك الموقع بمن حان دوره.',
        'Un appel prend deux minutes, et pourtant des semaines passent sans. Mets ici tes proches avec la fréquence voulue, et le site te dit à qui c’est le tour.'),
    sections: [
        {
            id: 'list', icon: 'diversity_1', title: t('My family', 'أقاربي', 'Ma famille'),
            blocks: [{ html: html`<sila-log></sila-log>` }]
        },
        {
            id: 'reward', icon: 'favorite', title: t('Its reward', 'فضلها', 'Sa récompense'),
            blocks: [
                H('“Whoever would like his provision to be made abundant and his life to be extended, let him keep the ties of kinship.”',
                    '«مَنْ سَرَّهُ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، أَوْ يُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ».',
                    '« Que celui qui aimerait que sa subsistance soit élargie et sa vie prolongée entretienne les liens de parenté. »',
                    t('Bukhari 5986', 'البخاري ٥٩٨٦', 'Boukhari 5986')),
                H('“The one who cuts the ties of kinship will not enter Paradise.”',
                    '«لَا يَدْخُلُ الْجَنَّةَ قَاطِعٌ».',
                    '« N’entrera pas au Paradis celui qui rompt les liens. »',
                    t('Bukhari 5984, Muslim 2556', 'البخاري ٥٩٨٤، مسلم ٢٥٥٦', 'Boukhari 5984, Mouslim 2556'))
            ]
        },
        {
            id: 'first', icon: 'call', title: t('Be the first', 'كن البادئ', 'Sois le premier'),
            blocks: [
                H('“The one who keeps ties is not the one who returns the favour; the one who keeps ties is the one who, when the tie is cut, joins it again.”',
                    '«لَيْسَ الْوَاصِلُ بِالْمُكَافِئِ، وَلَكِنِ الْوَاصِلُ الَّذِي إِذَا قُطِعَتْ رَحِمُهُ وَصَلَهَا».',
                    '« Celui qui entretient les liens n’est pas celui qui rend la pareille, mais celui qui, quand le lien est rompu, le renoue. »',
                    t('Bukhari 5991', 'البخاري ٥٩٩١', 'Boukhari 5991')),
                { list: [
                    t('Start with the closest: parents, then brothers and sisters, grandparents, then uncles, aunts and their children.', 'ابدأ بالأقرب: الوالدين، ثم الإخوة والأخوات والأجداد، ثم الأعمام والعمات والأخوال والخالات وأبنائهم.', 'Commence par les plus proches : les parents, puis frères et sœurs, grands-parents, puis oncles, tantes et leurs enfants.'),
                    t('Each in their own way: a visit for those near, a call for those far, a message to say you thought of them.', 'لكلٍّ ما يناسبه: زيارة للقريب، ومكالمة للبعيد، ورسالة تقول فيها إنك تذكّرته.', 'À chacun sa manière : une visite pour ceux qui sont près, un appel pour ceux qui sont loin, un message pour dire qu’on a pensé à eux.'),
                    t('Ask about their health and their children, help with what you can, and pray for them by name.', 'اسأل عن صحتهم وأولادهم، وأعن بما تستطيع، وادعُ لهم بأسمائهم.', 'Demande des nouvelles de leur santé et de leurs enfants, aide si tu peux, et prie pour eux par leur nom.'),
                    t('Visit the sick among them: it has its own reward.', 'عُد مريضهم، فلعيادة المريض أجرها.', 'Rends visite à leurs malades : cela a sa propre récompense.')
                ] },
                { links: [
                    { href: '/silat-ar-rahim/', icon: 'family_restroom', label: t('Ties of kinship', 'صلة الرحم', 'Les liens de parenté') },
                    { href: '/birr-al-walidayn/', icon: 'elderly', label: t('Kindness to parents', 'بر الوالدين', 'La bonté envers les parents') },
                    { href: '/iyadat-al-marid/', icon: 'healing', label: t('Visiting the sick', 'عيادة المريض', 'Visiter le malade') },
                    { href: '/daawati/', icon: 'front_hand', label: t('My duʿa list', 'دعواتي', 'Mes invocations') }
                ] }
            ]
        }
    ]
};

makeGuideApp('silalog', DOC, { ar: 'سجلّ صلة الرحم', en: 'Keeping in touch', fr: 'Garder le lien' }, { saveProgress });
