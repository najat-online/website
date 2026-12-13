import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The main battles and expeditions of the Prophet ﷺ, in order, each with its date, what happened, its verse or
// hadith and its lesson; then the rules of war he set.
const DOC = {
    lead: t('From Badr to Tabuk: the main battles of the Prophet ﷺ in their order, what happened in each, the verses revealed about them and what they teach.',
        'من بدر إلى تبوك: أهم غزوات النبي ﷺ بترتيبها، وما وقع في كل منها، وما نزل فيها من القرآن، وما تعلّمه.',
        'De Badr à Tabouk : les principales batailles du Prophète ﷺ dans leur ordre, ce qui s’y passa, les versets révélés et ce qu’elles enseignent.'),
    sections: [
        {
            id: 'count', icon: 'tag', title: t('How many?', 'كم غزوة؟', 'Combien ?'),
            blocks: [
                { hadith: { text: t('“The Messenger of Allah ﷺ went out on nineteen expeditions, and fought in eight of them.”', '«غَزَا رَسُولُ اللَّهِ ﷺ تِسْعَ عَشْرَةَ غَزْوَةً، قَاتَلَ فِي ثَمَانٍ مِنْهُنَّ».', '« Le Messager d’Allah ﷺ partit en dix-neuf expéditions, et combattit dans huit d’entre elles. »'),
                    ref: t('Muslim 1814', 'مسلم ١٨١٤', 'Mouslim 1814') } },
                { p: t('Historians count up to 27 when they include every expedition he led, fighting or not; the smaller ones he sent without going himself are called sariyya.', 'ويعدّها أهل السير سبعًا وعشرين إذا حسبوا كل خروج قاده، قاتل فيه أو لم يقاتل؛ وما بعثه ولم يخرج فيه يسمّى سريّة.', 'Les historiens en comptent jusqu’à 27 en incluant chaque sortie qu’il mena, avec ou sans combat ; celles qu’il envoya sans y aller s’appellent sariyya.') }
            ]
        },
        {
            id: 'badr', icon: 'flare', title: t('Badr — Ramadan, 2 AH', 'بدر — رمضان ٢ هـ', 'Badr — Ramadan, an 2'),
            blocks: [
                { p: t('About 313 Muslims, with two horses, met about a thousand of Quraysh. The Prophet ﷺ spent the night in duʿa, and Allah sent the angels. Seventy of Quraysh’s leaders were killed. The Day of the Criterion (8:41).',
                    'نحو ثلاثمائة وثلاثة عشر مسلمًا بفرسين لقوا نحو ألف من قريش. بات النبي ﷺ يدعو، فأمدّهم الله بالملائكة، وقُتل سبعون من صناديد قريش. إنه يوم الفرقان (الأنفال ٤١).',
                    'Environ 313 musulmans, avec deux chevaux, affrontèrent un millier de Qouraychites. Le Prophète ﷺ passa la nuit en invocation, et Allah envoya les anges. Soixante-dix chefs de Qouraych furent tués. Le Jour du Discernement (8:41).') },
                { verse: [8, 9] },
                { hadith: { text: t('ʿUmar said: the Prophet ﷺ looked at the polytheists, a thousand, and at his companions, three hundred and nineteen, then faced the qibla and raised his hands in duʿa.', 'قال عمر: نظر رسول الله ﷺ إلى المشركين وهم ألف، وأصحابه ثلاثمائة وتسعة عشر رجلًا، فاستقبل القبلة ثم مدّ يديه فجعل يهتف بربه.', 'ʿOumar dit : le Prophète ﷺ regarda les polythéistes, un millier, et ses compagnons, trois cent dix-neuf, puis se tourna vers la qibla et leva les mains en invocation.'),
                    ref: t('Muslim 1763', 'مسلم ١٧٦٣', 'Mouslim 1763') } },
                { tip: t('Lesson: victory is from Allah, not from numbers (3:123).', 'الدرس: النصر من عند الله لا بالعدد (آل عمران ١٢٣).', 'Leçon : la victoire vient d’Allah, non du nombre (3:123).') }
            ]
        },
        {
            id: 'uhud', icon: 'terrain', title: t('Uhud — Shawwal, 3 AH', 'أحد — شوال ٣ هـ', 'Ouhoud — Chawwal, an 3'),
            blocks: [
                { p: t('He placed fifty archers on a hill under ʿAbd Allah ibn Jubayr: “Do not leave your place, even if you see us snatched by birds” (Bukhari 3039). When the enemy fled, most came down for the spoils; Khalid ibn al-Walid, then on Quraysh’s side, came round behind them. Seventy Muslims were martyred, Hamza among them, and the Prophet ﷺ was wounded.',
                    'جعل خمسين راميًا على الجبل وأمّر عليهم عبد الله بن جبير وقال: «إِنْ رَأَيْتُمُونَا تَخْطَفُنَا الطَّيْرُ فَلَا تَبْرَحُوا مَكَانَكُمْ» (البخاري ٣٠٣٩). فلما انهزم المشركون نزل أكثرهم للغنائم، فالتفّ خالد بن الوليد — وكان يومئذ مع قريش — من خلفهم. استُشهد سبعون منهم حمزة، وجُرح النبي ﷺ.',
                    'Il plaça cinquante archers sur une colline sous ʿAbd Allah ibn Joubayr : « Ne quittez pas votre place, même si vous nous voyez emportés par les oiseaux » (Boukhari 3039). Quand l’ennemi fuit, la plupart descendirent pour le butin ; Khalid ibn al-Walid, alors du côté de Qouraych, les contourna. Soixante-dix musulmans tombèrent martyrs, dont Hamza, et le Prophète ﷺ fut blessé.') },
                { verse: [3, 152] },
                { tip: t('Lesson: disobedience and love of this world cost the victory that was in hand.', 'الدرس: المعصية وحب الدنيا أضاعا نصرًا كان في اليد.', 'Leçon : la désobéissance et l’amour de ce monde ont coûté une victoire acquise.') }
            ]
        },
        {
            id: 'khandaq', icon: 'construction', title: t('The Trench (al-Ahzab) — Shawwal, 5 AH', 'الخندق (الأحزاب) — شوال ٥ هـ', 'La Tranchée (al-Ahzab) — Chawwal, an 5'),
            blocks: [
                { p: t('Ten thousand of the allied tribes marched on Medina. The Muslims dug a trench, the Prophet ﷺ carrying earth with them and chanting: “O Allah, there is no life but the life of the Hereafter, so forgive the Ansar and the Muhajirun” (Bukhari 4099). After a month of siege, Allah sent a wind and hosts they did not see.',
                    'زحفت الأحزاب في عشرة آلاف على المدينة، فحفر المسلمون الخندق والنبي ﷺ ينقل التراب معهم ويقول: «اللَّهُمَّ لَا عَيْشَ إِلَّا عَيْشُ الْآخِرَهْ، فَاغْفِرْ لِلْأَنْصَارِ وَالْمُهَاجِرَهْ» (البخاري ٤٠٩٩). وبعد حصار نحو شهر أرسل الله عليهم ريحًا وجنودًا لم يروها.',
                    'Dix mille hommes des tribus coalisées marchèrent sur Médine. Les musulmans creusèrent une tranchée, le Prophète ﷺ portant la terre avec eux et chantant : « Ô Allah, il n’est de vie que celle de l’au-delà, pardonne donc aux Ansar et aux Mouhajirun » (Boukhari 4099). Après un mois de siège, Allah envoya un vent et des armées qu’ils ne voyaient pas.') },
                { verse: [33, 9] },
                { p: t('Then he said: “Now we go to them, and they will not come to us” (Bukhari 4110). The same month, Banu Qurayza, who had broken their pact, were besieged: “Let none of you pray ʿAsr except at Banu Qurayza” (Bukhari 4119).',
                    'ثم قال: «الْآنَ نَغْزُوهُمْ وَلَا يَغْزُونَنَا» (البخاري ٤١١٠). وفي إثرها حوصر بنو قريظة الذين نقضوا العهد: «لَا يُصَلِّيَنَّ أَحَدٌ الْعَصْرَ إِلَّا فِي بَنِي قُرَيْظَةَ» (البخاري ٤١١٩).',
                    'Puis il dit : « Maintenant c’est nous qui irons vers eux, et ils ne viendront plus à nous » (Boukhari 4110). Dans la foulée, les Banou Qourayza, qui avaient rompu leur pacte, furent assiégés : « Que nul ne prie le ʿAsr sinon chez les Banou Qourayza » (Boukhari 4119).') }
            ]
        },
        {
            id: 'hudaybiyya', icon: 'handshake', title: t('al-Hudaybiyya — Dhu al-Qaʿda, 6 AH', 'الحديبية — ذو القعدة ٦ هـ', 'al-Houdaybiya — Dhou al-Qaʿda, an 6'),
            blocks: [
                { p: t('Not a battle: he set out for ʿUmra with 1,400 companions, was stopped, and the companions pledged themselves under the tree. The truce that followed looked like a loss, and Allah called it “a clear victory”.',
                    'ليست معركة: خرج معتمرًا في ألف وأربعمائة فصُدّ عن البيت، وبايعه الصحابة تحت الشجرة. وبدا الصلح الذي تلاها خسارة، فسمّاه الله «فتحًا مبينًا».',
                    'Pas une bataille : il partit pour la ʿOumra avec 1 400 compagnons, fut arrêté, et les compagnons lui prêtèrent serment sous l’arbre. La trêve qui suivit sembla une perte, et Allah la nomma « une victoire éclatante ».') },
                { verse: [48, 18] }
            ]
        },
        {
            id: 'khaybar', icon: 'fort', title: t('Khaybar — Muharram, 7 AH', 'خيبر — محرم ٧ هـ', 'Khaybar — Mouharram, an 7'),
            blocks: [
                { p: t('The fortresses of Khaybar fell one by one. He said: “Tomorrow I will give the banner to a man through whom Allah will grant victory, who loves Allah and His Messenger” — and gave it to ʿAli (Bukhari 4210).',
                    'فُتحت حصون خيبر واحدًا بعد واحد، وقال: «لَأُعْطِيَنَّ الرَّايَةَ غَدًا رَجُلًا يَفْتَحُ اللَّهُ عَلَى يَدَيْهِ، يُحِبُّ اللَّهَ وَرَسُولَهُ» فأعطاها عليًّا (البخاري ٤٢١٠).',
                    'Les forteresses de Khaybar tombèrent une à une. Il dit : « Demain je donnerai l’étendard à un homme par qui Allah donnera la victoire, qui aime Allah et Son Messager » — et le donna à ʿAli (Boukhari 4210).') }
            ]
        },
        {
            id: 'muta', icon: 'military_tech', title: t('Muʾta — Jumada al-Ula, 8 AH', 'مؤتة — جمادى الأولى ٨ هـ', 'Mouʾta — Joumada al-Oula, an 8'),
            blocks: [
                { p: t('Three thousand sent to the edge of Byzantium. Zayd ibn Haritha, then Jaʿfar ibn Abi Talib, then ʿAbd Allah ibn Rawaha took the banner and were killed; Khalid ibn al-Walid brought the army back. The Prophet ﷺ gave the news in Medina, his eyes in tears (Bukhari 4262).',
                    'بعث ثلاثة آلاف إلى تخوم الروم، فأخذ الراية زيد بن حارثة ثم جعفر بن أبي طالب ثم عبد الله بن رواحة فقُتلوا، ثم انحاز خالد بن الوليد بالجيش. ونعاهم النبي ﷺ في المدينة وعيناه تذرفان (البخاري ٤٢٦٢).',
                    'Trois mille envoyés aux confins de Byzance. Zayd ibn Haritha, puis Jaʿfar ibn Abi Talib, puis ʿAbd Allah ibn Rawaha prirent l’étendard et tombèrent ; Khalid ibn al-Walid ramena l’armée. Le Prophète ﷺ annonça la nouvelle à Médine, les yeux en larmes (Boukhari 4262).') }
            ]
        },
        {
            id: 'fath', icon: 'flag', title: t('The conquest of Mecca — Ramadan, 8 AH', 'فتح مكة — رمضان ٨ هـ', 'La conquête de La Mecque — Ramadan, an 8'),
            blocks: [
                { p: t('Quraysh broke the truce. Ten thousand entered Mecca almost without fighting; he pardoned the people who had driven him out, and broke the idols around the Kaʿba reciting: “Truth has come and falsehood has vanished” (Bukhari 4287).',
                    'نقضت قريش الصلح، فدخل مكة في عشرة آلاف دون قتال يُذكر، وعفا عمّن أخرجوه، وكسر الأصنام حول الكعبة وهو يقرأ: ﴿جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ﴾ (البخاري ٤٢٨٧).',
                    'Qouraych rompit la trêve. Dix mille entrèrent à La Mecque presque sans combat ; il pardonna à ceux qui l’avaient chassé, et brisa les idoles autour de la Kaʿba en récitant : « La vérité est venue et le faux a disparu » (Boukhari 4287).') },
                { verse: [110, 1, 3] }
            ]
        },
        {
            id: 'hunayn', icon: 'landscape', title: t('Hunayn — Shawwal, 8 AH', 'حنين — شوال ٨ هـ', 'Hounayn — Chawwal, an 8'),
            blocks: [
                { p: t('Twelve thousand, the largest army yet, and some said “we will not be beaten for lack of numbers”. Ambushed in the valley, many fled; he stood firm on his mule: “I am the Prophet, no lie; I am the son of ʿAbd al-Muttalib” (Bukhari 4315). Then the army returned and won.',
                    'اثنا عشر ألفًا، أكبر جيش إلى يومها، حتى قال بعضهم: لن نُغلب اليوم من قلة. فكمن لهم العدو في الوادي ففرّ كثيرون، وثبت النبي ﷺ على بغلته يقول: «أَنَا النَّبِيُّ لَا كَذِبْ، أَنَا ابْنُ عَبْدِ الْمُطَّلِبْ» (البخاري ٤٣١٥)، ثم عاد الناس فكان النصر.',
                    'Douze mille, la plus grande armée jusque-là, et certains dirent « nous ne serons pas vaincus faute de nombre ». Pris en embuscade dans la vallée, beaucoup fuirent ; il resta ferme sur sa mule : « Je suis le Prophète, sans mensonge ; je suis le fils de ʿAbd al-Mouttalib » (Boukhari 4315). Puis l’armée revint et vainquit.') },
                { verse: [9, 25] }
            ]
        },
        {
            id: 'tabuk', icon: 'wb_sunny', title: t('Tabuk — Rajab, 9 AH', 'تبوك — رجب ٩ هـ', 'Tabouk — Rajab, an 9'),
            blocks: [
                { p: t('His last expedition: thirty thousand marched north against Byzantium in the summer heat, in a year of hardship. The enemy did not come. Three sincere believers who had stayed behind without excuse were shunned for fifty days, until their repentance was accepted (Bukhari 4418, Kaʿb ibn Malik).',
                    'آخر غزواته: سار ثلاثون ألفًا شمالًا إلى الروم في حرّ الصيف وعام العسرة، فلم يلقوا قتالًا. وتخلّف ثلاثة من الصادقين بلا عذر فهُجروا خمسين ليلة حتى تاب الله عليهم (البخاري ٤٤١٨، حديث كعب بن مالك).',
                    'Sa dernière expédition : trente mille marchèrent au nord vers Byzance dans la chaleur de l’été, en année de disette. L’ennemi ne vint pas. Trois croyants sincères restés en arrière sans excuse furent mis à l’écart cinquante jours, jusqu’à l’acceptation de leur repentir (Boukhari 4418, Kaʿb ibn Malik).') },
                { verse: [9, 118] }
            ]
        },
        {
            id: 'rules', icon: 'gavel', title: t('The rules he set', 'آداب الحرب', 'Les règles qu’il fixa'),
            blocks: [
                { hadith: { text: t('A woman was found killed in one of the expeditions, and the Messenger of Allah ﷺ forbade the killing of women and children.', 'وُجدت امرأة مقتولة في بعض مغازي رسول الله ﷺ، فنهى رسول الله ﷺ عن قتل النساء والصبيان.', 'On trouva une femme tuée lors d’une expédition, et le Messager d’Allah ﷺ interdit de tuer femmes et enfants.'),
                    ref: t('Bukhari 3015', 'البخاري ٣٠١٥', 'Boukhari 3015') } },
                { list: [
                    t('No treachery and no mutilation; covenants are kept.', 'لا غدر ولا تمثيل، ويوفى بالعهد.', 'Ni traîtrise ni mutilation ; les pactes sont tenus.'),
                    t('Those who do not fight — women, children, the old, monks — are spared.', 'من لا يقاتل — النساء والصبيان والشيوخ والرهبان — لا يُقتل.', 'Ceux qui ne combattent pas — femmes, enfants, vieillards, moines — sont épargnés.'),
                    t('At Mecca, the victor pardoned those who had harmed him.', 'وفي فتح مكة عفا المنتصر عمّن آذوه.', 'À La Mecque, le vainqueur pardonna à ceux qui lui avaient nui.')
                ] },
                { links: [
                    { href: '/tartib-ahdath-as-sira/', icon: 'date_range', label: t('The Seerah year by year', 'ترتيب أحداث السيرة', 'La Sira année par année') },
                    { href: '/rasail-an-nabi/', icon: 'mail', label: t('The letters to the kings', 'رسائل النبي ﷺ إلى الملوك', 'Les lettres aux rois') },
                    { href: '/as-sira-an-nabawiyya/', icon: 'history', label: t('The Seerah', 'السيرة النبوية', 'La Sira') }
                ] }
            ]
        }
    ]
};

makeGuideApp('ghazawat', DOC, { ar: 'غزوات النبي ﷺ', en: 'The battles of the Prophet ﷺ', fr: 'Les batailles du Prophète ﷺ' }, { saveProgress });
