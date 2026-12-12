import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Remembering death in daily life: why the Sunnah asks for it, what follows a person into the grave,
// what keeps earning after death, and a checklist to be ready (will, debts, rights, repentance).
// Hadith wording checked in /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const DOC = {
    lead: t('Not to make life sad, but to make it count: remembering death puts each day in its place.',
        'لا ليُحزن الحياة، بل ليُعطيها قيمتها: ذكر الموت يضع كل يوم في موضعه.',
        'Non pour attrister la vie, mais pour lui donner son poids : se souvenir de la mort remet chaque jour à sa place.'),
    sections: [
        {
            id: 'remember', icon: 'hourglass_bottom', title: t('Remember it often', 'أكثروا ذكره', 'Souvenez-vous-en souvent'),
            blocks: [
                { verse: [3, 185] },
                { hadith: { text: t('“Remember often the destroyer of pleasures” — meaning death.', '«أَكْثِرُوا ذِكْرَ هَاذِمِ اللَّذَّاتِ» يَعْنِي الْمَوْتَ.', '« Rappelez-vous souvent le destructeur des plaisirs » — c’est-à-dire la mort.'),
                    ref: t('Tirmidhi 2307; Ibn Majah 4258', 'الترمذي ٢٣٠٧؛ ابن ماجه ٤٢٥٨', 'Tirmidhi 2307 ; Ibn Maja 4258') } },
                { p: t('Remembering death softens the heart, makes small worldly worries smaller, and pushes us to repent and do good while we still can.',
                    'ذكر الموت يُليّن القلب، ويُصغّر هموم الدنيا، ويدفع إلى التوبة والعمل الصالح ما دام في العمر بقية.',
                    'Se souvenir de la mort adoucit le cœur, rapetisse les soucis de ce monde, et pousse à se repentir et à faire le bien tant qu’il est temps.') }
            ]
        },
        {
            id: 'stranger', icon: 'directions_walk', title: t('A traveller in this world', 'عابر سبيل', 'Un voyageur en ce monde'),
            blocks: [
                { hadith: { text: t('“Be in this world as if you were a stranger or a traveller.” And Ibn ʿUmar used to say: “In the evening, do not wait for the morning; in the morning, do not wait for the evening. Take from your health for your illness, and from your life for your death.”',
                    '«كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ، أَوْ عَابِرُ سَبِيلٍ». وَكَانَ ابْنُ عُمَرَ يَقُولُ: إِذَا أَمْسَيْتَ فَلاَ تَنْتَظِرِ الصَّبَاحَ، وَإِذَا أَصْبَحْتَ فَلاَ تَنْتَظِرِ الْمَسَاءَ، وَخُذْ مِنْ صِحَّتِكَ لِمَرَضِكَ، وَمِنْ حَيَاتِكَ لِمَوْتِكَ.',
                    '« Sois en ce monde comme un étranger ou un passant. » Et Ibn ʿUmar disait : « Le soir, n’attends pas le matin ; le matin, n’attends pas le soir. Prends de ta santé pour ta maladie, et de ta vie pour ta mort. »'),
                    ref: t('Bukhari 6416', 'البخاري ٦٤١٦', 'Boukhari 6416') } },
                { hadith: { text: t('“Two blessings many people lose out on: health and free time.”', '«نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ، الصِّحَّةُ وَالْفَرَاغُ».', '« Deux bienfaits dont beaucoup de gens sont lésés : la santé et le temps libre. »'),
                    ref: t('Bukhari 6412', 'البخاري ٦٤١٢', 'Boukhari 6412') } }
            ]
        },
        {
            id: 'sudden', icon: 'schedule', title: t('It comes without warning', 'يأتي بغتة', 'Elle vient sans prévenir'),
            blocks: [
                { verse: [63, 10, 11] },
                { verse: [62, 8] },
                { hadith: { text: t('In his last moments the Prophet ﷺ said: “There is no god but Allah; truly death has its agonies.” Then he raised his hand and kept saying: “With the highest companion.”',
                    'قال النبي ﷺ في مرض موته: «لاَ إِلَهَ إِلاَّ اللَّهُ، إِنَّ لِلْمَوْتِ سَكَرَاتٍ». ثُمَّ نَصَبَ يَدَهُ فَجَعَلَ يَقُولُ: «فِي الرَّفِيقِ الأَعْلَى».',
                    'Dans ses derniers instants, le Prophète ﷺ dit : « Il n’y a de dieu qu’Allah ; la mort a vraiment ses agonies. » Puis il leva la main et répétait : « Avec le Compagnon suprême. »'),
                    ref: t('Bukhari 6510', 'البخاري ٦٥١٠', 'Boukhari 6510') } }
            ]
        },
        {
            id: 'follows', icon: 'footprint', title: t('What goes with you', 'ما يبقى معك', 'Ce qui vous accompagne'),
            blocks: [
                { hadith: { text: t('“Three follow the dead: two return and one stays. His family, his wealth and his deeds follow him; his family and his wealth return, and his deeds stay.”',
                    '«يَتْبَعُ الْمَيِّتَ ثَلاَثَةٌ، فَيَرْجِعُ اثْنَانِ وَيَبْقَى مَعَهُ وَاحِدٌ، يَتْبَعُهُ أَهْلُهُ وَمَالُهُ وَعَمَلُهُ، فَيَرْجِعُ أَهْلُهُ وَمَالُهُ، وَيَبْقَى عَمَلُهُ».',
                    '« Trois suivent le mort : deux reviennent et un reste. Sa famille, ses biens et ses œuvres le suivent ; sa famille et ses biens reviennent, et ses œuvres restent. »'),
                    ref: t('Bukhari 6514', 'البخاري ٦٥١٤', 'Boukhari 6514') } },
                { hadith: { text: t('“When a person dies, his deeds come to an end except three: an ongoing charity, knowledge that benefits, or a righteous child who prays for him.”',
                    '«إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلاَّ مِنْ ثَلاَثَةٍ: إِلاَّ مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ».',
                    '« Quand l’homme meurt, ses œuvres s’arrêtent sauf trois : une aumône continue, une science utile, ou un enfant vertueux qui prie pour lui. »'),
                    ref: t('Muslim 1631', 'مسلم ١٦٣١', 'Mouslim 1631') } },
                { cards: [
                    { icon: 'water_drop', title: t('Ongoing charity', 'صدقة جارية', 'Aumône continue'), text: t('A well, a share in a mosque, a book, a tree — what keeps helping after you.', 'بئر، أو مساهمة في مسجد، أو كتاب، أو شجرة: ما يبقى نفعه بعدك.', 'Un puits, une part de mosquée, un livre, un arbre — ce qui continue d’aider après vous.') },
                    { icon: 'school', title: t('Useful knowledge', 'علم يُنتفع به', 'Science utile'), text: t('Teach what you know, even a surah or a dua.', 'علّم ما تعرف، ولو سورة أو دعاء.', 'Enseignez ce que vous savez, ne serait-ce qu’une sourate ou une invocation.') },
                    { icon: 'family_restroom', title: t('A righteous child', 'ولد صالح', 'Un enfant vertueux'), text: t('Raise your children on prayer and good character.', 'ربِّ أولادك على الصلاة وحسن الخلق.', 'Élevez vos enfants dans la prière et le bon caractère.') }] }
            ]
        },
        {
            id: 'ready', icon: 'checklist', title: t('Getting ready', 'الاستعداد', 'Se préparer'),
            blocks: [
                { hadith: { text: t('“It is not right for a Muslim who has something to bequeath to spend two nights without his will written down with him.”',
                    '«مَا حَقُّ امْرِئٍ مُسْلِمٍ لَهُ شَىْءٌ يُوصِي فِيهِ يَبِيتُ لَيْلَتَيْنِ إِلاَّ وَوَصِيَّتُهُ مَكْتُوبَةٌ عِنْدَهُ».',
                    '« Il n’est pas permis à un musulman qui a quelque chose à léguer de passer deux nuits sans que son testament soit écrit chez lui. »'),
                    ref: t('Bukhari 2738', 'البخاري ٢٧٣٨', 'Boukhari 2738') } },
                { check: { id: 'death.ready', items: [
                    { text: t('Repent sincerely, and keep repenting', 'تُب توبةً صادقة، وجدّدها', 'Repentez-vous sincèrement, et renouvelez-le') },
                    { text: t('Pray the five prayers on time', 'حافظ على الصلوات الخمس في وقتها', 'Priez les cinq prières à l’heure') },
                    { text: t('Write your will', 'اكتب وصيتك', 'Écrivez votre testament'), note: t('A bequest may not exceed a third (Bukhari 2742), nor go to an heir (Abu Dawud 2870; Tirmidhi 2120).', 'لا تزيد الوصية على الثلث (البخاري ٢٧٤٢)، و«لا وصية لوارث» (أبو داود ٢٨٧٠؛ الترمذي ٢١٢٠).', 'Un legs ne dépasse pas le tiers (Boukhari 2742), et ne va pas à un héritier (Abou Daoud 2870 ; Tirmidhi 2120).') },
                    { text: t('Write down your debts — what you owe and what you are owed', 'اكتب ديونك: ما عليك وما لك', 'Notez vos dettes — ce que vous devez et ce qu’on vous doit'), note: t('“The believer’s soul is held by his debt until it is paid.” (Tirmidhi 1078)', '«نَفْسُ الْمُؤْمِنِ مُعَلَّقَةٌ بِدَيْنِهِ حَتَّى يُقْضَى عَنْهُ» (الترمذي ١٠٧٨)', '« L’âme du croyant reste suspendue à sa dette jusqu’à ce qu’elle soit payée. » (Tirmidhi 1078)') },
                    { text: t('Return what belongs to others, and ask forgiveness of those you wronged', 'ردّ الحقوق إلى أهلها، واستحلّ من ظلمت', 'Rendez ce qui appartient à autrui, et demandez pardon à ceux que vous avez lésés') },
                    { text: t('Start an ongoing charity, even a small one', 'ابدأ صدقةً جارية ولو صغيرة', 'Commencez une aumône continue, même petite') },
                    { text: t('Visit the graves from time to time', 'زُر القبور بين حين وآخر', 'Visitez les tombes de temps en temps'), note: t('“Visit the graves, for they remind you of death.” (Muslim 976)', '«زُورُوا الْقُبُورَ فَإِنَّهَا تُذَكِّرُ الْمَوْتَ» (مسلم ٩٧٦)', '« Visitez les tombes, car elles rappellent la mort. » (Mouslim 976)') },
                    { text: t('Attend funerals and pray over the dead', 'اشهد الجنائز وصلِّ على الأموات', 'Assistez aux funérailles et priez sur les morts'), note: t('A qirat for the prayer, two if you stay until the burial — each like a great mountain. (Bukhari 1325)', 'قيراطٌ لمن صلّى، وقيراطان لمن شهد الدفن، كلٌّ مثل الجبل العظيم (البخاري ١٣٢٥).', 'Un qirat pour la prière, deux si vous restez jusqu’à l’enterrement — chacun comme une grande montagne. (Boukhari 1325)') }] } },
                { links: [
                    { href: '/atwal-aya-fil-quran/', icon: 'receipt_long', label: t('The verse of debt', 'آية الدين', 'Le verset de la dette') },
                    { href: '/al-mawarith/', icon: 'account_tree', label: t('Inheritance', 'المواريث', 'L’héritage') },
                    { href: '/al-janaza/', icon: 'deceased', label: t('The funeral', 'الجنازة', 'Les funérailles') }] }
            ]
        },
        {
            id: 'hope', icon: 'favorite', title: t('With hope, not despair', 'بالرجاء لا باليأس', 'Avec espoir, sans désespoir'),
            blocks: [
                { hadith: { text: t('“None of you should die except while thinking well of Allah.”', '«لاَ يَمُوتَنَّ أَحَدُكُمْ إِلاَّ وَهُوَ يُحْسِنُ بِاللَّهِ الظَّنَّ».', '« Que nul d’entre vous ne meure sans avoir une bonne opinion d’Allah. »'),
                    ref: t('Muslim 2877', 'مسلم ٢٨٧٧', 'Mouslim 2877') } },
                { verse: [39, 53] },
                { tip: t('Remember death to live better, not to stop living: work, love your family, do good — and be ready.',
                    'اذكر الموت لتحيا أحسن، لا لتكفّ عن الحياة: اعمل، وأحبّ أهلك، وافعل الخير، وكن مستعداً.',
                    'Souvenez-vous de la mort pour mieux vivre, non pour cesser de vivre : travaillez, aimez votre famille, faites le bien — et soyez prêt.') }
            ]
        }
    ]
};

makeGuideApp('death', DOC, { ar: 'ذكر الموت', en: 'Remembering death', fr: 'Se souvenir de la mort' }, { saveProgress });
