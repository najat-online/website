import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// al-Salat al-Ibrahimiyya: the blessing on the Prophet ﷺ taught to the Companions (Bukhari 3370), said in
// the last sitting of the prayer; when and where to say it (the prayer, the funeral prayer, after the adhan, before a
// duʿa, Friday, his name, gatherings, the mosque), each with its source; and the virtue of sending blessings
// (33:56, Muslim 408).
const DOC = {
    lead: t('“How should we send blessings on you?” the Companions asked. The Prophet ﷺ taught them these words, which every Muslim says in each prayer.',
        '«كيف نصلي عليك؟» سأل الصحابة، فعلّمهم النبي ﷺ هذه الكلمات التي يقولها كل مسلم في كل صلاة.',
        '« Comment prier sur toi ? » demandèrent les Compagnons. Le Prophète ﷺ leur apprit ces mots, que chaque musulman dit à chaque prière.'),
    sections: [
        {
            id: 'words', icon: 'mosque', title: t('The words', 'نص الصلاة الإبراهيمية', 'Les mots'),
            blocks: [
                { hadith: { text: t('“O Allah, send blessings on Muhammad and the family of Muhammad, as You sent blessings on Ibrahim and the family of Ibrahim; You are Praiseworthy, Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim; You are Praiseworthy, Glorious.”',
                    '«اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ».',
                    '« Ô Allah, prie sur Mouhammad et la famille de Mouhammad comme Tu as prié sur Ibrahim et la famille d’Ibrahim ; Tu es Digne de louange, Glorieux. Ô Allah, bénis Mouhammad et la famille de Mouhammad comme Tu as béni Ibrahim et la famille d’Ibrahim ; Tu es Digne de louange, Glorieux. »'),
                    ref: t('Bukhari 3370 (Kaʿb ibn ʿUjra)', 'البخاري ٣٣٧٠ (كعب بن عجرة)', 'Boukhari 3370 (Kaʿb ibn ʿOujra)') } },
                { tip: t('It is said in the last sitting, after the tashahhud and before the salam. Other authentic wordings exist (Muslim 405, Bukhari 3369); any of them is enough.',
                    'تقال في التشهد الأخير بعد التشهد وقبل السلام، ولها صيغ أخرى صحيحة (مسلم ٤٠٥، البخاري ٣٣٦٩) تجزئ كل واحدة منها.',
                    'Elle se dit dans la dernière assise, après le tachahhoud et avant le salam. D’autres formules authentiques existent (Mouslim 405, Boukhari 3369) ; chacune suffit.') }
            ]
        },
        {
            id: 'when', icon: 'schedule', title: t('When and where to say it', 'متى وأين تقال', 'Quand et où la dire'),
            blocks: [
                { steps: [
                    { title: t('In every prayer, in the last sitting', 'في كل صلاة، في التشهد الأخير', 'À chaque prière, dans la dernière assise'),
                        text: t('After the tashahhud and before the salam (Bukhari 3370). The Shafiʿis and Hanbalis hold it a pillar of the prayer, the Hanafis and Malikis a Sunnah.',
                            'بعد التشهد وقبل السلام (البخاري ٣٣٧٠). وهي عند الشافعية والحنابلة ركن من أركان الصلاة، وعند الحنفية والمالكية سنة.',
                            'Après le tachahhoud et avant le salam (Boukhari 3370). Les chaféites et hanbalites la tiennent pour un pilier de la prière, les hanafites et malikites pour une sunna.') },
                    { title: t('In the funeral prayer, after the second takbir', 'في صلاة الجنازة، بعد التكبيرة الثانية', 'À la prière funéraire, après le deuxième takbir'),
                        text: t('“The Sunnah in the funeral prayer is to say takbir, recite the Mother of the Book, then send blessings on the Prophet ﷺ, then make sincere duʿa for the deceased” — Abu Umama ibn Sahl (al-Shafiʿi, al-Bayhaqi).',
                            '«السنة في الصلاة على الجنازة أن يكبّر، ثم يقرأ بأم القرآن، ثم يصلي على النبي ﷺ، ثم يخلص الدعاء للميت» — أبو أمامة بن سهل (الشافعي، البيهقي).',
                            '« La sunna dans la prière funéraire est de dire le takbir, de réciter la Mère du Livre, puis de prier sur le Prophète ﷺ, puis d’invoquer sincèrement pour le défunt » — Abou Oumama ibn Sahl (ach-Chafiʿi, al-Bayhaqi).') },
                    { title: t('After the adhan', 'بعد الأذان', 'Après l’adhan'),
                        text: t('“When you hear the muʾadhdhin, say what he says, then send blessings on me… then ask Allah for al-wasila for me” (Muslim 384).',
                            '«إذا سمعتم المؤذن فقولوا مثل ما يقول، ثم صلّوا عليّ… ثم سلوا الله لي الوسيلة» (مسلم ٣٨٤).',
                            '« Quand vous entendez le muezzin, dites ce qu’il dit, puis priez sur moi… puis demandez pour moi à Allah al-wasila » (Mouslim 384).') },
                    { title: t('Before a duʿa', 'قبل الدعاء', 'Avant une invocation'),
                        text: t('“Let him begin by praising his Lord and extolling Him, then send blessings on the Prophet ﷺ, then ask what he wishes” (Abu Dawud 1481, al-Tirmidhi 3477).',
                            '«فليبدأ بتحميد ربه والثناء عليه، ثم يصلي على النبي ﷺ، ثم يدعو بما شاء» (أبو داود ١٤٨١، الترمذي ٣٤٧٧).',
                            '« Qu’il commence par louer son Seigneur et Le glorifier, puis qu’il prie sur le Prophète ﷺ, puis qu’il demande ce qu’il veut » (Abou Daoud 1481, at-Tirmidhi 3477).') },
                    { title: t('On Friday, day and night', 'يوم الجمعة وليلتها', 'Le vendredi, jour et nuit'),
                        text: t('“Among the best of your days is Friday… so send many blessings on me in it, for your blessings are shown to me” (Abu Dawud 1047).',
                            '«إن من أفضل أيامكم يوم الجمعة… فأكثروا عليّ من الصلاة فيه، فإن صلاتكم معروضة عليّ» (أبو داود ١٠٤٧).',
                            '« Parmi vos meilleurs jours est le vendredi… multipliez donc sur moi la prière ce jour-là, car vos prières me sont présentées » (Abou Daoud 1047).') },
                    { title: t('Whenever his name is mentioned', 'كلما ذُكر اسمه ﷺ', 'Chaque fois que son nom est cité'),
                        text: t('“The miser is the one before whom I am mentioned and who does not send blessings on me” (al-Tirmidhi 3546).',
                            '«البخيل الذي من ذُكرت عنده فلم يصلّ عليّ» (الترمذي ٣٥٤٦).',
                            '« L’avare est celui devant qui je suis mentionné et qui ne prie pas sur moi » (at-Tirmidhi 3546).') },
                    { title: t('In every gathering', 'في كل مجلس', 'Dans chaque assemblée'),
                        text: t('“No people sit in a gathering without remembering Allah and sending blessings on their Prophet but it will be a loss for them” (al-Tirmidhi 3380).',
                            '«ما جلس قوم مجلساً لم يذكروا الله فيه ولم يصلّوا على نبيهم إلا كان عليهم ترة» (الترمذي ٣٣٨٠).',
                            '« Des gens ne s’assoient pas dans une assemblée sans y mentionner Allah ni prier sur leur Prophète sans que ce soit pour eux une perte » (at-Tirmidhi 3380).') },
                    { title: t('Entering and leaving the mosque', 'عند دخول المسجد والخروج منه', 'En entrant à la mosquée et en sortant'),
                        text: t('Greet the Prophet ﷺ, then say: “O Allah, open for me the doors of Your mercy”; and on leaving: “O Allah, I ask You of Your bounty” (Abu Dawud 465).',
                            'سلّم على النبي ﷺ ثم قل: «اللهم افتح لي أبواب رحمتك»، وعند الخروج: «اللهم إني أسألك من فضلك» (أبو داود ٤٦٥).',
                            'Salue le Prophète ﷺ, puis dis : « Ô Allah, ouvre-moi les portes de Ta miséricorde » ; et en sortant : « Ô Allah, je Te demande de Ta grâce » (Abou Daoud 465).') }
                ] },
                { tip: t('In the prayer, say the Ibrahimiya in full. Elsewhere any blessing is enough (ﷺ, “O Allah, send blessings and peace on our Prophet Muhammad”), and the Ibrahimiya remains the best, since it is what he taught when asked how.',
                    'في الصلاة تقال الإبراهيمية كاملة، وفي غيرها تكفي أي صيغة («ﷺ»، «اللهم صلّ وسلّم على نبينا محمد»)، والإبراهيمية أفضلها لأنها التي علّمها النبي ﷺ لما سئل: كيف نصلي عليك؟',
                    'Dans la prière, dites l’Ibrahimiya en entier. Ailleurs, toute formule suffit (ﷺ, « Ô Allah, prie et salue notre Prophète Mouhammad »), et l’Ibrahimiya reste la meilleure, puisque c’est elle qu’il enseigna quand on lui demanda comment.') }
            ]
        },
        {
            id: 'virtue', icon: 'favorite', title: t('Its virtue', 'فضل الصلاة على النبي ﷺ', 'Son mérite'),
            blocks: [
                { verse: [33, 56] },
                { hadith: { text: t('“Whoever sends one blessing on me, Allah sends ten on him.”', '«مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا».', '« Qui prie sur moi une fois, Allah prie sur lui dix fois. »'), ref: t('Muslim 408 (Abu Hurayra)', 'مسلم ٤٠٨ (أبو هريرة)', 'Mouslim 408 (Abou Hourayra)') } },
                { links: [{ href: '/salat-al-jumua/', icon: 'campaign', label: t('The Friday prayer', 'صلاة الجمعة', 'La prière du vendredi') },
                    { href: '/taallum-as-salat/', icon: 'accessibility_new', label: t('How to pray', 'كيفية الصلاة', 'Comment prier') }] }
            ]
        }
    ]
};

makeGuideApp('ibrahimiya', DOC, { ar: 'الصلاة الإبراهيمية', en: 'Salat Ibrahimiya', fr: 'La prière abrahamique' }, { saveProgress });
