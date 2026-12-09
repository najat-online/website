// What the collections page says about each collection: its compiler, death date and what it is
// known for, the two groups it is shown in, and the questions people ask about hadith.
const t = (en, ar, fr) => ({ en, ar, fr });

export const GROUPS = [
    {
        id: 'six', ids: ['bukhari', 'muslim', 'abudawud', 'tirmidhi', 'nasai', 'ibnmajah'],
        title: t('The six canonical collections', 'الكتب الستة', 'Les six recueils canoniques'),
        sub: t('al-Kutub al-Sitta', 'أصول السنّة', 'al-Kutub as-Sitta'),
        intro: t('The two Sahihs of al-Bukhari and Muslim and the four Sunan. Together they hold most of the recorded Sunnah, and scholars turn to them first.',
                 'الصحيحان للبخاري ومسلم والسنن الأربع. تجمع معظم ما دُوِّن من السنّة، وإليها يرجع العلماء أولاً.',
                 'Les deux Sahih d’al-Boukhari et de Mouslim et les quatre Sunan. Ensemble, ils réunissent l’essentiel de la Sunna consignée, et les savants s’y réfèrent en premier.')
    },
    {
        id: 'more', ids: ['malik', 'nawawi', 'qudsi', 'dehlawi'],
        title: t('Earlier and shorter collections', 'كتب أقدم ومجموعات قصيرة', 'Recueils plus anciens et plus courts'),
        sub: t('The Muwatta and the forty hadiths', 'الموطأ والأربعينات', 'Le Muwatta et les quarante hadiths'),
        intro: t('The Muwatta of Imam Malik is older than the six books. The forty-hadith collections are short and made to be learnt by heart.',
                 'موطأ الإمام مالك أقدم من الكتب الستة، والأربعينات مجموعات قصيرة يسهل حفظها.',
                 'Le Muwatta de l’imam Malik est antérieur aux six livres. Les recueils de quarante hadiths sont courts et faits pour être appris par cœur.')
    }
];

// died: [AH, CE]
export const META = {
    bukhari: { died: [256, 870], author: t('Muhammad ibn Ismaʿil al-Bukhari', 'محمد بن إسماعيل البخاري', 'Muhammad ibn Ismaʿil al-Boukhari'),
        about: t('The most authentic book after the Quran for the scholars: al-Bukhari kept only the hadiths that met his strict conditions.',
                 'أصحّ كتاب بعد القرآن عند العلماء، لم يُخرّج فيه البخاري إلا ما وافق شروطه الدقيقة.',
                 'Le livre le plus authentique après le Coran pour les savants : al-Boukhari n’a retenu que les hadiths répondant à ses conditions strictes.') },
    muslim: { died: [261, 875], author: t('Muslim ibn al-Hajjaj al-Naysaburi', 'مسلم بن الحجاج النيسابوري', 'Mouslim ibn al-Hajjaj an-Naysabouri'),
        about: t('The second of the two Sahihs, known for gathering the chains of each hadith in one place.',
                 'ثاني الصحيحين، ويمتاز بجمع طرق الحديث الواحد في موضع واحد.',
                 'Le second des deux Sahih, connu pour réunir en un même endroit les chaînes de chaque hadith.') },
    abudawud: { died: [275, 889], author: t('Abu Dawud Sulayman ibn al-Ashʿath al-Sijistani', 'أبو داود سليمان بن الأشعث السجستاني', 'Abou Daoud Soulayman ibn al-Achʿath as-Sijistani'),
        about: t('Gathers the hadiths of legal rulings, and often notes their weaknesses.',
                 'جمع فيه أحاديث الأحكام، وكثيراً ما ينبّه على عللها.',
                 'Réunit les hadiths des règles juridiques et signale souvent leurs faiblesses.') },
    tirmidhi: { died: [279, 892], author: t('Abu ʿIsa Muhammad ibn ʿIsa al-Tirmidhi', 'أبو عيسى محمد بن عيسى الترمذي', 'Abou ʿIsa Muhammad ibn ʿIsa at-Tirmidhi'),
        about: t('Gives the grade of many hadiths and the opinions of the jurists on them.',
                 'يذكر درجة كثير من الأحاديث، وأقوال الفقهاء فيها.',
                 'Donne le degré de nombreux hadiths et l’avis des juristes à leur sujet.') },
    nasai: { died: [303, 915], author: t('Ahmad ibn Shuʿayb al-Nasaʾi', 'أحمد بن شعيب النسائي', 'Ahmad ibn Chouʿayb an-Nasaï'),
        about: t('The Sunan al-Sughra (al-Mujtaba), known for the strictness of its author towards narrators.',
                 'السنن الصغرى (المجتبى)، ويُعرف مؤلفه بتشدّده في الرجال.',
                 'Les Sunan as-Soughra (al-Moujtaba), connues pour l’exigence de leur auteur envers les rapporteurs.') },
    ibnmajah: { died: [273, 887], author: t('Muhammad ibn Yazid ibn Majah al-Qazwini', 'محمد بن يزيد بن ماجه القزويني', 'Muhammad ibn Yazid ibn Maja al-Qazwini'),
        about: t('The sixth of the six books, with hadiths not found in the other five; it also contains weak ones.',
                 'سادس الكتب الستة، وفيه زوائد على الخمسة، وفيه أحاديث ضعيفة.',
                 'Le sixième des six livres, avec des hadiths absents des cinq autres ; il en contient aussi de faibles.') },
    malik: { died: [179, 795], author: t('Malik ibn Anas', 'الإمام مالك بن أنس', 'L’imam Malik ibn Anas'),
        about: t('One of the earliest collections, compiled in Medina: hadiths together with the sayings of the Companions and the practice of the people of Medina.',
                 'من أقدم المصنّفات، أُلّف في المدينة: يجمع الأحاديث وأقوال الصحابة وعمل أهل المدينة.',
                 'L’un des plus anciens recueils, compilé à Médine : des hadiths avec les paroles des Compagnons et la pratique des gens de Médine.') },
    nawawi: { died: [676, 1277], author: t('Yahya ibn Sharaf al-Nawawi', 'يحيى بن شرف النووي', 'Yahya ibn Charaf an-Nawawi'),
        about: t('Forty-two short hadiths that gather the foundations of the religion.',
                 'اثنان وأربعون حديثاً قصيراً تجمع قواعد الدين.',
                 'Quarante-deux hadiths courts qui réunissent les fondements de la religion.') },
    qudsi: { died: null, author: t('A selection of hadith qudsi', 'مختارات من الأحاديث القدسية', 'Une sélection de hadiths qudsi'),
        about: t('Sayings in which the Prophet ﷺ relates the words of Allah, each with its source.',
                 'أحاديث يرويها النبي ﷺ عن ربّه عزّ وجلّ، مع تخريج كل حديث.',
                 'Des paroles où le Prophète ﷺ rapporte les paroles d’Allah, chacune avec sa source.') },
    dehlawi: { died: [1176, 1762], author: t('Shah Waliullah al-Dehlawi', 'شاه ولي الله الدهلوي', 'Shah Waliullah ad-Dehlawi'),
        about: t('Forty short sayings of wisdom chosen by Shah Waliullah.',
                 'أربعون حديثاً قصيراً من جوامع الكلم اختارها شاه ولي الله.',
                 'Quarante paroles brèves et sages choisies par Shah Waliullah.') }
};

