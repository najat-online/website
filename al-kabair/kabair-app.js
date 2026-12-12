import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The major sins (الكبائر): what makes a sin major, the seven that destroy, the list with its proofs, and the
// way back. Written to warn, never to shame: every section leaves the door of repentance open.
const DOC = {
    lead: t('Allah promised to wipe away the small sins of whoever keeps away from the major ones. Know them, to keep away from them — and know that no sin is greater than His forgiveness.',
        'وعد الله من اجتنب الكبائر أن يكفّر عنه صغائره. فاعرفها لتجتنبها، واعلم أنه لا ذنب أعظم من عفو الله.',
        'Allah a promis d’effacer les petits péchés de celui qui évite les grands. Connaissez-les pour vous en garder — et sachez qu’aucun péché n’est plus grand que Son pardon.'),
    sections: [
        {
            id: 'what', icon: 'help', title: t('What makes a sin major', 'ما الكبيرة؟', 'Ce qui fait un grand péché'),
            blocks: [
                { verse: [4, 31] },
                { verse: [53, 32] },
                { p: t('The scholars say a major sin is any sin that has a fixed punishment in this world, or a threat in the Hereafter: the Fire, the anger or the curse of Allah, or the words “he is not one of us” or “he does not believe”. This is the definition reported from Ibn ʿAbbas and kept by Ibn Taymiyya and others.',
                    'قال العلماء: الكبيرة كل ذنب رُتّب عليه حدّ في الدنيا، أو وعيد في الآخرة: بالنار أو الغضب أو اللعنة، أو نفي الإيمان، أو «ليس منا». وهو التعريف المروي عن ابن عباس، واختاره ابن تيمية وغيره.',
                    'Les savants disent qu’un grand péché est tout péché puni d’une peine fixée ici-bas, ou menacé dans l’au-delà : le Feu, la colère ou la malédiction d’Allah, ou les mots « il n’est pas des nôtres » ou « il n’a pas la foi ». C’est la définition rapportée d’Ibn ʿAbbas et retenue par Ibn Taymiyya et d’autres.') },
                { tip: t('How many are they? Ibn ʿAbbas was asked if they were seven and said: “They are nearer to seventy” (al-Tabari, in his tafsir of 4:31). Al-Dhahabi gathered seventy in his Book of the Major Sins.',
                    'كم هي؟ سُئل ابن عباس: أهي سبع؟ فقال: «هي إلى السبعين أقرب» (الطبري في تفسير النساء: ٣١). وجمع الذهبي سبعين منها في كتاب الكبائر.',
                    'Combien sont-ils ? On demanda à Ibn ʿAbbas s’ils étaient sept ; il répondit : « Ils sont plus près de soixante-dix » (at-Tabari, dans son tafsir de 4:31). Adh-Dhahabi en a réuni soixante-dix dans son Livre des grands péchés.'), icon: 'menu_book' }
            ]
        },
        {
            id: 'seven', icon: 'warning', title: t('The seven that destroy', 'السبع الموبقات', 'Les sept péchés destructeurs'),
            blocks: [
                { hadith: { text: t('“Avoid the seven that destroy.” They said: “O Messenger of Allah, what are they?” He said: “Associating partners with Allah, sorcery, killing a soul Allah has made sacred except by right, consuming riba, consuming the wealth of the orphan, fleeing on the day of battle, and slandering chaste, unaware believing women.”',
                    '«اجْتَنِبُوا السَّبْعَ الْمُوبِقَاتِ». قَالُوا: يَا رَسُولَ اللَّهِ، وَمَا هُنَّ؟ قَالَ: «الشِّرْكُ بِاللَّهِ، وَالسِّحْرُ، وَقَتْلُ النَّفْسِ الَّتِي حَرَّمَ اللَّهُ إِلَّا بِالْحَقِّ، وَأَكْلُ الرِّبَا، وَأَكْلُ مَالِ الْيَتِيمِ، وَالتَّوَلِّي يَوْمَ الزَّحْفِ، وَقَذْفُ الْمُحْصَنَاتِ الْمُؤْمِنَاتِ الْغَافِلَاتِ».',
                    '« Évitez les sept péchés destructeurs. » On dit : « Ô Messager d’Allah, quels sont-ils ? » Il dit : « Associer à Allah, la sorcellerie, tuer l’âme qu’Allah a rendue sacrée sauf par droit, manger le riba, manger les biens de l’orphelin, fuir le jour du combat, et calomnier les croyantes chastes et insouciantes. »'),
                    ref: t('Bukhari 2766, Muslim 89 (Abu Hurayra)', 'البخاري ٢٧٦٦، مسلم ٨٩ (أبو هريرة)', 'Boukhari 2766, Mouslim 89 (Abou Hourayra)') } },
                { hadith: { text: t('“Shall I not tell you of the greatest of the major sins?” three times. They said: “Yes, O Messenger of Allah.” He said: “Associating partners with Allah and disobeying parents.” He was reclining, then sat up and said: “And false speech, and false witness.” He kept repeating it until we wished he would stop.',
                    '«أَلَا أُنَبِّئُكُمْ بِأَكْبَرِ الْكَبَائِرِ؟» ثَلَاثًا، قَالُوا: بَلَى يَا رَسُولَ اللَّهِ، قَالَ: «الْإِشْرَاكُ بِاللَّهِ، وَعُقُوقُ الْوَالِدَيْنِ»، وَجَلَسَ وَكَانَ مُتَّكِئًا فَقَالَ: «أَلَا وَقَوْلُ الزُّورِ»، فَمَا زَالَ يُكَرِّرُهَا حَتَّى قُلْنَا: لَيْتَهُ سَكَتَ.',
                    '« Ne vous dirai-je pas quels sont les plus grands des grands péchés ? » trois fois. Ils dirent : « Si, ô Messager d’Allah. » Il dit : « Associer à Allah et désobéir aux parents. » Il était accoudé, il s’assit et dit : « Et la parole mensongère, le faux témoignage. » Il le répéta tant que nous souhaitions qu’il se taise.'),
                    ref: t('Bukhari 2654, Muslim 87 (Abu Bakra)', 'البخاري ٢٦٥٤، مسلم ٨٧ (أبو بكرة)', 'Boukhari 2654, Mouslim 87 (Abou Bakra)') } },
                { hadith: { text: t('Ibn Masʿud asked: “Which sin is the greatest?” He said: “That you set up a rival to Allah while He created you.” “Then which?” “That you kill your child for fear it will eat with you.” “Then which?” “That you commit zina with your neighbour’s wife.”',
                    'سأل ابن مسعود: أَيُّ الذَّنْبِ أَعْظَمُ؟ قَالَ: «أَنْ تَجْعَلَ لِلَّهِ نِدًّا وَهُوَ خَلَقَكَ»، قُلْتُ: ثُمَّ أَيُّ؟ قَالَ: «أَنْ تَقْتُلَ وَلَدَكَ خَشْيَةَ أَنْ يَطْعَمَ مَعَكَ»، قُلْتُ: ثُمَّ أَيُّ؟ قَالَ: «أَنْ تُزَانِيَ حَلِيلَةَ جَارِكَ».',
                    'Ibn Masʿoud demanda : « Quel péché est le plus grand ? » Il dit : « Que tu donnes un égal à Allah alors qu’Il t’a créé. » « Puis lequel ? » « Que tu tues ton enfant de peur qu’il ne mange avec toi. » « Puis lequel ? » « Que tu commettes la fornication avec la femme de ton voisin. »'),
                    ref: t('Bukhari 4477, Muslim 86', 'البخاري ٤٤٧٧، مسلم ٨٦', 'Boukhari 4477, Mouslim 86') } }
            ]
        },
        {
            id: 'list', icon: 'format_list_bulleted', title: t('The major sins and their proofs', 'الكبائر وأدلّتها', 'Les grands péchés et leurs preuves'),
            blocks: [
                { h: t('Against Allah', 'في حق الله', 'Envers Allah') },
                { list: [
                    t('Shirk, associating partners with Allah: the one sin He does not forgive to whoever dies upon it (4:48).', 'الشرك بالله: الذنب الذي لا يغفره لمن مات عليه (النساء: ٤٨).', 'Le shirk, associer à Allah : le seul péché qu’Il ne pardonne pas à qui meurt dessus (4:48).'),
                    t('Leaving the prayer: “Between a man and shirk and disbelief is leaving the prayer” (Muslim 82).', 'ترك الصلاة: «بَيْنَ الرَّجُلِ وَبَيْنَ الشِّرْكِ وَالْكُفْرِ تَرْكُ الصَّلَاةِ» (مسلم ٨٢).', 'Délaisser la prière : « Entre l’homme et l’association et la mécréance, il y a l’abandon de la prière » (Mouslim 82).'),
                    t('Sorcery, and believing fortune-tellers (see Sorcery and fortune-telling).', 'السحر، وتصديق الكهّان والعرّافين (انظر: السحر والكهانة).', 'La sorcellerie, et croire les devins (voir Sorcellerie et divination).'),
                    t('Lying about the Prophet ﷺ: “Whoever lies about me on purpose, let him take his seat in the Fire” (Bukhari 110).', 'الكذب على النبي ﷺ: «مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ» (البخاري ١١٠).', 'Mentir sur le Prophète ﷺ : « Quiconque ment sur moi délibérément, qu’il prenne sa place en Enfer » (Boukhari 110).'),
                    t('Pride: “No one will enter Paradise who has an atom’s weight of pride in his heart” (Muslim 91).', 'الكِبر: «لَا يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ» (مسلم ٩١).', 'L’orgueil : « N’entrera pas au Paradis celui qui a dans le cœur le poids d’un atome d’orgueil » (Mouslim 91).')] },
                { h: t('Against people and their rights', 'في حقوق الناس', 'Envers les gens et leurs droits') },
                { list: [
                    t('Killing a soul without right (4:93), and taking one’s own life (Bukhari 5778, Muslim 109).', 'قتل النفس بغير حق (النساء: ٩٣)، وقتل الإنسان نفسه (البخاري ٥٧٧٨، مسلم ١٠٩).', 'Tuer une âme sans droit (4:93), et se donner la mort (Boukhari 5778, Mouslim 109).'),
                    t('Disobeying parents, and cutting the ties of kinship: “No one who cuts ties will enter Paradise” (Bukhari 5984, Muslim 2556).', 'عقوق الوالدين، وقطيعة الرحم: «لَا يَدْخُلُ الْجَنَّةَ قَاطِعٌ» (البخاري ٥٩٨٤، مسلم ٢٥٥٦).', 'Désobéir aux parents, et rompre les liens de parenté : « N’entrera pas au Paradis celui qui rompt les liens » (Boukhari 5984, Mouslim 2556).'),
                    t('Consuming riba (2:275) and the wealth of orphans: “they only eat fire into their bellies” (4:10).', 'أكل الربا (البقرة: ٢٧٥)، وأكل مال اليتيم: «إِنَّمَا يَأْكُلُونَ فِي بُطُونِهِمْ نَارًا» (النساء: ١٠).', 'Manger le riba (2:275) et les biens de l’orphelin : « ils ne mangent que du feu dans leurs ventres » (4:10).'),
                    t('Theft (5:38), cheating — “Whoever cheats us is not one of us” (Muslim 101) — and injustice of every kind.', 'السرقة (المائدة: ٣٨)، والغش: «مَنْ غَشَّنَا فَلَيْسَ مِنَّا» (مسلم ١٠١)، والظلم بأنواعه.', 'Le vol (5:38), la tromperie — « Celui qui nous trompe n’est pas des nôtres » (Mouslim 101) — et l’injustice sous toutes ses formes.'),
                    t('Slandering chaste people (24:23), false witness, and carrying tales to stir enmity: “No tale-bearer will enter Paradise” (Muslim 105).', 'قذف المحصنات (النور: ٢٣)، وشهادة الزور، والنميمة: «لَا يَدْخُلُ الْجَنَّةَ نَمَّامٌ» (مسلم ١٠٥).', 'Calomnier les gens chastes (24:23), le faux témoignage, et colporter pour semer la haine : « Le colporteur n’entrera pas au Paradis » (Mouslim 105).')] },
                { h: t('Against oneself', 'في حق النفس', 'Envers soi-même') },
                { list: [
                    t('Zina and what leads to it: “Do not come near zina” (17:32; see Do not come near zina).', 'الزنا وما يقرّب إليه: «وَلَا تَقْرَبُوا الزِّنَىٰ» (الإسراء: ٣٢؛ انظر: ولا تقربوا الزنى).', 'La fornication et ce qui y mène : « N’approchez pas la fornication » (17:32 ; voir N’approchez pas la fornication).'),
                    t('Wine and every intoxicant: “filth from the work of Satan” (5:90; see Alcohol and drugs).', 'الخمر وكل مسكر: «رِجْسٌ مِّنْ عَمَلِ الشَّيْطَانِ» (المائدة: ٩٠؛ انظر: الخمر والمخدرات).', 'Le vin et tout enivrant : « une souillure, œuvre de Satan » (5:90 ; voir L’alcool et les drogues).')] },
                { links: [
                    { href: '/al-muharramat/', icon: 'block', label: t('The forbidden', 'المحرّمات', 'Les interdits') },
                    { href: '/hifz-al-lisan/', icon: 'voice_over_off', label: t('Guarding the tongue', 'حفظ اللسان', 'Garder sa langue') },
                    { href: '/birr-al-walidayn/', icon: 'elderly', label: t('Kindness to parents', 'برّ الوالدين', 'La bonté envers les parents') }] }
            ]
        },
        {
            id: 'small', icon: 'scatter_plot', title: t('When a small sin becomes great', 'متى تكبر الصغيرة؟', 'Quand un petit péché devient grand'),
            blocks: [
                { p: t('A sin grows with the way it is done: persisting in it, taking it lightly, being glad of it, doing it openly or boasting of it. It is said, from Ibn ʿAbbas: “No sin is small with persistence, and none is great with seeking forgiveness.”',
                    'تكبر الصغيرة بالإصرار عليها، والاستخفاف بها، والفرح بها، والمجاهرة بها والتحدّث بها. ويُروى عن ابن عباس: «لا صغيرة مع الإصرار، ولا كبيرة مع الاستغفار».',
                    'Un péché grandit par la manière : y persister, le prendre à la légère, s’en réjouir, le faire ouvertement ou s’en vanter. On rapporte d’Ibn ʿAbbas : « Pas de petit péché avec la persistance, pas de grand avec la demande de pardon. »') },
                { links: [{ href: '/as-saghair-wal-mukaffirat/', icon: 'scatter_plot', label: t('Small sins and their expiation', 'الصغائر والمكفّرات', 'Les petits péchés et leur expiation') }] }
            ]
        },
        {
            id: 'back', icon: 'restart_alt', title: t('The way back', 'طريق العودة', 'Le chemin du retour'),
            blocks: [
                { verse: [39, 53] },
                { verse: [25, 70] },
                { steps: [
                    { title: t('Stop', 'أقلع', 'Arrêtez'), text: t('Leave the sin now, not tomorrow.', 'اترك الذنب الآن لا غداً.', 'Quittez le péché maintenant, pas demain.') },
                    { title: t('Regret', 'اندم', 'Regrettez'), text: t('Regret is the heart of repentance.', 'الندم هو لبّ التوبة.', 'Le regret est le cœur du repentir.') },
                    { title: t('Resolve never to return', 'اعزم ألا تعود', 'Décidez de ne pas revenir'), text: t('And if you fall again, repent again: Allah does not tire until you tire.', 'وإن عدت فتُب من جديد، فالله لا يملّ حتى تملّ.', 'Et si vous rechutez, repentez-vous encore : Allah ne se lasse pas avant vous.') },
                    { title: t('Give back what you took', 'ردّ الحقوق', 'Rendez ce que vous avez pris'), text: t('A sin against people needs their right returned, or their pardon.', 'ذنب في حق الناس لا بد فيه من ردّ الحق أو طلب العفو.', 'Un péché envers les gens exige de rendre leur droit, ou d’obtenir leur pardon.') }] },
                { hadith: { text: t('“The one who repents from sin is like one who has no sin.”', '«التَّائِبُ مِنَ الذَّنْبِ كَمَنْ لَا ذَنْبَ لَهُ».', '« Celui qui se repent du péché est comme celui qui n’a pas de péché. »'), ref: t('Ibn Majah 4250 (graded hasan by al-Albani)', 'ابن ماجه ٤٢٥٠ (حسّنه الألباني)', 'Ibn Maja 4250 (jugé bon par al-Albani)') } },
                { links: [{ href: '/salat-at-tawba/', icon: 'restart_alt', label: t('The prayer of repentance', 'صلاة التوبة', 'La prière du repentir') }, { href: '/sayyid-al-istighfar/', icon: 'workspace_premium', label: t('The master of seeking forgiveness', 'سيد الاستغفار', 'Le maître des demandes de pardon') }] }
            ]
        }
    ]
};

makeGuideApp('kabair', DOC, { ar: 'الكبائر', en: 'The major sins', fr: 'Les grands péchés' }, { saveProgress });
