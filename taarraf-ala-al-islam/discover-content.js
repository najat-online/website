// Discover Islam: eleven questions a person who is not Muslim may ask, answered simply, each
// with its verses (shown by <bb-verse-quote> from /api/quran). The last step is the testimony
// of faith. Hadith texts are copied from /api/hadith.
const t = (en, ar, fr) => ({ en, ar, fr });

export const STEPS = [
    {
        id: 'why', icon: 'help',
        q: t('Why are we here?', 'لماذا نحن هنا؟', 'Pourquoi sommes-nous ici ?'),
        text: [
            t('Every one of us asks this one day. Islam answers it clearly: we were not created by chance, nor in vain.',
              'كلّ واحد منّا يسأل هذا السؤال يوماً. والإسلام يجيب عنه بوضوح: لم نُخلق صدفةً ولا عبثاً.',
              'Chacun de nous se pose un jour cette question. L’islam y répond clairement : nous n’avons pas été créés par hasard, ni en vain.'),
            t('One God created us, gave us a mind to think and a heart to feel, and created us to know Him and worship Him: to live this life in truth, kindness and gratitude, then to return to Him.',
              'خلقنا إلهٌ واحد، ووهبنا عقلاً نفكّر به وقلباً نشعر به، وخلقنا لنعرفه ونعبده: لنعيش هذه الحياة بالحقّ والإحسان والشكر، ثم نرجع إليه.',
              'Un Dieu unique nous a créés, nous a donné un esprit pour réfléchir et un cœur pour ressentir, et nous a créés pour Le connaître et L’adorer : vivre cette vie dans la vérité, la bonté et la gratitude, puis retourner à Lui.')
        ],
        verses: [[23, 115], [51, 56]]
    },
    {
        id: 'god', icon: 'brightness_7',
        q: t('Who is God?', 'من هو الله؟', 'Qui est Dieu ?'),
        text: [
            t('Allah is the Arabic word for God — the same word Arabic-speaking Christians and Jews use. He is One, with no partner, no son and no equal.',
              '«الله» هو اسم الإله الواحد في العربية. وهو أحد لا شريك له، ولا ولد له، ولا مثيل له.',
              'Allah est le mot arabe pour Dieu — celui qu’emploient aussi les chrétiens et les juifs arabophones. Il est Unique, sans associé, sans fils et sans égal.'),
            t('He created everything and nothing resembles Him. He is the Most Merciful, and He is near: He answers whoever calls on Him, in any language, without any intermediary.',
              'خلق كلّ شيء، وليس كمثله شيء. وهو الرحمن الرحيم، قريبٌ يجيب من دعاه، بأيّ لغة، بلا واسطة.',
              'Il a tout créé et rien ne Lui ressemble. Il est le Tout Miséricordieux, et Il est proche : Il répond à qui L’invoque, en toute langue, sans intermédiaire.')
        ],
        verses: [[112, 1, 4], [2, 186]]
    },
    {
        id: 'prophets', icon: 'diversity_1',
        q: t('One message, many messengers', 'رسالة واحدة ورسل كثيرون', 'Un seul message, de nombreux messagers'),
        text: [
            t('Muslims believe in all the prophets God sent: Adam, Noah, Abraham, Moses, Jesus and Muhammad, peace be upon them all.',
              'يؤمن المسلمون بكلّ الأنبياء الذين أرسلهم الله: آدم ونوح وإبراهيم وموسى وعيسى ومحمد، عليهم الصلاة والسلام.',
              'Les musulmans croient en tous les prophètes envoyés par Dieu : Adam, Noé, Abraham, Moïse, Jésus et Muhammad, que la paix soit sur eux.'),
            t('They all brought the same message: worship God alone and do good. “Islam” means submitting oneself to God; it is that same message, completed — not a new religion.',
              'وكلّهم جاؤوا برسالة واحدة: أن يُعبد الله وحده، وأن يُعمل الخير. و«الإسلام» هو الاستسلام لله، وهو هذه الرسالة نفسها في تمامها، لا دين جديد.',
              'Tous ont apporté le même message : adorer Dieu seul et faire le bien. « Islam » signifie se soumettre à Dieu ; c’est ce même message, parachevé — non une religion nouvelle.')
        ],
        verses: [[21, 25], [2, 136]]
    },
    {
        id: 'jesus', icon: 'star',
        q: t('Jesus and Mary in Islam', 'عيسى ومريم في الإسلام', 'Jésus et Marie dans l’islam'),
        text: [
            t('Muslims love and honour Jesus as one of the greatest messengers of God. He was born miraculously of the Virgin Mary, without a father, and performed miracles by God’s permission. A whole chapter of the Quran bears Mary’s name.',
              'يحبّ المسلمون عيسى عليه السلام ويوقّرونه، فهو من أعظم رسل الله. وُلد بمعجزة من مريم العذراء بلا أب، وأجرى الله على يديه المعجزات. وفي القرآن سورة كاملة باسم مريم.',
              'Les musulmans aiment et honorent Jésus comme l’un des plus grands messagers de Dieu. Il est né miraculeusement de la Vierge Marie, sans père, et a accompli des miracles par la permission de Dieu. Un chapitre entier du Coran porte le nom de Marie.'),
            t('In Islam he is a servant and messenger of God, not God nor the son of God — as he says himself in the Quran:',
              'وهو في الإسلام عبد الله ورسوله، لا إله ولا ابن إله، كما قال هو في القرآن:',
              'Dans l’islam, il est serviteur et messager de Dieu, ni Dieu ni fils de Dieu — comme il le dit lui-même dans le Coran :')
        ],
        verses: [[3, 45], [19, 30]]
    },
    {
        id: 'muhammad', icon: 'person',
        q: t('Who was Muhammad ﷺ?', 'من هو محمد ﷺ؟', 'Qui était Muhammad ﷺ ?'),
        text: [
            t('He was born in Mecca around the year 570. Even before prophethood, his people called him “the truthful, the trustworthy”.',
              'وُلد في مكة نحو سنة 570 للميلاد، وكان قومه يلقّبونه قبل النبوة «الصادق الأمين».',
              'Il est né à La Mecque vers l’an 570. Avant même la prophétie, les siens l’appelaient « le véridique, le digne de confiance ».'),
            t('At forty he received the first revelation. For twenty-three years he called people to worship one God, to justice, and to care for orphans, the poor and neighbours. He is the last of the prophets, sent as a mercy.',
              'وفي الأربعين نزل عليه الوحي، فدعا ثلاثاً وعشرين سنة إلى عبادة الله وحده، وإلى العدل، والرحمة باليتيم والفقير والجار. وهو خاتم الأنبياء، أرسله الله رحمة.',
              'À quarante ans, il reçut la première révélation. Pendant vingt-trois ans, il appela à adorer un Dieu unique, à la justice et au soin des orphelins, des pauvres et des voisins. Il est le dernier des prophètes, envoyé comme une miséricorde.')
        ],
        verses: [[21, 107], [68, 4]]
    },
    {
        id: 'quran', icon: 'menu_book',
        q: t('What is the Quran?', 'ما هو القرآن؟', 'Qu’est-ce que le Coran ?'),
        text: [
            t('The Quran is the word of God, revealed to Muhammad ﷺ over twenty-three years. It has been kept in its Arabic text, letter for letter, ever since, and millions of people know it by heart.',
              'القرآن كلام الله، أنزله على محمد ﷺ في ثلاث وعشرين سنة، وحُفظ بنصّه العربي حرفاً حرفاً منذ ذلك الحين، ويحفظه عن ظهر قلب ملايين الناس.',
              'Le Coran est la parole de Dieu, révélée à Muhammad ﷺ en vingt-trois ans. Il est conservé dans son texte arabe, lettre pour lettre, depuis lors, et des millions de personnes le savent par cœur.'),
            t('It speaks to the mind: it invites the reader to reflect, to look at creation and to ask questions.',
              'وهو يخاطب العقل: يدعو قارئه إلى التدبّر، والنظر في الخلق، والسؤال.',
              'Il s’adresse à la raison : il invite le lecteur à réfléchir, à regarder la création et à poser des questions.')
        ],
        verses: [[4, 82], [3, 190]],
        link: { href: '/al-quran-al-karim/', label: t('Read the Quran with its translation', 'اقرأ القرآن مع ترجمته', 'Lire le Coran avec sa traduction') }
    },
    {
        id: 'pillars', icon: 'mosque',
        q: t('What does a Muslim do?', 'ماذا يفعل المسلم؟', 'Que fait un musulman ?'),
        text: [
            t('His life rests on five pillars: the testimony of faith, the five daily prayers, zakat (giving to the poor), fasting the month of Ramadan, and the pilgrimage to Mecca once in a lifetime for whoever is able.',
              'تقوم حياته على خمسة أركان: الشهادتان، والصلوات الخمس، والزكاة للفقراء، وصيام رمضان، وحجّ البيت مرة في العمر لمن استطاع.',
              'Sa vie repose sur cinq piliers : l’attestation de foi, les cinq prières quotidiennes, la zakat (donner aux pauvres), le jeûne du mois de Ramadan et le pèlerinage à La Mecque une fois dans la vie pour qui le peut.'),
            t('And on good character: honesty, mercy, kindness to parents and neighbours, and respect for every human being.',
              'وعلى حسن الخلق: الصدق، والرحمة، وبرّ الوالدين، والإحسان إلى الجار، واحترام كلّ إنسان.',
              'Et sur le bon caractère : l’honnêteté, la miséricorde, la bonté envers les parents et les voisins, et le respect de tout être humain.')
        ],
        hadith: {
            text: t('“Islam is built on five: testifying that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing prayer, giving zakat, pilgrimage, and fasting Ramadan.”',
                    '«بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ»',
                    '« L’islam est bâti sur cinq : attester qu’il n’y a de dieu qu’Allah et que Muhammad est le Messager d’Allah, accomplir la prière, donner la zakat, le pèlerinage et le jeûne du Ramadan. »'),
            ref: t('Bukhari 8', 'رواه البخاري (8)', 'Boukhari 8')
        },
        verses: [[49, 13]]
    },
    {
        id: 'after', icon: 'hourglass_bottom',
        q: t('Why it matters: after death', 'لماذا يهمّ هذا: ما بعد الموت', 'Pourquoi c’est important : après la mort'),
        text: [
            t('This life is short, and it is a test. Death is not the end: every person will stand before God and see all they did, even the weight of an atom of good or evil.',
              'هذه الحياة قصيرة، وهي دار اختبار. والموت ليس النهاية: سيقف كلّ إنسان بين يدي الله ويرى كلّ ما عمل، ولو مثقال ذرّة من خير أو شرّ.',
              'Cette vie est courte, et c’est une épreuve. La mort n’est pas la fin : chaque personne se tiendra devant Dieu et verra tout ce qu’elle a fait, même le poids d’un atome de bien ou de mal.'),
            t('What comes after is forever: Paradise or the Fire. That is why it matters to seek the truth now, while we still can. No one can do it for us — and after death it is too late to begin.',
              'وما بعده خلود: جنّة أو نار. ولهذا يهمّنا أن نبحث عن الحقّ الآن، ما دمنا قادرين. لا أحد يستطيع أن يفعل ذلك عنّا، وبعد الموت لا مجال للبدء.',
              'Ce qui vient ensuite est éternel : le Paradis ou le Feu. C’est pourquoi il importe de chercher la vérité maintenant, tant que nous le pouvons. Personne ne peut le faire à notre place — et après la mort, il est trop tard pour commencer.')
        ],
        verses: [[3, 185], [99, 7, 8]]
    },
    {
        id: 'mercy', icon: 'favorite',
        q: t('It is never too late', 'لم يفت الأوان أبداً', 'Il n’est jamais trop tard'),
        text: [
            t('God’s mercy is greater than any sin. Whoever turns to Him sincerely is forgiven, whatever their past.',
              'رحمة الله أوسع من كلّ ذنب. ومن رجع إليه صادقاً غفر له، مهما كان ماضيه.',
              'La miséricorde de Dieu est plus grande que tout péché. Qui revient à Lui sincèrement est pardonné, quel que soit son passé.'),
            t('When a person embraces Islam, all that came before is wiped away, and they begin a new page.',
              'ومن دخل الإسلام مُحي عنه ما كان قبله، وبدأ صفحة جديدة.',
              'Quand une personne embrasse l’islam, tout ce qui précède est effacé, et elle commence une page nouvelle.')
        ],
        hadith: {
            text: t('The Prophet ﷺ said to ʿAmr ibn al-ʿAs when he became Muslim: “Do you not know that Islam wipes out what came before it?”',
                    'قال النبي ﷺ لعمرو بن العاص حين أسلم: «أَمَا عَلِمْتَ أَنَّ الإِسْلاَمَ يَهْدِمُ مَا كَانَ قَبْلَهُ»',
                    'Le Prophète ﷺ dit à ʿAmr ibn al-ʿAs quand il devint musulman : « Ne sais-tu pas que l’islam efface ce qui le précède ? »'),
            ref: t('Muslim 121', 'رواه مسلم (121)', 'Mouslim 121')
        },
        verses: [[39, 53]]
    },
    {
        id: 'free', icon: 'self_improvement',
        q: t('Your free choice', 'اختيارك الحرّ', 'Votre libre choix'),
        text: [
            t('Faith cannot be forced. God gave us reason and freedom, and the truth is clear for whoever seeks it sincerely.',
              'الإيمان لا يكون بالإكراه. وهبنا الله العقل والحرية، والحقّ واضح لمن طلبه بصدق.',
              'La foi ne s’impose pas. Dieu nous a donné la raison et la liberté, et la vérité est claire pour qui la cherche sincèrement.'),
            t('Take your time: read, ask questions, talk with Muslims you trust — and speak to God in your own words: “If You are there, guide me to the truth.”',
              'خذ وقتك: اقرأ، واسأل، وتحدّث مع مسلمين تثق بهم، وكلّم الله بكلماتك: «اللهمّ اهدني إلى الحقّ».',
              'Prenez votre temps : lisez, posez des questions, parlez avec des musulmans de confiance — et parlez à Dieu avec vos mots : « Si Tu es là, guide-moi vers la vérité. »')
        ],
        verses: [[2, 256]]
    },
    {
        id: 'shahada', icon: 'auto_awesome', final: true,
        q: t('How to become Muslim', 'كيف تصبح مسلماً', 'Comment devenir musulman'),
        text: [
            t('Becoming Muslim is simple: you say, with conviction in your heart, the testimony of faith. No ceremony and no fee are needed; saying it in front of Muslims, at a mosque, lets them welcome you and help you.',
              'الدخول في الإسلام يسير: أن تنطق بالشهادتين وأنت مؤمن بهما بقلبك. لا يحتاج إلى مراسم ولا رسوم، ونطقك بهما أمام مسلمين في مسجد يتيح لهم أن يستقبلوك ويعينوك.',
              'Devenir musulman est simple : il suffit de prononcer, avec conviction dans le cœur, l’attestation de foi. Aucune cérémonie ni aucun frais ne sont nécessaires ; la dire devant des musulmans, à la mosquée, leur permet de vous accueillir et de vous aider.')
        ],
        shahada: {
            ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
            latin: 'Ash-hadu an lā ilāha illā-llāh, wa ash-hadu anna Muḥammadan rasūlu-llāh',
            meaning: t('I bear witness that there is no god but Allah, and I bear witness that Muhammad is the Messenger of Allah.',
                       'أشهد أنه لا معبود بحقّ إلا الله، وأشهد أن محمداً رسول الله.',
                       'J’atteste qu’il n’y a de dieu qu’Allah, et j’atteste que Muhammad est le Messager d’Allah.')
        },
        next: [
            t('Learn the prayer step by step, beginning with Surah al-Fatiha.', 'تعلّم الصلاة خطوة خطوة، مبتدئاً بسورة الفاتحة.', 'Apprenez la prière pas à pas, en commençant par la sourate al-Fatiha.'),
            t('Many scholars ask the new Muslim to take a full bath (ghusl).', 'ويأمر كثير من العلماء المسلم الجديد بالاغتسال.', 'Beaucoup de savants demandent au nouveau musulman de prendre un bain complet (ghousl).'),
            t('Find a mosque near you: Muslims there will be glad to help you.', 'ابحث عن مسجد قريب منك: سيسعد المسلمون فيه بمساعدتك.', 'Trouvez une mosquée près de chez vous : les musulmans seront heureux de vous aider.'),
            t('Go step by step: God does not burden a soul beyond what it can bear.', 'تدرّج خطوة بعد خطوة: لا يكلّف الله نفساً إلا وسعها.', 'Allez pas à pas : Dieu n’impose à aucune âme plus qu’elle ne peut porter.')
        ],
        links: [
            { href: '/al-quran-al-karim/?chapter=1', icon: 'menu_book', label: t('Surah al-Fatiha', 'سورة الفاتحة', 'Sourate al-Fatiha') },
            { href: '/al-asma-al-husna/', icon: 'auto_awesome', label: t('The names of Allah', 'أسماء الله الحسنى', 'Les noms d’Allah') },
            { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') }
        ]
    }
];
