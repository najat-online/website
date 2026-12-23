import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Sneezing and yawning: what to say and answer, when not to answer, the manners (covering, lowering the voice),
// sneezing again and again, a non-Muslim who sneezes, and yawning. Hadith numbers checked in /api/hadith; Muslim
// by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Two small moments of the day, and the Sunnah gives each its words: a sneeze becomes praise and duʿa between two Muslims, and a yawn is held back.',
        'لحظتان صغيرتان في اليوم، وللسنة في كل منهما أدب: يصير العطاس حمدًا ودعاءً بين مسلمَين، ويُكظم التثاؤب.',
        'Deux petits moments de la journée, et la Sunna donne à chacun ses mots : un éternuement devient louange et invocation entre deux musulmans, et un bâillement se retient.'),
    sections: [
        {
            id: 'sneeze', icon: 'air', title: t('When you sneeze', 'إذا عطست', 'Quand tu éternues'),
            blocks: [
                H('“When one of you sneezes, let him say al-ḥamdu lillāh. Let his brother or companion say to him yarḥamuka Allāh. When he says yarḥamuka Allāh to him, let him say yahdīkumu Allāhu wa yuṣliḥu bālakum.”',
                    '«إِذَا عَطَسَ أَحَدُكُمْ فَلْيَقُلْ: الْحَمْدُ لِلَّهِ، وَلْيَقُلْ لَهُ أَخُوهُ أَوْ صَاحِبُهُ: يَرْحَمُكَ اللَّهُ، فَإِذَا قَالَ لَهُ: يَرْحَمُكَ اللَّهُ، فَلْيَقُلْ: يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ».',
                    '« Quand l’un de vous éternue, qu’il dise al-hamdou lillâh. Que son frère ou son compagnon lui dise yarhamouka Allâh. Quand il lui dit yarhamouka Allâh, qu’il réponde yahdîkoumou Allâhou wa youslihou bâlakoum. »',
                    t('Bukhari 6224 (Abu Hurayra)', 'البخاري ٦٢٢٤ (أبو هريرة)', 'Boukhari 6224 (Abou Hourayra)')),
                { steps: [
                    { title: t('The one who sneezes', 'العاطس', 'Celui qui éternue'), text: t('«الْحَمْدُ لِلَّهِ» — All praise is for Allah.', '«الْحَمْدُ لِلَّهِ».', '«الْحَمْدُ لِلَّهِ» — La louange est à Allah.') },
                    { title: t('The one who hears', 'السامع', 'Celui qui entend'), text: t('«يَرْحَمُكَ اللَّهُ» — May Allah have mercy on you.', '«يَرْحَمُكَ اللَّهُ».', '«يَرْحَمُكَ اللَّهُ» — Qu’Allah te fasse miséricorde.') },
                    { title: t('The one who sneezed replies', 'ويردّ العاطس', 'Celui qui a éternué répond'), text: t('«يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ» — May Allah guide you and set your affairs right.', '«يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ».', '«يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ» — Qu’Allah vous guide et améliore votre état.') }
                ] },
                H('“Allah loves sneezing and dislikes yawning. When one sneezes and praises Allah, it is a right on every Muslim who hears him to say yarḥamuka Allāh.”',
                    '«إِنَّ اللَّهَ يُحِبُّ الْعُطَاسَ، وَيَكْرَهُ التَّثَاؤُبَ، فَإِذَا عَطَسَ فَحَمِدَ اللَّهَ فَحَقٌّ عَلَى كُلِّ مُسْلِمٍ سَمِعَهُ أَنْ يُشَمِّتَهُ».',
                    '« Allah aime l’éternuement et déteste le bâillement. Quand quelqu’un éternue et loue Allah, c’est un droit sur tout musulman qui l’entend de lui dire yarhamouka Allâh. »',
                    t('Bukhari 6223 (Abu Hurayra)', 'البخاري ٦٢٢٣ (أبو هريرة)', 'Boukhari 6223 (Abou Hourayra)'))
            ]
        },
        {
            id: 'cases', icon: 'help', title: t('Particular cases', 'حالات خاصة', 'Cas particuliers'),
            blocks: [
                { qa: [
                    { q: t('He did not say al-ḥamdu lillāh?', 'لم يقل: الحمد لله؟', 'Il n’a pas dit al-hamdou lillâh ?'), a: t('Then do not answer: “If he praises Allah, answer him; if he does not, do not answer him” (Muslim 2992). You may gently remind him, especially a child.', 'فلا تشمّته: «فَإِنْ لَمْ يَحْمَدِ اللَّهَ فَلَا تُشَمِّتُوهُ» (مسلم ٢٩٩٢). ولك أن تذكّره برفق، ولا سيما الصغير.', 'Alors ne réponds pas : « S’il loue Allah, répondez-lui ; s’il ne le fait pas, ne lui répondez pas » (Mouslim 2992). Tu peux le lui rappeler avec douceur, surtout un enfant.') },
                    { q: t('He keeps sneezing?', 'تكرر عطاسه؟', 'Il éternue sans arrêt ?'), a: t('Answer up to three times; after that it is a cold, and you may say instead “may Allah heal you” (Abu Dawud 5034).', 'شمّته ثلاثًا، فما زاد فهو زكام، ولك أن تدعو له بالعافية (أبو داود ٥٠٣٤).', 'Réponds jusqu’à trois fois ; au-delà, c’est un rhume, et tu peux dire plutôt « qu’Allah te guérisse » (Abou Daoud 5034).') },
                    { q: t('A non-Muslim sneezes?', 'عطس غير مسلم؟', 'Un non-musulman éternue ?'), a: t('Some Jews used to sneeze near the Prophet ﷺ hoping he would say “may Allah have mercy on you”; he said to them: «يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ» — may Allah guide you and set your affairs right (Abu Dawud 5038).', 'كان بعض اليهود يتعاطسون عند النبي ﷺ رجاء أن يقول: يرحمكم الله، فكان يقول: «يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ» (أبو داود ٥٠٣٨).', 'Des juifs éternuaient près du Prophète ﷺ en espérant qu’il dise « qu’Allah vous fasse miséricorde » ; il leur disait : «يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ» — qu’Allah vous guide et améliore votre état (Abou Daoud 5038).') },
                    { q: t('Sneezing during the prayer?', 'العطاس في الصلاة؟', 'Éternuer pendant la prière ?'), a: t('Say al-ḥamdu lillāh quietly to yourself; those praying next to you do not answer.', 'يحمد الله في نفسه سرًّا، ولا يشمّته من يصلي بجانبه.', 'Dis al-hamdou lillâh à voix basse pour toi ; ceux qui prient à côté ne répondent pas.') },
                    { q: t('During the Friday sermon?', 'أثناء خطبة الجمعة؟', 'Pendant le sermon du vendredi ?'), a: t('Praise Allah quietly; the listeners do not answer aloud, since speaking during the khutba is not allowed.', 'يحمد الله سرًّا، ولا يشمّته السامعون جهرًا، لأن الكلام والخطيب يخطب منهي عنه.', 'Loue Allah à voix basse ; les auditeurs ne répondent pas à voix haute, car parler pendant la khoutba n’est pas permis.') }
                ] }
            ]
        },
        {
            id: 'manners', icon: 'sick', title: t('Manners of sneezing', 'آداب العطاس', 'Les manières d’éternuer'),
            blocks: [
                { p: t('When the Prophet ﷺ sneezed, he put his hand or his garment over his mouth and lowered his voice (Abu Dawud 5029). Today: a tissue or the elbow, then wash your hands; turn away from people and food.',
                    'كان ﷺ إذا عطس وضع يده أو ثوبه على فيه وخفض بها صوته (أبو داود ٥٠٢٩). واليوم: منديل أو المرفق ثم غسل اليدين، والالتفات عن الناس والطعام.',
                    'Quand le Prophète ﷺ éternuait, il mettait sa main ou son vêtement sur sa bouche et baissait la voix (Abou Daoud 5029). Aujourd’hui : un mouchoir ou le coude, puis se laver les mains ; se détourner des gens et de la nourriture.') }
            ]
        },
        {
            id: 'yawn', icon: 'bedtime', title: t('Yawning', 'التثاؤب', 'Le bâillement'),
            blocks: [
                H('“When one of you yawns, let him hold his hand over his mouth, for Shaytan enters.”', '«إِذَا تَثَاوَبَ أَحَدُكُمْ فَلْيُمْسِكْ بِيَدِهِ عَلَى فِيهِ، فَإِنَّ الشَّيْطَانَ يَدْخُلُ».', '« Quand l’un de vous bâille, qu’il mette sa main sur sa bouche, car le Chaytan entre. »', t('Muslim 2995 (Abu Saʿid)', 'مسلم ٢٩٩٥ (أبو سعيد)', 'Mouslim 2995 (Abou Saʿid)')),
                { list: [
                    t('Hold it back as much as you can (Bukhari 6223).', 'اكظمه ما استطعت (البخاري ٦٢٢٣).', 'Retiens-le autant que possible (Boukhari 6223).'),
                    t('Cover the mouth with the hand, and do not say “haa” aloud: Shaytan laughs at it (Bukhari 6223).', 'غطّ فمك بيدك، ولا تقل «هاه» بصوت، فإن الشيطان يضحك منه (البخاري ٦٢٢٣).', 'Couvre la bouche avec la main, et ne dis pas « haa » à voix haute : le Chaytan en rit (Boukhari 6223).'),
                    t('Nothing is said after a yawn: seeking refuge then is not from the Sunnah.', 'ولا يُقال بعد التثاؤب شيء، والاستعاذة عنده ليست من السنة.', 'Rien ne se dit après un bâillement : demander refuge à ce moment ne fait pas partie de la Sunna.'),
                    t('Yawning is a sign of heaviness and laziness: a little less food and enough sleep help.', 'والتثاؤب علامة ثقل وكسل، ويعين عليه تخفيف الطعام وأخذ قسط من النوم.', 'Le bâillement est un signe de lourdeur et de paresse : un peu moins manger et assez dormir aident.')
                ] },
                { links: [{ href: '/adab-at-tariq/', icon: 'signpost', label: t('The road and the greeting', 'آداب الطريق والسلام', 'La route et la salutation') }, { href: '/adab-al-atfal/', icon: 'emoji_emotions', label: t('Manners for kids', 'آداب للأطفال', 'Les bonnes manières pour enfants') }] }
            ]
        }
    ]
};

makeGuideApp('atas', DOC, { ar: 'العطاس والتثاؤب', en: 'Sneezing and yawning', fr: 'L’éternuement et le bâillement' }, { saveProgress });
