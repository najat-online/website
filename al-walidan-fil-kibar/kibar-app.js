import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Caring for ageing parents: the Quran's words for old age, patience and gentle speech, dementia and forgetting,
// their worship when they forget, your own limits and siblings, and the reward. Hadith numbers checked in
// /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“Whether one or both of them reach old age with you, do not say to them ‘uff’” (17:23). Old age turns the roles around: the ones who carried us now need carrying, and that is a door to Paradise.',
        '﴿إِمَّا يَبْلُغَنَّ عِنْدَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُلْ لَهُمَا أُفٍّ﴾ (الإسراء ٢٣). الكِبَر يقلب الأدوار: من حملونا يحتاجون اليوم إلى من يحملهم، وذلك باب إلى الجنة.',
        '« Si l’un d’eux ou tous deux atteignent la vieillesse auprès de toi, ne leur dis pas “ouf” » (17:23). La vieillesse inverse les rôles : ceux qui nous ont portés ont besoin d’être portés, et c’est une porte vers le Paradis.'),
    sections: [
        {
            id: 'quran', icon: 'menu_book', title: t('The Quran on old age', 'الكِبَر في القرآن', 'Le Coran sur la vieillesse'),
            blocks: [
                { verse: [17, 23, 24] },
                { verse: [30, 54] },
                { verse: [16, 70] },
                { p: t('Allah tells us old age may bring us back to weakness and to “knowing nothing after having known”. Forgetfulness, slowness and changed moods are part of His decree, not a choice they make against us.',
                    'يخبرنا الله أن الكِبَر قد يردّنا إلى الضعف و﴿لِكَيْ لَا يَعْلَمَ بَعْدَ عِلْمٍ شَيْئًا﴾. فالنسيان والبطء وتغيّر المزاج من قدره، لا اختيار منهم ضدنا.',
                    'Allah nous dit que la vieillesse peut nous ramener à la faiblesse et à « ne plus rien savoir après avoir su ». L’oubli, la lenteur et l’humeur changeante font partie de Son décret, non un choix qu’ils font contre nous.') }
            ]
        },
        {
            id: 'door', icon: 'door_open', title: t('A door to Paradise', 'باب إلى الجنة', 'Une porte du Paradis'),
            blocks: [
                H('“May his nose be in the dust, then may his nose be in the dust!” — “Whose, O Messenger of Allah?” — “Whoever finds his parents in old age, one or both of them, and does not enter Paradise.”', '«رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ» قيل: من يا رسول الله؟ قال: «مَنْ أَدْرَكَ أَبَوَيْهِ عِنْدَ الْكِبَرِ أَحَدَهُمَا أَوْ كِلَيْهِمَا فَلَمْ يَدْخُلِ الْجَنَّةَ».', '« Que son nez soit dans la poussière, puis que son nez soit dans la poussière ! » — « Qui, ô Messager d’Allah ? » — « Celui qui trouve ses parents dans la vieillesse, l’un ou les deux, et n’entre pas au Paradis. »',
                    t('Muslim 2551 (Abu Hurayra)', 'مسلم ٢٥٥١ (أبو هريرة)', 'Mouslim 2551 (Abou Hourayra)')),
                H('A man asked: “Who most deserves my good company?” He said: “Your mother.” — “Then who?” — “Your mother.” — “Then who?” — “Your mother.” — “Then who?” — “Your father.”', 'جاء رجل فقال: من أحق الناس بحسن صحابتي؟ قال: «أُمُّكَ». قال: ثم من؟ قال: «أُمُّكَ». قال: ثم من؟ قال: «أُمُّكَ». قال: ثم من؟ قال: «ثُمَّ أَبُوكَ».', 'Un homme demanda : « Qui mérite le plus ma bonne compagnie ? » Il dit : « Ta mère. » — « Puis qui ? » — « Ta mère. » — « Puis qui ? » — « Ta mère. » — « Puis qui ? » — « Ton père. »',
                    t('Bukhari 5971 (Abu Hurayra)', 'البخاري ٥٩٧١ (أبو هريرة)', 'Boukhari 5971 (Abou Hourayra)')),
                H('Ibn ʿUmar saw a man from Yemen carrying his mother on his back around the Kaʿba, saying: “I am her humble camel.” He asked: “Ibn ʿUmar, have I repaid her?” He said: “No, not even for one of the pangs of your birth.”',
                    'رأى ابن عمر رجلًا يمانيًا يطوف بالبيت حمل أمه وراء ظهره يقول: إني لها بعيرها المذلَّل، ثم قال: يا ابن عمر، أتراني جزيتها؟ قال: «لَا، وَلَا بِزَفْرَةٍ وَاحِدَةٍ».',
                    'Ibn ʿOmar vit un homme du Yémen porter sa mère sur son dos autour de la Kaʿba, disant : « Je suis son chameau docile. » Il demanda : « Ibn ʿOmar, me suis-je acquitté envers elle ? » Il dit : « Non, pas même d’un seul de ses gémissements à ta naissance. »',
                    t('al-Bukhari, al-Adab al-Mufrad 11, sahih isnad', 'البخاري في الأدب المفرد ١١، إسناده صحيح', 'al-Boukhari, al-Adab al-Moufrad 11, chaîne authentique')),
                { tip: t('One day you may carry them as they once carried you. It is not a burden that fell on you: it is the door that is still open.', 'قد يأتي يوم تحملهما كما حملاك صغيرًا. ليس عبئًا نزل بك، بل بابٌ ما زال مفتوحًا.', 'Un jour tu les porteras peut-être comme ils t’ont porté. Ce n’est pas un fardeau tombé sur toi : c’est la porte encore ouverte.') }
            ]
        },
        {
            id: 'daily', icon: 'volunteer_activism', title: t('Day to day', 'في كل يوم', 'Au quotidien'),
            blocks: [
                { list: [
                    t('Speak gently, even when they repeat the same question for the tenth time: “speak to them a noble word” (17:23).', 'تكلّم برفق ولو كرّروا السؤال للمرة العاشرة: ﴿وَقُلْ لَهُمَا قَوْلًا كَرِيمًا﴾ (الإسراء ٢٣).', 'Parlez doucement, même quand ils répètent la même question pour la dixième fois : « adresse-leur des paroles respectueuses » (17:23).'),
                    t('Keep their dignity: ask their opinion, let them do what they still can, never speak of them in front of them as if they were absent.', 'احفظ كرامتهم: استشرهم، ودعهم يفعلون ما يقدرون عليه، ولا تتكلم عنهم أمامهم كأنهم غائبون.', 'Gardez leur dignité : demandez leur avis, laissez-les faire ce qu’ils peuvent encore, ne parlez jamais d’eux devant eux comme s’ils étaient absents.'),
                    t('Their medicines, appointments and money are a trust; keep records and involve them as far as they can understand.', 'أدويتهم ومواعيدهم وأموالهم أمانة، فدوّنها وأشركهم فيها ما استطاعوا الفهم.', 'Leurs médicaments, rendez-vous et argent sont un dépôt ; gardez des notes et associez-les autant qu’ils peuvent comprendre.'),
                    t('Visit, call, bring the grandchildren: loneliness hurts the old more than illness.', 'زُرهم، واتصل بهم، واحمل إليهم الأحفاد، فالوحدة تؤلم الكبير أكثر من المرض.', 'Rendez visite, appelez, amenez les petits-enfants : la solitude fait plus mal aux âgés que la maladie.'),
                    t('Pray for them every day: “My Lord, have mercy on them as they raised me when I was small” (17:24).', 'ادعُ لهم كل يوم: ﴿رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا﴾ (الإسراء ٢٤).', 'Priez pour eux chaque jour : « Seigneur, fais-leur miséricorde comme ils m’ont élevé tout petit » (17:24).')
                ] }
            ]
        },
        {
            id: 'dementia', icon: 'psychology', kids: false, title: t('When they forget', 'حين ينسون', 'Quand ils oublient'),
            blocks: [
                H('“The pen is lifted from three: the sleeper until he wakes, the child until he reaches puberty, and the insane until he recovers.”', '«رُفِعَ الْقَلَمُ عَنْ ثَلَاثَةٍ: عَنِ النَّائِمِ حَتَّى يَسْتَيْقِظَ، وَعَنِ الصَّبِيِّ حَتَّى يَحْتَلِمَ، وَعَنِ الْمَجْنُونِ حَتَّى يَعْقِلَ».', '« La plume est levée pour trois : le dormeur jusqu’à son réveil, l’enfant jusqu’à sa puberté, et le fou jusqu’à ce qu’il recouvre la raison. »',
                    t('Abu Dawud 4403 (ʿAli)', 'أبو داود ٤٤٠٣ (علي)', 'Abou Daoud 4403 (ʿAli)')),
                { qa: [
                    { q: t('Must a parent with dementia still pray?', 'هل يصلي الوالد المصاب بالخرف؟', 'Un parent atteint de démence doit-il encore prier ?'), a: t('While the mind is present, yes, as he can: sitting, lying, by gestures, with help. When understanding is gone, the duty is lifted; there is nothing to make up for those days. Remind gently, do not force.', 'ما دام عقله حاضرًا فنعم، بحسب قدرته: جالسًا أو مضطجعًا أو بالإيماء، مع العون. فإذا ذهب الإدراك سقط التكليف ولا قضاء عن تلك الأيام. ذكّره برفق ولا تكرهه.', 'Tant que l’esprit est présent, oui, comme il peut : assis, couché, par gestes, avec aide. Quand la compréhension s’en va, l’obligation tombe ; il n’y a rien à rattraper pour ces jours. Rappelez doucement, ne forcez pas.') },
                    { q: t('And fasting?', 'والصيام؟', 'Et le jeûne ?'), a: t('One who has lost understanding owes nothing. One too weak to fast but aware feeds a poor person for each day.', 'من ذهب عقله فلا شيء عليه، ومن عجز عن الصيام وهو مدرك أطعم عن كل يوم مسكينًا.', 'Celui qui a perdu la compréhension ne doit rien. Celui qui est trop faible pour jeûner mais conscient nourrit un pauvre par jour.') },
                    { q: t('They accuse me of stealing or do not recognise me.', 'يتهمونني بالسرقة أو لا يعرفونني.', 'Ils m’accusent de vol ou ne me reconnaissent pas.'), a: t('It is the illness speaking. Do not argue or correct harshly; reassure, change the subject, and keep your reward with Allah.', 'إنه المرض يتكلم. لا تجادل ولا تصحّح بقسوة، بل طمئن وغيّر الحديث، واحتسب أجرك عند الله.', 'C’est la maladie qui parle. Ne discutez pas, ne corrigez pas durement ; rassurez, changez de sujet, et gardez votre récompense auprès d’Allah.') },
                    { q: t('Does Quran recitation help?', 'هل ينفعهم سماع القرآن؟', 'Le Coran les aide-t-il ?'), a: t('Many who forget names still recite the Fatiha and the short surahs they learned as children. Recite with them, play recitation, pray beside them: it calms and keeps them close to Allah.', 'كثيرون ينسون الأسماء ويبقون يقرؤون الفاتحة وقصار السور التي حفظوها صغارًا. اقرأ معهم، وأسمعهم التلاوة، وصلِّ بجانبهم، ففي ذلك سكينة وقرب من الله.', 'Beaucoup qui oublient les noms récitent encore la Fatiha et les courtes sourates apprises enfants. Récitez avec eux, faites écouter la récitation, priez à côté d’eux : cela apaise et les garde proches d’Allah.') }
                ] }
            ]
        },
        {
            id: 'limits', icon: 'balance', title: t('Your limits', 'حدودك', 'Vos limites'),
            blocks: [
                { verse: [2, 286] },
                { list: [
                    t('Share the care between siblings by what each can give: time, money, a room. The one who lives close is not to carry it alone.', 'تقاسموا الرعاية بين الإخوة بحسب ما يقدر كل واحد: وقتًا أو مالًا أو مسكنًا، ولا يُترك القريب يحملها وحده.', 'Partagez le soin entre frères et sœurs selon ce que chacun peut donner : du temps, de l’argent, une chambre. Celui qui habite près ne doit pas tout porter seul.'),
                    t('Professional help at home or a good care home, when you truly cannot, is not abandonment if you keep visiting and overseeing.', 'والاستعانة بمختص في البيت أو بدار رعاية جيدة عند العجز الحقيقي ليست عقوقًا إن داومت على الزيارة والمتابعة.', 'L’aide d’un professionnel à domicile ou une bonne maison de soins, quand vous ne pouvez vraiment pas, n’est pas un abandon si vous continuez à visiter et à veiller.'),
                    t('Rest, sleep, your own family: they are rights too. Tiredness that turns into harshness helps no one.', 'وراحتك ونومك وأسرتك حقوق أيضًا، والتعب الذي يتحوّل قسوة لا ينفع أحدًا.', 'Le repos, le sommeil, votre propre famille : ce sont aussi des droits. Une fatigue qui tourne en dureté n’aide personne.')
                ] },
                { links: [
                    { href: '/birr-al-walidayn/', icon: 'elderly', label: t('Honouring parents', 'بر الوالدين', 'La bonté envers les parents') },
                    { href: '/iyadat-al-marid/', icon: 'healing', label: t('Visiting the sick', 'عيادة المريض', 'Visiter le malade') },
                    { href: '/al-ibada-maa-al-ajz/', icon: 'accessibility', label: t('Worship when unable', 'العبادة مع العجز', 'L’adoration quand on ne peut pas') }] }
            ]
        }
    ]
};

makeGuideApp('kibar', DOC, { ar: 'الوالدان في الكبر', en: 'Ageing parents', fr: 'Les parents âgés' }, { saveProgress });
