import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Visiting graves: why it is recommended, what to say, the manners, what is forbidden (sitting on graves, praying
// towards them, taking them as mosques, travelling for them), and women visiting. Hadith numbers checked in
// /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Visiting the graves softens the heart and reminds us of the Hereafter, and it is a gift to the dead: a greeting and a duʿa for them. The Sunnah shows what to say, and what not to do.',
        'زيارة القبور ترقّق القلب وتذكّر بالآخرة، وهي هدية للأموات: سلام ودعاء لهم. وقد بيّنت السنة ما يُقال وما لا يُفعل.',
        'Visiter les tombes adoucit le cœur et rappelle l’au-delà, et c’est un cadeau pour les morts : une salutation et une invocation pour eux. La Sunna montre quoi dire, et quoi ne pas faire.'),
    sections: [
        {
            id: 'why', icon: 'grass', title: t('Why visit', 'لماذا نزور', 'Pourquoi visiter'),
            blocks: [
                H('“I had forbidden you from visiting graves; now visit them.” Other narrations add: “for they remind you of death”, “of the Hereafter”.',
                    '«نَهَيْتُكُمْ عَنْ زِيَارَةِ الْقُبُورِ فَزُورُوهَا».',
                    '« Je vous avais interdit de visiter les tombes ; à présent, visitez-les. » D’autres versions ajoutent : « car elles rappellent la mort », « l’au-delà ».',
                    t('Muslim 977 (Burayda); “death” in Muslim 976, “the Hereafter” in Tirmidhi 1054', 'مسلم ٩٧٧ (بريدة)، و«فإنها تذكّر الموت» في مسلم ٩٧٦، و«تذكّر الآخرة» في الترمذي ١٠٥٤', 'Mouslim 977 (Bourayda) ; « la mort » en Mouslim 976, « l’au-delà » en Tirmidhi 1054')),
                H('“I asked my Lord’s permission to seek forgiveness for my mother and He did not permit me; I asked His permission to visit her grave and He permitted me.” He wept, and made those around him weep.',
                    '«اسْتَأْذَنْتُ رَبِّي أَنْ أَسْتَغْفِرَ لِأُمِّي فَلَمْ يَأْذَنْ لِي، وَاسْتَأْذَنْتُهُ أَنْ أَزُورَ قَبْرَهَا فَأَذِنَ لِي».',
                    '« J’ai demandé à mon Seigneur la permission de demander pardon pour ma mère, et Il ne me l’a pas permis ; je Lui ai demandé la permission de visiter sa tombe, et Il me l’a permis. » Il pleura, et fit pleurer ceux qui l’entouraient.',
                    t('Muslim 976 (Abu Hurayra)', 'مسلم ٩٧٦ (أبو هريرة)', 'Mouslim 976 (Abou Hourayra)'))
            ]
        },
        {
            id: 'say', icon: 'front_hand', title: t('What to say', 'ماذا تقول', 'Quoi dire'),
            blocks: [
                H('He ﷺ taught them to say when they went out to the graves: «السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ لَلَاحِقُونَ، أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ» — Peace be upon you, people of these dwellings, believers and Muslims; we will join you, if Allah wills; I ask Allah for well-being for us and for you.',
                    'كان ﷺ يعلّمهم إذا خرجوا إلى المقابر أن يقولوا: «السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ لَلَاحِقُونَ، أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ».',
                    'Il ﷺ leur apprenait à dire en allant aux tombes : «السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ لَلَاحِقُونَ، أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ» — Paix sur vous, gens de ces demeures, croyants et musulmans ; nous vous rejoindrons, si Allah le veut ; je demande à Allah le salut pour nous et pour vous.',
                    t('Muslim 975 (Burayda)', 'مسلم ٩٧٥ (بريدة)', 'Mouslim 975 (Bourayda)')),
                { p: t('Then make duʿa for the dead by name, facing the qibla or the grave, with hands raised if you wish: forgiveness, mercy, light in the grave. The Prophet ﷺ went out at night to al-Baqiʿ and prayed for its people (Muslim 974).',
                    'ثم ادعُ للميت باسمه، مستقبلًا القبلة أو القبر، رافعًا يديك إن شئت: بالمغفرة والرحمة والنور في القبر. وقد كان ﷺ يخرج ليلًا إلى البقيع فيدعو لأهله (مسلم ٩٧٤).',
                    'Puis invoque pour le mort par son nom, face à la qibla ou à la tombe, les mains levées si tu veux : le pardon, la miséricorde, la lumière dans la tombe. Le Prophète ﷺ sortait la nuit vers al-Baqiʿ et priait pour ses habitants (Mouslim 974).') }
            ]
        },
        {
            id: 'manners', icon: 'checklist', title: t('Manners', 'الآداب', 'Les bonnes manières'),
            blocks: [
                { list: [
                    t('Go to remember and to pray for them, not to ask anything of them.', 'زُر لتتذكّر وتدعو لهم، لا لتطلب منهم شيئًا.', 'Va pour te souvenir et prier pour eux, non pour leur demander quoi que ce soit.'),
                    t('Walk between the graves with care, without stepping on them; take off your shoes if the ground allows.', 'امشِ بين القبور برفق ولا تطأها، واخلع نعليك إن تيسّر.', 'Marche entre les tombes avec précaution, sans marcher dessus ; ôte tes chaussures si le sol le permet.'),
                    t('Speak little, and of the Hereafter; no laughter or idle talk.', 'أقلّ الكلام، واجعله في الآخرة، بلا ضحك ولا لغو.', 'Parle peu, et de l’au-delà ; pas de rires ni de bavardages.'),
                    t('The grave itself stays simple: raised no more than a hand-span, without building or decoration. ʿAli was sent “not to leave a raised grave without levelling it” (Muslim 969).', 'ويبقى القبر بسيطًا: مرتفعًا قدر شبر، بلا بناء ولا زخرفة. وقد بُعث علي «أَلَّا يَدَعَ قَبْرًا مُشْرِفًا إِلَّا سَوَّاهُ» (مسلم ٩٦٩).', 'La tombe reste simple : surélevée d’un empan au plus, sans construction ni décoration. ʿAli fut envoyé pour « ne laisser aucune tombe surélevée sans l’aplanir » (Mouslim 969).')
                ] }
            ]
        },
        {
            id: 'forbidden', icon: 'block', title: t('What is not done', 'ما لا يُفعل', 'Ce qui ne se fait pas'),
            blocks: [
                H('“Do not sit on the graves, and do not pray towards them.”', '«لَا تَجْلِسُوا عَلَى الْقُبُورِ وَلَا تُصَلُّوا إِلَيْهَا».', '« Ne vous asseyez pas sur les tombes et ne priez pas en leur direction. »', t('Muslim 972 (Abu Marthad al-Ghanawi)', 'مسلم ٩٧٢ (أبو مرثد الغنوي)', 'Mouslim 972 (Abou Marthad al-Ghanawi)')),
                H('In his last illness he said: “May Allah curse the Jews and the Christians: they took the graves of their prophets as places of worship.”', 'قال في مرضه الذي مات فيه: «لَعَنَ اللَّهُ الْيَهُودَ وَالنَّصَارَى، اتَّخَذُوا قُبُورَ أَنْبِيَائِهِمْ مَسْجِدًا».', 'Dans sa dernière maladie, il dit : « Qu’Allah maudisse les juifs et les chrétiens : ils ont pris les tombes de leurs prophètes comme lieux de culte. »', t('Bukhari 1330 (ʿAʾisha)', 'البخاري ١٣٣٠ (عائشة)', 'Boukhari 1330 (ʿAʾicha)')),
                { list: [
                    t('Calling on the dead, asking them for help or children, vowing or sacrificing to them: this is shirk (see the tawhid page).', 'دعاء الأموات والاستغاثة بهم وطلب الولد منهم والنذر والذبح لهم: من الشرك (انظر صفحة التوحيد).', 'Invoquer les morts, leur demander secours ou des enfants, leur faire des vœux ou des sacrifices : c’est du shirk (voir la page du tawhid).'),
                    t('Touching or kissing graves for blessing, circling them, lighting candles on them.', 'التمسح بالقبور وتقبيلها للبركة، والطواف بها، وإيقاد السرج عليها.', 'Toucher ou embrasser les tombes pour la bénédiction, tourner autour, y allumer des bougies.'),
                    t('Travelling specially to visit a grave: “Journeys are not undertaken except to three mosques” (Bukhari 1189). Visiting the graves of your own town, or the Prophet’s ﷺ when you are in Medina, is a different matter.', 'شدّ الرحال لزيارة قبر: «لَا تُشَدُّ الرِّحَالُ إِلَّا إِلَى ثَلَاثَةِ مَسَاجِدَ» (البخاري ١١٨٩). أما زيارة قبور بلدك، أو السلام على النبي ﷺ إذا كنت في المدينة، فأمر آخر.', 'Voyager spécialement pour visiter une tombe : « On n’entreprend de voyage que vers trois mosquées » (Boukhari 1189). Visiter les tombes de sa ville, ou saluer le Prophète ﷺ quand on est à Médine, est autre chose.'),
                    t('Wailing, tearing clothes, or fixed annual “visits” with rituals not from the Sunnah.', 'النياحة وشقّ الجيوب، والزيارات السنوية المحددة بطقوس ليست من السنة.', 'Les lamentations, déchirer ses vêtements, ou des « visites » annuelles fixes avec des rites qui ne viennent pas de la Sunna.')
                ] },
                { links: [{ href: '/at-tawhid/', icon: 'looks_one', label: t('Tawhid and its opposite', 'التوحيد', 'Le tawhid et son contraire') }] }
            ]
        },
        {
            id: 'women', icon: 'woman', title: t('Women visiting graves', 'زيارة النساء للقبور', 'Les femmes et la visite des tombes'),
            blocks: [
                { p: t('The scholars differ. Many allow it occasionally, with patience and without wailing: ʿAʾisha asked the Prophet ﷺ what to say at the graves and he taught her (Muslim 974), and she visited the grave of her brother. Others dislike it, citing the hadith that curses women who visit graves often (Tirmidhi 1056), which at-Tirmidhi said some scholars understood as before the permission was given.',
                    'اختلف العلماء: فأجازه كثيرون أحيانًا مع الصبر وترك النياحة، فقد سألت عائشة النبي ﷺ ماذا تقول عند القبور فعلّمها (مسلم ٩٧٤)، وزارت قبر أخيها. وكرهه آخرون لحديث لعن زوّارات القبور (الترمذي ١٠٥٦)، وذكر الترمذي أن بعض أهل العلم حملوه على ما قبل الترخيص.',
                    'Les savants divergent. Beaucoup le permettent occasionnellement, avec patience et sans lamentations : ʿAʾicha demanda au Prophète ﷺ quoi dire aux tombes et il le lui apprit (Mouslim 974), et elle visita la tombe de son frère. D’autres le déconseillent, citant le hadith qui maudit les femmes qui visitent souvent les tombes (Tirmidhi 1056), qu’at-Tirmidhi dit que certains savants comprenaient comme antérieur à la permission.') },
                { links: [{ href: '/al-janaza/', icon: 'deceased', label: t('The funeral', 'الجنازة', 'Les funérailles') }, { href: '/al-qabr-wal-barzakh/', icon: 'hourglass_empty', label: t('The grave and the Barzakh', 'القبر والبرزخ', 'La tombe et le Barzakh') }, { href: '/dhikr-al-mawt/', icon: 'hourglass_bottom', label: t('Remembering death', 'ذكر الموت', 'Se rappeler la mort') }] }
            ]
        }
    ]
};

makeGuideApp('ziyara', DOC, { ar: 'زيارة القبور', en: 'Visiting graves', fr: 'Visiter les tombes' }, { saveProgress });
