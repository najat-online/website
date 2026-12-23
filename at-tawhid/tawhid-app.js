import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Tawhid and its opposite: what tawhid is, its three aspects, major and minor shirk, the everyday forms (amulets,
// swearing by other than Allah, "what Allah wills and you will"), and what it gives. Hadith numbers checked in
// /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Tawhid is to single Allah out: in what only He does, in worship that is only His, and in His names and attributes. It is the message of every prophet, the first thing to learn and the last thing to hold.',
        'التوحيد إفراد الله بما يختص به: في أفعاله، وفي العبادة التي لا تكون إلا له، وفي أسمائه وصفاته. وهو دعوة الرسل جميعًا، وأول ما يُتعلَّم، وآخر ما يُتمسَّك به.',
        'Le tawhid, c’est vouer à Allah seul ce qui Lui revient : dans ce que Lui seul fait, dans l’adoration qui n’est due qu’à Lui, et dans Ses noms et attributs. C’est le message de tous les prophètes, la première chose à apprendre et la dernière à tenir.'),
    sections: [
        {
            id: 'why', icon: 'looks_one', title: t('Why it comes first', 'لماذا هو الأول', 'Pourquoi il vient en premier'),
            blocks: [
                { verse: [51, 56] },
                { verse: [16, 36] },
                H('“O Muʿadh, do you know the right of Allah over His servants, and the right of the servants over Allah?” — “Allah and His Messenger know best.” — “The right of Allah over His servants is that they worship Him and associate nothing with Him; and the right of the servants over Allah is that He does not punish whoever associates nothing with Him.”',
                    '«يَا مُعَاذُ، هَلْ تَدْرِي حَقَّ اللَّهِ عَلَى عِبَادِهِ، وَمَا حَقُّ الْعِبَادِ عَلَى اللَّهِ؟» قال: الله ورسوله أعلم، قال: «فَإِنَّ حَقَّ اللَّهِ عَلَى الْعِبَادِ أَنْ يَعْبُدُوهُ وَلَا يُشْرِكُوا بِهِ شَيْئًا، وَحَقَّ الْعِبَادِ عَلَى اللَّهِ أَنْ لَا يُعَذِّبَ مَنْ لَا يُشْرِكُ بِهِ شَيْئًا».',
                    '« Ô Muʿadh, sais-tu quel est le droit d’Allah sur Ses serviteurs, et le droit des serviteurs sur Allah ? » — « Allah et Son Messager savent mieux. » — « Le droit d’Allah sur les serviteurs est qu’ils L’adorent sans rien Lui associer ; et le droit des serviteurs sur Allah est qu’Il ne châtie pas celui qui ne Lui associe rien. »',
                    t('Bukhari 2856 (Muʿadh ibn Jabal)', 'البخاري ٢٨٥٦ (معاذ بن جبل)', 'Boukhari 2856 (Muʿadh ibn Jabal)'))
            ]
        },
        {
            id: 'three', icon: 'view_week', title: t('Three aspects, one belief', 'ثلاثة جوانب لتوحيد واحد', 'Trois aspects, une seule croyance'),
            blocks: [
                { cards: [
                    { icon: 'public', title: t('His lordship (rububiyya)', 'توحيد الربوبية', 'Sa seigneurie (rouboubiyya)'), text: t('Allah alone creates, owns, provides, gives life and death and runs every affair. Even the idolaters of Mecca admitted this (23:84–89); it is not enough on its own.', 'الله وحده الخالق المالك الرازق المحيي المميت المدبّر. وقد أقرّ به مشركو مكة (المؤمنون ٨٤–٨٩)، فلا يكفي وحده.', 'Allah seul crée, possède, pourvoit, donne la vie et la mort et dirige toute chose. Même les idolâtres de La Mecque l’admettaient (23:84–89) ; il ne suffit pas seul.') },
                    { icon: 'mosque', title: t('His worship (uluhiyya)', 'توحيد الألوهية', 'Son adoration (oulouhiyya)'), text: t('Every act of worship goes to Him alone: prayer, duʿa, sacrifice, vows, trust, fear and hope of the unseen. This is the meaning of lā ilāha illā Allāh, and what the prophets were sent with.', 'صرف العبادات كلها لله وحده: الصلاة والدعاء والذبح والنذر والتوكل والخوف والرجاء في الغيب. وهو معنى «لا إله إلا الله» وما بُعث به الرسل.', 'Tout acte d’adoration Lui revient à Lui seul : la prière, l’invocation, le sacrifice, le vœu, la confiance, la crainte et l’espoir de l’invisible. C’est le sens de lâ ilâha illâ Allâh, et ce pour quoi les prophètes furent envoyés.') },
                    { icon: 'auto_awesome', title: t('His names and attributes', 'توحيد الأسماء والصفات', 'Ses noms et attributs'), text: t('We affirm what Allah affirmed for Himself and His Messenger affirmed for Him, without distorting, denying, likening Him to creation or asking “how”: “There is nothing like Him, and He is the Hearing, the Seeing” (42:11).', 'نثبت ما أثبته الله لنفسه وأثبته له رسوله، من غير تحريف ولا تعطيل ولا تمثيل ولا تكييف: ﴿لَيْسَ كَمِثْلِهِ شَيْءٌ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾ (الشورى ١١).', 'Nous affirmons ce qu’Allah a affirmé de Lui-même et ce que Son Messager a affirmé de Lui, sans déformer, nier, Le comparer à la création ni demander « comment » : « Rien ne Lui ressemble, et Il est l’Audient, le Clairvoyant » (42:11).') }
                ] },
                { verse: [1, 5] },
                { links: [{ href: '/al-asma-al-husna/', icon: 'auto_awesome', label: t('The 99 Names', 'الأسماء الحسنى', 'Les 99 Noms') }, { href: '/arkan-al-iman-as-sitta/', icon: 'grid_view', label: t('The six pillars of faith', 'أركان الإيمان الستة', 'Les six piliers de la foi') }] }
            ]
        },
        {
            id: 'shirk', icon: 'block', title: t('Shirk, its opposite', 'الشرك، ضده', 'Le shirk, son contraire'),
            blocks: [
                { verse: [4, 48] },
                { p: t('Major shirk is giving any act of worship to other than Allah: calling on the dead or the saints for what only Allah can give, sacrificing or vowing to them, or believing that someone besides Allah controls the unseen. It takes a person out of Islam, and “whoever dies associating nothing with Allah enters Paradise” (Muslim 93).',
                    'الشرك الأكبر صرف شيء من العبادة لغير الله: كدعاء الأموات أو الأولياء فيما لا يقدر عليه إلا الله، والذبح والنذر لهم، أو اعتقاد أن أحدًا غير الله يتصرف في الغيب. وهو مخرج من الملة، و«مَنْ مَاتَ لَا يُشْرِكُ بِاللَّهِ شَيْئًا دَخَلَ الْجَنَّةَ» (مسلم ٩٣).',
                    'Le shirk majeur, c’est vouer un acte d’adoration à autre qu’Allah : invoquer les morts ou les saints pour ce que seul Allah peut donner, leur sacrifier ou leur faire des vœux, ou croire qu’un autre qu’Allah dispose de l’invisible. Il fait sortir de l’islam, et « celui qui meurt sans rien associer à Allah entre au Paradis » (Mouslim 93).') },
                { p: t('Minor shirk does not take one out of Islam but is graver than the major sins: showing off in worship, swearing by other than Allah, and putting the creature on a level with the Creator in words.',
                    'والشرك الأصغر لا يُخرج من الملة لكنه أعظم من الكبائر: كالرياء في العبادة، والحلف بغير الله، والتسوية بين الخالق والمخلوق في اللفظ.',
                    'Le shirk mineur ne fait pas sortir de l’islam mais il est plus grave que les grands péchés : l’ostentation dans l’adoration, jurer par autre qu’Allah, et mettre la créature au niveau du Créateur dans les paroles.') },
                H('Allah said: “I am the One most free of need of partners. Whoever does a deed in which he associates another with Me, I leave him and his shirk.”',
                    'قال الله تبارك وتعالى: «أَنَا أَغْنَى الشُّرَكَاءِ عَنِ الشِّرْكِ، مَنْ عَمِلَ عَمَلًا أَشْرَكَ فِيهِ مَعِي غَيْرِي تَرَكْتُهُ وَشِرْكَهُ».',
                    'Allah a dit : « Je suis Celui qui se passe le plus des associés. Quiconque fait une œuvre en M’y associant un autre, Je le laisse, lui et son association. »',
                    t('Muslim 2985 (Abu Hurayra)', 'مسلم ٢٩٨٥ (أبو هريرة)', 'Mouslim 2985 (Abou Hourayra)'))
            ]
        },
        {
            id: 'daily', icon: 'rule', title: t('In everyday life', 'في الحياة اليومية', 'Dans la vie de tous les jours'),
            blocks: [
                { qa: [
                    { q: t('Amulets, charms, the blue eye, the hand of Fatima?', 'التمائم والحروز والخرزة الزرقاء والكفّ؟', 'Amulettes, porte-bonheur, œil bleu, main de Fatima ?'), a: t('“Spells, amulets and love-charms are shirk” (Abu Dawud 3883). Protection is asked of Allah, with the adhkar and the ruqya of the Quran, not hung on the neck, the car or the door.', '«إِنَّ الرُّقَى وَالتَّمَائِمَ وَالتِّوَلَةَ شِرْكٌ» (أبو داود ٣٨٨٣). والحماية تُطلب من الله بالأذكار والرقية بالقرآن، لا تُعلَّق في العنق ولا السيارة ولا الباب.', '« Les incantations, les amulettes et les philtres sont du shirk » (Abou Daoud 3883). La protection se demande à Allah, par les adhkar et la ruqya du Coran, et non en l’accrochant au cou, à la voiture ou à la porte.') },
                    { q: t('Swearing “by my mother’s life”, “by the Prophet”, “on my honour”?', 'الحلف بحياة أمي أو بالنبي أو بالشرف؟', 'Jurer « sur la vie de ma mère », « par le Prophète », « sur mon honneur » ?'), a: t('“Whoever swears by other than Allah has disbelieved or associated” (Tirmidhi 1535). Swear by Allah or keep silent.', '«مَنْ حَلَفَ بِغَيْرِ اللَّهِ فَقَدْ كَفَرَ أَوْ أَشْرَكَ» (الترمذي ١٥٣٥). فاحلف بالله أو اصمت.', '« Quiconque jure par autre qu’Allah a mécru ou associé » (Tirmidhi 1535). Jure par Allah ou tais-toi.') },
                    { q: t('“What Allah wills and you will”?', '«ما شاء الله وشئت»؟', '« Ce qu’Allah veut et ce que tu veux » ?'), a: t('“Do not say: what Allah wills and so-and-so wills; say: what Allah wills, then so-and-so wills” (Abu Dawud 4980). Likewise “if not for Allah, then you”, not “if not for Allah and you”.', '«لَا تَقُولُوا: مَا شَاءَ اللَّهُ وَشَاءَ فُلَانٌ، وَلَكِنْ قُولُوا: مَا شَاءَ اللَّهُ ثُمَّ شَاءَ فُلَانٌ» (أبو داود ٤٩٨٠). وكذلك «لولا الله ثم أنت» لا «لولا الله وأنت».', '« Ne dites pas : ce qu’Allah veut et ce que veut untel ; dites : ce qu’Allah veut, puis ce que veut untel » (Abou Daoud 4980). De même « sans Allah puis toi », et non « sans Allah et toi ».') },
                    { q: t('Horoscopes, fortune-tellers, “lucky” and “unlucky” days?', 'الأبراج والعرّافون والأيام «المشؤومة»؟', 'Horoscopes, voyants, jours « de chance » et « de malchance » ?'), a: t('Only Allah knows the unseen (27:65). Believing a fortune-teller, or that a number, a bird or a day brings bad luck, attacks tawhid. See the page on sorcery and fortune-telling.', 'لا يعلم الغيب إلا الله (النمل ٦٥). وتصديق العرّاف، أو اعتقاد أن رقمًا أو طائرًا أو يومًا يجلب الشؤم، يقدح في التوحيد. انظر صفحة السحر والكهانة.', 'Seul Allah connaît l’invisible (27:65). Croire un voyant, ou qu’un nombre, un oiseau ou un jour porte malheur, atteint le tawhid. Voir la page sur la sorcellerie et la voyance.') }
                ] },
                { links: [{ href: '/as-sihr-wal-kahana/', icon: 'visibility', label: t('Sorcery and fortune-telling', 'السحر والكهانة', 'Sorcellerie et voyance') }, { href: '/al-ikhlas-war-riya/', icon: 'target', label: t('Sincerity and showing off', 'الإخلاص والرياء', 'Sincérité et ostentation') }, { href: '/ar-ruqya-ash-shariyya/', icon: 'shield', label: t('Ruqya', 'الرقية الشرعية', 'La ruqya') }] }
            ]
        },
        {
            id: 'fruits', icon: 'favorite', title: t('What tawhid gives', 'ثمرات التوحيد', 'Ce que donne le tawhid'),
            blocks: [
                { verse: [6, 82] },
                { list: [
                    t('Security and guidance, in this life and the next (6:82).', 'الأمن والهداية في الدنيا والآخرة (الأنعام ٨٢).', 'La sécurité et la guidée, ici-bas et dans l’au-delà (6:82).'),
                    t('Freedom: the heart bows to One, so it is not a slave to people, money or fear.', 'الحرية: يخضع القلب لواحد فلا يُستعبد للناس ولا للمال ولا للخوف.', 'La liberté : le cœur s’incline devant Un seul, il n’est donc esclave ni des gens, ni de l’argent, ni de la peur.'),
                    t('Calm in hardship: nothing happens except by His leave, and He is enough.', 'الطمأنينة في الشدة: لا يقع شيء إلا بإذنه، وهو حسبنا.', 'Le calme dans l’épreuve : rien n’arrive sans Sa permission, et Il nous suffit.'),
                    t('Deeds accepted: tawhid is the condition of every good deed (39:65).', 'قبول الأعمال: فالتوحيد شرط كل عمل صالح (الزمر ٦٥).', 'Des œuvres acceptées : le tawhid est la condition de toute bonne œuvre (39:65).')
                ] },
                { tip: t('Renew it each morning and evening with «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ», and with Surah al-Ikhlas.', 'جدّده كل صباح ومساء بقول: «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ»، وبسورة الإخلاص.', 'Renouvelle-le chaque matin et soir avec «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ», et avec la sourate al-Ikhlas.') },
                { verse: [112, 1, 4] }
            ]
        }
    ]
};

makeGuideApp('tawhid', DOC, { ar: 'التوحيد', en: 'Tawhid and its opposite', fr: 'Le tawhid et son contraire' }, { saveProgress });
