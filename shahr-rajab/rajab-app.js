import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The month of Rajab: a sacred month, a daily and a weekly programme of legislated deeds, the road to Ramadan,
// and what is not established about Rajab. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const V = (...r) => ({ verse: r });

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
                { tip: t('Sheets titled «ذكر شهر رجب المضاعف» circulate: they put the same words after «الله أكبر», «لا إله إلا الله», the istighfar, the hawqala and the blessings on the Prophet ﷺ. Saying them is good remembrance, but what is reported is the wording above, and nothing ties it to Rajab. The «Rajab duas» shared with them (for provision, for worries, «اللهم اغفر لي ما أنت أعلم به مني») have no authentic source, and several come from Shia books, so they are not here.',
                    'تنتشر صور بعنوان «ذكر شهر رجب المضاعف» تضع هذه الصيغ بعد «الله أكبر» و«لا إله إلا الله» والاستغفار والحوقلة والصلاة على النبي ﷺ: وقولها ذكر حسن، لكن الوارد هو اللفظ أعلاه، ولا يخصّ رجب. و«أدعية رجب» المنشورة معها (للرزق، ولتفريج الهموم، و«اللهم اغفر لي ما أنت أعلم به مني») لا أصل صحيح لها، وبعضها من كتب الشيعة، فلم نضعها.',
                    'Des images intitulées «ذكر شهر رجب المضاعف» circulent : elles mettent ces mêmes mots après «الله أكبر», «لا إله إلا الله», la demande de pardon, la hawqala et la prière sur le Prophète ﷺ. Les dire est un bon rappel, mais ce qui est rapporté est la formule ci-dessus, et rien ne la lie à Rajab. Les « invocations de Rajab » partagées avec elles (pour la subsistance, contre les soucis, «اللهم اغفر لي ما أنت أعلم به مني») n’ont pas de source authentique, et plusieurs viennent de livres chiites : elles ne sont pas ici.') },
                { links: [
                    { href: '/al-misbaha/', icon: 'adjust', label: t('The tasbih counter', 'المسبحة', 'Le chapelet') },
                    { href: '/adhkar-as-sabah-wal-masa/', icon: 'contrast', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Invocations du matin et du soir') }
                ] }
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
        }
    ]
};

makeGuideApp('rajab', DOC, { ar: 'شهر رجب', en: 'The month of Rajab', fr: 'Le mois de Rajab' }, { saveProgress });