export const FAQ = [
    { q: t('What is a hadith?', 'ما الحديث؟', 'Qu’est-ce qu’un hadith ?'),
      a: t('A report of what the Prophet ﷺ said, did or approved. Each hadith has a chain of narrators (isnad), and a text (matn).',
           'ما أُثر عن النبي ﷺ من قول أو فعل أو تقرير. ولكل حديث سند (سلسلة الرواة) ومتن (النص).',
           'Le récit de ce que le Prophète ﷺ a dit, fait ou approuvé. Chaque hadith a une chaîne de rapporteurs (isnad) et un texte (matn).') },
    { q: t('Which collections are the most authentic?', 'ما أصحّ كتب الحديث؟', 'Quels recueils sont les plus authentiques ?'),
      a: t('Sahih al-Bukhari and Sahih Muslim, called the two Sahihs: the scholars accepted their connected hadiths. The four Sunan contain sahih and hasan hadiths, and some weak ones.',
           'صحيح البخاري وصحيح مسلم، ويُسمّيان الصحيحين: تلقّت الأمة أحاديثهما المسندة بالقبول. وفي السنن الأربع الصحيح والحسن وبعض الضعيف.',
           'Sahih al-Boukhari et Sahih Mouslim, appelés les deux Sahih : les savants ont accepté leurs hadiths à chaîne continue. Les quatre Sunan contiennent des hadiths sahih et hasan, et quelques faibles.') },
    { q: t('What do the grades mean?', 'ما معنى درجات الحديث؟', 'Que signifient les degrés ?'),
      a: t('Sahih (sound): a continuous chain of upright and precise narrators, with no irregularity or hidden defect. Hasan (good): the same, with a narrator of lighter precision. Daʿif (weak): one of these conditions is missing. Where a hadith has a grade, it is shown with the name of the scholar who gave it.',
           'الصحيح: ما اتصل سنده بنقل العدل الضابط عن مثله من غير شذوذ ولا علّة. والحسن: مثله إلا أن في رواته من خفّ ضبطه. والضعيف: ما فقد شرطاً من ذلك. وتُذكر الدرجة مع اسم العالم الذي حكم بها حين تتوفر.',
           'Sahih (authentique) : une chaîne continue de rapporteurs intègres et précis, sans anomalie ni défaut caché. Hasan (bon) : de même, avec un rapporteur moins précis. Daʿif (faible) : l’une de ces conditions manque. Quand un hadith a un degré, il est affiché avec le nom du savant qui l’a donné.') },
    { q: t('Where does the text come from?', 'من أين النصوص؟', 'D’où viennent les textes ?'),
      a: t('From the open hadith-api dataset (Arabic, English and French), hosted on this site. Its numbering can differ from printed editions: check the Arabic against a trusted printed copy before relying on a reference.',
           'من مجموعة hadith-api المفتوحة (بالعربية والإنجليزية والفرنسية)، مستضافة في هذا الموقع. وقد يختلف ترقيمها عن الطبعات المطبوعة، فراجع النص العربي في نسخة موثوقة قبل الاعتماد على الإحالة.',
           'Du jeu de données ouvert hadith-api (arabe, anglais et français), hébergé sur ce site. Sa numérotation peut différer des éditions imprimées : vérifiez l’arabe dans une copie imprimée fiable avant de vous appuyer sur une référence.') }
];
