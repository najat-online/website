import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Sorcery and fortune-telling (السحر والكهانة): their ruling, the forms they take today (horoscopes, amulets,
// omens), protection by the adhkar, and healing by the lawful ruqya, never by going to a sorcerer.
const DOC = {
    lead: t('The unseen belongs to Allah alone, and no harm reaches anyone except by His permission. Whoever holds to this has nothing to fear from sorcerers, and no need of fortune-tellers.',
        'الغيب لله وحده، ولا يضرّ أحدٌ أحداً إلا بإذنه. فمن تمسّك بهذا لم يخف من ساحر، ولم يحتج إلى كاهن.',
        'L’invisible n’appartient qu’à Allah, et nul mal n’atteint quiconque sans Sa permission. Qui s’y tient n’a rien à craindre des sorciers, ni besoin des devins.'),
    sections: [
        {
            id: 'sihr', icon: 'crisis_alert', title: t('Sorcery', 'السحر', 'La sorcellerie'),
            blocks: [
                { verse: [2, 102] },
                { p: t('Sorcery is one of the seven that destroy (Bukhari 2766). It is real, but it harms only by the permission of Allah, and “the sorcerer will not succeed wherever he comes” (20:69).', 'السحر من السبع الموبقات (البخاري ٢٧٦٦)، وهو حقيقة، لكنه لا يضرّ إلا بإذن الله، و«لَا يُفْلِحُ السَّاحِرُ حَيْثُ أَتَىٰ» (طه: ٦٩).', 'La sorcellerie est l’un des sept péchés destructeurs (Boukhari 2766). Elle est réelle, mais ne nuit qu’avec la permission d’Allah, et « le sorcier ne réussit pas, où qu’il aille » (20:69).') }
            ]
        },
        {
            id: 'kahana', icon: 'visibility', title: t('Fortune-tellers and horoscopes', 'الكهّان والأبراج', 'Les devins et les horoscopes'),
            blocks: [
                { verse: [27, 65] },
                { hadith: { text: t('“Whoever goes to a fortune-teller and asks him about anything, his prayer is not accepted for forty nights.”', '«مَنْ أَتَى عَرَّافًا فَسَأَلَهُ عَنْ شَيْءٍ، لَمْ تُقْبَلْ لَهُ صَلَاةٌ أَرْبَعِينَ لَيْلَةً».', '« Celui qui va voir un devin et l’interroge sur quoi que ce soit, sa prière n’est pas acceptée quarante nuits. »'), ref: t('Muslim 2230', 'مسلم ٢٢٣٠', 'Mouslim 2230') } },
                { hadith: { text: t('“Whoever goes to a soothsayer and believes what he says… has disowned what was sent down to Muhammad.”', '«مَنْ أَتَى كَاهِنًا فَصَدَّقَهُ بِمَا يَقُولُ… فَقَدْ بَرِئَ مِمَّا أُنْزِلَ عَلَى مُحَمَّدٍ».', '« Celui qui va voir un devin et croit ce qu’il dit… a renié ce qui a été révélé à Muhammad. »'), ref: t('Abu Dawud 3904 (Abu Hurayra)', 'أبو داود ٣٩٠٤ (أبو هريرة)', 'Abou Dawoud 3904 (Abou Hourayra)') } },
                { list: [
                    t('Reading palms, cups or cards, and “spiritual” readers on screens are fortune-telling under new names.', 'قراءة الكف والفنجان والورق، و«الروحانيون» على الشاشات: كهانة بأسماء جديدة.', 'Lire les lignes de la main, le marc de café ou les cartes, et les voyants « spirituels » sur écran : c’est la divination sous de nouveaux noms.'),
                    t('Horoscopes and the stars as signs of fate: “Whoever takes a branch of knowledge from the stars has taken a branch of sorcery” (Abu Dawud 3905). Astronomy for times and directions is lawful.', 'الأبراج والنجوم دليلاً على الأقدار: «مَنِ اقْتَبَسَ عِلْمًا مِنَ النُّجُومِ اقْتَبَسَ شُعْبَةً مِنَ السِّحْرِ» (أبو داود ٣٩٠٥). أما علم الفلك للمواقيت والاتجاهات فمباح.', 'Les horoscopes et les astres comme signes du destin : « Qui tire une science des étoiles tire une branche de la sorcellerie » (Abou Dawoud 3905). L’astronomie pour les heures et les directions est licite.'),
                    t('Reading them “for fun” is still asking them: leave it.', 'وقراءتها «للتسلية» سؤال لهم أيضاً، فدعها.', 'Les lire « pour s’amuser », c’est encore les consulter : laissez cela.')] }
            ]
        },
        {
            id: 'amulets', icon: 'block', title: t('Amulets and omens', 'التمائم والتطيّر', 'Les amulettes et les présages'),
            blocks: [
                { list: [
                    t('“Spells, amulets and love-charms are shirk” (Abu Dawud 3883): the blue eye, the hand, the horseshoe, the knotted thread. The spells meant are those with shirk; the ruqya by the Quran is lawful.', '«إِنَّ الرُّقَى وَالتَّمَائِمَ وَالتِّوَلَةَ شِرْكٌ» (أبو داود ٣٨٨٣): كالخرزة الزرقاء والكف وحدوة الحصان والخيط المعقود. والمراد الرقى الشركية، أما الرقية بالقرآن فمشروعة.', '« Les incantations, les amulettes et les philtres sont du shirk » (Abou Dawoud 3883) : l’œil bleu, la main, le fer à cheval, le fil noué. Il s’agit des incantations d’association ; la roqya par le Coran est licite.'),
                    t('Omens: a number, a day, a bird, a black cat. “No contagion by itself and no evil omen” (Bukhari 5757); “Taking omens is shirk” (Abu Dawud 3910).', 'التشاؤم برقم أو يوم أو طائر أو قطة سوداء: «لَا عَدْوَى وَلَا طِيَرَةَ» (البخاري ٥٧٥٧)، و«الطِّيَرَةُ شِرْكٌ» (أبو داود ٣٩١٠).', 'Les présages : un nombre, un jour, un oiseau, un chat noir. « Pas de contagion par elle-même ni de mauvais présage » (Boukhari 5757) ; « Tirer des présages est du shirk » (Abou Dawoud 3910).')] },
                { tip: t('Instead of the omen, the good word: he ﷺ liked optimism — a good word that gives hope (Bukhari 5756). Then trust in Allah and go on.', 'وبدل التشاؤم الفأل الحسن: كان ﷺ يعجبه الفأل، الكلمة الطيبة (البخاري ٥٧٥٦). ثم توكّل على الله وامضِ.', 'Au lieu du présage, la bonne parole : il ﷺ aimait l’optimisme, une bonne parole qui donne espoir (Boukhari 5756). Puis remettez-vous à Allah et continuez.'), icon: 'sentiment_satisfied' }
            ]
        },
        {
            id: 'protect', icon: 'shield', title: t('Protection', 'التحصّن', 'La protection'),
            blocks: [
                { list: [
                    t('The adhkar of morning and evening, said with certainty.', 'أذكار الصباح والمساء، تقولها بيقين.', 'Les invocations du matin et du soir, dites avec certitude.'),
                    t('Ayat al-Kursi before sleep: a guardian from Allah stays with you until morning (Bukhari 2311).', 'آية الكرسي عند النوم: لا يزال عليك من الله حافظ حتى تصبح (البخاري ٢٣١١).', 'Ayat al-Kursi avant de dormir : un gardien d’Allah reste avec vous jusqu’au matin (Boukhari 2311).'),
                    t('The last two verses of al-Baqara at night suffice you (Bukhari 5009).', 'الآيتان من آخر سورة البقرة في ليلة كفتاه (البخاري ٥٠٠٩).', 'Les deux derniers versets d’al-Baqara la nuit vous suffisent (Boukhari 5009).'),
                    t('Al-Ikhlas, al-Falaq and al-Nas, three times morning and evening.', 'الإخلاص والمعوّذتان ثلاثاً صباحاً ومساءً.', 'Al-Ikhlas, al-Falaq et an-Nas, trois fois matin et soir.'),
                    t('“Whoever eats seven ʿajwa dates in the morning, neither poison nor sorcery will harm him that day” (Bukhari 5445).', '«مَنْ تَصَبَّحَ كُلَّ يَوْمٍ سَبْعَ تَمَرَاتٍ عَجْوَةً لَمْ يَضُرَّهُ فِي ذَلِكَ الْيَوْمِ سُمٌّ وَلَا سِحْرٌ» (البخاري ٥٤٤٥).', '« Celui qui mange chaque matin sept dattes ʿajwa, ni poison ni sorcellerie ne lui nuiront ce jour-là » (Boukhari 5445).')] },
                { links: [{ href: '/adhkar-as-sabah-wal-masa/', icon: 'wb_twilight', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Invocations du matin et du soir') }, { href: '/tafsir-ayat-al-kursi/', icon: 'shield', label: t('Ayat al-Kursi', 'آية الكرسي', 'Ayat al-Kursi') }] }
            ]
        },
        {
            id: 'heal', icon: 'healing', title: t('Healing', 'العلاج', 'La guérison'),
            blocks: [
                { p: t('Sorcery is undone by the Quran and supplication, and by doctors for what is of the body. Undoing it by another sorcerer is forbidden: asked about it, he ﷺ said: “It is the work of Satan” (Abu Dawud 3868).', 'يُحلّ السحر بالقرآن والدعاء، وبالطبيب فيما هو من البدن. أما حلّه بسحر مثله فحرام: سُئل ﷺ عن النُّشرة فقال: «هُوَ مِنْ عَمَلِ الشَّيْطَانِ» (أبو داود ٣٨٦٨).', 'La sorcellerie se défait par le Coran et l’invocation, et par le médecin pour ce qui est du corps. La défaire par un autre sorcier est interdit : interrogé à ce sujet, il ﷺ dit : « C’est l’œuvre de Satan » (Abou Dawoud 3868).') },
                { tip: t('Not every pain is sorcery or the evil eye. See a doctor too, and do not let suspicion of relatives or neighbours poison your heart.', 'ليس كل ألم سحراً أو عيناً. راجع الطبيب أيضاً، ولا تدع الظنون بالأقارب والجيران تفسد قلبك.', 'Toute douleur n’est pas sorcellerie ou mauvais œil. Voyez aussi un médecin, et ne laissez pas les soupçons envers proches et voisins empoisonner votre cœur.'), icon: 'health_and_safety' },
                { links: [{ href: '/at-tawhid/', icon: 'looks_one', label: t('Tawhid and its opposite', 'التوحيد', 'Le tawhid et son contraire') }, { href: '/ar-ruqya-ash-shariyya/', icon: 'healing', label: t('The lawful ruqya', 'الرقية الشرعية', 'La roqya légale') }, { href: '/salat-at-tawba/', icon: 'restart_alt', label: t('The prayer of repentance', 'صلاة التوبة', 'La prière du repentir') }] }
            ]
        }
    ]
};

makeGuideApp('sihr', DOC, { ar: 'السحر والكهانة', en: 'Sorcery and fortune-telling', fr: 'Sorcellerie et divination' }, { saveProgress });
