import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The twenty-five prophets named in the Quran, in order, each with the heart of his story, its lesson, and where
// to read it (references open the verses). Short enough for kids mode. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

// [name en, name ar, name fr, story en, story ar, story fr, where]
const P = [
    ['Adam', 'آدم', 'Adam', 'The first man, created by Allah’s hand. He slipped, repented, and was forgiven: the first lesson in repentance.', 'أول البشر، خلقه الله بيده. زلّ فتاب، فتاب الله عليه: أول درس في التوبة.', 'Le premier homme, créé de la main d’Allah. Il fauta, se repentit et fut pardonné : la première leçon de repentir.', '2:30–37'],
    ['Idris', 'إدريس', 'Idris', 'A truthful prophet whom Allah raised to a high station.', 'نبي صدّيق، رفعه الله مكانًا عليًّا.', 'Un prophète véridique qu’Allah éleva à un haut rang.', '19:56–57'],
    ['Nuh', 'نوح', 'Nouh', 'He called his people for nine hundred and fifty years, built the Ark, and was saved with the believers from the Flood.', 'دعا قومه ألف سنة إلا خمسين عامًا، وصنع السفينة، فنجا مع المؤمنين من الطوفان.', 'Il appela son peuple neuf cent cinquante ans, construisit l’Arche, et fut sauvé du Déluge avec les croyants.', '11:25–48'],
    ['Hud', 'هود', 'Houd', 'Sent to ʿAd, a strong people proud of their towers; they refused, and a cold wind destroyed them.', 'أُرسل إلى عاد، قوم أقوياء اغترّوا بقوّتهم، فكذّبوا فأهلكتهم ريح صرصر.', 'Envoyé à ʿAd, un peuple fort et fier de ses tours ; ils refusèrent, et un vent glacial les anéantit.', '11:50–60'],
    ['Salih', 'صالح', 'Salih', 'Sent to Thamud with the she-camel as a sign; they killed her, and the Cry took them.', 'أُرسل إلى ثمود بالناقة آية، فعقروها فأخذتهم الصيحة.', 'Envoyé à Thamoud avec la chamelle pour signe ; ils la tuèrent, et le Cri les emporta.', '11:61–68'],
    ['Ibrahim', 'إبراهيم', 'Ibrahim', 'The friend of Allah: he broke the idols, was thrown into the fire, and Allah made it cool and safe.', 'خليل الرحمن: كسّر الأصنام، وأُلقي في النار فجعلها الله بردًا وسلامًا.', 'L’ami intime d’Allah : il brisa les idoles, fut jeté au feu, et Allah le rendit frais et sûr.', '21:51–70'],
    ['Lut', 'لوط', 'Lout', 'He called his people away from their indecency; they mocked him, and their towns were overturned.', 'نهى قومه عن الفاحشة فسخروا منه، فجعل الله عاليها سافلها.', 'Il détourna son peuple de sa turpitude ; ils se moquèrent, et leurs cités furent renversées.', '11:77–83'],
    ['Ismaʿil', 'إسماعيل', 'Ismaïl', 'The patient son who said: “Father, do as you are commanded”; with his father he raised the Kaʿba.', 'الابن الصابر الذي قال: «يَا أَبَتِ افْعَلْ مَا تُؤْمَرُ»، ورفع مع أبيه قواعد الكعبة.', 'Le fils patient qui dit : « Père, fais ce qui t’est ordonné » ; avec son père il éleva la Kaʿba.', '37:101–107'],
    ['Ishaq', 'إسحاق', 'Ishaq', 'The son given to Ibrahim and Sara in old age, a prophet among the righteous.', 'بشّر الله به إبراهيم وسارة على الكبر، نبيًّا من الصالحين.', 'Le fils accordé à Ibrahim et Sara dans leur vieillesse, un prophète parmi les vertueux.', '37:112–113'],
    ['Yaʿqub', 'يعقوب', 'Yaʿqoub', 'He lost Yusuf and kept “beautiful patience”, never losing hope in Allah’s mercy.', 'فقد يوسف فصبر «صَبْرٌ جَمِيلٌ»، ولم ييأس من روح الله.', 'Il perdit Youssouf et garda une « belle patience », sans jamais désespérer de la miséricorde d’Allah.', '12:83–87'],
    ['Yusuf', 'يوسف', 'Youssouf', 'Thrown in a well, sold, tempted and imprisoned, he became treasurer of Egypt and forgave his brothers.', 'أُلقي في البئر، وبيع، وفُتن، وسُجن، ثم صار على خزائن مصر وعفا عن إخوته.', 'Jeté dans un puits, vendu, tenté et emprisonné, il devint trésorier d’Égypte et pardonna à ses frères.', '12:4–101'],
    ['Ayyub', 'أيوب', 'Ayyoub', 'Tested in his body, wealth and family, he was patient and only said: “Harm has touched me, and You are the Most Merciful.”', 'ابتُلي في جسده وماله وأهله فصبر، وقال: «أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ».', 'Éprouvé dans son corps, ses biens et sa famille, il fut patient et dit seulement : « Le mal m’a touché, et Tu es le plus Miséricordieux. »', '21:83–84'],
    ['Shuʿayb', 'شعيب', 'Chouʿayb', 'Sent to Madyan, who cheated in weights and measures; he called them to fair trade.', 'أُرسل إلى مدين، وكانوا يطفّفون المكيال والميزان، فدعاهم إلى العدل.', 'Envoyé à Madyan, qui trichait sur les poids et mesures ; il les appela à l’équité.', '11:84–95'],
    ['Musa', 'موسى', 'Moussa', 'Raised in Pharaoh’s palace, spoken to by Allah, he led the Children of Israel through the parted sea.', 'نشأ في قصر فرعون، وكلّمه الله، وعبر ببني إسرائيل البحر حين انفلق.', 'Élevé au palais de Pharaon, Allah lui parla, et il fit traverser la mer fendue aux fils d’Israël.', '28:3–43'],
    ['Harun', 'هارون', 'Haroun', 'Musa’s brother and helper, eloquent of tongue, made a prophet at his brother’s request.', 'أخو موسى ووزيره، أفصح منه لسانًا، جعله الله نبيًّا بدعوة أخيه.', 'Le frère et l’aide de Moussa, à la langue éloquente, fait prophète à la demande de son frère.', '20:29–36'],
    ['Dhu al-Kifl', 'ذو الكفل', 'Dhou al-Kifl', 'Named among the patient and the best.', 'ذكره الله في الصابرين ومن الأخيار.', 'Cité parmi les patients et les meilleurs.', '21:85–86'],
    ['Dawud', 'داود', 'Daoud', 'He killed Jalut as a young man, was given the Zabur, kingship and wisdom; the mountains glorified Allah with him.', 'قتل جالوت شابًّا، وآتاه الله الزبور والملك والحكمة، وسبّحت معه الجبال.', 'Jeune, il tua Jalout ; il reçut le Zabour, la royauté et la sagesse ; les montagnes glorifiaient Allah avec lui.', '34:10–11'],
    ['Sulayman', 'سليمان', 'Soulayman', 'Given a kingdom like no other: the wind, the jinn, the speech of birds and ants; and he remained thankful.', 'آتاه الله ملكًا لا ينبغي لأحد من بعده: الريح والجن ومنطق الطير والنمل، فبقي شاكرًا.', 'Il reçut un royaume sans pareil : le vent, les djinns, le langage des oiseaux et des fourmis ; et il resta reconnaissant.', '27:15–44'],
    ['Ilyas', 'إلياس', 'Ilyas', 'He called his people away from worshipping the idol Baʿl.', 'دعا قومه إلى ترك عبادة بعل.', 'Il détourna son peuple de l’adoration de l’idole Baʿl.', '37:123–132'],
    ['al-Yasaʿ', 'اليسع', 'al-Yasaʿ', 'Named among the best and those favoured above the worlds.', 'ذكره الله من الأخيار، وممن فضّلهم على العالمين.', 'Cité parmi les meilleurs et ceux favorisés au-dessus des mondes.', '6:86'],
    ['Yunus', 'يونس', 'Younous', 'He left his people in anger, was swallowed by the whale, and called from the darkness: “There is no god but You, glory be to You; I was among the wrongdoers.”', 'خرج مغاضبًا، فالتقمه الحوت، فنادى في الظلمات: «لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ».', 'Il quitta son peuple en colère, fut avalé par la baleine, et appela dans les ténèbres : « Pas de divinité sauf Toi, gloire à Toi ; j’étais parmi les injustes. »', '21:87–88'],
    ['Zakariyya', 'زكريا', 'Zakariya', 'Old, with a barren wife, he called his Lord in secret and was given Yahya.', 'دعا ربه نداءً خفيًّا وقد كبر وامرأته عاقر، فوهب له يحيى.', 'Âgé, avec une épouse stérile, il appela son Seigneur en secret et reçut Yahya.', '19:2–11'],
    ['Yahya', 'يحيى', 'Yahya', 'Given wisdom as a child, gentle, pure and dutiful to his parents.', 'آتاه الله الحكم صبيًّا، وكان حنانًا وزكاة وبرًّا بوالديه.', 'Il reçut la sagesse enfant ; doux, pur et bon envers ses parents.', '19:12–15'],
    ['ʿIsa', 'عيسى', 'ʿIssa', 'Born of Maryam without a father, he spoke in the cradle: “I am the servant of Allah.” Allah raised him up, and he will return.', 'وُلد من مريم بلا أب، وتكلّم في المهد: «إِنِّي عَبْدُ اللَّهِ». رفعه الله إليه، وسينزل في آخر الزمان.', 'Né de Maryam sans père, il parla au berceau : « Je suis le serviteur d’Allah. » Allah l’éleva à Lui, et il reviendra.', '19:16–36'],
    ['Muhammad ﷺ', 'محمد ﷺ', 'Mouhammad ﷺ', 'The Seal of the Prophets, sent as a mercy to the worlds, with the Quran for all people.', 'خاتم النبيين، أُرسل رحمةً للعالمين، بالقرآن للناس كافة.', 'Le Sceau des prophètes, envoyé comme miséricorde pour les mondes, avec le Coran pour tous les hommes.', '33:40']
];

