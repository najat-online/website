import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The world of the jinn: what the Quran and authentic Sunnah say (created from fire, accountable, believers and
// disbelievers, the qarin), what they can and cannot do, magic in brief, daily protection, and possession,
// healers and charlatans. Sorcery, fortune-tellers and amulets in detail are in /as-sihr-wal-kahana/.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The jinn are real, part of the unseen we believe in. But they are creatures like us, weaker than the believer who remembers Allah. Knowledge removes fear; the adhkar protect.',
        'الجن حقّ، من الغيب الذي نؤمن به. لكنهم مخلوقات مثلنا، أضعف من المؤمن الذاكر لله. العلم يذهب الخوف، والأذكار تحصّن.',
        'Les djinns sont réels, une part de l’invisible auquel nous croyons. Mais ce sont des créatures comme nous, plus faibles que le croyant qui se souvient d’Allah. Le savoir chasse la peur ; les adhkar protègent.'),
    sections: [
        {
            id: 'who', icon: 'local_fire_department', title: t('Who they are', 'من هم؟', 'Qui ils sont'),
            blocks: [
                H('“The angels were created from light, the jinn from a smokeless flame of fire, and Adam from what has been described to you.”',
                    '«خُلِقَتِ الْمَلَائِكَةُ مِنْ نُورٍ، وَخُلِقَ الْجَانُّ مِنْ مَارِجٍ مِنْ نَارٍ، وَخُلِقَ آدَمُ مِمَّا وُصِفَ لَكُمْ».',
                    '« Les anges ont été créés de lumière, les djinns d’une flamme de feu sans fumée, et Adam de ce qui vous a été décrit. »',
                    t('Muslim 2996', 'مسلم ٢٩٩٦', 'Mouslim 2996')),
                { list: [
                    t('Created to worship Allah, like us: “I did not create the jinn and mankind except to worship Me” (51:56). They will be judged.', 'خُلقوا لعبادة الله مثلنا: «وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ» (الذاريات: ٥٦)، وهم محاسَبون.', 'Créés pour adorer Allah, comme nous : « Je n’ai créé les djinns et les hommes que pour qu’ils M’adorent » (51:56). Ils seront jugés.'),
                    t('Among them are believers and disbelievers: some heard the Quran and believed (72:1–2, 46:29–31).', 'منهم المؤمن والكافر: استمع نفر منهم إلى القرآن فآمنوا (الجن: ١–٢، الأحقاف: ٢٩–٣١).', 'Parmi eux, des croyants et des mécréants : certains entendirent le Coran et crurent (72:1–2, 46:29–31).'),
                    t('Iblis is one of them (18:50); the shayatin are the disbelieving jinn who follow him.', 'وإبليس منهم (الكهف: ٥٠)، والشياطين كفرة الجن من أتباعه.', 'Iblis est l’un d’eux (18:50) ; les chayatin sont les djinns mécréants qui le suivent.'),
                    t('“He sees you, he and his tribe, from where you do not see them” (7:27).', '«إِنَّهُ يَرَاكُمْ هُوَ وَقَبِيلُهُ مِنْ حَيْثُ لَا تَرَوْنَهُمْ» (الأعراف: ٢٧).', '« Lui et sa troupe vous voient d’où vous ne les voyez pas » (7:27).')
                ] }
            ]
        },
        {
            id: 'power', icon: 'balance', title: t('What they can and cannot do', 'ما يقدرون عليه وما لا يقدرون', 'Ce qu’ils peuvent et ne peuvent pas'),
            blocks: [
                { list: [
                    t('Each person has a companion jinn, the qarin, who whispers evil; the Prophet’s ﷺ became Muslim and told him only good (Muslim 2814).', 'لكل إنسان قرين من الجن يوسوس بالشر، وقرين النبي ﷺ أسلم فلا يأمره إلا بخير (مسلم ٢٨١٤).', 'Chaque personne a un djinn compagnon, le qarin, qui souffle le mal ; celui du Prophète ﷺ devint musulman et ne lui inspirait que le bien (Mouslim 2814).'),
                    t('“Shaytan runs in the son of Adam like blood” (Bukhari 2038): his weapon is whispering, not force.', '«إِنَّ الشَّيْطَانَ يَجْرِي مِنَ الْإِنْسَانِ مَجْرَى الدَّمِ» (البخاري ٢٠٣٨): سلاحه الوسوسة لا القهر.', '« Satan circule dans le fils d’Adam comme le sang » (Boukhari 2038) : son arme est le murmure, pas la force.'),
                    t('He has no authority over those who believe and trust their Lord (16:99–100); on the Day he will say: “I had no authority over you except that I called you, and you answered me” (14:22).', 'ليس له سلطان على الذين آمنوا وعلى ربهم يتوكّلون (النحل: ٩٩–١٠٠)، وسيقول يوم القيامة: «وَمَا كَانَ لِيَ عَلَيْكُم مِّن سُلْطَانٍ إِلَّا أَن دَعَوْتُكُمْ فَاسْتَجَبْتُمْ لِي» (إبراهيم: ٢٢).', 'Il n’a pas d’emprise sur ceux qui croient et se fient à leur Seigneur (16:99–100) ; au Jour dernier il dira : « Je n’avais sur vous d’autre pouvoir que de vous appeler, et vous m’avez répondu » (14:22).'),
                    t('They do not know the unseen (34:14), and cannot harm anyone except by Allah’s permission (2:102).', 'ولا يعلمون الغيب (سبأ: ١٤)، ولا يضرّون أحدًا إلا بإذن الله (البقرة: ١٠٢).', 'Ils ne connaissent pas l’invisible (34:14), et ne peuvent nuire à personne sans la permission d’Allah (2:102).'),
                    t('Bad dreams come from Shaytan: spit lightly to your left, seek refuge in Allah, and do not tell them to anyone (Bukhari 5747).', 'والحلم المزعج من الشيطان: انفث عن يسارك، واستعذ بالله، ولا تحدّث به أحدًا (البخاري ٥٧٤٧).', 'Les mauvais rêves viennent de Satan : crache légèrement à ta gauche, cherche refuge auprès d’Allah, et ne les raconte à personne (Boukhari 5747).')
                ] }
            ]
        },
        {
            id: 'sihr', icon: 'crisis_alert', title: t('Magic', 'السحر', 'La magie'),
            blocks: [
                { verse: [2, 102, 102] },
                { list: [
                    t('Magic is real and is one of the seven destroying sins (Bukhari 2766). The Prophet ﷺ himself was affected by it, and Allah cured him (Bukhari 5763).', 'السحر حقيقة، وهو من السبع الموبقات (البخاري ٢٧٦٦)، وقد سُحر النبي ﷺ فشفاه الله (البخاري ٥٧٦٣).', 'La magie est réelle et fait partie des sept péchés destructeurs (Boukhari 2766). Le Prophète ﷺ lui-même en fut atteint, et Allah le guérit (Boukhari 5763).'),
                    t('Going to a fortune-teller: “his prayer is not accepted for forty nights” (Muslim 2230); believing him is disbelief in what was revealed (Abu Dawud 3904).', 'إتيان العرّاف: «لَمْ تُقْبَلْ لَهُ صَلَاةٌ أَرْبَعِينَ لَيْلَةً» (مسلم ٢٢٣٠)، وتصديقه كفر بما أُنزل (أبو داود ٣٩٠٤).', 'Aller chez un devin : « sa prière n’est pas acceptée quarante nuits » (Mouslim 2230) ; le croire est mécroire en la révélation (Abou Daoud 3904).')
                ] },
                { links: [{ href: '/as-sihr-wal-kahana/', icon: 'crisis_alert', label: t('Sorcery and fortune-telling', 'السحر والكهانة', 'Sorcellerie et divination') }] }
            ]
        },
        {
            id: 'protect', icon: 'shield', title: t('Daily protection', 'التحصين اليومي', 'La protection quotidienne'),
            blocks: [
                { check: { id: 'jinn.protect', items: [
                    { text: t('Ayat al-Kursi before sleep: a guard from Allah stays with you until morning (Bukhari 2311)', 'آية الكرسي قبل النوم: لا يزال عليك من الله حافظ حتى تصبح (البخاري ٢٣١١)', 'Ayat al-Koursi avant de dormir : un gardien d’Allah reste avec toi jusqu’au matin (Boukhari 2311)') },
                    { text: t('The last two verses of al-Baqara at night: they suffice (Bukhari 5009)', 'خواتيم البقرة في الليل كفتاه (البخاري ٥٠٠٩)', 'Les deux derniers versets d’al-Baqara la nuit : ils suffisent (Boukhari 5009)') },
                    { text: t('al-Ikhlas, al-Falaq and al-Nas three times, blown into the hands and wiped over the body before sleep (Bukhari 5017)', 'الإخلاص والمعوذتان ثلاثًا، تنفث في كفّيك وتمسح جسدك قبل النوم (البخاري ٥٠١٧)', 'al-Ikhlas, al-Falaq et an-Nas trois fois, soufflées dans les mains et passées sur le corps avant de dormir (Boukhari 5017)') },
                    { text: t('«بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ…» three times morning and evening (Abu Dawud 5088)', '«بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ…» ثلاثًا صباحًا ومساءً (أبو داود ٥٠٨٨)', '«بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ…» trois fois matin et soir (Abou Daoud 5088)') },
                    { text: t('Bismillah when entering the toilet: a screen between the jinn and you (al-Tirmidhi 606)', 'البسملة عند دخول الخلاء: ستر بين الجن وعورتك (الترمذي ٦٠٦)', 'Bismillah en entrant aux toilettes : un voile entre les djinns et toi (at-Tirmidhi 606)') },
                    { text: t('Close the doors at night and mention Allah: Shaytan does not open a closed door (Bukhari 3304)', 'أغلق الأبواب ليلًا واذكر اسم الله، فإن الشيطان لا يفتح بابًا مغلقًا (البخاري ٣٣٠٤)', 'Ferme les portes la nuit en mentionnant Allah : Satan n’ouvre pas une porte fermée (Boukhari 3304)') },
                    { text: t('Recite al-Baqara at home: Shaytan flees a house where it is recited (Muslim 780)', 'اقرأ البقرة في بيتك، فإن الشيطان ينفر من البيت الذي تُقرأ فيه (مسلم ٧٨٠)', 'Récite al-Baqara chez toi : Satan fuit la maison où elle est récitée (Mouslim 780)') }
                ] } }
            ]
        },
        {
            id: 'healers', icon: 'report', title: t('Possession, healers and charlatans', 'المسّ والرقاة والمشعوذون', 'Possession, guérisseurs et charlatans'),
            blocks: [
                { list: [
                    t('Most scholars hold that jinn can afflict a person (2:275). But do not blame every illness, sadness or bad luck on jinn: see a doctor first, for body and mind.', 'يرى جمهور العلماء أن الجن قد يمسّ الإنسان (البقرة: ٢٧٥). لكن لا تنسب كل مرض أو حزن أو تعسّر إلى الجن: راجع الطبيب أولًا، للجسد والنفس.', 'La plupart des savants admettent qu’un djinn peut atteindre une personne (2:275). Mais n’attribue pas chaque maladie, tristesse ou malchance aux djinns : vois d’abord un médecin, pour le corps et l’esprit.'),
                    t('You can do ruqya yourself: al-Fatiha, Ayat al-Kursi, the last verses of al-Baqara and the three Quls, with your hand on the pain.', 'تستطيع أن ترقي نفسك: الفاتحة وآية الكرسي وخواتيم البقرة والمعوذات، ويدك على موضع الألم.', 'Tu peux faire la roqya toi-même : al-Fatiha, Ayat al-Koursi, les derniers versets d’al-Baqara et les trois Qoul, la main sur la douleur.'),
                    t('Signs of a charlatan: he asks your mother’s name, wants a piece of your clothing, gives amulets or squares of numbers, mutters unclear words, tells you who “did it to you”, sacrifices animals, or asks for large sums or private meetings with a woman. Leave at once.', 'علامات المشعوذ: يسأل عن اسم أمك، ويطلب قطعة من ثيابك، ويعطي تمائم أو حروزًا فيها أرقام وطلاسم، ويتمتم بكلام غير مفهوم، ويخبرك بمن «سحرك»، ويذبح لغير الله، أو يطلب مبالغ كبيرة أو خلوة بامرأة. اتركه فورًا.', 'Signes d’un charlatan : il demande le nom de ta mère, veut un morceau de ton vêtement, donne des amulettes ou des carrés de chiffres, marmonne des mots incompréhensibles, te dit qui « t’a fait ça », sacrifie des animaux, ou demande de grosses sommes ou un tête-à-tête avec une femme. Pars tout de suite.')
                ] },
                { links: [
                    { href: '/ar-ruqya-ash-shariyya/', icon: 'healing', label: t('Ruqya', 'الرقية الشرعية', 'La roqya') },
                    { href: '/al-hasad-wal-ayn/', icon: 'visibility', label: t('Envy and the evil eye', 'الحسد والعين', 'L’envie et le mauvais œil') },
                    { href: '/al-waswas/', icon: 'psychology', label: t('Waswasa', 'الوسواس', 'Les waswas') },
                    { href: '/al-malaika/', icon: 'flight', label: t('The angels', 'الملائكة', 'Les anges') }
                ] }
            ]
        }
    ]
};

makeGuideApp('jinn', DOC, { ar: 'عالم الجن', en: 'The world of the jinn', fr: 'Le monde des djinns' }, { saveProgress });
