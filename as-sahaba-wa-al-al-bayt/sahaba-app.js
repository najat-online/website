import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Companions and the household of the Prophet ﷺ who shaped the community most: the ten promised Paradise,
// his family, the carriers of the Quran and of knowledge, the people of sacrifice, and the truthful and steadfast. Each with the hadith
// that names their virtue; numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const C = (icon, title, text) => ({ icon, title, text });

const DOC = {
    lead: t('The generation the Prophet ﷺ raised with his own hands: they carried the Quran and the Sunnah to us. Here are the most influential of them, each with the word of the Prophet ﷺ about them.',
        'الجيل الذي ربّاه النبي ﷺ بيده، وحمل إلينا القرآن والسنة. هؤلاء أعظمهم أثرًا، ومع كل واحد منهم كلمة النبي ﷺ فيه.',
        'La génération que le Prophète ﷺ a formée de ses mains : elle nous a transmis le Coran et la Sunna. Voici les plus marquants, chacun avec la parole du Prophète ﷺ à son sujet.'),
    sections: [
        {
            id: 'ten', icon: 'military_tech', title: t('The ten promised Paradise', 'العشرة المبشرون بالجنة', 'Les dix promis au Paradis'),
            blocks: [
                H('“Abu Bakr is in Paradise, ʿUmar is in Paradise, ʿUthman is in Paradise, ʿAli is in Paradise, Talha is in Paradise, al-Zubayr is in Paradise, ʿAbd al-Rahman ibn ʿAwf is in Paradise, Saʿd is in Paradise, Saʿid is in Paradise, and Abu ʿUbayda ibn al-Jarrah is in Paradise.”',
                    '«أَبُو بَكْرٍ فِي الْجَنَّةِ، وَعُمَرُ فِي الْجَنَّةِ، وَعُثْمَانُ فِي الْجَنَّةِ، وَعَلِيٌّ فِي الْجَنَّةِ، وَطَلْحَةُ فِي الْجَنَّةِ، وَالزُّبَيْرُ فِي الْجَنَّةِ، وَعَبْدُ الرَّحْمَنِ بْنُ عَوْفٍ فِي الْجَنَّةِ، وَسَعْدٌ فِي الْجَنَّةِ، وَسَعِيدٌ فِي الْجَنَّةِ، وَأَبُو عُبَيْدَةَ بْنُ الْجَرَّاحِ فِي الْجَنَّةِ».',
                    '« Abou Bakr est au Paradis, ʿOumar est au Paradis, ʿOuthman est au Paradis, ʿAli est au Paradis, Talha est au Paradis, az-Zoubayr est au Paradis, ʿAbd ar-Rahman ibn ʿAwf est au Paradis, Saʿd est au Paradis, Saʿid est au Paradis, et Abou ʿOubayda ibn al-Jarrah est au Paradis. »',
                    t('al-Tirmidhi 3747, Abu Dawud 4649 (ʿAbd al-Rahman ibn ʿAwf, Saʿid ibn Zayd)', 'الترمذي ٣٧٤٧، أبو داود ٤٦٤٩ (عبد الرحمن بن عوف، سعيد بن زيد)', 'at-Tirmidhi 3747, Abou Daoud 4649 (ʿAbd ar-Rahman ibn ʿAwf, Saʿid ibn Zayd)')),
                { cards: [
                    C('looks_one', t('Abu Bakr al-Siddiq', 'أبو بكر الصديق', 'Abou Bakr as-Siddiq'),
                        t('The first grown man to believe, his companion in the cave (9:40) and the first caliph. He held the community together after the death of the Prophet ﷺ and had the Quran gathered into one volume. “If I were to take a close friend other than my Lord, I would take Abu Bakr” (Bukhari 3654).',
                            'أول من آمن من الرجال، وصاحبه في الغار (التوبة ٤٠)، وأول الخلفاء. ثبّت الأمة بعد وفاة النبي ﷺ، وأمر بجمع القرآن في مصحف واحد. «لَوْ كُنْتُ مُتَّخِذًا خَلِيلًا غَيْرَ رَبِّي لَاتَّخَذْتُ أَبَا بَكْرٍ» (البخاري ٣٦٥٤).',
                            'Le premier homme adulte à croire, son compagnon dans la grotte (9:40) et le premier calife. Il a tenu la communauté après la mort du Prophète ﷺ et fait réunir le Coran en un volume. « Si je devais prendre un ami intime autre que mon Seigneur, je prendrais Abou Bakr » (Boukhari 3654).')),
                    C('looks_two', t('ʿUmar ibn al-Khattab', 'عمر بن الخطاب', 'ʿOumar ibn al-Khattab'),
                        t('al-Faruq, who separated truth from falsehood; the second caliph. His justice became a proverb; under him Iraq, al-Sham, Egypt and Jerusalem opened, and he set the Hijri calendar. “Never does Satan meet you on a path but he takes a path other than yours” (Bukhari 3683).',
                            'الفاروق، فرّق الله به بين الحق والباطل، وثاني الخلفاء. صار عدله مضرب المثل، وفُتحت في عهده العراق والشام ومصر وبيت المقدس، ووضع التقويم الهجري. «مَا لَقِيَكَ الشَّيْطَانُ سَالِكًا فَجًّا إِلَّا سَلَكَ فَجًّا غَيْرَ فَجِّكَ» (البخاري ٣٦٨٣).',
                            'al-Farouq, qui sépara le vrai du faux ; le deuxième calife. Sa justice est devenue proverbiale ; sous lui s’ouvrirent l’Irak, le Cham, l’Égypte et Jérusalem, et il fixa le calendrier hégirien. « Jamais Satan ne te croise sur un chemin sans en prendre un autre » (Boukhari 3683).')),
                    C('looks_3', t('ʿUthman ibn ʿAffan', 'عثمان بن عفان', 'ʿOuthman ibn ʿAffan'),
                        t('Dhu al-Nurayn, married to two daughters of the Prophet ﷺ; the third caliph. He equipped the army of hardship (Tabuk), bought the well of Ruma for the Muslims, and gave the community one written Quran. “Shall I not feel shy before a man the angels feel shy before?” (Muslim 2401).',
                            'ذو النورين، تزوّج ابنتين للنبي ﷺ، وثالث الخلفاء. جهّز جيش العسرة (تبوك)، واشترى بئر رومة للمسلمين، وجمع الأمة على مصحف واحد. «أَلَا أَسْتَحِي مِنْ رَجُلٍ تَسْتَحِي مِنْهُ الْمَلَائِكَةُ» (مسلم ٢٤٠١).',
                            'Dhou an-Nourayn, époux de deux filles du Prophète ﷺ ; le troisième calife. Il équipa l’armée de la difficulté (Tabouk), acheta le puits de Rouma pour les musulmans, et donna à la communauté un seul Coran écrit. « N’aurais-je pas de pudeur devant un homme devant qui les anges ont de la pudeur ? » (Mouslim 2401).')),
                    C('looks_4', t('ʿAli ibn Abi Talib', 'علي بن أبي طالب', 'ʿAli ibn Abi Talib'),
                        t('His cousin, raised in his house, the first child to believe, the husband of Fatima and the fourth caliph; a judge and a scholar. At Khaybar the banner went to him (Bukhari 2942). “You are to me as Harun was to Musa, except that there is no prophet after me” (Bukhari 3706).',
                            'ابن عمه، نشأ في بيته، وأول من آمن من الصبيان، وزوج فاطمة، ورابع الخلفاء؛ قاضٍ وعالم. وأُعطي الراية يوم خيبر (البخاري ٢٩٤٢). «أَنْتَ مِنِّي بِمَنْزِلَةِ هَارُونَ مِنْ مُوسَى، إِلَّا أَنَّهُ لَا نَبِيَّ بَعْدِي» (البخاري ٣٧٠٦).',
                            'Son cousin, élevé dans sa maison, le premier enfant à croire, l’époux de Fatima et le quatrième calife ; juge et savant. À Khaybar, l’étendard lui revint (Boukhari 2942). « Tu es pour moi ce qu’Haroun était pour Moussa, sauf qu’il n’y a pas de prophète après moi » (Boukhari 3706).')),
                    C('shield', t('Talha ibn ʿUbayd Allah', 'طلحة بن عبيد الله', 'Talha ibn ʿOubayd Allah'),
                        t('At Uhud he shielded the Prophet ﷺ with his hand until it was paralysed (Bukhari 4063). “Whoever would like to see a martyr walking on the earth, let him look at Talha” (al-Tirmidhi 3739).',
                            'وقى النبيَّ ﷺ بيده يوم أحد حتى شُلّت (البخاري ٤٠٦٣). «مَنْ سَرَّهُ أَنْ يَنْظُرَ إِلَى شَهِيدٍ يَمْشِي عَلَى وَجْهِ الْأَرْضِ فَلْيَنْظُرْ إِلَى طَلْحَةَ» (الترمذي ٣٧٣٩).',
                            'À Ouhoud, il protégea le Prophète ﷺ de sa main jusqu’à la paralysie (Boukhari 4063). « Que celui qui veut voir un martyr marcher sur terre regarde Talha » (at-Tirmidhi 3739).')),
                    C('swords', t('al-Zubayr ibn al-ʿAwwam', 'الزبير بن العوام', 'az-Zoubayr ibn al-ʿAwwam'),
                        t('His cousin, son of his aunt Safiyya, who embraced Islam young. “Every prophet has a disciple, and my disciple is al-Zubayr” (Bukhari 2846).',
                            'ابن عمته صفية، أسلم صغيرًا. «إِنَّ لِكُلِّ نَبِيٍّ حَوَارِيًّا، وَحَوَارِيَّ الزُّبَيْرُ» (البخاري ٢٨٤٦).',
                            'Son cousin, fils de sa tante Safiyya, musulman dès sa jeunesse. « Chaque prophète a un disciple, et mon disciple est az-Zoubayr » (Boukhari 2846).')),
                    C('storefront', t('ʿAbd al-Rahman ibn ʿAwf', 'عبد الرحمن بن عوف', 'ʿAbd ar-Rahman ibn ʿAwf'),
                        t('He reached Medina with nothing, refused his brother’s offer of half his wealth and said: “Show me the market” (Bukhari 2049). He became rich by honest trade and gave caravans of it in the way of Allah.',
                            'وصل المدينة لا يملك شيئًا، فأبى أن يأخذ نصف مال أخيه وقال: «دُلُّونِي عَلَى السُّوقِ» (البخاري ٢٠٤٩). فاغتنى بالتجارة الحلال، وأنفق قوافل منها في سبيل الله.',
                            'Arrivé à Médine sans rien, il refusa la moitié des biens de son frère et dit : « Montrez-moi le marché » (Boukhari 2049). Enrichi par un commerce honnête, il en donna des caravanes dans la voie d’Allah.')),
                    C('target', t('Saʿd ibn Abi Waqqas', 'سعد بن أبي وقاص', 'Saʿd ibn Abi Waqqas'),
                        t('The first to shoot an arrow in the way of Allah (Bukhari 3728); at Uhud the Prophet ﷺ told him: “Shoot, may my father and mother be your ransom” (Bukhari 4055). He led the Muslims at al-Qadisiyya.',
                            'أول من رمى بسهم في سبيل الله (البخاري ٣٧٢٨)، وقال له النبي ﷺ يوم أحد: «ارْمِ فِدَاكَ أَبِي وَأُمِّي» (البخاري ٤٠٥٥). وقاد المسلمين يوم القادسية.',
                            'Le premier à tirer une flèche dans la voie d’Allah (Boukhari 3728) ; à Ouhoud, le Prophète ﷺ lui dit : « Tire, que mon père et ma mère soient ta rançon » (Boukhari 4055). Il mena les musulmans à al-Qadisiyya.')),
                    C('person', t('Saʿid ibn Zayd', 'سعيد بن زيد', 'Saʿid ibn Zayd'),
                        t('An early believer, son of Zayd ibn ʿAmr, who sought the religion of Ibrahim before Islam. ʿUmar embraced Islam in the house of Saʿid and his wife Fatima, ʿUmar’s sister.',
                            'من السابقين، وأبوه زيد بن عمرو الذي طلب دين إبراهيم قبل الإسلام. وفي بيته وبيت زوجته فاطمة أخت عمر أسلم عمر.',
                            'Un des premiers croyants, fils de Zayd ibn ʿAmr qui cherchait la religion d’Ibrahim avant l’islam. ʿOumar devint musulman chez Saʿid et sa femme Fatima, la sœur de ʿOumar.')),
                    C('verified_user', t('Abu ʿUbayda ibn al-Jarrah', 'أبو عبيدة بن الجراح', 'Abou ʿOubayda ibn al-Jarrah'),
                        t('Commander of the armies in al-Sham, who died in the plague of ʿAmwas. “Every nation has a trustee, and the trustee of this nation is Abu ʿUbayda ibn al-Jarrah” (Bukhari 4382).',
                            'قائد الجيوش في الشام، توفي في طاعون عمواس. «لِكُلِّ أُمَّةٍ أَمِينٌ، وَأَمِينُ هَذِهِ الْأُمَّةِ أَبُو عُبَيْدَةَ بْنُ الْجَرَّاحِ» (البخاري ٤٣٨٢).',
                            'Commandant des armées au Cham, mort dans la peste d’ʿAmwas. « Chaque nation a un homme de confiance, et celui de cette nation est Abou ʿOubayda ibn al-Jarrah » (Boukhari 4382).'))
                ] }
            ]
        },
        {
            id: 'family', icon: 'family_history', title: t('His household', 'آل بيته', 'Sa famille'),
            blocks: [
                { verse: [33, 33, 33] },
                { cards: [
                    C('favorite', t('Khadija bint Khuwaylid', 'خديجة بنت خويلد', 'Khadija bint Khouwaylid'),
                        t('His first wife and the first to believe; she gave him her wealth and her comfort in the hardest years. Jibril brought her the greeting of peace from her Lord (Bukhari 3820). “The best of its women is Khadija” (Bukhari 3432).',
                            'زوجته الأولى وأول من آمن به، آزرته بمالها وسكينتها في أشد السنين. وأقرأها جبريل السلام من ربها (البخاري ٣٨٢٠). «خَيْرُ نِسَائِهَا خَدِيجَةُ» (البخاري ٣٤٣٢).',
                            'Sa première épouse et la première à croire ; elle lui donna ses biens et son réconfort dans les années les plus dures. Jibril lui apporta le salut de son Seigneur (Boukhari 3820). « La meilleure de ses femmes est Khadija » (Boukhari 3432).')),
                    C('school', t('ʿAʾisha bint Abi Bakr', 'عائشة بنت أبي بكر', 'ʿAʾicha bint Abi Bakr'),
                        t('Mother of the believers and the scholar of the women: the Companions came to her with their questions, and she transmitted more than two thousand hadiths. Her innocence came down in the Quran (24:11). “The superiority of ʿAʾisha over women is like that of tharid over other food” (Bukhari 3769).',
                            'أم المؤمنين وفقيهة النساء، كان الصحابة يسألونها، وروت أكثر من ألفي حديث، ونزلت براءتها في القرآن (النور ١١). «فَضْلُ عَائِشَةَ عَلَى النِّسَاءِ كَفَضْلِ الثَّرِيدِ عَلَى سَائِرِ الطَّعَامِ» (البخاري ٣٧٦٩).',
                            'Mère des croyants et savante des femmes : les Compagnons venaient la questionner, et elle a transmis plus de deux mille hadiths. Son innocence est descendue dans le Coran (24:11). « La supériorité de ʿAʾicha sur les femmes est comme celle du tharid sur les autres mets » (Boukhari 3769).')),
                    C('local_florist', t('Fatima al-Zahraʾ', 'فاطمة الزهراء', 'Fatima az-Zahraʾ'),
                        t('His youngest daughter, wife of ʿAli and mother of al-Hasan and al-Husayn. “Fatima is a part of me: whoever angers her angers me” (Bukhari 3714); she is the leader of the women of Paradise (Bukhari 3624).',
                            'صغرى بناته، زوج علي وأم الحسن والحسين. «فَاطِمَةُ بَضْعَةٌ مِنِّي، فَمَنْ أَغْضَبَهَا أَغْضَبَنِي» (البخاري ٣٧١٤)، وهي سيدة نساء أهل الجنة (البخاري ٣٦٢٤).',
                            'Sa plus jeune fille, épouse de ʿAli et mère d’al-Hassan et d’al-Houssayn. « Fatima est une partie de moi : qui la met en colère me met en colère » (Boukhari 3714) ; elle est la dame des femmes du Paradis (Boukhari 3624).')),
                    C('diversity_1', t('al-Hasan and al-Husayn', 'الحسن والحسين', 'al-Hassan et al-Houssayn'),
                        t('His grandsons, whom he carried and loved. “al-Hasan and al-Husayn are the leaders of the youth of Paradise” (al-Tirmidhi 3768). Of al-Hasan he said: “Perhaps Allah will reconcile two great parties of Muslims through him” (Bukhari 2704), and so he did.',
                            'سبطاه، كان يحملهما ويحبهما. «الْحَسَنُ وَالْحُسَيْنُ سَيِّدَا شَبَابِ أَهْلِ الْجَنَّةِ» (الترمذي ٣٧٦٨). وقال في الحسن: «وَلَعَلَّ اللَّهَ أَنْ يُصْلِحَ بِهِ بَيْنَ فِئَتَيْنِ عَظِيمَتَيْنِ مِنَ الْمُسْلِمِينَ» (البخاري ٢٧٠٤)، فكان ذلك.',
                            'Ses petits-fils, qu’il portait et aimait. « al-Hassan et al-Houssayn sont les maîtres des jeunes du Paradis » (at-Tirmidhi 3768). D’al-Hassan il dit : « Peut-être Allah réconciliera-t-il par lui deux grands groupes de musulmans » (Boukhari 2704), et ce fut le cas.')),
                    C('security', t('Hamza ibn ʿAbd al-Muttalib', 'حمزة بن عبد المطلب', 'Hamza ibn ʿAbd al-Mouttalib'),
                        t('His uncle, the Lion of Allah: his Islam in Mecca gave the believers strength. He was martyred at Uhud (Bukhari 4072), and the Prophet ﷺ grieved for him deeply.',
                            'عمه، أسد الله؛ أعزّ الله بإسلامه المؤمنين في مكة. استشهد يوم أحد (البخاري ٤٠٧٢)، وحزن عليه النبي ﷺ حزنًا شديدًا.',
                            'Son oncle, le Lion d’Allah : sa conversion à La Mecque fortifia les croyants. Il tomba martyr à Ouhoud (Boukhari 4072), et le Prophète ﷺ le pleura profondément.')),
                    C('water_drop', t('al-ʿAbbas ibn ʿAbd al-Muttalib', 'العباس بن عبد المطلب', 'al-ʿAbbas ibn ʿAbd al-Mouttalib'),
                        t('His uncle, who stood by him at the pledge of ʿAqaba. In a drought ʿUmar asked for rain through his supplication: “O Allah, we used to seek nearness to You through our Prophet… now we seek it through the uncle of our Prophet” (Bukhari 1010).',
                            'عمه، حضر معه بيعة العقبة. واستسقى عمر بدعائه في القحط: «اللَّهُمَّ إِنَّا كُنَّا نَتَوَسَّلُ إِلَيْكَ بِنَبِيِّنَا فَتَسْقِينَا، وَإِنَّا نَتَوَسَّلُ إِلَيْكَ بِعَمِّ نَبِيِّنَا فَاسْقِنَا» (البخاري ١٠١٠).',
                            'Son oncle, présent avec lui au serment d’ʿAqaba. Lors d’une sécheresse, ʿOumar demanda la pluie par son invocation : « Ô Allah, nous nous rapprochions de Toi par notre Prophète… nous nous rapprochons de Toi par l’oncle de notre Prophète » (Boukhari 1010).'))
                ] },
                { links: [
                    { href: '/shakhsiyyat-min-al-quran-was-sunna/', icon: 'person_book', label: t('Khadija, ʿAʾisha and Fatima in full', 'خديجة وعائشة وفاطمة بالتفصيل', 'Khadija, ʿAʾicha et Fatima en détail') }
                ] }
            ]
        },
        {
            id: 'knowledge', icon: 'menu_book', title: t('Carriers of the Quran and knowledge', 'حملة القرآن والعلم', 'Porteurs du Coran et du savoir'),
            blocks: [
                H('“Take the Quran from four: ʿAbd Allah ibn Masʿud, Salim the freed slave of Abu Hudhayfa, Ubayy ibn Kaʿb and Muʿadh ibn Jabal.”',
                    '«خُذُوا الْقُرْآنَ مِنْ أَرْبَعَةٍ: مِنْ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ، وَسَالِمٍ مَوْلَى أَبِي حُذَيْفَةَ، وَأُبَيِّ بْنِ كَعْبٍ، وَمُعَاذِ بْنِ جَبَلٍ».',
                    '« Prenez le Coran de quatre : ʿAbd Allah ibn Masʿoud, Salim l’affranchi d’Abou Houdhayfa, Oubayy ibn Kaʿb et Mouʿadh ibn Jabal. »',
                    t('Bukhari 3808 (ʿAbd Allah ibn ʿAmr)', 'البخاري ٣٨٠٨ (عبد الله بن عمرو)', 'Boukhari 3808 (ʿAbd Allah ibn ʿAmr)')),
                { cards: [
                    C('auto_stories', t('ʿAbd Allah ibn Masʿud', 'عبد الله بن مسعود', 'ʿAbd Allah ibn Masʿoud'),
                        t('A shepherd who became the first to recite the Quran aloud in Mecca; he took seventy suras from the mouth of the Prophet ﷺ, and taught Kufa.',
                            'راعي غنم صار أول من جهر بالقرآن في مكة، أخذ من فم النبي ﷺ سبعين سورة، وعلّم أهل الكوفة.',
                            'Un berger devenu le premier à réciter le Coran à voix haute à La Mecque ; il reçut soixante-dix sourates de la bouche du Prophète ﷺ, et enseigna Koufa.')),
                    C('record_voice_over', t('Ubayy ibn Kaʿb', 'أبي بن كعب', 'Oubayy ibn Kaʿb'),
                        t('A scribe of the revelation; “the best reciter among them is Ubayy” (al-Tirmidhi 3790).',
                            'من كتّاب الوحي؛ «وَأَقْرَؤُهُمْ أُبَيُّ بْنُ كَعْبٍ» (الترمذي ٣٧٩٠).',
                            'Un scribe de la révélation ; « le meilleur récitateur d’entre eux est Oubayy » (at-Tirmidhi 3790).')),
                    C('gavel', t('Muʿadh ibn Jabal', 'معاذ بن جبل', 'Mouʿadh ibn Jabal'),
                        t('Sent to Yemen to teach and judge; “the most knowledgeable of them about the lawful and the unlawful is Muʿadh” (al-Tirmidhi 3790).',
                            'بعثه إلى اليمن معلّمًا وقاضيًا؛ «وَأَعْلَمُهُمْ بِالْحَلَالِ وَالْحَرَامِ مُعَاذُ بْنُ جَبَلٍ» (الترمذي ٣٧٩٠).',
                            'Envoyé au Yémen pour enseigner et juger ; « le plus savant d’entre eux sur le licite et l’illicite est Mouʿadh » (at-Tirmidhi 3790).')),
                    C('lightbulb', t('ʿAbd Allah ibn ʿAbbas', 'عبد الله بن عباس', 'ʿAbd Allah ibn ʿAbbas'),
                        t('His young cousin, for whom he prayed: “O Allah, give him understanding of the religion” (Bukhari 143). He became the interpreter of the Quran.',
                            'ابن عمه الصغير، دعا له: «اللَّهُمَّ فَقِّهْهُ فِي الدِّينِ» (البخاري ١٤٣)، فصار ترجمان القرآن.',
                            'Son jeune cousin, pour qui il pria : « Ô Allah, donne-lui la compréhension de la religion » (Boukhari 143). Il devint l’interprète du Coran.')),
                    C('history_edu', t('Abu Hurayra', 'أبو هريرة', 'Abou Hourayra'),
                        t('He kept close to the Prophet ﷺ while others were busy with trade and farms, and became the Companion who transmitted the most hadiths (Bukhari 118).',
                            'لزم النبيَّ ﷺ وغيرُه مشغول بالتجارة والزرع، فكان أكثر الصحابة رواية للحديث (البخاري ١١٨).',
                            'Il resta près du Prophète ﷺ quand d’autres étaient pris par le commerce et les champs, et devint le Compagnon qui a transmis le plus de hadiths (Boukhari 118).')),
                    C('auto_stories', t('Zayd ibn Thabit', 'زيد بن ثابت', 'Zayd ibn Thabit'),
                        t('A young scribe of the revelation. Abu Bakr chose him to gather the Quran: “You are a young, sensible man, we do not doubt you, and you used to write the revelation” (Bukhari 4986).',
                            'شاب من كتّاب الوحي، اختاره أبو بكر لجمع القرآن وقال له: «إِنَّكَ رَجُلٌ شَابٌّ عَاقِلٌ لَا نَتَّهِمُكَ، وَقَدْ كُنْتَ تَكْتُبُ الْوَحْيَ» (البخاري ٤٩٨٦).',
                            'Jeune scribe de la révélation. Abou Bakr le choisit pour rassembler le Coran : « Tu es un jeune homme sensé, nous n’avons aucun doute sur toi, et tu écrivais la révélation » (Boukhari 4986).')),
                    C('music_note', t('Abu Musa al-Ashʿari', 'أبو موسى الأشعري', 'Abou Moussa al-Achʿari'),
                        t('The most beautiful voice in the Quran: “You have been given a flute from the flutes of the family of Dawud” (Bukhari 5048). He taught the Quran in Basra and Kufa.',
                            'أحسن الصحابة صوتًا بالقرآن: «لَقَدْ أُوتِيتَ مِزْمَارًا مِنْ مَزَامِيرِ آلِ دَاوُدَ» (البخاري ٥٠٤٨)، وعلّم القرآن في البصرة والكوفة.',
                            'La plus belle voix pour le Coran : « Il t’a été donné une flûte parmi les flûtes de la famille de Dawoud » (Boukhari 5048). Il enseigna le Coran à Bassora et à Koufa.')),
                    C('nightlight', t('ʿAbdullah ibn ʿUmar', 'عبد الله بن عمر', 'ʿAbdallah ibn ʿOumar'),
                        t('The most careful follower of the Sunnah, down to where the Prophet ﷺ stopped on the road. “What a fine man ʿAbdullah is, if only he prayed at night” — and after that he slept little (Bukhari 1122).',
                            'أشد الصحابة تتبعًا للسنة حتى في مواضع نزول النبي ﷺ في الطريق. «نِعْمَ الرَّجُلُ عَبْدُ اللَّهِ لَوْ كَانَ يُصَلِّي مِنَ اللَّيْلِ»، فكان بعدها لا ينام من الليل إلا قليلًا (البخاري ١١٢٢).',
                            'Le plus attentif à suivre la Sunna, jusqu’aux haltes du Prophète ﷺ sur la route. « Quel homme excellent est ʿAbdallah, s’il priait la nuit » — et dès lors il dormit peu (Boukhari 1122).')),
                    C('child_care', t('Anas ibn Malik', 'أنس بن مالك', 'Anas ibn Malik'),
                        t('His mother gave him at ten to serve the Prophet ﷺ, which he did for ten years. The Prophet ﷺ prayed for him: “O Allah, increase his wealth and his children, and bless him in what You give him” (Bukhari 6344).',
                            'وهبته أمه وهو ابن عشر لخدمة النبي ﷺ، فخدمه عشر سنين، ودعا له: «اللَّهُمَّ أَكْثِرْ مَالَهُ وَوَلَدَهُ، وَبَارِكْ لَهُ فِيمَا أَعْطَيْتَهُ» (البخاري ٦٣٤٤).',
                            'Sa mère le confia à dix ans au service du Prophète ﷺ, qu’il servit dix ans. Le Prophète ﷺ pria pour lui : « Ô Allah, augmente ses biens et ses enfants, et bénis-le dans ce que Tu lui donnes » (Boukhari 6344).'))
                ] }
            ]
        },
        {
            id: 'sacrifice', icon: 'local_fire_department', title: t('Sacrifice and steadfastness', 'التضحية والثبات', 'Sacrifice et constance'),
            blocks: [
                { cards: [
                    C('campaign', t('Bilal ibn Rabah', 'بلال بن رباح', 'Bilal ibn Rabah'),
                        t('Tortured on the burning sand, he kept saying “One, One”; freed by Abu Bakr, he became the first muezzin. “I heard your footsteps ahead of me in Paradise” (Bukhari 1149).',
                            'عُذّب على الرمضاء وهو يقول: أحد أحد، فأعتقه أبو بكر، وصار أول مؤذن في الإسلام. «سَمِعْتُ دَفَّ نَعْلَيْكَ بَيْنَ يَدَيَّ فِي الْجَنَّةِ» (البخاري ١١٤٩).',
                            'Torturé sur le sable brûlant, il répétait « Un, Un » ; affranchi par Abou Bakr, il devint le premier muezzin. « J’ai entendu tes pas devant moi au Paradis » (Boukhari 1149).')),
                    C('flag', t('Musʿab ibn ʿUmayr', 'مصعب بن عمير', 'Mousʿab ibn ʿOumayr'),
                        t('The best-dressed young man of Mecca left everything; the first envoy to Medina, he brought Islam to its people before the Hijra. Martyred at Uhud, his cloak could not cover both his head and his feet (Bukhari 1276).',
                            'أنعم فتى في مكة ترك كل شيء، وكان أول سفير إلى المدينة فأسلم على يديه أهلها قبل الهجرة. استشهد يوم أحد ولم يجدوا ما يكفنونه به إلا بردة إذا غطوا رأسه بدت رجلاه (البخاري ١٢٧٦).',
                            'Le jeune homme le mieux vêtu de La Mecque quitta tout ; premier envoyé à Médine, il y apporta l’islam avant l’Hégire. Martyr à Ouhoud, son manteau ne couvrait pas à la fois sa tête et ses pieds (Boukhari 1276).')),
                    C('stars', t('Saʿd ibn Muʿadh', 'سعد بن معاذ', 'Saʿd ibn Mouʿadh'),
                        t('Chief of the Aws in Medina, whose Islam brought his whole tribe. He died of a wound from the Trench: “The Throne shook at the death of Saʿd ibn Muʿadh” (Bukhari 3803).',
                            'سيد الأوس في المدينة، أسلم قومه كلهم بإسلامه. مات من جرح أصابه يوم الخندق: «اهْتَزَّ الْعَرْشُ لِمَوْتِ سَعْدِ بْنِ مُعَاذٍ» (البخاري ٣٨٠٣).',
                            'Chef des Aws à Médine, toute sa tribu devint musulmane avec lui. Il mourut d’une blessure du Fossé : « Le Trône a tremblé à la mort de Saʿd ibn Mouʿadh » (Boukhari 3803).')),
                    C('swords', t('Khalid ibn al-Walid', 'خالد بن الوليد', 'Khalid ibn al-Walid'),
                        t('Once a commander against the Muslims at Uhud, then their greatest general: at Muʾta the Prophet ﷺ called him “a sword among the swords of Allah” (Bukhari 3757).',
                            'كان قائدًا على المسلمين يوم أحد، ثم صار أعظم قادتهم: سمّاه النبي ﷺ يوم مؤتة «سَيْفٌ مِنْ سُيُوفِ اللَّهِ» (البخاري ٣٧٥٧).',
                            'Autrefois commandant contre les musulmans à Ouhoud, puis leur plus grand général : à Mouʾta, le Prophète ﷺ l’appela « un sabre parmi les sabres d’Allah » (Boukhari 3757).')),
                    C('travel_explore', t('Salman al-Farisi', 'سلمان الفارسي', 'Salman al-Farisi'),
                        t('He left Persia in search of the truth and passed from master to master until he found the Prophet ﷺ; he advised the Trench. Pointing to him, the Prophet ﷺ said: “If faith were at the Pleiades, men from these would reach it” (Bukhari 4897).',
                            'خرج من فارس يطلب الحق، وتنقّل من سيد إلى سيد حتى لقي النبي ﷺ، وأشار بالخندق. ووضع النبي ﷺ يده عليه وقال: «لَوْ كَانَ الْإِيمَانُ عِنْدَ الثُّرَيَّا لَنَالَهُ رِجَالٌ مِنْ هَؤُلَاءِ» (البخاري ٤٨٩٧).',
                            'Il quitta la Perse en quête de la vérité, passant de maître en maître jusqu’au Prophète ﷺ ; il conseilla le Fossé. Le désignant, le Prophète ﷺ dit : « Si la foi était aux Pléiades, des hommes de ceux-ci l’atteindraient » (Boukhari 4897).'))
                ] }
            ]
        },
        {
            id: 'truth', icon: 'record_voice_over', title: t('Truthful and steadfast', 'أهل الصدق والثبات', 'Véridiques et constants'),
            blocks: [
                H('“Woe to ʿAmmar! The transgressing party will kill him: he calls them to Paradise and they call him to the Fire.”',
                    '«وَيْحَ عَمَّارٍ، تَقْتُلُهُ الْفِئَةُ الْبَاغِيَةُ، يَدْعُوهُمْ إِلَى الْجَنَّةِ، وَيَدْعُونَهُ إِلَى النَّارِ».',
                    '« Pauvre ʿAmmar ! Le groupe injuste le tuera : il les appelle au Paradis et ils l’appellent au Feu. »',
                    t('Bukhari 447 (Abu Saʿid al-Khudri)', 'البخاري ٤٤٧ (أبو سعيد الخدري)', 'Boukhari 447 (Abou Saʿid al-Khoudri)')),
                { cards: [
                    C('record_voice_over', t('Abu Dharr al-Ghifari', 'أبو ذر الغفاري', 'Abou Dharr al-Ghifari'),
                        t('Among the first five to believe, he shouted the testimony aloud by the Kaʿba and was beaten for it, then did it again (Bukhari 3861). “The sky has not shaded, nor the earth carried, anyone more truthful in speech than Abu Dharr” (Tirmidhi 3801). He lived poor and spoke the truth to everyone; when he asked for a post, the Prophet ﷺ told him: “You are weak, and it is a trust” (Muslim 1825).',
                            'من أوائل من أسلم، صرخ بالشهادة عند الكعبة فضُرب، ثم عاد في الغد (البخاري ٣٨٦١). «مَا أَظَلَّتِ الْخَضْرَاءُ وَلَا أَقَلَّتِ الْغَبْرَاءُ مِنْ ذِي لَهْجَةٍ أَصْدَقَ مِنْ أَبِي ذَرٍّ» (الترمذي ٣٨٠١). عاش زاهدًا يقول الحق للناس كلهم، ولما سأل الإمارة قال له النبي ﷺ: «إِنَّكَ ضَعِيفٌ، وَإِنَّهَا أَمَانَةٌ» (مسلم ١٨٢٥).',
                            'Parmi les premiers croyants, il cria l’attestation près de la Kaʿba et fut battu, puis recommença le lendemain (Boukhari 3861). « Le ciel n’a pas abrité, ni la terre porté, quelqu’un de plus véridique en paroles qu’Abou Dharr » (Tirmidhi 3801). Il vécut pauvre, disant la vérité à tous ; quand il demanda une charge, le Prophète ﷺ lui dit : « Tu es faible, et c’est un dépôt » (Mouslim 1825).')),
                    C('shield', t('ʿAmmar ibn Yasir', 'عمار بن ياسر', 'ʿAmmar ibn Yasir'),
                        t('Son of Yasir and Sumayya, the first martyrs of Islam, he was tortured with them in Mecca. He carried two bricks at a time building the mosque (Bukhari 447), and the Companions called him the one “whom Allah protected from Satan on the tongue of His Prophet” (Bukhari 3742). He was killed at Siffin past ninety, as the Prophet ﷺ had said (Muslim 2916).',
                            'ابن ياسر وسمية أول شهيدين في الإسلام، عُذّب معهما في مكة. كان يحمل لبنتين لبنتين في بناء المسجد (البخاري ٤٤٧)، وقال عنه الصحابة: «الَّذِي أَجَارَهُ اللَّهُ مِنَ الشَّيْطَانِ عَلَى لِسَانِ نَبِيِّهِ» (البخاري ٣٧٤٢). قُتل يوم صفين وقد جاوز التسعين كما أخبر النبي ﷺ (مسلم ٢٩١٦).',
                            'Fils de Yasir et Soumayya, les premiers martyrs de l’islam, il fut torturé avec eux à La Mecque. Il portait deux briques à la fois pour bâtir la mosquée (Boukhari 447), et les Compagnons l’appelaient celui « qu’Allah a protégé de Satan par la parole de Son Prophète » (Boukhari 3742). Il fut tué à Siffin, à plus de quatre-vingt-dix ans, comme le Prophète ﷺ l’avait dit (Mouslim 2916).')),
                    C('lock', t('Hudhayfa ibn al-Yaman', 'حذيفة بن اليمان', 'Houdhayfa ibn al-Yaman'),
                        t('“The keeper of the Prophet’s secret, which no one else knows” (Bukhari 3742): the Prophet ﷺ told him the names of the hypocrites. He asked about evil while others asked about good, so as not to fall into it.',
                            '«صَاحِبُ سِرِّ النَّبِيِّ ﷺ الَّذِي لَا يَعْلَمُهُ أَحَدٌ غَيْرُهُ» (البخاري ٣٧٤٢)، أسرّ إليه النبي ﷺ أسماء المنافقين، وكان يسأل عن الشر مخافة أن يدركه والناس يسألون عن الخير.',
                            '« Le confident du Prophète ﷺ, dont nul autre ne connaît le secret » (Boukhari 3742) : le Prophète ﷺ lui confia les noms des hypocrites. Il interrogeait sur le mal quand d’autres interrogeaient sur le bien, pour ne pas y tomber.')),
                    C('flight', t('Jaʿfar ibn Abi Talib', 'جعفر بن أبي طالب', 'Djaʿfar ibn Abi Talib'),
                        t('He spoke for the Muslims before the Negus in Abyssinia. “You resemble me in appearance and in character” (Bukhari 2699). He lost both arms holding the banner at Muʾta, and Ibn ʿUmar greeted his son as “son of the one with two wings” (Bukhari 3709).',
                            'تكلّم عن المسلمين بين يدي النجاشي في الحبشة. «أَشْبَهْتَ خَلْقِي وَخُلُقِي» (البخاري ٢٦٩٩). قُطعت يداه وهو يحمل الراية يوم مؤتة، وكان ابن عمر يسلّم على ابنه: «السَّلَامُ عَلَيْكَ يَا ابْنَ ذِي الْجَنَاحَيْنِ» (البخاري ٣٧٠٩).',
                            'Il parla au nom des musulmans devant le Négus en Abyssinie. « Tu me ressembles physiquement et moralement » (Boukhari 2699). Il perdit les deux bras en tenant l’étendard à Mouʾta, et Ibn ʿOumar saluait son fils : « fils de celui aux deux ailes » (Boukhari 3709).')),
                    C('diversity_1', t('Zayd ibn Haritha and Usama', 'زيد بن حارثة وأسامة', 'Zayd ibn Haritha et Oussama'),
                        t('Zayd chose the Prophet ﷺ over his own father, and is the only Companion named in the Quran (33:37). His son Usama led an army while still young; to those who objected the Prophet ﷺ said: “He is among the dearest of people to me” (Bukhari 3730).',
                            'آثر زيدٌ النبيَّ ﷺ على أبيه، وهو الصحابي الوحيد المذكور باسمه في القرآن (الأحزاب ٣٧). وأمّر النبي ﷺ ابنه أسامة على جيش وهو شاب، وقال لمن طعن في إمارته: «وَإِنَّ هَذَا لَمِنْ أَحَبِّ النَّاسِ إِلَيَّ» (البخاري ٣٧٣٠).',
                            'Zayd préféra le Prophète ﷺ à son propre père, et il est le seul Compagnon nommé dans le Coran (33:37). Son fils Oussama commanda une armée encore jeune ; à ceux qui le contestaient, le Prophète ﷺ dit : « Il est parmi les plus chers des gens pour moi » (Boukhari 3730).')),
                    C('backpack', t('Asmaʾ bint Abi Bakr', 'أسماء بنت أبي بكر', 'Asmaʾ bint Abi Bakr'),
                        t('During the Hijra she carried food to the cave, and tore her belt in two to tie the provisions: from then on she was “the one with the two belts” (Bukhari 2979). She lived to a hundred, firm to the end.',
                            'كانت تحمل الطعام إلى الغار في الهجرة، وشقّت نطاقها نصفين تربط به السفرة، فسُمّيت «ذَاتَ النِّطَاقَيْنِ» (البخاري ٢٩٧٩)، وعاشت مئة سنة ثابتة إلى آخرها.',
                            'Pendant l’Hégire, elle portait la nourriture à la grotte et déchira sa ceinture en deux pour attacher les provisions : on l’appela « celle aux deux ceintures » (Boukhari 2979). Elle vécut cent ans, ferme jusqu’au bout.'))
                ] }
            ]
        },
        {
            id: 'love', icon: 'volunteer_activism', title: t('Loving them', 'محبتهم', 'Les aimer'),
            blocks: [
                { verse: [9, 100, 100] },
                H('“Do not revile my Companions: if one of you spent gold like Uhud, it would not reach a handful of theirs, nor half of it.”',
                    '«لَا تَسُبُّوا أَصْحَابِي، فَلَوْ أَنَّ أَحَدَكُمْ أَنْفَقَ مِثْلَ أُحُدٍ ذَهَبًا مَا بَلَغَ مُدَّ أَحَدِهِمْ وَلَا نَصِيفَهُ».',
                    '« N’insultez pas mes Compagnons : si l’un de vous dépensait l’équivalent d’Ouhoud en or, il n’atteindrait pas une poignée de l’un d’eux, ni sa moitié. »',
                    t('Bukhari 3673 (Abu Saʿid al-Khudri)', 'البخاري ٣٦٧٣ (أبو سعيد الخدري)', 'Boukhari 3673 (Abou Saʿid al-Khoudri)')),
                { list: [
                    t('Say “may Allah be pleased with him / her” (raḍiya Allahu ʿanhu, ʿanha) after their names.', 'قل بعد أسمائهم: رضي الله عنه، رضي الله عنها.', 'Dites « qu’Allah l’agrée » (raḍiya Allahu ʿanhou, ʿanha) après leurs noms.'),
                    t('Read their lives: each one answers a question you live today — wealth, fear, family, leadership.', 'اقرأ سيرهم: كلٌّ منهم يجيب عن سؤال تعيشه اليوم: المال، الخوف، الأسرة، القيادة.', 'Lisez leurs vies : chacune répond à une question que vous vivez aujourd’hui — l’argent, la peur, la famille, la responsabilité.'),
                    t('Hold your tongue about what happened between them, and remember that all of them are promised good (57:10).', 'كُفّ لسانك عما شجر بينهم، واذكر أن الله وعدهم جميعًا الحسنى (الحديد ١٠).', 'Retenez votre langue sur ce qui s’est passé entre eux, et rappelez-vous qu’à tous Allah a promis le meilleur (57:10).'),
                    t('Name your children after them, and tell them their stories at night.', 'سمِّ أبناءك بأسمائهم، واحكِ لهم قصصهم قبل النوم.', 'Donnez leurs noms à vos enfants, et racontez-leur leurs histoires le soir.')
                ] },
                { check: { id: 'sahaba.read', items: [
                    { text: t('I read the life of one of the ten', 'قرأت سيرة واحد من العشرة', 'J’ai lu la vie de l’un des dix'), tag: 'sunnah' },
                    { text: t('I told a story of a Companion at home', 'حكيت قصة صحابي في البيت', 'J’ai raconté l’histoire d’un Compagnon à la maison'), tag: 'sunnah' },
                    { text: t('I followed one of them in a deed this week', 'اقتديت بأحدهم في عمل هذا الأسبوع', 'J’ai imité l’un d’eux dans un acte cette semaine'), tag: 'sunnah' }
                ] } },
                { links: [
                    { href: '/suwar-min-hayat-as-sahaba/', icon: 'diversity_3', label: t('Lives of the Companions: 108 stories', 'صور من حياة الصحابة: ١٠٨ قصص', 'Vies des Compagnons : 108 récits') },
                    { href: '/as-sira-an-nabawiyya/', icon: 'history', label: t('The Seerah', 'السيرة النبوية', 'La Sira') },
                    { href: '/shakhsiyyat-min-al-quran-was-sunna/', icon: 'person_book', label: t('People of the Quran and Sunnah', 'شخصيات من القرآن والسنة', 'Figures du Coran et de la Sunna') }
                ] }
            ]
        }
    ]
};

