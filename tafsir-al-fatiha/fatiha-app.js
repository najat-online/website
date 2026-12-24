import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Al-Fatiha explained: its names and place, then verse by verse, with the hadith of the prayer divided between
// Allah and His servant. Hadith numbers checked in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Seven verses you say at least seventeen times a day. Knowing what they mean turns a recitation into a conversation: Allah answers each verse.',
        'سبع آيات تقرؤها سبع عشرة مرة في اليوم على الأقل. فإذا عرفت معانيها صارت التلاوة مناجاة، يجيب الله فيها كل آية.',
        'Sept versets que tu dis au moins dix-sept fois par jour. Connaître leur sens change la récitation en dialogue : Allah répond à chaque verset.'),
    sections: [
        {
            id: 'place', icon: 'auto_stories', title: t('Its place', 'منزلتها', 'Sa place'),
            blocks: [
                H('He ﷺ said to Abu Saʿid ibn al-Muʿalla: “I will teach you the greatest surah in the Quran before you leave the mosque… al-ḥamdu lillāhi rabbi l-ʿālamīn: it is the seven oft-repeated verses and the great Quran that I was given.”',
                    'قال ﷺ لأبي سعيد بن المعلى: «لَأُعَلِّمَنَّكَ سُورَةً هِيَ أَعْظَمُ السُّوَرِ فِي الْقُرْآنِ قَبْلَ أَنْ تَخْرُجَ مِنَ الْمَسْجِدِ… الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، هِيَ السَّبْعُ الْمَثَانِي وَالْقُرْآنُ الْعَظِيمُ الَّذِي أُوتِيتُهُ».',
                    'Il ﷺ dit à Abou Saʿid ibn al-Mouʿalla : « Je vais t’apprendre la plus grande sourate du Coran avant que tu sortes de la mosquée… al-hamdou lillâhi rabbi l-ʿâlamîn : ce sont les sept versets répétés et le Coran sublime qui m’a été donné. »',
                    t('Bukhari 4474', 'البخاري ٤٤٧٤', 'Boukhari 4474')),
                H('“There is no prayer for whoever does not recite the Opening of the Book.”', '«لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ».', '« Pas de prière pour celui qui ne récite pas l’Ouverture du Livre. »', t('Bukhari 756 (ʿUbada ibn as-Samit)', 'البخاري ٧٥٦ (عبادة بن الصامت)', 'Boukhari 756 (ʿOubada ibn as-Samit)')),
                { p: t('Its names say what it is: al-Fātiḥa (the Opening), Umm al-Kitāb (the Mother of the Book, holding its meanings in short), as-Sabʿ al-Mathānī (the seven repeated), and ash-Shifāʾ, a cure, as the Companion who recited it over a sick man learned (Bukhari 5736).',
                    'وأسماؤها تدل على مكانتها: الفاتحة، وأم الكتاب (لأنها تجمع معانيه)، والسبع المثاني، والشفاء كما عرف الصحابي الذي رقى بها لديغًا (البخاري ٥٧٣٦).',
                    'Ses noms disent ce qu’elle est : al-Fâtiha (l’Ouverture), Oumm al-Kitâb (la Mère du Livre, qui en résume les sens), as-Sabʿ al-Mathânî (les sept répétés), et ach-Chifâʾ, une guérison, comme l’apprit le Compagnon qui la récita sur un malade (Boukhari 5736).') }
            ]
        },
        {
            id: 'dialogue', icon: 'forum', title: t('A conversation with Allah', 'مناجاة بين العبد وربه', 'Un dialogue avec Allah'),
            blocks: [
                H('Allah said: “I have divided the prayer between Me and My servant in two halves, and My servant shall have what he asks. When he says al-ḥamdu lillāhi rabbi l-ʿālamīn, Allah says: My servant has praised Me. When he says ar-raḥmāni r-raḥīm, Allah says: My servant has extolled Me. When he says māliki yawmi d-dīn, Allah says: My servant has glorified Me. When he says iyyāka naʿbudu wa iyyāka nastaʿīn, He says: This is between Me and My servant, and My servant shall have what he asks. When he says ihdinā ṣ-ṣirāṭa l-mustaqīm…, He says: This is for My servant, and My servant shall have what he asks.”',
                    'قال الله تعالى: «قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي نِصْفَيْنِ، وَلِعَبْدِي مَا سَأَلَ، فَإِذَا قَالَ الْعَبْدُ: الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، قَالَ اللَّهُ: حَمِدَنِي عَبْدِي، وَإِذَا قَالَ: الرَّحْمَنِ الرَّحِيمِ، قَالَ: أَثْنَى عَلَيَّ عَبْدِي، وَإِذَا قَالَ: مَالِكِ يَوْمِ الدِّينِ، قَالَ: مَجَّدَنِي عَبْدِي، فَإِذَا قَالَ: إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ، قَالَ: هَذَا بَيْنِي وَبَيْنَ عَبْدِي، وَلِعَبْدِي مَا سَأَلَ، فَإِذَا قَالَ: اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ…، قَالَ: هَذَا لِعَبْدِي، وَلِعَبْدِي مَا سَأَلَ».',
                    'Allah a dit : « J’ai partagé la prière entre Moi et Mon serviteur en deux moitiés, et Mon serviteur aura ce qu’il demande. Quand il dit al-hamdou lillâhi rabbi l-ʿâlamîn, Allah dit : Mon serviteur M’a loué. Quand il dit ar-rahmâni r-rahîm, Allah dit : Mon serviteur a fait Mon éloge. Quand il dit mâliki yawmi d-dîn, Allah dit : Mon serviteur M’a glorifié. Quand il dit iyyâka naʿboudou wa iyyâka nastaʿîn, Il dit : Ceci est entre Moi et Mon serviteur, et Mon serviteur aura ce qu’il demande. Quand il dit ihdinâ s-sirâta l-moustaqîm…, Il dit : Ceci est pour Mon serviteur, et Mon serviteur aura ce qu’il demande. »',
                    t('Muslim 395 (Abu Hurayra)', 'مسلم ٣٩٥ (أبو هريرة)', 'Mouslim 395 (Abou Hourayra)')),
                { tip: t('Pause a moment after each verse, as the Prophet ﷺ did, and listen in your heart for the answer.', 'قف قليلًا عند رأس كل آية كما كان يفعل ﷺ، واستحضر الجواب في قلبك.', 'Marque une courte pause après chaque verset, comme le faisait le Prophète ﷺ, et écoute dans ton cœur la réponse.') }
            ]
        },
        {
            id: 'praise', icon: 'auto_awesome', title: t('Verses 1–4: praising Him', 'الآيات ١–٤: الثناء عليه', 'Versets 1–4 : Le louer'),
            blocks: [
                { verse: [1, 1, 4] },
                { list: [
                    t('Bismillāh: I begin with the name of Allah, seeking His help and blessing, not by my own strength.', 'البسملة: أبدأ باسم الله مستعينًا به متبركًا، لا بحولي وقوتي.', 'Bismillâh : je commence par le nom d’Allah, en cherchant Son aide et Sa bénédiction, non par ma propre force.'),
                    t('Ar-Raḥmān, ar-Raḥīm: two names from mercy; the first a mercy vast enough for all creation, the second a mercy that reaches the believers in particular.', 'الرحمن الرحيم: اسمان من الرحمة؛ الأول رحمة واسعة لكل الخلق، والثاني رحمة تخص المؤمنين.', 'Ar-Rahmân, ar-Rahîm : deux noms tirés de la miséricorde ; le premier, une miséricorde assez vaste pour toute la création, le second, une miséricorde qui atteint en particulier les croyants.'),
                    t('Al-ḥamdu lillāh: all praise, for who He is and for what He gives (see the meaning on the Tasbih page). Rabb al-ʿālamīn: the Lord who creates, owns, provides and raises every world.', 'الحمد لله: كل الثناء على ما هو أهله وعلى نعمه. رب العالمين: الخالق المالك الرازق المربي لكل العوالم.', 'Al-hamdou lillâh : toute louange, pour ce qu’Il est et pour ce qu’Il donne. Rabb al-ʿâlamîn : le Seigneur qui crée, possède, pourvoit et élève chaque monde.'),
                    t('Māliki yawmi d-dīn: Master of the Day of Recompense, when no one owns anything but Him. Mercy, then accountability: hope and fear together.', 'مالك يوم الدين: يوم الجزاء الذي لا يملك فيه أحد شيئًا سواه. رحمة ثم حساب: الرجاء والخوف معًا.', 'Mâliki yawmi d-dîn : Maître du Jour de la Rétribution, où personne ne possède rien hormis Lui. La miséricorde, puis les comptes : l’espoir et la crainte ensemble.')
                ] }
            ]
        },
        {
            id: 'covenant', icon: 'handshake', title: t('Verse 5: the covenant', 'الآية ٥: العهد', 'Verset 5 : le pacte'),
            blocks: [
                { verse: [1, 5] },
                { p: t('“You alone” comes first in Arabic, which gives exclusivity: we worship no one but You, and ask help of no one but You. Worship is the goal, and His help is the means to it: you cannot even worship Him without His help. Ibn Taymiyya said the whole religion turns on these two.',
                    'تقديم «إيّاك» يفيد الحصر: لا نعبد إلا إياك ولا نستعين إلا بك. فالعبادة هي الغاية، والاستعانة هي الوسيلة إليها: ولا تقدر على عبادته إلا بعونه. وقال ابن تيمية: مدار الدين على هذين.',
                    '« Toi seul » vient en premier en arabe, ce qui donne l’exclusivité : nous n’adorons que Toi et ne demandons l’aide qu’à Toi. L’adoration est le but, et Son aide en est le moyen : tu ne peux même pas L’adorer sans Son aide. Ibn Taymiyya a dit que toute la religion tourne autour de ces deux-là.') }
            ]
        },
        {
            id: 'path', icon: 'route', title: t('Verses 6–7: the request', 'الآيتان ٦–٧: السؤال', 'Versets 6–7 : la demande'),
            blocks: [
                { verse: [1, 6, 7] },
                { list: [
                    t('After praise and the covenant comes the request: the most needed duʿa, guidance to the straight path, the way of Islam that leads to Allah. Even the guided ask it: to know it, to follow it and to stay on it.', 'بعد الثناء والعهد يأتي السؤال: أحوج الدعاء، الهداية إلى الصراط المستقيم، طريق الإسلام الموصل إلى الله. ويسأله المهتدي أيضًا: معرفةً واتباعًا وثباتًا.', 'Après la louange et le pacte vient la demande : l’invocation la plus nécessaire, la guidée vers le droit chemin, la voie de l’islam qui mène à Allah. Même le guidé la demande : pour le connaître, le suivre et y rester.'),
                    t('Those You have blessed: the prophets, the truthful, the martyrs and the righteous (4:69).', 'الذين أنعمت عليهم: النبيون والصديقون والشهداء والصالحون (النساء ٦٩).', 'Ceux que Tu as comblés : les prophètes, les véridiques, les martyrs et les vertueux (4:69).'),
                    t('Not those who earned anger, who knew the truth and left it, nor those astray, who worshipped without knowledge: knowledge and action must go together.', 'غير المغضوب عليهم الذين عرفوا الحق وتركوه، ولا الضالين الذين عبدوا بغير علم: فلا بد من العلم والعمل معًا.', 'Non pas ceux qui ont encouru la colère, qui ont connu la vérité et l’ont laissée, ni les égarés, qui ont adoré sans savoir : le savoir et l’action doivent aller ensemble.'),
                    t('Then āmīn: “O Allah, answer.” Whoever’s āmīn matches the āmīn of the angels is forgiven his past sins (Bukhari 780).', 'ثم «آمين»: اللهم استجب. ومن وافق تأمينه تأمين الملائكة غُفر له ما تقدم من ذنبه (البخاري ٧٨٠).', 'Puis âmîn : « Ô Allah, exauce. » Celui dont l’âmîn coïncide avec celui des anges voit ses péchés passés pardonnés (Boukhari 780).')
                ] },
                { links: [
                    { href: '/maratib-al-hidaya/', icon: 'stairs', label: t('The ten levels of guidance', 'مراتب الهداية العشر', 'Les dix degrés de la guidée') },{ href: '/at-tafsir/', icon: 'import_contacts', label: t('Tafsir', 'التفسير', 'Tafsir') }, { href: '/al-khushu-fis-salat/', icon: 'self_improvement', label: t('Khushu in prayer', 'الخشوع في الصلاة', 'Le khouchouʿ dans la prière') }, { href: '/ar-ruqya-ash-shariyya/', icon: 'shield', label: t('Ruqya', 'الرقية الشرعية', 'La ruqya') }] }
            ]
        }
    ]
};

makeGuideApp('fatiha', DOC, { ar: 'تفسير الفاتحة', en: 'Al-Fatiha explained', fr: 'Al-Fatiha expliquée' }, { saveProgress });
