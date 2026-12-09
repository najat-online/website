import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Advice (نصيحة): sincere advice passed between Muslims, one section each, kept as it was written (spelling
// mended), with its verses drawn as Quran and an English and French rendering: advice to hold fast to the Quran
// (anonymous, as it is passed on); «The religion is sincere advice» (Muslim 55) and how to give and receive it; Luqman's advice
// to his son (31:12-19); and lines from al-Ghazali's Ayyuha al-walad.
const Q = (en, ar, fr) => ({ cards: [{ icon: 'format_quote', title: t(en[0], ar[0], fr[0]), text: t(en[1], ar[1], fr[1]) }] });

const DOC = {
    lead: t('“The religion is sincere advice (nasiha)” (Muslim 55). Words of advice, one at a time, to read and to pass on.',
        '«الدِّينُ النَّصِيحَةُ» (مسلم ٥٥). نصائح، واحدةً بعد أخرى، تُقرأ وتُبلَّغ.',
        '« La religion, c’est le bon conseil (nasiha) » (Mouslim 55). Des conseils, un à la fois, à lire et à transmettre.'),
    sections: [
        {
            id: 'quran', icon: 'menu_book', title: t('Hold fast to the Quran', 'تعلّق بالقرآن تجد البركة', 'Attache-toi au Coran'),
            blocks: [
                { p: t('I give you a piece of advice, and by Allah I need it more than you; I ask Allah to help me and you to live by it. By Allah, I feel shy before Allah in sending it, for He knows my state… but may it be an intercession for us on the Day of Resurrection.',
                    'أنصحكم نصيحةً، ووالله إني لأحوجكم إليها، أسأل الله أن يعينني وإياكم على تطبيقها. ووالله إني لأستحيي من الله في إرسالها، لعلمه بحالي… ولكن لتكون لنا شفاعةً يوم القيامة.',
                    'Je vous donne un conseil, et par Allah j’en ai plus besoin que vous ; je demande à Allah de m’aider, ainsi que vous, à l’appliquer. Par Allah, j’ai honte devant Allah de l’envoyer, car Il connaît mon état… mais qu’il soit pour nous une intercession au Jour de la Résurrection.') },
                { p: t('Allah the Exalted said: “Deluded away from it is he who is deluded” (51:9): turned away from the Quran is the one whom Allah turns away, as a punishment for his sins and for turning away from Allah.',
                    'قال تعالى: ﴿يُؤْفَكُ عَنْهُ مَنْ أُفِكَ﴾ (الذاريات: ٩)، أي يُصرف عن القرآن من صرفه الله، عقوبةً له بسبب ذنوبه وإعراضه عن الله.',
                    'Allah le Très-Haut a dit : « En est détourné quiconque est détourné » (51:9) : est détourné du Coran celui qu’Allah en détourne, en punition de ses péchés et de son éloignement d’Allah.') },
                { p: t('My brothers and sisters:', 'يا إخوتي:', 'Mes frères et sœurs :') },
                { list: [
                    t('Whoever has not begun memorising the Quran, let him begin!', 'من لم يبدأ بحفظ القرآن فليبدأ!', 'Que celui qui n’a pas commencé à mémoriser le Coran commence !'),
                    t('Whoever has neglected revising it, let him make up for it!', 'ومن أهمل مراجعته فليستدرك!', 'Que celui qui en a négligé la révision se rattrape !'),
                    t('Whoever has no daily portion of the Quran, let him hold to one!', 'ومن لم يكن له وِرد من القرآن فليحرص عليه!', 'Que celui qui n’a pas de portion quotidienne du Coran y tienne !')
                ] },
                { p: t('Be patient and keep at it… for memorising the Quran, mastering it and reciting it in the hours of the night and at the ends of the day has a sweetness that makes you forget the toil of the effort.',
                    'ولتصبر ولتُصابر… فإنّ لحفظ القرآن وضبطه وتلاوته آناء الليل وأطراف النهار لذّةً تُنسيك تعب المجاهدة.',
                    'Sois patient et persévère… car mémoriser le Coran, le maîtriser et le réciter aux heures de la nuit et aux extrémités du jour a une douceur qui fait oublier la peine de l’effort.') },
                { p: t('Flee the crowd of your busy hours and snatch a few minutes of your time… rise from your sleep… perhaps you will join the caravan of those who turn back to Allah and taste the sweetness of the worshippers. “Prostrate and draw near” (96:19).',
                    'اهرب من زحمة انشغالك، واختطف دقائق من وقتك… قم من نومك… لعلك تلحق بركب الأوّابين، وتنعم بلذة العابدين. ﴿وَاسْجُدْ وَاقْتَرِب﴾ (العلق: ١٩).',
                    'Fuis la cohue de tes occupations et arrache quelques minutes à ton temps… lève-toi de ton sommeil… peut-être rejoindras-tu la caravane de ceux qui reviennent à Allah et goûteras-tu la douceur des adorateurs. « Prosterne-toi et rapproche-toi » (96:19).') },
                { p: t('Make for yourself…', 'اجعل لنفسك…', 'Fixe-toi…') },
                { list: [
                    t('a daily portion of the Quran that you never leave, whatever happens;', 'ورداً من القرآن، لا تتركه مهما كان؛', 'une portion quotidienne du Coran que tu ne délaisses jamais, quoi qu’il arrive ;'),
                    t('lasting glorifications every day: glorify Allah, ask His forgiveness, say lā ilāha illā Allāh;', 'وتسبيحاتٍ دائماتٍ في كل يوم: سبّح، واستغفر، وهلّل؛', 'des glorifications constantes chaque jour : glorifie Allah, demande Son pardon, dis lā ilāha illā Allāh ;'),
                    t('and send blessings upon the Prophet ﷺ;', 'وصلِّ على النبي ﷺ؛', 'et prie sur le Prophète ﷺ ;'),
                    t('pray for yourself, your parents, those you love and those you do not love.', 'وادعُ لنفسك، ولوالديك، ولمن تحب ومن لا تحب.', 'invoque pour toi, pour tes parents, pour ceux que tu aimes et ceux que tu n’aimes pas.')
                ] },
                { tip: t('Be the reason many others are reminded!', 'كونوا سبباً في تذكير الكثيرين!', 'Soyez la cause du rappel de beaucoup !') },
                { p: t('Among the blessings of the Quran: Allah blesses the mind and the memory of the one who recites it. Scientific studies have also found that memorising and reciting the Quran strengthens the memory.',
                    'ومن بركة القرآن أن الله يبارك في عقل قارئه وحفظه. وأثبتت الدراسات العلمية أن حفظ القرآن وقراءته فيهما تقويةٌ للذاكرة.',
                    'Parmi les bénédictions du Coran : Allah bénit l’esprit et la mémoire de celui qui le récite. Des études scientifiques ont aussi constaté que mémoriser et réciter le Coran renforce la mémoire.') },
                Q(['ʿAbd al-Malik ibn ʿUmayr', '“It used to be said: the people whose minds last longest are the reciters of the Quran.” In another narration: “the purest minds”.'],
                    ['عبد الملك بن عمير', '«كان يُقال: إنّ أبقى الناس عقولاً قرّاءُ القرآن». وفي رواية: «أنقى الناس عقولاً قرّاءُ القرآن».'],
                    ['ʿAbd al-Malik ibn ʿOumayr', '« On disait : les gens dont l’esprit dure le plus sont les récitateurs du Coran. » Dans une autre version : « les esprits les plus purs ».']),
                Q(['al-Qurtubi', '“Whoever recites the Quran keeps the enjoyment of his mind, even if he reaches a hundred.”'],
                    ['القرطبي', '«من قرأ القرآن مُتِّع بعقله وإن بلغ مئة».'],
                    ['al-Qourtoubi', '« Qui récite le Coran garde la jouissance de son esprit, même s’il atteint cent ans. »']),
                Q(['Imam Ibrahim al-Maqdisi, to his student ʿAbbas ibn ʿAbd al-Daʾim', '“Recite the Quran much and do not leave it: what you seek will be made easy for you in the measure of what you recite.”'],
                    ['الإمام إبراهيم المقدسي، يوصي تلميذه عباس بن عبد الدائم', '«أكثِر من قراءة القرآن ولا تتركه، فإنه يتيسّر لك الذي تطلبه على قدر ما تقرأ».'],
                    ['L’imam Ibrahim al-Maqdisi, à son élève ʿAbbas ibn ʿAbd ad-Daʾim', '« Récite beaucoup le Coran et ne le délaisse pas : ce que tu recherches te sera facilité à la mesure de ce que tu récites. »']),
                Q(['Abu al-Zinad', '“I would go out before dawn to the mosque of the Messenger of Allah ﷺ, and I did not pass a house without a reciter in it.”'],
                    ['أبو الزناد', '«كنت أخرج من السَّحَر إلى مسجد رسول الله ﷺ، فلا أمرّ ببيتٍ إلا وفيه قارئ».'],
                    ['Abou az-Zinad', '« Je sortais avant l’aube vers la mosquée du Messager d’Allah ﷺ, et je ne passais devant aucune maison sans qu’un récitateur y soit. »']),
                Q(['Ibn Taymiyya', '“I have seen nothing that nourishes the mind and the soul, preserves the body and secures happiness more than looking constantly into the Book of Allah.”'],
                    ['ابن تيمية', '«ما رأيت شيئاً يغذّي العقل والروح، ويحفظ الجسم، ويضمن السعادة، أكثر من إدامة النظر في كتاب الله تعالى».'],
                    ['Ibn Taymiyya', '« Je n’ai rien vu qui nourrisse l’esprit et l’âme, préserve le corps et assure le bonheur plus que de regarder sans cesse dans le Livre d’Allah. »']),
                { p: t('Hold fast to the Quran and you will find blessing. Allah said: “A blessed Book which We have revealed to you” (38:29). One of the exegetes used to say: “We busied ourselves with the Quran, and blessings and good things overwhelmed us in this world.”',
                    'تعلّق بالقرآن تجد البركة. قال الله تعالى: ﴿كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ﴾ (ص: ٢٩). وكان بعض المفسرين يقول: «اشتغلنا بالقرآن فغمرتنا البركات والخيرات في الدنيا».',
                    'Attache-toi au Coran, tu trouveras la bénédiction. Allah a dit : « Un Livre béni que Nous avons fait descendre vers toi » (38:29). Un exégète disait : « Nous nous sommes occupés du Coran, et les bénédictions et les biens nous ont submergés en ce monde. »') },
                { p: t('O Allah, we ask You to keep our hearts attached to memorising Your Book, and to grant us to recite it and reflect on it in the way that pleases You, and to act upon it.',
                    'اللهم إنا نسألك أن تُلزم قلوبنا حفظ كتابك، وترزقنا أن نتلوه ونتدبّره على الوجه الذي يرضيك عنا، ونعمل به.',
                    'Ô Allah, nous Te demandons d’attacher nos cœurs à la mémorisation de Ton Livre, de nous accorder de le réciter et de le méditer de la manière qui Te satisfait de nous, et de le mettre en pratique.') },
                { tip: t('Do not let anything keep you from your daily portion: by Allah, it is the source of blessing in your day, if your intention is sincerely for Allah.',
                    'لا تنشغل عن وِردك، فوالله لهو مصدر البركة في يومك إن أخلصت النية لله.',
                    'Que rien ne te détourne de ta portion quotidienne : par Allah, elle est la source de la bénédiction de ta journée, si ton intention est sincère pour Allah.') },
                { links: [
                    { href: '/al-mushaf-al-muhaffiz/', icon: 'psychology', label: t('Memorise the Quran', 'احفظ القرآن', 'Mémoriser le Coran') },
                    { href: '/mukhattat-al-khatma/', icon: 'event_available', label: t('Khatma', 'الختمة', 'Khatma') },
                    { href: '/al-misbaha/', icon: 'adjust', label: t('Tasbih', 'التسبيح', 'Tasbih') }
                ] }
            ]
        },
        {
            id: 'din', icon: 'handshake', title: t('The religion is sincere advice', 'الدين النصيحة', 'La religion, c’est le bon conseil'),
            blocks: [
                { hadith: { text: t('“The religion is sincere advice.” We said: “To whom?” He said: “To Allah, to His Book, to His Messenger, to the leaders of the Muslims and to their common folk.”',
                    '«الدِّينُ النَّصِيحَةُ»، قلنا: لمن؟ قال: «لِلَّهِ وَلِكِتَابِهِ وَلِرَسُولِهِ وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ».',
                    '« La religion, c’est le bon conseil. » Nous dîmes : « Envers qui ? » Il dit : « Envers Allah, Son Livre, Son Messager, les dirigeants des musulmans et l’ensemble d’entre eux. »'),
                    ref: t('Muslim 55 (Tamim al-Dari)', 'مسلم ٥٥ (تميم الداري)', 'Mouslim 55 (Tamim ad-Dari)') } },
                { p: t('Nasiha is to want good for the one you advise, sincerely, as the word itself says: a pure thing, free of mixture. To Allah: to worship Him alone and obey Him; to His Book: to recite it, understand it and act on it; to His Messenger: to follow him and love him; to the leaders: to help them in the truth and remind them gently; to the people: to guide them to what is good for them and to keep harm away from them.',
                    'النصيحة إرادة الخير للمنصوح بإخلاص، وأصلها في اللغة الخلوص من الشوائب. فالنصيحة لله: عبادته وحده وطاعته، ولكتابه: تلاوته وتدبّره والعمل به، ولرسوله: اتباعه ومحبته، ولأئمة المسلمين: معاونتهم على الحق وتذكيرهم برفق، ولعامتهم: إرشادهم إلى مصالحهم وكفّ الأذى عنهم.',
                    'La nasiha, c’est vouloir sincèrement le bien de celui qu’on conseille ; le mot désigne, en arabe, ce qui est pur de tout mélange. Envers Allah : L’adorer Seul et Lui obéir ; Son Livre : le réciter, le méditer et l’appliquer ; Son Messager : le suivre et l’aimer ; les dirigeants : les aider dans la vérité et les rappeler avec douceur ; les gens : les guider vers leur bien et écarter d’eux le mal.') },
                { steps: [
                    { title: t('In private', 'في السرّ', 'En privé'), text: t('al-Fudayl ibn ʿIyad: “The believer covers and advises; the wicked one exposes and shames” (Ibn Rajab, Jamiʿ al-ʿulum wa-l-hikam, hadith 7).',
                        'قال الفضيل بن عياض: «المؤمن يستر وينصح، والفاجر يهتك ويعيّر» (ابن رجب، جامع العلوم والحكم، الحديث السابع).',
                        'al-Foudayl ibn ʿIyad : « Le croyant couvre et conseille ; le pervers dévoile et humilie » (Ibn Rajab, Jamiʿ al-ʿouloum wa-l-hikam, hadith 7).') },
                    { title: t('Gently', 'برفق', 'Avec douceur'), text: t('“Gentleness is not in anything but it adorns it, and it is not taken from anything but it disfigures it” (Muslim 2594).',
                        '«إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ» (مسلم ٢٥٩٤).',
                        '« La douceur n’est dans aucune chose sans l’embellir, et elle n’est ôtée d’aucune chose sans l’enlaidir » (Mouslim 2594).') },
                    { title: t('Wanting for him what you want for yourself', 'تحبّ له ما تحبّ لنفسك', 'Vouloir pour lui ce que tu veux pour toi'), text: t('“None of you believes until he loves for his brother what he loves for himself” (Bukhari 13, Muslim 45).',
                        '«لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ» (البخاري ١٣، مسلم ٤٥).',
                        '« Aucun de vous n’est croyant tant qu’il n’aime pas pour son frère ce qu’il aime pour lui-même » (Boukhari 13, Mouslim 45).') },
                    { title: t('And receiving it', 'وقبولها', 'Et la recevoir'), text: t('Advice is a gift: thank the one who gives it, even if it stings, and look at what is said, not at who says it.',
                        'النصيحة هدية: اشكر من أهداها إليك وإن آلمتك، وانظر إلى ما قيل لا إلى من قال.',
                        'Le conseil est un cadeau : remercie celui qui te l’offre, même s’il pique, et regarde ce qui est dit, non qui le dit.') }
                ] },
                Q(['Attributed to Imam al-Shafiʿi (his Diwan)', '“Advise me when I am alone, and spare me advice in company: advice before people is a kind of rebuke I do not like to hear. If you go against me and disobey my word, do not be upset if you are not obeyed.”'],
                    ['يُنسب إلى الإمام الشافعي (ديوانه)', 'تعمَّدني بنُصحك في انفرادي ... وجنِّبني النصيحةَ في الجماعهْ\nفإنَّ النُّصحَ بين الناس نوعٌ ... من التوبيخ لا أرضى استماعهْ\nوإن خالفتَني وعصيتَ قولي ... فلا تجزعْ إذا لم تُعطَ طاعهْ'],
                    ['Attribué à l’imam ach-Chafiʿi (son Diwan)', '« Conseille-moi quand je suis seul, et épargne-moi le conseil en public : le conseil devant les gens est une sorte de blâme que je n’aime pas entendre. Si tu me contredis et désobéis à ma parole, ne t’afflige pas de n’être pas obéi. »'])
            ]
        },
        {
            id: 'luqman', icon: 'family_restroom', title: t('Luqman’s advice to his son', 'وصايا لقمان لابنه', 'Les conseils de Louqman à son fils'),
            blocks: [
                { p: t('Allah gave Luqman wisdom and kept his advice to his son in the Quran, an advice for every father and every son.',
                    'آتى الله لقمانَ الحكمة، وحفظ في القرآن وصاياه لابنه، وصيةً لكل أب ولكل ابن.',
                    'Allah donna la sagesse à Louqman et garda dans le Coran ses conseils à son fils, un conseil pour tout père et tout fils.') },
                { verse: [31, 12, 19] },
                { list: [
                    t('Do not associate anything with Allah: it is a tremendous wrong (13).', 'لا تشرك بالله، إن الشرك لظلم عظيم (١٣).', 'N’associe rien à Allah : c’est une injustice énorme (13).'),
                    t('Be grateful to Allah and to your parents; keep good company with them in this world, but do not obey them in disobeying Allah (14–15).', 'اشكر لله ولوالديك، وصاحبهما في الدنيا معروفاً، ولا تطعهما في معصية الله (١٤–١٥).', 'Sois reconnaissant envers Allah et tes parents ; tiens-leur bonne compagnie ici-bas, mais ne leur obéis pas pour désobéir à Allah (14-15).'),
                    t('Allah sees everything, even a mustard seed inside a rock (16).', 'الله مطّلع على كل شيء ولو مثقال حبة من خردل في صخرة (١٦).', 'Allah voit tout, même un grain de moutarde dans un rocher (16).'),
                    t('Establish the prayer, enjoin good, forbid evil, and be patient with what befalls you (17).', 'أقم الصلاة، وأمر بالمعروف وانهَ عن المنكر، واصبر على ما أصابك (١٧).', 'Accomplis la prière, ordonne le bien, interdis le mal et endure ce qui t’atteint (17).'),
                    t('Do not turn your cheek away from people in pride, nor walk on the earth exultantly (18).', 'لا تصعّر خدك للناس، ولا تمشِ في الأرض مرحاً (١٨).', 'Ne détourne pas ta joue des gens par orgueil et ne marche pas sur terre avec arrogance (18).'),
                    t('Be moderate in your walk and lower your voice (19).', 'اقصد في مشيك واغضض من صوتك (١٩).', 'Sois mesuré dans ta démarche et baisse ta voix (19).')
                ] },
                { links: [
                    { href: '/birr-al-walidayn/', icon: 'elderly', label: t('Kindness to parents', 'بر الوالدين', 'La bonté envers les parents') },
                    { href: '/tarbiyat-al-abna/', icon: 'escalator_warning', label: t('Raising children', 'تربية الأولاد', 'Éduquer ses enfants') }
                ] }
            ]
        },
        {
            id: 'ghazali', icon: 'school', title: t('O son — al-Ghazali to his student', 'أيها الولد — من وصايا الغزالي لتلميذه', 'Ô mon fils — al-Ghazali à son élève'),
            blocks: [
                { p: t('A student of Imam Abu Hamid al-Ghazali (d. 505 AH) asked him for advice he could act on. He answered with a short letter, «Ayyuha al-walad» (O son). A few of its lines, abridged:',
                    'سأل تلميذٌ الإمامَ أبا حامد الغزالي (ت ٥٠٥هـ) نصيحةً يعمل بها، فأجابه برسالة قصيرة هي «أيها الولد». ومنها، باختصار:',
                    'Un élève de l’imam Abou Hamid al-Ghazali (m. 505 H) lui demanda un conseil à mettre en pratique. Il répondit par une courte lettre, « Ayyouha al-walad » (Ô mon fils). Quelques-unes de ses lignes, abrégées :') },
                Q(['On advice', '“O son, advice is easy; what is hard is accepting it, for it is bitter to the taste of those who follow their desires.”'],
                    ['في النصيحة', '«أيها الولد، النصيحة سهلة، والمشكل قبولها؛ لأنها في مذاق متّبعي الهوى مُرّة».'],
                    ['Sur le conseil', '« Ô mon fils, le conseil est facile ; ce qui est difficile, c’est de l’accepter, car il est amer au goût de ceux qui suivent leurs passions. »']),
                Q(['On knowledge and deeds', '“Knowledge without action is madness, and action without knowledge does not happen.”'],
                    ['في العلم والعمل', '«العلم بلا عمل جنون، والعمل بغير علم لا يكون».'],
                    ['Sur la science et les actes', '« La science sans les actes est folie, et les actes sans la science ne sont pas. »']),
                Q(['On books', '“If you read knowledge for a hundred years and gathered a thousand books, you would not be ready for the mercy of Allah except by action.”'],
                    ['في الكتب', '«لو قرأت العلم مائة سنة، وجمعت ألف كتاب، لا تكون مستعداً لرحمة الله تعالى إلا بالعمل».'],
                    ['Sur les livres', '« Si tu lisais la science pendant cent ans et rassemblais mille livres, tu ne serais prêt à la miséricorde d’Allah que par les actes. »']),
                Q(['On intention', '“How many nights you kept awake repeating knowledge and reading books… If your aim was the goods of this world, woe to you; and if it was to revive the law of the Prophet ﷺ, refine your character and break the soul that commands evil, glad tidings to you.”'],
                    ['في النية', '«كم من ليالٍ أحييتها بتكرار العلم ومطالعة الكتب… إن كان نيلَ عرض الدنيا فويلٌ لك ثم ويلٌ لك، وإن كان قصدك إحياءَ شريعة النبي ﷺ وتهذيبَ أخلاقك وكسرَ النفس الأمّارة بالسوء فطوبى لك ثم طوبى لك».'],
                    ['Sur l’intention', '« Combien de nuits as-tu veillé à répéter la science et à lire des livres… Si ton but était les biens de ce monde, malheur à toi ; et si c’était de faire vivre la loi du Prophète ﷺ, d’affiner ton caractère et de briser l’âme qui ordonne le mal, bonne nouvelle pour toi. »']),
                { tip: t('Do not be bankrupt in deeds, nor empty of states of the heart. — al-Ghazali, Ayyuha al-walad',
                    'لا تكن من الأعمال مفلساً، ولا من الأحوال خالياً. — الغزالي، أيها الولد',
                    'Ne sois pas en faillite d’actes, ni vide d’états du cœur. — al-Ghazali, Ayyouha al-walad') }
            ]
        }
    ]
};

makeGuideApp('nasiha', DOC, { ar: 'نصيحة', en: 'Advice', fr: 'Conseil' }, { saveProgress });
