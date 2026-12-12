import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './shukr-journal.js';

// Gratitude: a journal of three blessings a day (<shukr-journal>), then what shukr is: with the heart, the
// tongue and the limbs, looking at those below you, thanking people, and the duʿa for it. Hadith numbers
// checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“If you are grateful, I will surely increase you” (14:7). Write three blessings each day: within a few weeks you see Allah’s favours everywhere.',
        '«لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ» (إبراهيم: ٧). اكتب ثلاث نعم كل يوم: وبعد أسابيع قليلة ترى نعم الله في كل مكان.',
        '« Si vous êtes reconnaissants, J’augmenterai certes pour vous » (14:7). Écris trois bienfaits chaque jour : en quelques semaines, tu vois les faveurs d’Allah partout.'),
    sections: [
        {
            id: 'journal', icon: 'edit_note', title: t('My gratitude journal', 'دفتر الشكر', 'Mon journal de gratitude'),
            blocks: [{ html: html`<shukr-journal></shukr-journal>` }]
        },
        {
            id: 'what', icon: 'favorite', title: t('What shukr is', 'ما هو الشكر؟', 'Ce qu’est le chukr'),
            blocks: [
                { list: [
                    t('With the heart: knowing that every blessing is from Allah (16:53).', 'بالقلب: أن تعلم أن كل نعمة من الله (النحل: ٥٣).', 'Par le cœur : savoir que tout bienfait vient d’Allah (16:53).'),
                    t('With the tongue: praising Him and speaking of His favour (93:11).', 'باللسان: الحمد والتحدّث بالنعمة (الضحى: ١١).', 'Par la langue : Le louer et parler de Sa faveur (93:11).'),
                    t('With the limbs: using the blessing in obedience, not in disobedience (34:13).', 'بالجوارح: أن تستعمل النعمة في الطاعة لا في المعصية (سبأ: ١٣).', 'Par les membres : utiliser le bienfait dans l’obéissance, non dans la désobéissance (34:13).')
                ] },
                H('He ﷺ stood in prayer until his feet swelled. Asked why, when he was forgiven, he said: “Should I not be a grateful servant?”',
                    'قام ﷺ حتى تفطّرت قدماه، فقيل له: أتصنع هذا وقد غُفر لك؟ فقال: «أَفَلَا أُحِبُّ أَنْ أَكُونَ عَبْدًا شَكُورًا».',
                    'Il ﷺ priait debout jusqu’à ce que ses pieds enflent. Quand on lui demanda pourquoi, alors qu’il était pardonné, il dit : « Ne devrais-je pas aimer être un serviteur reconnaissant ? »',
                    t('Bukhari 4836', 'البخاري ٤٨٣٦', 'Boukhari 4836')),
                H('“How wonderful is the affair of the believer: all of it is good. If good befalls him he is grateful, and that is good for him; if harm befalls him he is patient, and that is good for him.”',
                    '«عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ… إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ».',
                    '« Quelle merveille que l’affaire du croyant : tout y est bien. Si un bien l’atteint, il est reconnaissant, et c’est un bien pour lui ; si un mal l’atteint, il patiente, et c’est un bien pour lui. »',
                    t('Muslim 2999', 'مسلم ٢٩٩٩', 'Mouslim 2999'))
            ]
        },
        {
            id: 'how', icon: 'checklist', title: t('Ways to be grateful', 'طرق الشكر', 'Façons d’être reconnaissant'),
            blocks: [
                { list: [
                    t('Look at those below you, not those above: “it is more fitting that you do not belittle Allah’s favour upon you” (Muslim 2963).', 'انظر إلى من هو أسفل منك لا إلى من فوقك: «فَهُوَ أَجْدَرُ أَنْ لَا تَزْدَرُوا نِعْمَةَ اللَّهِ عَلَيْكُمْ» (مسلم ٢٩٦٣).', 'Regarde ceux qui sont en dessous de toi, non au-dessus : « c’est plus à même de ne pas mépriser le bienfait d’Allah sur vous » (Mouslim 2963).'),
                    t('Praise Allah after eating and drinking: He is pleased with the servant who does so (Muslim 2734).', 'احمد الله بعد الأكل والشرب، فإن الله يرضى عن العبد يفعل ذلك (مسلم ٢٧٣٤).', 'Loue Allah après avoir mangé et bu : Il agrée le serviteur qui le fait (Mouslim 2734).'),
                    t('Thank people: “Whoever does not thank people does not thank Allah” (al-Tirmidhi 1954, graded sahih).', 'اشكر الناس: «مَنْ لَا يَشْكُرُ النَّاسَ لَا يَشْكُرُ اللَّهَ» (الترمذي ١٩٥٤، وصححه).', 'Remercie les gens : « Qui ne remercie pas les gens ne remercie pas Allah » (at-Tirmidhi 1954, jugé authentique).'),
                    t('Two blessings most people neglect: health and free time (Bukhari 6412). Use them before they go.', 'نعمتان مغبون فيهما كثير من الناس: الصحة والفراغ (البخاري ٦٤١٢). فاغتنمهما قبل زوالهما.', 'Deux bienfaits que la plupart négligent : la santé et le temps libre (Boukhari 6412). Profites-en avant qu’ils partent.'),
                    t('The prostration of thanks when good news comes.', 'سجود الشكر عند تجدّد نعمة أو اندفاع نقمة.', 'La prosternation de gratitude quand vient une bonne nouvelle.')
                ] },
                H('He ﷺ told Muʿadh: “I love you; do not leave saying after every prayer: O Allah, help me to remember You, thank You and worship You well.”',
                    'قال ﷺ لمعاذ: «وَاللَّهِ إِنِّي لَأُحِبُّكَ… لَا تَدَعَنَّ فِي دُبُرِ كُلِّ صَلَاةٍ تَقُولُ: اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ».',
                    'Il ﷺ dit à Mouʿadh : « Je t’aime ; ne manque pas de dire après chaque prière : Ô Allah, aide-moi à me souvenir de Toi, à Te remercier et à bien T’adorer. »',
                    t('Abu Dawud 1522, graded sahih by al-Albani', 'أبو داود ١٥٢٢، وصححه الألباني', 'Abou Daoud 1522, jugé authentique par al-Albani')),
                { links: [{ href: '/al-khawf-war-raja/', icon: 'balance', label: t('Fear and hope', 'الخوف والرجاء', 'La crainte et l’espoir') }] }
            ]
        }
    ]
};

makeGuideApp('shukr', DOC, { ar: 'الشكر', en: 'Gratitude', fr: 'La gratitude' }, { saveProgress });
