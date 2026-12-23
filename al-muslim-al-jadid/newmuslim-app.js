import { html, css } from '../lib/lit.js';
import { richText, loadSurahs, verseStyles } from '../lib/verse-links.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, jumpTo, pinnedRow, SectionSpy } from '../lib/ui.js';
import { store, saveProgress } from '../lib/store.js';
import '../lib/verse-modal.js';
import '../lib/verse-quote.js';
import '../lib/guide.js';

// New Muslims: a starter path of ten steps, each a few lines with the apps that teach it and its verse,
// ticked off as one goes (kept on this device), the questions new Muslims often ask, and a section for those who
// welcome them (from «المفيد في التعامل مع المسلم الجديد», Muhammad Salih al-Munajjid).
const t = (en, ar, fr) => ({ en, ar, fr });
const L = (href, icn, label) => ({ href, icon: icn, label });

const STEPS = [
    { icon: 'auto_awesome', title: t('Welcome — the testimony of faith', 'مرحبًا بك — الشهادتان', 'Bienvenue — l’attestation de foi'),
      text: t('You entered Islam by bearing witness that there is no god but Allah and that Muhammad is His messenger. All that came before is wiped away: you begin a new page.',
              'دخلت الإسلام بشهادة أن لا إله إلا الله وأن محمدًا رسول الله، ومُحي عنك ما كان قبله: تبدأ صفحة جديدة.',
              'Vous êtes entré en islam en attestant qu’il n’y a de dieu qu’Allah et que Muhammad est Son messager. Tout ce qui précède est effacé : vous commencez une page nouvelle.'),
      hadith: { text: t('“Do you not know that Islam wipes out what came before it?”', '«أَمَا عَلِمْتَ أَنَّ الإِسْلاَمَ يَهْدِمُ مَا كَانَ قَبْلَهُ»', '« Ne sais-tu pas que l’islam efface ce qui le précède ? »'), ref: t('Muslim 121', 'مسلم 121', 'Mouslim 121') },
      links: [L('/taarraf-ala-al-islam/?q=shahada', 'auto_awesome', t('The testimony of faith', 'الشهادتان', 'L’attestation de foi'))] },
    { icon: 'water_drop', title: t('Purity: a full bath and wudu', 'الطهارة: الغسل والوضوء', 'La pureté : le bain et les ablutions'),
      text: t('Many scholars ask the new Muslim to take a full bath (ghusl). Then learn wudu, the washing before each prayer: it takes a few minutes.',
              'يأمر كثير من العلماء المسلم الجديد بالاغتسال، ثم تعلّم الوضوء الذي يسبق كل صلاة، ولا يستغرق إلا دقائق.',
              'Beaucoup de savants demandent au nouveau musulman de prendre un bain complet (ghousl). Apprenez ensuite les ablutions (woudou), avant chaque prière : quelques minutes suffisent.'),
      verse: [5, 6], links: [L('/taallum-as-salat/?p=wudu', 'water_drop', t('Wudu step by step', 'الوضوء خطوة خطوة', 'Les ablutions pas à pas'))] },
    { icon: 'mosque', title: t('The five daily prayers', 'الصلوات الخمس', 'Les cinq prières'),
      text: t('Prayer is the second pillar and the link between you and Allah. Learn it step by step; until you know al-Fatiha, simple words of remembrance are enough.',
              'الصلاة الركن الثاني، وهي الصلة بينك وبين الله. تعلّمها خطوة خطوة، وحتى تحفظ الفاتحة يكفيك ذكر يسير.',
              'La prière est le deuxième pilier et le lien entre vous et Allah. Apprenez-la pas à pas ; tant que vous ne savez pas al-Fatiha, de simples formules d’évocation suffisent.'),
      links: [L('/taallum-as-salat/?p=prayer', 'mosque', t('Learn the prayer', 'تعلّم الصلاة', 'Apprendre la prière')), L('/mawaqit-as-salat/', 'schedule', t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière')), L('/ittijah-al-qibla/', 'explore', t('Qibla', 'القبلة', 'Qibla'))] },
    { icon: 'menu_book', title: t('Al-Fatiha and short surahs', 'الفاتحة وقصار السور', 'Al-Fatiha et les courtes sourates'),
      text: t('Al-Fatiha is recited in every rakʿa. Learn it first, then a few short surahs such as al-Ikhlas, al-Falaq and an-Nas, with their meaning.',
              'تُقرأ الفاتحة في كل ركعة، فاحفظها أولًا، ثم بعض قصار السور كالإخلاص والفلق والناس، مع معانيها.',
              'Al-Fatiha se récite à chaque rakʿa. Apprenez-la d’abord, puis quelques courtes sourates comme al-Ikhlas, al-Falaq et an-Nas, avec leur sens.'),
      links: [L('/al-quran-al-karim/?chapter=1', 'menu_book', t('Al-Fatiha', 'سورة الفاتحة', 'Al-Fatiha')), L('/al-mushaf-al-muhaffiz/', 'psychology', t('Memorise', 'احفظ', 'Mémoriser'))] },
    { icon: 'favorite', title: t('What Muslims believe', 'ما يؤمن به المسلم', 'Ce que croient les musulmans'),
      text: t('Faith has six pillars: to believe in Allah, His angels, His books, His messengers, the Last Day, and the decree, its good and its bad.',
              'للإيمان ستة أركان: أن تؤمن بالله وملائكته وكتبه ورسله واليوم الآخر، وتؤمن بالقدر خيره وشره.',
              'La foi a six piliers : croire en Allah, en Ses anges, en Ses livres, en Ses messagers, au Jour dernier, et au décret, son bien et son mal.'),
      hadith: { text: t('“That you believe in Allah, His angels, His books, His messengers and the Last Day, and that you believe in the decree, its good and its bad.”',
                        '«أَنْ تُؤْمِنَ بِاللَّهِ وَمَلاَئِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ»',
                        '« Que tu croies en Allah, en Ses anges, en Ses livres, en Ses messagers et au Jour dernier, et que tu croies au décret, son bien et son mal. »'), ref: t('Muslim 8', 'مسلم 8', 'Mouslim 8') },
      links: [L('/al-asma-al-husna/', 'auto_awesome', t('The names of Allah', 'أسماء الله الحسنى', 'Les noms d’Allah')), L('/as-sira-an-nabawiyya/', 'history', t('The life of the Prophet ﷺ', 'السيرة النبوية', 'La vie du Prophète ﷺ'))] },
    { icon: 'account_balance', title: t('The five pillars', 'أركان الإسلام الخمسة', 'Les cinq piliers'),
      text: t('The testimony, the prayer, zakat for those who have wealth, the fast of Ramadan, and Hajj once in a lifetime for those who are able. Each comes in its time.',
              'الشهادتان، والصلاة، والزكاة لمن ملك النصاب، وصوم رمضان، وحج البيت مرة في العمر لمن استطاع. وكلٌّ في وقته.',
              'L’attestation, la prière, la zakat pour qui a des biens, le jeûne du Ramadan, et le Hajj une fois dans la vie pour qui le peut. Chacun vient en son temps.'),
      links: [L('/az-zakat/?view=guide', 'payments', t('Zakat', 'الزكاة', 'La zakat')), L('/al-add-at-tanazuli-li-ramadan/', 'nightlight', t('Ramadan', 'رمضان', 'Ramadan')), L('/al-hajj/', 'landscape', t('Hajj & Umrah', 'الحج والعمرة', 'Hajj et ʿOmra'))] },
    { icon: 'restaurant', title: t('Halal and haram in daily life', 'الحلال والحرام في حياتك', 'Le licite et l’illicite au quotidien'),
      text: t('Most things are permitted. Among what is forbidden: pork, blood, animals that died by themselves, wine and all that intoxicates, and gambling. The food of the People of the Book is permitted.',
              'الأصل في الأشياء الحِلّ. ومما حُرّم: الخنزير والدم والميتة، والخمر وكل مسكر، والميسر. وطعام أهل الكتاب حلال.',
              'La plupart des choses sont permises. Parmi ce qui est interdit : le porc, le sang, la bête morte d’elle-même, le vin et tout ce qui enivre, et les jeux de hasard. La nourriture des Gens du Livre est permise.'),
      verse: [5, 90] },
    { icon: 'wb_twilight', title: t('Remembering Allah every day', 'ذكر الله كل يوم', 'Se souvenir d’Allah chaque jour'),
      text: t('A few words morning and evening, after the prayers and before sleeping, keep the heart close to Allah. Start with a few, and add little by little.',
              'كلمات يسيرة صباحًا ومساءً وبعد الصلوات وقبل النوم تُبقي القلب قريبًا من الله. ابدأ بالقليل وزِد شيئًا فشيئًا.',
              'Quelques paroles matin et soir, après les prières et avant de dormir, gardent le cœur proche d’Allah. Commencez par peu, et ajoutez petit à petit.'),
      links: [L('/adhkar-as-sabah-wal-masa/', 'wb_twilight', t('Morning & evening', 'أذكار الصباح والمساء', 'Matin et soir')), L('/al-misbaha/', 'radio_button_checked', t('Tasbih', 'المسبحة', 'Tasbih'))] },
    { icon: 'family_restroom', title: t('Your family and those around you', 'أهلك ومن حولك', 'Votre famille et votre entourage'),
      text: t('Islam asks you to keep being good to your parents and family, even if they are not Muslim — your character is your best invitation.',
              'يأمرك الإسلام ببرّ والديك وصلة أهلك ولو لم يكونوا مسلمين، وحسن خلقك أجمل دعوة.',
              'L’islam vous demande de rester bon envers vos parents et votre famille, même s’ils ne sont pas musulmans — votre comportement est votre plus belle invitation.'),
      verse: [31, 15] },
    { icon: 'stairs', title: t('Step by step', 'خطوة خطوة', 'Pas à pas'),
      text: t('Nobody learns everything at once. Allah does not burden a soul beyond what it can bear. Find a mosque near you, ask questions, and when you make a mistake, turn back to Allah: He loves those who repent.',
              'لا أحد يتعلّم كل شيء دفعة واحدة، ولا يكلّف الله نفسًا إلا وسعها. ابحث عن مسجد قريب، واسأل، وإذا أخطأت فارجع إلى الله فإنه يحب التوابين.',
              'Personne n’apprend tout d’un coup. Allah n’impose à aucune âme plus qu’elle ne peut porter. Trouvez une mosquée près de chez vous, posez des questions, et quand vous vous trompez, revenez à Allah : Il aime ceux qui se repentent.'),
      verse: [2, 286] }
];

// The path in thirty days: when to take each step (the last ones go on for life).
const WHEN = [
    t('Days 1–2', 'اليوم ١–٢', 'Jours 1–2'), t('Days 2–3', 'اليوم ٢–٣', 'Jours 2–3'), t('Days 4–7', 'اليوم ٤–٧', 'Jours 4–7'),
    t('Week 2', 'الأسبوع ٢', 'Semaine 2'), t('Week 2', 'الأسبوع ٢', 'Semaine 2'), t('Week 3', 'الأسبوع ٣', 'Semaine 3'),
    t('Week 3', 'الأسبوع ٣', 'Semaine 3'), t('Week 4', 'الأسبوع ٤', 'Semaine 4'), t('Week 4', 'الأسبوع ٤', 'Semaine 4'),
    t('Ongoing', 'مستمر', 'Toujours')
];

// How to become Muslim: the testimony, with its words and meaning (shown above the path).
const HOW = {
    sections: [
        {
            id: 'how', icon: 'auto_awesome', title: t('How to become Muslim', 'كيف تدخل الإسلام', 'Comment devenir musulman'),
            blocks: [
                { p: t('A Muslim is someone who submits to Allah and accepts His guidance — of any race, country or culture. You enter Islam by saying the testimony of faith (shahada), believing it sincerely and understanding what it means.',
                    'المسلم من استسلم لله وقبل هدايته، من أي عرقٍ أو بلدٍ أو ثقافة. وتدخل الإسلام بالنطق بالشهادتين مؤمناً بهما صادقاً فاهماً لمعناهما.',
                    'Un musulman est quelqu’un qui se soumet à Allah et accepte Sa guidée — quelle que soit sa race, son pays ou sa culture. On entre en islam en prononçant l’attestation de foi (chahada), en y croyant sincèrement et en comprenant son sens.') },
                { hadith: { text: t('Ashhadu an lā ilāha illā-llāh, wa ashhadu anna Muḥammadan rasūlu-llāh — I bear witness that there is no god worthy of worship but Allah, and I bear witness that Muhammad is the Messenger of Allah.',
                    'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
                    'Achhadou an lā ilāha illā-llāh, wa achhadou anna Mouḥammadan rasoūlou-llāh — J’atteste qu’il n’y a de divinité digne d’adoration qu’Allah, et j’atteste que Muhammad est le Messager d’Allah.'),
                    ref: t('The testimony of faith', 'الشهادتان', 'L’attestation de foi') } },
                { p: t('If you already believe its meaning, you do not need to wait until you know every rule or say the Arabic perfectly.', 'إن كنت مؤمناً بمعناها فلا تؤخّرها حتى تعرف كل الأحكام أو تتقن نطقها بالعربية.', 'Si vous croyez déjà à son sens, inutile d’attendre de connaître toutes les règles ou de bien prononcer l’arabe.') },
                { verse: [3, 19] }
            ]
        },
        {
            id: 'witness', icon: 'groups', title: t('Do I need witnesses?', 'هل أحتاج إلى شهود؟', 'Faut-il des témoins ?'),
            blocks: [
                { p: t('No. Saying it sincerely, even alone, makes you Muslim: Allah knows your faith. Saying it before Muslims helps — they can welcome you, support you and teach you. No certificate is needed either; some mosques give one for paperwork.',
                    'لا، تكفي الشهادة الصادقة ولو كنت وحدك، فالله يعلم إيمانك. لكن قولها أمام المسلمين نافع: يرحّبون بك ويعينونك ويعلّمونك. ولا تلزمك شهادة مكتوبة، وبعض المساجد تعطيها للأوراق الإدارية.',
                    'Non. La dire sincèrement, même seul, fait de vous un musulman : Allah connaît votre foi. La dire devant des musulmans aide — ils peuvent vous accueillir, vous soutenir et vous enseigner. Aucun certificat n’est requis ; certaines mosquées en donnent un pour les démarches.') },
                { links: [{ href: '/ahl-al-muslim-al-jadid/', icon: 'family_restroom', label: t('Telling your family', 'إخبار الأهل بإسلامك', 'Annoncer sa conversion à sa famille') }, { href: 'https://www.google.com/maps/search/mosque', icon: 'mosque', label: t('Find a mosque near you', 'ابحث عن مسجد قريب', 'Trouver une mosquée près de chez vous') },
                    { href: '/taarraf-ala-al-islam/', icon: 'public', label: t('Discover Islam', 'تعرّف على الإسلام', 'Découvrir l’islam') }] }
            ]
        }
    ]
};

const FAQ = [
    { q: t('Do I have to change my name?', 'هل يجب أن أغيّر اسمي؟', 'Dois-je changer de nom ?'),
      a: t('No. You may keep your name, unless its meaning goes against Islam — for example a name meaning “servant” of someone other than Allah. Taking a new name is allowed, not required.',
           'لا، يمكنك أن تحتفظ باسمك، إلا إن كان معناه مخالفًا للإسلام، كالتعبيد لغير الله. واتخاذ اسم جديد جائز لا واجب.',
           'Non. Vous pouvez garder votre nom, sauf si son sens va contre l’islam — par exemple un nom signifiant « serviteur » d’un autre qu’Allah. Prendre un nouveau nom est permis, non obligatoire.') },
    { q: t('Must I learn Arabic first?', 'هل يجب أن أتعلّم العربية أولًا؟', 'Dois-je d’abord apprendre l’arabe ?'),
      a: t('No. Learn what the prayer needs — al-Fatiha and a few phrases — step by step, and read the Quran in your language to understand it.',
           'لا، تعلّم ما تحتاجه الصلاة — الفاتحة وبعض الأذكار — خطوة خطوة، واقرأ معاني القرآن بلغتك لتفهمه.',
           'Non. Apprenez ce que demande la prière — al-Fatiha et quelques formules — pas à pas, et lisez le Coran dans votre langue pour le comprendre.') },
    { q: t('My family is not Muslim. What should I do?', 'أهلي غير مسلمين، فماذا أفعل؟', 'Ma famille n’est pas musulmane. Que faire ?'),
      a: t('Stay kind, patient and close to them. Islam commands good treatment of parents even when they do not share your faith (31:15).',
           'ابقَ بارًّا بهم صبورًا قريبًا منهم، فالإسلام يأمر بالإحسان إلى الوالدين وإن لم يكونا على دينك (لقمان 15).',
           'Restez bon, patient et proche d’eux. L’islam ordonne de bien traiter ses parents même s’ils ne partagent pas votre foi (31:15).') },
    { q: t('What if I make mistakes?', 'ماذا لو أخطأت؟', 'Et si je fais des erreurs ?'),
      a: t('Every believer makes mistakes. Ask Allah’s forgiveness and keep going: His mercy is wider than any sin (39:53).',
           'كل مؤمن يخطئ، فاستغفر الله وامضِ، فرحمته أوسع من كل ذنب (الزمر 53).',
           'Tout croyant se trompe. Demandez pardon à Allah et continuez : Sa miséricorde est plus vaste que tout péché (39:53).') },
    { q: t('Do I have to tell everyone at once?', 'هل يجب أن أُعلن إسلامي للجميع فوراً؟', 'Dois-je l’annoncer à tout le monde tout de suite ?'),
      a: t('No. There is no need for a public announcement. Use wisdom and think of your circumstances.', 'لا، لا يلزمك إعلان عام. تصرّف بحكمة وانظر في ظروفك.', 'Non. Aucune annonce publique n’est nécessaire. Agissez avec sagesse selon votre situation.') },
    { q: t('Do I need to go to a mosque or get a certificate?', 'هل يجب أن أذهب إلى المسجد أو آخذ شهادة؟', 'Dois-je aller à la mosquée ou obtenir un certificat ?'),
      a: t('Neither is required to become Muslim, but a trustworthy mosque or community makes the first months much easier.', 'لا يُشترط أيٌّ منهما لدخول الإسلام، لكن المسجد أو الصحبة الصالحة تيسّر الأشهر الأولى كثيراً.', 'Ni l’un ni l’autre n’est requis pour devenir musulman, mais une mosquée ou une communauté de confiance facilite beaucoup les premiers mois.') },
    { q: t('What should I focus on first?', 'بماذا أبدأ؟', 'Par quoi commencer ?'),
      a: t('The shahada and tawhid, wudu, the five prayers and al-Fatiha — before trying to master every detail. It is better to learn the essentials well than to be overwhelmed.', 'بالشهادتين والتوحيد، ثم الوضوء والصلوات الخمس والفاتحة، قبل الإحاطة بالتفاصيل. وإتقان الأساسيات خير من أن تُثقل نفسك.', 'La chahada et l’unicité, les ablutions, les cinq prières et al-Fatiha — avant de vouloir tout maîtriser. Mieux vaut bien apprendre l’essentiel que se surcharger.') },
    { q: t('What if I sin after becoming Muslim?', 'ماذا لو أذنبت بعد إسلامي؟', 'Et si je pèche après être devenu musulman ?'),
      a: t('Do not despair. Stop the sin, regret it, ask Allah’s forgiveness and resolve not to return; if it wronged someone, set it right where you can. “Do not despair of the mercy of Allah” (39:53).', 'لا تيأس: أقلع عن الذنب، واندم عليه، واستغفر الله، واعزم ألا تعود، وإن كان فيه حق لأحد فردّه ما استطعت. ﴿لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ﴾ (الزمر ٥٣).', 'Ne désespérez pas. Arrêtez le péché, regrettez-le, demandez pardon à Allah et décidez de ne pas y revenir ; s’il a lésé quelqu’un, réparez si vous le pouvez. « Ne désespérez pas de la miséricorde d’Allah » (39:53).') },
    { q: t('Should I take a bath (ghusl) when I become Muslim?', 'هل أغتسل عند إسلامي؟', 'Dois-je prendre un bain (ghousl) en devenant musulman ?'),
      a: t('Yes, it is the Sunnah: when Qays ibn ʿAsim became Muslim, the Prophet ﷺ told him to bathe with water and lote leaves (al-Tirmidhi 605). Some scholars say it is a duty, most that it is recommended; scholars also recommend washing your clothes.', 'نعم، هو السنة: لما أسلم قيس بن عاصم أمره النبي ﷺ أن يغتسل بماء وسدر (الترمذي ٦٠٥). وأوجبه بعض العلماء، واستحبه الأكثرون، ويُستحب أن يغسل ثيابه.', 'Oui, c’est la Sunna : quand Qays ibn ʿAsim devint musulman, le Prophète ﷺ lui ordonna de se laver avec de l’eau et du jujubier (at-Tirmidhi 605). Certains savants en font un devoir, la plupart le recommandent ; on recommande aussi de laver ses vêtements.') },
    { q: t('What happens to the good I did before Islam?', 'وما مصير الخير الذي عملته قبل الإسلام؟', 'Qu’advient-il du bien fait avant l’islam ?'),
      a: t('It is kept for you. Hakim ibn Hizam had freed a hundred slaves before Islam and asked about it; he said: “You have become Muslim with all the good you did before” (Bukhari 1436, Muslim 123). And Islam wipes out the wrongs of the past (Muslim 121).', 'يُحفظ لك. أعتق حكيم بن حزام في الجاهلية مئة رقبة، فسأل عن ذلك فقال ﷺ: «أَسْلَمْتَ عَلَى مَا سَلَفَ مِنْ خَيْرٍ» (البخاري ١٤٣٦، مسلم ١٢٣). والإسلام يهدم ما كان قبله من السيئات (مسلم ١٢١).', 'Il vous est gardé. Hakim ibn Hizam avait affranchi cent esclaves avant l’islam et l’interrogea à ce sujet ; il dit : « Tu es devenu musulman avec tout le bien que tu as fait avant » (Boukhari 1436, Mouslim 123). Et l’islam efface les fautes du passé (Mouslim 121).') },
    { q: t('I made a vow before becoming Muslim', 'نذرت نذراً قبل إسلامي', 'J’ai fait un vœu avant de devenir musulman'),
      a: t('If it is something good, fulfil it. ʿUmar had vowed before Islam to spend a night in retreat in the Sacred Mosque; he said: “Fulfil your vow” (Bukhari 2032).', 'إن كان في طاعة فأوفِ به. نذر عمر في الجاهلية أن يعتكف ليلة في المسجد الحرام، فقال له ﷺ: «أَوْفِ بِنَذْرِكَ» (البخاري ٢٠٣٢).', 'Si c’est une chose bonne, accomplissez-le. ʿOumar avait fait vœu avant l’islam d’une nuit de retraite à la Mosquée sacrée ; il lui dit : « Accomplis ton vœu » (Boukhari 2032).') },
    { q: t('I am married to more than four wives, or to two sisters', 'أسلمت وتحتي أكثر من أربع، أو أختان', 'Je suis marié à plus de quatre femmes, ou à deux sœurs'),
      a: t('Keep four: Ghaylan al-Thaqafi became Muslim with ten wives and was told “choose four of them” (al-Tirmidhi 1128). With two sisters, keep one of them: “divorce whichever you wish” (Abu Dawud 2243). Ask a scholar near you to guide you through it.', 'تمسك أربعاً: أسلم غيلان الثقفي وتحته عشر نسوة فقال له ﷺ: «اخْتَرْ مِنْهُنَّ أَرْبَعًا» (الترمذي ١١٢٨). وفي الأختين تمسك إحداهما: «طَلِّقْ أَيَّتَهُمَا شِئْتَ» (أبو داود ٢٢٤٣). واسأل عالماً قريباً منك ليعينك.', 'Gardez-en quatre : Ghaylan ath-Thaqafi devint musulman avec dix épouses et on lui dit « choisis-en quatre » (at-Tirmidhi 1128). Avec deux sœurs, gardez l’une d’elles : « divorce celle que tu veux » (Abou Dawoud 2243). Demandez à un savant proche de vous de vous accompagner.') },
    { q: t('Must a man be circumcised?', 'هل يلزمني الختان؟', 'Un homme doit-il être circoncis ?'),
      a: t('For a man it is part of the fitra and a duty for most scholars: he ﷺ told a new Muslim, “Remove the hair of disbelief and be circumcised” (Abu Dawud 356) — the hair meaning a style that marked another religion, not that every convert shaves his head. If it would truly harm you, ask a scholar.', 'هو من الفطرة وواجب على الرجال عند أكثر العلماء، قال ﷺ لمن أسلم: «أَلْقِ عَنْكَ شَعْرَ الْكُفْرِ وَاخْتَتِنْ» (أبو داود ٣٥٦)، والمراد بالشعر ما كان شعاراً للكفار، لا أن يحلق كل من أسلم رأسه. فإن خشيت ضرراً حقيقياً فاسأل عالماً.', 'Pour un homme, cela fait partie de la fitra et c’est un devoir pour la plupart des savants : il ﷺ dit à un nouveau musulman « Ôte de toi les cheveux de la mécréance et fais-toi circoncire » (Abou Dawoud 356) — il s’agit d’une coiffure qui marquait une autre religion, pas de raser la tête de tout converti. Si cela vous nuirait vraiment, demandez à un savant.') },
    { q: t('Is there a supplication for a new Muslim?', 'هل من دعاء للمسلم الجديد؟', 'Y a-t-il une invocation pour un nouveau musulman ?'),
      a: t('When a man became Muslim, the Prophet ﷺ taught him the prayer, then told him to ask with these words: «اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَعَافِنِي، وَارْزُقْنِي» — O Allah, forgive me, have mercy on me, guide me, keep me well and provide for me (Muslim 2697).', 'كان الرجل إذا أسلم علّمه النبي ﷺ الصلاة، ثم أمره أن يدعو بهؤلاء الكلمات: «اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَعَافِنِي، وَارْزُقْنِي» (مسلم ٢٦٩٧).', 'Quand un homme devenait musulman, le Prophète ﷺ lui apprenait la prière, puis lui disait de demander avec ces mots : «اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَعَافِنِي، وَارْزُقْنِي» — Ô Allah, pardonne-moi, fais-moi miséricorde, guide-moi, préserve-moi et accorde-moi ma subsistance (Mouslim 2697).') },
    { q: t('I have little time left to do good', 'بقي لي من العمر قليل', 'Il me reste peu de temps pour faire le bien'),
      a: t('A man in armour asked whether to fight or become Muslim first. “Become Muslim, then fight.” He did and was killed, and the Prophet ﷺ said: “He did little and was rewarded much” (Bukhari 2808). Allah gives great reward for little.', 'جاء رجل مقنّع بالحديد فقال: أقاتل أو أسلم؟ قال: «أَسْلِمْ ثُمَّ قَاتِلْ»، فأسلم ثم قاتل فقُتل، فقال ﷺ: «عَمِلَ قَلِيلًا وَأُجِرَ كَثِيرًا» (البخاري ٢٨٠٨). فالله يعطي الأجر الكثير على العمل اليسير.', 'Un homme en armure demanda s’il devait combattre ou devenir musulman d’abord. « Deviens musulman, puis combats. » Il le fit et fut tué, et le Prophète ﷺ dit : « Il a peu fait et a été beaucoup récompensé » (Boukhari 2808). Allah donne une grande récompense pour peu.') }
];

// For those who welcome a new Muslim: the Prophet's ﷺ way with them and their rights, from «المفيد في التعامل مع
// المسلم الجديد» (Muhammad Salih al-Munajjid). Hadith numbers checked in /api/hadith.
const WELCOME = {
    sections: [
        {
            id: 'welcome', icon: 'waving_hand', title: t('For those who welcome a new Muslim', 'لمن يستقبل مسلماً جديداً', 'Pour ceux qui accueillent un nouveau musulman'),
            blocks: [
                { p: t('The Prophet ﷺ longed for people’s guidance and rejoiced at each new Muslim: he drew close to them, taught them, was kind to them, prayed for them and looked after them. From «المفيد في التعامل مع المسلم الجديد» by Muhammad Salih al-Munajjid.', 'كان النبي ﷺ حريصاً على إسلام أمته، شديد الفرح بإسلام الواحد منهم: يقبل عليه يثبّته ويعلّمه، ويحسن إليه ويدعو له، ويتفقّد أحواله ويواسيه. من كتاب «المفيد في التعامل مع المسلم الجديد» للشيخ محمد صالح المنجد.', 'Le Prophète ﷺ désirait la guidée des gens et se réjouissait de chaque nouveau musulman : il s’approchait de lui, l’enseignait, était bon envers lui, priait pour lui et prenait soin de lui. D’après « al-Moufid » de Muhammad Salih al-Munajjid.') },
                { list: [
                    t('Rejoice at it. When a Jewish boy who served him became Muslim on his sickbed, he left saying: “Praise be to Allah who saved him from the Fire” (Bukhari 1356).', 'افرح بإسلامه: لما أسلم الغلام اليهودي الذي كان يخدمه وهو مريض، خرج ﷺ وهو يقول: «الْحَمْدُ لِلَّهِ الَّذِي أَنْقَذَهُ مِنَ النَّارِ» (البخاري ١٣٥٦).', 'Réjouissez-vous. Quand un garçon juif qui le servait devint musulman sur son lit de malade, il sortit en disant : « Louange à Allah qui l’a sauvé du Feu » (Boukhari 1356).'),
                    t('Pray for guidance. He prayed “O Allah, guide Daws and bring them” (Bukhari 2937), and for the mother of Abu Hurayra, who became Muslim that very day (Muslim 2491).', 'ادعُ لهم بالهداية: دعا ﷺ: «اللَّهُمَّ اهْدِ دَوْسًا وَائْتِ بِهِمْ» (البخاري ٢٩٣٧)، ودعا لأم أبي هريرة فأسلمت يومها (مسلم ٢٤٩١).', 'Priez pour leur guidée. Il pria « Ô Allah, guide Daws et amène-les » (Boukhari 2937), et pour la mère d’Abou Hourayra, qui devint musulmane le jour même (Mouslim 2491).'),
                    t('Teach gently and step by step. To ʿAmr ibn ʿAbasa he taught the times of prayer and the virtue of wudu (Muslim 832); of Thaqif, who held back from zakat and jihad, he said: “They will give charity and strive once they are Muslim” (Abu Dawud 3025).', 'علّمه برفق وتدرّج: علّم ﷺ عمرو بن عبسة أوقات الصلاة وفضل الوضوء (مسلم ٨٣٢)، وقال في ثقيف لما اشترطوا ألا صدقة عليهم ولا جهاد: «سَيَتَصَدَّقُونَ وَيُجَاهِدُونَ إِذَا أَسْلَمُوا» (أبو داود ٣٠٢٥).', 'Enseignez avec douceur et par étapes. À ʿAmr ibn ʿAbasa il apprit les heures de prière et le mérite des ablutions (Mouslim 832) ; de Thaqif, qui rechignait à la zakat et au jihad, il dit : « Ils donneront l’aumône et lutteront une fois musulmans » (Abou Dawoud 3025).'),
                    t('Be generous. Asked for something for Islam, he never refused; he gave a man a flock filling a valley, and the man told his people: “Become Muslim: Muhammad gives like one who does not fear poverty” (Muslim 2312).', 'كن كريماً: ما سُئل ﷺ على الإسلام شيئاً إلا أعطاه، فأعطى رجلاً غنماً بين جبلين، فرجع إلى قومه فقال: يا قوم أسلموا، فإن محمداً يعطي عطاء لا يخشى الفاقة (مسلم ٢٣١٢).', 'Soyez généreux. Sollicité pour l’islam, il ne refusait jamais ; il donna à un homme un troupeau remplissant une vallée, et l’homme dit aux siens : « Devenez musulmans : Muhammad donne comme qui ne craint pas la pauvreté » (Mouslim 2312).'),
                    t('Look after their needs and health: when the men of ʿUkl fell ill in Madina, he sent them out with his camels to recover (Bukhari 233).', 'اهتم بحوائجهم وصحتهم: لما اجتوى نفر من عكل المدينة وسقمت أجسامهم، أخرجهم ﷺ مع راعيه في إبله ليصحّوا (البخاري ٢٣٣).', 'Prenez soin de leurs besoins et de leur santé : quand les hommes de ʿOukl tombèrent malades à Médine, il les envoya avec ses chameaux pour se rétablir (Boukhari 233).'),
                    t('Avoid what may put them off. He did not rebuild the Kaʿba on Ibrahim’s foundations because Quraysh were new to Islam (Bukhari 1586, Muslim 1333). And when it was not safe, he told Abu Dharr to keep his Islam to himself for a while (Bukhari 3522).', 'تجنّب ما ينفّرهم: ترك ﷺ إعادة بناء الكعبة على قواعد إبراهيم لحداثة قريش بالكفر (البخاري ١٥٨٦، مسلم ١٣٣٣). وقال لأبي ذر لما خاف عليه: «اكْتُمْ هَذَا الْأَمْرَ» (البخاري ٣٥٢٢).', 'Évitez ce qui peut les rebuter. Il ne reconstruisit pas la Kaʿba sur les fondations d’Ibrahim parce que Qouraych était nouvellement musulmane (Boukhari 1586, Mouslim 1333). Et quand ce n’était pas sûr, il dit à Abou Dharr de garder son islam pour lui un temps (Boukhari 3522).'),
                    t('Teach them, then let them teach their people: “Go back to your families, stay with them, teach them and command them” (Bukhari 631).', 'علّمهم ثم أرسلهم إلى قومهم: «ارْجِعُوا إِلَى أَهْلِيكُمْ فَأَقِيمُوا فِيهِمْ وَعَلِّمُوهُمْ وَمُرُوهُمْ» (البخاري ٦٣١).', 'Enseignez-leur, puis laissez-les enseigner les leurs : « Retournez auprès de vos familles, restez avec elles, enseignez-leur et ordonnez-leur le bien » (Boukhari 631).')
                ] },
                { h: t('Their rights on us', 'حقوق المسلمين الجدد', 'Leurs droits sur nous') },
                { steps: [
                    { title: t('Teach them what they need of Islam, in simple, practical ways', 'تعليمه ما يلزمه من أحكام الإسلام بطرق ميسّرة وعملية', 'Leur enseigner ce dont ils ont besoin de l’islam, de façon simple et pratique') },
                    { title: t('Give them supportive company and a caring home: a centre or a mosque', 'أن يجد الرفقة المساندة ومحاضن الرعاية الأخوية (مراكز أو مساجد)', 'Leur offrir une compagnie qui soutient et un lieu d’accueil fraternel : un centre ou une mosquée') },
                    { title: t('Help them keep understanding and practising, gradually', 'تمكينه من مواصلة رحلة الفهم والتطبيق التدريجي للإسلام', 'Les aider à continuer de comprendre et de pratiquer, progressivement') },
                    { title: t('Prepare them to explain their new faith in a way that suits their surroundings', 'تأهيله للتعريف بمعتقده الجديد بما يناسب بيئته وظروفه', 'Les préparer à présenter leur nouvelle foi d’une façon adaptée à leur entourage') },
                    { title: t('Help them face any hardship their Islam brings', 'مساعدته على احتواء أي تداعيات أو مواقف سلبية قد تطرأ بسبب إسلامه', 'Les aider à faire face aux difficultés que leur islam peut entraîner') }
                ] },
                { tip: t('Take them as brothers and sisters: love for them what you love for yourself. “A Muslim is the brother of a Muslim: he does not wrong him, abandon him or look down on him” (Muslim 2564). And the good news: this religion will reach wherever night and day reach.', 'اتخذهم إخواناً، تحب لهم ما تحب لنفسك: «الْمُسْلِمُ أَخُو الْمُسْلِمِ، لَا يَظْلِمُهُ وَلَا يَخْذُلُهُ وَلَا يَحْقِرُهُ» (مسلم ٢٥٦٤). وبشارة: هذا الدين سيبلغ ما بلغ الليل والنهار.', 'Prenez-les pour frères et sœurs : aimez pour eux ce que vous aimez pour vous. « Le musulman est le frère du musulman : il ne lui fait pas de tort, ne l’abandonne pas et ne le méprise pas » (Mouslim 2564). Et la bonne nouvelle : cette religion atteindra tout ce que la nuit et le jour atteignent.'), icon: 'favorite' }
            ]
        }
    ]
};

export class NewmuslimApp extends I18nElement {
    static properties = { done: { state: true } };

    static strings = {
        en: { title: 'Welcome to Islam', lead: 'A starter path for new Muslims: ten steps, at your own pace. Tick them as you go.', progress: '{a} of {b} steps', mark: 'I have done this', path: 'Your 30-day starter path', faq: 'Questions new Muslims ask', inThis: 'On this page' },
        ar: { title: 'مرحبًا بك في الإسلام', lead: 'طريق للمسلم الجديد: عشر خطوات، على مهلك. علّم كل خطوة إذا أتممتها.', progress: '{a} من {b} خطوات', mark: 'أتممت هذه الخطوة', path: 'طريقك في ثلاثين يوماً', faq: 'أسئلة يطرحها المسلم الجديد', inThis: 'في هذه الصفحة' },
        fr: { title: 'Bienvenue dans l’islam', lead: 'Un parcours pour les nouveaux musulmans : dix étapes, à votre rythme. Cochez-les au fur et à mesure.', progress: '{a} étapes sur {b}', mark: 'C’est fait', path: 'Votre parcours de 30 jours', faq: 'Questions des nouveaux musulmans', inThis: 'Dans cette page' }
    };

    static styles = [base, pinnedRow, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #365191;
            background: radial-gradient(120% 50% at 50% 0%, color-mix(in srgb, var(--c) 12%, transparent), transparent 70%); }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
        .hero { text-align: center; display: grid; gap: 8px; padding-top: 10px; }
        .hero h1 { font-size: var(--bb-h1, 1.9rem); }
        .hero p { color: var(--bb-muted); line-height: 1.7; }
        .meter { display: flex; align-items: center; gap: 10px; }
        .meter .track { flex: 1; height: 8px; border-radius: 4px; background: var(--bb-surface-2); overflow: hidden; }
        .meter .track span { display: block; height: 100%; background: var(--c); transition: width .3s; }
        .steps { list-style: none; display: grid; gap: 12px; }
        .step { padding: 16px; display: grid; gap: 10px; }
        .step.done { border-color: color-mix(in srgb, var(--c) 50%, var(--bb-border)); }
        .step header { display: flex; align-items: center; gap: 12px; }
        .num { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; flex: none; font-weight: 700; color: var(--ct);
            background: color-mix(in srgb, var(--c) 14%, transparent); font-variant-numeric: tabular-nums; }
        .step.done .num { color: #fff; background: var(--c); }
        .step header b { flex: 1; font-size: 1.05rem; line-height: 1.4; }
        .step p { line-height: 1.85; }
        .hadith { margin: 0; padding: 10px 14px; border-inline-start: 4px solid var(--c); border-radius: var(--bb-radius-sm);
            background: color-mix(in srgb, var(--c) 8%, transparent); display: grid; gap: 4px; line-height: 1.85; }
        .hadith cite { font-style: normal; font-size: .85rem; color: var(--bb-muted); }
        label.mark { display: flex; align-items: center; gap: 8px; color: var(--bb-muted); font-size: .92rem; cursor: pointer; }
        label.mark input { width: 20px; height: 20px; accent-color: var(--c); }
        h2 { font-size: var(--bb-h2, 1.05rem); scroll-margin-top: calc(var(--bb-bar-h) + 62px); }
        .faq { display: grid; gap: 8px; }
        .when { font-size: .75rem; min-height: 26px; color: var(--ct); border-color: var(--c); }
        .faq details { padding: 14px 16px; }
        .faq summary { cursor: pointer; font-weight: 600; }
        .faq p { margin-top: 8px; color: var(--bb-muted); line-height: 1.85; }
    `];

    constructor() {
        super();
        this.spy = new SectionSpy(this, () => this.sections.map(x => this.section(x.id)));
        this.done = store.get('newmuslim.done', []);
    }

    connectedCallback() {
        super.connectedCallback();
        loadSurahs().then(() => this.requestUpdate(), () => {});
        saveProgress('newmuslim', { ar: 'مرحبًا بك في الإسلام', en: 'Welcome to Islam', fr: 'Bienvenue dans l’islam' });
    }

    toggle(i) {
        const set = new Set(this.done);
        set.has(i) ? set.delete(i) : set.add(i);
        this.done = [...set];
        store.set('newmuslim.done', this.done);
    }

    /** The page's sections, in order: the two guides' own sections and the path and questions between them. */
    get sections() {
        const g = d => d.sections.map(x => ({ id: x.id, icon: x.icon, title: x.title }));
        return [...g(HOW),
            { id: 'path', icon: 'stairs', title: this.t('path') },
            { id: 'faq', icon: 'help', title: this.t('faq') },
            ...g(WELCOME)];
    }

    /** A section's element, on this page or inside one of its two guides. */
    section(id) {
        return this.renderRoot.getElementById(id) || [...this.renderRoot.querySelectorAll('bb-guide')].map(g => g.renderRoot?.getElementById(id)).find(Boolean);
    }

    /** Scroll to a section (inside a guide or on this page) and put it in the URL. */
    jump(id, smooth = true) {
        const guide = [...this.renderRoot.querySelectorAll('bb-guide')].find(x => x.renderRoot?.getElementById(id));
        if (guide) return guide.jump(id, smooth);
        jumpTo(this.renderRoot, id, smooth);
    }

    // #path and #faq open there (the guides open their own sections); again once the verses have loaded.
    firstUpdated() {
        const go = () => {
            const id = decodeURIComponent(location.hash.slice(1));
            if (id !== 'path' && id !== 'faq') return;
            setTimeout(() => this.jump(id, false), 250);
            setTimeout(() => this.jump(id, false), 1400);
        };
        go();
        window.addEventListener('hashchange', go);
    }

    render() {
        const Lg = this.lang;
        return html`
            <bb-app-bar app="newmuslim"></bb-app-bar>
            <main @open-verse=${e => this.renderRoot.querySelector('bb-verse-modal').open(e.detail.s, e.detail.from, e.detail.to)}>
                <section class="hero"><h1>${this.t('title')}</h1><p>${this.t('lead')}</p></section>
                <nav class="toc pinned" aria-label=${this.t('inThis')}>
                    ${this.sections.map(x => html`<button class="chip ${this.spy.active === x.id ? 'on' : ''}" @click=${() => this.jump(x.id)}>${icon(x.icon)}${typeof x.title === 'string' ? x.title : pick(x.title, Lg)}</button>`)}
                </nav>
                <bb-guide .doc=${HOW} key="newmuslim.how" style="--app-color:var(--c)"></bb-guide>
                <h2 id="path">${this.t('path')}</h2>
                <div class="meter"><span>${this.t('progress', { a: this.num(this.done.length), b: this.num(STEPS.length) })}</span>
                    <span class="track"><span style="width:${(this.done.length / STEPS.length) * 100}%"></span></span></div>
                <ol class="steps">
                    ${STEPS.map((s, i) => {
                        const on = this.done.includes(i);
                        return html`<li class="step card ${on ? 'done' : ''}">
                            <header><span class="num">${on ? icon('check') : this.num(i + 1)}</span><b>${pick(s.title, Lg)}</b><span class="chip when">${pick(WHEN[i], Lg)}</span></header>
                            <p>${richText(pick(s.text, Lg))}</p>
                            ${s.hadith ? html`<blockquote class="hadith"><span>${pick(s.hadith.text, Lg)}</span><cite>${richText(this.digitsIn(pick(s.hadith.ref, Lg)))}</cite></blockquote>` : ''}
                            ${s.verse ? html`<bb-verse-quote s=${s.verse[0]} from=${s.verse[1]}></bb-verse-quote>` : ''}
                            ${s.links ? html`<div class="links">${s.links.map(l => html`<a class="btn ghost" href=${l.href}>${icon(l.icon)}${pick(l.label, Lg)}</a>`)}</div>` : ''}
                            <label class="mark"><input type="checkbox" .checked=${on} @change=${() => this.toggle(i)}>${this.t('mark')}</label>
                        </li>`;
                    })}
                </ol>
                <h2 id="faq">${this.t('faq')}</h2>
                <div class="faq">${FAQ.map(f => html`<details class="card"><summary>${pick(f.q, Lg)}</summary><p>${richText(this.digitsIn(pick(f.a, Lg)))}</p></details>`)}</div>
                <bb-guide .doc=${WELCOME} key="newmuslim.welcome" style="--app-color:var(--c)"></bb-guide>
            </main>
            <bb-verse-modal></bb-verse-modal>`;
    }
}

customElements.get('newmuslim-app') || customElements.define('newmuslim-app', NewmuslimApp);