// The full story of a Companion in /suwar-min-hayat-as-sahaba/, at the foot of their card. The key is the card's Arabic
// title, the value the story names exactly as in api/suwar/stories.json (ʿAmmar's is his family's).
const STORIES = {
    'عثمان بن عفان': ['عثمان بن عفان'], 'طلحة بن عبيد الله': ['طلحة بن عبيد الله التيمي'], 'الزبير بن العوام': ['الزبير بن العوام'],
    'عبد الرحمن بن عوف': ['عبد الرحمن بن عوف'], 'سعد بن أبي وقاص': ['سعد بن أبي وقاص'], 'سعيد بن زيد': ['سعيد بن زيد'],
    'أبو عبيدة بن الجراح': ['أبو عبيدة بن الجراح'], 'حمزة بن عبد المطلب': ['حمزة بن عبد المطلب'],
    'العباس بن عبد المطلب': ['العباس بن عبد المطلب'], 'عبد الله بن مسعود': ['عبد الله بن مسعود'], 'أبي بن كعب': ['أبي بن كعب الأنصاري'],
    'معاذ بن جبل': ['معاذ بن جبل'], 'عبد الله بن عباس': ['عبد الله بن عباس'], 'أبو هريرة': ['أبو هريرة الدوسي'],
    'زيد بن ثابت': ['زيد بن ثابت الأنصاري'], 'عبد الله بن عمر': ['عبد الله بن عمر بن الخطاب'], 'أنس بن مالك': ['أنس بن مالك الأنصاري'],
    'بلال بن رباح': ['بلال بن رباح'], 'مصعب بن عمير': ['مصعب بن عمير'], 'سعد بن معاذ': ['سعد بن معاذ'],
    'خالد بن الوليد': ['خالد بن الوليد'], 'سلمان الفارسي': ['سلمان الفارسي'], 'أبو ذر الغفاري': ['أبو ذر الغفاري'],
    'عمار بن ياسر': ['آل ياسر'], 'حذيفة بن اليمان': ['حذيفة بن اليمان'], 'جعفر بن أبي طالب': ['جعفر بن أبي طالب'],
    'زيد بن حارثة وأسامة': ['زيد بن حارثة', 'أسامة بن زيد']
};
const story = name => '/suwar-min-hayat-as-sahaba/?t=' + encodeURIComponent(name);
for (const section of DOC.sections) {
    for (const card of section.blocks.flatMap(b => b.cards || [])) {
        const names = STORIES[card.title.ar];
        if (!names) continue;
        card.go = names.length === 1
            ? [{ href: story(names[0]), label: t('The full story', 'القصة كاملة', 'L’histoire complète') }]
            : names.map((n, k) => ({ href: story(n), label: [t('Zayd’s story', 'قصة زيد', 'L’histoire de Zayd'), t('Usama’s story', 'قصة أسامة', 'L’histoire d’Oussama')][k] }));
    }
}

makeGuideApp('sahaba', DOC, { ar: 'الصحابة وآل البيت', en: 'The Companions and the household', fr: 'Les Compagnons et la famille du Prophète' }, { saveProgress });
