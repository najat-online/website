import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Dua al-Qunoot: the words al-Hasan learnt from the Prophet ﷺ for the Witr, when it is said, and the
// Maliki practice (Qunoot in Fajr, before the bowing, silently, with «اللهم إنا نستعينك»).
const DOC = {
    lead: t('The supplication the Prophet ﷺ taught his grandson al-Hasan to say in the Witr: its words, their meaning and when to say it.',
        'الدعاء الذي علّمه النبي ﷺ سبطه الحسن ليقوله في الوتر: ألفاظه ومعناه ومتى يقال.',
        'L’invocation que le Prophète ﷺ apprit à son petit-fils al-Hassan pour le Witr : ses mots, leur sens et quand la dire.'),
    sections: [
        {
            id: 'words', icon: 'front_hand', title: t('The words', 'نص الدعاء', 'Les mots'),
            blocks: [
                { hadith: { text: t('“O Allah, guide me among those You have guided, keep me well among those You have kept well, take care of me among those You take care of, bless me in what You have given, and protect me from the evil of what You have decreed. You decree and none decrees over You. Whoever You befriend is never humbled. Blessed are You, our Lord, and Exalted.”',
                    '«اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، إِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ».',
                    '« Ô Allah, guide-moi parmi ceux que Tu as guidés, préserve-moi parmi ceux que Tu as préservés, prends-moi en charge parmi ceux que Tu as pris en charge, bénis-moi dans ce que Tu m’as donné et protège-moi du mal de ce que Tu as décrété. C’est Toi qui décrètes et nul ne décrète contre Toi. Celui que Tu prends pour allié n’est jamais humilié. Béni sois-Tu, notre Seigneur, et exalté. »'),
                    ref: t('Abu Dawud 1425, al-Tirmidhi 464, al-Nasaʾi 1745 (al-Hasan ibn ʿAli)', 'أبو داود ١٤٢٥، الترمذي ٤٦٤، النسائي ١٧٤٥ (الحسن بن علي)', 'Abou Daoud 1425, at-Tirmidhi 464, an-Nasaï 1745 (al-Hassan ibn ʿAli)') } },
                { p: t('Al-Hasan said: “The Messenger of Allah ﷺ taught me words to say in the Witr.” Al-Tirmidhi called it hasan, and said nothing better is known from the Prophet ﷺ on the Qunoot.',
                    'قال الحسن: «علّمني رسول الله ﷺ كلمات أقولهن في الوتر». حسّنه الترمذي وقال: لا نعرف عن النبي ﷺ في القنوت شيئاً أحسن من هذا.',
                    'Al-Hassan dit : « Le Messager d’Allah ﷺ m’a appris des paroles à dire dans le Witr. » At-Tirmidhi le jugea bon et dit qu’on ne connaît rien de meilleur du Prophète ﷺ sur le Qounout.') }
            ]
        },
        {
            id: 'meaning', icon: 'lightbulb', title: t('What you ask for', 'ما تسأله', 'Ce que vous demandez'),
            blocks: [
                { cards: [
                    { icon: 'explore', title: t('Guidance', 'الهداية', 'La guidance'), text: t('To be shown the truth and helped to follow it.', 'أن تُعرَّف الحق وتُعان على اتباعه.', 'Connaître le vrai et être aidé à le suivre.') },
                    { icon: 'healing', title: t('Wellbeing', 'العافية', 'La préservation'), text: t('Safety in your faith, body and family.', 'السلامة في الدين والبدن والأهل.', 'La sécurité dans la foi, le corps et la famille.') },
                    { icon: 'handshake', title: t('His care', 'الولاية', 'Sa protection'), text: t('That Allah takes charge of your affairs.', 'أن يتولى الله أمرك.', 'Qu’Allah prenne en charge vos affaires.') },
                    { icon: 'shield', title: t('Protection', 'الوقاية', 'La protection'), text: t('From the harm in what is decreed, while accepting the decree.', 'من شر المقضيّ مع الرضا بالقضاء.', 'Du mal de ce qui est décrété, en acceptant le décret.') }] }
            ]
        },
        {
            id: 'subuh', icon: 'wb_twilight', title: t('The Qunoot of Fajr', 'قنوت الصبح', 'Le Qounout du Fajr'),
            blocks: [
                { p: t('In the Shafiʿi school the Qunoot is a confirmed Sunnah in Fajr every day, and in the Witr of the second half of Ramadan, based on Anas: “The Messenger of Allah ﷺ kept making Qunoot in Fajr until he left this world” (Ahmad, al-Bayhaqi). Many add after «وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ»:',
                    'وعند الشافعية القنوت في الصبح سنة مؤكدة كل يوم، وفي وتر النصف الثاني من رمضان، لحديث أنس: «ما زال رسول الله ﷺ يقنت في الفجر حتى فارق الدنيا» (أحمد والبيهقي). ويزيد كثيرون بعد «وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ»:',
                    'Dans l’école chafiʿite, le Qounout est une Sunna confirmée au Fajr chaque jour, et au Witr de la seconde moitié de Ramadan, d’après Anas : « Le Messager d’Allah ﷺ ne cessa de faire le Qounout au Fajr jusqu’à quitter ce monde » (Ahmad, al-Bayhaqi). Beaucoup ajoutent après «وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ» :') },
                { hadith: { text: t('“…and none is honoured whom You take as an enemy. Blessed are You, our Lord, and Exalted. To You is the praise for what You have decreed; I ask Your forgiveness and turn to You.” Then blessings on the Prophet ﷺ.',
                    '«…وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ، فَلَكَ الْحَمْدُ عَلَى مَا قَضَيْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ، وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ».',
                    '« …et n’est point honoré celui que Tu prends pour ennemi. Béni sois-Tu, notre Seigneur, et exalté. À Toi la louange pour ce que Tu as décrété ; je Te demande pardon et me repens à Toi. » Puis la prière sur le Prophète ﷺ.'),
                    ref: t('«ولا يعز من عاديت» in Abu Dawud 1425 and al-Bayhaqi; the rest added by the scholars', '«ولا يعز من عاديت» عند أبي داود ١٤٢٥ والبيهقي، والباقي من زيادات العلماء', '«ولا يعز من عاديت» chez Abou Daoud 1425 et al-Bayhaqi ; le reste ajouté par les savants') } },
                { steps: [
                    { title: t('Where', 'موضعه', 'Où'), text: t('In the second rakʿa, after rising from the bowing (iʿtidal), standing, before the prostration.', 'في الركعة الثانية بعد الرفع من الركوع (الاعتدال) قائماً قبل السجود.', 'À la seconde rakʿa, après le redressement de l’inclinaison, debout, avant la prosternation.') },
                    { title: t('How', 'كيفيته', 'Comment'), text: t('Raise the hands. The imam says it aloud in the plural (اهْدِنَا…); those behind say āmīn to the requests and praise quietly with him.', 'ترفع يديك، ويجهر به الإمام بلفظ الجمع (اهْدِنَا…)، ويؤمّن المأمومون على الدعاء ويشاركونه الثناء سراً.', 'Levez les mains. L’imam la dit à voix haute au pluriel (اهْدِنَا…) ; derrière lui on dit âmîn aux demandes et on dit la louange à voix basse.') },
                    { title: t('Forgotten', 'إن نسيته', 'Oublié'), text: t('A Shafiʿi who leaves it makes the prostration of forgetfulness before the salam.', 'من تركه من الشافعية سجد للسهو قبل السلام.', 'Le chafiʿite qui l’omet fait la prosternation de l’oubli avant le salam.') }] }
            ]
        },
        {
            id: 'nazila', icon: 'crisis_alert', title: t('Qunoot al-Nazila, in hard times', 'قنوت النازلة', 'Le Qounout des calamités'),
            blocks: [
                { hadith: { text: t('“The Prophet ﷺ made Qunoot for a month after the bowing, supplicating against Riʿl and Dhakwan.”', '«قَنَتَ النَّبِيُّ ﷺ شَهْرًا بَعْدَ الرُّكُوعِ يَدْعُو عَلَى رِعْلٍ وَذَكْوَانَ».', '« Le Prophète ﷺ fit le Qounout un mois après l’inclinaison, invoquant contre Riʿl et Dhakwan. »'), ref: t('Bukhari 1003 (Anas)', 'البخاري ١٠٠٣ (أنس)', 'Boukhari 1003 (Anas)') } },
                { p: t('When a calamity strikes the Muslims — war, oppression, epidemic — the imam may make Qunoot in the obligatory prayers, in the last rakʿa after the bowing, for as long as it lasts. It has no fixed wording: begin with «اللَّهُمَّ اهْدِنَا فِيمَنْ هَدَيْتَ…» in the plural, then ask for what the hour needs, for example:',
                    'إذا نزلت بالمسلمين نازلة — حرب أو ظلم أو وباء — قنت الإمام في الفرائض في الركعة الأخيرة بعد الركوع ما دامت. وليس له لفظ محدد: يبدأ بـ«اللَّهُمَّ اهْدِنَا فِيمَنْ هَدَيْتَ…» بلفظ الجمع، ثم يدعو بما يناسب الحال، كقوله:',
                    'Quand une calamité frappe les musulmans — guerre, oppression, épidémie — l’imam peut faire le Qounout dans les prières obligatoires, à la dernière rakʿa après l’inclinaison, tant qu’elle dure. Il n’a pas de texte fixe : commencez par «اللَّهُمَّ اهْدِنَا فِيمَنْ هَدَيْتَ…» au pluriel, puis demandez ce que l’heure exige, par exemple :') },
                { list: [
                    t('«اللَّهُمَّ قَدْ أُغْلِقَتِ الْأَبْوَابُ إِلَّا بَابُكَ، وَانْقَطَعَتِ الْأَسْبَابُ إِلَّا إِلَيْكَ» — O Allah, every door is shut but Yours, every means cut off but to You.', '«اللَّهُمَّ قَدْ أُغْلِقَتِ الْأَبْوَابُ إِلَّا بَابُكَ، وَانْقَطَعَتِ الْأَسْبَابُ إِلَّا إِلَيْكَ».', '«اللَّهُمَّ قَدْ أُغْلِقَتِ الْأَبْوَابُ إِلَّا بَابُكَ، وَانْقَطَعَتِ الْأَسْبَابُ إِلَّا إِلَيْكَ» — Ô Allah, toutes les portes sont closes sauf la Tienne.'),
                    t('«اللَّهُمَّ انْصُرْ إِخْوَانَنَا الْمُسْتَضْعَفِينَ فِي غَزَّةَ وَفِلَسْطِينَ وَفِي كُلِّ مَكَانٍ» — help our oppressed brothers in Gaza, Palestine and everywhere.', '«اللَّهُمَّ انْصُرْ إِخْوَانَنَا الْمُسْتَضْعَفِينَ فِي غَزَّةَ وَفِلَسْطِينَ وَفِي كُلِّ مَكَانٍ».', '«اللَّهُمَّ انْصُرْ إِخْوَانَنَا الْمُسْتَضْعَفِينَ فِي غَزَّةَ وَفِلَسْطِينَ وَفِي كُلِّ مَكَانٍ» — secours nos frères opprimés à Gaza, en Palestine et partout.'),
                    t('«اللَّهُمَّ تَقَبَّلْ شُهَدَاءَهُمْ، وَدَاوِ جَرْحَاهُمْ، وَبَدِّلْ خَوْفَهُمْ أَمْنًا» — accept their martyrs, heal their wounded, turn their fear into safety.', '«اللَّهُمَّ تَقَبَّلْ شُهَدَاءَهُمْ، وَدَاوِ جَرْحَاهُمْ، وَبَدِّلْ خَوْفَهُمْ أَمْنًا».', '«اللَّهُمَّ تَقَبَّلْ شُهَدَاءَهُمْ، وَدَاوِ جَرْحَاهُمْ، وَبَدِّلْ خَوْفَهُمْ أَمْنًا» — accepte leurs martyrs, guéris leurs blessés, change leur peur en sécurité.')] },
                { tip: t('Wording based on the Qunoot Nazilah published by muslim.sg (Singapore).', 'الصيغة مأخوذة من قنوت النازلة المنشور في muslim.sg (سنغافورة).', 'Formules tirées du Qounout an-Nazila publié par muslim.sg (Singapour).') }
            ]
        },
        {
            id: 'when', icon: 'schedule', title: t('When to say it', 'متى يقال', 'Quand la dire'),
            blocks: [
                { list: [
                    t('In the last rakʿa of the Witr, raising the hands; most say it after the bowing, and before it is also reported.', 'في آخر ركعة من الوتر رافعاً يديك، وأكثرهم بعد الركوع، ورُوي قبله.', 'Dans la dernière rakʿa du Witr, mains levées ; la plupart après l’inclinaison, et avant est aussi rapporté.'),
                    t('In hard times for the Muslims (qunoot al-nawazil), in the obligatory prayers, as the Prophet ﷺ did for a month.', 'وعند النوازل في الفرائض، كما قنت النبي ﷺ شهراً.', 'Lors des épreuves des musulmans (qounout an-nawazil), dans les prières obligatoires, comme le fit le Prophète ﷺ un mois.'),
                    t('The imam says it aloud and those behind him say āmīn.', 'يجهر به الإمام ويؤمّن من خلفه.', 'L’imam la dit à voix haute et ceux derrière lui disent âmîn.')] },
                { tip: t('In the Maliki school, followed in Tunisia, the Qunoot is in Fajr, before the bowing of the second rakʿa, said silently, with the words reported from ʿUmar: «اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ…».',
                    'وعند المالكية، وعليه العمل في تونس، القنوت في الصبح قبل ركوع الركعة الثانية سراً، بالدعاء المروي عن عمر: «اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ…».',
                    'Chez les malikites, suivis en Tunisie, le Qounout est au Fajr, avant l’inclinaison de la seconde rakʿa, à voix basse, avec les mots rapportés de ʿOmar : «اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ…».') },
                { links: [{ href: '/hisn-al-muslim/', icon: 'shield_moon', label: t('Hisn al-Muslim', 'حصن المسلم', 'La Citadelle du musulman') }] }
            ]
        }
    ]
};

makeGuideApp('qunoot', DOC, { ar: 'دعاء القنوت', en: 'Dua al-Qunoot', fr: 'Douʿa al-Qounout' }, { saveProgress });
