import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The night prayer: its virtue, Tahajjud in the last third, Tarawih in Ramadan, and how to keep it; then the chapter of
// Riyad al-Salihin and the salaf at night (Arabic, from /api/qiyamsalaf/qiyamsalaf.json, once a page of its own).
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const S = (en, ar, fr, ten, tar, tfr) => ({ title: t(en, ar, fr), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('The prayer of the night is the best prayer after the obligatory ones: Tahajjud all year, Tarawih in Ramadan, and the Witr to close them. Two rakʿas are enough to begin.',
        'صلاة الليل أفضل الصلاة بعد الفريضة: التهجد طوال العام، والتراويح في رمضان، والوتر يختمها. وركعتان تكفيان للبداية.',
        'La prière de la nuit est la meilleure après les prescrites : le Tahajjoud toute l’année, les Tarawih en Ramadan, et le Witr pour les clore. Deux rakʿas suffisent pour commencer.'),
    sections: [
        {
            id: 'virtue', icon: 'star', title: t('Its virtue', 'فضلها', 'Son mérite'),
            blocks: [
                { verse: [32, 16, 17] },
                H('“The best prayer after the obligatory prayer is the prayer of the night.”',
                    '«أَفْضَلُ الصَّلَاةِ بَعْدَ الْفَرِيضَةِ صَلَاةُ اللَّيْلِ».',
                    '« La meilleure prière après la prière prescrite est la prière de la nuit. »',
                    t('Muslim 1163 (Abu Hurayra)', 'مسلم ١١٦٣ (أبو هريرة)', 'Mouslim 1163 (Abou Hourayra)')),
                H('“Our Lord descends every night to the lowest heaven when the last third of the night remains, and says: Who is calling Me, that I may answer him? Who is asking Me, that I may give him? Who is asking My forgiveness, that I may forgive him?”',
                    '«يَنْزِلُ رَبُّنَا تَبَارَكَ وَتَعَالَى كُلَّ لَيْلَةٍ إِلَى السَّمَاءِ الدُّنْيَا حِينَ يَبْقَى ثُلُثُ اللَّيْلِ الْآخِرُ يَقُولُ: مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ؟ مَنْ يَسْأَلُنِي فَأُعْطِيَهُ؟ مَنْ يَسْتَغْفِرُنِي فَأَغْفِرَ لَهُ؟».',
                    '« Notre Seigneur descend chaque nuit au ciel le plus proche quand reste le dernier tiers de la nuit, et dit : Qui M’invoque, que Je l’exauce ? Qui Me demande, que Je lui donne ? Qui implore Mon pardon, que Je lui pardonne ? »',
                    t('Bukhari 1145 (Abu Hurayra)', 'البخاري ١١٤٥ (أبو هريرة)', 'Boukhari 1145 (Abou Hourayra)')),
                { p: t('He ﷺ stood until his feet swelled. Asked why, when he had been forgiven, he said: “Should I not be a grateful servant?” (Bukhari 1130)',
                    'قام ﷺ حتى تورّمت قدماه، فلما قيل له وقد غُفر له قال: «أَفَلَا أَكُونُ عَبْدًا شَكُورًا؟» (البخاري ١١٣٠)',
                    'Il ﷺ priait debout jusqu’à ce que ses pieds enflent. Comme on lui demandait pourquoi, lui qui était pardonné, il dit : « Ne serais-je pas un serviteur reconnaissant ? » (Boukhari 1130)') }
            ]
        },
        {
            id: 'tahajjud', icon: 'nights_stay', title: t('Tahajjud', 'التهجد', 'Le Tahajjoud'),
            blocks: [
                { steps: [
                    S('Its time', 'وقته', 'Son heure',
                        'From after ʿIsha to Fajr; the best is the last third of the night. Tahajjud is the night prayer after some sleep.',
                        'من بعد العشاء إلى الفجر، وأفضله الثلث الأخير. والتهجد صلاة الليل بعد نوم.',
                        'D’après ʿIcha jusqu’à l’aube ; le meilleur est le dernier tiers. Le Tahajjoud est la prière de nuit après un peu de sommeil.'),
                    S('Two light rakʿas first', 'ابدأ بركعتين خفيفتين', 'D’abord deux rakʿas légères',
                        '“When one of you gets up at night, let him begin his prayer with two light rakʿas” (Muslim 768).',
                        '«إِذَا قَامَ أَحَدُكُمْ مِنَ اللَّيْلِ فَلْيَفْتَتِحْ صَلَاتَهُ بِرَكْعَتَيْنِ خَفِيفَتَيْنِ» (مسلم ٧٦٨).',
                        '« Quand l’un de vous se lève la nuit, qu’il commence sa prière par deux rakʿas légères » (Mouslim 768).'),
                    S('Two by two', 'مثنى مثنى', 'Deux par deux',
                        '“The prayer of the night is two by two; when you fear the dawn, pray one rakʿa as Witr” (Bukhari 990).',
                        '«صَلَاةُ اللَّيْلِ مَثْنَى مَثْنَى، فَإِذَا خَشِيَ أَحَدُكُمُ الصُّبْحَ صَلَّى رَكْعَةً وَاحِدَةً تُوتِرُ لَهُ مَا قَدْ صَلَّى» (البخاري ٩٩٠).',
                        '« La prière de la nuit se fait deux par deux ; quand tu crains l’aube, prie une rakʿa en Witr » (Boukhari 990).'),
                    S('How many', 'كم ركعة', 'Combien',
                        'ʿAʾisha: he never prayed more than eleven rakʿas, in Ramadan or out of it, long and beautiful (Bukhari 1147). There is no upper limit; two are enough.',
                        'قالت عائشة: ما كان يزيد في رمضان ولا في غيره على إحدى عشرة ركعة، يحسنهن ويطيلهن (البخاري ١١٤٧). ولا حدّ لأكثره، وركعتان تكفيان.',
                        'ʿAʾicha : il ne priait jamais plus de onze rakʿas, en Ramadan ou non, longues et belles (Boukhari 1147). Pas de limite haute ; deux suffisent.'),
                    S('His opening duʿa', 'دعاء الاستفتاح', 'Son invocation d’ouverture',
                        '«اللَّهُمَّ لَكَ الْحَمْدُ، أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ…» (Bukhari 1120).',
                        '«اللَّهُمَّ لَكَ الْحَمْدُ، أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ…» (البخاري ١١٢٠).',
                        '«اللَّهُمَّ لَكَ الْحَمْدُ، أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ…» (Boukhari 1120).'),
                    S('Close with the Witr', 'اختم بالوتر', 'Clore par le Witr',
                        'Make the Witr the last prayer of the night. If you prayed it before sleeping, pray two by two and do not repeat it.',
                        'اجعل الوتر آخر صلاتك بالليل. فإن أوترت قبل النوم فصلِّ مثنى مثنى ولا تعده.',
                        'Faites du Witr la dernière prière de la nuit. Si vous l’avez prié avant de dormir, priez deux par deux sans le refaire.')
                ] },
                { p: t('“May Allah have mercy on a man who gets up at night and prays, and wakes his wife” (Abu Dawud 1308) — and the same for a woman who wakes her husband.',
                    '«رَحِمَ اللَّهُ رَجُلًا قَامَ مِنَ اللَّيْلِ فَصَلَّى وَأَيْقَظَ امْرَأَتَهُ…» (أبو داود ١٣٠٨)، وكذلك المرأة توقظ زوجها.',
                    '« Qu’Allah fasse miséricorde à l’homme qui se lève la nuit, prie et réveille sa femme » (Abou Daoud 1308) — et de même la femme qui réveille son mari.') }
            ]
        },
        {
            id: 'three', icon: 'filter_3', title: t('The night prayer in three rakʿas', 'قيام الليل في ثلاث ركعات', 'La prière de nuit en trois rakʿas'),
            blocks: [
                { p: t('Did you know that if you pray ʿIsha, then stand and pray three rakʿas, you have prayed the night prayer?', 'تعرف إنك لو صليت العشاء، وبعدها قمت صليت ثلاث ركعات، تكون قد صليت قيام الليل؟', 'Savais-tu que si tu pries ʿIcha, puis te lèves pour prier trois rakʿas, tu as prié la prière de nuit ?') },
                { steps: [
                    S('First rakʿa', 'الركعة الأولى', 'Première rakʿa', 'Al-Fatiha, then al-Aʿla (87).', 'الفاتحة، ثم سورة الأعلى.', 'Al-Fatiha, puis al-Aʿla (87).'),
                    S('Second rakʿa', 'الركعة الثانية', 'Deuxième rakʿa', 'Al-Fatiha, then al-Kafirun (109).', 'الفاتحة، ثم سورة الكافرون.', 'Al-Fatiha, puis al-Kafiroun (109).'),
                    S('Third rakʿa', 'الركعة الثالثة', 'Troisième rakʿa', 'Al-Fatiha, then al-Ikhlas (112) — with no sitting for the tashahhud in the middle.', 'الفاتحة، ثم سورة الإخلاص — من غير التشهد الأوسط.', 'Al-Fatiha, puis al-Ikhlas (112) — sans s’asseoir pour le tashahhud au milieu.')
                ] },
                H('Ubayy ibn Kaʿb said: The Messenger of Allah ﷺ prayed the witr with “Glorify the name of your Lord, the Most High”, “Say: O disbelievers” and “Allah is One, the Eternal”.',
                    'عن أُبيّ بن كعب رضي الله عنه قال: كان رسول الله ﷺ يوتر بـ﴿سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى﴾ و﴿قُلْ يَا أَيُّهَا الْكَافِرُونَ﴾ و﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾.',
                    'Ubayy ibn Kaʿb a dit : Le Messager d’Allah ﷺ priait le witr avec « Glorifie le nom de ton Seigneur, le Très-Haut », « Dis : Ô mécréants » et « Allah est Un, l’Absolu ».',
                    t('Abu Dawud 1423', 'أبو داود ١٤٢٣', 'Abou Daoud 1423')),
                { p: t('It is the witr the Prophet ﷺ kept to, at home and on journeys. Its reward is great: it is enough that you stood a part of the night for Allah. Try it tonight, and feel the difference yourself.',
                    'وهي صلاة الوتر التي كان النبي ﷺ يحافظ عليها في الحضر والسفر، وفضلها عظيم جدًا، وكفاية إنك هتكون أقمت الليل لله. جرّبها النهارده، وهتشوف بنفسك الفرق في إحساسك.',
                    'C’est le witr que le Prophète ﷺ gardait, chez lui comme en voyage. Sa récompense est immense : il suffit que tu te sois tenu une part de la nuit pour Allah. Essaie ce soir, et sens toi-même la différence.') },
                { tip: t('From a short video by نقطة اكتشاف.', 'من مقطع قصير لصفحة «نقطة اكتشاف».', 'D’après une courte vidéo de نقطة اكتشاف.'), icon: 'play_arrow' }
            ]
        },
        {
            id: 'tarawih', icon: 'dark_mode', title: t('Tarawih in Ramadan', 'التراويح في رمضان', 'Les Tarawih en Ramadan'),
            blocks: [
                H('“Whoever stands [in prayer] in Ramadan out of faith and seeking the reward, his past sins are forgiven.”',
                    '«مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ».',
                    '« Celui qui prie la nuit en Ramadan avec foi et en espérant la récompense, ses péchés passés sont pardonnés. »',
                    t('Bukhari 37 (Abu Hurayra)', 'البخاري ٣٧ (أبو هريرة)', 'Boukhari 37 (Abou Hourayra)')),
                H('“Whoever prays with the imam until he leaves, the standing of a whole night is written for him.”',
                    '«إِنَّ الرَّجُلَ إِذَا صَلَّى مَعَ الْإِمَامِ حَتَّى يَنْصَرِفَ حُسِبَ لَهُ قِيَامُ لَيْلَةٍ».',
                    '« Celui qui prie avec l’imam jusqu’à ce qu’il parte, il lui est compté la prière d’une nuit entière. »',
                    t('Abu Dawud 1375, al-Tirmidhi 806 (Abu Dharr)', 'أبو داود ١٣٧٥، الترمذي ٨٠٦ (أبو ذر)', 'Abou Daoud 1375, at-Tirmidhi 806 (Abou Dharr)')),
                { list: [
                    t('Tarawih is the night prayer of Ramadan, prayed after ʿIsha, in congregation or at home.', 'التراويح قيام رمضان، تُصلى بعد العشاء، جماعة أو في البيت.', 'Les Tarawih sont la prière de nuit de Ramadan, après ʿIcha, en assemblée ou chez soi.'),
                    t('He ﷺ led it some nights, then stopped for fear it would be made obligatory; ʿUmar gathered the people behind one reciter, Ubayy ibn Kaʿb (Bukhari 2010).', 'صلاها ﷺ ليالي ثم ترك خشية أن تُفرض، ثم جمع عمر الناس على قارئ واحد هو أبيّ بن كعب (البخاري ٢٠١٠).', 'Il ﷺ l’a dirigée quelques nuits, puis s’est arrêté de peur qu’elle devienne obligatoire ; ʿOumar a réuni les gens derrière un récitant, Oubayy ibn Kaʿb (Boukhari 2010).'),
                    t('Eight rakʿas and the Witr follows ʿAʾisha’s report; twenty is what the people prayed in ʿUmar’s time and the view of the majority, the Malikis of Medina praying thirty-six. All are valid: what matters is praying it well.', 'ثماني ركعات مع الوتر على حديث عائشة، وعشرون ما صلاه الناس زمن عمر وقول الجمهور، وصلّى المالكية في المدينة ستًّا وثلاثين. وكل ذلك جائز، والعبرة بإحسانها.', 'Huit rakʿas et le Witr suivent le récit de ʿAʾicha ; vingt, c’est ce que priaient les gens au temps de ʿOumar et l’avis de la majorité, les malikites de Médine en priant trente-six. Tout est valable : l’essentiel est de bien la prier.'),
                    t('In the last ten nights, pray Tarawih early and Tahajjud in the last third, seeking Laylat al-Qadr.', 'وفي العشر الأواخر صلِّ التراويح أول الليل والتهجد في ثلثه الأخير، تحرّيًا لليلة القدر.', 'Dans les dix dernières nuits, priez les Tarawih tôt et le Tahajjoud au dernier tiers, en cherchant Laylat al-Qadr.')
                ] },
                { links: [
                    { href: '/al-add-at-tanazuli-li-ramadan/', icon: 'nightlight', label: t('Ramadan', 'رمضان', 'Ramadan') },
                    { href: '/surat-al-qadr/', icon: 'brightness_2', label: t('Laylat al-Qadr', 'ليلة القدر', 'Laylat al-Qadr') }
                ] }
            ]
        },
        {
            id: 'riyad', icon: 'menu_book', title: t('From Riyad al-Salihin', 'من رياض الصالحين', 'Extrait de Riyad as-Salihin'),
            blocks: [
                { p: t('The chapter on the virtue of the night prayer, with the explanation of «تطريز رياض الصالحين» (in Arabic).', 'باب فضل قيام الليل من رياض الصالحين، مع شرحه من «تطريز رياض الصالحين».', 'Le chapitre du mérite de la prière de nuit, avec l’explication de « تطريز رياض الصالحين » (en arabe).') },
                { hadith: { text: 'قال الله تعالى: ﴿ومن الليل فتهجد به نافلة لك عسى أن يبعثك ربك مقاما محمودا﴾ [الإسراء (79)].', ref: 'تطريز رياض الصالحين' } },
                { p: 'التهجد: الصلاة في الليل وقراءة القرآن بعد النوم. وقوله تعالى: ﴿نافلة لك﴾، أي: واجب عليك دون الأمة، قاله، ابن عباس. والمقام المحمود: مقام الشفاعة يوم القيامة يحمده به الأولون والآخرون.' },
                { hadith: { text: 'قال تعالى: ﴿تتجافى جنوبهم عن المضاجع﴾ [السجدة (16)] الآية.', ref: 'تطريز رياض الصالحين' } },
                { p: 'أي: يقومون لصلاة الليل وهم المتهجدون، وفي حديث معاذ عن... النبي - صلى الله عليه وسلم - ثم قال: «ألا أدلك على أبواب الخير؟ الصوم جنة والصدقة تطفئ الخطيئة، كما يطفئ الماء النار، وصلاة الرجل في جوف الليل، ثم تلا: ﴿تتجافى جنوبهم عن المضاجع يدعون ربهم خوفا وطمعا ومما رزقناهم ينفقون * فلا تعلم نفس ما أخفي لهم من قرة أعين جزاء بما كانوا يعملون﴾ [السجدة (16، 17)] الآية. وروى البغوي وغيره: أن النبي - صلى الله عليه وسلم - قال: من صلى العشاء في جماعة، كان كمن قام نصف ليلة، ومن صلى الفجر في جماعة كان كقيام ليلة».' },
                { hadith: { text: 'قال تعالى: ﴿كانوا قليلا من الليل ما يهجعون﴾ [الذاريات (17)].', ref: 'تطريز رياض الصالحين' } },
                { p: 'أي: كان هجوعهم قليلا من الليل. وقال عبد الرحمن بن زيد بن أسلم: قال رجل من بني تميم لأبي: يا أبا أسامة، صفة لا أجدها فينا، ذكر الله تعالى قوما فقال: ﴿كانوا قليلا من الليل ما يهجعون﴾، ونحن والله قليلا من الليل ما نقوم، فقال له أبي رضي الله عنه: طوبى لمن رقد إذا نعس واتقى الله إذا استيقظ.' },
                { hadith: { text: 'عن عائشة رضي الله عنها قالت: كان النبي - صلى الله عليه وسلم - يقوم من الليل حتى تتفطر قدماه، فقلت له: لم تصنع هذا، يا رسول الله، وقد غفر لك ما تقدم من ذنبك وما تأخر؟ قال: «أفلا أكون عبدا شكورا» !. متفق عليه. وعن المغيرة بن شعبة نحوه متفق عليه.', ref: 'تطريز رياض الصالحين' } },
                { p: 'هذا السؤال من عائشة عن حكمة التشمر والدأب في الطاعة، وهو مغفور له، فبين - صلى الله عليه وسلم - أنه فعل ذلك شكرا لله عز وجل.' },
                { hadith: { text: 'عن علي - رضي الله عنه - أن النبي - صلى الله عليه وسلم - طرقه وفاطمة ليلا، فقال: «ألا تصليان؟». متفق عليه.', ref: 'تطريز رياض الصالحين' } },
                { p: '«طرقه»: أتاه ليلا. وفي هذا الحديث: فضل صلاة الليل، لإيقاظه - صلى الله عليه وسلم - لعلي وفاطمة من نومهما للصلاة، واختياره لهما تلك الفضيلة على الدعة والسكون.' },
                { hadith: { text: 'عن ابن مسعود - رضي الله عنه - قال: ذكر عند النبي - صلى الله عليه وسلم - رجل نام ليلة حتى أصبح، قال: «ذاك رجل بال الشيطان في أذنيه» - أو قال: «في أذنه» -. متفق عليه.', ref: 'تطريز رياض الصالحين' } },
                { p: 'في هذا الحديث: أن إهمال حق الله إنما ينشأ عن تمكن الشيطان من الإنسان، حتى يحول بينه وبين الأعمال الصالحة. قيل: كان رجل يكذب بهذا الحديث فنام حتى االفجر فقام والبول يسيل من أذنه.' },
                { hadith: { text: 'عن أبي هريرة - رضي الله عنه - أن رسول الله - صلى الله عليه وسلم - قال: «يعقد الشيطان على قافية رأس أحدكم، إذا هو نام، ثلاث عقد، يضرب على كل عقدة: عليك ليل طويل فارقد، فإن استيقظ، فذكر الله تعالى انحلت عقدة، فإن توضأ، انحلت عقدة، فإن صلى، انحلت عقده، فأصبح نشيطا طيب النفس، وإلا أصبح خبيث النفس كسلان». متفق عليه.', ref: 'تطريز رياض الصالحين' } },
                { p: '«قافية الرأس»: آخره. في هذا الحديث: الحث على قيام الليل، وعسف النفس حتى تذل وتخرج من وثاق الشيطان.' },
                { hadith: { text: 'عن عبد الله بن سلام - رضي الله عنه - أن النبي - صلى الله عليه وسلم - قال: «أيها الناس: أفشوا السلام، وأطعموا الطعام، وصلوا بالليل والناس نيام، تدخلوا الجنة بسلام». رواه الترمذي، وقال: (حديث حسن صحيح).', ref: 'تطريز رياض الصالحين' } },
                { p: 'في هذا الحديث: بشارة لمن فعل ذلك بدخول الجنة ابتداء بغير حساب ولا عذاب.' },
                { hadith: { text: 'عن أبي هريرة - رضي الله عنه - قال: قال رسول الله - صلى الله عليه وسلم -: «أفضل الصيام بعد رمضان: شهر الله المحرم، وأفضل الصلاة بعد الفريضة: صلاة الليل». رواه مسلم.', ref: 'تطريز رياض الصالحين' } },
                { p: 'في صلاة الليل فوائد كثيرة، وخصائص في غيرها. منها: أنه وقت السكون، والخشوع، والخضوع، مع ما فيه من البعد عن الرياء. ومنها: نزول الرب سبحانه وتعالى إلى السماء الدينا. ومنها: تواطؤ القلب واللسان على القراءة كما قال تعالى: ﴿إن ناشئة الليل هي أشد وطئا وأقوم قيلا﴾ [المزمل (6)].' },
                { hadith: { text: 'عن أنس - رضي الله عنه - قال: كان رسول الله - صلى الله عليه وسلم - يفطر من الشهر حتى نظن أن لا يصوم منه، ويصوم حتى نظن أن لا يفطر منه شيئا، وكان لا تشاء أن تراه من الليل مصليا إلا رأيته، ولا نائما إلا رأيته. رواه البخاري.', ref: 'تطريز رياض الصالحين' } },
                { p: 'قال الحافظ: لم يكن لتهجده وقت معين بل بحسب ما يتيسر له القيام.' },
                { hadith: { text: 'عن عائشة رضي الله عنها: أن رسول الله - صلى الله عليه وسلم - كان يصلي إحدى عشرة ركعة - تعني في الليل - يسجد السجدة من ذلك قدر ما يقرأ أحدكم خمسين آية قبل أن يرفع رأسه، ويركع ركعتين قبل صلاة الفجر، ثم يضطجع على شقه الأيمن حتى يأتيه المنادي للصلاة. رواه البخاري.', ref: 'تطريز رياض الصالحين' } },
                { p: 'في هذا الحديث: مشروعية تطويل صلاة الليل في قيامها وركوعها وسجودها.' },
                { hadith: { text: 'عن جابر - رضي الله عنه - قال: سئل رسول الله - صلى الله عليه وسلم - أي الصلاة أفضل؟ قال: «طول القنوت». رواه مسلم.', ref: 'تطريز رياض الصالحين' } },
                { p: 'المراد بـ «القنوت»: القيام. في هذا الحديث: دليل على فضل تطويل القيام في صلاة الليل؛ لأنه محل قراءة القرآن، ولأن النبي - صلى الله عليه وسلم - كان يطول القيام في الليل، أكثر من تطويل السجود.' },
                { hadith: { text: 'عن جابر - رضي الله عنه - قال: سمعت رسول الله - صلى الله عليه وسلم - يقول: «إن في الليل لساعة، لا يوافقها رجل مسلم يسأل الله تعالى خيرا من أمر الدنيا والآخرة، إلا أعطاه إياه، وذلك كل ليلة». رواه مسلم.', ref: 'تطريز رياض الصالحين' } },
                { p: 'فيه: الحث على ادعاء في الليل، رجاء مصادفة ساعة الإجابة وأحرى ما تكون في النصف الأخير.' },
                { hadith: { text: 'عن عائشة رضي الله عنها قالت: كان رسول الله - صلى الله عليه وسلم - إذا فاتته الصلاة من الليل من وجع أو غيره، صلى من النهار ثنتي عشرة ركعة. رواه مسلم.', ref: 'تطريز رياض الصالحين' } },
                { p: 'فيه: استحباب قضاء الفوائت من النوافل المؤقتة، وكانت صلاته - صلى الله عليه وسلم - بالليل إحدى عشرة ركعة.' },
                { hadith: { text: 'عن عمر بن الخطاب - رضي الله عنه - قال: قال رسول الله - صلى الله عليه وسلم -: «من نام عن حزبه، أو عن شيء منه، فقرأه فيما بين صلاة الفجر وصلاة الظهر، كتب له كأنما قرأه من الليل». رواه مسلم.', ref: 'تطريز رياض الصالحين' } },
                { p: 'فيه: استحباب تدارك ما فات من النفل المؤقت.' },
                { hadith: { text: 'عن أبي هريرة - رضي الله عنه - قال: قال رسول الله - صلى الله عليه وسلم -: «رحم الله رجلا قام من الليل، فصلى وأيقظ امرأته، فإن أبت نضح في وجهها الماء، رحم الله امرأة قامت من الليل، فصلت وأيقظت زوجها، فإن أبى نضحت في وجهه الماء». رواه أبو داود بإسناد صحيح.', ref: 'تطريز رياض الصالحين' } },
                { p: 'في هذا الحديث: الحث على التعاون على الطاعة، وقد قال الله تعالى: ﴿وأمر أهلك بالصلاة واصطبر عليها﴾ [طه (132)].' },
                { hadith: { text: 'عن أبي هريرة وعن أبي سعيد رضي الله عنهما قالا: قال رسول الله - صلى الله عليه وسلم -: «إذا أيقظ الرجل أهله من الليل فصليا - أو صلى ركعتين جميعا، كتبا في الذاكرين والذاكرات». رواه أبو داود بإسناد صحيح.', ref: 'تطريز رياض الصالحين' } },
                { p: 'في هذا الحديث: فضيلة أمر الرجل أهله بصلاة النوافل والتطوعات كما في الفرض. وفي: مشروعية الجماعة فيها.' }
            ]
        },
        {
            id: 'salaf', icon: 'bedtime_off', title: t('The salaf at night', 'قيام الليل عند السلف', 'Les nuits des pieux prédécesseurs'),
            blocks: [
                { p: t('What the salaf said and did at night (in Arabic).', 'من أقوال السلف وأخبارهم في قيام الليل.', 'Ce que les pieux prédécesseurs disaient et faisaient la nuit (en arabe).') },
                { list: [
                    'قيام الليل: كان ثابت البناني رحمه الله يقوم الليل ويصوم النهار، وكان يقول: ما شيء أجده في قلبي ألذ عندي من قيام الليل. [موسوعة ابن أبي الدنيا 1/277]. (حياة السلف بين القول والعمل)',
                    'قال رجل لإبراهيم بن أدهم رحمه الله: إني لا أقدر على قيام الليل فصف لي دواء؟!! فقال: لا تعصه بالنهار وهو يقيمك بين يديه في الليل، فإن وقوفك بين يديه في الليل من أعظم الشرف، والعاصي لا يستحق ذلك الشرف. (الرقائق الجزء الرابع)',
                    'قال عطاء الخرساني رحمه الله: إن الرجل إذا قام من الليل متهجداً أصبح فرحاً يجد لذلك فرحاً في قلبه، وإذا غلبته عينه فنام (أي عن قيام الليل) أصبح حزيناً كأنه قد فقد شيئاً، وقد فقد أعظم الأمور له نفعا (أي قيام الليل). (الرقائق الجزء الرابع)',
                    'قيام الليل: عن الحسن رحمه الله قال: قيام الليل شرف المؤمنين، وعزهم الاستغناء عما في أيدي الناس. [موسوعة ابن أبي الدنيا 1/248]. (حياة السلف بين القول والعمل)',
                    'قيام الليل: قال رجل للحسن رحمه الله: يا أبا سعيد ما أفضل ما يتقرب به العبد إلى الله تعالى من الأعمال؟ قال: ما أعلم شيئًا يتقرب به المتقربون إلى الله أفضل من قيام العبد في جوف الليل إلى الصلاة. [موسوعة ابن أبي الدنيا 1/248]. (حياة السلف بين القول والعمل)',
                    'قيام الليل: عن عبد الله بن مسعود رضى الله عنه قال: بحسب الرجل من الخيبة، أو قال: من الشر أن يبيت ليلته لا يذكر الله حتى يصبح، فيصبح وقد بال الشيطان في أذنه. [موسوعة ابن أبي الدنيا 1/328]. (حياة السلف بين القول والعمل)',
                    'قيام الليل: قال عمرو بن العاص رضى الله عنه: ركعةٌ بالليل خيرٌ من عشرين بالنهار. [موسوعة ابن أبي الدنيا 1/247]. (حياة السلف بين القول والعمل)',
                    'قيام الليل: عن يزيد الرقاشي رحمه الله قال: بطول التهجد تقر عيون العابدين، وبطول الظمإ تفرح قلوبهم عند لقاء الله. [موسوعة ابن أبي الدنيا 1/250]. (حياة السلف بين القول والعمل)',
                    'قيام الليل: قال بعضهم: طول التهجد مهور الحور العين في الجنة. [الجامع المنتخب / 69]. (حياة السلف بين القول والعمل)',
                    'ثمرات قيام الليل: دعوة تستجاب وذنب يُغفر ومسألة تقضى وزيادة في الإيمان والتلذذ بالخشوع للرحمن وتحصيل للسكينة ونيل الطمأنينة واكتساب الحسنات ورفعة الدرجات والظفر بالنظارة والحلاوة والمهابة وطرد الأدواء من الجسد. (ساعات الليل غنائم مفقودة)',
                    'يا صاحب الذنب: قد جاءتك فرصة الغفران.. تعرض كل ليلة.. بل هي أمامك كل حين ولكنها في الثلث الأخير أقرب إلى الظفر والنيل، فعن أبي موسى عبد الله بن قيس الأشعري رضى الله عنه عن النبي صلى الله عليه وسلم قال: «إن الله تعالى يبسط يده بالليل ليتوب مسيء النهار، ويبسط يده بالنهار ليتوب مسيء الليل، حتى تطلع الشمس من مغربها». [رواه مسلم]. (ساعات الليل غنائم مفقودة)',
                    'يا صاحب النعمة: أقبل على ربك بالليل وأدِّ حق الشكر له؛ فإن قيام الليل أنسب أوقات الشكر، وهل الشكر إلا حفظ النعمة وزيادتها؟! تأمَّل في رسول الله لمَّا قام حتى تفطَّرت قدماه، فقلنا: يا رسول الله مالك؟ أما غفر الله لك ما تقدم من ذنبك وما تأخَّر؟ قال: «أفلا أكون عبدًا شكورًا» " >[رواه البخاري] ففي هذا الحديث دلالة قوية على أنَّ قيام الليل من أعظم وسائل الشكر على النعم. (ساعات الليل غنائم مفقودة)',
                    'يا طالب الحور: قم في ظلمة السحر.. وأحي ليلك بالقرآن والذكر.. والتبتل والاستغفار فإن ذاك هو مهر الحور العين في الجنة. فإن الجزاء عند الله من جنس العمل.. فما يجزي به الله المتهجدين في الليل كثرة الأزواج من الحور العين في الجنة؛ فإن المتهجد قد ترك لذة النوم بالليل، ولذة التمتع بالأزواج، ترك لحافه وفراشه طلبًا لما عند الله عزَّ وجلَّ، فعوَّضه الله خيرًا لما تركه، وكان الجزاء الحور العين، ويا نعم الجزاء، يقول النبى صلى الله عليه وسلم: «ولو أنَّ امرأة من نساء أهل الجنة اطَّلعت إلى الأرض لأضاءت ما بينهما، ولملأت ما بينهما ريحًا، ولنصيفها على رأسها خير من الدنيا وما فيها» (صحيح البخاري). (ساعات الليل غنائم مفقودة)',
                    'قال رجل للحسن البصري: يا أبا سعيد: إني أبيت معافى، وأحب قيام الليل، وأعد طهوري؛ فما بالي لا أقوم؟ فقال: «ذنوبك قيدتك». (ساعات الليل غنائم مفقودة)',
                    'قال الحسن البصري رحمه الله: إن الرجل ليذنب الذنب فيحرم به قيام الليل.',
                    'قيام الليل: عن أزهر بن مغيث بن ثابت الثعلبي رحمه الله، حدثنا أبي وكان من القوامين لله في سواد هذا الليل المظلم، قال: رأيت في منامي امرأة لا تشبه نساء أهل الدنيا فقلت: من أنت؟ قالت: حوراء أمة الله، قال: قلت: زوِّجيني نفسك، قالت: اخطبني إلى سيدي وأمهرني، قال: قلت: وما مهرك؟ قالت: طول التهجد. [موسوعة ابن أبي الدنيا 1/296]. (حياة السلف بين القول والعمل)',
                    'قال الفضيل بن عياض رحمه الله: كان يقال: من أخلاق الأنبياء والأصفياء الأخيار الطاهرة قلوبهم، خلائق ثلاثة: الحلم والإنابة وحظ من قيام الليل. (مختارات من الحكم والمواعظ)',
                    'جاء رجل إلى الحسن البصري فقال له: إني أعصي الله وأذنب، وأرى الله يعطيني ويفتح علي من الدنيا، ولا أجد أني محروم من شيء فقال له الحسن: هل تقوم الليل فقال: لا، فقال: كفاك أن حرمك الله مناجاته. (الزهد الجزء الثانى)',
                    'قال الفضيل بن عياض رحمه الله: إذا لم تقدر على قيام الليل وصيام النهار، فاعلم أنك محروم كبلتك خطيئتك.'
                ] }
            ]
        },
        {
            id: 'keep', icon: 'task_alt', title: t('To keep it', 'لتداوم عليه', 'Pour la garder'),
            blocks: [
                { check: { id: 'qiyam.keep', items: [
                    { text: t('Sleep early, with wudu and the duʿas of sleep', 'نم مبكرًا على وضوء مع أذكار النوم', 'Dormir tôt, avec les ablutions et les invocations du sommeil'), tag: 'sunnah' },
                    { text: t('An alarm twenty minutes before Fajr', 'منبّه قبل الفجر بعشرين دقيقة', 'Un réveil vingt minutes avant l’aube'), tag: 'practical' },
                    { text: t('Two light rakʿas, then as many as I can', 'ركعتان خفيفتان ثم ما استطعت', 'Deux rakʿas légères, puis autant que possible'), tag: 'sunnah' },
                    { text: t('A real duʿa in the last third', 'دعاء حقيقي في الثلث الأخير', 'Une vraie invocation au dernier tiers'), tag: 'sunnah' },
                    { text: t('The Witr as the last prayer', 'الوتر آخر الصلاة', 'Le Witr en dernier'), tag: 'sunnah' }
                ] } },
                { tip: t('Little and constant is better than much and then nothing: the deed Allah loves most is the one kept up, even if small.', 'القليل الدائم خير من الكثير المنقطع: أحب الأعمال إلى الله أدومها وإن قلّ.', 'Peu mais régulier vaut mieux que beaucoup puis rien : l’œuvre qu’Allah aime le plus est la plus constante, même petite.') },
                { links: [
                    { href: '/ash-shaf-wal-witr/', icon: 'counter_1', label: t('Shafʿ and Witr', 'الشفع والوتر', 'Chafʿ et Witr') },
                    { href: '/rafiq-an-nawm/', icon: 'bedtime', label: t('Bedtime companion', 'رفيق النوم', 'Compagnon du coucher') },
                    { href: '/adab-al-istiqaz/#night', icon: 'alarm', label: t('Waking in the night', 'إذا تعارّ من الليل', 'Réveillé dans la nuit') }
                ] }
            ]
        }
    ]
};

makeGuideApp('qiyam', DOC, { ar: 'قيام الليل', en: 'Night prayer', fr: 'La prière de la nuit' }, { saveProgress });
