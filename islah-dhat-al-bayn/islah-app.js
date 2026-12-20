import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Making peace between people: its reward, the three-day limit, the untruth allowed to reconcile, mending
// between spouses and families, and how to go about it. Hadith numbers checked in /api/hadith; Muslim is cited
// by its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“The believers are but brothers, so make peace between your brothers” (49:10). A quarrel left alone hardens; a word of peace at the right time can save a family.',
        '﴿إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ﴾ (الحجرات ١٠). الخصام إذا تُرك تصلّب، وكلمة صلح في وقتها قد تنقذ أسرة.',
        '« Les croyants ne sont que des frères ; réconciliez donc vos frères » (49:10). Une querelle laissée à elle-même se durcit ; un mot de paix au bon moment peut sauver une famille.'),
    sections: [
        {
            id: 'reward', icon: 'workspace_premium', title: t('Its rank', 'منزلته', 'Son rang'),
            blocks: [
                H('“Shall I not tell you of what is better in rank than fasting, prayer and charity?” They said: yes. He said: “Mending relations between people, for spoiling relations between people is the shaver.”', '«أَلَا أُخْبِرُكُمْ بِأَفْضَلَ مِنْ دَرَجَةِ الصِّيَامِ وَالصَّلَاةِ وَالصَّدَقَةِ؟» قالوا: بلى. قال: «إِصْلَاحُ ذَاتِ الْبَيْنِ، فَإِنَّ فَسَادَ ذَاتِ الْبَيْنِ هِيَ الْحَالِقَةُ».', '« Ne vous dirai-je pas ce qui est supérieur en rang au jeûne, à la prière et à l’aumône ? » Ils dirent : si. Il dit : « Réconcilier les gens, car la discorde entre eux est ce qui rase. »',
                    t('Abu Dawud 4919 (Abu al-Dardaʾ)', 'أبو داود ٤٩١٩ (أبو الدرداء)', 'Abou Daoud 4919 (Abou ad-Dardaʾ)')),
                { verse: [4, 114] },
                { verse: [49, 9, 10] }
            ]
        },
        {
            id: 'three', icon: 'timer', title: t('Not more than three days', 'لا فوق ثلاث', 'Pas plus de trois jours'),
            blocks: [
                H('“It is not lawful for a Muslim to shun his brother for more than three nights, each turning away when they meet. The better of them is the one who greets first.”', '«لَا يَحِلُّ لِرَجُلٍ أَنْ يَهْجُرَ أَخَاهُ فَوْقَ ثَلَاثِ لَيَالٍ، يَلْتَقِيَانِ فَيُعْرِضُ هَذَا وَيُعْرِضُ هَذَا، وَخَيْرُهُمَا الَّذِي يَبْدَأُ بِالسَّلَامِ».', '« Il n’est pas permis à un musulman de bouder son frère plus de trois nuits, chacun se détournant quand ils se croisent. Le meilleur des deux est celui qui salue le premier. »',
                    t('Bukhari 6077 (Abu Ayyub)', 'البخاري ٦٠٧٧ (أبو أيوب)', 'Boukhari 6077 (Abou Ayyoub)')),
                H('“The gates of Paradise are opened on Monday and Thursday, and every servant who does not associate anything with Allah is forgiven, except a man between whom and his brother there is enmity. It is said: wait for these two until they make peace.”', '«تُفْتَحُ أَبْوَابُ الْجَنَّةِ يَوْمَ الِاثْنَيْنِ وَيَوْمَ الْخَمِيسِ، فَيُغْفَرُ لِكُلِّ عَبْدٍ لَا يُشْرِكُ بِاللَّهِ شَيْئًا، إِلَّا رَجُلًا كَانَتْ بَيْنَهُ وَبَيْنَ أَخِيهِ شَحْنَاءُ، فَيُقَالُ: أَنْظِرُوا هَذَيْنِ حَتَّى يَصْطَلِحَا».', '« Les portes du Paradis s’ouvrent le lundi et le jeudi, et tout serviteur qui n’associe rien à Allah est pardonné, sauf un homme en inimitié avec son frère. On dit : attendez ces deux-là jusqu’à ce qu’ils se réconcilient. »',
                    t('Muslim 2565 (Abu Hurayra)', 'مسلم ٢٥٦٥ (أبو هريرة)', 'Mouslim 2565 (Abou Hourayra)')),
                { tip: t('Staying away from someone whose company harms your religion or safety is not the forbidden shunning; still greet them and wish them good.', 'ليس من الهجر المحرّم أن تبتعد عمّن تضرّك صحبته في دينك أو أمنك، مع السلام عليه وتمنّي الخير له.', 'S’éloigner de quelqu’un dont la compagnie nuit à votre religion ou votre sécurité n’est pas la bouderie interdite ; saluez-le quand même et souhaitez-lui du bien.') }
            ]
        },
        {
            id: 'words', icon: 'chat', title: t('Words that mend', 'كلام يصلح', 'Des mots qui réparent'),
            blocks: [
                H('“He is not a liar who makes peace between people, conveying good or saying good.”', '«لَيْسَ الْكَذَّابُ الَّذِي يُصْلِحُ بَيْنَ النَّاسِ، فَيَنْمِي خَيْرًا أَوْ يَقُولُ خَيْرًا».', '« N’est pas menteur celui qui réconcilie les gens, rapportant du bien ou disant du bien. »',
                    t('Bukhari 2692 (Umm Kulthum bint ʿUqba)', 'البخاري ٢٦٩٢ (أم كلثوم بنت عقبة)', 'Boukhari 2692 (Oumm Koulthoum bint ʿOuqba)')),
                { p: t('The peacemaker may soften words and carry only the good: “He asked after you”, “He spoke well of you”. This is not permission to invent harm or promise what cannot be kept.',
                    'للمصلح أن يليّن الكلام وينقل الخير وحده: «سأل عنك»، «ذكرك بخير». وليس ذلك إذنًا باختلاق الضرر ولا بوعد ما لا يُوفى.',
                    'Le conciliateur peut adoucir les mots et ne rapporter que le bien : « Il a demandé de tes nouvelles », « Il a dit du bien de toi ». Ce n’est pas une permission d’inventer du mal ni de promettre ce qu’on ne tiendra pas.') },
                { verse: [41, 34, 35] }
            ]
        },
        {
            id: 'how', icon: 'route', title: t('How to go about it', 'كيف تصلح', 'Comment s’y prendre'),
            blocks: [
                { steps: [
                    { title: t('Intention', 'النية', 'L’intention'), text: t('For Allah, not to win or to be thanked (4:114).', 'لوجه الله، لا للغلبة ولا للشكر (النساء ١١٤).', 'Pour Allah, non pour gagner ni être remercié (4:114).') },
                    { title: t('Listen to each alone', 'اسمع من كلٍّ على حدة', 'Écouter chacun seul'), text: t('Let each speak fully, in private, before bringing them together.', 'دع كل واحد يقول ما عنده في خلوة قبل أن تجمعهما.', 'Laissez chacun tout dire, en privé, avant de les réunir.') },
                    { title: t('Choose the moment', 'اختر الوقت', 'Choisir le moment'), text: t('Not in anger, not in public. A shared meal, a visit to a sick relative, the ʿId are doors.', 'لا في الغضب ولا أمام الناس. الطعام المشترك، وعيادة قريب مريض، والعيد أبواب.', 'Ni dans la colère, ni en public. Un repas, la visite d’un parent malade, l’Aïd sont des portes.') },
                    { title: t('Justice, then kindness', 'العدل ثم الإحسان', 'La justice, puis la bonté'), text: t('Return what is owed (49:9), then invite both to forgive more than their right.', 'رُدّ الحق إلى أهله (الحجرات ٩)، ثم ادعُ كليهما إلى العفو فوق الحق.', 'Rendez ce qui est dû (49:9), puis invitez les deux à pardonner au-delà de leur droit.') },
                    { title: t('One step first', 'خطوة أولى', 'Un premier pas'), text: t('A greeting, a message, a gift: “the better of them is the one who greets first.”', 'سلام، أو رسالة، أو هدية: «وَخَيْرُهُمَا الَّذِي يَبْدَأُ بِالسَّلَامِ».', 'Un salut, un message, un cadeau : « le meilleur des deux est celui qui salue le premier. »') }
                ] }
            ]
        },
        {
            id: 'family', icon: 'family_restroom', title: t('Spouses and families', 'بين الزوجين والأهل', 'Époux et familles'),
            blocks: [
                { verse: [4, 35] },
                { verse: [4, 128] },
                { list: [
                    t('An arbiter from his family and one from hers: wise, trusted, and wanting reconciliation.', 'حكم من أهله وحكم من أهلها: عاقلان أمينان يريدان الإصلاح.', 'Un arbitre de sa famille et un de la sienne : sages, de confiance, et voulant la réconciliation.'),
                    t('Between brothers over an inheritance: settle the shares by the book, then let generosity heal.', 'وبين الإخوة في الميراث: اقسموا بالكتاب، ثم داووا بالكرم.', 'Entre frères pour un héritage : partagez selon le Livre, puis laissez la générosité guérir.'),
                    t('A broken tie of kinship is mended even if the other does not respond: “the one who keeps ties is not the one who returns the favour” (Bukhari 5991).', 'وتوصل الرحم ولو لم يقابلك الآخر: «لَيْسَ الْوَاصِلُ بِالْمُكَافِئِ» (البخاري ٥٩٩١).', 'Un lien de parenté rompu se répare même si l’autre ne répond pas : « celui qui maintient le lien n’est pas celui qui rend la pareille » (Boukhari 5991).')
                ] },
                { links: [
                    { href: '/silat-ar-rahim/', icon: 'diversity_1', label: t('Ties of kinship', 'صلة الرحم', 'Les liens de parenté') },
                    { href: '/huquq-az-zawjayn/', icon: 'favorite', label: t('Rights of the spouses', 'حقوق الزوجين', 'Les droits des époux') },
                    { href: '/tahdiat-al-ghadab/', icon: 'self_improvement', label: t('Calming anger', 'تهدئة الغضب', 'Apaiser la colère') }] }
            ]
        }
    ]
};

makeGuideApp('islah', DOC, { ar: 'إصلاح ذات البين', en: 'Making peace', fr: 'Faire la paix' }, { saveProgress });
