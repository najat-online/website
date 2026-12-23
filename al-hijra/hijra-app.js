import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Hijra, step by step: the pledges of ʿAqaba, the plot, the cave of Thawr, the road and Suraqa, Quba, the
// arrival in Medina, the mosque and the brotherhood, and what it teaches. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const S = (en, ar, fr, ten, tar, tfr) => ({ title: t(en, ar, fr), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('Thirteen years of calling in Mecca, then a journey of some 450 km that changed history: the Hijra to Medina, in the year 622, from which the Muslim calendar is counted.',
        'ثلاث عشرة سنة من الدعوة في مكة، ثم رحلة نحو ٤٥٠ كم غيّرت التاريخ: الهجرة إلى المدينة سنة ٦٢٢م، ومنها يبدأ التاريخ الهجري.',
        'Treize ans d’appel à La Mecque, puis un voyage d’environ 450 km qui changea l’histoire : l’Hégire vers Médine, en 622, à partir de laquelle on compte le calendrier musulman.'),
    sections: [
        {
            id: 'before', icon: 'handshake', title: t('Before: the pledges', 'قبل الهجرة: البيعتان', 'Avant : les serments'),
            blocks: [
                { steps: [
                    S('The first pledge of ʿAqaba', 'بيعة العقبة الأولى', 'Le premier serment de ʿAqaba', 'Twelve men of Yathrib pledged at Mina to worship Allah alone and to leave theft, zina and killing their children. Musʿab ibn ʿUmayr went back with them to teach.', 'بايع اثنا عشر رجلًا من يثرب في منى على عبادة الله وحده وترك السرقة والزنا وقتل الأولاد، وأرسل معهم مصعب بن عمير يعلّمهم.', 'Douze hommes de Yathrib prêtèrent serment à Mina d’adorer Allah seul et de délaisser le vol, la fornication et le meurtre de leurs enfants. Mousʿab ibn ʿOumayr repartit avec eux pour enseigner.'),
                    S('The second pledge', 'بيعة العقبة الثانية', 'Le second serment', 'The next year, more than seventy pledged to protect him as they protected their own families. The door of Medina was open.', 'وفي العام التالي بايع أكثر من سبعين على أن يمنعوه مما يمنعون منه أهليهم، فانفتح باب المدينة.', 'L’année suivante, plus de soixante-dix jurèrent de le protéger comme ils protégeaient leurs propres familles. La porte de Médine était ouverte.'),
                    S('The Companions go first', 'هجرة الصحابة', 'Les Compagnons partent d’abord', 'The Muslims left in small groups, often in secret, leaving homes and wealth behind. He ﷺ had seen in a dream “the land of your emigration, with palm trees between two lava fields” (Bukhari 3905).', 'خرج المسلمون جماعات صغيرة، سرًّا في الغالب، تاركين الديار والأموال. وقد رأى ﷺ في المنام «دَارَ هِجْرَتِكُمْ ذَاتَ نَخْلٍ بَيْنَ لَابَتَيْنِ» (البخاري ٣٩٠٥).', 'Les musulmans partirent par petits groupes, souvent en secret, laissant maisons et biens. Il ﷺ avait vu en rêve « la terre de votre émigration, avec des palmiers entre deux champs de lave » (Boukhari 3905).')
                ] }
            ]
        },
        {
            id: 'night', icon: 'bedtime', title: t('The night of the plot', 'ليلة المؤامرة', 'La nuit du complot'),
            blocks: [
                { verse: [8, 30] },
                { p: t('Quraysh agreed that a young man from every clan would strike him together, so that his blood would be spread among the tribes. ʿAli slept in his bed, wrapped in his cloak, and stayed behind to return the trusts the people of Mecca had left with him: even his enemies trusted him.',
                    'اتفقت قريش أن يضربه شاب من كل قبيلة ضربة رجل واحد فيتفرق دمه في القبائل. فنام علي في فراشه متشحًا ببرده، وتخلّف ليردّ الودائع التي كانت لأهل مكة عنده: فقد كان أعداؤه يأتمنونه.',
                    'Les Qouraych convinrent qu’un jeune homme de chaque clan le frapperait ensemble, pour que son sang soit réparti entre les tribus. ʿAli dormit dans son lit, enveloppé de son manteau, et resta pour rendre les dépôts que les Mecquois lui avaient confiés : même ses ennemis lui faisaient confiance.') }
            ]
        },
        {
            id: 'cave', icon: 'landscape', title: t('Three nights in the cave of Thawr', 'ثلاث ليال في غار ثور', 'Trois nuits dans la grotte de Thawr'),
            blocks: [
                { verse: [9, 40] },
                H('Abu Bakr said: I was with the Prophet ﷺ in the cave, and I saw the feet of the idolaters. I said: “O Messenger of Allah, if one of them lifted his foot he would see us.” He said: “What do you think, O Abu Bakr, of two whose third is Allah?”',
                    'قال أبو بكر: كنت مع النبي ﷺ في الغار فرأيت آثار المشركين، قلت: يا رسول الله، لو أن أحدهم رفع قدمه رآنا، قال: «مَا ظَنُّكَ بِاثْنَيْنِ اللَّهُ ثَالِثُهُمَا».',
                    'Abou Bakr dit : j’étais avec le Prophète ﷺ dans la grotte, et je vis les pieds des idolâtres. Je dis : « Ô Messager d’Allah, si l’un d’eux levait le pied, il nous verrait. » Il dit : « Que penses-tu, ô Abou Bakr, de deux dont Allah est le troisième ? »',
                    t('Bukhari 3653 (Abu Bakr)', 'البخاري ٣٦٥٣ (أبو بكر)', 'Boukhari 3653 (Abou Bakr)')),
                { list: [
                    t('ʿAbdullah, son of Abu Bakr, spent the nights with them and brought the news of Mecca at dawn.', 'كان عبد الله بن أبي بكر يبيت عندهما ويأتيهما بأخبار مكة.', 'ʿAbdallah, fils d’Abou Bakr, passait les nuits avec eux et rapportait les nouvelles de La Mecque.'),
                    t('ʿAmir ibn Fuhayra grazed sheep over their tracks and brought them milk.', 'وكان عامر بن فهيرة يرعى الغنم فيعفّي على آثارهما ويسقيهما اللبن.', 'ʿAmir ibn Fouhayra faisait paître des moutons sur leurs traces et leur apportait du lait.'),
                    t('Asmaʾ cut her waistband in two to tie their provisions: she was named “the one of the two waistbands” (Bukhari 2979).', 'وشقّت أسماء نطاقها نصفين لتربط به الزاد فسُمّيت «ذات النطاقين» (البخاري ٢٩٧٩).', 'Asmaʾ coupa sa ceinture en deux pour attacher leurs provisions : on la nomma « celle aux deux ceintures » (Boukhari 2979).'),
                    t('A guide, ʿAbdullah ibn Urayqit, not yet a Muslim but trustworthy, led them by an unusual road along the coast.', 'واستأجرا دليلًا هو عبد الله بن أريقط، وكان على دين قومه لكنه أمين، فسلك بهما طريق الساحل غير المعتاد.', 'Un guide, ʿAbdallah ibn Ouraiqit, pas encore musulman mais digne de confiance, les mena par une route inhabituelle le long de la côte.')
                ] }
            ]
        },
        {
            id: 'suraqa', icon: 'route', title: t('The road, and Suraqa', 'الطريق وسراقة', 'La route, et Souraqa'),
            blocks: [
                { p: t('Quraysh offered a hundred camels for each of them. Suraqa ibn Malik rode after them; his horse’s legs sank into the ground again and again. He understood, asked for safety, and promised to turn the pursuers away. He later became Muslim (Bukhari 3906).',
                    'جعلت قريش مئة ناقة لمن يأتي بكل واحد منهما، فلحقهما سراقة بن مالك، فساخت قوائم فرسه في الأرض مرة بعد مرة، فعلم أنه ممنوع، فطلب الأمان ووعد أن يردّ الطلب عنهما، وأسلم بعد ذلك (البخاري ٣٩٠٦).',
                    'Les Qouraych offrirent cent chamelles pour chacun d’eux. Souraqa ibn Malik les poursuivit ; les pattes de son cheval s’enfoncèrent dans le sol, encore et encore. Il comprit, demanda la sécurité, et promit de détourner les poursuivants. Il devint musulman plus tard (Boukhari 3906).') },
                { tip: t('They took every means — the hidden cave, the guide, the unusual road, the tracks erased — and still their hearts relied on Allah alone. That is tawakkul.', 'أخذا بكل الأسباب — الغار والدليل والطريق غير المعتاد وتعفية الأثر — وقلوبهما معلقة بالله وحده. هذا هو التوكل.', 'Ils prirent tous les moyens — la grotte cachée, le guide, la route inhabituelle, les traces effacées — et leurs cœurs ne s’appuyaient pourtant que sur Allah. C’est cela, le tawakkoul.') },
                { links: [{ href: '/at-tawakkul/', icon: 'verified_user', label: t('Trust in Allah', 'التوكل على الله', 'La confiance en Allah') }] }
            ]
        },
        {
            id: 'arrive', icon: 'mosque', title: t('Quba, then Medina', 'قباء ثم المدينة', 'Qouba, puis Médine'),
            blocks: [
                { steps: [
                    S('Quba', 'قباء', 'Qouba', 'He stayed some days at Quba and founded its mosque, the first built in Islam: “a mosque founded on taqwa from the first day” (9:108).', 'نزل قباء أيامًا وأسس مسجدها، أول مسجد بُني في الإسلام: ﴿لَمَسْجِدٌ أُسِّسَ عَلَى التَّقْوَىٰ مِنْ أَوَّلِ يَوْمٍ﴾ (التوبة ١٠٨).', 'Il resta quelques jours à Qouba et fonda sa mosquée, la première bâtie en islam : « une mosquée fondée sur la piété dès le premier jour » (9:108).'),
                    S('The welcome', 'الاستقبال', 'L’accueil', 'The people of Medina had waited every morning at the edge of the town. When he arrived, every family wanted him; he let his camel walk, saying it was guided, and it knelt on a plot belonging to two orphans, which he bought (Bukhari 3906).', 'كان أهل المدينة ينتظرونه كل صباح على أطرافها، فلما قدم أراد كلٌّ أن ينزل عنده، فترك ناقته وقال إنها مأمورة، فبركت في مِربَد ليتيمين فاشتراه (البخاري ٣٩٠٦).', 'Les gens de Médine l’attendaient chaque matin à l’entrée de la ville. À son arrivée, chaque famille le voulait ; il laissa marcher sa chamelle, disant qu’elle était guidée, et elle s’agenouilla sur un terrain appartenant à deux orphelins, qu’il acheta (Boukhari 3906).'),
                    S('The mosque and the brotherhood', 'المسجد والمؤاخاة', 'La mosquée et la fraternité', 'He built his mosque there with his own hands, then made each emigrant a brother of one of the Ansar, who shared homes and wealth with them (59:9).', 'فبنى مسجده هناك بيده، ثم آخى بين المهاجرين والأنصار، فقاسموهم الديار والأموال (الحشر ٩).', 'Il y bâtit sa mosquée de ses propres mains, puis fit de chaque émigré le frère d’un des Ansar, qui partagèrent avec eux maisons et biens (59:9).')
                ] },
                { tip: t('ʿUmar chose the Hijra as the start of the calendar: not the birth nor the revelation, but the move that founded a community.', 'اختار عمر الهجرة بداية للتاريخ: لا المولد ولا البعثة، بل النقلة التي أسست الأمة.', 'ʿOmar choisit l’Hégire comme début du calendrier : ni la naissance ni la révélation, mais le départ qui fonda la communauté.') },
                { links: [{ href: '/al-masajid-ath-thalatha/', icon: 'mosque', label: t('The three mosques', 'المساجد الثلاثة', 'Les trois mosquées') }, { href: '/tartib-ahdath-as-sira/', icon: 'date_range', label: t('The Seerah year by year', 'السيرة سنة بسنة', 'La Sira année par année') }, { href: '/shahr-muharram/', icon: 'shield_moon', label: t('The month of Muharram', 'شهر محرم', 'Le mois de Mouharram') }] }
            ]
        }
    ]
};

makeGuideApp('hijra', DOC, { ar: 'الهجرة النبوية', en: 'The Hijra, step by step', fr: 'L’Hégire, pas à pas' }, { saveProgress });
