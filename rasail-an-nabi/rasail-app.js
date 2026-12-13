import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Prophet's ﷺ letters to the kings, after al-Hudaybiyya (end of 6 AH): the letter to Heraclius in full from
// Sahih al-Bukhari, and the other envoys as the books of sira (Ibn Hisham, Ibn Saʿd, Zad al-Maʿad) give them.
const DOC = {
    lead: t('After the truce of al-Hudaybiyya, at the end of the year 6 AH, the Prophet ﷺ wrote to the kings around Arabia, calling them to Islam. A seal, a few lines, and an envoy for each.',
        'بعد صلح الحديبية، آخر السنة السادسة للهجرة، كتب النبي ﷺ إلى الملوك حول جزيرة العرب يدعوهم إلى الإسلام: خاتم، وأسطر قليلة، ورسول لكل ملك.',
        'Après la trêve d’al-Houdaybiya, fin de l’an 6 de l’Hégire, le Prophète ﷺ écrivit aux rois autour de l’Arabie pour les appeler à l’islam : un sceau, quelques lignes, un émissaire pour chacun.'),
    sections: [
        {
            id: 'all', icon: 'mail', title: t('To every ruler', 'إلى كل جبّار', 'À chaque souverain'),
            blocks: [
                { hadith: { text: t('The Prophet ﷺ wrote to Kisra, to Caesar, to the Negus and to every tyrant, calling them to Allah.',
                    'أن نبي الله ﷺ كتب إلى كسرى، وإلى قيصر، وإلى النجاشي، وإلى كل جبّار، يدعوهم إلى الله تعالى.',
                    'Le Prophète ﷺ écrivit à Kisra, à César, au Négus et à chaque tyran, les appelant à Allah.'),
                    ref: t('Muslim 1774', 'مسلم ١٧٧٤', 'Mouslim 1774') } },
                { hadith: { text: t('When he wanted to write to the Byzantines he was told they would only read a letter that was sealed, so he had a silver ring made, engraved “Muhammad Rasul Allah”.',
                    'لما أراد أن يكتب إلى الروم قيل له: إنهم لا يقبلون كتابًا إلا عليه خاتم، فاتخذ خاتمًا من فضة نقشه: «محمد رسول الله».',
                    'Quand il voulut écrire aux Byzantins, on lui dit qu’ils n’acceptaient qu’une lettre scellée ; il fit faire une bague d’argent gravée « Muhammad Rasul Allah ».'),
                    ref: t('Bukhari 5872', 'البخاري ٥٨٧٢', 'Boukhari 5872') } }
            ]
        },
        {
            id: 'heraclius', icon: 'account_balance', title: t('The letter to Heraclius', 'الكتاب إلى هرقل', 'La lettre à Héraclius'),
            blocks: [
                { p: t('Carried by Dihya al-Kalbi. Heraclius questioned Abu Sufyan, then still a disbeliever, about the Prophet ﷺ, and his answers convinced him it was the truth; but he feared for his throne.',
                    'حمله دحية الكلبي. سأل هرقلُ أبا سفيان — وكان يومئذ مشركًا — عن النبي ﷺ، فأيقن من أجوبته أنه الحق، لكنه خاف على ملكه.',
                    'Portée par Dihya al-Kalbi. Héraclius interrogea Abou Soufyan, alors encore mécréant, sur le Prophète ﷺ, et ses réponses le convainquirent ; mais il craignit pour son trône.') },
                { hadith: { text: t('“In the name of Allah, the Most Merciful, the Most Compassionate. From Muhammad, the servant of Allah and His Messenger, to Heraclius, the great one of the Byzantines. Peace be upon whoever follows guidance. I call you to Islam: accept Islam and you will be safe, and Allah will give you your reward twice. If you turn away, you bear the sin of your subjects…” then the verse 3:64.',
                    '«بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ، مِنْ مُحَمَّدٍ عَبْدِ اللَّهِ وَرَسُولِهِ إِلَى هِرَقْلَ عَظِيمِ الرُّومِ، سَلَامٌ عَلَى مَنِ اتَّبَعَ الْهُدَى، أَمَّا بَعْدُ: فَإِنِّي أَدْعُوكَ بِدِعَايَةِ الْإِسْلَامِ، أَسْلِمْ تَسْلَمْ، يُؤْتِكَ اللَّهُ أَجْرَكَ مَرَّتَيْنِ، فَإِنْ تَوَلَّيْتَ فَإِنَّ عَلَيْكَ إِثْمَ الْأَرِيسِيِّينَ» ثم آية آل عمران ٦٤.',
                    '« Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux. De Muhammad, serviteur d’Allah et Son Messager, à Héraclius, le grand des Byzantins. Paix sur qui suit la guidée. Je t’appelle à l’islam : embrasse l’islam, tu seras sauf, et Allah te donnera deux fois ta récompense. Si tu te détournes, tu portes le péché de tes sujets… » puis le verset 3:64.'),
                    ref: t('Bukhari 7', 'البخاري ٧', 'Boukhari 7') } },
                { verse: [3, 64] }
            ]
        },
        {
            id: 'kings', icon: 'flag', title: t('The kings and their envoys', 'الملوك ورسلهم', 'Les rois et leurs émissaires'),
            blocks: [
                { cards: [
                    { icon: 'local_fire_department', title: t('Kisra (Khosrau), king of Persia', 'كسرى ملك فارس', 'Kisra (Khosro), roi de Perse'), text: t('Envoy: ʿAbd Allah ibn Hudhafa al-Sahmi. Kisra tore the letter up; the Prophet ﷺ prayed that they be torn apart completely (Bukhari 4424), and his empire fell within a few years.', 'الرسول: عبد الله بن حذافة السهمي. مزّق كسرى الكتاب، فدعا عليهم النبي ﷺ أن يُمزَّقوا كل ممزَّق (البخاري ٤٤٢٤)، فزال ملكهم بعد سنين قليلة.', 'Émissaire : ʿAbd Allah ibn Houdhafa as-Sahmi. Kisra déchira la lettre ; le Prophète ﷺ pria qu’ils soient entièrement déchirés (Boukhari 4424), et l’empire tomba en quelques années.') },
                    { icon: 'account_balance', title: t('Heraclius, emperor of Byzantium', 'هرقل عظيم الروم', 'Héraclius, empereur byzantin'), text: t('Envoy: Dihya ibn Khalifa al-Kalbi. He honoured the letter but did not accept Islam (Bukhari 7).', 'الرسول: دحية بن خليفة الكلبي. أكرم الكتاب ولم يُسلم (البخاري ٧).', 'Émissaire : Dihya ibn Khalifa al-Kalbi. Il honora la lettre mais n’embrassa pas l’islam (Boukhari 7).') },
                    { icon: 'shield', title: t('The Negus, king of Abyssinia', 'النجاشي ملك الحبشة', 'Le Négus, roi d’Abyssinie'), text: t('Envoy: ʿAmr ibn Umayya al-Damri. The Negus Ashama had sheltered the Muslims; when he died, the Prophet ﷺ prayed the funeral prayer for him in Medina (Bukhari 1245).', 'الرسول: عمرو بن أمية الضمري. وكان النجاشي أصحمة قد آوى المسلمين، فلما مات صلّى عليه النبي ﷺ صلاة الغائب في المدينة (البخاري ١٢٤٥).', 'Émissaire : ʿAmr ibn Oumayya ad-Damri. Le Négus Ashama avait accueilli les musulmans ; à sa mort, le Prophète ﷺ pria sur lui à Médine (Boukhari 1245).') },
                    { icon: 'water', title: t('al-Muqawqis, ruler of Egypt', 'المقوقس عظيم القبط', 'al-Mouqawqis, souverain d’Égypte'), text: t('Envoy: Hatib ibn Abi Baltaʿa. He answered kindly and sent gifts, among them Mariya, who became the mother of Ibrahim, but he did not accept Islam (sira).', 'الرسول: حاطب بن أبي بلتعة. ردّ ردًّا حسنًا وأرسل هدايا، منها مارية أم إبراهيم، ولم يُسلم (كتب السيرة).', 'Émissaire : Hatib ibn Abi Baltaʿa. Il répondit avec égards et envoya des présents, dont Mariya, future mère d’Ibrahim, mais n’embrassa pas l’islam (sira).') },
                    { icon: 'sailing', title: t('al-Mundhir ibn Sawa, ruler of Bahrain', 'المنذر بن ساوى ملك البحرين', 'al-Moundhir ibn Sawa, souverain de Bahreïn'), text: t('Envoy: al-ʿAlaʾ al-Hadrami. He accepted Islam (sira).', 'الرسول: العلاء بن الحضرمي. فأسلم (كتب السيرة).', 'Émissaire : al-ʿAla al-Hadrami. Il embrassa l’islam (sira).') },
                    { icon: 'landscape', title: t('Jayfar and ʿAbd, the kings of Oman', 'جيفر وعبد ابنا الجُلندى ملكا عُمان', 'Jayfar et ʿAbd, rois d’Oman'), text: t('Envoy: ʿAmr ibn al-ʿAs. Both accepted Islam (sira).', 'الرسول: عمرو بن العاص. فأسلما (كتب السيرة).', 'Émissaire : ʿAmr ibn al-ʿAs. Tous deux embrassèrent l’islam (sira).') },
                    { icon: 'castle', title: t('al-Harith ibn Abi Shimr al-Ghassani, in Syria', 'الحارث بن أبي شمر الغساني بالشام', 'al-Harith ibn Abi Chimr al-Ghassani, en Syrie'), text: t('Envoy: Shujaʿ ibn Wahb al-Asadi. He refused (sira).', 'الرسول: شجاع بن وهب الأسدي. فأبى (كتب السيرة).', 'Émissaire : Chujaʿ ibn Wahb al-Asadi. Il refusa (sira).') },
                    { icon: 'terrain', title: t('Hawdha ibn ʿAli, in al-Yamama', 'هوذة بن علي الحنفي باليمامة', 'Hawdha ibn ʿAli, à al-Yamama'), text: t('Envoy: Salit ibn ʿAmr al-ʿAmiri. He asked for a share of power and did not accept (sira).', 'الرسول: سليط بن عمرو العامري. طلب أن يُشرك في الأمر فلم يُسلم (كتب السيرة).', 'Émissaire : Salit ibn ʿAmr al-ʿAmiri. Il demanda une part du pouvoir et refusa (sira).') }
                ] },
                { tip: t('The names of the envoys and the kings’ answers, other than those in the hadiths cited, come from the books of sira: Ibn Hisham, Ibn Saʿd’s Tabaqat and Ibn al-Qayyim’s Zad al-Maʿad.', 'أسماء الرسل وأجوبة الملوك، غير ما في الأحاديث المذكورة، من كتب السيرة: ابن هشام، وطبقات ابن سعد، وزاد المعاد لابن القيم.', 'Les noms des émissaires et les réponses des rois, hors ceux des hadiths cités, viennent des livres de sira : Ibn Hicham, les Tabaqat d’Ibn Saʿd et le Zad al-Maʿad d’Ibn al-Qayyim.') }
            ]
        },
        {
            id: 'lessons', icon: 'lightbulb', title: t('What they teach', 'دروس', 'Ce qu’elles enseignent'),
            blocks: [
                { list: [
                    t('The message is for all people: he wrote to the great powers of his time.', 'الرسالة للناس كافة: كتب إلى أعظم ملوك زمانه.', 'Le message est pour tous : il écrivit aux grandes puissances de son temps.'),
                    t('Calling to Islam with respect: each king is addressed by his title — “the great one of the Byzantines”.', 'الدعوة بأدب: خاطب كل ملك بلقبه — «عظيم الروم».', 'Appeler à l’islam avec respect : chaque roi est désigné par son titre — « le grand des Byzantins ».'),
                    t('Short and clear: the whole letter is a few lines, ending with a common word (3:64).', 'الإيجاز والوضوح: الكتاب أسطر قليلة يختم بكلمة سواء (آل عمران ٦٤).', 'Bref et clair : la lettre tient en quelques lignes, finissant par une parole commune (3:64).')
                ] },
                { links: [
                    { href: '/tartib-ahdath-as-sira/', icon: 'date_range', label: t('The Seerah year by year', 'ترتيب أحداث السيرة', 'La Sira année par année') },
                    { href: '/ghazawat-an-nabi/', icon: 'shield', label: t('The battles of the Prophet ﷺ', 'غزوات النبي ﷺ', 'Les batailles du Prophète ﷺ') }
                ] }
            ]
        }
    ]
};

makeGuideApp('rasail', DOC, { ar: 'رسائل النبي ﷺ إلى الملوك', en: 'The Prophet’s ﷺ letters to the kings', fr: 'Les lettres du Prophète ﷺ aux rois' }, { saveProgress });
