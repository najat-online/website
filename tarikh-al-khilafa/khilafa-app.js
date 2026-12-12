import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The caliphate after the Prophet ﷺ (تاريخ الخلافة): the Rightly Guided, the Umayyads, the Abbasids, the Ayyubids and
// Mamluks, the Ottomans, and what to learn from them. Written for the app (dates AH, with CE); after Ibn Kathir
// (al-Bidaya wa al-Nihaya) and al-Suyuti (Tarikh al-Khulafaʾ). Hadith numbers checked in /api/hadith.
const DOC = {
    lead: t('Thirteen centuries in one page: who led the Muslims after the Prophet ﷺ, what they built, and why they fell.',
        'ثلاثة عشر قرنًا في صفحة: من قاد المسلمين بعد النبي ﷺ، وماذا بنوا، ولماذا سقطوا.',
        'Treize siècles en une page : qui a conduit les musulmans après le Prophète ﷺ, ce qu’ils ont bâti, et pourquoi ils sont tombés.'),
    sections: [
        {
            id: 'rashidun', icon: 'workspace_premium', title: t('The Rightly Guided (11–40 AH)', 'الخلفاء الراشدون (١١–٤٠ هـ)', 'Les Bien-Guidés (11–40 H)'),
            blocks: [
                { hadith: { text: t('“Hold to my Sunnah and the Sunnah of the rightly guided caliphs after me; bite onto it with your molars.”', '«عَلَيْكُمْ بِسُنَّتِي وَسُنَّةِ الْخُلَفَاءِ الرَّاشِدِينَ الْمَهْدِيِّينَ، عَضُّوا عَلَيْهَا بِالنَّوَاجِذِ».', '« Tenez-vous à ma Sunna et à la Sunna des califes bien-guidés après moi ; mordez-y avec vos molaires. »'), ref: t('Abu Dawud 4607, Tirmidhi 2676 (al-ʿIrbad ibn Sariya)', 'أبو داود ٤٦٠٧، الترمذي ٢٦٧٦ (العرباض بن سارية)', 'Abou Daoud 4607, Tirmidhi 2676 (al-ʿIrbad ibn Sariya)') } },
                { steps: [
                    { title: t('Abu Bakr (11–13 AH)', 'أبو بكر (١١–١٣ هـ)', 'Abou Bakr (11–13 H)'), text: t('Kept the Arabs together through the wars of apostasy, and had the Quran gathered into one copy.', 'ثبّت العرب في حروب الردة، وأمر بجمع القرآن في صحف.', 'Garda les Arabes unis pendant les guerres d’apostasie, et fit rassembler le Coran en un recueil.') },
                    { title: t('ʿUmar (13–23 AH)', 'عمر (١٣–٢٣ هـ)', 'ʿOmar (13–23 H)'), text: t('Iraq, Persia, the Levant, Jerusalem and Egypt opened; he set up the registers (diwan), and began the Hijri calendar.', 'فُتحت العراق وفارس والشام وبيت المقدس ومصر، ودوّن الدواوين، وبدأ التأريخ الهجري.', 'L’Irak, la Perse, le Levant, Jérusalem et l’Égypte s’ouvrirent ; il créa les registres (diwan) et lança le calendrier de l’Hégire.') },
                    { title: t('ʿUthman (23–35 AH)', 'عثمان (٢٣–٣٥ هـ)', 'ʿOthman (23–35 H)'), text: t('Sent copies of one standard Mushaf to the cities; killed in his house, fasting and reading the Quran.', 'أرسل نسخ المصحف الواحد إلى الأمصار، وقُتل في داره صائمًا يقرأ القرآن.', 'Envoya aux villes des copies d’un même Moushaf ; tué chez lui, jeûnant et lisant le Coran.') },
                    { title: t('ʿAli (35–40 AH)', 'علي (٣٥–٤٠ هـ)', 'ʿAli (35–40 H)'), text: t('Ruled from Kufa through years of civil strife; killed at the dawn prayer.', 'حكم من الكوفة في سنوات الفتنة، وقُتل عند صلاة الفجر.', 'Gouverna depuis Koufa pendant des années de discorde ; tué à la prière de l’aube.') },
                    { title: t('al-Hasan, and the year of unity (41 AH)', 'الحسن، وعام الجماعة (٤١ هـ)', 'al-Hasan, et l’année de l’unité (41 H)'), text: t('He gave up rule to Muʿawiya to spare Muslim blood, as the Prophet ﷺ had foretold: “This son of mine is a leader, and Allah may reconcile through him two great groups of Muslims” (Bukhari 2704).', 'تنازل لمعاوية حقنًا لدماء المسلمين، كما أخبر النبي ﷺ: «إِنَّ ابْنِي هَذَا سَيِّدٌ، وَلَعَلَّ اللَّهَ أَنْ يُصْلِحَ بِهِ بَيْنَ فِئَتَيْنِ عَظِيمَتَيْنِ مِنَ الْمُسْلِمِينَ» (البخاري ٢٧٠٤).', 'Il céda le pouvoir à Mouʿawiya pour épargner le sang musulman, comme le Prophète ﷺ l’avait annoncé : « Mon fils que voici est un chef, et Allah réconciliera peut-être par lui deux grands groupes de musulmans » (Boukhari 2704).') }] },
                { tip: t('“The caliphate of prophecy is thirty years, then Allah gives kingship to whom He wills” (Abu Dawud 4646): from 11 to 41 AH.', '«خِلَافَةُ النُّبُوَّةِ ثَلَاثُونَ سَنَةً، ثُمَّ يُؤْتِي اللَّهُ الْمُلْكَ مَنْ يَشَاءُ» (أبو داود ٤٦٤٦): من سنة ١١ إلى ٤١.', '« Le califat de la prophétie dure trente ans, puis Allah donne la royauté à qui Il veut » (Abou Daoud 4646) : de 11 à 41 H.'), icon: 'hourglass_bottom' },
                { links: [{ href: '/as-sahaba-wa-al-al-bayt/', icon: 'groups_3', label: t('Their lives', 'سِيَرهم', 'Leurs vies') }] }
            ]
        },
        {
            id: 'umayyad', icon: 'flag', title: t('The Umayyads (41–132 AH)', 'الدولة الأموية (٤١–١٣٢ هـ)', 'Les Omeyyades (41–132 H)'),
            blocks: [
                { list: [
                    t('Capital: Damascus. Founded by Muʿawiya ibn Abi Sufyan, the Prophet’s ﷺ scribe; rule then passed from father to son.', 'العاصمة دمشق. أسّسها معاوية بن أبي سفيان كاتب الوحي، ثم صار الحكم وراثيًا.', 'Capitale : Damas. Fondée par Mouʿawiya ibn Abi Soufyan, scribe de la révélation ; le pouvoir passa ensuite de père en fils.'),
                    t('The widest borders in one state: from al-Andalus (opened by Tariq ibn Ziyad, 92 AH) to Sind and the edge of China.', 'أوسع رقعة في دولة واحدة: من الأندلس (فتحها طارق بن زياد سنة ٩٢ هـ) إلى السند وتخوم الصين.', 'Les plus vastes frontières d’un seul État : d’al-Andalus (ouverte par Tariq ibn Ziyad en 92 H) au Sind et aux confins de la Chine.'),
                    t('ʿAbd al-Malik made Arabic the language of the state, struck the first Islamic coins, and built the Dome of the Rock.', 'عرّب عبد الملك بن مروان الدواوين وضرب أول نقد إسلامي وبنى قبة الصخرة.', 'ʿAbd al-Malik fit de l’arabe la langue de l’État, frappa les premières pièces islamiques et bâtit le Dôme du Rocher.'),
                    t('ʿUmar ibn ʿAbd al-ʿAziz (99–101 AH): two years of justice so complete that he is counted with the Rightly Guided; zakat found few left to take it.', 'عمر بن عبد العزيز (٩٩–١٠١ هـ): عامان من العدل حتى عُدّ خامس الراشدين، وقلّ من يأخذ الزكاة.', 'ʿOmar ibn ʿAbd al-ʿAziz (99–101 H) : deux ans d’une justice si complète qu’on le compte parmi les Bien-Guidés ; la zakat trouvait peu de bénéficiaires.'),
                    t('A survivor, ʿAbd al-Rahman al-Dakhil, rebuilt Umayyad rule in al-Andalus (138 AH), which lasted nearly three centuries; Cordoba became a capital of learning.', 'وأعاد عبد الرحمن الداخل الناجي منهم حكمهم في الأندلس (١٣٨ هـ) قرابة ثلاثة قرون، وصارت قرطبة حاضرة للعلم.', 'Un survivant, ʿAbd ar-Rahman ad-Dakhil, rebâtit le pouvoir omeyyade en al-Andalus (138 H), qui dura près de trois siècles ; Cordoue devint une capitale du savoir.')] }
            ]
        },
        {
            id: 'abbasid', icon: 'account_balance', title: t('The Abbasids (132–656 AH)', 'الدولة العباسية (١٣٢–٦٥٦ هـ)', 'Les Abbassides (132–656 H)'),
            blocks: [
                { list: [
                    t('Descendants of al-ʿAbbas, the Prophet’s ﷺ uncle. al-Mansur founded Baghdad (145 AH), the greatest city of its age.', 'من ذرية العباس عمّ النبي ﷺ. بنى المنصور بغداد (١٤٥ هـ) فصارت أعظم مدن عصرها.', 'Descendants d’al-ʿAbbas, l’oncle du Prophète ﷺ. al-Mansour fonda Bagdad (145 H), la plus grande ville de son temps.'),
                    t('The golden age of learning: the four imams, the six books of hadith, and the sciences, medicine and translation of the House of Wisdom under Harun al-Rashid and al-Maʾmun.', 'العصر الذهبي للعلم: الأئمة الأربعة والكتب الستة، وعلوم بيت الحكمة وطبّه وترجمته في عهد هارون الرشيد والمأمون.', 'L’âge d’or du savoir : les quatre imams, les six livres de hadith, et les sciences, la médecine et les traductions de la Maison de la sagesse sous Haroun ar-Rachid et al-Maʾmoun.'),
                    t('Power slowly passed to soldiers and local dynasties (Buyids, Seljuks), while the caliph remained the symbol of unity.', 'ثم انتقلت القوة شيئًا فشيئًا إلى العسكر والدول المحلية (البويهيين والسلاجقة)، وبقي الخليفة رمز الوحدة.', 'Le pouvoir passa peu à peu aux soldats et aux dynasties locales (Bouyides, Seldjoukides), le calife restant le symbole de l’unité.'),
                    t('656 AH (1258 CE): the Mongols sacked Baghdad and killed the caliph; the Abbasid line lived on in name in Cairo under the Mamluks.', 'سنة ٦٥٦ هـ (١٢٥٨م) اجتاح المغول بغداد وقتلوا الخليفة، وبقيت الخلافة العباسية اسمًا في القاهرة تحت المماليك.', '656 H (1258) : les Mongols saccagèrent Bagdad et tuèrent le calife ; la lignée abbasside survécut de nom au Caire sous les Mamelouks.')] },
                { p: t('In the same centuries the Fatimids, an Ismaʿili dynasty, ruled Egypt and North Africa (297–567 AH) and founded Cairo and al-Azhar, which became a Sunni university after them.', 'وفي القرون نفسها حكم الفاطميون، وهم دولة إسماعيلية، مصر والمغرب (٢٩٧–٥٦٧ هـ)، وبنوا القاهرة والأزهر الذي صار بعدهم جامعة سنية.', 'Aux mêmes siècles, les Fatimides, dynastie ismaʿilienne, régnèrent sur l’Égypte et l’Afrique du Nord (297–567 H) et fondèrent Le Caire et al-Azhar, devenue après eux une université sunnite.') }
            ]
        },
        {
            id: 'crusades', icon: 'shield', title: t('Crusaders and Mongols: Ayyubids and Mamluks', 'الصليبيون والمغول: الأيوبيون والمماليك', 'Croisés et Mongols : Ayyoubides et Mamelouks'),
            blocks: [
                { steps: [
                    { title: t('492 AH: Jerusalem falls', '٤٩٢ هـ: سقوط بيت المقدس', '492 H : chute de Jérusalem'), text: t('The Crusaders took a divided Levant; Nur al-Din Zengi spent his life uniting it.', 'استولى الصليبيون على شام ممزّق، فأفنى نور الدين زنكي عمره في توحيده.', 'Les croisés prirent un Levant divisé ; Nour ad-Din Zengi passa sa vie à l’unir.') },
                    { title: t('583 AH: Hattin', '٥٨٣ هـ: حطين', '583 H : Hattin'), text: t('Salah al-Din al-Ayyubi joined Egypt and the Levant, won at Hattin and entered Jerusalem without a massacre.', 'جمع صلاح الدين الأيوبي مصر والشام، وانتصر في حطين، ودخل بيت المقدس دون مذبحة.', 'Salah ad-Din al-Ayyoubi réunit l’Égypte et le Levant, vainquit à Hattin et entra à Jérusalem sans massacre.') },
                    { title: t('658 AH: ʿAyn Jalut', '٦٥٨ هـ: عين جالوت', '658 H : ʿAyn Jalout'), text: t('Two years after Baghdad, the Mamluks Qutuz and Baybars stopped the Mongols in Palestine.', 'بعد سقوط بغداد بعامين أوقف المماليك بقيادة قطز وبيبرس المغول في فلسطين.', 'Deux ans après Bagdad, les Mamelouks Qoutouz et Baybars arrêtèrent les Mongols en Palestine.') },
                    { title: t('690 AH: the last Crusader city', '٦٩٠ هـ: آخر معاقل الصليبيين', '690 H : la dernière ville croisée'), text: t('The Mamluks took Acre; the Crusades in the Levant were over.', 'فتح المماليك عكّا، وانتهت الحروب الصليبية في الشام.', 'Les Mamelouks prirent Acre ; les croisades au Levant étaient finies.') }] }
            ]
        },
        {
            id: 'ottoman', icon: 'castle', title: t('The Ottomans (699–1342 AH)', 'الدولة العثمانية (٦٩٩–١٣٤٢ هـ)', 'Les Ottomans (699–1342 H)'),
            blocks: [
                { list: [
                    t('A small Turkish emirate in Anatolia, founded by ʿUthman (Osman) I around 699 AH (1299 CE).', 'إمارة تركية صغيرة في الأناضول أسّسها عثمان الأول نحو ٦٩٩ هـ (١٢٩٩م).', 'Un petit émirat turc d’Anatolie, fondé par ʿOthman (Osman) Iᵉʳ vers 699 H (1299).'),
                    t('857 AH (1453 CE): Muhammad (Mehmed) al-Fatih opened Constantinople, which became Istanbul.', 'سنة ٨٥٧ هـ (١٤٥٣م) فتح محمد الفاتح القسطنطينية فصارت إسطنبول.', '857 H (1453) : Mouhammad (Mehmed) al-Fatih ouvrit Constantinople, devenue Istanbul.'),
                    t('923 AH (1517 CE): Selim I took Egypt, the Levant and the Hijaz; the Ottoman sultans became caliphs and servants of the two holy mosques.', 'سنة ٩٢٣ هـ (١٥١٧م) ضمّ سليم الأول مصر والشام والحجاز، وصار السلاطين العثمانيون خلفاء وخدّامًا للحرمين.', '923 H (1517) : Sélim Iᵉʳ prit l’Égypte, le Levant et le Hijaz ; les sultans ottomans devinrent califes et serviteurs des deux mosquées saintes.'),
                    t('Sulayman (Suleiman) the Lawgiver brought the state to its height; then came a long decline.', 'بلغ سليمان القانوني بالدولة ذروتها، ثم كان الضعف الطويل.', 'Soulayman (Soliman) le Législateur porta l’État à son sommet ; puis vint un long déclin.'),
                    t('1342 AH (1924 CE): the caliphate was abolished by the new Turkish republic.', 'سنة ١٣٤٢ هـ (١٩٢٤م) أُلغيت الخلافة على يد الجمهورية التركية الجديدة.', '1342 H (1924) : le califat fut aboli par la nouvelle République turque.')] }
            ]
        },
        {
            id: 'lessons', icon: 'lightbulb', title: t('What to learn', 'ماذا نتعلّم', 'Ce qu’il faut retenir'),
            blocks: [
                { list: [
                    t('Strength came with unity and justice, weakness with division and injustice: “Do not dispute, lest you lose heart and your strength depart” (8:46).', 'القوة مع الوحدة والعدل، والضعف مع الفرقة والظلم: ﴿وَلَا تَنَازَعُوا فَتَفْشَلُوا وَتَذْهَبَ رِيحُكُمْ﴾ (الأنفال ٤٦).', 'La force vint avec l’unité et la justice, la faiblesse avec la division et l’injustice : « Ne vous disputez pas, sinon vous fléchirez et perdrez votre force » (8:46).'),
                    t('Learning flourished when rulers honoured scholars, and scholars kept their independence.', 'وازدهر العلم حين أكرم الحكامُ العلماءَ وحفظ العلماء استقلالهم.', 'Le savoir fleurit quand les gouvernants honoraient les savants, et que les savants gardaient leur indépendance.'),
                    t('Every fall was followed by a renewal: Baghdad by ʿAyn Jalut, Jerusalem by Hattin. “Such days We alternate among people” (3:140).', 'وكل سقوط تلاه نهوض: بغداد ثم عين جالوت، والقدس ثم حطين. ﴿وَتِلْكَ الْأَيَّامُ نُدَاوِلُهَا بَيْنَ النَّاسِ﴾ (آل عمران ١٤٠).', 'Chaque chute fut suivie d’un renouveau : Bagdad puis ʿAyn Jalout, Jérusalem puis Hattin. « Ces jours, Nous les alternons entre les gens » (3:140).')] },
                { links: [{ href: '/at-taqwim-al-hijri/', icon: 'calendar_month', label: t('Events of each Hijri month', 'أحداث كل شهر هجري', 'Les événements de chaque mois') }, { href: '/hayat-as-salaf/', icon: 'history_edu', label: t('Lives of the salaf', 'حياة السلف', 'Vies des salaf') }] }
            ]
        }
    ]
};

makeGuideApp('khilafa', DOC, { ar: 'تاريخ الخلافة', en: 'The caliphate in history', fr: 'Le califat dans l’histoire' }, { saveProgress });
