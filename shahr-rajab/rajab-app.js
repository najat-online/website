import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Rajab: a sacred month, a daily and a weekly programme of legislated deeds, the road to Ramadan,
// and what is not established about Rajab. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const V = (...r) => ({ verse: r });

// «ذكر شهر رجب المضاعف», from Dr. Ahmad Zaydan's table (shared with his consent): each phrase followed by the same
// nine endings. Only «سبحان الله» and «الحمد لله» with these words are reported (Abu Umama; Muslim 2726 for the last).
const ENDINGS = ['عَدَدَ مَا خَلَقَ', 'مِلْءَ مَا خَلَقَ', 'عَدَدَ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ', 'مِلْءَ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ',
    'عَدَدَ مَا أَحْصَى كِتَابُهُ', 'مِلْءَ مَا أَحْصَى كِتَابُهُ', 'عَدَدَ كُلِّ شَيْءٍ', 'مِلْءَ كُلِّ شَيْءٍ', 'عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ'];
const lines = phrase => ENDINGS.map(e => { const x = `${phrase} ${e}`; return t(x, x, x); });
const IKHLAS = 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ';
const DHIKR = [
    { label: t('Tasbih', 'التسبيح', 'Tasbih'), phrase: 'سُبْحَانَ اللَّهِ', reported: true },
    { label: t('Praise', 'الحمد', 'Louange'), phrase: 'الْحَمْدُ لِلَّهِ', reported: true },
    { label: t('Tahlil', 'التهليل', 'Tahlil'), phrase: 'لَا إِلَٰهَ إِلَّا اللَّهُ' },
    { label: t('Takbir', 'التكبير', 'Takbir'), phrase: 'اللَّهُ أَكْبَرُ' },
    { label: t('Istighfar', 'الاستغفار', 'Istighfar'), phrase: 'أَسْتَغْفِرُ اللَّهَ' },
    { label: t('Hawqala', 'الحوقلة', 'Hawqala'), phrase: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ' },
    { label: t('Blessings ﷺ', 'الصلاة على النبي ﷺ', 'Prière sur le Prophète ﷺ'), phrase: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ' }
];
const REPORTED = t('This wording is reported from the Prophet ﷺ (above).', 'هذا اللفظ وارد عن النبي ﷺ (أعلاه).', 'Cette formule est rapportée du Prophète ﷺ (ci-dessus).');
const GENERAL = t('The same endings after this phrase: good remembrance in general words, not a wording reported from the Prophet ﷺ.', 'الصيغ نفسها بعد هذا الذكر: ذكر حسن بألفاظ عامة، وليس لفظًا واردًا عن النبي ﷺ.', 'Les mêmes fins après cette formule : un bon rappel en termes généraux, non une formule rapportée du Prophète ﷺ.');

// «أدعية شهر رجب» of the same table. None is a wording from the Prophet ﷺ: they are asked as any good duʿa is.
const DUAS = [
    { title: t('For provision', 'دعاء الرزق', 'Pour la subsistance'),
        ar: 'اللَّهُمَّ ارْزُقْنِي مِنْ فَضْلِكَ الْوَاسِعِ، الْحَلَالِ الطَّيِّبِ، رِزْقًا وَاسِعًا حَلَالًا طَيِّبًا، بَلَاغًا لِلدُّنْيَا وَالْآخِرَةِ، صَبًّا صَبًّا هَنِيئًا مَرِيئًا، مِنْ غَيْرِ كَدٍّ، وَلَا مَنٍّ مِنْ أَحَدٍ مِنْ خَلْقِكَ، إِلَّا سَعَةً مِنْ فَضْلِكَ الْوَاسِعِ، فَإِنَّكَ قُلْتَ: ﴿وَاسْأَلُوا اللَّهَ مِن فَضْلِهِ﴾، فَمِنْ فَضْلِكَ أَسْأَلُ، وَمِنْ عَطِيَّتِكَ أَسْأَلُ، وَمِنْ يَدِكَ الْمَلْأَى أَسْأَلُ',
        tr: t('O Allah, provide for me from Your vast bounty, lawful and good: a wide, lawful and good provision, enough for this world and the next, poured out plentifully, wholesome and pleasant, without toil and without favour owed to any of Your creation, only the breadth of Your vast bounty; for You said: “Ask Allah of His bounty” (4:32). Of Your bounty I ask, of Your gift I ask, and from Your full hand I ask.',
            '', 'Ô Allah, accorde-moi de Ta vaste grâce, licite et bonne : une subsistance large, licite et bonne, suffisante pour ce monde et l’autre, versée en abondance, saine et agréable, sans peine et sans faveur due à quiconque de Ta création, seulement l’ampleur de Ta vaste grâce ; car Tu as dit : « Demandez à Allah de Sa grâce » (4:32). C’est de Ta grâce que je demande, de Ton don que je demande, et de Ta main pleine que je demande.') },
    { title: t('For worries', 'دعاء تفريج الهموم', 'Contre les soucis'),
        ar: 'يَا فَارِجَ الْهَمِّ، يَا كَاشِفَ الْغَمِّ، يَا رَحْمَٰنَ الدُّنْيَا وَالْآخِرَةِ وَرَحِيمَهُمَا، فَرِّجْ هَمِّي، وَاكْشِفْ غَمِّي، يَا اللَّهُ الْوَاحِدُ الْأَحَدُ الصَّمَدُ، الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ، اعْصِمْنِي وَطَهِّرْنِي، وَأَذْهِبْ بَلِيَّتِي',
        tr: t('O Reliever of worry, O Remover of distress, O Most Merciful and Most Compassionate of this world and the next: relieve my worry and remove my distress. O Allah, the One, the Unique, the Self-Sufficient, who neither begets nor was begotten, and to whom none is equal: protect me, purify me, and take my affliction away.',
            '', 'Ô Toi qui soulages le souci, ô Toi qui dissipes l’angoisse, ô Tout Miséricordieux et Très Miséricordieux de ce monde et de l’autre : soulage mon souci et dissipe mon angoisse. Ô Allah, l’Unique, le Seul, l’Absolu, qui n’a pas engendré et n’a pas été engendré, et à qui nul n’est égal : préserve-moi, purifie-moi, et ôte mon épreuve.') },
    { title: t('For one’s needs', 'دعاء لقضاء الحوائج', 'Pour ses besoins'),
        ar: 'يَا أَوَّلَ الْأَوَّلِينَ، وَيَا آخِرَ الْآخِرِينَ، وَيَا ذَا الْقُوَّةِ الْمَتِينَ، وَيَا أَرْحَمَ الرَّاحِمِينَ، أَغْنِنَا وَاقْضِ حَاجَتَنَا',
        tr: t('O First of the first, O Last of the last, O Possessor of firm strength, O Most Merciful of the merciful: make us free of need and fulfil our need.',
            '', 'Ô Premier des premiers, ô Dernier des derniers, ô Détenteur de la force inébranlable, ô le plus Miséricordieux des miséricordieux : enrichis-nous et accomplis notre besoin.') },
    { title: t('For acceptance and success', 'دعاء للقبول والتوفيق', 'Pour l’acceptation et la réussite'),
        ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ أَنْ تُيَسِّرَ لِي أُمُورِي، وَتَكْتُبَ لِيَ الْقَبُولَ وَالتَّوْفِيقَ فِي كُلِّ أَمْرٍ، وَتَرْزُقَنِي الْيُسْرَ بَعْدَ الْعُسْرِ',
        tr: t('O Allah, I ask You to make my affairs easy, to write acceptance and success for me in every matter, and to grant me ease after hardship.',
            '', 'Ô Allah, je Te demande de me faciliter mes affaires, de m’inscrire l’acceptation et la réussite en toute chose, et de m’accorder la facilité après la difficulté.') },
    { title: t('For the forgiveness of sins', 'دعاء لمغفرة الذنوب', 'Pour le pardon des péchés'),
        ar: 'اللَّهُمَّ اغْفِرْ لِي مَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، فَإِنْ عُدْتُ فَعُدْ لِي بِالْمَغْفِرَةِ، اللَّهُمَّ اغْفِرْ لِي مَا وَأَيْتُ مِنْ نَفْسِي وَلَمْ تَجِدْ لَهُ وَفَاءً عِنْدِي، اللَّهُمَّ اغْفِرْ لِي مَا تَقَرَّبْتُ بِهِ إِلَيْكَ ثُمَّ خَالَفَهُ قَلْبِي، اللَّهُمَّ اغْفِرْ لِي رَمَزَاتِ الْأَلْحَاظِ، وَسَقَطَاتِ الْأَلْفَاظِ، وَسَهَوَاتِ الْجَنَانِ، وَهَفَوَاتِ اللِّسَانِ',
        tr: t('O Allah, forgive me what You know of me better than I do, and if I return to it, return to me with forgiveness. O Allah, forgive me the promises I made to myself and did not keep. O Allah, forgive me what I did to draw near to You while my heart went against it. O Allah, forgive me the hints of the eyes, the slips of words, the lapses of the heart and the faults of the tongue.',
            '', 'Ô Allah, pardonne-moi ce que Tu connais de moi mieux que moi, et si j’y reviens, reviens vers moi par le pardon. Ô Allah, pardonne-moi les promesses faites à moi-même que je n’ai pas tenues. Ô Allah, pardonne-moi ce par quoi je me suis rapproché de Toi alors que mon cœur s’y opposait. Ô Allah, pardonne-moi les clins d’œil, les écarts de langage, les distractions du cœur et les fautes de la langue.') },
    { title: t('For worries (another)', 'دعاء تفريج الهموم (آخر)', 'Contre les soucis (autre)'),
        ar: 'اللَّهُمَّ بِكَ أُسَاوِرُ، وَبِكَ أُحَاوِلُ، وَبِكَ أَصُولُ، وَبِكَ أَنْتَصِرُ، وَبِكَ أَمُوتُ، وَبِكَ أَحْيَا، أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، اللَّهُمَّ إِنَّكَ خَلَقْتَنِي وَرَزَقْتَنِي وَسَرَرْتَنِي وَسَتَرْتَنِي، وَبَيْنَ الْعِبَادِ بِلُطْفِكَ خَوَّلْتَنِي، إِذَا هَوَيْتُ رَدَدْتَنِي، وَإِذَا عَثَرْتُ أَقَلْتَنِي، وَإِذَا مَرِضْتُ شَفَيْتَنِي، وَإِذَا دَعَوْتُكَ أَجَبْتَنِي، سَيِّدِي ارْضَ عَنِّي فَقَدْ أَرْضَيْتَنِي، وَصَلَّى اللَّهُ عَلَى مُحَمَّدٍ وَآلِهِ الطَّاهِرِينَ',
        tr: t('O Allah, by You I contend, by You I strive, by You I attack, by You I triumph, by You I die and by You I live. I have surrendered myself to You and entrusted my affair to You, and there is no might nor power except with Allah, the Most High, the Tremendous. O Allah, You created me, provided for me, gladdened me and covered me, and by Your kindness gave me among Your servants; when I fell You brought me back, when I stumbled You raised me, when I fell ill You cured me, and when I called You answered me. My Master, be pleased with me, for You have pleased me; and may Allah bless Muhammad and his pure family.',
            '', 'Ô Allah, par Toi je lutte, par Toi je m’efforce, par Toi j’assaille, par Toi je triomphe, par Toi je meurs et par Toi je vis. Je me suis remis à Toi et je T’ai confié mon affaire, et il n’y a de force ni de puissance qu’en Allah, le Très-Haut, l’Immense. Ô Allah, Tu m’as créé, nourri, réjoui et couvert, et par Ta bonté Tu m’as accordé parmi Tes serviteurs ; quand je tombais Tu me relevais, quand je trébuchais Tu me redressais, quand j’étais malade Tu me guérissais, et quand je T’invoquais Tu m’exauçais. Mon Maître, agrée-moi, car Tu m’as comblé ; et qu’Allah prie sur Mouhammad et sa famille pure.') }
];

// The daily list starts empty each day: its id carries the date.
const d = new Date();
const TODAY = `rajab.day.${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

const DOC = {
    lead: t('Rajab is one of the four sacred months, and the door to Shaʿban and Ramadan. No deed is singled out for it by an authentic text; what it asks is that you keep away from wrong and grow in what is legislated every day, so that you reach Ramadan ready.',
        'رجب أحد الأشهر الأربعة الحُرُم، وبابُ شعبان ورمضان. لم يصحّ فيه تخصيص عبادة بعينها، وإنما المطلوب فيه اجتناب الظلم، والإكثار من العبادات المشروعة كل يوم، حتى تبلغ رمضان مستعدًّا.',
        'Rajab est l’un des quatre mois sacrés, et la porte de Chaʿban et du Ramadan. Aucun acte ne lui est réservé par un texte authentique ; ce qu’il demande, c’est d’éviter le tort et de croître dans ce qui est légiféré chaque jour, pour arriver au Ramadan prêt.'),
    sections: [
        {
            id: 'sacred', icon: 'shield_moon', title: t('A sacred month', 'شهر حرام', 'Un mois sacré'),
            blocks: [
                V(9, 36),
                H('“The year is twelve months, four of them sacred: three in a row, Dhu al-Qaʿda, Dhu al-Hijja and Muharram, and Rajab of Mudar, which is between Jumada and Shaʿban.”',
                    '«السَّنَةُ اثْنَا عَشَرَ شَهْرًا، مِنْهَا أَرْبَعَةٌ حُرُمٌ، ثَلَاثٌ مُتَوَالِيَاتٌ: ذُو الْقَعْدَةِ وَذُو الْحِجَّةِ وَالْمُحَرَّمُ، وَرَجَبُ مُضَرَ الَّذِي بَيْنَ جُمَادَى وَشَعْبَانَ».',
                    '« L’année compte douze mois, dont quatre sacrés : trois à la suite, Dhou al-Qaʿda, Dhou al-Hijja et Mouharram, et Rajab de Moudar, qui est entre Joumada et Chaʿban. »',
                    t('Bukhari 4662 (Abu Bakra)', 'البخاري ٤٦٦٢ (أبو بكرة)', 'Boukhari 4662 (Abou Bakra)')),
                { p: t('“Do not wrong yourselves in them”: Ibn ʿAbbas said Allah made the sin in them greater, and the good deed and its reward greater; Qatada said wrongdoing in the sacred months is a greater sin than in others, though wrong is grave at any time (al-Tabari; Ibn Kathir on 9:36).',
                    '﴿فَلَا تَظْلِمُوا فِيهِنَّ أَنفُسَكُمْ﴾: قال ابن عباس: جعل الله الذنب فيهن أعظم، والعمل الصالح والأجر أعظم. وقال قتادة: إن الظلم في الأشهر الحرم أعظم خطيئة ووزرًا من الظلم فيما سواها، وإن كان الظلم على كل حال عظيمًا (الطبري؛ وابن كثير في تفسير التوبة ٣٦).',
                    '« Ne vous faites pas de tort durant ces mois » : Ibn ʿAbbas a dit qu’Allah y a rendu la faute plus grave, et la bonne action et sa récompense plus grandes ; Qatada a dit que le tort y est un péché plus lourd qu’en d’autres mois, même si le tort est grave en tout temps (at-Tabari ; Ibn Kathir sur 9:36).') },
                { list: [
                    t('Wronging yourself: every sin, and first of all leaving an obligation.', 'ظلم النفس: كل معصية، وأولها ترك الفرائض.', 'Se faire du tort : tout péché, et d’abord délaisser une obligation.'),
                    t('Wronging others: their rights, their honour, their money, backbiting.', 'ظلم الغير: في حقوقهم وأعراضهم وأموالهم، والغيبة.', 'Faire du tort aux autres : leurs droits, leur honneur, leurs biens, la médisance.'),
                    t('So begin Rajab with repentance: leave the sin, regret it, resolve not to return, and give back what you owe to people.', 'فابدأ رجب بالتوبة: اترك الذنب، واندم عليه، واعزم ألا تعود، وردّ الحقوق إلى أهلها.', 'Commence donc Rajab par le repentir : quitte le péché, regrette-le, résous de ne pas y revenir, et rends aux gens ce que tu leur dois.')
                ] }
            ]
        },
        {
            id: 'day', icon: 'checklist', title: t('Every day of Rajab', 'كل يوم في رجب', 'Chaque jour de Rajab'),
            blocks: [
                { p: t('A small programme, the same every day; the list starts empty each morning. Better a little kept up than much left after three days.',
                    'برنامج صغير يتكرر كل يوم، وتبدأ القائمة فارغة كل صباح. قليل دائم خير من كثير منقطع بعد ثلاثة أيام.',
                    'Un petit programme, le même chaque jour ; la liste repart vide chaque matin. Mieux vaut un peu de constant que beaucoup abandonné après trois jours.') },
                { check: { id: TODAY, items: [
                    { text: t('The five prayers, each on time', 'الصلوات الخمس، كل صلاة في وقتها', 'Les cinq prières, chacune à l’heure'), note: t('“The prayer on time” is the deed Allah loves most: Bukhari 527', '«الصَّلَاةُ عَلَى وَقْتِهَا» أحب الأعمال إلى الله: البخاري ٥٢٧', '« La prière à son heure » est l’acte qu’Allah aime le plus : Boukhari 527'), tag: 'rite' },
                    { text: t('The Sunnah prayers with them', 'السنن الرواتب معها', 'Les prières surérogatoires qui les accompagnent'), note: t('Twelve rakʿas a day, a house in Paradise: Muslim 728', 'اثنتا عشرة ركعة في اليوم بيت في الجنة: مسلم ٧٢٨', 'Douze rakʿas par jour, une maison au Paradis : Mouslim 728'), tag: 'sunnah' },
                    { text: t('A portion of Quran', 'وِرد من القرآن', 'Une portion de Coran'), note: t('“Read the Quran: it will come on the Day of Resurrection as an intercessor for its companions”: Muslim 804', '«اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ»: مسلم ٨٠٤', '« Lisez le Coran : il viendra au Jour de la Résurrection intercéder pour ses compagnons » : Mouslim 804') },
                    { text: t('The morning and evening adhkar', 'أذكار الصباح والمساء', 'Les invocations du matin et du soir') },
                    { text: t('Seek forgiveness, at least a hundred times', 'الاستغفار، مئة مرة على الأقل', 'Demander pardon, au moins cent fois'), note: t('“By Allah, I seek Allah’s forgiveness and turn to Him more than seventy times a day”: Bukhari 6307', '«وَاللَّهِ إِنِّي لَأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً»: البخاري ٦٣٠٧', '« Par Allah, je demande pardon à Allah et me repens à Lui plus de soixante-dix fois par jour » : Boukhari 6307') },
                    { text: t('A charity, even a small one', 'صدقة ولو قليلة', 'Une aumône, même petite'), note: t('“Charity never decreased wealth”: Muslim 2588', '«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ»: مسلم ٢٥٨٨', '« L’aumône n’a jamais diminué un bien » : Mouslim 2588') },
                    { text: t('Two rakʿas at night, or the Witr', 'ركعتان من الليل، أو الوتر', 'Deux rakʿas la nuit, ou le Witr'), note: t('“The best prayer after the obligatory is the night prayer”: Muslim 1163', '«أَفْضَلُ الصَّلَاةِ بَعْدَ الْفَرِيضَةِ صَلَاةُ اللَّيْلِ»: مسلم ١١٦٣', '« La meilleure prière après l’obligatoire est la prière de nuit » : Mouslim 1163'), tag: 'sunnah' },
                    { text: t('Leave one sin today', 'اترك اليوم ذنبًا واحدًا', 'Quitte un péché aujourd’hui'), note: t('“Do not wrong yourselves in them” (9:36)', '﴿فَلَا تَظْلِمُوا فِيهِنَّ أَنفُسَكُمْ﴾ (التوبة ٣٦)', '« Ne vous faites pas de tort durant ces mois » (9:36)'), tag: 'practical' }
                ] } },
                { links: [
                    { href: '/adhkar-as-sabah-wal-masa/', icon: 'contrast', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Invocations du matin et du soir') },
                    { href: '/mukhattat-al-khatma/', icon: 'event_available', label: t('Plan a khatma', 'خطّط للختمة', 'Planifier une khatma') },
                    { href: '/as-sunan-ar-rawatib/', icon: 'repeat_on', label: t('The Sunnah prayers', 'السنن الرواتب', 'Les prières surérogatoires') },
                    { href: '/qiyam-al-layl/', icon: 'mode_night', label: t('The night prayer', 'قيام الليل', 'La prière de nuit') },
                    { href: '/as-sadaqa/', icon: 'paid', label: t('Charity', 'الصدقة', 'L’aumône') },
                    { href: '/mutabaat-al-ibadat/', icon: 'task_alt', label: t('Track your worship', 'متابعة العبادات', 'Suivre ses adorations') }
                ] }
            ]
        },
        {
            id: 'week', icon: 'date_range', title: t('Every week, and every month', 'كل أسبوع وكل شهر', 'Chaque semaine, et chaque mois'),
            blocks: [
                H('“Deeds are presented on Monday and Thursday, and I love that my deeds be presented while I am fasting.”',
                    '«تُعْرَضُ الْأَعْمَالُ يَوْمَ الِاثْنَيْنِ وَالْخَمِيسِ، فَأُحِبُّ أَنْ يُعْرَضَ عَمَلِي وَأَنَا صَائِمٌ».',
                    '« Les actes sont présentés le lundi et le jeudi, et j’aime que mes actes soient présentés alors que je jeûne. »',
                    t('al-Tirmidhi 747 (Abu Hurayra)', 'الترمذي ٧٤٧ (أبو هريرة)', 'at-Tirmidhi 747 (Abou Hourayra)')),
                H('“If you fast three days of the month, fast the thirteenth, the fourteenth and the fifteenth.”',
                    '«إِذَا صُمْتَ مِنَ الشَّهْرِ ثَلَاثَةَ أَيَّامٍ فَصُمْ ثَلَاثَ عَشْرَةَ وَأَرْبَعَ عَشْرَةَ وَخَمْسَ عَشْرَةَ».',
                    '« Si tu jeûnes trois jours du mois, jeûne le treizième, le quatorzième et le quinzième. »',
                    t('al-Tirmidhi 761 (Abu Dharr); three days a month are like fasting a lifetime: Bukhari 1979', 'الترمذي ٧٦١ (أبو ذر)؛ وصيام ثلاثة أيام من كل شهر كصيام الدهر: البخاري ١٩٧٩', 'at-Tirmidhi 761 (Abou Dharr) ; trois jours par mois valent le jeûne de toute une vie : Boukhari 1979')),
                { list: [
                    t('Fast Monday and Thursday when you can: the habit you build now carries you through Shaʿban and into Ramadan.', 'صم الاثنين والخميس ما استطعت: العادة التي تبنيها الآن تحملك في شعبان إلى رمضان.', 'Jeûne le lundi et le jeudi quand tu le peux : l’habitude prise maintenant te porte à travers Chaʿban jusqu’au Ramadan.'),
                    t('Fast the white days, 13, 14 and 15 of Rajab, as in any month.', 'صم الأيام البيض: ١٣ و١٤ و١٥ من رجب، كسائر الشهور.', 'Jeûne les jours blancs, 13, 14 et 15 de Rajab, comme en tout mois.'),
                    t('Fasting in Rajab is like fasting in any other month: allowed and rewarded, with no day of it singled out.', 'والصيام في رجب كالصيام في غيره: مشروع مأجور، دون تخصيص يوم منه.', 'Jeûner en Rajab, c’est comme jeûner en tout autre mois : permis et récompensé, sans qu’aucun jour n’y soit réservé.')
                ] },
                { links: [
                    { href: '/siyam-at-tatawwu/', icon: 'no_meals', label: t('The fasting days of the year', 'أيام الصيام في العام', 'Les jours de jeûne de l’année') },
                    { href: '/at-taqwim-al-hijri/', icon: 'calendar_month', label: t('The Hijri calendar', 'التقويم الهجري', 'Le calendrier hégirien') }
                ] }
            ]
        },
        {
            id: 'dhikr', icon: 'adjust', title: t('The multiplied dhikr', 'الذكر المضاعف', 'Le rappel multiplié'),
            blocks: [
                { p: t('Short words that weigh more than long hours: what the Prophet ﷺ taught, for Rajab and for every day.', 'كلمات قليلة تعدل ساعات طويلة، كما علّمها النبي ﷺ، في رجب وفي كل يوم.', 'Quelques mots qui pèsent plus que de longues heures : ce que le Prophète ﷺ a enseigné, pour Rajab et pour chaque jour.') },
                { hadith: { text: t('He ﷺ left Juwayriya at dawn in her place of prayer and came back in the forenoon, and she was still there. He said: “After you, I said four phrases three times; if they were weighed against all you have said since this morning, they would outweigh it: Glory be to Allah and praise Him, by the number of His creation, by His own pleasure, by the weight of His Throne and by the ink of His words.”',
                    'خرج ﷺ من عند جويرية بكرةً وهي في مسجدها، ثم رجع بعد أن أضحى وهي جالسة، فقال: «لَقَدْ قُلْتُ بَعْدَكِ أَرْبَعَ كَلِمَاتٍ ثَلَاثَ مَرَّاتٍ، لَوْ وُزِنَتْ بِمَا قُلْتِ مُنْذُ الْيَوْمِ لَوَزَنَتْهُنَّ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ».',
                    'Il ﷺ quitta Jouwayriya à l’aube dans son lieu de prière et revint dans la matinée : elle y était encore. Il dit : « Après toi, j’ai dit quatre paroles trois fois ; si on les pesait contre tout ce que tu as dit depuis ce matin, elles l’emporteraient : Gloire à Allah et louange à Lui, autant que le nombre de Sa création, autant qu’Il l’agrée, du poids de Son Trône et de l’encre de Ses paroles. »'),
                    ref: t('Muslim 2726', 'مسلم ٢٧٢٦', 'Mouslim 2726') } },
                { p: t('He ﷺ taught Abu Umama, who was moving his lips in remembrance, words better than remembering Allah night and day: «سُبْحَانَ اللَّهِ عَدَدَ مَا خَلَقَ، سُبْحَانَ اللَّهِ مِلْءَ مَا خَلَقَ، سُبْحَانَ اللَّهِ عَدَدَ مَا فِي الْأَرْضِ وَالسَّمَاءِ، سُبْحَانَ اللَّهِ مِلْءَ مَا فِي الْأَرْضِ وَالسَّمَاءِ، سُبْحَانَ اللَّهِ عَدَدَ مَا أَحْصَى كِتَابُهُ، سُبْحَانَ اللَّهِ مِلْءَ مَا أَحْصَى كِتَابُهُ، سُبْحَانَ اللَّهِ عَدَدَ كُلِّ شَيْءٍ، سُبْحَانَ اللَّهِ مِلْءَ كُلِّ شَيْءٍ», and «الحمد لله» the same way (Ahmad and al-Nasaʾi in al-Sunan al-Kubra, graded sahih by al-Albani).',
                    'وعلّم ﷺ أبا أمامة، وكان يحرّك شفتيه بالذكر، ما هو أفضل من ذكر الله الليل مع النهار: «سُبْحَانَ اللَّهِ عَدَدَ مَا خَلَقَ، سُبْحَانَ اللَّهِ مِلْءَ مَا خَلَقَ، سُبْحَانَ اللَّهِ عَدَدَ مَا فِي الْأَرْضِ وَالسَّمَاءِ، سُبْحَانَ اللَّهِ مِلْءَ مَا فِي الْأَرْضِ وَالسَّمَاءِ، سُبْحَانَ اللَّهِ عَدَدَ مَا أَحْصَى كِتَابُهُ، سُبْحَانَ اللَّهِ مِلْءَ مَا أَحْصَى كِتَابُهُ، سُبْحَانَ اللَّهِ عَدَدَ كُلِّ شَيْءٍ، سُبْحَانَ اللَّهِ مِلْءَ كُلِّ شَيْءٍ»، و«الحمد لله» مثل ذلك (أحمد والنسائي في السنن الكبرى، وصححه الألباني).',
                    'Il ﷺ enseigna à Abou Oumama, qui remuait les lèvres en rappel, des paroles meilleures que rappeler Allah nuit et jour : «سُبْحَانَ اللَّهِ عَدَدَ مَا خَلَقَ، سُبْحَانَ اللَّهِ مِلْءَ مَا خَلَقَ، سُبْحَانَ اللَّهِ عَدَدَ مَا فِي الْأَرْضِ وَالسَّمَاءِ، سُبْحَانَ اللَّهِ مِلْءَ مَا فِي الْأَرْضِ وَالسَّمَاءِ، سُبْحَانَ اللَّهِ عَدَدَ مَا أَحْصَى كِتَابُهُ، سُبْحَانَ اللَّهِ مِلْءَ مَا أَحْصَى كِتَابُهُ، سُبْحَانَ اللَّهِ عَدَدَ كُلِّ شَيْءٍ، سُبْحَانَ اللَّهِ مِلْءَ كُلِّ شَيْءٍ», et «الحمد لله» de même (Ahmad et an-Nasaʾi dans as-Sunan al-Koubra, jugé authentique par al-Albani).') },
                { p: t('And Surah al-Ikhlas is equal to a third of the Quran (Bukhari 5013, Muslim 811): three times, and it is as if you read it all.', 'وسورة الإخلاص تعدل ثلث القرآن (البخاري ٥٠١٣، مسلم ٨١١): ثلاث مرات كأنك قرأته كله.', 'Et la sourate al-Ikhlas équivaut à un tiers du Coran (Boukhari 5013, Mouslim 811) : trois fois, et c’est comme si tu l’avais lu en entier.') },
                { h: t('The table «ذكر شهر رجب المضاعف»', 'جدول «ذكر شهر رجب المضاعف»', 'Le tableau «ذكر شهر رجب المضاعف»') },
                { p: t('From Dr. Ahmad Zaydan’s «جدول أعمال شهر رجب»: the same endings after each phrase. Choose one, and say it slowly.', 'من «جدول أعمال شهر رجب» للدكتور أحمد زيدان: الصيغ نفسها بعد كل ذكر. اختر واحدًا، وقُله بتدبّر.', 'Tiré du «جدول أعمال شهر رجب» du Dr Ahmad Zaydan : les mêmes fins après chaque formule. Choisis-en une, et dis-la posément.') },
                { modes: { id: 'rajab.dhikr', items: [
                    ...DHIKR.map(x => ({ label: x.label, blocks: [{ list: lines(x.phrase) }, { tip: x.reported ? REPORTED : GENERAL, icon: x.reported ? 'verified' : 'info' }] })),
                    { label: t('al-Ikhlas ×3', 'سورة الإخلاص ×٣', 'al-Ikhlas ×3'), blocks: [{ list: [0, 1, 2].map(() => t(IKHLAS, IKHLAS, IKHLAS)) }, { tip: t('Each time equals a third of the Quran (Bukhari 5013, Muslim 811).', 'كل مرة تعدل ثلث القرآن (البخاري ٥٠١٣، مسلم ٨١١).', 'Chaque fois équivaut à un tiers du Coran (Boukhari 5013, Mouslim 811).'), icon: 'verified' }] }
                ] } },
                { tip: t('Nothing ties these words to Rajab: they are for every day, and Rajab is a good month to begin.', 'لا يخصّ شيء من هذه الأذكار رجب: هي لكل يوم، ورجب شهر حسن للبدء بها.', 'Rien ne lie ces paroles à Rajab : elles sont pour chaque jour, et Rajab est un bon mois pour commencer.') },
                { links: [
                    { href: '/al-misbaha/', icon: 'adjust', label: t('The tasbih counter', 'المسبحة', 'Le chapelet') },
                    { href: '/adhkar-as-sabah-wal-masa/', icon: 'contrast', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Invocations du matin et du soir') }
                ] }
            ]
        },
        {
            id: 'duas', icon: 'volunteer_activism', title: t('Supplications of Rajab', 'أدعية شهر رجب', 'Invocations de Rajab'),
            blocks: [
                { p: t('From Dr. Ahmad Zaydan’s «جدول أعمال شهر رجب». Their wording is not reported from the Prophet ﷺ: they are good duʿas in general words, and you may ask Allah with them, in Rajab or any month.',
                    'من «جدول أعمال شهر رجب» للدكتور أحمد زيدان. ألفاظها ليست واردة عن النبي ﷺ، وإنما هي أدعية حسنة بألفاظ عامة، فادعُ الله بها في رجب وفي غيره.',
                    'Tirées du «جدول أعمال شهر رجب» du Dr Ahmad Zaydan. Leur formulation n’est pas rapportée du Prophète ﷺ : ce sont de bonnes invocations en termes généraux, et tu peux invoquer Allah avec elles, en Rajab ou en tout mois.') },
                { steps: DUAS.map(x => ({ title: x.title, text: { ar: `«${x.ar}»`, en: `«${x.ar}» — ${x.tr.en}`, fr: `«${x.ar}» — ${x.tr.fr}` } })) },
                { tip: t('The duʿas reported from the Prophet ﷺ come first: for provision, «اللهم اكفني بحلالك عن حرامك، وأغنني بفضلك عمن سواك» (al-Tirmidhi 3563); for worries, the duʿa of Yunus (al-Tirmidhi 3505).',
                    'والأدعية الواردة عن النبي ﷺ أولى: للرزق «اللهم اكفني بحلالك عن حرامك، وأغنني بفضلك عمن سواك» (الترمذي ٣٥٦٣)، وللهمّ دعوة ذي النون (الترمذي ٣٥٠٥).',
                    'Les invocations rapportées du Prophète ﷺ passent d’abord : pour la subsistance, «اللهم اكفني بحلالك عن حرامك، وأغنني بفضلك عمن سواك» (at-Tirmidhi 3563) ; contre les soucis, l’invocation de Younous (at-Tirmidhi 3505).') },
                { tip: t('Share it: “Whoever guides to good has the reward of the one who does it” (Muslim 1893). «وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ» (51:55).', 'شاركها: «مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ» (مسلم ١٨٩٣). ﴿وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ﴾ (الذاريات: ٥٥).', 'Partage-la : « Celui qui guide vers un bien a la récompense de celui qui le fait » (Mouslim 1893). «وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ» (51:55).'), icon: 'share' },
                { links: [{ href: '/adiya-hasab-al-hal/', icon: 'volunteer_activism', label: t('Duas for every situation', 'أدعية حسب الحال', 'Invocations selon la situation') }] }
            ]
        },
        {
            id: 'ramadan', icon: 'eco', title: t('Sow now, for Ramadan', 'ازرع الآن لرمضان', 'Sème maintenant, pour le Ramadan'),
            blocks: [
                { p: t('Abu Bakr al-Warraq al-Balkhi said: “Rajab is the month of sowing, Shaʿban the month of watering the crop, and Ramadan the month of harvesting it” (Ibn Rajab, Lataʾif al-Maʿarif).',
                    'قال أبو بكر الورّاق البلخي: «شهر رجب شهر للزرع، وشعبان شهر السقي للزرع، ورمضان شهر حصاد الزرع» (ابن رجب، لطائف المعارف).',
                    'Abou Bakr al-Warraq al-Balkhi a dit : « Rajab est le mois des semailles, Chaʿban celui de l’arrosage, et Ramadan celui de la moisson » (Ibn Rajab, Lataʾif al-Maʿarif).') },
                { steps: [
                    { title: t('Rajab: sow', 'رجب: ازرع', 'Rajab : semer'), text: t('Repent, and begin the daily programme above, small and steady.', 'تُب، وابدأ البرنامج اليومي أعلاه، قليلًا ثابتًا.', 'Repens-toi, et commence le programme quotidien ci-dessus, petit et régulier.') },
                    { title: t('Shaʿban: water', 'شعبان: اسقِ', 'Chaʿban : arroser'), text: t('Fast more of it, as the Prophet ﷺ did: ʿAʾisha never saw him fast more in a month than in Shaʿban (Bukhari 1969). Make up any days of last Ramadan you still owe: ʿAʾisha made hers up in Shaʿban (Bukhari 1950).', 'أكثر من الصيام فيه كما كان النبي ﷺ: قالت عائشة: «وَمَا رَأَيْتُهُ أَكْثَرَ صِيَامًا مِنْهُ فِي شَعْبَانَ» (البخاري ١٩٦٩). واقضِ ما عليك من رمضان الماضي، فقد كانت عائشة تقضي في شعبان (البخاري ١٩٥٠).', 'Jeûne-en davantage, comme le Prophète ﷺ : ʿAïcha ne l’a jamais vu jeûner plus en un mois qu’en Chaʿban (Boukhari 1969). Rattrape les jours du dernier Ramadan que tu dois encore : ʿAïcha rattrapait les siens en Chaʿban (Boukhari 1950).') },
                    { title: t('Ramadan: harvest', 'رمضان: احصد', 'Ramadan : récolter'), text: t('You enter it with prayers on time, a Quran habit, a fasting body and a heart turned to Allah: the harvest is easy for whoever sowed.', 'تدخله وصلاتك في وقتها، ولك عادة مع القرآن، وبدنك معتاد على الصيام، وقلبك مقبل على الله: والحصاد يسير على من زرع.', 'Tu y entres avec les prières à l’heure, une habitude du Coran, un corps habitué au jeûne et un cœur tourné vers Allah : la récolte est facile pour qui a semé.') }
                ] },
                { links: [
                    { href: '/al-add-at-tanazuli-li-ramadan/', icon: 'nightlight', label: t('Countdown to Ramadan', 'العد التنازلي لرمضان', 'Compte à rebours du Ramadan') },
                    { href: '/hasibat-al-fidya/', icon: 'rice_bowl', label: t('Missed fasts and fidya', 'القضاء والفدية', 'Jeûnes manqués et fidya') }
                ] }
            ]
        },
        {
            id: 'not', icon: 'block', title: t('What is not established', 'ما لم يثبت في رجب', 'Ce qui n’est pas établi'),
            blocks: [
                { p: t('Ibn Hajar wrote a book on what is reported about Rajab and concluded: no authentic hadith fit to be a proof has come about the virtue of Rajab, nor fasting it, nor fasting a set day of it, nor praying a particular night of it (Tabyin al-ʿAjab).',
                    'ألّف ابن حجر كتابًا فيما ورد في فضل رجب، وقال: لم يرد في فضل شهر رجب، ولا في صيامه، ولا في صيام شيء منه معيّن، ولا في قيام ليلة مخصوصة فيه، حديث صحيح يصلح للحجة (تبيين العجب).',
                    'Ibn Hajar a écrit un livre sur ce qui est rapporté de Rajab et conclu : aucun hadith authentique pouvant servir de preuve n’est venu sur la vertu de Rajab, ni sur son jeûne, ni sur le jeûne d’un jour fixé, ni sur la prière d’une nuit particulière (Tabyin al-ʿAjab).') },
                { qa: [
                    { q: t('The Raghaʾib prayer, on the first Thursday night of Rajab?', 'صلاة الرغائب في أول ليلة جمعة من رجب؟', 'La prière des Raghaʾib, la première nuit de jeudi de Rajab ?'),
                      a: t('Its hadith is fabricated, and al-Nawawi called this prayer a reprehensible innovation (al-Majmuʿ). Pray at night as on any night.', 'حديثها موضوع، وقال النووي: بدعة منكرة (المجموع). فصلِّ من الليل كسائر الليالي.', 'Son hadith est inventé, et an-Nawawi a qualifié cette prière d’innovation blâmable (al-Majmouʿ). Prie la nuit comme toute autre nuit.') },
                    { q: t('Fasting or praying on 27 Rajab for the Israʾ and Miʿraj?', 'صيام ٢٧ رجب أو قيام ليلته للإسراء والمعراج؟', 'Jeûner ou prier le 27 Rajab pour l’Israʾ et le Miʿraj ?'),
                      a: t('The night journey is certain, but its date is not: the scholars differ on the month and the year. No fast, prayer or celebration was legislated for it.', 'الإسراء والمعراج ثابت، أما تاريخه فلم يثبت، واختلف العلماء في شهره وسنته، ولم يُشرع له صيام ولا قيام ولا احتفال.', 'Le voyage nocturne est certain, mais pas sa date : les savants divergent sur le mois et l’année. Aucun jeûne, aucune prière ni célébration n’a été légiféré pour lui.') },
                    { q: t('“Rajab is the month of Allah, Shaʿban my month and Ramadan the month of my nation”?', '«رجب شهر الله، وشعبان شهري، ورمضان شهر أمتي»؟', '« Rajab est le mois d’Allah, Chaʿban mon mois, et Ramadan le mois de ma communauté » ?'),
                      a: t('Not authentic; neither is a set reward for fasting days of Rajab, nor a river in Paradise named Rajab.', 'لا يصح، وكذلك ما يُذكر من ثواب مخصوص لصيام أيام من رجب، ونهر في الجنة اسمه رجب.', 'Pas authentique ; pas plus qu’une récompense fixée pour des jours de jeûne de Rajab, ni un fleuve du Paradis nommé Rajab.') },
                    { q: t('“O Allah, bless us in Rajab and Shaʿban, and let us reach Ramadan”?', '«اللهم بارك لنا في رجب وشعبان، وبلّغنا رمضان»؟', '« Ô Allah, bénis-nous en Rajab et Chaʿban, et fais-nous atteindre le Ramadan » ?'),
                      a: t('Its chain is weak (Ahmad 2346). You may still ask Allah to let you reach Ramadan, in your own words, without calling it a hadith.', 'إسناده ضعيف (أحمد ٢٣٤٦). ولك أن تسأل الله أن يبلّغك رمضان بكلامك، دون أن تنسبه حديثًا.', 'Sa chaîne est faible (Ahmad 2346). Tu peux tout de même demander à Allah de te faire atteindre le Ramadan, avec tes mots, sans l’appeler hadith.') },
                    { q: t('A sacrifice in Rajab (al-ʿatira), or an ʿumra because it is Rajab?', 'الذبح في رجب (العتيرة)، أو العمرة لأنه رجب؟', 'Un sacrifice en Rajab (al-ʿatira), ou une ʿomra parce que c’est Rajab ?'),
                      a: t('“No faraʿ and no ʿatira” (Bukhari 5473): the Rajab sacrifice of the Jahiliyya is not a sunnah. An ʿumra in Rajab is valid like in any month, with no special virtue: ʿAʾisha said the Prophet ﷺ never made an ʿumra in Rajab (Bukhari 1776).', '«لَا فَرَعَ وَلَا عَتِيرَةَ» (البخاري ٥٤٧٣): فذبيحة رجب التي كانت في الجاهلية ليست سنة. والعمرة في رجب جائزة كسائر الشهور بلا فضل مخصوص، وقالت عائشة: «مَا اعْتَمَرَ فِي رَجَبٍ قَطُّ» (البخاري ١٧٧٦).', '« Ni faraʿ ni ʿatira » (Boukhari 5473) : le sacrifice de Rajab de la Jahiliyya n’est pas une sunna. Une ʿomra en Rajab est valable comme en tout mois, sans vertu particulière : ʿAïcha a dit que le Prophète ﷺ n’a jamais fait de ʿomra en Rajab (Boukhari 1776).') }
                ] },
                { tip: t('Leaving what is not established is not leaving Rajab: the sacred month is honoured by keeping away from wrong and doing more of what is legislated.', 'ترك ما لم يثبت ليس تركًا لرجب: فالشهر الحرام يُعظَّم باجتناب الظلم والإكثار من المشروع.', 'Laisser ce qui n’est pas établi, ce n’est pas délaisser Rajab : le mois sacré s’honore en évitant le tort et en faisant davantage ce qui est légiféré.') }
            ]
        },
        everyMonth(7)
    ]
};

makeGuideApp('rajab', DOC, { ar: '٠٧ · شهر رجب', en: '07 · The month of Rajab', fr: '07 · Le mois de Rajab' }, { saveProgress });
