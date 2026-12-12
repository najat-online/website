import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Day of Judgement and being ready for it: no one knows the Hour nor the moment of his own death,
// the questions every servant is asked, what is judged first, the scales and the book, the shade —
// and a checklist to prepare. Hadith wording checked in /api/hadith; Muslim by its usual numbers.
const DOC = {
    lead: t('A day that will surely come, and a death that can come at any moment. A reminder to be ready — with hope in Allah’s mercy.',
        'يومٌ آتٍ لا ريب فيه، وموتٌ قد يأتي في أي لحظة. تذكرةٌ لنكون مستعدين، مع الرجاء في رحمة الله.',
        'Un jour qui viendra sans aucun doute, et une mort qui peut venir à tout instant. Un rappel pour être prêt — avec l’espoir en la miséricorde d’Allah.'),
    sections: [
        {
            id: 'unknown', icon: 'schedule', title: t('No one knows the hour', 'لا يعلم الساعة إلا الله', 'Nul ne connaît l’Heure'),
            blocks: [
                { verse: [31, 34] },
                { tip: t('No soul knows in which land it will die — nor on which day. Anyone can pass away at any moment, young or old, healthy or ill. The time to prepare is now.',
                    '«وما تدري نفسٌ بأي أرضٍ تموت»، ولا في أي يوم. قد يموت أي أحد في أي لحظة، صغيراً أو كبيراً، صحيحاً أو مريضاً. فوقت الاستعداد هو الآن.',
                    'Aucune âme ne sait en quelle terre elle mourra — ni quel jour. Chacun peut partir à tout instant, jeune ou vieux, en bonne santé ou malade. Le moment de se préparer, c’est maintenant.') },
                { links: [{ href: '/dhikr-al-mawt/', icon: 'hourglass_bottom', label: t('Remembering death', 'ذكر الموت', 'Se souvenir de la mort') }] }
            ]
        },
        {
            id: 'day', icon: 'public', title: t('That Day', 'ذلك اليوم', 'Ce Jour-là'),
            blocks: [
                { verse: [22, 1, 2] },
                { verse: [99, 1, 8] }
            ]
        },
        {
            id: 'questions', icon: 'help', title: t('Four questions', 'أربعة أسئلة', 'Quatre questions'),
            blocks: [
                { hadith: { text: t('“The feet of a servant will not move on the Day of Resurrection until he is asked about his life and how he spent it, his knowledge and what he did with it, his wealth — where he earned it and how he spent it — and his body and how he wore it out.”',
                    '«لاَ تَزُولُ قَدَمَا عَبْدٍ يَوْمَ الْقِيَامَةِ حَتَّى يُسْأَلَ عَنْ عُمْرِهِ فِيمَا أَفْنَاهُ، وَعَنْ عِلْمِهِ فِيمَا فَعَلَ، وَعَنْ مَالِهِ مِنْ أَيْنَ اكْتَسَبَهُ وَفِيمَا أَنْفَقَهُ، وَعَنْ جِسْمِهِ فِيمَا أَبْلاَهُ».',
                    '« Les pieds du serviteur ne bougeront pas au Jour de la Résurrection avant qu’il ne soit interrogé sur sa vie et ce qu’il en a fait, sur son savoir et ce qu’il en a fait, sur ses biens — d’où il les a acquis et comment il les a dépensés — et sur son corps et comment il l’a usé. »'),
                    ref: t('Tirmidhi 2417 (hasan sahih)', 'الترمذي ٢٤١٧ (حسن صحيح)', 'at-Tirmidhi 2417 (hasan sahih)') } },
                { cards: [
                    { icon: 'hourglass_bottom', title: t('Your life', 'عمرك', 'Votre vie'), text: t('Where do your days go?', 'فيمَ تذهب أيامك؟', 'Où vont vos journées ?') },
                    { icon: 'school', title: t('Your knowledge', 'علمك', 'Votre savoir'), text: t('Do you act on what you know?', 'هل تعمل بما تعلم؟', 'Agissez-vous selon ce que vous savez ?') },
                    { icon: 'payments', title: t('Your money', 'مالك', 'Votre argent'), text: t('Is it earned lawfully and spent well?', 'أمن حلال كسبته، وفي خير أنفقته؟', 'Est-il gagné licitement et bien dépensé ?') },
                    { icon: 'accessibility_new', title: t('Your body', 'جسمك', 'Votre corps'), text: t('In what do you use your strength?', 'فيمَ تُفني قوتك؟', 'À quoi employez-vous votre force ?') }] }
            ]
        },
        {
            id: 'first', icon: 'gavel', title: t('What is judged first', 'أول ما يُحاسب عليه', 'Ce qui est jugé en premier'),
            blocks: [
                { hadith: { text: t('“The first of his deeds a servant will be held to account for on the Day of Resurrection is his prayer: if it is sound, he has succeeded and prospered…”', '«إِنَّ أَوَّلَ مَا يُحَاسَبُ بِهِ الْعَبْدُ يَوْمَ الْقِيَامَةِ مِنْ عَمَلِهِ صَلاَتُهُ، فَإِنْ صَلُحَتْ فَقَدْ أَفْلَحَ وَأَنْجَحَ…»', '« La première de ses œuvres dont le serviteur rendra compte au Jour de la Résurrection est sa prière : si elle est bonne, il a réussi et triomphé… »'),
                    ref: t('Tirmidhi 413', 'الترمذي ٤١٣', 'Tirmidhi 413') } },
                { hadith: { text: t('“The first thing judged between people is bloodshed.”', '«أَوَّلُ مَا يُقْضَى بَيْنَ النَّاسِ بِالدِّمَاءِ».', '« La première chose jugée entre les gens, c’est le sang versé. »'), ref: t('Bukhari 6533', 'البخاري ٦٥٣٣', 'Boukhari 6533') } },
                { hadith: { text: t('“The bankrupt of my community is the one who comes on the Day of Resurrection with prayer, fasting and zakat, but he insulted this one, slandered that one, consumed this one’s wealth, shed that one’s blood and struck this one: so each is given from his good deeds…”', '«إِنَّ الْمُفْلِسَ مِنْ أُمَّتِي يَأْتِي يَوْمَ الْقِيَامَةِ بِصَلاَةٍ وَصِيَامٍ وَزَكَاةٍ، وَيَأْتِي قَدْ شَتَمَ هَذَا وَقَذَفَ هَذَا وَأَكَلَ مَالَ هَذَا وَسَفَكَ دَمَ هَذَا وَضَرَبَ هَذَا، فَيُعْطَى هَذَا مِنْ حَسَنَاتِهِ وَهَذَا مِنْ حَسَنَاتِهِ…»', '« Le failli de ma communauté est celui qui viendra au Jour de la Résurrection avec prière, jeûne et zakat, mais il aura insulté l’un, calomnié l’autre, mangé les biens de l’un, versé le sang de l’autre et frappé un autre : chacun reçoit alors de ses bonnes œuvres… »'),
                    ref: t('Muslim 2581', 'مسلم ٢٥٨١', 'Mouslim 2581') } },
                { tip: t('Rights between people are not erased by prayer and fasting alone: return them, or ask forgiveness of their owners, before that Day.', 'حقوق العباد لا تمحوها الصلاة والصيام وحدهما: ردّها إلى أهلها أو استحلّهم منها قبل ذلك اليوم.', 'Les droits entre les gens ne s’effacent pas par la seule prière et le jeûne : rendez-les, ou demandez pardon à leurs ayants droit, avant ce Jour.') }
            ]
        },
        {
            id: 'scales', icon: 'balance', title: t('The scales and the book', 'الميزان والكتاب', 'La balance et le livre'),
            blocks: [
                { verse: [21, 47] },
                { verse: [69, 19, 24] },
                { verse: [69, 25, 29] }
            ]
        },
        {
            id: 'shade', icon: 'nature', title: t('Seven in the shade of Allah', 'سبعة يظلهم الله', 'Sept à l’ombre d’Allah'),
            blocks: [
                { hadith: { text: t('“Seven Allah will shade in His shade on the Day when there is no shade but His: a just ruler; a youth who grew up worshipping his Lord; a man whose heart is attached to the mosques; two men who love each other for Allah, meeting and parting for Him; a man called by a woman of rank and beauty who says: I fear Allah; a man who gives charity so secretly that his left hand does not know what his right gives; and a man who remembered Allah alone and his eyes overflowed.”',
                    '«سَبْعَةٌ يُظِلُّهُمُ اللَّهُ فِي ظِلِّهِ يَوْمَ لاَ ظِلَّ إِلاَّ ظِلُّهُ: الإِمَامُ الْعَادِلُ، وَشَابٌّ نَشَأَ فِي عِبَادَةِ رَبِّهِ، وَرَجُلٌ قَلْبُهُ مُعَلَّقٌ فِي الْمَسَاجِدِ، وَرَجُلاَنِ تَحَابَّا فِي اللَّهِ اجْتَمَعَا عَلَيْهِ وَتَفَرَّقَا عَلَيْهِ، وَرَجُلٌ طَلَبَتْهُ امْرَأَةٌ ذَاتُ مَنْصِبٍ وَجَمَالٍ فَقَالَ إِنِّي أَخَافُ اللَّهَ، وَرَجُلٌ تَصَدَّقَ أَخْفَى حَتَّى لاَ تَعْلَمَ شِمَالُهُ مَا تُنْفِقُ يَمِينُهُ، وَرَجُلٌ ذَكَرَ اللَّهَ خَالِيًا فَفَاضَتْ عَيْنَاهُ».',
                    '« Sept, Allah les abritera de Son ombre le Jour où il n’y aura d’ombre que la Sienne : un dirigeant juste ; un jeune qui a grandi dans l’adoration de son Seigneur ; un homme au cœur attaché aux mosquées ; deux hommes qui s’aiment pour Allah, se réunissant et se séparant pour Lui ; un homme sollicité par une femme de rang et de beauté qui dit : je crains Allah ; un homme qui donne l’aumône si discrètement que sa main gauche ignore ce que donne sa droite ; et un homme qui invoqua Allah seul et dont les yeux débordèrent de larmes. »'),
                    ref: t('Bukhari 660', 'البخاري ٦٦٠', 'Boukhari 660') } }
            ]
        },
        {
            id: 'ready', icon: 'checklist', title: t('Be ready', 'كن مستعداً', 'Soyez prêt'),
            blocks: [
                { verse: [2, 281] },
                { check: { id: 'qiyama.ready', items: [
                    { text: t('Guard the five prayers — the first thing asked about', 'حافظ على الصلوات الخمس، فهي أول ما تُسأل عنه', 'Gardez les cinq prières — la première chose demandée') },
                    { text: t('Return the rights of people, or ask their forgiveness', 'ردّ حقوق الناس، أو استحلّهم منها', 'Rendez les droits des gens, ou demandez leur pardon') },
                    { text: t('Earn lawfully and spend in good', 'اكسب من حلال وأنفق في خير', 'Gagnez licitement et dépensez dans le bien') },
                    { text: t('Act on what you learn', 'اعمل بما تعلم', 'Agissez selon ce que vous apprenez') },
                    { text: t('Give charity in secret', 'تصدّق في السر', 'Donnez l’aumône en secret') },
                    { text: t('Remember Allah alone, and weep if you can', 'اذكر الله خالياً، وابكِ إن استطعت', 'Invoquez Allah seul, et pleurez si vous le pouvez') },
                    { text: t('Repent today — do not wait for tomorrow', 'تُب اليوم، ولا تنتظر غداً', 'Repentez-vous aujourd’hui — n’attendez pas demain') }] } },
                { verse: [39, 53] }
            ]
        }
    ]
};

makeGuideApp('qiyama', DOC, { ar: 'يوم القيامة', en: 'The Day of Judgement', fr: 'Le Jour du Jugement' }, { saveProgress });
