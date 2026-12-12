// Learn the prayer step by step: what comes before it, wudu, the prayer itself (two rakʿas, as Fajr),
// the five daily prayers (each also in full), the pillars and what breaks the prayer, sujud as-sahw, praying
// behind an imam and joining late, and the remembrance after them. Everything said in the prayer is given in
// Arabic, transliteration and meaning; the hadiths are copied from /api/hadith (Bukhari, Muslim, Abu
// Dawud, Ibn Majah — those outside the two Sahihs are graded sahih or hasan there). Where the schools
// differ, the text says so without choosing.
const t = (en, ar, fr) => ({ en, ar, fr });

const ALLAHU_AKBAR = { ar: 'اللَّهُ أَكْبَرُ', latin: 'Allāhu akbar', meaning: t('Allah is the Greatest.', 'الله أكبر من كل شيء.', 'Allah est le plus Grand.') };

export const PARTS = [
    {
        id: 'before', icon: 'checklist', kind: 'text',
        title: t('Before you pray', 'قبل الصلاة', 'Avant de prier'),
        sub: t('Six conditions', 'ستة شروط', 'Six conditions'),
        blocks: [
            { p: t('Prayer is the second pillar of Islam and the first thing a Muslim learns after the testimony of faith. Before praying, make sure of these six things:',
                   'الصلاة الركن الثاني من أركان الإسلام، وأول ما يتعلّمه المسلم بعد الشهادتين. وقبل أن تصلي تأكّد من هذه الأمور الستة:',
                   'La prière est le deuxième pilier de l’islam et la première chose qu’apprend le musulman après l’attestation de foi. Avant de prier, assurez-vous de ces six choses :') },
            { items: [
                { icon: 'water_drop', title: t('Purity', 'الطهارة', 'La pureté'),
                  text: t('Be in a state of wudu (see the next part). After intercourse, or at the end of menstruation or of bleeding after childbirth, a full bath (ghusl) is needed first.',
                          'أن تكون على وضوء (انظر الجزء التالي). وبعد الجنابة، أو انقطاع الحيض أو النفاس، يجب الغسل أولاً.',
                          'Être en état d’ablutions (voir la partie suivante). Après un rapport intime, ou à la fin des règles ou des lochies, il faut d’abord un bain complet (ghousl).') },
                { icon: 'dry_cleaning', title: t('Clean body, clothes and place', 'طهارة البدن والثوب والمكان', 'Corps, vêtements et lieu propres'),
                  text: t('Free of impurities such as urine or blood. Any clean place will do: a mat or a clean floor.',
                          'خالية من النجاسات كالبول والدم. ويصح أي مكان طاهر: سجادة أو أرض نظيفة.',
                          'Sans impuretés comme l’urine ou le sang. Tout lieu propre convient : un tapis ou un sol propre.') },
                { icon: 'checkroom', title: t('Covering', 'ستر العورة', 'Se couvrir'),
                  text: t('A man covers at least from the navel to the knees (and preferably his shoulders); a woman covers her whole body except her face and hands.',
                          'يستر الرجل ما بين السرة والركبة على الأقل، ويُستحب ستر عاتقيه؛ وتستر المرأة جسمها كله إلا الوجه والكفين.',
                          'L’homme couvre au moins du nombril aux genoux (et de préférence les épaules) ; la femme couvre tout son corps sauf le visage et les mains.') },
                { icon: 'explore', title: t('Facing the qibla', 'استقبال القبلة', 'Faire face à la qibla'),
                  text: t('Face the Kaaba in Mecca. The Qibla app shows the direction.', 'أن تتّجه إلى الكعبة في مكة، ويدلّك تطبيق القبلة على الاتجاه.', 'Se tourner vers la Kaaba à La Mecque. L’application Qibla indique la direction.'),
                  link: { href: '/ittijah-al-qibla/', label: t('Qibla', 'القبلة', 'Qibla') } },
                { icon: 'schedule', title: t('The time has come', 'دخول الوقت', 'L’heure est arrivée'),
                  text: t('Each prayer has its time; it is not valid before it. The Prayer times app gives them for your city.', 'لكل صلاة وقت لا تصح قبله، ويعطيك تطبيق مواقيت الصلاة أوقات مدينتك.', 'Chaque prière a son heure ; elle n’est pas valable avant. L’application Horaires de prière les donne pour votre ville.'),
                  link: { href: '/mawaqit-as-salat/', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') } },
                { icon: 'favorite', title: t('Intention', 'النية', 'L’intention'),
                  text: t('Know in your heart which prayer you are about to pray. It does not need to be said aloud.', 'أن تعزم بقلبك على الصلاة التي تصليها، ولا يلزم التلفّظ بها.', 'Savoir dans son cœur quelle prière on va accomplir. Il n’est pas nécessaire de la prononcer.') }
            ] },
            { hadith: t('“Allah does not accept the prayer of one of you who has broken his wudu, until he performs wudu.”',
                        '«لاَ يَقْبَلُ اللَّهُ صَلاَةَ أَحَدِكُمْ إِذَا أَحْدَثَ حَتَّى يَتَوَضَّأَ»',
                        '« Allah n’accepte pas la prière de l’un de vous qui a rompu ses ablutions, jusqu’à ce qu’il les refasse. »'),
              ref: t('Bukhari 6954', 'رواه البخاري (6954)', 'Boukhari 6954') }
        ]
    },
    {
        id: 'wudu', icon: 'water_drop', kind: 'steps',
        title: t('Wudu (ablution)', 'الوضوء', 'Les ablutions (woudou)'),
        sub: t('Eight steps', 'ثماني خطوات', 'Huit étapes'),
        intro: [
            { verse: [5, 6] },
            { hadith: t('ʿUthman called for water, poured it on his hands three times and washed them, then rinsed his mouth and nose, washed his face three times, his arms to the elbows three times, wiped his head, then washed his feet to the ankles three times, and said: the Messenger of Allah ﷺ said, “Whoever performs wudu like this wudu of mine, then prays two rakʿas without his mind wandering, his past sins are forgiven.”',
                        'رأى حُمرانُ عثمانَ بن عفان «دَعَا بِإِنَاءٍ، فَأَفْرَغَ عَلَى كَفَّيْهِ ثَلاَثَ مِرَارٍ فَغَسَلَهُمَا، ثُمَّ أَدْخَلَ يَمِينَهُ فِي الإِنَاءِ فَمَضْمَضَ، وَاسْتَنْشَقَ، ثُمَّ غَسَلَ وَجْهَهُ ثَلاَثًا، وَيَدَيْهِ إِلَى الْمِرْفَقَيْنِ ثَلاَثَ مِرَارٍ، ثُمَّ مَسَحَ بِرَأْسِهِ، ثُمَّ غَسَلَ رِجْلَيْهِ ثَلاَثَ مِرَارٍ إِلَى الْكَعْبَيْنِ، ثُمَّ قَالَ: قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: مَنْ تَوَضَّأَ نَحْوَ وُضُوئِي هَذَا، ثُمَّ صَلَّى رَكْعَتَيْنِ، لاَ يُحَدِّثُ فِيهِمَا نَفْسَهُ، غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ»',
                        'ʿOthman demanda de l’eau, en versa trois fois sur ses mains et les lava, se rinça la bouche et le nez, se lava le visage trois fois, les bras jusqu’aux coudes trois fois, passa les mains mouillées sur sa tête, puis se lava les pieds jusqu’aux chevilles trois fois, et dit : le Messager d’Allah ﷺ a dit : « Qui fait ses ablutions comme celles-ci, puis prie deux rakʿas sans que son esprit ne s’égare, ses péchés passés lui sont pardonnés. »'),
              ref: t('Bukhari 159', 'رواه البخاري (159)', 'Boukhari 159') }
        ],
        steps: [
            { icon: 'favorite', title: t('Intention and Bismillah', 'النية والتسمية', 'Intention et Bismillah'),
              do: t('Intend in your heart to perform wudu, and say:', 'انوِ الوضوء بقلبك، وقل:', 'Ayez l’intention de faire vos ablutions, et dites :'),
              say: [{ ar: 'بِسْمِ اللَّهِ', latin: 'Bismi-llāh', meaning: t('In the name of Allah.', 'باسم الله.', 'Au nom d’Allah.') }] },
            { icon: 'back_hand', title: t('Hands', 'الكفّان', 'Les mains'), times: 3,
              do: t('Wash both hands up to the wrists, between the fingers.', 'اغسل كفّيك إلى الرسغين، وخلّل بين الأصابع.', 'Lavez les deux mains jusqu’aux poignets, entre les doigts.') },
            { icon: 'air', title: t('Mouth and nose', 'المضمضة والاستنشاق', 'Bouche et nez'), times: 3,
              do: t('Take water in your right hand: rinse your mouth, breathe water into your nose and blow it out with the left hand.', 'خذ الماء بيمينك: تمضمض، واستنشق الماء بأنفك، ثم استنثره بيسارك.', 'Prenez de l’eau dans la main droite : rincez-vous la bouche, aspirez l’eau par le nez et rejetez-la avec la main gauche.') },
            { icon: 'face', title: t('Face', 'الوجه', 'Le visage'), times: 3,
              do: t('Wash the whole face: from the hairline to the chin, and from one ear to the other.', 'اغسل الوجه كله: من منابت شعر الرأس إلى الذقن، ومن الأذن إلى الأذن.', 'Lavez tout le visage : de la racine des cheveux au menton, et d’une oreille à l’autre.') },
            { icon: 'front_hand', title: t('Arms', 'اليدان إلى المرفقين', 'Les bras'), times: 3,
              do: t('Wash the right arm from the fingertips up to and including the elbow, then the left.', 'اغسل اليد اليمنى من أطراف الأصابع إلى المرفق مع المرفق، ثم اليسرى.', 'Lavez le bras droit du bout des doigts jusqu’au coude inclus, puis le gauche.') },
            { icon: 'face_retouching_natural', title: t('Head and ears', 'مسح الرأس والأذنين', 'Tête et oreilles'), times: 1,
              do: t('With wet hands, wipe your head from the front to the back of the neck and back again, then wipe the ears inside with the index fingers and behind with the thumbs.', 'امسح رأسك بيديك المبلولتين من مقدّمه إلى قفاه ثم رُدّهما، ثم امسح أذنيك: داخلهما بالسبّابتين وظاهرهما بالإبهامين.', 'Avec les mains mouillées, passez-les sur la tête du front à la nuque et revenez, puis essuyez les oreilles : l’intérieur avec les index, l’arrière avec les pouces.') },
            { icon: 'footprint', title: t('Feet', 'القدمان إلى الكعبين', 'Les pieds'), times: 3,
              do: t('Wash the right foot up to and including the ankle, between the toes, then the left.', 'اغسل القدم اليمنى إلى الكعبين مع الكعبين، وخلّل بين الأصابع، ثم اليسرى.', 'Lavez le pied droit jusqu’à la cheville incluse, entre les orteils, puis le gauche.') },
            { icon: 'auto_awesome', title: t('The testimony after wudu', 'الشهادة بعد الوضوء', 'L’attestation après les ablutions'),
              do: t('When you finish, say:', 'إذا فرغت فقل:', 'Une fois terminé, dites :'),
              say: [{ ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَنَّ مُحَمَّدًا عَبْدُ اللَّهِ وَرَسُولُهُ', latin: 'Ash-hadu an lā ilāha illa-llāh, wa anna Muḥammadan ʿabdu-llāhi wa rasūluh',
                      meaning: t('I bear witness that there is no god but Allah, and that Muhammad is the servant of Allah and His messenger.', 'أشهد أنه لا معبود بحقّ إلا الله، وأن محمداً عبد الله ورسوله.', 'J’atteste qu’il n’y a de dieu qu’Allah, et que Muhammad est le serviteur d’Allah et Son messager.') }],
              hadith: t('“None of you performs wudu thoroughly and then says: I bear witness that there is no god but Allah and that Muhammad is the servant of Allah and His messenger, but the eight gates of Paradise are opened for him; he enters by whichever he wishes.”',
                        '«مَا مِنْكُمْ مِنْ أَحَدٍ يَتَوَضَّأُ فَيُبْلِغُ - أَوْ فَيُسْبِغُ - الْوُضُوءَ ثُمَّ يَقُولُ: أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا عَبْدُ اللَّهِ وَرَسُولُهُ، إِلاَّ فُتِحَتْ لَهُ أَبْوَابُ الْجَنَّةِ الثَّمَانِيَةُ يَدْخُلُ مِنْ أَيِّهَا شَاءَ»',
                        '« Nul d’entre vous ne fait ses ablutions avec soin puis dit : j’atteste qu’il n’y a de dieu qu’Allah et que Muhammad est le serviteur d’Allah et Son messager, sans que les huit portes du Paradis ne lui soient ouvertes ; il entre par celle qu’il veut. »'),
              ref: t('Muslim 234, from ʿUmar', 'رواه مسلم (234) عن عمر', 'Mouslim 234, d’après ʿOmar') }
        ],
        outro: [
            { note: t('Washing each part once is obligatory; three times is the sunna. The order shown is that of the verse.',
                      'غسل كل عضو مرة واحدة واجب، والتثليث سنّة، والترتيب كما في الآية.',
                      'Laver chaque partie une fois est obligatoire ; trois fois est la sunna. L’ordre est celui du verset.') },
            { note: t('Wudu is broken by going to the toilet, passing wind, deep sleep and loss of consciousness.',
                      'وينقض الوضوءَ الخارجُ من السبيلين (البول والغائط والريح)، والنومُ المستغرق، وزوالُ العقل.',
                      'Les ablutions sont annulées par le passage aux toilettes, les gaz, le sommeil profond et la perte de conscience.') }
        ]
    },
    {
        id: 'prayer', icon: 'mosque', kind: 'steps',
        title: t('The prayer, step by step', 'الصلاة خطوة خطوة', 'La prière, pas à pas'),
        sub: t('Two rakʿas, as the Fajr prayer', 'ركعتان، كصلاة الفجر', 'Deux rakʿas, comme la prière de Fajr'),
        intro: [
            { hadith: t('“Pray as you have seen me pray.”', '«صَلُّوا كَمَا رَأَيْتُمُونِي أُصَلِّي»', '« Priez comme vous m’avez vu prier. »'), ref: t('Bukhari 631', 'رواه البخاري (631)', 'Boukhari 631') },
            { hadith: t('To a man who prayed too quickly, the Prophet ﷺ said: “When you stand for prayer, say Allahu akbar, then recite what is easy for you of the Quran, then bow until you are at rest bowing, then rise until you stand straight, then prostrate until you are at rest prostrating, then rise until you are at rest sitting, and do that in all your prayer.”',
                        'وقال النبي ﷺ للرجل الذي لم يُحسن صلاته: «إِذَا قُمْتَ إِلَى الصَّلاَةِ فَكَبِّرْ، ثُمَّ اقْرَأْ مَا تَيَسَّرَ مَعَكَ مِنَ الْقُرْآنِ، ثُمَّ ارْكَعْ حَتَّى تَطْمَئِنَّ رَاكِعًا، ثُمَّ ارْفَعْ حَتَّى تَعْتَدِلَ قَائِمًا، ثُمَّ اسْجُدْ حَتَّى تَطْمَئِنَّ سَاجِدًا، ثُمَّ ارْفَعْ حَتَّى تَطْمَئِنَّ جَالِسًا، وَافْعَلْ ذَلِكَ فِي صَلاَتِكَ كُلِّهَا»',
                        'À un homme qui priait trop vite, le Prophète ﷺ dit : « Quand tu te lèves pour prier, dis Allahou akbar, puis récite ce qui t’est facile du Coran, puis incline-toi jusqu’à être posé dans l’inclinaison, puis relève-toi jusqu’à être bien droit, puis prosterne-toi jusqu’à être posé dans la prosternation, puis relève-toi jusqu’à être posé assis, et fais cela dans toute ta prière. »'),
              ref: t('Bukhari 757', 'رواه البخاري (757)', 'Boukhari 757') }
        ],
        steps: [
            { pose: 'stand', title: t('Stand facing the qibla', 'القيام مستقبلاً القبلة', 'Debout face à la qibla'),
              do: t('Stand upright facing the qibla, your eyes on the place where you will prostrate, with the intention in your heart of the prayer you are praying.',
                    'قف مستقيماً مستقبلاً القبلة، ونظرك إلى موضع سجودك، ناوياً بقلبك الصلاة التي تصليها.',
                    'Tenez-vous droit face à la qibla, le regard vers l’endroit de la prosternation, avec dans le cœur l’intention de la prière que vous accomplissez.') },
            { pose: 'takbir', title: t('Opening takbir', 'تكبيرة الإحرام', 'Le takbir d’ouverture'),
              do: t('Raise your hands to your shoulders or ears and say:', 'ارفع يديك حذو منكبيك أو أذنيك وقل:', 'Levez les mains à hauteur des épaules ou des oreilles et dites :'),
              say: [ALLAHU_AKBAR],
              note: t('From now on, you are in the prayer: no talking, eating or turning away.', 'وبها تدخل في الصلاة: لا كلام ولا أكل ولا التفات.', 'Dès lors vous êtes en prière : ni parole, ni nourriture, ni regard ailleurs.') },
            { pose: 'stand', title: t('Opening supplication', 'دعاء الاستفتاح', 'L’invocation d’ouverture'),
              do: t('Place your right hand over your left (most scholars; the Malikis let them hang) and say quietly:', 'ضع يدك اليمنى على اليسرى (عند الجمهور، ويُرسلهما المالكية) وقل سرّاً:', 'Posez la main droite sur la gauche (selon la majorité ; les malikites les laissent le long du corps) et dites à voix basse :'),
              say: [{ ar: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَٰهَ غَيْرُكَ', latin: 'Subḥānaka-llāhumma wa bi-ḥamdik, wa tabāraka-smuk, wa taʿālā jadduk, wa lā ilāha ghayruk',
                      meaning: t('Glory be to You, O Allah, and praise; blessed is Your name, exalted is Your majesty, and there is no god but You.', 'أنزّهك يا الله وأحمدك، وتبارك اسمك، وتعالت عظمتك، ولا معبود بحقّ غيرك.', 'Gloire à Toi, ô Allah, et louange ; béni soit Ton nom, élevée Ta majesté, et il n’y a de dieu que Toi.') }],
              ref: t('Abu Dawud 776 (sahih), Tirmidhi 243 · recommended, not obligatory', 'أبو داود (776) والترمذي (243) · سنّة لا واجب', 'Abou Daoud 776 (sahih), Tirmidhi 243 · recommandé, non obligatoire') },
            { pose: 'stand', title: t('Al-Fatiha', 'قراءة الفاتحة', 'Al-Fatiha'),
              do: t('Seek refuge, then recite Surah al-Fatiha, and say Amin at its end.', 'استعذ بالله، ثم اقرأ سورة الفاتحة، وقل في آخرها: آمين.', 'Demandez la protection d’Allah, puis récitez la sourate al-Fatiha, et dites Amine à la fin.'),
              say: [{ ar: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ', latin: 'Aʿūdhu bi-llāhi mina-sh-shayṭāni-r-rajīm', meaning: t('I seek refuge in Allah from Satan, the accursed.', 'ألتجئ إلى الله من الشيطان المطرود من رحمته.', 'Je cherche refuge auprès d’Allah contre Satan le maudit.') }],
              verse: [1, 1, 7],
              after: [{ ar: 'آمِين', latin: 'Āmīn', meaning: t('O Allah, answer.', 'اللهم استجب.', 'Ô Allah, exauce.') }],
              hadith: t('“There is no prayer for the one who does not recite the Opening of the Book.”', '«لاَ صَلاَةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ»', '« Pas de prière pour qui ne récite pas l’Ouverture du Livre. »'),
              ref: t('Bukhari 756', 'رواه البخاري (756)', 'Boukhari 756') },
            { pose: 'stand', title: t('Another surah', 'سورة بعد الفاتحة', 'Une autre sourate'),
              do: t('In the first two rakʿas, recite what you know of the Quran after al-Fatiha — for example Surah al-Ikhlas:', 'في الركعتين الأوليين اقرأ بعد الفاتحة ما تيسّر من القرآن، كسورة الإخلاص:', 'Dans les deux premières rakʿas, récitez ce que vous savez du Coran après al-Fatiha — par exemple la sourate al-Ikhlas :'),
              verse: [112, 1, 4] },
            { pose: 'ruku', title: t('Bowing (rukuʿ)', 'الركوع', 'L’inclinaison (roukouʿ)'), times: 3,
              do: t('Say Allahu akbar and bow, hands on the knees, back straight and level with the head; stay at rest and say three times:', 'كبّر واركع، ويداك على ركبتيك، وظهرك مستوٍ مع رأسك، واطمئنّ وقل ثلاثاً:', 'Dites Allahou akbar et inclinez-vous, mains sur les genoux, le dos droit au niveau de la tête ; restez posé et dites trois fois :'),
              say: [{ ar: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ', latin: 'Subḥāna rabbiya-l-ʿaẓīm', meaning: t('Glory be to my Lord, the Most Great.', 'أنزّه ربي العظيم.', 'Gloire à mon Seigneur, le Très Grand.') }],
              ref: t('Muslim 772, from Hudhayfa', 'رواه مسلم (772) عن حذيفة', 'Mouslim 772, d’après Houdhayfa') },
            { pose: 'stand', title: t('Rising from bowing', 'الرفع من الركوع', 'Le redressement'),
              do: t('Rise until you stand straight, saying:', 'ارفع حتى تعتدل قائماً وأنت تقول:', 'Relevez-vous jusqu’à être bien droit en disant :'),
              say: [
                  { ar: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ', latin: 'Samiʿa-llāhu li-man ḥamidah', meaning: t('Allah hears whoever praises Him.', 'استجاب الله لمن حمده.', 'Allah entend qui Le loue.') },
                  { ar: 'اللَّهُمَّ رَبَّنَا لَكَ الْحَمْدُ', latin: 'Allāhumma rabbanā laka-l-ḥamd', meaning: t('O Allah, our Lord, to You belongs all praise.', 'يا الله يا ربنا، لك الحمد.', 'Ô Allah, notre Seigneur, à Toi la louange.') }
              ],
              ref: t('Bukhari 796', 'رواه البخاري (796)', 'Boukhari 796') },
            { pose: 'sujud', title: t('Prostration (sujud)', 'السجود', 'La prosternation (soujoud)'), times: 3,
              do: t('Say Allahu akbar and prostrate on seven parts — the forehead with the nose, both hands, both knees and the toes — stay at rest and say three times:', 'كبّر واسجد على الأعضاء السبعة: الجبهة مع الأنف، والكفّين، والركبتين، وأطراف القدمين، واطمئنّ وقل ثلاثاً:', 'Dites Allahou akbar et prosternez-vous sur sept parties — le front avec le nez, les deux mains, les deux genoux et les orteils — restez posé et dites trois fois :'),
              say: [{ ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ', latin: 'Subḥāna rabbiya-l-aʿlā', meaning: t('Glory be to my Lord, the Most High.', 'أنزّه ربي الأعلى.', 'Gloire à mon Seigneur, le Très-Haut.') }],
              hadith: t('“I have been commanded to prostrate on seven bones: the forehead — and he pointed to his nose — the hands, the knees and the ends of the feet.”',
                        '«أُمِرْتُ أَنْ أَسْجُدَ عَلَى سَبْعَةِ أَعْظُمٍ: عَلَى الْجَبْهَةِ - وَأَشَارَ بِيَدِهِ عَلَى أَنْفِهِ - وَالْيَدَيْنِ، وَالرُّكْبَتَيْنِ، وَأَطْرَافِ الْقَدَمَيْنِ»',
                        '« Il m’a été ordonné de me prosterner sur sept os : le front — et il montra son nez —, les mains, les genoux et l’extrémité des pieds. »'),
              ref: t('Bukhari 812', 'رواه البخاري (812)', 'Boukhari 812') },
            { pose: 'sit', title: t('Sitting between the prostrations', 'الجلسة بين السجدتين', 'Assis entre les prosternations'),
              do: t('Say Allahu akbar and sit up, at rest, and say:', 'كبّر واجلس مطمئناً وقل:', 'Dites Allahou akbar et asseyez-vous, posé, et dites :'),
              say: [{ ar: 'رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي', latin: 'Rabbi-ghfir lī, rabbi-ghfir lī', meaning: t('My Lord, forgive me. My Lord, forgive me.', 'يا ربّ اغفر لي.', 'Seigneur, pardonne-moi. Seigneur, pardonne-moi.') }],
              ref: t('Ibn Majah 897 (sahih)', 'رواه ابن ماجه (897)', 'Ibn Maja 897 (sahih)') },
            { pose: 'sujud', title: t('Second prostration', 'السجدة الثانية', 'Deuxième prosternation'), times: 3,
              do: t('Say Allahu akbar and prostrate again as the first time.', 'كبّر واسجد مرة ثانية كالأولى.', 'Dites Allahou akbar et prosternez-vous à nouveau comme la première fois.'),
              say: [{ ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ', latin: 'Subḥāna rabbiya-l-aʿlā', meaning: t('Glory be to my Lord, the Most High.', 'أنزّه ربي الأعلى.', 'Gloire à mon Seigneur, le Très-Haut.') }] },
            { pose: 'stand', title: t('The second rakʿa', 'الركعة الثانية', 'La deuxième rakʿa'),
              do: t('Say Allahu akbar and stand up. Pray the second rakʿa like the first — al-Fatiha, a surah, bowing, rising, two prostrations — without the opening supplication.',
                    'كبّر وانهض قائماً، وصلّ الركعة الثانية كالأولى: الفاتحة وسورة، ثم الركوع والرفع والسجدتان، دون دعاء الاستفتاح.',
                    'Dites Allahou akbar et levez-vous. Accomplissez la deuxième rakʿa comme la première — al-Fatiha, une sourate, inclinaison, redressement, deux prosternations — sans l’invocation d’ouverture.') },
            { pose: 'sit', title: t('The tashahhud', 'التشهّد', 'Le tachahhoud'),
              do: t('After the second prostration of the second rakʿa, sit and say:', 'بعد السجدة الثانية من الركعة الثانية اجلس وقل:', 'Après la deuxième prosternation de la deuxième rakʿa, asseyez-vous et dites :'),
              say: [{ ar: 'التَّحِيَّاتُ لِلَّهِ، وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
                      latin: 'At-taḥiyyātu li-llāhi wa-ṣ-ṣalawātu wa-ṭ-ṭayyibāt. As-salāmu ʿalayka ayyuha-n-nabiyyu wa raḥmatu-llāhi wa barakātuh. As-salāmu ʿalaynā wa ʿalā ʿibādi-llāhi-ṣ-ṣāliḥīn. Ash-hadu an lā ilāha illa-llāh, wa ash-hadu anna Muḥammadan ʿabduhu wa rasūluh.',
                      meaning: t('All greetings, prayers and good words belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no god but Allah, and I bear witness that Muhammad is His servant and messenger.',
                                 'كل التعظيم والصلوات والطيّبات لله. السلام عليك أيها النبي ورحمة الله وبركاته. السلام علينا وعلى عباد الله الصالحين. أشهد أنه لا معبود بحق إلا الله، وأشهد أن محمداً عبده ورسوله.',
                                 'Toutes les salutations, les prières et les bonnes paroles sont à Allah. Paix sur toi, ô Prophète, ainsi que la miséricorde d’Allah et Ses bénédictions. Paix sur nous et sur les serviteurs vertueux d’Allah. J’atteste qu’il n’y a de dieu qu’Allah, et j’atteste que Muhammad est Son serviteur et messager.') }],
              ref: t('Bukhari 831, from Ibn Masʿud', 'رواه البخاري (831) عن ابن مسعود', 'Boukhari 831, d’après Ibn Masʿoud') },
            { pose: 'sit', title: t('Prayer upon the Prophet ﷺ', 'الصلاة الإبراهيمية', 'La prière sur le Prophète ﷺ'),
              do: t('Still sitting, continue:', 'ثم تابع وأنت جالس:', 'Toujours assis, poursuivez :'),
              say: [{ ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ، وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ، وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ، وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
                      latin: 'Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā ṣallayta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka ḥamīdun majīd. Allāhumma bārik ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā bārakta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka ḥamīdun majīd.',
                      meaning: t('O Allah, send Your prayers upon Muhammad and the family of Muhammad, as You sent them upon Abraham and the family of Abraham; You are Praiseworthy, Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Abraham and the family of Abraham; You are Praiseworthy, Glorious.',
                                 'اللهم أثنِ على محمد وآله وارفع ذكرهم، كما فعلت بإبراهيم وآله، إنك المحمود المجيد. اللهم بارك على محمد وآله، كما باركت على إبراهيم وآله، إنك المحمود المجيد.',
                                 'Ô Allah, prie sur Muhammad et sur la famille de Muhammad, comme Tu as prié sur Abraham et sur la famille d’Abraham ; Tu es Digne de louange, Glorieux. Ô Allah, bénis Muhammad et la famille de Muhammad, comme Tu as béni Abraham et la famille d’Abraham ; Tu es Digne de louange, Glorieux.') }],
              ref: t('Bukhari 3370, from Kaʿb ibn ʿUjra', 'رواه البخاري (3370) عن كعب بن عجرة', 'Boukhari 3370, d’après Kaʿb ibn ʿOujra') },
            { pose: 'salam', title: t('The closing salam', 'التسليم', 'Le salam final'),
              do: t('Turn your head to the right and say the salam, then to the left and say it again. Your prayer is complete.', 'التفت برأسك إلى اليمين وسلّم، ثم إلى اليسار وسلّم. وبذلك تمّت صلاتك.', 'Tournez la tête à droite et dites le salam, puis à gauche et redites-le. Votre prière est terminée.'),
              say: [{ ar: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', latin: 'As-salāmu ʿalaykum wa raḥmatu-llāh', meaning: t('Peace be upon you, and the mercy of Allah.', 'السلام عليكم ورحمة الله.', 'Que la paix soit sur vous, ainsi que la miséricorde d’Allah.') }],
              ref: t('Abu Dawud 996 (sahih), from Ibn Masʿud', 'رواه أبو داود (996) عن ابن مسعود', 'Abou Daoud 996 (sahih), d’après Ibn Masʿoud') }
        ],
        outro: [
            { note: t('Women pray in the same way; some schools ask women to keep their body more gathered in bowing and prostration.', 'والمرأة تصلي كذلك، وتستحب لها بعض المذاهب أن تضمّ نفسها في الركوع والسجود.', 'Les femmes prient de la même façon ; certaines écoles leur demandent d’être plus ramassées dans l’inclinaison et la prosternation.') },
            { note: t('Not yet able to recite al-Fatiha? The Prophet ﷺ taught a man who could not: say «Subḥāna-llāh, wa-l-ḥamdu li-llāh, wa lā ilāha illa-llāh, wa-llāhu akbar, wa lā ḥawla wa lā quwwata illā bi-llāh» (Abu Dawud 832, hasan) — while you learn it.',
                      'لم تحفظ الفاتحة بعد؟ علّم النبي ﷺ رجلاً لا يحفظ شيئاً من القرآن أن يقول: «سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلاَ إِلَهَ إِلاَّ اللَّهُ وَاللَّهُ أَكْبَرُ وَلاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ» (أبو داود 832)، حتى تحفظها.',
                      'Vous ne savez pas encore réciter al-Fatiha ? Le Prophète ﷺ a appris à un homme qui ne le pouvait pas à dire « Soubhana-llah, wal-hamdou li-llah, wa la ilaha illa-llah, wa-llahou akbar, wa la hawla wa la qouwwata illa bi-llah » (Abou Daoud 832, hasan) — le temps de l’apprendre.') }
        ]
    },
    {
        id: 'five', icon: 'event_repeat', kind: 'text',
        title: t('The five daily prayers', 'الصلوات الخمس', 'Les cinq prières'),
        sub: t('Rakʿas and recitation', 'عدد الركعات والجهر', 'Rakʿas et récitation'),
        blocks: [
            { table: [
                { name: t('Fajr (dawn)', 'الفجر', 'Fajr (aube)'), n: 2, loud: t('aloud', 'جهراً', 'à voix haute') },
                { name: t('Dhuhr (midday)', 'الظهر', 'Dhohr (midi)'), n: 4, loud: t('silently', 'سرّاً', 'à voix basse') },
                { name: t('ʿAsr (afternoon)', 'العصر', 'ʿAsr (après-midi)'), n: 4, loud: t('silently', 'سرّاً', 'à voix basse') },
                { name: t('Maghrib (sunset)', 'المغرب', 'Maghrib (coucher du soleil)'), n: 3, loud: t('first two aloud', 'الأوليان جهراً', 'les deux premières à voix haute') },
                { name: t('ʿIsha (night)', 'العشاء', 'ʿIcha (nuit)'), n: 4, loud: t('first two aloud', 'الأوليان جهراً', 'les deux premières à voix haute') }
            ] },
            { p: t('Prayers of three or four rakʿas follow the same steps, with two additions:', 'الصلاة الثلاثية والرباعية على الخطوات نفسها، مع زيادتين:', 'Les prières de trois ou quatre rakʿas suivent les mêmes étapes, avec deux ajouts :') },
            { list: [
                t('After the second rakʿa, sit for the first tashahhud — say only the tashahhud — then say Allahu akbar and stand up.', 'بعد الركعة الثانية اجلس للتشهّد الأول، فاقرأ التشهّد وحده، ثم كبّر وانهض قائماً.', 'Après la deuxième rakʿa, asseyez-vous pour le premier tachahhoud — dites seulement le tachahhoud — puis dites Allahou akbar et levez-vous.'),
                t('In the third and fourth rakʿas, recite only al-Fatiha, silently.', 'وفي الركعة الثالثة والرابعة اقرأ الفاتحة وحدها سرّاً.', 'Dans les troisième et quatrième rakʿas, récitez seulement al-Fatiha, à voix basse.'),
                t('In the last rakʿa, sit for the final tashahhud and the prayer upon the Prophet ﷺ, then the salam.', 'وفي الركعة الأخيرة اجلس للتشهّد الأخير والصلاة الإبراهيمية، ثم سلّم.', 'Dans la dernière rakʿa, asseyez-vous pour le tachahhoud final et la prière sur le Prophète ﷺ, puis le salam.')
            ] },
            { note: t('“Aloud” is for the one who leads the prayer or prays alone; behind an imam, you listen. Women pray the aloud prayers in a lower voice when men who are not close relatives can hear.',
                      'الجهر للإمام والمنفرد، أما المأموم فينصت. وتخفض المرأة صوتها إذا سمعها رجال أجانب.',
                      '« À voix haute » vaut pour l’imam et celui qui prie seul ; derrière un imam, on écoute. La femme baisse la voix si des hommes étrangers peuvent l’entendre.') },
            { p: t('Each prayer, rakʿa by rakʿa, with what to say in each position:', 'كل صلاة ركعةً ركعة، بما يُقال في كل موضع:', 'Chaque prière, rakʿa par rakʿa, avec ce qu’on dit à chaque position :') },
            { links: [
                { href: '?p=fajr', icon: 'wb_twilight', label: t('Fajr', 'الفجر', 'Fajr') },
                { href: '?p=dhuhr', icon: 'light_mode', label: t('Dhuhr', 'الظهر', 'Dhohr') },
                { href: '?p=asr', icon: 'sunny', label: t('ʿAsr', 'العصر', 'ʿAsr') },
                { href: '?p=maghrib', icon: 'wb_twilight', label: t('Maghrib', 'المغرب', 'Maghrib') },
                { href: '?p=isha', icon: 'dark_mode', label: t('ʿIsha', 'العشاء', 'ʿIcha') }
            ] }
        ]
    },
    {
        id: 'pillars', icon: 'foundation', kind: 'text',
        title: t('Pillars, and what breaks the prayer', 'الأركان ومبطلات الصلاة', 'Les piliers, et ce qui annule la prière'),
        sub: t('What cannot be left out', 'ما لا تصح الصلاة بدونه', 'Ce qu’on ne peut omettre'),
        blocks: [
            { p: t('What is done in the prayer is of three kinds. The schools count them differently, but agree on the core:', 'أفعال الصلاة ثلاثة أنواع، وتختلف المذاهب في عدّها وتتفق في أصلها:', 'Ce qu’on fait dans la prière est de trois sortes. Les écoles les comptent différemment, mais s’accordent sur l’essentiel :') },
            { items: [
                { icon: 'foundation', title: t('Pillars (arkan)', 'الأركان', 'Les piliers (arkan)'),
                  text: t('Standing if able, the opening takbir, al-Fatiha, bowing, rising from it, the prostration on seven bones, sitting between the two prostrations, the last tashahhud and its sitting, the salam, calm in each position, and their order. A pillar left out, even by forgetting, must be done again: the rakʿa without it does not count.',
                          'القيام مع القدرة، وتكبيرة الإحرام، والفاتحة، والركوع، والرفع منه، والسجود على الأعضاء السبعة، والجلوس بين السجدتين، والتشهد الأخير وجلوسه، والتسليم، والطمأنينة في كل ذلك، والترتيب. ومن ترك ركنًا ولو ناسيًا لم تصح الركعة حتى يأتي به.',
                          'Se tenir debout si on le peut, le takbir d’ouverture, al-Fatiha, l’inclinaison, s’en relever, la prosternation sur sept os, l’assise entre les deux prosternations, le dernier tachahhoud et son assise, le salam, le calme dans chaque position, et leur ordre. Un pilier omis, même par oubli, doit être refait : la rakʿa sans lui ne compte pas.') },
                { icon: 'priority_high', title: t('Obligations (wajibat)', 'الواجبات', 'Les obligations (wajibat)'),
                  text: t('Such as the other takbirs, «Subhana rabbiya-l-ʿadhim» in bowing and «al-aʿla» in prostration, «Samiʿa-llahu liman hamidah», and the first tashahhud. Left out by forgetting: the prayer stands, with the prostration of forgetfulness (next part). The Hanbali and Hanafi schools have this category; others count these as Sunnah.',
                          'كتكبيرات الانتقال، و«سبحان ربي العظيم» في الركوع و«الأعلى» في السجود، و«سمع الله لمن حمده»، والتشهد الأول. ومن تركها ناسيًا صحت صلاته وسجد للسهو (الجزء التالي). وهذا القسم عند الحنابلة والحنفية، ويعدّها غيرهم سننًا.',
                          'Comme les autres takbirs, « Soubhana rabbiya-l-ʿadhim » en inclinaison et « al-aʿla » en prosternation, « Samiʿa-llahou liman hamidah », et le premier tachahhoud. Omis par oubli : la prière tient, avec la prosternation de l’oubli (partie suivante). Les écoles hanbalite et hanafite ont cette catégorie ; les autres les comptent comme Sunna.') },
                { icon: 'star', title: t('Sunnahs', 'السنن', 'Les Sunnas'),
                  text: t('Such as raising the hands, placing the right hand over the left, the opening duʿa, the surah after al-Fatiha, and the duʿas before the salam. The prayer is complete without them, but richer with them.',
                          'كرفع اليدين، ووضع اليمنى على اليسرى، ودعاء الاستفتاح، والسورة بعد الفاتحة، والدعاء قبل السلام. تصح الصلاة بدونها، وتكمل بها.',
                          'Comme lever les mains, poser la main droite sur la gauche, l’invocation d’ouverture, la sourate après al-Fatiha, et les invocations avant le salam. La prière est valide sans elles, mais plus complète avec elles.') }
            ] },
            { hadith: t('A man prayed quickly, then greeted the Prophet ﷺ, who said: “Go back and pray, for you have not prayed” — three times. Then he taught him: “…then bow until you are at rest in bowing, then rise until you stand straight, then prostrate until you are at rest in prostration…”',
                        'صلى رجل صلاة خفيفة ثم سلّم على النبي ﷺ فقال: «ارْجِعْ فَصَلِّ، فَإِنَّكَ لَمْ تُصَلِّ» ثلاثًا، ثم علّمه: «…ثُمَّ ارْكَعْ حَتَّى تَطْمَئِنَّ رَاكِعًا، ثُمَّ ارْفَعْ حَتَّى تَعْتَدِلَ قَائِمًا، ثُمَّ اسْجُدْ حَتَّى تَطْمَئِنَّ سَاجِدًا…»',
                        'Un homme pria rapidement, puis salua le Prophète ﷺ qui dit : « Retourne prier, car tu n’as pas prié » — trois fois. Puis il lui enseigna : « …puis incline-toi jusqu’à être au repos en inclinaison, puis relève-toi jusqu’à être droit, puis prosterne-toi jusqu’à être au repos en prosternation… »'),
              ref: t('Bukhari 757, from Abu Hurayra', 'رواه البخاري (757) عن أبي هريرة', 'Boukhari 757, d’après Abou Hourayra') },
            { p: t('What breaks the prayer:', 'ومما يبطل الصلاة:', 'Ce qui annule la prière :') },
            { list: [
                t('Speaking on purpose, with words outside the prayer (Muslim 537).', 'الكلام عمدًا بغير ما في الصلاة (مسلم 537).', 'Parler exprès, avec des mots étrangers à la prière (Mouslim 537).'),
                t('Losing wudu.', 'انتقاض الوضوء.', 'Perdre ses ablutions.'),
                t('Eating or drinking, and laughing aloud.', 'الأكل والشرب، والقهقهة.', 'Manger ou boire, et rire aux éclats.'),
                t('Leaving out a pillar or a condition on purpose: turning away from the qibla, uncovering what must be covered.', 'ترك ركن أو شرط عمدًا: كالانحراف عن القبلة وكشف العورة.', 'Omettre exprès un pilier ou une condition : se détourner de la qibla, se découvrir.'),
                t('Much movement without need, that is not part of the prayer.', 'الحركة الكثيرة المتوالية لغير حاجة.', 'Beaucoup de mouvements sans besoin, étrangers à la prière.')
            ] },
            { note: t('A small movement for a need does not break it: the Prophet ﷺ prayed carrying his granddaughter Umama (Bukhari 516).', 'والحركة اليسيرة للحاجة لا تبطلها: صلى النبي ﷺ وهو حامل أمامة بنت ابنته (البخاري 516).', 'Un petit mouvement pour un besoin ne l’annule pas : le Prophète ﷺ pria en portant sa petite-fille Oumama (Boukhari 516).') }
        ]
    },
    {
        id: 'sahw', icon: 'restart_alt', kind: 'text',
        title: t('If you forget: sujud as-sahw', 'إذا سهوت: سجود السهو', 'Si vous oubliez : soujoud as-sahw'),
        sub: t('Two prostrations that mend the prayer', 'سجدتان تجبران الصلاة', 'Deux prosternations qui réparent'),
        blocks: [
            { p: t('Everyone forgets. Two extra prostrations, like those of the prayer, each with «Allahu akbar», mend what was added, left out or doubted. Then the salam.', 'كل الناس يسهو. وسجدتان زائدتان كسجود الصلاة، مع التكبير لكل منهما، تجبران الزيادة والنقص والشك، ثم السلام.', 'Tout le monde oublie. Deux prosternations de plus, comme celles de la prière, chacune avec « Allahou akbar », réparent un ajout, un oubli ou un doute. Puis le salam.') },
            { items: [
                { icon: 'chair', title: t('You stood up without the first tashahhud', 'قمت ولم تجلس للتشهد الأول', 'Vous vous êtes levé sans le premier tachahhoud'),
                  text: t('Do not go back once you are standing: carry on, and prostrate twice before the salam. The Prophet ﷺ did so (Bukhari 1224).', 'لا ترجع إذا استتممت قائمًا، بل أكمل واسجد سجدتين قبل السلام، كما فعل النبي ﷺ (البخاري 1224).', 'Ne revenez pas une fois debout : continuez, et prosternez-vous deux fois avant le salam. Le Prophète ﷺ fit ainsi (Boukhari 1224).') },
                { icon: 'help', title: t('You doubt: three rakʿas or four?', 'شككت: ثلاثًا صليت أم أربعًا؟', 'Vous doutez : trois rakʿas ou quatre ?'),
                  text: t('Take the smaller number, which is certain, complete the prayer on it, and prostrate twice before the salam (Muslim 571).', 'ابنِ على الأقل لأنه اليقين، وأتمّ عليه، واسجد سجدتين قبل السلام (مسلم 571).', 'Retenez le plus petit nombre, qui est certain, terminez dessus, et prosternez-vous deux fois avant le salam (Mouslim 571).') },
                { icon: 'logout', title: t('You said the salam too early', 'سلّمت قبل تمام الصلاة', 'Vous avez fait le salam trop tôt'),
                  text: t('If you remember soon after, stand, complete what is missing, say the salam, then prostrate twice and say the salam again. The Prophet ﷺ did so after two rakʿas of a four (Bukhari 1229).', 'إن تذكرت عن قرب فقم وأتمّ ما بقي ثم سلّم، ثم اسجد سجدتين وسلّم، كما فعل النبي ﷺ لما سلّم من ركعتين (البخاري 1229).', 'Si vous vous en souvenez peu après, levez-vous, complétez, faites le salam, puis prosternez-vous deux fois et refaites le salam. Le Prophète ﷺ fit ainsi après deux rakʿas d’une prière de quatre (Boukhari 1229).') },
                { icon: 'add', title: t('You added a rakʿa or a position by mistake', 'زدت ركعة أو ركنًا سهوًا', 'Vous avez ajouté une rakʿa ou une position'),
                  text: t('Sit as soon as you notice, finish, and prostrate twice after the salam.', 'اجلس متى تذكرت وأتمّ، واسجد سجدتين بعد السلام.', 'Asseyez-vous dès que vous vous en rendez compte, terminez, et prosternez-vous deux fois après le salam.') }
            ] },
            { hadith: t('“If one of you doubts in his prayer and does not know how much he has prayed, three or four, let him cast off the doubt and build on what he is sure of, then prostrate twice before the salam.”',
                        '«إِذَا شَكَّ أَحَدُكُمْ فِي صَلَاتِهِ فَلَمْ يَدْرِ كَمْ صَلَّى ثَلَاثًا أَمْ أَرْبَعًا، فَلْيَطْرَحِ الشَّكَّ وَلْيَبْنِ عَلَى مَا اسْتَيْقَنَ، ثُمَّ يَسْجُدُ سَجْدَتَيْنِ قَبْلَ أَنْ يُسَلِّمَ»',
                        '« Si l’un de vous doute dans sa prière et ne sait pas combien il a prié, trois ou quatre, qu’il écarte le doute et se fonde sur ce dont il est sûr, puis qu’il se prosterne deux fois avant le salam. »'),
              ref: t('Muslim 571, from Abu Saʿid al-Khudri', 'رواه مسلم (571) عن أبي سعيد الخدري', 'Mouslim 571, d’après Abou Saʿid al-Khoudri') },
            { note: t('Before or after the salam? The Hanbali school follows each hadith in its case, as above; the Maliki: before for something left out, after for something added; the Shafiʿi: always before; the Hanafi: always after. Each is valid. Behind an imam, you follow his.', 'قبل السلام أم بعده؟ الحنابلة يتبعون كل حديث في موضعه كما سبق، والمالكية: قبله للنقص وبعده للزيادة، والشافعية: قبله دائمًا، والحنفية: بعده دائمًا، وكلٌّ صحيح. والمأموم يتبع إمامه.', 'Avant ou après le salam ? L’école hanbalite suit chaque hadith dans son cas, comme ci-dessus ; la malikite : avant pour un oubli, après pour un ajout ; la chafiʿite : toujours avant ; la hanafite : toujours après. Tout est valide. Derrière un imam, on suit le sien.') },
            { note: t('Doubts that come often, or after the prayer is over, are not acted on: carry on and do not let them take hold.', 'والشك الكثير، أو بعد الفراغ من الصلاة، لا يُلتفت إليه، فامضِ ولا تسترسل معه.', 'Les doutes fréquents, ou venus après la prière, ne comptent pas : continuez et ne vous y attardez pas.') }
        ]
    },
    {
        id: 'jamaa', icon: 'groups', kind: 'text',
        title: t('Praying behind an imam', 'الصلاة خلف الإمام', 'Prier derrière un imam'),
        sub: t('And joining late', 'والمسبوق', 'Et arriver en retard'),
        blocks: [
            { hadith: t('“The imam is there to be followed, so do not differ from him: when he bows, bow; when he says Samiʿa-llahu liman hamidah, say Rabbana wa laka-l-hamd; when he prostrates, prostrate.”',
                        '«إِنَّمَا جُعِلَ الإِمَامُ لِيُؤْتَمَّ بِهِ، فَلاَ تَخْتَلِفُوا عَلَيْهِ، فَإِذَا رَكَعَ فَارْكَعُوا، وَإِذَا قَالَ: سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ، فَقُولُوا: رَبَّنَا لَكَ الحَمْدُ، وَإِذَا سَجَدَ فَاسْجُدُوا»',
                        '« L’imam est là pour être suivi, ne vous écartez donc pas de lui : quand il s’incline, inclinez-vous ; quand il dit Samiʿa-llahou liman hamidah, dites Rabbana laka-l-hamd ; quand il se prosterne, prosternez-vous. »'),
              ref: t('Bukhari 722, from Abu Hurayra', 'رواه البخاري (722) عن أبي هريرة', 'Boukhari 722, d’après Abou Hourayra') },
            { list: [
                t('Move after the imam, never before him or at the same moment.', 'تحرّك بعد الإمام، لا قبله ولا معه.', 'Bougez après l’imam, jamais avant lui ni en même temps.'),
                t('Stand in the row, shoulder to shoulder, filling the front rows first.', 'قف في الصف متراصًّا، وأكمل الصفوف الأولى فالأولى.', 'Tenez-vous dans le rang, épaule contre épaule, en complétant d’abord les premiers rangs.'),
                t('In the prayers recited aloud, listen to the imam; al-Fatiha behind him is a matter the schools differ on.', 'وفي الجهرية أنصت للإمام، وفي قراءة المأموم الفاتحة خلاف بين المذاهب.', 'Dans les prières à voix haute, écoutez l’imam ; la Fatiha derrière lui est un point de divergence entre les écoles.')
            ] },
            { p: t('If you arrive late:', 'وإذا أدركت الإمام وقد سبقك:', 'Si vous arrivez en retard :') },
            { items: [
                { icon: 'directions_walk', title: t('Walk calmly', 'امشِ بسكينة', 'Marchez calmement'),
                  text: t('Do not run when you hear the iqama: “what you catch, pray; what you missed, complete” (Bukhari 636).', 'لا تسرع إذا سمعت الإقامة: «فَمَا أَدْرَكْتُمْ فَصَلُّوا، وَمَا فَاتَكُمْ فَأَتِمُّوا» (البخاري 636).', 'Ne courez pas en entendant l’iqama : « ce que vous rattrapez, priez-le ; ce que vous avez manqué, complétez-le » (Boukhari 636).') },
                { icon: 'how_to_reg', title: t('Join him where he is', 'ادخل معه حيث هو', 'Rejoignez-le où il en est'),
                  text: t('Say the opening takbir standing, then follow him into whatever position he is in, even prostration.', 'كبّر تكبيرة الإحرام قائمًا، ثم تابعه على الحال التي هو عليها ولو كان ساجدًا.', 'Faites le takbir d’ouverture debout, puis suivez-le dans la position où il est, même en prosternation.') },
                { icon: 'check', title: t('The rakʿa counts if you catch the bowing', 'تُدرك الركعة بإدراك الركوع', 'La rakʿa compte si vous rattrapez l’inclinaison'),
                  text: t('If you bow with him before he rises, you have that rakʿa; if you join after, it does not count (Abu Dawud 893, hasan).', 'إن ركعت معه قبل أن يرفع أدركت الركعة، وإن أدركته بعد الرفع لم تُحسب (أبو داود 893، حسن).', 'Si vous vous inclinez avec lui avant qu’il se relève, vous avez la rakʿa ; après, elle ne compte pas (Abou Daoud 893, hasan).') },
                { icon: 'replay', title: t('Then complete what you missed', 'ثم أتمّ ما فاتك', 'Puis complétez ce que vous avez manqué'),
                  text: t('When the imam says the salam, do not say it with him: stand with «Allahu akbar» and pray the rakʿas you missed, sitting for the tashahhud where your prayer needs it, then say the salam.', 'إذا سلّم الإمام فلا تسلّم معه، بل قم مكبّرًا وصلِّ ما فاتك من الركعات، واجلس للتشهد حيث تحتاجه صلاتك، ثم سلّم.', 'Quand l’imam fait le salam, ne le faites pas avec lui : levez-vous avec « Allahou akbar » et priez les rakʿas manquées, en vous asseyant pour le tachahhoud là où votre prière le demande, puis faites le salam.') }
            ] },
            { note: t('Example: you caught the imam in the bowing of the last rakʿa of Maghrib. You have one rakʿa; after his salam, pray two more, sitting for the tashahhud after the first of them.', 'مثال: أدركت الإمام راكعًا في الركعة الأخيرة من المغرب، فلك ركعة، وبعد سلامه تصلي ركعتين، وتجلس للتشهد بعد الأولى منهما.', 'Exemple : vous avez rejoint l’imam en inclinaison dans la dernière rakʿa du Maghrib. Vous avez une rakʿa ; après son salam, priez-en deux autres, en vous asseyant pour le tachahhoud après la première.') },
            { links: [
                { href: '/al-mashy-ilal-masjid/', icon: 'directions_walk', label: t('Walking to the mosque', 'المشي إلى المسجد', 'Marcher vers la mosquée') },
                { href: '/akhta-fis-salat/', icon: 'report', label: t('Common mistakes in prayer', 'أخطاء في الصلاة', 'Erreurs fréquentes dans la prière') },
                { href: '/al-khushu-fis-salat/', icon: 'self_improvement', label: t('Humility in prayer', 'الخشوع في الصلاة', 'Le recueillement dans la prière') }
            ] }
        ]
    },
    {
        id: 'after', icon: 'self_improvement', kind: 'text',
        title: t('After the prayer', 'بعد الصلاة', 'Après la prière'),
        sub: t('Remembrance of Allah', 'الأذكار', 'L’évocation d’Allah'),
        blocks: [
            { hadith: t('When the Prophet ﷺ finished his prayer, he asked forgiveness three times — «Astaghfiru-llāh» — and said: “O Allah, You are Peace and from You is peace; blessed are You, Owner of majesty and honour.”',
                        '«كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم إِذَا انْصَرَفَ مِنْ صَلاَتِهِ اسْتَغْفَرَ ثَلاَثًا وَقَالَ: اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ تَبَارَكْتَ ذَا الْجَلاَلِ وَالإِكْرَامِ»',
                        'Quand le Prophète ﷺ terminait sa prière, il demandait pardon trois fois — « Astaghfirou-llah » — et disait : « Ô Allah, Tu es la Paix et de Toi vient la paix ; béni sois-Tu, Détenteur de la majesté et de la générosité. »'),
              ref: t('Muslim 591, from Thawban', 'رواه مسلم (591) عن ثوبان', 'Mouslim 591, d’après Thawban') },
            { say: [
                { ar: 'أَسْتَغْفِرُ اللَّهَ', latin: 'Astaghfiru-llāh', meaning: t('I ask Allah for forgiveness.', 'أطلب المغفرة من الله.', 'Je demande pardon à Allah.'), times: 3 },
                { ar: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ ذَا الْجَلَالِ وَالْإِكْرَامِ', latin: 'Allāhumma anta-s-salām wa minka-s-salām, tabārakta dha-l-jalāli wa-l-ikrām', meaning: t('O Allah, You are Peace and from You is peace; blessed are You, Owner of majesty and honour.', 'اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام.', 'Ô Allah, Tu es la Paix et de Toi vient la paix ; béni sois-Tu, Détenteur de la majesté et de la générosité.') },
                { ar: 'سُبْحَانَ اللَّهِ', latin: 'Subḥāna-llāh', meaning: t('Glory be to Allah.', 'تنزيه الله عن كل نقص.', 'Gloire à Allah.'), times: 33 },
                { ar: 'الْحَمْدُ لِلَّهِ', latin: 'Al-ḥamdu li-llāh', meaning: t('All praise is for Allah.', 'الثناء كله لله.', 'Louange à Allah.'), times: 33 },
                { ar: 'اللَّهُ أَكْبَرُ', latin: 'Allāhu akbar', meaning: t('Allah is the Greatest.', 'الله أكبر من كل شيء.', 'Allah est le plus Grand.'), times: 33 },
                { ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', latin: 'Lā ilāha illa-llāhu waḥdahu lā sharīka lah, lahu-l-mulku wa lahu-l-ḥamd, wa huwa ʿalā kulli shayʾin qadīr', meaning: t('There is no god but Allah alone, without partner; His is the dominion and His is the praise, and He has power over all things.', 'لا معبود بحق إلا الله وحده لا شريك له، له الملك وله الحمد، وهو على كل شيء قدير.', 'Il n’y a de dieu qu’Allah, seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose.') }
            ] },
            { hadith: t('“Whoever glorifies Allah after every prayer thirty-three times, praises Allah thirty-three times and magnifies Allah thirty-three times — that is ninety-nine — and completes the hundred with: There is no god but Allah alone, without partner…, his sins are forgiven even if they were like the foam of the sea.”',
                        '«مَنْ سَبَّحَ اللَّهَ فِي دُبُرِ كُلِّ صَلاَةٍ ثَلاَثًا وَثَلاَثِينَ وَحَمِدَ اللَّهَ ثَلاَثًا وَثَلاَثِينَ وَكَبَّرَ اللَّهَ ثَلاَثًا وَثَلاَثِينَ فَتِلْكَ تِسْعَةٌ وَتِسْعُونَ، وَقَالَ تَمَامَ الْمِائَةِ: لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَىْءٍ قَدِيرٌ، غُفِرَتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ»',
                        '« Qui glorifie Allah après chaque prière trente-trois fois, Le loue trente-trois fois et proclame Sa grandeur trente-trois fois — cela fait quatre-vingt-dix-neuf — et complète la centaine par : il n’y a de dieu qu’Allah, seul, sans associé…, ses péchés sont pardonnés, seraient-ils comme l’écume de la mer. »'),
              ref: t('Muslim 597, from Abu Hurayra', 'رواه مسلم (597) عن أبي هريرة', 'Mouslim 597, d’après Abou Hourayra') },
            { links: [
                { href: '/al-misbaha/', icon: 'adjust', label: t('Count with the Tasbih app', 'عُدّ بتطبيق المسبحة', 'Compter avec l’application Tasbih') },
                { href: '/adhkar-as-sabah-wal-masa/', icon: 'wb_twilight', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Adhkar du matin et du soir') }
            ] }
        ]
    }
];

// Each of the five prayers in full, rakʿa by rakʿa, from the steps above: /taallum-as-salat/?p=fajr … ?p=isha. Hidden from
// the list of parts; the prayer apps (lib/prayer-common.js) open them and list them in their «In full» mode.
const ORD_AR = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة'];
const BASE = PARTS.find(p => p.id === 'prayer');
const [STAND, TAKBIR, OPENING, FATIHA, SURAH, RUKU, RISE, SUJUD, SIT, SUJUD2, , TASHAHHUD, IBRAHIMIYA, SALAM] = BASE.steps;
const inRakah = (r, st, extra) => ({
    ...st,
    title: t(`Rakʿa ${r} · ${st.title.en}`, `الركعة ${ORD_AR[r - 1]} · ${st.title.ar}`, `Rakʿa ${r} · ${st.title.fr}`),
    do: extra ? t(`${st.do.en} ${extra.en}`, `${st.do.ar} ${extra.ar}`, `${st.do.fr} ${extra.fr}`) : st.do
});
const ALOUD = t('(Aloud in this rakʿa.)', '(جهراً في هذه الركعة.)', '(À voix haute dans cette rakʿa.)');
const SILENT = t('(Silently in this rakʿa.)', '(سرّاً في هذه الركعة.)', '(À voix basse dans cette rakʿa.)');
const REFUGE = {
    pose: 'sit', title: t('Refuge before the salam', 'الاستعاذة قبل السلام', 'Le refuge avant le salam'),
    do: t('Then seek refuge from four things, and ask Allah what you wish:', 'ثم استعذ بالله من أربع، وادعُ بما شئت:', 'Puis demandez refuge contre quatre choses, et demandez à Allah ce que vous voulez :'),
    say: [{ ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ',
            latin: 'Allāhumma innī aʿūdhu bika min ʿadhābi jahannam, wa min ʿadhābi-l-qabr, wa min fitnati-l-maḥyā wa-l-mamāt, wa min sharri fitnati-l-masīḥi-d-dajjāl',
            meaning: t('O Allah, I seek refuge in You from the punishment of Hell, from the punishment of the grave, from the trial of life and death, and from the evil of the trial of the False Messiah.',
                'أعوذ بك يا الله من عذاب جهنم، ومن عذاب القبر، ومن فتنة الحياة والموت، ومن شر فتنة المسيح الدجال.',
                'Ô Allah, je cherche refuge auprès de Toi contre le châtiment de l’Enfer, le châtiment de la tombe, l’épreuve de la vie et de la mort, et le mal de l’épreuve du faux Messie.') }],
    ref: t('Muslim 588, from Abu Hurayra', 'رواه مسلم (588) عن أبي هريرة', 'Mouslim 588, d’après Abou Hourayra')
};
const riseFor = (r, fromSitting) => ({
    pose: fromSitting ? 'takbir' : 'stand',
    title: t(`Rise for rakʿa ${r}`, `القيام إلى الركعة ${ORD_AR[r - 1]}`, `Se lever pour la rakʿa ${r}`),
    do: fromSitting
        ? t('Say Allahu akbar and stand up, raising your hands to your shoulders (Bukhari 739).', 'كبّر وانهض قائماً رافعاً يديك حذو منكبيك (البخاري 739).', 'Dites Allahou akbar et levez-vous en levant les mains à hauteur des épaules (Boukhari 739).')
        : t('Say Allahu akbar and stand up for the next rakʿa.', 'كبّر وانهض قائماً إلى الركعة التالية.', 'Dites Allahou akbar et levez-vous pour la rakʿa suivante.'),
    say: [ALLAHU_AKBAR]
});
const FATIHA_AGAIN = {
    ...FATIHA, say: undefined, hadith: undefined, ref: undefined,
    do: t('Recite Surah al-Fatiha, and say Amin at its end.', 'اقرأ سورة الفاتحة، وقل في آخرها: آمين.', 'Récitez la sourate al-Fatiha, et dites Amin à la fin.')
};
const NO_SURAH = {
    pose: 'stand', title: t('No surah after it', 'بلا سورة بعدها', 'Pas de sourate après'),
    do: t('In the third and fourth rakʿas, al-Fatiha alone (Bukhari 776).', 'في الثالثة والرابعة تُقرأ الفاتحة وحدها (البخاري 776).', 'Dans la troisième et la quatrième rakʿa, al-Fatiha seule (Boukhari 776).')
};

/** The steps of a prayer of n rakʿas whose first `loud` rakʿas are recited aloud. */
export function prayerSteps(n, loud) {
    const out = [STAND, TAKBIR, OPENING];
    for (let r = 1; r <= n; r++) {
        const voice = r <= loud ? ALOUD : SILENT;
        if (r > 1) out.push(riseFor(r, r === 3));
        out.push(inRakah(r, r === 1 ? FATIHA : FATIHA_AGAIN, voice));
        out.push(r <= 2 ? inRakah(r, SURAH, voice) : inRakah(r, NO_SURAH));
        for (const st of [RUKU, RISE, SUJUD, SIT, SUJUD2]) out.push(inRakah(r, st));
        if (r === 2 && n > 2) out.push({ ...TASHAHHUD, title: t('First tashahhud', 'التشهد الأول', 'Premier tachahhoud'),
            do: t('After the second rakʿa, sit on your left foot with the right one upright, and say the tashahhud up to the two testimonies:', 'بعد الركعة الثانية اجلس مفترشاً، واقرأ التشهد إلى الشهادتين:', 'Après la deuxième rakʿa, asseyez-vous sur le pied gauche, le droit dressé, et dites le tachahhoud jusqu’aux deux attestations :') });
    }
    out.push({ ...TASHAHHUD, title: t('Last tashahhud', 'التشهد الأخير', 'Dernier tachahhoud'),
        do: n > 2
            ? t('After the last rakʿa, sit with the left foot under the right shin (tawarruk, Bukhari 828) and say:', 'بعد الركعة الأخيرة اجلس متورّكاً (البخاري 828) وقل:', 'Après la dernière rakʿa, asseyez-vous le pied gauche sous le tibia droit (tawarrouk, Boukhari 828) et dites :')
            : TASHAHHUD.do });
    out.push(IBRAHIMIYA, REFUGE, SALAM);
    return out;
}

for (const [id, n, loud, title, sub] of [
    ['fajr', 2, 2, t('Fajr, in full', 'صلاة الفجر كاملة', 'Fajr, en entier'), t('Two rakʿas, aloud', 'ركعتان جهراً', 'Deux rakʿas, à voix haute')],
    ['dhuhr', 4, 0, t('Dhuhr, in full', 'صلاة الظهر كاملة', 'Dhohr, en entier'), t('Four rakʿas, silent', 'أربع ركعات سرّاً', 'Quatre rakʿas, à voix basse')],
    ['asr', 4, 0, t('ʿAsr, in full', 'صلاة العصر كاملة', 'ʿAsr, en entier'), t('Four rakʿas, silent', 'أربع ركعات سرّاً', 'Quatre rakʿas, à voix basse')],
    ['maghrib', 3, 2, t('Maghrib, in full', 'صلاة المغرب كاملة', 'Maghrib, en entier'), t('Three rakʿas, the first two aloud', 'ثلاث ركعات، الأوليان جهراً', 'Trois rakʿas, les deux premières à voix haute')],
    ['isha', 4, 2, t('ʿIsha, in full', 'صلاة العشاء كاملة', 'ʿIcha, en entier'), t('Four rakʿas, the first two aloud', 'أربع ركعات، الأوليان جهراً', 'Quatre rakʿas, les deux premières à voix haute')]
]) {
    PARTS.push({ id, hidden: true, icon: 'mosque', kind: 'steps', title, sub, intro: BASE.intro, outro: BASE.outro, steps: prayerSteps(n, loud) });
}