const DOC = {
    lead: t('Twenty-five prophets are named in the Quran. Their stories are told “so that We make your heart firm by them” (11:120): each one a lesson in faith, patience or trust.',
        'ذكر القرآن خمسة وعشرين نبيًّا ورسولًا بأسمائهم، وقصّ قصصهم «مَا نُثَبِّتُ بِهِ فُؤَادَكَ» (هود: ١٢٠): كل قصة درس في الإيمان أو الصبر أو التوكل.',
        'Vingt-cinq prophètes sont nommés dans le Coran. Leurs histoires sont racontées « pour raffermir par elles ton cœur » (11:120) : chacune une leçon de foi, de patience ou de confiance.'),
    sections: [
        {
            id: 'faith', icon: 'groups', title: t('We believe in all of them', 'نؤمن بهم جميعًا', 'Nous croyons en eux tous'),
            blocks: [
                { verse: [2, 285, 285] },
                H('“The prophets are brothers of different mothers: their mothers differ, and their religion is one.”',
                    '«وَالْأَنْبِيَاءُ إِخْوَةٌ لِعَلَّاتٍ، أُمَّهَاتُهُمْ شَتَّى، وَدِينُهُمْ وَاحِدٌ».',
                    '« Les prophètes sont des frères de mères différentes : leurs mères diffèrent, et leur religion est une. »',
                    t('Bukhari 3443', 'البخاري ٣٤٤٣', 'Boukhari 3443')),
                { p: t('Eighteen of them are named together in Surah al-Anʿam (6:83–86); the rest elsewhere in the Quran. Five are “the resolute”: Nuh, Ibrahim, Musa, ʿIsa and Muhammad ﷺ (46:35, 33:7).',
                    'ذُكر ثمانية عشر منهم في موضع واحد من سورة الأنعام (٦:٨٣–٨٦)، والباقون في مواضع أخرى. وأولو العزم منهم خمسة: نوح وإبراهيم وموسى وعيسى ومحمد ﷺ (٤٦:٣٥، ٣٣:٧).',
                    'Dix-huit d’entre eux sont nommés ensemble dans la sourate al-Anʿam (6:83–86) ; les autres ailleurs dans le Coran. Cinq sont « les résolus » : Nouh, Ibrahim, Moussa, ʿIssa et Mouhammad ﷺ (46:35, 33:7).') }
            ]
        },
        {
            id: 'stories', icon: 'auto_stories', title: t('The twenty-five, in order', 'الخمسة والعشرون بالترتيب', 'Les vingt-cinq, dans l’ordre'),
            blocks: [
                { steps: P.map(([en, ar, fr, sen, sar, sfr, w]) => ({
                    title: t(en, ar, fr),
                    text: t(`${sen} (${w})`, `${sar} (${w})`, `${sfr} (${w})`)
                })) }
            ]
        },
        {
            id: 'lessons', icon: 'lightbulb', title: t('What they teach', 'ماذا نتعلم منهم؟', 'Ce qu’ils enseignent'),
            blocks: [
                { cards: [
                    { icon: 'undo', title: t('Repentance', 'التوبة', 'Le repentir'), text: t('Adam and Yunus: whoever slips and returns finds Allah forgiving.', 'آدم ويونس: من زلّ ثم رجع وجد الله توابًا.', 'Adam et Younous : qui fauta puis revient trouve Allah pardonnant.') },
                    { icon: 'hourglass_bottom', title: t('Patience', 'الصبر', 'La patience'), text: t('Ayyub, Yaʿqub and Yusuf: relief comes after the long night.', 'أيوب ويعقوب ويوسف: الفرج يأتي بعد الليل الطويل.', 'Ayyoub, Yaʿqoub et Youssouf : le soulagement vient après la longue nuit.') },
                    { icon: 'campaign', title: t('Calling with gentleness', 'الدعوة بالحسنى', 'Appeler avec douceur'), text: t('Nuh, Hud and Salih called their people for years, kindly.', 'نوح وهود وصالح دعوا أقوامهم سنين بلطف.', 'Nouh, Houd et Salih ont appelé leur peuple des années, avec bienveillance.') },
                    { icon: 'favorite', title: t('Gratitude', 'الشكر', 'La gratitude'), text: t('Dawud and Sulayman: power and wealth kept them thankful.', 'داود وسليمان: لم يُنسهما الملك والقوة الشكر.', 'Daoud et Soulayman : la puissance et la richesse les ont gardés reconnaissants.') },
                    { icon: 'family_restroom', title: t('Family', 'الأسرة', 'La famille'), text: t('Ibrahim and Ismaʿil, Zakariyya and Yahya: faith passed from parent to child.', 'إبراهيم وإسماعيل، وزكريا ويحيى: إيمان ينتقل من الآباء إلى الأبناء.', 'Ibrahim et Ismaïl, Zakariya et Yahya : la foi transmise du parent à l’enfant.') },
                    { icon: 'balance', title: t('Honesty', 'الأمانة', 'L’honnêteté'), text: t('Shuʿayb: fair measure is part of faith.', 'شعيب: الوفاء في الكيل من الإيمان.', 'Chouʿayb : la juste mesure fait partie de la foi.') }
                ] },
                H('“No servant should say: I am better than Yunus son of Matta.”',
                    '«لَا يَنْبَغِي لِعَبْدٍ أَنْ يَقُولَ: أَنَا خَيْرٌ مِنْ يُونُسَ بْنِ مَتَّى».',
                    '« Aucun serviteur ne doit dire : je suis meilleur que Younous fils de Matta. »',
                    t('Bukhari 3395', 'البخاري ٣٣٩٥', 'Boukhari 3395')),
                { links: [
                    { href: '/shakhsiyyat-min-al-quran-was-sunna/', icon: 'person_search', label: t('Figures of the Quran and Sunnah', 'شخصيات من القرآن والسنة', 'Figures du Coran et de la Sunna') },
                    { href: '/as-sira-an-nabawiyya/', icon: 'mosque', label: t('The Sira', 'السيرة النبوية', 'La Sira') }
                ] }
            ]
        }
    ]
};

makeGuideApp('anbiya', DOC, { ar: 'قصص الأنبياء', en: 'Stories of the prophets', fr: 'Histoires des prophètes' }, { saveProgress });
