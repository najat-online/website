import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The etiquette of the mosque: its virtue, going to it, entering and leaving, inside it, and what to avoid.
// Walking to the mosque has its own app (/al-mashy-ilal-masjid/). Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The mosques are the houses of Allah and the dearest places to Him. Their etiquette is respect: for Allah, for those praying, and for the place.',
        'المساجد بيوت الله وأحبّ البقاع إليه. وآدابها توقير: لله، وللمصلين، وللمكان.',
        'Les mosquées sont les maisons d’Allah et les lieux qui Lui sont les plus chers. Leur bienséance est le respect : pour Allah, pour ceux qui prient, et pour le lieu.'),
    sections: [
        {
            id: 'virtue', icon: 'mosque', title: t('The house of Allah', 'بيت الله', 'La maison d’Allah'),
            blocks: [
                { verse: [24, 36, 37] },
                { p: t('Among the seven whom Allah shades on the day there is no shade but His: “a man whose heart is attached to the mosques” (Bukhari 660).', 'ومن السبعة الذين يظلّهم الله في ظله يوم لا ظل إلا ظله: «وَرَجُلٌ قَلْبُهُ مُعَلَّقٌ فِي الْمَسَاجِدِ» (البخاري ٦٦٠).', 'Parmi les sept qu’Allah ombragera le jour où il n’y aura d’ombre que la Sienne : « un homme dont le cœur est attaché aux mosquées » (Boukhari 660).') },
                H('“Whoever purifies himself at home, then walks to one of the houses of Allah to fulfil an obligation of Allah, one of his steps erases a sin and the other raises him a degree.”',
                    '«مَنْ تَطَهَّرَ فِي بَيْتِهِ ثُمَّ مَشَى إِلَى بَيْتٍ مِنْ بُيُوتِ اللَّهِ لِيَقْضِيَ فَرِيضَةً مِنْ فَرَائِضِ اللَّهِ، كَانَتْ خَطْوَتَاهُ إِحْدَاهُمَا تَحُطُّ خَطِيئَةً، وَالْأُخْرَى تَرْفَعُ دَرَجَةً».',
                    '« Celui qui se purifie chez lui, puis marche vers l’une des maisons d’Allah pour accomplir une obligation d’Allah, l’un de ses pas efface un péché et l’autre l’élève d’un degré. »',
                    t('Muslim 666', 'مسلم ٦٦٦', 'Mouslim 666'))
            ]
        },
        {
            id: 'going', icon: 'directions_walk', title: t('Going to it', 'الذهاب إليه', 'S’y rendre'),
            blocks: [
                { list: [
                    t('Wear clean clothes and perfume (7:31).', 'البس النظيف وتطيّب (الأعراف: ٣١).', 'Porte des vêtements propres et du parfum (7:31).'),
                    t('Whoever ate garlic or onion should keep away from the mosque (Muslim 564); the same goes for smoke and strong smells.', 'من أكل ثومًا أو بصلًا فليعتزل المسجد (مسلم ٥٦٤)، ومثله الدخان والروائح الكريهة.', 'Qui a mangé de l’ail ou de l’oignon s’éloigne de la mosquée (Mouslim 564) ; de même pour la fumée et les fortes odeurs.'),
                    t('Walk with calm and dignity, and do not run even if the prayer has started (Bukhari 636).', 'امشِ بالسكينة والوقار، ولا تسرع ولو أقيمت الصلاة (البخاري ٦٣٦).', 'Marche avec calme et dignité, sans courir même si la prière a commencé (Boukhari 636).')
                ] },
                { links: [{ href: '/al-mashy-ilal-masjid/', icon: 'directions_walk', label: t('Walking to the mosque', 'المشي إلى المسجد', 'Marcher vers la mosquée') }] }
            ]
        },
        {
            id: 'enter', icon: 'door_open', title: t('Entering and leaving', 'الدخول والخروج', 'Entrer et sortir'),
            blocks: [
                H('“When one of you enters the mosque, let him say: O Allah, open for me the doors of Your mercy. And when he leaves, let him say: O Allah, I ask You of Your bounty.”',
                    '«إِذَا دَخَلَ أَحَدُكُمُ الْمَسْجِدَ فَلْيَقُلْ: اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ، وَإِذَا خَرَجَ فَلْيَقُلْ: اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ».',
                    '« Quand l’un de vous entre à la mosquée, qu’il dise : Ô Allah, ouvre-moi les portes de Ta miséricorde. Et quand il sort, qu’il dise : Ô Allah, je Te demande de Ta grâce. »',
                    t('Muslim 713', 'مسلم ٧١٣', 'Mouslim 713')),
                H('“When one of you enters the mosque, let him pray two rakʿas before he sits.”',
                    '«إِذَا دَخَلَ أَحَدُكُمُ الْمَسْجِدَ فَلْيَرْكَعْ رَكْعَتَيْنِ قَبْلَ أَنْ يَجْلِسَ».',
                    '« Quand l’un de vous entre à la mosquée, qu’il prie deux rakʿas avant de s’asseoir. »',
                    t('Bukhari 444', 'البخاري ٤٤٤', 'Boukhari 444')),
                { tip: t('Enter with the right foot and leave with the left: Ibn ʿUmar did so, and the scholars count it among the courtesies.', 'وقدّم رجلك اليمنى في الدخول واليسرى في الخروج، فعله ابن عمر، وعدّه العلماء من الآداب.', 'Entre du pied droit et sors du gauche : Ibn ʿOmar le faisait, et les savants le comptent parmi les bienséances.') },
                { links: [{ href: '/tahiyyat-al-masjid/', icon: 'mosque', label: t('Greeting the mosque', 'تحية المسجد', 'La salutation de la mosquée') }] }
            ]
        },
        {
            id: 'inside', icon: 'do_not_disturb_on', title: t('Inside, and what to avoid', 'في المسجد وما يُجتنب', 'À l’intérieur, et ce qu’on évite'),
            blocks: [
                H('“If the one who passes in front of a person praying knew what is on him, standing forty would be better for him than passing in front of him.”',
                    '«لَوْ يَعْلَمُ الْمَارُّ بَيْنَ يَدَيِ الْمُصَلِّي مَاذَا عَلَيْهِ، لَكَانَ أَنْ يَقِفَ أَرْبَعِينَ خَيْرًا لَهُ مِنْ أَنْ يَمُرَّ بَيْنَ يَدَيْهِ».',
                    '« Si celui qui passe devant quelqu’un en prière savait ce qu’il encourt, rester debout quarante serait meilleur pour lui que de passer devant lui. »',
                    t('Bukhari 510', 'البخاري ٥١٠', 'Boukhari 510')),
                { list: [
                    t('Phone on silent, voices low, no disturbing those reading or praying.', 'الهاتف صامت، والصوت منخفض، ولا تشوّش على قارئ أو مصلٍّ.', 'Téléphone en silencieux, voix basse, sans déranger ceux qui lisent ou prient.'),
                    t('No buying or selling in it (al-Tirmidhi 1321), and no announcing lost things: whoever does is answered “May Allah not return it to you” (Muslim 568).', 'لا بيع ولا شراء فيه (الترمذي ١٣٢١)، ولا إنشاد الضالة، ومن فعل قيل له: «لَا رَدَّهَا اللَّهُ عَلَيْكَ» (مسلم ٥٦٨).', 'Ni achat ni vente (at-Tirmidhi 1321), ni annonce d’objet perdu : à qui le fait, on répond « Qu’Allah ne te le rende pas » (Mouslim 568).'),
                    t('Fill the front rows first, close the gaps, and do not step over people’s necks on Friday.', 'أتمّ الصفوف الأولى، وسدّ الفُرَج، ولا تتخطّ رقاب الناس يوم الجمعة.', 'Remplis d’abord les premiers rangs, comble les vides, et n’enjambe pas les gens le vendredi.'),
                    t('Keep it clean: shoes in their place, nothing left behind.', 'حافظ على نظافته: الأحذية في مكانها، ولا تترك شيئًا خلفك.', 'Garde-la propre : les chaussures à leur place, rien laissé derrière toi.'),
                    t('Children are welcome: teach them its etiquette gently.', 'والأطفال مرحَّب بهم: علّمهم آدابه برفق.', 'Les enfants sont les bienvenus : apprends-leur ses bienséances avec douceur.')
                ] }
            ]
        }
    ]
};

makeGuideApp('adabmasjid', DOC, { ar: 'آداب المسجد', en: 'The etiquette of the mosque', fr: 'Les bienséances de la mosquée' }, { saveProgress });
