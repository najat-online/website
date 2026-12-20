import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The sick: patience and reward, how the sick person prays, and visiting the sick with the duʿas.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Illness wipes away sins, and the deeds you used to do keep being written. Here is how to pray when ill, and how to visit someone who is.',
        'المرض يكفّر الذنوب، وما كنت تعمله يُكتب لك كما هو. هذه صلاة المريض، وآداب عيادته.',
        'La maladie efface les péchés, et les œuvres que vous faisiez continuent d’être écrites. Voici comment prier malade, et comment rendre visite à un malade.'),
    sections: [
        {
            id: 'reward', icon: 'healing', title: t('Nothing is lost', 'لا يضيع شيء', 'Rien n’est perdu'),
            blocks: [
                H('“No fatigue, illness, worry, grief, harm or sorrow befalls a Muslim, not even a thorn that pricks him, but Allah wipes away some of his sins by it.”',
                    '«مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حُزْنٍ وَلَا أَذًى وَلَا غَمٍّ، حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ».',
                    '« Aucune fatigue, maladie, inquiétude, tristesse, nuisance ou peine n’atteint le musulman, pas même une épine qui le pique, sans qu’Allah n’efface par elle une part de ses péchés. »',
                    t('Bukhari 5641 (Abu Saʿid and Abu Hurayra)', 'البخاري ٥٦٤١ (أبو سعيد وأبو هريرة)', 'Boukhari 5641 (Abou Saʿid et Abou Hourayra)')),
                H('“When the servant falls ill or travels, there is written for him the like of what he used to do when at home and healthy.”',
                    '«إِذَا مَرِضَ الْعَبْدُ أَوْ سَافَرَ كُتِبَ لَهُ مِثْلُ مَا كَانَ يَعْمَلُ مُقِيمًا صَحِيحًا».',
                    '« Lorsque le serviteur tombe malade ou voyage, il lui est écrit l’équivalent de ce qu’il faisait chez lui en bonne santé. »',
                    t('Bukhari 2996 (Abu Musa)', 'البخاري ٢٩٩٦ (أبو موسى)', 'Boukhari 2996 (Abou Moussa)')),
                { list: [
                    t('Seeking treatment is part of trusting Allah, not against it.', 'التداوي من التوكل لا ينافيه.', 'Se soigner fait partie de la confiance en Allah, et ne la contredit pas.'),
                    t('You may say where it hurts and how much; complaining to people is not the same as telling the doctor.', 'لك أن تصف ألمك وشدته؛ وليس إخبار الطبيب كالشكوى إلى الناس.', 'Vous pouvez dire où et combien vous avez mal ; informer le médecin n’est pas se plaindre aux gens.'),
                    t('Do not wish for death because of the pain.', 'لا تتمنَّ الموت لضرّ نزل بك.', 'Ne souhaitez pas la mort à cause de la douleur.')
                ] },
                { links: [{ href: '/sadaqa-abdi/', icon: 'counter_5', label: t('The five sayings for the sick', 'الكلمات الخمس للمريض', 'Les cinq paroles du malade') }] }
            ]
        },
        {
            id: 'pray', icon: 'airline_seat_recline_normal', title: t('How the sick person prays', 'صلاة المريض', 'La prière du malade'),
            blocks: [
                H('“Pray standing; if you cannot, then sitting; and if you cannot, then on your side.”',
                    '«صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا، فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ».',
                    '« Prie debout ; si tu ne peux pas, assis ; et si tu ne peux pas, sur le côté. »',
                    t('Bukhari 1117 (ʿImran ibn Husayn)', 'البخاري ١١١٧ (عمران بن حصين)', 'Boukhari 1117 (ʿImran ibn Houssayn)')),
                { steps: [
                    { title: t('Standing, as far as you can', 'قائمًا ما استطعت', 'Debout, autant que possible'), text: t('Leaning on a stick or a wall is fine. Sit for what you cannot do standing.', 'ولو متكئًا على عصا أو جدار. واجلس فيما لا تقدر عليه قائمًا.', 'Même appuyé sur une canne ou un mur. Asseyez-vous pour ce que vous ne pouvez faire debout.') },
                    { title: t('Sitting', 'قاعدًا', 'Assis'), text: t('On the floor or a chair. Bow by leaning forward, and lean lower for the prostration.', 'على الأرض أو كرسي. اركع بالانحناء، واجعل السجود أخفض من الركوع.', 'Au sol ou sur une chaise. Inclinez-vous en avant, et plus bas pour la prosternation.') },
                    { title: t('On your side', 'على جنب', 'Sur le côté'), text: t('Preferably the right side, facing the qibla. If not, on your back with the feet toward the qibla.', 'والأيمن أفضل، ووجهك إلى القبلة. فإن لم تستطع فمستلقيًا ورجلاك إلى القبلة.', 'De préférence le côté droit, face à la qibla. Sinon, sur le dos, les pieds vers la qibla.') },
                    { title: t('With the head, then the eyes', 'بالرأس ثم بالعين', 'De la tête, puis des yeux'), text: t('Nod for bowing and prostrating; if you cannot, many scholars say with the eyes, and then with the heart.', 'أومئ برأسك للركوع والسجود؛ فإن عجزت فبعينيك عند كثير من العلماء، ثم بقلبك.', 'Hochez la tête pour l’inclinaison et la prosternation ; sinon, pour beaucoup de savants, des yeux, puis du cœur.') }
                ] },
                { list: [
                    t('The prayer is not dropped while the mind is clear. If wudu is hard, make tayammum; if facing the qibla is hard, pray as you are.', 'لا تسقط الصلاة ما دام العقل حاضرًا. فإن شق الوضوء فالتيمم، وإن شق استقبال القبلة فصلِّ على حالك.', 'La prière ne tombe pas tant que l’esprit est clair. Si les ablutions sont difficiles, le tayammum ; si s’orienter est difficile, priez comme vous êtes.'),
                    t('If each prayer on time is too hard, you may join Dhuhr with ʿAsr and Maghrib with ʿIsha (the Maliki and Hanbali view).', 'وإن شق عليك أداء كل صلاة في وقتها فلك الجمع بين الظهر والعصر والمغرب والعشاء (وهو قول المالكية والحنابلة).', 'Si chaque prière à son heure est trop dure, vous pouvez joindre Dhohr et ʿAsr, Maghrib et ʿIcha (avis malikite et hanbalite).')
                ] },
                { links: [{ href: '/at-tahara/', icon: 'clean_hands', label: t('Tayammum', 'التيمم', 'Le tayammum') }] }
            ]
        },
        {
            id: 'visit', icon: 'volunteer_activism', title: t('Visiting the sick', 'عيادة المريض', 'Rendre visite au malade'),
            blocks: [
                H('“Whoever visits a sick person remains in the harvest of Paradise until he returns.”',
                    '«عَائِدُ الْمَرِيضِ فِي مَخْرَفَةِ الْجَنَّةِ حَتَّى يَرْجِعَ».',
                    '« Celui qui rend visite à un malade est dans la cueillette du Paradis jusqu’à son retour. »',
                    t('Muslim 2568 (Thawban)', 'مسلم ٢٥٦٨ (ثوبان)', 'Mouslim 2568 (Thawban)')),
                H('Allah will say on the Day of Resurrection: “Son of Adam, I was ill and you did not visit Me.” He will say: “My Lord, how could I visit You, when You are the Lord of the worlds?” He will say: “Did you not know that My servant so-and-so was ill and you did not visit him? Had you visited him, you would have found Me with him.”',
                    '«إِنَّ اللَّهَ عَزَّ وَجَلَّ يَقُولُ يَوْمَ الْقِيَامَةِ: يَا ابْنَ آدَمَ مَرِضْتُ فَلَمْ تَعُدْنِي، قَالَ: يَا رَبِّ كَيْفَ أَعُودُكَ وَأَنْتَ رَبُّ الْعَالَمِينَ؟ قَالَ: أَمَا عَلِمْتَ أَنَّ عَبْدِي فُلَانًا مَرِضَ فَلَمْ تَعُدْهُ، أَمَا عَلِمْتَ أَنَّكَ لَوْ عُدْتَهُ لَوَجَدْتَنِي عِنْدَهُ».',
                    'Allah dira au Jour de la Résurrection : « Fils d’Adam, J’étais malade et tu ne M’as pas rendu visite. » Il dira : « Seigneur, comment Te rendrais-je visite, alors que Tu es le Seigneur des mondes ? » Il dira : « Ne savais-tu pas que Mon serviteur untel était malade et que tu ne lui as pas rendu visite ? Si tu l’avais fait, tu M’aurais trouvé auprès de lui. »',
                    t('Muslim 2569 (Abu Hurayra)', 'مسلم ٢٥٦٩ (أبو هريرة)', 'Mouslim 2569 (Abou Hourayra)')),
                { steps: [
                    { title: t('Say to him', 'قل له', 'Dites-lui'), text: t('«لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ» — No harm, a purification, if Allah wills (Bukhari 3616).', '«لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ» (البخاري ٣٦١٦).', '«لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ» — Pas de mal, une purification, si Allah le veut (Boukhari 3616).') },
                    { title: t('Seven times', 'سبع مرات', 'Sept fois'), text: t('«أَسْأَلُ اللَّهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَكَ» — I ask Allah the Mighty, Lord of the mighty Throne, to cure you (Abu Dawud 3106).', '«أَسْأَلُ اللَّهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَكَ» سبع مرات (أبو داود ٣١٠٦).', '«أَسْأَلُ اللَّهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَكَ» — Je demande à Allah l’Immense, Seigneur du Trône immense, de te guérir (Abou Daoud 3106).') },
                    { title: t('With the right hand on him', 'ماسحًا بيمينك', 'La main droite posée sur lui'), text: t('«اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا» (Bukhari 5743).', '«اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا» (البخاري ٥٧٤٣).', '«اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا» (Boukhari 5743).') },
                    { title: t('For your own pain', 'لألمك أنت', 'Pour votre propre douleur'), text: t('Hand on the place of pain: «بِسْمِ اللَّهِ» three times, then seven times «أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ» (Muslim 2202).', 'ضع يدك على موضع الألم وقل: «بِسْمِ اللَّهِ» ثلاثًا، ثم سبعًا: «أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ» (مسلم ٢٢٠٢).', 'La main sur l’endroit douloureux : «بِسْمِ اللَّهِ» trois fois, puis sept fois «أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ» (Mouslim 2202).') }
                ] },
                { check: { id: 'marid.visit', items: [
                    { text: t('Keep the visit short, unless he wants you to stay', 'خفّف الزيارة إلا أن يحب بقاءك', 'Visite courte, sauf s’il souhaite que vous restiez'), tag: 'practical' },
                    { text: t('Speak of hope and recovery, not of other people’s illnesses', 'تحدث بالرجاء والعافية لا بأمراض الناس', 'Parlez d’espoir et de guérison, pas des maladies des autres'), tag: 'practical' },
                    { text: t('Ask him to make duʿa for you', 'اطلب منه أن يدعو لك', 'Demandez-lui d’invoquer pour vous'), tag: 'sunnah' },
                    { text: t('Offer real help: a meal, a lift, the children', 'اعرض عونًا حقيقيًا: طعامًا أو توصيلًا أو رعاية الأولاد', 'Proposez une aide concrète : un repas, un trajet, les enfants'), tag: 'practical' }
                ] } },
                { links: [{ href: '/al-ibada-maa-al-ajz/', icon: 'accessibility', label: t('Worship when unable', 'العبادة مع العجز', 'L’adoration quand on ne peut pas') }, { href: '/ar-ruqya-ash-shariyya/', icon: 'healing', label: t('Ruqya', 'الرقية', 'La roqya') }] }
            ]
        }
    ]
};

makeGuideApp('marid', DOC, { ar: 'المريض', en: 'When you are ill', fr: 'Quand on est malade' }, { saveProgress });
