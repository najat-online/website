import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// al-Shamaʾil: how the Prophet ﷺ looked, then how he spoke, ate, slept and lived, each from an authentic
// hadith. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const C = (icon, en, ar, fr, ten, tar, tfr) => ({ icon, title: t(en, ar, fr), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('The Companions described him ﷺ so carefully that we can almost see him: his face, his walk, his smile, the way he ate and slept. To know him is to love him, and to love him is to follow him.',
        'وصفه الصحابة ﷺ وصفًا دقيقًا حتى كأنّنا نراه: وجهه ومشيته وابتسامته، وكيف كان يأكل وينام. ومن عرفه أحبّه، ومن أحبّه اتّبعه.',
        'Les Compagnons l’ont décrit ﷺ avec tant de soin qu’on croit presque le voir : son visage, sa démarche, son sourire, sa façon de manger et de dormir. Le connaître, c’est l’aimer, et l’aimer, c’est le suivre.'),
    sections: [
        {
            id: 'look', icon: 'face', title: t('How he looked', 'صفته الخَلْقية', 'Son apparence'),
            blocks: [
                H('Al-Baraʾ said: “The Messenger of Allah ﷺ was the most handsome of people in face and the best of them in character; he was neither very tall nor short.”',
                    'قال البراء: «كَانَ رَسُولُ اللَّهِ ﷺ أَحْسَنَ النَّاسِ وَجْهًا، وَأَحْسَنَهُ خَلْقًا، لَيْسَ بِالطَّوِيلِ الْبَائِنِ، وَلَا بِالْقَصِيرِ».',
                    'Al-Baraʾ dit : « Le Messager d’Allah ﷺ était le plus beau des hommes de visage et le meilleur de caractère ; il n’était ni très grand ni petit. »',
                    t('Bukhari 3549', 'البخاري ٣٥٤٩', 'Boukhari 3549')),
                { list: [
                    t('Of medium height, neither very tall nor short (Bukhari 3548).', 'ربعة من القوم، ليس بالطويل ولا بالقصير (البخاري ٣٥٤٨).', 'De taille moyenne, ni très grand ni petit (Boukhari 3548).'),
                    t('Of a bright, luminous colour; his sweat was like pearls, and his scent sweeter than musk (Muslim 2330).', 'أزهر اللون، كأن عرقه اللؤلؤ، وريحه أطيب من المسك (مسلم ٢٣٣٠).', 'D’un teint lumineux ; sa sueur était comme des perles, et son parfum plus doux que le musc (Mouslim 2330).'),
                    t('His palm was softer than silk (Bukhari 3561).', 'وكفّه ألين من الحرير (البخاري ٣٥٦١).', 'Sa paume était plus douce que la soie (Boukhari 3561).')
                ] }
            ]
        },
        {
            id: 'manner', icon: 'sentiment_satisfied', title: t('His manner', 'صفته الخُلُقية', 'Ses manières'),
            blocks: [
                { verse: [68, 4, 4] },
                { cards: [
                    C('record_voice_over', 'His speech', 'كلامه', 'Sa parole', 'He spoke so clearly that one who wished could count his words (Bukhari 3567).', 'كان يحدّث حديثًا لو عدّه العادّ لأحصاه (البخاري ٣٥٦٧).', 'Il parlait si distinctement qu’on aurait pu compter ses mots (Boukhari 3567).'),
                    C('visibility_off', 'His modesty', 'حياؤه', 'Sa pudeur', 'More modest than a virgin in her chamber; when he disliked something it showed on his face (Bukhari 3562).', 'أشدّ حياءً من العذراء في خدرها، فإذا رأى شيئًا يكرهه عُرف في وجهه (البخاري ٣٥٦٢).', 'Plus pudique qu’une jeune fille dans son alcôve ; quand il désapprouvait, cela se voyait sur son visage (Boukhari 3562).'),
                    C('balance', 'Choosing the easier', 'يختار الأيسر', 'Choisir le plus facile', 'Given a choice between two things, he chose the easier unless it was a sin, and he never took revenge for himself (Bukhari 3560).', 'ما خُيّر بين أمرين إلا اختار أيسرهما ما لم يكن إثمًا، وما انتقم لنفسه قط (البخاري ٣٥٦٠).', 'Entre deux choses, il choisissait la plus facile tant qu’elle n’était pas un péché, et ne se vengea jamais pour lui-même (Boukhari 3560).'),
                    C('back_hand', 'Gentle', 'رفقه', 'Sa douceur', 'He never struck anyone with his hand, neither a woman nor a servant (Muslim 2328).', 'ما ضرب بيده أحدًا قط، لا امرأة ولا خادمًا (مسلم ٢٣٢٨).', 'Il ne frappa jamais personne de sa main, ni femme ni serviteur (Mouslim 2328).')
                ] }
            ]
        },
        {
            id: 'day', icon: 'schedule', title: t('His day', 'يومه', 'Sa journée'),
            blocks: [
                { cards: [
                    C('restaurant', 'Eating', 'طعامه', 'Ses repas', 'He did not eat reclining (Bukhari 5398), and never criticised food: he ate what he liked and left what he did not (Bukhari 3563).', 'لا يأكل متكئًا (البخاري ٥٣٩٨)، وما عاب طعامًا قط: إن اشتهاه أكله وإلا تركه (البخاري ٣٥٦٣).', 'Il ne mangeait pas accoudé (Boukhari 5398), et ne critiqua jamais un plat : il mangeait ce qu’il aimait et laissait le reste (Boukhari 3563).'),
                    C('cottage', 'At home', 'في بيته', 'Chez lui', 'He served his family, and went out when the prayer came (Bukhari 676).', 'كان في مهنة أهله، فإذا حضرت الصلاة خرج إليها (البخاري ٦٧٦).', 'Il servait sa famille, et sortait quand venait la prière (Boukhari 676).'),
                    C('hotel', 'Sleeping', 'نومه', 'Son sommeil', 'He lay on his right side, saying «اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ…» (Bukhari 6315), and asked for light in his heart, sight and hearing (Bukhari 6316).', 'كان ينام على شقّه الأيمن ويقول: «اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ…» (البخاري ٦٣١٥)، ويسأل الله نورًا في قلبه وبصره وسمعه (البخاري ٦٣١٦).', 'Il se couchait sur le côté droit en disant «اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ…» (Boukhari 6315), et demandait une lumière dans son cœur, sa vue et son ouïe (Boukhari 6316).'),
                    C('mood', 'Smiling', 'تبسّمه', 'Son sourire', '“I never saw anyone smile more than the Messenger of Allah ﷺ” (al-Tirmidhi 3641).', '«مَا رَأَيْتُ أَحَدًا أَكْثَرَ تَبَسُّمًا مِنْ رَسُولِ اللَّهِ ﷺ» (الترمذي ٣٦٤١).', '« Je n’ai vu personne sourire plus que le Messager d’Allah ﷺ » (at-Tirmidhi 3641).')
                ] },
                { links: [{ href: '/mahabbat-an-nabi/', icon: 'favorite_border', label: t('Love of the Prophet ﷺ', 'محبة النبي ﷺ', 'L’amour du Prophète ﷺ') }, 
                    { href: '/as-sira-an-nabawiyya/', icon: 'auto_stories', label: t('The Sira', 'السيرة النبوية', 'La Sira') },
                    { href: '/mujizat-an-nabi/', icon: 'auto_awesome', label: t('His miracles ﷺ', 'معجزاته ﷺ', 'Ses miracles ﷺ') }
                ] }
            ]
        }
    ]
};

makeGuideApp('shamail', DOC, { ar: 'الشمائل المحمدية', en: 'The Prophet’s description ﷺ', fr: 'La description du Prophète ﷺ' }, { saveProgress });
