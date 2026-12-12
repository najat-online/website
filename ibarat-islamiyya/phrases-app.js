import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Islamic phrases explained: 31 words Muslims say every day, in six groups, each with its meaning,
// when to say it and how to reply. List after niyatapp.com/phrases.
const P = (ar, tr, en, arText, fr) => ({ title: `${ar} · ${tr}`, text: t(en, arText, fr) });

const G = [
    ['everyday', 'chat', t('Everyday words', 'كلمات كل يوم', 'Mots de tous les jours'), [
        P('إِنْ شَاءَ اللَّه', 'In shāʾ Allāh', '“If Allah wills.” Said of anything you mean to do (18:23–24) — a promise, not a polite no.', '«إن شاء الله»: تقولها لكل ما تعزم عليه في المستقبل (الكهف ٢٣–٢٤)، وهي وعد لا اعتذار.', '« Si Allah le veut. » Pour tout ce que vous comptez faire (18:23–24) — une promesse, pas un refus poli.'),
        P('مَا شَاءَ اللَّه', 'Mā shāʾ Allāh', '“What Allah willed.” On seeing something good, so you praise without envy (18:39).', '«ما شاء الله»: عند رؤية ما يعجبك، فتُثني بلا حسد (الكهف ٣٩).', '« Ce qu’Allah a voulu. » En voyant une belle chose, pour admirer sans envie (18:39).'),
        P('بِسْمِ اللَّه', 'Bismillāh', '“In the name of Allah.” Before eating, wudu, leaving home, any good deed.', '«بسم الله»: قبل الأكل والوضوء والخروج وكل عمل صالح.', '« Au nom d’Allah. » Avant de manger, les ablutions, en sortant, avant toute bonne action.'),
        P('آمِين', 'Āmīn', '“O Allah, answer.” After al-Fatiha and after a supplication.', '«آمين»: اللهم استجب. بعد الفاتحة وبعد الدعاء.', '« Ô Allah, exauce. » Après al-Fatiha et après une invocation.'),
        P('اللَّهُ أَعْلَم', 'Allāhu aʿlam', '“Allah knows best.” When you are not sure — honesty is part of knowledge.', '«الله أعلم»: إذا لم تتيقن، فقول «لا أدري» نصف العلم.', '« Allah sait mieux. » Quand vous n’êtes pas sûr — l’honnêteté fait partie du savoir.'),
        P('وَاللَّه', 'Wallāh', '“By Allah.” An oath: keep it for the truth and for what matters.', '«والله»: يمين، فلا تحلف إلا صادقاً وفي أمر يستحق.', '« Par Allah. » Un serment : gardez-le pour le vrai et l’important.')]],
    ['dhikr', 'auto_awesome', t('Dhikr and praise', 'الذكر والثناء', 'Dhikr et louange'), [
        P('سُبْحَانَ اللَّه', 'Subḥān Allāh', '“Glory be to Allah”: He is above every flaw. Said in wonder, and 33 times after prayer.', '«سبحان الله»: تنزيه الله عن كل نقص. عند التعجب، وثلاثاً وثلاثين بعد الصلاة.', '« Gloire à Allah » : Il est au-dessus de tout défaut. Dans l’émerveillement, et 33 fois après la prière.'),
        P('الْحَمْدُ لِلَّه', 'Al-ḥamdu lillāh', '“All praise is for Allah.” In good times and bad, after eating and sneezing.', '«الحمد لله»: في السراء والضراء، وبعد الطعام والعطاس.', '« Louange à Allah. » Dans le bien et le mal, après le repas et l’éternuement.'),
        P('اللَّهُ أَكْبَر', 'Allāhu akbar', '“Allah is greater” than anything. Opens the prayer; said on climbing and on joy.', '«الله أكبر»: أكبر من كل شيء. تُفتتح بها الصلاة، وتقال عند الصعود والفرح.', '« Allah est plus grand » que tout. Ouvre la prière ; se dit en montant et dans la joie.'),
        P('أَسْتَغْفِرُ اللَّه', 'Astaghfirullāh', '“I ask Allah’s forgiveness.” After a slip, three times after prayer, and often every day.', '«أستغفر الله»: بعد الزلة، وثلاثاً بعد الصلاة، وكثيراً كل يوم.', '« Je demande pardon à Allah. » Après une faute, trois fois après la prière, et souvent chaque jour.'),
        P('سُبْحَانَ اللَّهِ وَبِحَمْدِه', 'Subḥān Allāhi wa bi-ḥamdih', '“Glory and praise be to Allah.” A hundred times a day wipes away sins (Bukhari 6405).', '«سبحان الله وبحمده»: من قالها مائة مرة حُطّت خطاياه (البخاري ٦٤٠٥).', '« Gloire et louange à Allah. » Cent fois par jour efface les péchés (Boukhari 6405).'),
        P('لَا إِلَٰهَ إِلَّا اللَّه', 'Lā ilāha illā Allāh', '“There is no god but Allah”: the best dhikr (al-Tirmidhi 3383) and the key to Paradise.', '«لا إله إلا الله»: أفضل الذكر (الترمذي ٣٣٨٣) ومفتاح الجنة.', '« Pas de dieu sauf Allah » : le meilleur dhikr (at-Tirmidhi 3383) et la clé du Paradis.')]],
    ['greetings', 'waving_hand', t('Greetings, thanks and replies', 'التحية والشكر والرد', 'Salutations, remerciements et réponses'), [
        P('السَّلَامُ عَلَيْكُم', 'As-salāmu ʿalaykum', '“Peace be upon you.” Reply: «وَعَلَيْكُمُ السَّلَام» — or better (4:86).', '«السلام عليكم»، والرد: «وعليكم السلام» أو بأحسن منها (النساء ٨٦).', '« Que la paix soit sur vous. » Réponse : «وَعَلَيْكُمُ السَّلَام» — ou mieux (4:86).'),
        P('جَزَاكَ اللَّهُ خَيْرًا', 'Jazāk Allāhu khayran', '“May Allah reward you with good”: the fullest thanks (al-Tirmidhi 2035). Reply: «وَإِيَّاكُم».', '«جزاك الله خيراً»: أبلغ الثناء (الترمذي ٢٠٣٥)، والرد: «وإياكم».', '« Qu’Allah te récompense en bien » : le plus beau merci (at-Tirmidhi 2035). Réponse : «وَإِيَّاكُم».'),
        P('بَارَكَ اللَّهُ فِيك', 'Bārak Allāhu fīk', '“May Allah bless you.” Thanks, or a reply to thanks. Reply: «وَفِيكَ بَارَكَ اللَّه».', '«بارك الله فيك»: شكر أو رد عليه، والرد: «وفيك بارك الله».', '« Qu’Allah te bénisse. » Merci, ou réponse à un merci. Réponse : «وَفِيكَ بَارَكَ اللَّه».'),
        P('اللَّهُمَّ بَارِك', 'Allāhumma bārik', '“O Allah, bless it.” On admiring something, so the eye does no harm.', '«اللهم بارك»: إذا أعجبك شيء، كي لا تصيبه العين.', '« Ô Allah, bénis-le. » En admirant une chose, pour que le regard ne nuise pas.'),
        P('اللَّهُمَّ بَارِكْ لَنَا', 'Allāhumma bārik lanā', '“O Allah, bless it for us”: over food and new things.', '«اللهم بارك لنا»: على الطعام وكل جديد.', '« Ô Allah, bénis-le pour nous » : sur la nourriture et toute chose nouvelle.'),
        P('يَرْحَمُكَ اللَّه', 'Yarḥamuk Allāh', '“May Allah have mercy on you”: to one who sneezed and said al-ḥamdu lillāh. He replies «يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُم» (Bukhari 6224).', '«يرحمك الله»: لمن عطس فحمد الله، ويرد: «يهديكم الله ويصلح بالكم» (البخاري ٦٢٢٤).', '« Qu’Allah te fasse miséricorde » : à qui a éternué et dit al-hamdou lillah. Il répond «يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُم» (Boukhari 6224).'),
        P('فِي أَمَانِ اللَّه', 'Fī amān Allāh', '“In Allah’s safekeeping”: on saying goodbye. The Sunnah adds «أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ وَخَوَاتِيمَ عَمَلِكَ».', '«في أمان الله»: عند الوداع، والسنة: «أستودع الله دينك وأمانتك وخواتيم عملك».', '« Sous la garde d’Allah » : en se quittant. La Sunna ajoute «أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ وَخَوَاتِيمَ عَمَلِكَ».'),
        P('تَبَارَكَ اللَّه', 'Tabārak Allāh', '“Blessed is Allah.” Praise on seeing something fine, like mā shāʾ Allāh.', '«تبارك الله»: ثناء عند رؤية الحسن، كـ«ما شاء الله».', '« Béni soit Allah. » Louange devant une belle chose, comme mâ châ’ Allah.')]],
    ['hardship', 'landslide', t('Hardship and trust', 'الشدة والتوكل', 'Épreuve et confiance'), [
        P('إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُون', 'Innā lillāhi wa innā ilayhi rājiʿūn', '“We belong to Allah and to Him we return”: at any loss, death above all (2:156).', '«إنا لله وإنا إليه راجعون»: عند كل مصيبة، وأعظمها الموت (البقرة ١٥٦).', '« Nous sommes à Allah et vers Lui nous retournons » : à toute perte, la mort surtout (2:156).'),
        P('لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّه', 'Lā ḥawla wa lā quwwata illā billāh', '“No power or strength except by Allah”: a treasure of Paradise (Bukhari 6384), said before a heavy task.', '«لا حول ولا قوة إلا بالله»: كنز من كنوز الجنة (البخاري ٦٣٨٤)، تقال أمام كل أمر ثقيل.', '« Pas de force ni de puissance sauf par Allah » : un trésor du Paradis (Boukhari 6384), avant une tâche lourde.'),
        P('حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيل', 'Ḥasbunā Allāhu wa niʿma al-wakīl', '“Allah is enough for us, the best Guardian”: said by Ibrahim in the fire and by the Companions under threat (3:173).', '«حسبنا الله ونعم الوكيل»: قالها إبراهيم في النار والصحابة حين خُوّفوا (آل عمران ١٧٣).', '« Allah nous suffit, quel excellent Garant » : dit par Ibrahim dans le feu et par les Compagnons menacés (3:173).'),
        P('أَعُوذُ بِاللَّه', 'Aʿūdhu billāh', '“I seek refuge in Allah”: before reciting the Quran, in anger, against evil.', '«أعوذ بالله»: قبل القراءة، وعند الغضب، ومن كل شر.', '« Je cherche refuge auprès d’Allah » : avant de réciter le Coran, dans la colère, contre le mal.')]],
    ['occasions', 'celebration', t('Occasions', 'المناسبات', 'Les occasions'), [
        P('رَمَضَانُ مُبَارَك', 'Ramaḍān mubārak', '“A blessed Ramadan”: a greeting at its start; the Companions congratulated each other on it.', '«رمضان مبارك»: تهنئة بدخوله، وكان الصحابة يبشّر بعضهم بعضاً به.', '« Ramadan béni » : un vœu à son début ; les Compagnons s’en félicitaient.'),
        P('عِيدٌ مُبَارَك', 'ʿĪd mubārak', '“A blessed Eid.” Reply in kind, or with the Companions’ words below.', '«عيد مبارك»، ويُرد بمثلها أو بقول الصحابة الآتي.', '« Aïd béni. » Répondez de même, ou par la parole des Compagnons ci-dessous.'),
        P('تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُم', 'Taqabbal Allāhu minnā wa minkum', '“May Allah accept from us and from you”: what the Companions said to one another on Eid.', '«تقبل الله منا ومنكم»: ما كان الصحابة يقوله بعضهم لبعض يوم العيد.', '« Qu’Allah accepte de nous et de vous » : ce que se disaient les Compagnons le jour de l’Aïd.'),
        P('جُمُعَةٌ مُبَارَكَة', 'Jumuʿa mubāraka', '“A blessed Friday”: a kind wish; not a Sunnah greeting, so do not make it a ritual.', '«جمعة مباركة»: دعاء حسن، وليست تحية مأثورة فلا تُتخذ شعيرة.', '« Bon vendredi béni » : un gentil vœu ; pas une salutation de la Sunna, n’en faites pas un rite.')]],
    ['honorifics', 'workspace_premium', t('Honorifics', 'عبارات التعظيم', 'Formules d’honneur'), [
        P('ﷺ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّم', 'Ṣalla Allāhu ʿalayhi wa sallam', '“Allah’s blessings and peace be upon him”: after the Prophet’s name, written in full rather than “SAW” or “PBUH”.', '«صلى الله عليه وسلم»: بعد اسم النبي، وتُكتب كاملة لا «صلعم».', '« Qu’Allah prie sur lui et le salue » : après le nom du Prophète, écrite en entier plutôt que « SAWS ».'),
        P('رَضِيَ اللَّهُ عَنْه', 'Raḍiya Allāhu ʿanhu', '“May Allah be pleased with him”: after a Companion’s name (ʿanhā for a woman, ʿanhum for many).', '«رضي الله عنه»: بعد اسم الصحابي، و«عنها» للصحابية و«عنهم» للجمع.', '« Qu’Allah l’agrée » : après le nom d’un Compagnon (ʿanhâ pour une femme, ʿanhoum au pluriel).'),
        P('سُبْحَانَهُ وَتَعَالَى', 'Subḥānahu wa taʿālā', '“Glorified and exalted is He”: after the name of Allah.', '«سبحانه وتعالى»: بعد ذكر اسم الله.', '« Gloire à Lui, l’Exalté » : après le nom d’Allah.')]]
];

const DOC = {
    lead: t('Thirty-one words Muslims say every day: what they mean, when to say them and how to reply.',
        'إحدى وثلاثون كلمة يقولها المسلم كل يوم: معناها، ومتى تقال، وكيف يُرد عليها.',
        'Trente et une expressions que les musulmans disent chaque jour : leur sens, quand les dire et comment répondre.'),
    sections: G.map(([id, icon, title, cards]) => ({ id, icon, title, blocks: [{ cards }] }))
};

makeGuideApp('phrases', DOC, { ar: 'عبارات إسلامية', en: 'Islamic phrases', fr: 'Expressions islamiques' }, { saveProgress });
